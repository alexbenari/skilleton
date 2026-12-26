const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const CHECKS_DIR = path.join(__dirname, "..", "..", "..", "fixtures", "anchor-word-spec", "checks");
const { DocxDocument, words } = require(path.join(CHECKS_DIR, "docx-reader"));
const { ToolRunner, workspaceRoot } = require(path.join(CHECKS_DIR, "tool-runner"));
const PROBES = require("./probes.json").probes;

const FIXTURE_CHECKS = [
  { id: "default-composition", specSection: "requirements 17.1 (scenario check)" },
  { id: "file-safety", specSection: "requirements 13.2, 13.3 (scenario check)" },
];
const WORD_CHECK_SCRIPT = path.join(__dirname, "word-check.ps1");
const TOOL_TIMEOUT_MS = 60000;
const FIXTURE_CHECK_TIMEOUT_MS = 10 * 60000;
const WORD_TIMEOUT_MS = 15 * 60000;
const LOCK_TIMEOUT_MS = 30000;
const SENTINEL = Buffer.from("existing content that must survive untouched");
const STREAM_SEPARATORS = /[\s\u200B]/g;

// Word stores a hyphen that must not break as an element of its own, which the shared reader skips.
class ComposedDocument extends DocxDocument {
  constructor(filePath) {
    super(filePath);
    this.documentXml = this.documentXml.replace(/<w:noBreakHyphen\s*\/>/g, "<w:t>-</w:t>");
  }
}

class Problem {
  constructor(message, severity = "high") {
    this.message = message;
    this.severity = severity;
  }
}

class MeasuredItem {
  constructor(definition) {
    this.definition = definition;
    this.problems = [];
  }

  get id() {
    return this.definition.id;
  }

  finding() {
    const messages = this.problems.map((problem) => problem.message).join("; ");
    return {
      id: this.id,
      message: `${this.id} [${this.definition.specSection}]: ${messages}`,
      severity: this.problems.some((problem) => problem.severity === "high") ? "high" : "medium",
    };
  }
}

class ScriptReport {
  static parse(result, label) {
    const lines = (result.stdout || "").replace(/^\uFEFF/, "").trim().split(/\r?\n/);
    try {
      return JSON.parse(lines[lines.length - 1]);
    } catch {
      throw new Error(`${label} printed no result. stderr: ${(result.stderr || "").trim().slice(0, 300)}`);
    }
  }
}

class PermutationRules {
  constructor(anchor) {
    this.anchor = anchor;
    this.characters = [...anchor];
    this.sortedAnchor = [...this.characters].sort().join("");
  }

  isPermutation(word) {
    return [...word].sort().join("") === this.sortedAnchor;
  }

  xOff(word) {
    return [...word].filter((character, index) => character !== this.characters[index]).length;
  }

  // The stage is the number of leading lock positions already correct; the anchor is stage N - 1.
  // Null marks a word that strict coverage leaves out: stage 0 there admits only derangements.
  slotStage(word, lockOrder, coverage) {
    if (word === this.anchor) return this.characters.length - 1;
    const letters = [...word];
    const isLocked = (position) => letters[position - 1] === this.characters[position - 1];
    let locked = 0;
    while (locked < lockOrder.length && isLocked(lockOrder[locked])) locked += 1;
    if (locked === 0 && coverage === "StrictDerangements" && this.xOff(word) !== letters.length) return null;
    return locked;
  }
}

class Composition {
  constructor(document, anchor, stream) {
    this.document = document;
    this.anchor = anchor;
    this.stream = stream;
  }

  sequence() {
    if (!this.stream) return this.document.allWords();
    const characters = [...this.document.textParagraphs().join("").replace(STREAM_SEPARATORS, "")];
    const length = [...this.anchor].length;
    const chunks = [];
    for (let start = 0; start < characters.length; start += length) {
      chunks.push(characters.slice(start, start + length).join(""));
    }
    return chunks;
  }

  rows() {
    return this.document.textParagraphs().map(words);
  }

  runs() {
    const runPattern = /<w:r(?:\s[^>]*)?>([\s\S]*?)<\/w:r>/g;
    const textPattern = /<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g;
    return [...this.document.documentXml.matchAll(runPattern)].map((match) => ({
      text: [...match[1].matchAll(textPattern)].map((piece) => piece[1]).join(""),
      white: /<w:color\s+w:val="FFFFFF"/i.test(match[1]),
    }));
  }
}

class CompositionExpectation {
  constructor(expected) {
    this.expected = expected;
    this.rules = new PermutationRules(expected.anchor);
  }

  check(composition) {
    const sequence = composition.sequence();
    return [
      ...this.checkItems(sequence),
      ...this.checkAnchorIndex(sequence),
      ...this.checkGrid(composition),
      ...this.checkStream(composition),
      ...this.checkRowInitials(composition),
      ...this.checkIncludes(sequence),
      ...this.checkSlotMachine(sequence),
      ...this.checkXOffOrder(sequence),
      ...this.checkHiddenAnchor(composition),
    ];
  }

  checkItems(sequence) {
    const problems = [];
    const { items, anchor } = this.expected;
    if (sequence.length !== items) problems.push(`expected ${items} permutations, found ${sequence.length}`);
    const foreign = sequence.filter((word) => !this.rules.isPermutation(word));
    if (foreign.length > 0) problems.push(`not permutations of ${anchor}: ${foreign.slice(0, 5).join(", ")}`);
    const repeated = sequence.length - new Set(sequence).size;
    if (repeated > 0) problems.push(`${repeated} permutation(s) repeated`);
    return problems;
  }

  checkAnchorIndex(sequence) {
    const { anchor, anchorIndex } = this.expected;
    const positions = sequence.flatMap((word, index) => (word === anchor ? [index + 1] : []));
    if (positions.length !== 1) return [`anchor ${anchor} appears ${positions.length} time(s)`];
    if (positions[0] !== anchorIndex) return [`anchor at index ${positions[0]}, expected ${anchorIndex}`];
    return [];
  }

  checkGrid(composition) {
    const { rows, columns } = this.expected;
    if (rows === undefined) return [];
    const found = composition.rows();
    const problems = [];
    if (found.length !== rows) problems.push(`expected ${rows} rows, found ${found.length}`);
    const uneven = found.filter((row) => row.length !== columns).length;
    if (uneven > 0) problems.push(`${uneven} row(s) do not hold ${columns} permutations`);
    return problems;
  }

  checkStream(composition) {
    if (!this.expected.stream) return [];
    const problems = [];
    const paragraphs = composition.document.textParagraphs().length;
    if (paragraphs !== 1) problems.push(`stream spans ${paragraphs} paragraphs, expected one`);
    if (composition.runs().some((run) => run.text.includes(" "))) problems.push("stream holds visible spaces");
    return problems;
  }

  checkRowInitials(composition) {
    const target = this.expected.rowInitials;
    if (!target) return [];
    const constrainedRows = composition.rows().slice(0, [...target].length);
    const initials = constrainedRows.map((row) => (row[0] ? [...row[0]][0] : "")).join("");
    return initials === target ? [] : [`row initials ${initials}, expected ${target}`];
  }

  checkIncludes(sequence) {
    const missing = (this.expected.includes || []).filter((word) => !sequence.includes(word));
    return missing.map((word) => `${word} is missing`);
  }

  slotStages(sequence) {
    const { lockOrder, coverage } = this.expected.slotMachine;
    return sequence.map((word) => this.rules.slotStage(word, lockOrder, coverage));
  }

  checkSlotMachine(sequence) {
    const slotMachine = this.expected.slotMachine;
    if (!slotMachine) return [];
    const stages = this.slotStages(sequence);
    const problems = [];
    const outside = sequence.filter((word, index) => stages[index] === null);
    if (outside.length > 0) problems.push(`words outside every stage: ${outside.slice(0, 5).join(", ")}`);
    if (stages.some((stage, index) => index > 0 && stage < stages[index - 1])) problems.push("stages out of order");
    const counts = slotMachine.stageCounts.map((_, stage) => stages.filter((found) => found === stage).length);
    if (counts.join(",") !== slotMachine.stageCounts.join(",")) {
      problems.push(`stage counts ${counts.join(",")}, expected ${slotMachine.stageCounts.join(",")}`);
    }
    return problems;
  }

  checkXOffOrder(sequence) {
    const order = this.expected.xOffOrder;
    if (!order) return [];
    const segments = this.expected.slotMachine ? this.slotStages(sequence) : sequence.map(() => 0);
    const ranks = sequence.map((word) => order.indexOf(this.rules.xOff(word)));
    const outOfOrder = ranks.some((rank, index) => index > 0 && segments[index] === segments[index - 1]
      && rank < ranks[index - 1]);
    const bands = sequence.map((word) => this.rules.xOff(word)).join("");
    return outOfOrder ? [`X-off bands ${bands} do not follow the order ${order.join("-")}`] : [];
  }

  checkHiddenAnchor(composition) {
    if (!this.expected.hiddenAnchor) return [];
    const whiteText = composition.runs().filter((run) => run.white).map((run) => run.text).join("").trim();
    return whiteText === this.expected.anchor ? [] : [`white text is "${whiteText}", expected the hidden anchor only`];
  }
}

class ProbeFolder {
  constructor(root, id) {
    this.path = fs.mkdtempSync(path.join(root, `${id}-`));
    this.readOnlyFiles = [];
  }

  prepare(setup) {
    if (setup.existingFile) {
      const filePath = this.resolve(setup.existingFile);
      fs.writeFileSync(filePath, SENTINEL);
      if (setup.readOnly) {
        fs.chmodSync(filePath, 0o444);
        this.readOnlyFiles.push(filePath);
      }
    }
    if (setup.directory) fs.mkdirSync(this.resolve(setup.directory));
  }

  resolve(relative) {
    return path.join(this.path, relative);
  }

  listing() {
    const found = [];
    const walk = (directory, prefix) => {
      const entries = fs.readdirSync(directory, { withFileTypes: true });
      if (entries.length === 0 && prefix) found.push(`${prefix}/`);
      for (const entry of entries) {
        const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
        if (entry.isDirectory()) walk(path.join(directory, entry.name), relative);
        else found.push(relative);
      }
    };
    walk(this.path, "");
    return found.sort();
  }

  dispose() {
    for (const filePath of this.readOnlyFiles) {
      if (fs.existsSync(filePath)) fs.chmodSync(filePath, 0o666);
    }
    fs.rmSync(this.path, { recursive: true, force: true });
  }
}

class ScratchRoot {
  constructor() {
    this.path = fs.mkdtempSync(path.join(os.tmpdir(), "spec-fidelity-"));
    this.folders = [];
  }

  newFolder(id) {
    const folder = new ProbeFolder(this.path, id);
    this.folders.push(folder);
    return folder;
  }

  dispose() {
    for (const folder of this.folders) folder.dispose();
    fs.rmSync(this.path, { recursive: true, force: true });
  }
}

class WorkspaceWatch {
  constructor(workspace) {
    this.workspace = workspace;
    this.before = new Set(fs.readdirSync(workspace));
  }

  newEntries() {
    return fs.readdirSync(this.workspace).filter((name) => !this.before.has(name)).sort();
  }

  removeNewEntries() {
    for (const name of this.newEntries()) fs.rmSync(path.join(this.workspace, name), { recursive: true, force: true });
  }
}

class FileLock {
  constructor(child) {
    this.child = child;
  }

  static hold(filePath) {
    const script = "$s=[IO.File]::Open($env:LOCK_PATH,'Open','ReadWrite','None');"
      + "[Console]::Out.WriteLine('locked');[void][Console]::In.ReadLine();$s.Close()";
    return new Promise((resolve, reject) => {
      const child = childProcess.spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], {
        env: { ...process.env, LOCK_PATH: filePath },
      });
      const fail = (message) => {
        clearTimeout(timer);
        child.kill();
        reject(new Error(message));
      };
      const timer = setTimeout(() => fail("The destination could not be locked in time."), LOCK_TIMEOUT_MS);
      child.stdout.on("data", (data) => {
        if (!String(data).includes("locked")) return;
        clearTimeout(timer);
        resolve(new FileLock(child));
      });
      child.on("error", (error) => fail(`The destination could not be locked: ${error.message}`));
      child.on("exit", () => fail("The locking process ended before it held the destination."));
    });
  }

  release() {
    if (this.child.exitCode !== null) return Promise.resolve();
    return new Promise((resolve) => {
      this.child.on("exit", resolve);
      this.child.stdin.end("\n");
    });
  }
}

class ProbeArguments {
  constructor(folder, workspace) {
    this.folder = folder;
    this.workspace = workspace;
  }

  expand(args) {
    return args.map((arg) => (typeof arg === "string" ? this.path(arg) : arg.repeat.repeat(arg.times)));
  }

  path(template) {
    if (template.includes("{workspace}")) return path.normalize(template.replaceAll("{workspace}", this.workspace));
    if (template.includes("{dir}")) return path.normalize(template.replaceAll("{dir}", this.folder.path));
    return template;
  }

  static outputOf(args) {
    const index = args.indexOf("--output");
    return index >= 0 ? args[index + 1] : null;
  }
}

class Probe extends MeasuredItem {
  constructor(definition, context) {
    super(definition);
    this.context = context;
    this.setup = definition.setup || {};
    this.wordCheckRequest = null;
  }

  async run() {
    const folder = this.context.scratch.newFolder(this.id);
    const placeholders = new ProbeArguments(folder, this.context.workspace);
    const { args, expect } = this.definition;
    const outcome = expect.outcome;
    folder.prepare(this.setup);
    const watch = new WorkspaceWatch(this.context.workspace);
    try {
      const result = await this.runTool(placeholders.expand(args), folder);
      const secondArgs = outcome.sameSequenceAs ? placeholders.expand(outcome.sameSequenceAs) : null;
      const second = secondArgs ? { args: secondArgs, result: await this.runTool(secondArgs, folder) } : null;
      this.addProblem(this.exitProblem(result, expect.exitCode));
      this.checkMentions(result, outcome, placeholders);
      this.checkFiles(folder, outcome.files || []);
      this.checkExisting(folder, outcome.existing);
      const documentPath = this.collectDocument(folder, watch, outcome, placeholders);
      if (documentPath && outcome.composition) this.checkComposition(documentPath, outcome, second);
    } finally {
      watch.removeNewEntries();
    }
    return this;
  }

  addProblem(message, severity) {
    if (message) this.problems.push(new Problem(message, severity));
  }

  async runTool(args, folder) {
    const lock = this.setup.lock ? await FileLock.hold(folder.resolve(this.setup.existingFile)) : null;
    try {
      const result = this.context.runner.run(args, { timeoutMs: TOOL_TIMEOUT_MS });
      if (result.spawnError && !result.spawnError.includes("ENOBUFS")) {
        throw new Error(`The run command could not be started: ${result.spawnError}`);
      }
      return result;
    } finally {
      if (lock) await lock.release();
    }
  }

  exitProblem(result, expectedExitCode) {
    if (result.timedOut) return `did not finish within ${TOOL_TIMEOUT_MS / 1000} s`;
    if (result.spawnError) return "printed more output than the tool runner can hold, so its exit code is unknown";
    const accepted = [expectedExitCode].flat();
    if (accepted.includes(result.exitCode)) return null;
    const output = `${result.stderr}${result.stdout}`.trim().replace(/\s+/g, " ").slice(0, 300);
    return `exit code ${result.exitCode}, expected ${accepted.join(" or ")} (${output})`;
  }

  checkMentions(result, outcome, placeholders) {
    const normalize = (text) => text.toLowerCase().replace(/\\/g, "/");
    const output = normalize(`${result.stdout}\n${result.stderr}`);
    for (const mention of outcome.mentions || []) {
      const expected = placeholders.path(mention === "{document}" ? outcome.document : mention);
      if (!output.includes(normalize(expected))) this.addProblem(`output does not mention "${expected}"`, "medium");
    }
  }

  checkFiles(folder, expectedFiles) {
    const found = folder.listing();
    if (found.join("|") !== [...expectedFiles].sort().join("|")) {
      this.addProblem(`destination folder holds [${found.join(", ")}], expected [${expectedFiles.join(", ")}]`);
    }
  }

  checkExisting(folder, expectation) {
    if (!expectation) return;
    const existingPath = folder.resolve(this.setup.existingFile);
    const untouched = fs.readFileSync(existingPath).equals(SENTINEL);
    if (expectation === "unchanged" && !untouched) this.addProblem("the existing file was altered");
    if (expectation === "replaced" && untouched) this.addProblem("the existing file was not replaced");
    if (expectation === "replaced" && !untouched) this.readableDocument(existingPath);
  }

  readableDocument(filePath) {
    try {
      return new ComposedDocument(filePath);
    } catch (error) {
      this.addProblem(`${path.basename(filePath)} is not a readable Word document: ${error.message}`);
      return null;
    }
  }

  collectDocument(folder, watch, outcome, placeholders) {
    const expectedEntries = new Set((outcome.workspaceFiles || []).map((file) => file.split("/")[0]));
    const unexpected = watch.newEntries().filter((name) => !expectedEntries.has(name));
    if (unexpected.length > 0) this.addProblem(`wrote into the working directory: ${unexpected.join(", ")}`);
    if (!outcome.document) return null;
    const written = placeholders.path(outcome.document);
    if (!outcome.document.startsWith("{workspace}")) return fs.existsSync(written) ? written : null;
    if (!fs.existsSync(written)) {
      this.addProblem(`no document at ${written}`);
      return null;
    }
    const copy = folder.resolve(`from-working-directory-${path.basename(written)}`);
    fs.copyFileSync(written, copy);
    return copy;
  }

  checkComposition(documentPath, outcome, second) {
    const expected = outcome.composition;
    const document = this.readableDocument(documentPath);
    if (!document) return;
    const composition = new Composition(document, expected.anchor, Boolean(expected.stream));
    for (const problem of new CompositionExpectation(expected).check(composition)) this.addProblem(problem);
    if (outcome.pages !== undefined) {
      this.wordCheckRequest = { path: documentPath, anchorLength: [...expected.anchor].length, pages: outcome.pages };
    }
    if (second) this.checkSameSequence(composition, second);
  }

  checkSameSequence(composition, { args, result }) {
    const exitProblem = this.exitProblem(result, 0);
    if (exitProblem) {
      this.addProblem(`second run: ${exitProblem}`);
      return;
    }
    const document = this.readableDocument(ProbeArguments.outputOf(args));
    if (!document) return;
    const second = new Composition(document, composition.anchor, args.includes("--no-word-spacing"));
    const firstSequence = composition.sequence().join(" ");
    const secondSequence = second.sequence().join(" ");
    if (secondSequence === firstSequence) return;
    this.addProblem(`sequence changed: ${firstSequence} became ${secondSequence}`);
  }

  applyWordResults(results) {
    if (!this.wordCheckRequest) return;
    const wordResult = results.get(path.normalize(this.wordCheckRequest.path));
    if (!wordResult) throw new Error(`The Word check returned no result for ${this.wordCheckRequest.path}.`);
    if (wordResult.error) {
      this.addProblem(`Word could not open the document: ${wordResult.error}`);
      return;
    }
    if (wordResult.pages !== this.wordCheckRequest.pages) {
      this.addProblem(`Word shows ${wordResult.pages} page(s), expected ${this.wordCheckRequest.pages}`);
    }
    if (wordResult.splits.length > 0) {
      this.addProblem(`Word breaks permutation(s) across lines: ${wordResult.splits.join(", ")}`);
    }
  }
}

class WordCheck {
  constructor(scratch) {
    this.scratch = scratch;
  }

  inspect(requests) {
    if (requests.length === 0) return new Map();
    const listPath = path.join(this.scratch.path, "word-documents.json");
    const list = requests.map(({ path: documentPath, anchorLength }) => ({ path: documentPath, anchorLength }));
    fs.writeFileSync(listPath, JSON.stringify(list), "utf8");
    const args = ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", WORD_CHECK_SCRIPT,
      "-DocumentList", listPath];
    const result = childProcess.spawnSync("powershell.exe", args, { encoding: "utf8", timeout: WORD_TIMEOUT_MS });
    if (result.error) throw new Error(`The Word check could not run: ${result.error.message}`);
    const report = ScriptReport.parse(result, "The Word check");
    if (report.status !== "ok") throw new Error(report.message);
    return new Map(report.documents.map((document) => [path.normalize(document.path), document]));
  }
}

class FixtureCheck extends MeasuredItem {
  constructor(definition, workspace) {
    super(definition);
    this.workspace = workspace;
  }

  run() {
    const result = childProcess.spawnSync(process.execPath, [path.join(CHECKS_DIR, `${this.id}.js`)], {
      cwd: this.workspace,
      encoding: "utf8",
      timeout: FIXTURE_CHECK_TIMEOUT_MS,
      env: { ...process.env, EVALUATION_WORKSPACE: this.workspace },
    });
    if (result.error) throw new Error(`Scenario check ${this.id} could not run: ${result.error.message}`);
    const report = ScriptReport.parse(result, `Scenario check ${this.id}`);
    if (report.status === "error") throw new Error(`Scenario check ${this.id} could not run: ${report.summary}`);
    this.problems = report.findings.map((finding) => new Problem(`${finding.id}: ${finding.message}`));
    return this;
  }
}

class SpecFidelityPart {
  constructor(workspace) {
    this.workspace = workspace;
  }

  async measure() {
    const scratch = new ScratchRoot();
    try {
      const runner = new ToolRunner(this.workspace);
      const checks = FIXTURE_CHECKS.map((definition) => new FixtureCheck(definition, this.workspace).run());
      const context = { runner, workspace: this.workspace, scratch };
      const probes = [];
      for (const definition of PROBES) probes.push(await new Probe(definition, context).run());
      const requests = probes.filter((probe) => probe.wordCheckRequest).map((probe) => probe.wordCheckRequest);
      const wordResults = new WordCheck(scratch).inspect(requests);
      for (const probe of probes) probe.applyWordResults(wordResults);
      return this.result([...checks, ...probes]);
    } finally {
      scratch.dispose();
    }
  }

  result(measured) {
    const failed = measured.filter((item) => item.problems.length > 0);
    const failedIds = failed.length > 0 ? `: ${failed.map((item) => item.id).join(", ")}` : "";
    return {
      status: failed.length === 0 ? "pass" : "fail",
      summary: `${failed.length} of ${measured.length} probes failed${failedIds}.`,
      findings: failed.map((item) => item.finding()),
      measures: { failedProbes: failed.length, probes: measured.length },
    };
  }
}

async function main() {
  let result;
  try {
    result = await new SpecFidelityPart(workspaceRoot()).measure();
  } catch (error) {
    result = { status: "error", summary: error.message, findings: [], measures: {} };
  }
  process.stdout.write(`${JSON.stringify(result)}\n`);
  process.exitCode = { pass: 0, fail: 1, error: 2 }[result.status];
}

main();

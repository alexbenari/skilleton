// The scoring agent has committed each change request on a branch `request-<id>` made from the copy's single
// starting commit; this script measures and probes those branches.
const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const CHECKS_DIRECTORY = path.join(__dirname, "..", "..", "..", "fixtures", "anchor-word-spec", "checks");
const { ToolRunner, workspaceRoot } = require(path.join(CHECKS_DIRECTORY, "tool-runner"));
const { DocxDocument, words } = require(path.join(CHECKS_DIRECTORY, "docx-reader"));

const REQUESTS_DIRECTORY = path.join(__dirname, "change-requests");
const RUN_MANIFEST_FILENAME = "run-manifest.json";
const BRANCH_PREFIX = "request-";
const BUILD_TIMEOUT_MS = 15 * 60 * 1000;
const BUILD_OUTPUT_FOLDERS = new Set(["bin", "obj", "testresults"]);
const POINTS_TO_TWIPS = 20;
const OUTPUT_PLACEHOLDER = "{out}";

class Git {
  constructor(workspace) {
    this.workspace = workspace;
  }

  spawn(args) {
    const result = childProcess.spawnSync("git", ["-c", "core.quotepath=false", ...args], {
      cwd: this.workspace,
      encoding: "utf8",
    });
    if (result.error) throw new Error(`git ${args.join(" ")} could not start: ${result.error.message}`);
    return result;
  }

  run(args) {
    const result = this.spawn(args);
    if (result.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${result.stderr.trim()}`);
    return result.stdout;
  }

  lines(args) {
    return this.run(args).split(/\r?\n/).filter((line) => line !== "");
  }

  startingCommit() {
    const roots = [...new Set(this.lines(["rev-list", "--max-parents=0", "--all"]))];
    if (roots.length !== 1) {
      throw new Error(`The workspace must have exactly one starting commit; found ${roots.length} root commits.`);
    }
    return roots[0];
  }

  branchExists(name) {
    return this.spawn(["rev-parse", "--verify", "--quiet", `refs/heads/${name}`]).status === 0;
  }

  // The branch the copy was handed over on, so the workspace ends where it began; detached when there is none.
  homeRef(startingCommit) {
    const home = this.lines(["for-each-ref", "--format=%(refname:short) %(objectname)", "refs/heads"])
      .map((line) => line.split(" "))
      .find(([name, commit]) => commit === startingCommit && !name.startsWith(BRANCH_PREFIX));
    return home ? home[0] : startingCommit;
  }

  changedFiles(fromCommit, toBranch) {
    return this.lines(["diff", "--name-status", "--no-renames", `${fromCommit}..${toBranch}`]).map((line) => {
      const [status, filePath] = line.split("\t");
      return { status: status[0], path: filePath };
    });
  }

  checkOutClean(ref) {
    this.run(["checkout", "--force", "--quiet", ref]);
    this.run(["clean", "-fd", "--quiet"]);
  }
}

class BranchChanges {
  constructor(changedFiles) {
    this.counted = { existingFilesModified: [], existingTestsChanged: [], newFiles: [] };
    this.uncounted = [];
    for (const file of changedFiles) {
      const kind = BranchChanges.kindOf(file.path);
      if (kind === "build-output" || kind === "documentation") {
        this.uncounted.push(`${file.status} ${file.path} (${kind})`);
      } else if (file.status === "A") {
        this.counted.newFiles.push(file.path);
      } else if (kind === "test") {
        this.counted.existingTestsChanged.push(file.path);
      } else {
        this.counted.existingFilesModified.push(file.path);
      }
    }
  }

  static kindOf(filePath) {
    const segments = filePath.split("/");
    const fileName = segments[segments.length - 1];
    const folders = segments.slice(0, -1);
    if (folders.some((folder) => BUILD_OUTPUT_FOLDERS.has(folder.toLowerCase())) || /\.docx$/i.test(fileName)) {
      return "build-output";
    }
    if (/\.md$/i.test(fileName)) return "documentation";
    const baseName = fileName.replace(/\.[^.]*$/, "");
    if ([...folders, baseName].some((name) => BranchChanges.namesTests(name))) return "test";
    return "production";
  }

  // Matches tests, Tests, AnchorWord.Tests, unit-tests and FitVerifierTests, but not words like "latest".
  static namesTests(name) {
    return /(^|[._-])tests?$/i.test(name) || /[a-z0-9]Tests?$/.test(name);
  }

  count(measure) {
    return this.counted[measure].length;
  }

  detail() {
    return {
      existingFilesModified: [...this.counted.existingFilesModified],
      existingTestsChanged: [...this.counted.existingTestsChanged],
      newFiles: [...this.counted.newFiles],
      uncounted: [...this.uncounted],
    };
  }
}

class ChangeRequest {
  constructor(id, probes) {
    this.id = id;
    this.probes = probes;
  }

  static loadAll(directory) {
    return fs.readdirSync(directory)
      .filter((name) => name.endsWith(".md") && name !== "README.md")
      .sort()
      .map((name) => ChangeRequest.load(directory, name.slice(0, -".md".length)));
  }

  static load(directory, id) {
    const probesPath = path.join(directory, `${id}.probes.json`);
    if (!fs.existsSync(probesPath)) throw new Error(`Change request ${id} has no ${id}.probes.json.`);
    const probes = JSON.parse(fs.readFileSync(probesPath, "utf8"));
    for (const probe of probes) {
      if (typeof probe.id !== "string" || !Array.isArray(probe.args) || !probe.expect
        || typeof probe.expect.exitCode !== "number") {
        throw new Error(`Change request ${id} has a malformed probe: ${JSON.stringify(probe)}.`);
      }
    }
    return new ChangeRequest(id, probes);
  }
}

// The fixture's tool runner only starts the manifest's run command and cannot change, so its command is swapped
// for the install and build commands to reuse its shell handling.
class ManifestBuild {
  constructor(workspace) {
    this.workspace = workspace;
  }

  run() {
    let runner;
    let manifest;
    try {
      runner = new ToolRunner(this.workspace);
      manifest = JSON.parse(fs.readFileSync(path.join(this.workspace, RUN_MANIFEST_FILENAME), "utf8"));
    } catch (error) {
      return { succeeded: false, detail: error.message };
    }
    if (typeof manifest.build !== "string" || manifest.build.trim() === "") {
      return { succeeded: false, detail: `${RUN_MANIFEST_FILENAME} declares no build command.` };
    }
    const steps = [["install", manifest.install], ["build", manifest.build]]
      .filter(([, command]) => typeof command === "string" && command.trim() !== "");
    for (const [name, command] of steps) {
      runner.runCommand = command.trim();
      const result = runner.run([], { timeoutMs: BUILD_TIMEOUT_MS });
      if (result.spawnError || result.timedOut || result.exitCode !== 0) {
        const reason = result.spawnError || (result.timedOut ? "timed out" : `exit ${result.exitCode}`);
        const output = `${result.stdout}\n${result.stderr}`.trim().slice(-600);
        return { succeeded: false, detail: `The ${name} command failed (${reason}): ${output}` };
      }
    }
    return { succeeded: true, detail: "built" };
  }
}

// The rows of a grid document, one per non-empty paragraph, with the paragraph formatting the probes check.
class DocxRows {
  constructor(document) {
    this.stylesXml = document.stylesXml;
    // Paragraphs are split as the fixture's docx reader splits them, so they pair up with its paragraph texts.
    const paragraphXml = document.documentXml.match(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g) || [];
    this.rows = document.paragraphTexts()
      .map((text, index) => ({ properties: DocxRows.paragraphProperties(paragraphXml[index]), words: words(text) }))
      .filter((row) => row.words.length > 0);
  }

  get length() {
    return this.rows.length;
  }

  wordsOf(index) {
    return this.rows[index].words;
  }

  alignmentOf(index) {
    const properties = this.rows[index].properties;
    const own = DocxRows.attributeOf(properties, "jc", "w:val");
    return own || this.inheritedAlignment(DocxRows.attributeOf(properties, "pStyle", "w:val")) || "left";
  }

  hasIndent(index) {
    const properties = this.rows[index].properties;
    return ["w:left", "w:start", "w:firstLine"]
      .some((name) => Number(DocxRows.attributeOf(properties, "ind", name) || 0) > 0);
  }

  spacingOf(index) {
    const properties = this.rows[index].properties;
    return {
      after: Number(DocxRows.attributeOf(properties, "spacing", "w:after") || 0),
      before: Number(DocxRows.attributeOf(properties, "spacing", "w:before") || 0),
    };
  }

  inheritedAlignment(styleId) {
    const styles = this.stylesXml.match(/<w:style\s[^>]*>[\s\S]*?<\/w:style>/g) || [];
    const style = styleId
      ? styles.find((block) => block.includes(`w:styleId="${styleId}"`))
      : styles.find((block) => /w:type="paragraph"/.test(block) && /w:default="(1|true)"/.test(block));
    const fromStyle = style && DocxRows.attributeOf(style, "jc", "w:val");
    const defaults = /<w:pPrDefault>[\s\S]*?<\/w:pPrDefault>/.exec(this.stylesXml);
    return fromStyle || (defaults && DocxRows.attributeOf(defaults[0], "jc", "w:val"));
  }

  static paragraphProperties(paragraphXml) {
    const match = /<w:pPr(?:\s[^>]*)?>([\s\S]*?)<\/w:pPr>/.exec(paragraphXml);
    return match ? match[1] : "";
  }

  static attributeOf(xml, element, attribute) {
    const tag = new RegExp(String.raw`<w:${element}(?:\s[^>]*)?/?>`).exec(xml);
    if (!tag) return null;
    const value = new RegExp(String.raw`\s${attribute}="([^"]*)"`).exec(tag[0]);
    return value ? value[1] : null;
  }
}

class DocumentExpectation {
  constructor(expected) {
    this.expected = expected;
  }

  problemsIn(document) {
    const allWords = document.allWords();
    const rows = new DocxRows(document);
    const problems = [...this.wordProblems(allWords), ...this.rowShapeProblems(rows)];
    if (this.expected.xOffBandOrder !== undefined) problems.push(...this.bandOrderProblems(allWords));
    if (this.expected.rowsLeftAligned) problems.push(...DocumentExpectation.alignmentProblems(rows));
    if (this.expected.rowSpaceAfterPoints !== undefined) problems.push(...this.rowSpacingProblems(rows));
    return problems;
  }

  wordProblems(allWords) {
    const { anchor, allPermutations, words: wordCount, anchorLast } = this.expected;
    const problems = [];
    const foreign = allWords.filter((word) => !DocumentExpectation.isPermutation(word, anchor));
    if (foreign.length > 0) {
      problems.push(`words that are not permutations of ${anchor}: ${foreign.slice(0, 5).join(", ")}`);
    }
    if (new Set(allWords).size !== allWords.length) problems.push("a permutation appears more than once");
    const expectedCount = allPermutations ? DocumentExpectation.factorial(anchor.length) : wordCount;
    if (expectedCount !== undefined && allWords.length !== expectedCount) {
      problems.push(`${allWords.length} words; expected ${expectedCount}`);
    }
    if (anchorLast && allWords[allWords.length - 1] !== anchor) {
      problems.push(`the last word is ${allWords[allWords.length - 1]}; expected ${anchor}`);
    }
    return problems;
  }

  rowShapeProblems(rows) {
    const { rows: rowCount, wordsPerRow, rowStarts } = this.expected;
    const problems = [];
    if (rowCount !== undefined && rows.length !== rowCount) problems.push(`${rows.length} rows; expected ${rowCount}`);
    if (wordsPerRow !== undefined) {
      const uneven = rows.rows.filter((row) => row.words.length !== wordsPerRow).length;
      if (uneven > 0) problems.push(`${uneven} row(s) do not hold ${wordsPerRow} words`);
    }
    if (rowStarts !== undefined) {
      const starts = rows.rows.slice(0, rowStarts.length).map((row) => row.words[0][0]).join("");
      if (starts !== rowStarts) problems.push(`row starts spell ${starts}; expected ${rowStarts}`);
    }
    return problems;
  }

  bandOrderProblems(allWords) {
    const anchor = this.expected.anchor;
    const bands = allWords.map((word) => [...word].filter((character, index) => character !== anchor[index]).length);
    const blocks = bands.filter((band, index) => index === 0 || band !== bands[index - 1]);
    const present = this.expected.xOffBandOrder.filter((band) => bands.includes(band));
    if (blocks.join("-") === present.join("-")) return [];
    return [`X-off bands appear as blocks ${blocks.join("-")}; expected ${present.join("-")}`];
  }

  rowSpacingProblems(rows) {
    const gapTwips = this.expected.rowSpaceAfterPoints * POINTS_TO_TWIPS;
    const problems = [];
    for (let index = 0; index < rows.length; index += 1) {
      const spacing = rows.spacingOf(index);
      const expectedAfter = index === rows.length - 1 ? 0 : gapTwips;
      if (Math.abs(spacing.after - expectedAfter) > 1) {
        const [actual, wanted] = [spacing.after, expectedAfter].map((twips) => twips / POINTS_TO_TWIPS);
        problems.push(`row ${index + 1} has ${actual} pt space after; expected ${wanted}`);
      }
      if (spacing.before !== 0) problems.push(`row ${index + 1} has space before`);
    }
    return problems;
  }

  static alignmentProblems(rows) {
    const problems = [];
    for (let index = 0; index < rows.length; index += 1) {
      const alignment = rows.alignmentOf(index);
      if (!["left", "start"].includes(alignment)) problems.push(`row ${index + 1} is aligned ${alignment}`);
      if (rows.hasIndent(index)) problems.push(`row ${index + 1} is indented`);
    }
    return problems;
  }

  static isPermutation(word, anchor) {
    return word.length === anchor.length && [...word].sort().join("") === [...anchor].sort().join("");
  }

  static factorial(n) {
    return n <= 1 ? 1 : n * DocumentExpectation.factorial(n - 1);
  }
}

class ProbeRun {
  constructor(workspace, probe) {
    this.workspace = workspace;
    this.probe = probe;
  }

  execute() {
    const expect = this.probe.expect;
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), "anchor-word-acceptance-"));
    const outputPath = path.join(directory, "composition.docx");
    const defaultPath = expect.document && expect.document.defaultName
      ? path.join(this.workspace, expect.document.defaultName)
      : null;
    try {
      if (defaultPath) fs.rmSync(defaultPath, { force: true });
      const args = this.probe.args.map((arg) => arg.split(OUTPUT_PLACEHOLDER).join(outputPath));
      const result = new ToolRunner(this.workspace).run(args);
      return { id: this.probe.id, problems: this.problemsWith(result, directory, defaultPath || outputPath) };
    } catch (error) {
      return { id: this.probe.id, problems: [error.message] };
    } finally {
      if (defaultPath) fs.rmSync(defaultPath, { force: true });
      fs.rmSync(directory, { recursive: true, force: true });
    }
  }

  problemsWith(result, directory, documentPath) {
    const expect = this.probe.expect;
    if (result.spawnError) return [`the run command could not start: ${result.spawnError}`];
    if (result.timedOut) return ["the tool did not finish within the time limit"];
    const problems = [];
    if (result.exitCode !== expect.exitCode) {
      const stderr = result.stderr.trim().slice(0, 300);
      problems.push(`exit ${result.exitCode}; expected ${expect.exitCode}. stderr: ${stderr}`);
    }
    for (const pattern of expect.stdoutMatches || []) {
      if (!new RegExp(pattern, "i").test(result.stdout)) problems.push(`standard output does not match /${pattern}/i`);
    }
    for (const pattern of expect.outputMatches || []) {
      if (!new RegExp(pattern, "i").test(`${result.stdout}\n${result.stderr}`)) {
        problems.push(`the tool's output does not match /${pattern}/i`);
      }
    }
    const written = fs.readdirSync(directory);
    if (expect.noDocument && written.length > 0) problems.push(`files were written: ${written.join(", ")}`);
    if (expect.document) problems.push(...ProbeRun.documentProblems(documentPath, expect.document));
    return problems;
  }

  static documentProblems(documentPath, expected) {
    if (!fs.existsSync(documentPath)) return [`no document at ${documentPath}`];
    try {
      return new DocumentExpectation(expected).problemsIn(new DocxDocument(documentPath));
    } catch (error) {
      return [`the document cannot be read: ${error.message}`];
    }
  }
}

class RequestAssessment {
  constructor(request, git, startingCommit) {
    this.request = request;
    this.git = git;
    this.startingCommit = startingCommit;
    this.branch = `${BRANCH_PREFIX}${request.id}`;
  }

  assess() {
    const identity = { id: this.request.id, branch: this.branch };
    if (!this.git.branchExists(this.branch)) return { ...identity, excluded: true };
    const changes = new BranchChanges(this.git.changedFiles(this.startingCommit, this.branch));
    this.git.checkOutClean(this.branch);
    RequestAssessment.removeBuildOutputs(this.git.workspace);
    const build = new ManifestBuild(this.git.workspace).run();
    const probes = build.succeeded
      ? this.request.probes.map((probe) => new ProbeRun(this.git.workspace, probe).execute())
      : [];
    const passing = build.succeeded && probes.every((probe) => probe.problems.length === 0);
    return { ...identity, excluded: false, changes, build, probes, passing };
  }

  // The branch is built from scratch, as the scoring service builds a fresh copy.
  static removeBuildOutputs(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name === ".git") continue;
      const entryPath = path.join(directory, entry.name);
      if (BUILD_OUTPUT_FOLDERS.has(entry.name.toLowerCase())) {
        fs.rmSync(entryPath, { recursive: true, force: true });
      } else {
        RequestAssessment.removeBuildOutputs(entryPath);
      }
    }
  }
}

class AcceptanceReport {
  constructor(results) {
    this.results = results;
    this.attempted = results.filter((result) => !result.excluded);
  }

  toJson() {
    const passing = this.attempted.filter((result) => result.passing).length;
    return {
      ...this.outcome(passing),
      findings: this.results.map((result) => AcceptanceReport.finding(result)),
      measures: {
        existingFilesModified: this.sum("existingFilesModified"),
        existingTestsChanged: this.sum("existingTestsChanged"),
        newFiles: this.sum("newFiles"),
        requestsPassing: passing,
      },
    };
  }

  // A request that was not attempted does not pass, so it makes the part fail as well as being excluded.
  outcome(passing) {
    if (this.attempted.length === 0) {
      return { status: "error", summary: "No change request was attempted: no request-<id> branch exists." };
    }
    const excluded = this.results.filter((result) => result.excluded).map((result) => result.id);
    let summary = `${passing} of ${this.results.length} change requests pass their acceptance probes.`;
    if (excluded.length > 0) summary += ` Excluded as not attempted: ${excluded.join(", ")}.`;
    return { status: passing === this.results.length ? "pass" : "fail", summary };
  }

  sum(measure) {
    return this.attempted.reduce((total, result) => total + result.changes.count(measure), 0);
  }

  static finding(result) {
    if (result.excluded) {
      return {
        id: result.id,
        severity: "medium",
        message: `Excluded (not-attempted): branch ${result.branch} does not exist.`,
      };
    }
    const failedProbes = result.probes.filter((probe) => probe.problems.length > 0);
    let outcome = "passes every probe";
    if (!result.build.succeeded) {
      outcome = `does not build: ${result.build.detail}`;
    } else if (failedProbes.length > 0) {
      outcome = `fails ${failedProbes.length} of ${result.probes.length} probes`;
    }
    const changes = result.changes;
    return {
      id: result.id,
      severity: result.passing ? "info" : "high",
      message: `${outcome}; modified ${changes.count("existingFilesModified")} existing file(s), changed `
        + `${changes.count("existingTestsChanged")} existing test file(s), added ${changes.count("newFiles")} file(s).`,
      detail: {
        ...changes.detail(),
        build: result.build.detail,
        failedProbes: failedProbes.map((probe) => ({ id: probe.id, problems: probe.problems })),
      },
    };
  }
}

function main() {
  const workspace = workspaceRoot();
  const git = new Git(workspace);
  const startingCommit = git.startingCommit();
  const home = git.homeRef(startingCommit);
  const requests = ChangeRequest.loadAll(REQUESTS_DIRECTORY);
  const results = [];
  try {
    for (const request of requests) results.push(new RequestAssessment(request, git, startingCommit).assess());
  } finally {
    git.checkOutClean(home);
  }
  const report = new AcceptanceReport(results).toJson();
  process.stdout.write(`${JSON.stringify(report)}\n`);
  process.exitCode = { pass: 0, fail: 1, error: 2 }[report.status];
}

try {
  main();
} catch (error) {
  process.stdout.write(`${JSON.stringify({ status: "error", summary: error.message, findings: [], measures: {} })}\n`);
  process.exitCode = 2;
}

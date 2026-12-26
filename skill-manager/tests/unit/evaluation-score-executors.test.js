const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const {
  AgentPartExecutor,
  ScoringJob,
  ScriptPartExecutor,
} = require("../../electron/evaluation-score-executors");
const { AgentRunner } = require("../../electron/evaluation-agent-runner");
const { CheckRunner } = require("../../electron/evaluation-check-runner");
const { IsolatedAgentHome } = require("../../electron/evaluation-home");
const { Scorecard } = require("../../electron/evaluation-scorecard");
const { ScoreSlot } = require("../../electron/evaluation-score-store");
const { fakeAdapters } = require("../helpers/fake-agent-runner");
const { makeTempRoot, writeFile } = require("../helpers/temp-files");

const STORED_DURATION_MS = 3600000;
const RUN_INDEX = 2;

// Reads the run record the way a cost part does: through the environment, never through the copy.
const RUN_RECORD_SCRIPT = `
const fs = require("fs");
const arm = JSON.parse(fs.readFileSync(process.env.EVALUATION_ARM_RESULT, "utf8"));
const run = arm.runs.find((entry) => entry.runIndex === Number(process.env.EVALUATION_RUN_INDEX));
console.log("reading the run record");
const measures = { durationMs: run.run.durationMs };
console.log(JSON.stringify({ status: "pass", summary: "read", findings: [], measures }));
`;

const SILENT_SCRIPT = "console.log('finished without a result');\n";

// Reuses a helper from the fixture's checks folder, as a part script may.
const CHECK_HELPER_SCRIPT = `
const path = require("path");
const { probeCount } = require(path.join(process.env.EVALUATION_CHECKS_DIR, "probes.js"));
console.log(JSON.stringify({ status: "pass", summary: "probed", findings: [], measures: { probes: probeCount } }));
`;

// Counts what the scoring agent left with git, as a follow-up script does.
const NEW_FILES_SCRIPT = `
const { execFileSync } = require("child_process");
const untracked = execFileSync("git", ["ls-files", "--others", "--exclude-standard"], { encoding: "utf8" })
  .split(/\\r?\\n/).filter(Boolean);
const measures = { newFiles: untracked.length };
console.log(JSON.stringify({ status: "pass", summary: "counted", findings: [], measures }));
`;

const STARTING_COMMIT_SCRIPT = `
const { execFileSync } = require("child_process");
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
console.log(JSON.stringify({
  status: "pass",
  summary: "inspected",
  findings: [],
  measures: {
    commits: Number(git("rev-list", "--count", "HEAD")),
    filesInStartingCommit: git("ls-tree", "-r", "--name-only", "HEAD").split(/\\r?\\n/).length,
  },
}));
`;

function agentReply(measures) {
  return [
    "I made the change on its own branch.",
    "```json",
    JSON.stringify({ status: "pass", summary: "change made", findings: [{ id: "request-1" }], measures }),
    "```",
  ].join("\n");
}

class ScoringFixture {
  constructor() {
    this.rootPath = makeTempRoot();
    this.scorecardPath = path.join(this.rootPath, "scorecard");
    this.checksPath = path.join(this.rootPath, "checks");
    this.armResultPath = writeFile(
      path.join(this.rootPath, "store", "arm.json"),
      JSON.stringify({ runs: [{ runIndex: RUN_INDEX, run: { durationMs: STORED_DURATION_MS } }] })
    );
  }

  loadPart(entry, files) {
    for (const [name, contents] of Object.entries(files)) {
      writeFile(path.join(this.scorecardPath, entry.id, name), contents);
    }
    writeFile(path.join(this.scorecardPath, "scorecard.json"), JSON.stringify({ version: "draft-1", parts: [entry] }));
    return Scorecard.load({ rootPath: this.scorecardPath, checksPath: this.checksPath }).part(entry.id);
  }

  job(part) {
    const scratchPath = path.join(this.rootPath, "scratch");
    const workspacePath = path.join(scratchPath, "workspace");
    writeFile(path.join(workspacePath, "src", "Program.cs"), "class Program {}\n");
    writeFile(path.join(workspacePath, "run-manifest.json"), "{}\n");
    const evidencePath = path.join(this.rootPath, "store", "run-2", "scores", "draft-1", `${part.id}-1`);
    return new ScoringJob({
      part,
      scorecardVersion: "draft-1",
      run: {
        armResultId: "invoice-report-v1-candidate-1790000000000",
        runIndex: RUN_INDEX,
        armResultPath: this.armResultPath,
      },
      workspacePath,
      scratchPath,
      slot: new ScoreSlot({
        scoringId: `${part.id}-1`,
        evidencePath,
        evidence: `scores/draft-1/${part.id}-1`,
      }),
    });
  }

  dispose() {
    fs.rmSync(this.rootPath, { recursive: true, force: true });
  }
}

function scriptExecutor() {
  return new ScriptPartExecutor({ checkRunner: new CheckRunner() });
}

function agentExecutor(script, adapters = fakeAdapters({ claude: script })) {
  const executor = new AgentPartExecutor({
    runner: new AgentRunner({ adapters }),
    isolatedHome: new IsolatedAgentHome({ env: { CLAUDE_CODE_OAUTH_TOKEN: "test-token" } }),
    checkRunner: new CheckRunner(),
  });
  return { executor, adapter: adapters.claude };
}

const SCRIPT_ENTRY = {
  id: "cost",
  kind: "script",
  script: "cost.js",
  timeoutMinutes: 1,
  measures: { durationMs: "lower" },
};
const EXTENSION_ENTRY = {
  id: "extension-effort",
  kind: "agent",
  brief: "brief.md",
  role: "task",
  timeoutMinutes: 5,
  followUp: { script: "acceptance.js", timeoutMinutes: 1 },
  measures: { newFiles: "lower" },
};
const REVIEW_ENTRY = {
  id: "design-review",
  kind: "agent",
  brief: "brief.md",
  role: "review",
  timeoutMinutes: 5,
  measures: { designScore: "higher" },
};
const BRIEF = "Judge the design of the code in this folder.\n";

test("a script part records the measures its script prints, reading the run record its environment names", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(SCRIPT_ENTRY, { "cost.js": RUN_RECORD_SCRIPT });

    const record = await scriptExecutor().execute(fixture.job(part));

    assert.equal(record.status, "pass");
    assert.deepEqual(record.measures, { durationMs: STORED_DURATION_MS });
  } finally {
    fixture.dispose();
  }
});

test("a scoring names the fingerprint of the part that made it and the evidence folder of its slot", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(SCRIPT_ENTRY, { "cost.js": RUN_RECORD_SCRIPT });

    const record = await scriptExecutor().execute(fixture.job(part));

    assert.equal(record.partFingerprint, part.fingerprint);
    assert.equal(record.evidence, "scores/draft-1/cost-1");
  } finally {
    fixture.dispose();
  }
});

test("a part script can reuse the fixture's check helpers through its environment", async () => {
  const fixture = new ScoringFixture();
  try {
    writeFile(path.join(fixture.checksPath, "probes.js"), "module.exports = { probeCount: 116 };\n");
    const part = fixture.loadPart(
      { ...SCRIPT_ENTRY, measures: { probes: "higher" } },
      { "cost.js": CHECK_HELPER_SCRIPT }
    );

    const record = await scriptExecutor().execute(fixture.job(part));

    assert.deepEqual(record.measures, { probes: 116 });
  } finally {
    fixture.dispose();
  }
});

test("a script that prints no JSON result is recorded as an error saying so", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(SCRIPT_ENTRY, { "cost.js": SILENT_SCRIPT });

    const record = await scriptExecutor().execute(fixture.job(part));

    assert.equal(record.status, "error");
    assert.equal(record.summary, "cost.js printed no JSON result object.");
  } finally {
    fixture.dispose();
  }
});

test("a scoring agent runs on its part's model and effort", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(
      { ...REVIEW_ENTRY, model: "claude-fable-5-2", effort: "medium" },
      { "brief.md": BRIEF }
    );
    const { executor, adapter } = agentExecutor({ lastMessage: agentReply({ designScore: 3.5 }) });

    await executor.execute(fixture.job(part));

    const { arm } = adapter.requests[0];
    assert.deepEqual([arm.agent, arm.model, arm.effort], ["claude", "claude-fable-5-2", "medium"]);
  } finally {
    fixture.dispose();
  }
});

test("a scoring agent reads the part's brief in an isolated home", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(REVIEW_ENTRY, { "brief.md": BRIEF });
    const { executor, adapter } = agentExecutor({ lastMessage: agentReply({ designScore: 3.5 }) });
    const job = fixture.job(part);

    await executor.execute(job);

    const [request] = adapter.requests;
    assert.equal(request.role, "review");
    assert.equal(request.prompt, BRIEF);
    assert.equal(request.timeoutMs, 5 * 60 * 1000);
    assert.equal(request.home.isIsolated(), true);
    assert.equal(request.workspacePath, job.workspacePath);
  } finally {
    fixture.dispose();
  }
});

test("a follow-up script's counts replace the counts the scoring agent reported about its own change", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(EXTENSION_ENTRY, { "brief.md": BRIEF, "acceptance.js": NEW_FILES_SCRIPT });
    const { executor } = agentExecutor({
      produces: { "src/Layouts/SpiralLayout.cs": "class SpiralLayout {}\n" },
      lastMessage: agentReply({ newFiles: 5 }),
    });

    const record = await executor.execute(fixture.job(part));

    assert.equal(record.status, "pass");
    assert.deepEqual(record.measures, { newFiles: 1 });
    assert.deepEqual(record.findings.map((finding) => finding.id), ["request-1"]);
  } finally {
    fixture.dispose();
  }
});

test("the whole JSON block a scoring agent ends with is kept on the record, per-item detail included", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(REVIEW_ENTRY, { "brief.md": BRIEF });
    const block = {
      status: "pass",
      summary: "reviewed",
      findings: [],
      measures: { designScore: 3 },
      entries: [{ id: "layering", level: 3, files: ["src/Program.cs"] }],
    };
    const { executor } = agentExecutor({ lastMessage: `Done.\n\`\`\`json\n${JSON.stringify(block)}\n\`\`\`` });

    const record = await executor.execute(fixture.job(part));

    assert.deepEqual(record.report, block);
  } finally {
    fixture.dispose();
  }
});

test("with a follow-up script, the agent's whole block is still kept while its measures are replaced", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(EXTENSION_ENTRY, { "brief.md": BRIEF, "acceptance.js": NEW_FILES_SCRIPT });
    const block = {
      status: "pass",
      summary: "three requests attempted",
      findings: [],
      measures: { newFiles: 5 },
      requests: [{ id: "fourth-layout", branch: "request-fourth-layout", attempted: true }],
    };
    const { executor } = agentExecutor({ lastMessage: `\`\`\`json\n${JSON.stringify(block)}\n\`\`\`` });

    const record = await executor.execute(fixture.job(part));

    assert.deepEqual(record.report, block);
    assert.deepEqual(record.measures, { newFiles: 0 });
  } finally {
    fixture.dispose();
  }
});

test("a part that leaves out one of its measures is scored without error and without that measure", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(
      { ...REVIEW_ENTRY, id: "test-strength", measures: { caughtShare: "higher", excludedEntries: "lower" } },
      { "brief.md": BRIEF }
    );
    const { executor } = agentExecutor({ lastMessage: agentReply({ excludedEntries: 4 }) });

    const record = await executor.execute(fixture.job(part));

    assert.equal(record.status, "pass");
    assert.deepEqual(record.measures, { excludedEntries: 4 });
  } finally {
    fixture.dispose();
  }
});

test("a scoring that reports a measure its part does not declare is an error naming it", async () => {
  const fixture = new ScoringFixture();
  try {
    const script = RUN_RECORD_SCRIPT.replace("durationMs: run.run.durationMs", "durationMs: 1, costUsd: 2");
    const part = fixture.loadPart(SCRIPT_ENTRY, { "cost.js": script });

    const record = await scriptExecutor().execute(fixture.job(part));

    assert.equal(record.status, "error");
    assert.match(record.summary, /not declared costUsd/);
    assert.deepEqual(record.report.measures, { durationMs: 1, costUsd: 2 });
  } finally {
    fixture.dispose();
  }
});

test("the scoring agent works in a git repository whose one commit holds the output as the run left it", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(
      { ...EXTENSION_ENTRY, measures: { commits: "lower", filesInStartingCommit: "lower" } },
      { "brief.md": BRIEF, "acceptance.js": STARTING_COMMIT_SCRIPT }
    );
    const { executor } = agentExecutor({ lastMessage: agentReply({}) });

    const record = await executor.execute(fixture.job(part));

    assert.deepEqual(record.measures, { commits: 1, filesInStartingCommit: 2 });
  } finally {
    fixture.dispose();
  }
});

test("a scoring agent that does not finish is recorded as an error, whatever its last message says", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(REVIEW_ENTRY, { "brief.md": BRIEF });
    const { executor } = agentExecutor({
      status: "timed-out",
      lastMessage: agentReply({ designScore: 4 }),
    });

    const record = await executor.execute(fixture.job(part));

    assert.equal(record.status, "error");
    assert.deepEqual(record.measures, {});
  } finally {
    fixture.dispose();
  }
});

test("a scoring agent whose reply holds no JSON block is recorded as an error", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(REVIEW_ENTRY, { "brief.md": BRIEF });
    const { executor } = agentExecutor({ lastMessage: "The design looks reasonable to me." });

    const record = await executor.execute(fixture.job(part));

    assert.equal(record.status, "error");
    assert.match(record.summary, /holds no JSON result block/);
  } finally {
    fixture.dispose();
  }
});

test("with a follow-up script, a reply with no JSON block still gets the script's measures", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(EXTENSION_ENTRY, { "brief.md": BRIEF, "acceptance.js": NEW_FILES_SCRIPT });
    const { executor } = agentExecutor({
      produces: { "src/Layouts/SpiralLayout.cs": "class SpiralLayout {}\n" },
      lastMessage: "I added the layout.",
    });

    const record = await executor.execute(fixture.job(part));

    assert.equal(record.status, "pass");
    assert.deepEqual(record.measures, { newFiles: 1 });
    assert.equal(record.report, null);
  } finally {
    fixture.dispose();
  }
});

test("a last-message file the agent CLI wrote itself is kept as the evidence", async () => {
  const fixture = new ScoringFixture();
  try {
    const part = fixture.loadPart(REVIEW_ENTRY, { "brief.md": BRIEF });
    const adapters = fakeAdapters({ claude: { lastMessage: agentReply({ designScore: 3 }) } });
    const fake = adapters.claude;
    const writing = {
      version: () => fake.version(),
      run: async (request) => {
        fs.writeFileSync(request.lastMessagePath, "as the CLI wrote it", "utf8");
        return fake.run(request);
      },
    };
    const { executor } = agentExecutor(null, { claude: writing });
    const job = fixture.job(part);

    await executor.execute(job);

    assert.equal(fs.readFileSync(path.join(job.slot.evidencePath, "last-message.txt"), "utf8"), "as the CLI wrote it");
  } finally {
    fixture.dispose();
  }
});

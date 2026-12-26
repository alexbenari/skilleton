const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const { CheckRunner } = require("../../electron/evaluation-check-runner");
const { EvaluationCatalog } = require("../../electron/evaluation-catalog");
const { EvaluationStore } = require("../../electron/evaluation-store");
const { fingerprintDirectory } = require("../../electron/evaluation-fingerprint");
const { PartExecutorRegistry, ScriptPartExecutor } = require("../../electron/evaluation-score-executors");
const { ScoreStore, ScoreStoreError } = require("../../electron/evaluation-score-store");
const { ScorecardLibrary } = require("../../electron/evaluation-scorecard");
const { ScoringCopies } = require("../../electron/evaluation-scoring-copies");
const { ScoringService, ScoringServiceError } = require("../../electron/evaluation-scoring-service");
const { storeArmResult } = require("../helpers/stored-runs");
const { makeTempRoot, writeFile } = require("../helpers/temp-files");

const COST_SCRIPT = `
const fs = require("fs");
const arm = JSON.parse(fs.readFileSync(process.env.EVALUATION_ARM_RESULT, "utf8"));
const run = arm.runs.find((entry) => entry.runIndex === Number(process.env.EVALUATION_RUN_INDEX)).run;
const measures = { durationMs: run.durationMs };
console.log(JSON.stringify({ status: "pass", summary: "read the run record", findings: [], measures }));
`;

const LISTING_SCRIPT = `
const fs = require("fs");
const path = require("path");
const entries = [];
const walk = (folder, prefix) => {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const relative = prefix ? prefix + "/" + entry.name : entry.name;
    entries.push(relative);
    if (entry.isDirectory()) walk(path.join(folder, entry.name), relative);
  }
};
walk(process.cwd(), "");
fs.writeFileSync("scored-here.txt", "a scoring script wrote this\\n");
const findings = entries.sort().map((entry) => ({ entry }));
const measures = { entries: entries.length };
console.log(JSON.stringify({ status: "pass", summary: process.cwd(), findings, measures }));
`;

const BUILT_SCRIPT = `
const fs = require("fs");
const measures = { failedProbes: fs.existsSync("built.txt") ? 0 : 99 };
console.log(JSON.stringify({ status: "pass", summary: "", findings: [], measures }));
`;

const WORD_SCRIPT = `
const available = process.env.SCORING_TEST_WORD_AVAILABLE === "yes";
console.log(JSON.stringify(available
  ? { status: "pass", summary: "", findings: [], measures: { failedProbes: 2 } }
  : { status: "error", summary: "Word could not be started.", findings: [] }));
`;

const COST_PART = {
  id: "cost",
  kind: "script",
  script: "cost.js",
  timeoutMinutes: 1,
  measures: { durationMs: "lower" },
};
const LISTING_PART = {
  id: "listing",
  kind: "script",
  script: "listing.js",
  timeoutMinutes: 1,
  measures: { entries: "lower" },
};
const BLINDED_LISTING_PART = { ...LISTING_PART, id: "blinded-listing", blinded: true };
const PROBES_PART = {
  id: "spec-fidelity",
  kind: "script",
  script: "probes.js",
  timeoutMinutes: 1,
  needsBuild: true,
  buildFailureMeasures: { failedProbes: 40 },
  measures: { failedProbes: "lower" },
};
const WORD_PART = {
  id: "word-layout",
  kind: "script",
  script: "word.js",
  timeoutMinutes: 1,
  measures: { failedProbes: "lower" },
};

const PART_FILES = {
  "cost/cost.js": COST_SCRIPT,
  "listing/listing.js": LISTING_SCRIPT,
  "blinded-listing/listing.js": LISTING_SCRIPT,
  "spec-fidelity/probes.js": BUILT_SCRIPT,
  "word-layout/word.js": WORD_SCRIPT,
};

const STORED_OUTPUT_FILES = {
  "CLAUDE.md": "Repository instructions.\n",
  "PLANS.md": "How to write plans.\n",
  "coding-quality.md": "Design guidance.\n",
  ".claude/skills/testing-discipline/SKILL.md": "A skill.\n",
  "docs/plans/invoice-report-exec-plan.md": "The plan.\n",
  "test-evidence/run.log": "Evidence.\n",
  "src/Invoice/bin/Release/Invoice.dll": "built output",
  "src/Invoice/obj/project.assets.json": "{}\n",
  "src/Invoice/Invoice.cs": "class Invoice {}\n",
  "tests/InvoiceTests.cs": "class InvoiceTests {}\n",
  "run-manifest.json": "{}\n",
};

class ScoringWorld {
  constructor() {
    this.rootPath = makeTempRoot();
    this.catalogPath = path.join(this.rootPath, "catalog");
    this.storePath = path.join(this.rootPath, "store");
    this.copiesPath = path.join(this.rootPath, "copies");
    const fixturePath = path.join(this.catalogPath, "fixtures", "invoice-report");
    writeFile(path.join(fixturePath, "target.json"), JSON.stringify({ id: "invoice-report", shape: "generative" }));
    writeFile(path.join(fixturePath, "content", "spec.md"), "The invoice report spec.\n");
    writeFile(path.join(fixturePath, "checks", "tool-runner.js"), "module.exports = {};\n");
    this.store = new EvaluationStore({ rootPath: this.storePath });
    this.scoreStore = new ScoreStore({ evaluationStore: this.store });
    this.copies = new ScoringCopies({ tempRootPath: this.copiesPath });
  }

  scorecardPath() {
    return path.join(this.catalogPath, "scorecards", "invoice-report");
  }

  writeScorecard(version, parts) {
    for (const [relativePath, contents] of Object.entries(PART_FILES)) {
      writeFile(path.join(this.scorecardPath(), ...relativePath.split("/")), contents);
    }
    writeFile(path.join(this.scorecardPath(), "scorecard.json"), JSON.stringify({ version, parts }, null, 2));
  }

  storeArm(spec) {
    return storeArmResult(this.store, { ...spec, scratchPath: path.join(this.rootPath, "runs") });
  }

  service() {
    const checkRunner = new CheckRunner();
    return new ScoringService({
      checkRunner,
      evaluationStore: this.store,
      scoreStore: this.scoreStore,
      scorecards: new ScorecardLibrary({ catalog: new EvaluationCatalog({ rootPath: this.catalogPath }) }),
      executors: new PartExecutorRegistry({ script: new ScriptPartExecutor({ checkRunner }) }),
      copies: this.copies,
    });
  }

  scorings(armResultId, version, partId) {
    return this.scoreStore.scoringsOf({ armResultId, runIndex: 1, version, partId });
  }

  dispose() {
    fs.rmSync(this.rootPath, { recursive: true, force: true });
  }
}

async function inWorld(body) {
  const world = new ScoringWorld();
  try {
    return await body(world);
  } finally {
    world.dispose();
  }
}

async function scoreAll(world, { armResultIds, version, partIds = null, again = false }) {
  const service = world.service();
  return service.scoreRuns({ runs: service.selectRuns({ armResultIds }), version, partIds, again });
}

test("scoring a counting run stores the part's measures beside that run, under the scorecard version", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{ durationMs: 3911546 }] });

    const result = await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });

    const expectedPath = path.join(
      world.storePath, "arm-results", "invoice-current-1", "run-1", "scores", "draft-1", "cost-1.json"
    );
    assert.deepEqual(result.scored.map((entry) => entry.recordPath), [expectedPath]);
    const [stored] = world.scorings("invoice-current-1", "draft-1", "cost");
    assert.equal(stored.status, "pass");
    assert.deepEqual(stored.measures, { durationMs: 3911546 });
  });
});

test("a run already scored under the version is left alone unless scoring again is asked for", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });

    const result = await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });

    assert.deepEqual(result.scored, []);
    assert.deepEqual(result.alreadyScored.map((entry) => entry.partId), ["cost"]);
    assert.equal(world.scorings("invoice-current-1", "draft-1", "cost").length, 1);
  });
});

test("scoring again keeps the first scoring and stores the second beside it", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });
    const firstPath = path.join(
      world.storePath, "arm-results", "invoice-current-1", "run-1", "scores", "draft-1", "cost-1.json"
    );
    const firstContents = fs.readFileSync(firstPath, "utf8");

    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1", again: true });

    assert.deepEqual(world.scorings("invoice-current-1", "draft-1", "cost").map((record) => record.scoringId), [
      "cost-1",
      "cost-2",
    ]);
    assert.equal(fs.readFileSync(firstPath, "utf8"), firstContents);
  });
});

test("a part whose files changed since it was scored is refused under that version before anything runs", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    world.storeArm({ id: "invoice-current-2", runs: [{}] });
    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });
    writeFile(path.join(world.scorecardPath(), "cost", "cost.js"), `${COST_SCRIPT}\n// measures tokens too\n`);

    await assert.rejects(
      scoreAll(world, { armResultIds: ["invoice-current-2"], version: "draft-1" }),
      (error) =>
        error instanceof ScoreStoreError &&
        /part cost changed since it was scored under version draft-1/.test(error.message)
    );
    const scoresOfSecondRun = path.join(world.storePath, "arm-results", "invoice-current-2", "run-1", "scores");
    assert.equal(fs.existsSync(scoresOfSecondRun), false);
  });
});

test("scoring under a version other than the scorecard's own is refused", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-2", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });

    await assert.rejects(
      scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" }),
      (error) => error instanceof ScoringServiceError && /is at version draft-2/.test(error.message)
    );
  });
});

test("a run that failed or left no run manifest is skipped and listed with its reason", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [COST_PART]);
    world.storeArm({ id: "invoice-timed-out", runs: [{ status: "timed-out" }] });
    world.storeArm({ id: "invoice-no-manifest", runs: [{ manifest: null }] });

    const result = await scoreAll(world, {
      armResultIds: ["invoice-timed-out", "invoice-no-manifest"],
      version: "draft-1",
    });

    assert.deepEqual(result.scored, []);
    assert.deepEqual(
      result.skipped.map((entry) => [entry.run.armResultId, entry.reason]),
      [
        ["invoice-timed-out", "the run ended timed-out"],
        ["invoice-no-manifest", "the run left no run manifest"],
      ]
    );
    assert.deepEqual(world.scorings("invoice-timed-out", "draft-1", "cost"), []);
    assert.deepEqual(world.scorings("invoice-no-manifest", "draft-1", "cost"), []);
  });
});

test("a run whose tool does not build gets a failing score with the part's build-failure measures", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [PROBES_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{ manifest: { build: "node -e \"process.exit(3)\"" } }] });

    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });

    const [stored] = world.scorings("invoice-current-1", "draft-1", "spec-fidelity");
    assert.equal(stored.status, "fail");
    assert.deepEqual(stored.measures, { failedProbes: 40 });
  });
});

test("a part needing the built tool runs on a copy built by the manifest's install and build commands", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [PROBES_PART]);
    world.storeArm({
      id: "invoice-current-1",
      runs: [{
        manifest: {
          install: "node -e \"require('fs').writeFileSync('restored.txt', '')\"",
          build: "node -e \"require('fs').statSync('restored.txt'); require('fs').writeFileSync('built.txt', '')\"",
        },
      }],
    });

    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });

    const [stored] = world.scorings("invoice-current-1", "draft-1", "spec-fidelity");
    assert.equal(stored.status, "pass");
    assert.deepEqual(stored.measures, { failedProbes: 0 });
  });
});

test("a part that errors is recorded as an error and scored again by the next score", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [WORD_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    const savedWord = process.env.SCORING_TEST_WORD_AVAILABLE;
    try {
      process.env.SCORING_TEST_WORD_AVAILABLE = "no";
      await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });
      process.env.SCORING_TEST_WORD_AVAILABLE = "yes";

      await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });
    } finally {
      if (savedWord === undefined) delete process.env.SCORING_TEST_WORD_AVAILABLE;
      else process.env.SCORING_TEST_WORD_AVAILABLE = savedWord;
    }

    assert.deepEqual(
      world.scorings("invoice-current-1", "draft-1", "word-layout").map((record) => [record.status, record.measures]),
      [
        ["error", {}],
        ["pass", { failedProbes: 2 }],
      ]
    );
  });
});

function listedEntries(world, armResultId, partId) {
  return world.scorings(armResultId, "draft-1", partId)[0].findings.map((finding) => finding.entry);
}

test("a part scores a copy without build output or guidance files", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [LISTING_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{ files: STORED_OUTPUT_FILES }] });

    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });

    assert.deepEqual(listedEntries(world, "invoice-current-1", "listing"), [
      "docs",
      "docs/plans",
      "docs/plans/invoice-report-exec-plan.md",
      "run-manifest.json",
      "src",
      "src/Invoice",
      "src/Invoice/Invoice.cs",
      "src/Program.cs",
      "test-evidence",
      "test-evidence/run.log",
      "tests",
      "tests/InvoiceTests.cs",
    ]);
  });
});

test("a blinded part's copy also leaves out the plan and the run's evidence", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [BLINDED_LISTING_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{ files: STORED_OUTPUT_FILES }] });

    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });

    assert.deepEqual(listedEntries(world, "invoice-current-1", "blinded-listing"), [
      "run-manifest.json",
      "src",
      "src/Invoice",
      "src/Invoice/Invoice.cs",
      "src/Program.cs",
      "tests",
      "tests/InvoiceTests.cs",
    ]);
  });
});

test("scoring works on a copy under the temp folder, removes it and leaves the stored output as it was", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [LISTING_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{ files: STORED_OUTPUT_FILES }] });
    const storedWorkspace = path.join(world.storePath, "arm-results", "invoice-current-1", "run-1", "workspace");
    const before = fingerprintDirectory(storedWorkspace);

    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });

    const [stored] = world.scorings("invoice-current-1", "draft-1", "listing");
    assert.equal(path.relative(world.copiesPath, stored.summary).startsWith(".."), false);
    assert.equal(fs.existsSync(stored.summary), false);
    assert.equal(fingerprintDirectory(storedWorkspace), before);
  });
});

test("a final-draft scoring is carried over to version 1 when the part is unchanged", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-3", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{ durationMs: 3535967 }] });
    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-3" });
    world.writeScorecard("1", [COST_PART]);
    const service = world.service();

    const result = service.carryOver({
      runs: service.selectRuns({ armResultIds: ["invoice-current-1"] }),
      fromVersion: "draft-3",
      toVersion: "1",
    });

    assert.deepEqual(result.notCarried, []);
    const [carried] = world.scorings("invoice-current-1", "1", "cost");
    assert.deepEqual(carried.measures, { durationMs: 3535967 });
    assert.deepEqual(carried.carriedOverFrom, { scorecardVersion: "draft-3", scoringId: "cost-1" });
  });
});

test("a final-draft scoring of a part that changed is not carried over to version 1 and is reported", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-3", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-3" });
    world.writeScorecard("1", [{ ...COST_PART, timeoutMinutes: 2 }]);
    const service = world.service();

    const result = service.carryOver({
      runs: service.selectRuns({ armResultIds: ["invoice-current-1"] }),
      fromVersion: "draft-3",
      toVersion: "1",
    });

    assert.deepEqual(
      result.notCarried.map((entry) => [entry.run.armResultId, entry.partId]),
      [["invoice-current-1", "cost"]]
    );
    assert.deepEqual(world.scorings("invoice-current-1", "1", "cost"), []);
  });
});

test("selecting by definition scores every arm result stored for it and no other", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    world.storeArm({ id: "invoice-current-2", runs: [{}, {}] });
    world.storeArm({ id: "other-study-1", definitionId: "other-study", runs: [{}] });

    const runs = world.service().selectRuns({ definitionIds: ["invoice-report-guidance"] });

    assert.deepEqual(runs.map((run) => run.label()), [
      "invoice-current-1 run-1",
      "invoice-current-2 run-1",
      "invoice-current-2 run-2",
    ]);
  });
});

test("carrying over twice copies each scoring once", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-3", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-3" });
    world.writeScorecard("1", [COST_PART]);
    const service = world.service();
    const runs = service.selectRuns({ armResultIds: ["invoice-current-1"] });
    service.carryOver({ runs, fromVersion: "draft-3", toVersion: "1" });

    const second = service.carryOver({ runs, fromVersion: "draft-3", toVersion: "1" });

    assert.deepEqual(second.carried, []);
    assert.equal(world.scorings("invoice-current-1", "1", "cost").length, 1);
  });
});

test("a changed part is reported once however many scorings it has under the old version", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-3", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-3" });
    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-3", again: true });
    world.writeScorecard("1", [{ ...COST_PART, timeoutMinutes: 2 }]);
    const service = world.service();

    const result = service.carryOver({
      runs: service.selectRuns({ armResultIds: ["invoice-current-1"] }),
      fromVersion: "draft-3",
      toVersion: "1",
    });

    assert.deepEqual(result.notCarried.map((entry) => entry.partId), ["cost"]);
  });
});

test("a run whose manifest was written but is invalid counts, and its build fails", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [PROBES_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{ manifest: "invalid" }] });

    const result = await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });

    assert.deepEqual(result.skipped, []);
    const [stored] = world.scorings("invoice-current-1", "draft-1", "spec-fidelity");
    assert.equal(stored.status, "fail");
    assert.deepEqual(stored.measures, { failedProbes: 40 });
  });
});

test("a scoring is saved even when its temp copy cannot be removed afterwards", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    world.copies.discard = () => {
      throw new Error("EBUSY: the copy is locked");
    };

    await assert.rejects(scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" }), /EBUSY/);

    assert.deepEqual(world.scorings("invoice-current-1", "draft-1", "cost").map((record) => record.status), ["pass"]);
  });
});

test("a run's output is read from where its arm result says the store retained it", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-1", [LISTING_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    const movedPath = path.join(world.rootPath, "moved-workspace");
    writeFile(path.join(movedPath, "moved.txt"), "moved\n");
    const armPath = world.store.armResultFile("invoice-current-1");
    const arm = JSON.parse(fs.readFileSync(armPath, "utf8"));
    arm.runs[0].retained.workspacePath = movedPath;
    fs.writeFileSync(armPath, JSON.stringify(arm), "utf8");

    await scoreAll(world, { armResultIds: ["invoice-current-1"], version: "draft-1" });

    assert.deepEqual(listedEntries(world, "invoice-current-1", "listing"), ["moved.txt"]);
  });
});

test("naming a version with no scorings for the selected runs is refused, naming the scorecard's version", async () => {
  await inWorld(async (world) => {
    world.writeScorecard("draft-2", [COST_PART]);
    world.storeArm({ id: "invoice-current-1", runs: [{}] });
    const service = world.service();
    const runs = service.selectRuns({ armResultIds: ["invoice-current-1"] });

    assert.throws(
      () => service.assertScoredUnder({ runs, version: "draft-9" }),
      (error) =>
        error instanceof ScoringServiceError &&
        /No scorings under scorecard version draft-9 for these runs; the scorecard is at draft-2/.test(error.message)
    );
  });
});

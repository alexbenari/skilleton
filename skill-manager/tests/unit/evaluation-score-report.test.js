const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const { EvaluationStore } = require("../../electron/evaluation-store");
const { ScoreRecord } = require("../../electron/evaluation-score-record");
const { ScoreReport } = require("../../electron/evaluation-score-report");
const { StoredRun } = require("../../electron/evaluation-stored-run");
const { skill, storeArmResult } = require("../helpers/stored-runs");
const { makeTempRoot } = require("../helpers/temp-files");

const CURRENT_SET = [skill("testing-discipline"), skill("code-quality-review")];
const CLEANED_SET = [skill("testing-discipline", "sha256:testing-discipline-cleaned"), skill("code-quality-review")];

class ReportWorld {
  constructor() {
    this.rootPath = makeTempRoot();
    this.store = new EvaluationStore({ rootPath: path.join(this.rootPath, "store") });
    this.entries = [];
  }

  // Each run gets one scoring per entry of `scorings`: a cost in dollars, null for a cost left out, or "error".
  // An error scoring still carries a partial cost, as a script that stopped halfway may report one.
  addArm({ id, skills = CURRENT_SET, runs = [{}], scorings = [[24]], activation = {}, agentVersion, model, effort }) {
    const stored = storeArmResult(this.store, {
      id,
      skills,
      agentVersion,
      model,
      effort,
      runs: runs.map((spec) => ({ activation, ...spec })),
      scratchPath: path.join(this.rootPath, "runs"),
    });
    StoredRun.allOf(stored, this.store).forEach((run, index) => {
      this.entries.push({
        run,
        scorings: (scorings[index] || []).map((cost, number) => costScoring(id, run.runIndex, number + 1, cost)),
      });
    });
  }

  report(excludedArmResultIds = []) {
    return ScoreReport.build({ version: "draft-1", entries: this.entries, excludedArmResultIds });
  }

  dispose() {
    fs.rmSync(this.rootPath, { recursive: true, force: true });
  }
}

function costScoring(armResultId, runIndex, number, cost) {
  const failed = cost === "error";
  return new ScoreRecord({
    scoringId: `cost-${number}`,
    armResultId,
    runIndex,
    partId: "cost",
    scorecardVersion: "draft-1",
    partFingerprint: "sha256:cost",
    status: failed ? "error" : "pass",
    measures: cost === null ? {} : { costUsd: failed ? 999 : cost },
    measureDirections: { costUsd: "lower" },
    evidence: `scores/draft-1/cost-${number}`,
  });
}

function caughtShareScoring(armResultId, share) {
  return new ScoreRecord({
    scoringId: "test-strength-1",
    armResultId,
    runIndex: 1,
    partId: "test-strength",
    scorecardVersion: "draft-1",
    partFingerprint: "sha256:test-strength",
    status: "pass",
    measures: { caughtShare: share },
    measureDirections: { caughtShare: "higher" },
  });
}

function durationScoring(armResultId, durationMs) {
  return new ScoreRecord({
    scoringId: "timing-1",
    armResultId,
    runIndex: 1,
    partId: "timing",
    scorecardVersion: "draft-1",
    partFingerprint: "sha256:timing",
    status: "pass",
    measures: { durationMs },
    measureDirections: { durationMs: "lower" },
  });
}

function latencyScoring(armResultId, value) {
  return new ScoreRecord({
    scoringId: "latency-1",
    armResultId,
    runIndex: 1,
    partId: "latency",
    scorecardVersion: "draft-1",
    partFingerprint: "sha256:latency",
    status: "pass",
    measures: { "p.95": value },
    measureDirections: { "p.95": "lower" },
  });
}

function withWorld(body) {
  const world = new ReportWorld();
  try {
    return body(world);
  } finally {
    world.dispose();
  }
}

test("a configuration's average, worst run and spread leave out an excluded run, still listed as excluded", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[20]] });
    world.addArm({ id: "current-b", scorings: [[24]] });
    world.addArm({ id: "current-c", scorings: [[30]] });
    world.addArm({ id: "current-d", scorings: [[100]] });

    const report = world.report(["current-d"]);

    const [configuration] = report.configurations;
    assert.deepEqual(configuration.measures["cost.costUsd"], { runs: 3, average: 74 / 3, worst: 30, spread: 10 });
    const excludedRow = report.rows.find((row) => row.armResultId === "current-d");
    assert.equal(excludedRow.excluded, true);
    assert.equal(excludedRow.values["cost.costUsd"].value, 100);
  });
});

test("the Markdown report marks an excluded run in the run table and lists it under excluded runs", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[20]] });
    world.addArm({ id: "current-d", scorings: [[100]] });

    const markdown = world.report(["current-d"]).toMarkdown();

    assert.match(markdown, /\| current-d run-1 \(excluded\) \| 100 \|/);
    assert.match(markdown, /## Excluded runs\n\n- current-d run-1\n/);
  });
});

test("for a measure where higher is better, the worst run is the lowest", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[]] });
    world.addArm({ id: "current-b", scorings: [[]] });
    world.entries[0].scorings.push(caughtShareScoring("current-a", 0.75));
    world.entries[1].scorings.push(caughtShareScoring("current-b", 0.5));

    const [configuration] = world.report().configurations;

    assert.equal(configuration.measures["test-strength.caughtShare"].worst, 0.5);
  });
});

test("runs whose guidance sets hold the same subjects with the same content are one configuration", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", skills: CURRENT_SET });
    world.addArm({ id: "current-b", skills: [...CURRENT_SET].reverse() });
    world.addArm({ id: "cleaned-a", skills: CLEANED_SET });

    const report = world.report();

    assert.deepEqual(
      report.configurations.map((configuration) => configuration.armResultIds),
      [["current-a", "current-b"], ["cleaned-a"]]
    );
  });
});

test("the same guidance on another model or effort is a separate configuration", () => {
  withWorld((world) => {
    world.addArm({ id: "opus-high" });
    world.addArm({ id: "sonnet-high", model: "claude-sonnet-5" });
    world.addArm({ id: "opus-medium", effort: "medium" });

    const report = world.report();

    assert.deepEqual(
      report.configurations.map((configuration) => [configuration.armResultIds, configuration.description]),
      [
        [["opus-high"], "claude/claude-opus-5-5/high"],
        [["sonnet-high"], "claude/claude-sonnet-5/high"],
        [["opus-medium"], "claude/claude-opus-5-5/medium"],
      ]
    );
  });
});

test("scoring noise is the spread between scorings of one run, run noise that between runs of a configuration", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[20, 22]] });
    world.addArm({ id: "current-b", scorings: [[30]] });

    const report = world.report();

    assert.equal(report.rows.find((row) => row.armResultId === "current-a").values["cost.costUsd"].value, 21);
    assert.deepEqual(report.noise["cost.costUsd"], { run: 9, scoring: 2 });
  });
});

test("an error scoring is never a value", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [["error", 24]] });
    world.addArm({ id: "current-b", scorings: [["error"]] });

    const report = world.report();

    const [configuration] = report.configurations;
    assert.deepEqual(configuration.measures["cost.costUsd"], { runs: 1, average: 24, worst: 24, spread: null });
    assert.equal(report.noise["cost.costUsd"].scoring, null);
    assert.equal(report.rows.find((row) => row.armResultId === "current-b").values["cost.costUsd"].value, null);
  });
});

test("a measure a run left out shows as missing, not zero, and only runs with a value count for it", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[20]] });
    world.addArm({ id: "current-b", scorings: [[null]] });

    const report = world.report();

    assert.deepEqual(report.configurations[0].measures["cost.costUsd"], {
      runs: 1,
      average: 20,
      worst: 20,
      spread: null,
    });
    assert.match(report.toMarkdown(), /\| current-b run-1 \| - \|/);
  });
});

test("a run that does not count is listed with its reason and left out of its configuration's values", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[24]] });
    world.addArm({ id: "current-timed-out", runs: [{ status: "timed-out" }], scorings: [[50]] });

    const report = world.report();

    const row = report.rows.find((entry) => entry.armResultId === "current-timed-out");
    assert.equal(row.counts, false);
    assert.equal(row.reason, "the run ended timed-out");
    assert.equal(report.configurations[0].measures["cost.costUsd"].runs, 1);
    assert.match(
      report.toMarkdown(),
      /## Runs that do not count\n\n- current-timed-out run-1: the run ended timed-out\n/
    );
  });
});

test("each skill's activation is counted over a configuration's runs", () => {
  withWorld((world) => {
    world.addArm({
      id: "current-a",
      activation: { "testing-discipline": "activated", "code-quality-review": "not-activated" },
    });
    world.addArm({
      id: "current-b",
      activation: { "testing-discipline": "activated", "code-quality-review": "activated" },
    });

    const [configuration] = world.report().configurations;

    assert.deepEqual(configuration.activation, {
      "code-quality-review": { activated: 1, runs: 2 },
      "testing-discipline": { activated: 2, runs: 2 },
    });
  });
});

test("a CLI version that changes within a configuration is shown beside it", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", agentVersion: "2.1.299 (Claude Code)" });
    world.addArm({ id: "current-b", agentVersion: "2.1.300 (Claude Code)" });

    const report = world.report();

    assert.deepEqual(report.configurations[0].agentVersions, ["2.1.299 (Claude Code)", "2.1.300 (Claude Code)"]);
    assert.match(
      report.toMarkdown(),
      /- C1: 2\.1\.299 \(Claude Code\), 2\.1\.300 \(Claude Code\) \(changed within the configuration\)/
    );
  });
});

test("a configuration with a single run shows no spread rather than a spread of zero", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[20]] });

    const markdown = world.report().toMarkdown();

    assert.match(markdown, /\| C1 \| cost\.costUsd \| 1 \| 20 \| 20 \| - \|/);
  });
});

test("each part gets its own run table holding only that part's measures", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[20]] });
    world.entries[0].scorings.push(caughtShareScoring("current-a", 0.75));

    const markdown = world.report().toMarkdown();

    assert.match(markdown, /### cost\n\n\| Run \| costUsd \|\n\|---\|---\|\n\| current-a run-1 \| 20 \|/);
    assert.match(markdown, /### test-strength\n\n\| Run \| caughtShare \|\n\|---\|---\|\n\| current-a run-1 \| 0\.75/);
  });
});

test("a large value is grouped by thousands and a duration also shows its minutes", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[]] });
    world.entries[0].scorings.push(durationScoring("current-a", 3911546));

    const markdown = world.report().toMarkdown();

    assert.match(markdown, /\| current-a run-1 \| 3,911,546 \(65\.2 min\) \|/);
  });
});

test("a measure whose name holds a dot keeps its value", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[]] });
    world.entries[0].scorings.push(latencyScoring("current-a", 120));

    const report = world.report();

    assert.equal(report.rows[0].values["latency.p.95"].value, 120);
  });
});

test("a version with no scorings says so instead of showing empty tables", () => {
  withWorld((world) => {
    world.addArm({ id: "current-a", scorings: [[]] });

    const markdown = world.report().toMarkdown();

    assert.match(markdown, /## By configuration\n\n[^\n]+\n\nNo scorings under this version\./);
    assert.match(markdown, /## Noise\n\n[^\n]+\n\nNo scorings under this version\./);
  });
});

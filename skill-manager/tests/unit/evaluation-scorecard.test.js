const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const { Scorecard, ScorecardError } = require("../../electron/evaluation-scorecard");
const { makeTempRoot, writeFile } = require("../helpers/temp-files");

const COST_PART = {
  id: "cost",
  kind: "script",
  script: "cost.js",
  timeoutMinutes: 2,
  measures: { durationMs: "lower", costUsd: "lower" },
};

const DESIGN_REVIEW_PART = {
  id: "design-review",
  kind: "agent",
  brief: "brief.md",
  role: "review",
  timeoutMinutes: 60,
  blinded: true,
  decides: true,
  measures: { designScore: "higher" },
};

function writeScorecardFolder(rootPath, { version = "draft-1", parts = [COST_PART] } = {}) {
  const scorecardPath = path.join(rootPath, "scorecards", "invoice-report");
  writeFile(path.join(scorecardPath, "scorecard.json"), JSON.stringify({ version, parts }, null, 2));
  writeFile(path.join(scorecardPath, "cost", "cost.js"), "console.log('{}');\n");
  writeFile(path.join(scorecardPath, "design-review", "brief.md"), "Review the design.\n");
  const checksPath = path.join(rootPath, "fixtures", "invoice-report", "checks");
  writeFile(path.join(checksPath, "tool-runner.js"), "module.exports = {};\n");
  return { scorecardPath, checksPath };
}

function loadFrom({ scorecardPath, checksPath }) {
  return Scorecard.load({ rootPath: scorecardPath, checksPath });
}

function withScorecardFolder(options, body) {
  const tempRoot = makeTempRoot();
  try {
    return body(writeScorecardFolder(tempRoot, options));
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
}

test("a scorecard loads its version and each part's kind, needs and measures", () => {
  withScorecardFolder({ parts: [COST_PART, DESIGN_REVIEW_PART] }, (folder) => {
    const scorecard = loadFrom(folder);

    assert.equal(scorecard.version, "draft-1");
    assert.deepEqual(scorecard.parts.map((part) => [part.id, part.kind]), [
      ["cost", "script"],
      ["design-review", "agent"],
    ]);
    const review = scorecard.part("design-review");
    assert.equal(review.role, "review");
    assert.equal(review.blinded, true);
    assert.equal(review.decides, true);
    assert.equal(review.timeoutMs, 60 * 60 * 1000);
    assert.equal(review.briefPath, path.join(folder.scorecardPath, "design-review", "brief.md"));
    assert.deepEqual(scorecard.part("cost").measureDirections, { durationMs: "lower", costUsd: "lower" });
  });
});

test("an agent part names the model and effort that score it", () => {
  const part = { ...DESIGN_REVIEW_PART, model: "claude-fable-5-2", effort: "medium" };
  withScorecardFolder({ parts: [part] }, (folder) => {
    const { scoringAgent } = loadFrom(folder).part("design-review");

    assert.deepEqual(scoringAgent, { agent: "claude", model: "claude-fable-5-2", effort: "medium" });
  });
});

test("an agent part that names no model or effort is scored by Opus at high effort", () => {
  withScorecardFolder({ parts: [DESIGN_REVIEW_PART] }, (folder) => {
    const { scoringAgent } = loadFrom(folder).part("design-review");

    assert.deepEqual(scoringAgent, { agent: "claude", model: "claude-opus-5-6", effort: "high" });
  });
});

test("a blank model is refused, naming the part and the field", () => {
  withScorecardFolder({ parts: [{ ...DESIGN_REVIEW_PART, model: " " }] }, (folder) => {
    assert.throws(
      () => loadFrom(folder),
      (error) =>
        error instanceof ScorecardError &&
        error.message.endsWith('part design-review model must be a non-empty string, received " ".')
    );
  });
});

test("a script part cannot name a model", () => {
  withScorecardFolder({ parts: [{ ...COST_PART, model: "claude-fable-5-2" }] }, (folder) => {
    assert.throws(
      () => loadFrom(folder),
      (error) => error instanceof ScorecardError && error.message.endsWith("part cost has unknown fields: model.")
    );
  });
});

test("a scorecard with two parts of the same id is refused, naming the id", () => {
  withScorecardFolder({ parts: [COST_PART, { ...COST_PART }] }, (folder) => {
    assert.throws(
      () => loadFrom(folder),
      (error) => error instanceof ScorecardError && /part id "cost" appears twice/.test(error.message)
    );
  });
});

test("a part of an unknown kind is refused, naming the kind", () => {
  withScorecardFolder({ parts: [{ ...COST_PART, kind: "survey" }] }, (folder) => {
    assert.throws(
      () => loadFrom(folder),
      (error) =>
        error instanceof ScorecardError &&
        /kind must be one of script, agent, received "survey"/.test(error.message)
    );
  });
});

test("a part that needs the built tool must say what it records when the build fails", () => {
  withScorecardFolder({ parts: [{ ...COST_PART, needsBuild: true }] }, (folder) => {
    assert.throws(
      () => loadFrom(folder),
      (error) => error instanceof ScorecardError && /must give buildFailureMeasures/.test(error.message)
    );
  });
});

test("a part's build-failure measures must give every measure it declares", () => {
  const part = { ...COST_PART, needsBuild: true, buildFailureMeasures: { durationMs: 0 } };
  withScorecardFolder({ parts: [part] }, (folder) => {
    assert.throws(
      () => loadFrom(folder),
      (error) =>
        error instanceof ScorecardError && /must give every declared measure; missing costUsd/.test(error.message)
    );
  });
});

test("a part's fingerprint changes when a file in its folder changes", () => {
  withScorecardFolder({}, (folder) => {
    const before = loadFrom(folder).part("cost").fingerprint;

    writeFile(path.join(folder.scorecardPath, "cost", "cost.js"), "console.log('{\"status\":\"pass\"}');\n");

    assert.notEqual(loadFrom(folder).part("cost").fingerprint, before);
  });
});

test("a part's fingerprint changes when its entry in scorecard.json changes", () => {
  withScorecardFolder({}, (folder) => {
    const before = loadFrom(folder).part("cost").fingerprint;

    writeScorecardFolder(path.dirname(path.dirname(folder.scorecardPath)), {
      parts: [{ ...COST_PART, timeoutMinutes: 5 }],
    });

    assert.notEqual(loadFrom(folder).part("cost").fingerprint, before);
  });
});

test("a script part's fingerprint changes when the fixture's check helpers change", () => {
  withScorecardFolder({}, (folder) => {
    const before = loadFrom(folder).part("cost").fingerprint;

    writeFile(path.join(folder.checksPath, "tool-runner.js"), "module.exports = { quoted: true };\n");

    assert.notEqual(loadFrom(folder).part("cost").fingerprint, before);
  });
});

test("a part's fingerprint does not depend on the scorecard version or on other parts", () => {
  withScorecardFolder({ version: "draft-3", parts: [COST_PART] }, (folder) => {
    const atDraft = loadFrom(folder).part("cost").fingerprint;

    writeScorecardFolder(path.dirname(path.dirname(folder.scorecardPath)), {
      version: "1",
      parts: [DESIGN_REVIEW_PART, COST_PART],
    });

    assert.equal(loadFrom(folder).part("cost").fingerprint, atDraft);
  });
});

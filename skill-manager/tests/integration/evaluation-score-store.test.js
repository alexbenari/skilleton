const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const { EvaluationStore } = require("../../electron/evaluation-store");
const { ScoreRecord } = require("../../electron/evaluation-score-record");
const { ScoreStore, ScoreStoreError } = require("../../electron/evaluation-score-store");
const { makeTempRoot } = require("../helpers/temp-files");

const ARM_RESULT_ID = "invoice-report-v1-candidate-1790000000000";
const OTHER_ARM_RESULT_ID = "invoice-report-v1-reference-1790000000001";
const COST_FINGERPRINT = "sha256:cost-part-as-first-written";
const CHANGED_COST_FINGERPRINT = "sha256:cost-part-after-an-edit";

function costScoring(
  store,
  { armResultId = ARM_RESULT_ID, version = "draft-1", fingerprint = COST_FINGERPRINT, durationMs = 240000 } = {}
) {
  const slot = store.nextSlot({ armResultId, runIndex: 1, version, partId: "cost" });
  return new ScoreRecord({
    scoringId: slot.scoringId,
    armResultId,
    runIndex: 1,
    partId: "cost",
    scorecardVersion: version,
    partFingerprint: fingerprint,
    status: "pass",
    summary: "Read the run record.",
    measures: { durationMs },
    measureDirections: { durationMs: "lower" },
    evidence: slot.evidence,
    scoredAt: "2026-12-12T10:00:00.000Z",
  });
}

function withStore(body) {
  const rootPath = makeTempRoot();
  try {
    return body(new ScoreStore({ evaluationStore: new EvaluationStore({ rootPath }) }), rootPath);
  } finally {
    fs.rmSync(rootPath, { recursive: true, force: true });
  }
}

test("scorings are stored beside the run, under the scorecard version, numbered per part", () => {
  withStore((store, rootPath) => {
    const firstPath = store.save(costScoring(store, { durationMs: 240000 }));
    const secondPath = store.save(costScoring(store, { durationMs: 250000 }));

    const scoresPath = path.join(rootPath, "arm-results", ARM_RESULT_ID, "run-1", "scores", "draft-1");
    assert.equal(firstPath, path.join(scoresPath, "cost-1.json"));
    assert.equal(secondPath, path.join(scoresPath, "cost-2.json"));
    const stored = store.scoringsOf({ armResultId: ARM_RESULT_ID, runIndex: 1, version: "draft-1", partId: "cost" });
    assert.deepEqual(
      stored.map((record) => [record.scoringId, record.measures.durationMs, record.evidence]),
      [
        ["cost-1", 240000, "scores/draft-1/cost-1"],
        ["cost-2", 250000, "scores/draft-1/cost-2"],
      ]
    );
  });
});

test("saving into a slot another scoring already took is refused and the stored scoring is kept", () => {
  withStore((store) => {
    const late = costScoring(store, { durationMs: 999 });
    store.save(costScoring(store, { durationMs: 240000 }));

    assert.throws(
      () => store.save(late),
      (error) => error instanceof ScoreStoreError && /cost-1 already exists/.test(error.message)
    );
    const stored = store.scoringsOf({ armResultId: ARM_RESULT_ID, runIndex: 1, version: "draft-1", partId: "cost" });
    assert.deepEqual(stored.map((record) => record.measures.durationMs), [240000]);
  });
});

test("a scoring of a part whose files changed is refused under the same version, even for another run", () => {
  withStore((store) => {
    store.save(costScoring(store, { fingerprint: COST_FINGERPRINT }));

    assert.throws(
      () => store.save(costScoring(store, { armResultId: OTHER_ARM_RESULT_ID, fingerprint: CHANGED_COST_FINGERPRINT })),
      (error) =>
        error instanceof ScoreStoreError &&
        /part cost changed since it was scored under version draft-1/.test(error.message)
    );
    assert.deepEqual(
      store.scoringsOf({ armResultId: OTHER_ARM_RESULT_ID, runIndex: 1, version: "draft-1", partId: "cost" }),
      []
    );
  });
});

test("the changed part is accepted under a new version", () => {
  withStore((store) => {
    store.save(costScoring(store, { fingerprint: COST_FINGERPRINT }));

    store.save(costScoring(store, { version: "draft-2", fingerprint: CHANGED_COST_FINGERPRINT }));

    const atDraft2 = store.scoringsOf({ armResultId: ARM_RESULT_ID, runIndex: 1, version: "draft-2", partId: "cost" });
    assert.deepEqual(atDraft2.map((record) => record.partFingerprint), [CHANGED_COST_FINGERPRINT]);
  });
});

test("a carried-over scoring is a new record under the new version that names the scoring it came from", () => {
  withStore((store) => {
    store.save(costScoring(store, { version: "draft-3", durationMs: 240000 }));
    const [origin] = store.scoringsOf({ armResultId: ARM_RESULT_ID, runIndex: 1, version: "draft-3", partId: "cost" });

    store.carryOver(origin, "1");

    const [carried] = store.scoringsOf({ armResultId: ARM_RESULT_ID, runIndex: 1, version: "1", partId: "cost" });
    assert.equal(carried.scorecardVersion, "1");
    assert.equal(carried.scoringId, "cost-1");
    assert.deepEqual(carried.carriedOverFrom, { scorecardVersion: "draft-3", scoringId: "cost-1" });
    assert.deepEqual(carried.measures, { durationMs: 240000 });
    assert.equal(carried.evidence, "scores/draft-3/cost-1");
    assert.equal(
      store.scoringsOf({ armResultId: ARM_RESULT_ID, runIndex: 1, version: "draft-3", partId: "cost" }).length,
      1
    );
  });
});

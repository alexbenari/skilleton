// Reads a run's cost from its stored run record; the output itself is not looked at.
const fs = require("fs");

const USAGE_MEASURES = [
  "inputTokens",
  "cachedInputTokens",
  "cacheWriteInputTokens",
  "outputTokens",
  "reasoningOutputTokens",
  "costUsd",
];

function print(result) {
  process.stdout.write(`${JSON.stringify(result)}\n`);
}

function storedRun() {
  const armResultPath = process.env.EVALUATION_ARM_RESULT;
  const runIndex = Number(process.env.EVALUATION_RUN_INDEX);
  const armResult = JSON.parse(fs.readFileSync(armResultPath, "utf8").replace(/^﻿/, ""));
  const stored = armResult.runs.find((run) => run.runIndex === runIndex);
  if (!stored) {
    throw new Error(`${armResultPath} has no run ${runIndex}.`);
  }
  return { armResult, run: stored.run };
}

function measuresOf({ armResult, run }) {
  const measures = { durationMs: run.durationMs };
  for (const name of USAGE_MEASURES) {
    const value = run.usage ? run.usage[name] : null;
    if (typeof value === "number") measures[name] = value;
  }
  // The arm records what every run received up front: instruction file and document pointers, not skill bodies.
  const delivered = armResult.cost ? armResult.cost.deliveredInstructionBytes : null;
  if (typeof delivered === "number") measures.deliveredInstructionBytes = delivered;
  return measures;
}

try {
  const measures = measuresOf(storedRun());
  const missing = ["durationMs", ...USAGE_MEASURES, "deliveredInstructionBytes"].filter(
    (name) => typeof measures[name] !== "number"
  );
  print({
    status: "pass",
    summary: missing.length === 0 ? "Read the run record." : `The run record lacks ${missing.join(", ")}.`,
    findings: missing.map((name) => ({ measure: name, problem: "not recorded" })),
    measures: Object.fromEntries(Object.entries(measures).filter(([, value]) => typeof value === "number")),
  });
} catch (error) {
  print({ status: "error", summary: `Could not read the run record: ${error.message}`, findings: [] });
}

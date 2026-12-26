const path = require("path");

const { ArmResult, ArmRun } = require("../../electron/evaluation-arm-result");
const { ActivationSignal, RunRecord } = require("../../electron/evaluation-agent-runner");
const { ArmConfiguration, GuidanceSet, Subject } = require("../../electron/evaluation-definition");
const { ArtifactInventory, RunManifest } = require("../../electron/evaluation-evidence");
const { writeFile } = require("./temp-files");

const BUILD_SHELL = process.platform === "win32" ? "cmd" : "sh";

function skill(name, fingerprint = `sha256:${name}-as-snapshotted`) {
  return new Subject({ kind: "skill", name, sourcePath: `D:\\library\\${name}`, fingerprint });
}

function runRecord({ status, durationMs, usage, activation, agentVersion, model, effort }) {
  return new RunRecord({
    agent: "claude",
    role: "task",
    status,
    exitCode: status === "completed" ? 0 : 1,
    startedAt: "2026-12-01T09:00:00.000Z",
    endedAt: "2026-12-01T10:00:00.000Z",
    durationMs,
    modelRequested: model,
    effortRequested: effort,
    usage,
    activationSignals: Object.entries(activation).map(
      ([subjectName, state]) => new ActivationSignal({ subjectName, kind: "skill", state, evidence: "transcript" })
    ),
    agentVersion,
    failureReason: status === "completed" ? null : status,
  });
}

// A null manifest was never written; "invalid" was written but cannot be used; steps make a usable one.
function manifestOf(spec) {
  if (spec === null) return RunManifest.absent("run-manifest.json was not written by the run.");
  if (spec === "invalid") return RunManifest.invalid("run-manifest.json does not declare a shell.");
  return new RunManifest({ shell: BUILD_SHELL, steps: spec || { build: "echo built" } });
}

// Stores an arm result the way an evaluation does, with each run's output retained in the store.
function storeArmResult(
  store,
  {
    id,
    definitionId = "invoice-report-guidance",
    model = "claude-opus-5-5",
    effort = "high",
    skills = [],
    agentVersion = "2.1.300 (Claude Code)",
    runs,
    scratchPath,
  }
) {
  const armRuns = runs.map((spec, index) => {
    const runIndex = index + 1;
    const workspacePath = path.join(scratchPath, id, `run-${runIndex}`);
    const files = { "src/Program.cs": "class Program {}\n", ...(spec.files || {}) };
    for (const [relativePath, contents] of Object.entries(files)) {
      writeFile(path.join(workspacePath, ...relativePath.split("/")), contents);
    }
    return new ArmRun({
      runIndex,
      runRecord: runRecord({
        status: spec.status || "completed",
        durationMs: spec.durationMs ?? 3600000,
        usage: spec.usage ?? { inputTokens: 300, outputTokens: 350000, costUsd: 25 },
        activation: spec.activation || {},
        agentVersion: spec.agentVersion || agentVersion,
        model,
        effort,
      }),
      evidence: new ArtifactInventory({ files: [], dependencies: [] }),
      manifest: manifestOf(spec.manifest),
      workspacePath,
    });
  });
  store.saveArmResult(
    new ArmResult({
      id,
      definitionId,
      definitionVersion: 1,
      role: "candidate",
      armConfiguration: new ArmConfiguration({
        agent: "claude",
        model,
        effort,
        guidanceSet: new GuidanceSet(skills),
      }),
      targetId: "invoice-report",
      targetFingerprint: "sha256:target",
      scenarioId: "generate-report",
      scenarioFingerprint: "sha256:scenario",
      rubricFingerprint: "sha256:rubric",
      checksFingerprint: "sha256:checks",
      comparabilityKey: "sha256:comparable",
      agentVersion,
      runs: armRuns,
      createdAt: "2026-12-01T10:05:00.000Z",
    })
  );
  return store.loadArmResult(id);
}

module.exports = { storeArmResult, skill, BUILD_SHELL };

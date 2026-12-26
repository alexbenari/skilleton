const { ArmResult } = require("./evaluation-arm-result");

class StoredRun {
  constructor({ armResult, armRun, armResultPath, workspacePath }) {
    this.armResult = armResult;
    this.armRun = armRun;
    this.armResultPath = armResultPath;
    this.workspacePath = workspacePath;
    Object.freeze(this);
  }

  static allOf(rawArmResult, evaluationStore) {
    const armResult = ArmResult.fromJSON(rawArmResult);
    return armResult.runs.map(
      (armRun) =>
        new StoredRun({
          armResult,
          armRun,
          armResultPath: evaluationStore.armResultFile(armResult.id),
          workspacePath: evaluationStore.retainedWorkspacePath(rawArmResult, armRun.runIndex),
        })
    );
  }

  get armResultId() {
    return this.armResult.id;
  }

  get targetId() {
    return this.armResult.targetId;
  }

  get runIndex() {
    return this.armRun.runIndex;
  }

  get runRecord() {
    return this.armRun.runRecord;
  }

  get manifest() {
    return this.armRun.manifest;
  }

  label() {
    return `${this.armResultId} run-${this.runIndex}`;
  }

  // A run whose manifest was written but is invalid still counts: the build then fails and records that.
  notCountedReason() {
    if (!this.armRun.succeeded()) return `the run ended ${this.runRecord.status}`;
    if (!this.manifest || !this.manifest.wasWritten()) return "the run left no run manifest";
    return null;
  }

  counts() {
    return this.notCountedReason() === null;
  }

  agentVersion() {
    return this.runRecord.agentVersion || this.armResult.agentVersion || null;
  }

  // Same subjects with the same content, on the same agent, model and effort, make one configuration.
  configuration() {
    const arm = this.armResult.armConfiguration;
    return {
      key: [arm.describe(), arm.guidanceSet.fingerprint].join("|"),
      description: arm.describe(),
      subjects: arm.guidanceSet.subjects,
    };
  }
}

module.exports = { StoredRun };

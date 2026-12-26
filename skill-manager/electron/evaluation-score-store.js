const fs = require("fs");
const path = require("path");

const { listFileNames, readJsonFile } = require("./evaluation-fs");
const { ScoreRecord } = require("./evaluation-score-record");

class ScoreStoreError extends Error {}

const SCORES_DIRECTORY = "scores";
const FOLDER_NAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

class ScoreSlot {
  constructor({ scoringId, evidencePath, evidence }) {
    this.scoringId = scoringId;
    this.evidencePath = evidencePath;
    this.evidence = evidence;
    Object.freeze(this);
  }
}

// Every scoring is kept: a rescoring or a carry-over is a new numbered record, never a replacement.
class ScoreStore {
  constructor({ evaluationStore, fileSystem = fs } = {}) {
    if (!evaluationStore) throw new ScoreStoreError("evaluationStore is required.");
    this.evaluationStore = evaluationStore;
    this.fileSystem = fileSystem;
  }

  versionDirectory({ armResultId, runIndex, version }) {
    return path.join(
      this.evaluationStore.runDirectory(this.folderName(armResultId, "Arm result id"), runIndex),
      SCORES_DIRECTORY,
      this.folderName(version, "Scorecard version")
    );
  }

  recordFile(record) {
    const directory = this.versionDirectory({
      armResultId: record.armResultId,
      runIndex: record.runIndex,
      version: record.scorecardVersion,
    });
    return path.join(directory, `${record.scoringId}.json`);
  }

  folderName(value, label) {
    if (typeof value !== "string" || !FOLDER_NAME_PATTERN.test(value)) {
      throw new ScoreStoreError(`${label} ${JSON.stringify(value)} cannot name a folder.`);
    }
    return value;
  }

  readRecordsIn(directory) {
    return listFileNames(directory, this.fileSystem)
      .filter((name) => name.endsWith(".json"))
      .map((name) => {
        const filePath = path.join(directory, name);
        try {
          return new ScoreRecord(readJsonFile(filePath, this.fileSystem));
        } catch (error) {
          throw new ScoreStoreError(`Score record ${filePath} cannot be read: ${error.message}`);
        }
      });
  }

  scoringsOf({ armResultId, runIndex, version, partId = null }) {
    return this.readRecordsIn(this.versionDirectory({ armResultId, runIndex, version }))
      .filter((record) => partId === null || record.partId === partId)
      .sort(
        (left, right) =>
          left.partId.localeCompare(right.partId) ||
          this.scoringNumber(left.scoringId) - this.scoringNumber(right.scoringId)
      );
  }

  scoringNumber(scoringId) {
    return Number(/-(\d+)$/.exec(scoringId)[1]);
  }

  nextSlot({ armResultId, runIndex, version, partId }) {
    const taken = this.scoringsOf({ armResultId, runIndex, version, partId }).map((record) =>
      this.scoringNumber(record.scoringId)
    );
    const scoringId = `${this.folderName(partId, "Part id")}-${Math.max(0, ...taken) + 1}`;
    return new ScoreSlot({
      scoringId,
      evidencePath: path.join(this.versionDirectory({ armResultId, runIndex, version }), scoringId),
      evidence: [SCORES_DIRECTORY, version, scoringId].join("/"),
    });
  }

  // Every run's scorings under the version count, so a part edited between two runs' scorings is caught too.
  recordedFingerprints({ version, partId }) {
    const versionName = this.folderName(version, "Scorecard version");
    const fingerprints = new Set();
    for (const armResultId of this.evaluationStore.armResultIds()) {
      for (const runDirectory of this.evaluationStore.runDirectories(armResultId)) {
        for (const record of this.readRecordsIn(path.join(runDirectory, SCORES_DIRECTORY, versionName))) {
          if (record.partId === partId) fingerprints.add(record.partFingerprint);
        }
      }
    }
    return fingerprints;
  }

  assertPartUnchanged({ version, partId, fingerprint }) {
    const recorded = [...this.recordedFingerprints({ version, partId })];
    if (recorded.some((stored) => stored !== fingerprint)) {
      throw new ScoreStoreError(
        `Scorecard part ${partId} changed since it was scored under version ${version}. ` +
          "Score the changed part under a new scorecard version."
      );
    }
  }

  save(record) {
    this.assertPartUnchanged({
      version: record.scorecardVersion,
      partId: record.partId,
      fingerprint: record.partFingerprint,
    });
    const recordPath = this.recordFile(record);
    this.fileSystem.mkdirSync(path.dirname(recordPath), { recursive: true });
    try {
      this.fileSystem.writeFileSync(recordPath, `${JSON.stringify(record.toJSON(), null, 2)}\n`, {
        encoding: "utf8",
        flag: "wx",
      });
    } catch (error) {
      if (error.code === "EEXIST") {
        throw new ScoreStoreError(
          `Scoring ${record.scoringId} already exists at ${recordPath}; a scoring is never overwritten.`
        );
      }
      throw new ScoreStoreError(`Failed to write ${recordPath}: ${error.message}`);
    }
    return recordPath;
  }

  carryOver(origin, toVersion) {
    const slot = this.nextSlot({
      armResultId: origin.armResultId,
      runIndex: origin.runIndex,
      version: toVersion,
      partId: origin.partId,
    });
    const carried = origin.carriedTo({ scorecardVersion: toVersion, scoringId: slot.scoringId });
    return { record: carried, recordPath: this.save(carried) };
  }
}

module.exports = {
  ScoreStoreError,
  ScoreStore,
  ScoreSlot,
};

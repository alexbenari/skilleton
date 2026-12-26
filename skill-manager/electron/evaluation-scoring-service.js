const { PartOutcome, ScoringJob } = require("./evaluation-score-executors");
const { ScoreReport } = require("./evaluation-score-report");
const { StoredRun } = require("./evaluation-stored-run");

class ScoringServiceError extends Error {}

const BUILD_TIMEOUT_MS = 15 * 60 * 1000;
const BUILD_STEPS = ["install", "build"];

class ScoringService {
  constructor({ evaluationStore, scoreStore, scorecards, executors, copies, checkRunner }) {
    this.evaluationStore = evaluationStore;
    this.scoreStore = scoreStore;
    this.scorecards = scorecards;
    this.executors = executors;
    this.copies = copies;
    this.checkRunner = checkRunner;
  }

  selectRuns({ armResultIds = [], definitionIds = [] }) {
    if (armResultIds.length === 0 && definitionIds.length === 0) {
      throw new ScoringServiceError("No runs selected: name arm result ids or definition ids.");
    }
    const armResults = [
      ...armResultIds.map((id) => this.evaluationStore.loadArmResult(id)),
      ...definitionIds.flatMap((definitionId) => {
        const found = this.evaluationStore.listArmResults({ definitionId });
        if (found.length === 0) {
          throw new ScoringServiceError(`No arm results are stored for definition ${definitionId}.`);
        }
        return found;
      }),
    ];
    const unique = [...new Map(armResults.map((armResult) => [armResult.id, armResult])).values()];
    return unique.flatMap((armResult) => StoredRun.allOf(armResult, this.evaluationStore));
  }

  scorecardAt(targetId, version) {
    const scorecard = this.scorecards.forTarget(targetId);
    if (scorecard.version !== version) {
      throw new ScoringServiceError(
        `The scorecard for ${targetId} is at version ${scorecard.version}; it cannot score under version ` +
          `${version}. Use --scorecard-version ${scorecard.version}.`
      );
    }
    return scorecard;
  }

  scorecardsAt(runs, version) {
    return new Map([...new Set(runs.map((run) => run.targetId))].map((id) => [id, this.scorecardAt(id, version)]));
  }

  currentVersion(runs) {
    const versions = [...new Set(runs.map((run) => run.targetId))].map(
      (targetId) => this.scorecards.forTarget(targetId).version
    );
    if (new Set(versions).size !== 1) {
      throw new ScoringServiceError(
        `The selected runs' scorecards are at different versions (${versions.join(", ")}); name the version to use.`
      );
    }
    return versions[0];
  }

  partsToScore(runs, version, partIds) {
    const partsByTarget = new Map();
    for (const [targetId, scorecard] of this.scorecardsAt(runs, version)) {
      const parts = scorecard.partsNamed(partIds);
      for (const part of parts) {
        this.scoreStore.assertPartUnchanged({ version, partId: part.id, fingerprint: part.fingerprint });
      }
      partsByTarget.set(targetId, parts);
    }
    return partsByTarget;
  }

  async scoreRuns({ runs, version, partIds = null, again = false, onProgress = () => {} }) {
    const partsByTarget = this.partsToScore(runs, version, partIds);
    onProgress({ phase: "started", runCount: runs.length, version });
    const result = { scored: [], skipped: [], alreadyScored: [] };
    for (const run of runs) {
      if (!run.counts()) {
        result.skipped.push({ run, reason: run.notCountedReason() });
        onProgress({ phase: "run-skipped", run, reason: run.notCountedReason() });
        continue;
      }
      for (const part of partsByTarget.get(run.targetId)) {
        const kept = this.scoringsOf(run, version, part.id).filter((record) => !record.isError());
        if (kept.length > 0 && !again) {
          result.alreadyScored.push({ run, partId: part.id });
          onProgress({ phase: "already-scored", run, partId: part.id });
          continue;
        }
        onProgress({ phase: "scoring", run, partId: part.id });
        const scored = await this.scoreOne({ run, part, version });
        result.scored.push({ run, ...scored });
        onProgress({ phase: "scored", run, ...scored });
      }
    }
    return result;
  }

  async scoreOne({ run, part, version }) {
    const copy = this.copies.allocate();
    const job = new ScoringJob({
      part,
      scorecardVersion: version,
      run,
      workspacePath: copy.workspacePath,
      scratchPath: copy.scratchPath,
      slot: this.scoreStore.nextSlot({
        armResultId: run.armResultId,
        runIndex: run.runIndex,
        version,
        partId: part.id,
      }),
    });
    let record;
    try {
      this.copies.fill(copy, run.workspacePath, { blinded: part.blinded });
      record = await this.measure(job);
    } catch (error) {
      record = job.record(PartOutcome.error(`Scoring stopped: ${error.message}`));
    }
    try {
      return { record, recordPath: this.scoreStore.save(record) };
    } finally {
      this.copies.discard(copy);
    }
  }

  async measure(job) {
    if (job.part.needsBuild) {
      const build = await this.checkRunner.runManifestSteps(
        BUILD_STEPS,
        { manifest: job.run.manifest, workspacePath: job.workspacePath },
        BUILD_TIMEOUT_MS
      );
      job.saveEvidence("build-output.txt", build.output);
      if (!build.passed) {
        return job.record(
          new PartOutcome({
            status: "fail",
            summary: `The tool did not build: ${build.summary}`,
            measures: job.part.buildFailureMeasures,
          })
        );
      }
    }
    return this.executors.executorFor(job.part).execute(job);
  }

  scoringsOf(run, version, partId = null) {
    return this.scoreStore.scoringsOf({ armResultId: run.armResultId, runIndex: run.runIndex, version, partId });
  }

  carryOver({ runs, fromVersion, toVersion }) {
    const counted = runs.filter((run) => run.counts());
    const scorecards = this.scorecardsAt(counted, toVersion);
    const carried = [];
    const notCarried = [];
    for (const run of counted) {
      for (const part of scorecards.get(run.targetId).parts) {
        const alreadyCarried = this.scoringsOf(run, toVersion, part.id)
          .map((record) => record.carriedOverFrom)
          .filter((origin) => origin && origin.scorecardVersion === fromVersion)
          .map((origin) => origin.scoringId);
        const origins = this.scoringsOf(run, fromVersion, part.id).filter((record) => !record.isError());
        if (origins.some((origin) => origin.partFingerprint !== part.fingerprint)) {
          notCarried.push({ run, partId: part.id });
          continue;
        }
        for (const origin of origins.filter((record) => !alreadyCarried.includes(record.scoringId))) {
          carried.push({ run, ...this.scoreStore.carryOver(origin, toVersion) });
        }
      }
    }
    return { carried, notCarried };
  }

  assertScoredUnder({ runs, version }) {
    if (runs.some((run) => this.scoringsOf(run, version).length > 0)) return;
    throw new ScoringServiceError(
      `No scorings under scorecard version ${version} for these runs; ` +
        `the scorecard is at ${this.currentVersion(runs)}.`
    );
  }

  report({ runs, version, excludedArmResultIds = [] }) {
    return ScoreReport.build({
      version,
      entries: runs.map((run) => ({ run, scorings: this.scoringsOf(run, version) })),
      excludedArmResultIds,
    });
  }

  status({ runs, version }) {
    return runs.map((run) => {
      const scorings = this.scoringsOf(run, version);
      const partIds = [...new Set(scorings.map((record) => record.partId))].sort();
      return {
        run,
        reason: run.notCountedReason(),
        parts: partIds.map((partId) => {
          const ofPart = scorings.filter((record) => record.partId === partId);
          const errors = ofPart.filter((record) => record.isError()).length;
          return { partId, scorings: ofPart.length - errors, errors };
        }),
      };
    });
  }
}

module.exports = {
  ScoringServiceError,
  ScoringService,
};

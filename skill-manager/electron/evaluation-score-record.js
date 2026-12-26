const { CheckResult } = require("./evaluation-check-runner");

class ScoreRecordError extends Error {}

class ScoreRecord {
  constructor({
    scoringId,
    armResultId,
    runIndex,
    partId,
    scorecardVersion,
    partFingerprint,
    status,
    summary = "",
    measures = {},
    measureDirections = {},
    findings = [],
    report = null,
    followUpReport = null,
    evidence = null,
    scoredAt = new Date().toISOString(),
    carriedOverFrom = null,
  }) {
    const problem = CheckResult.statusProblem(status);
    if (problem) throw new ScoreRecordError(problem);
    this.scoringId = scoringId;
    this.armResultId = armResultId;
    this.runIndex = runIndex;
    this.partId = partId;
    this.scorecardVersion = scorecardVersion;
    this.partFingerprint = partFingerprint;
    this.status = status;
    this.summary = summary;
    this.measures = Object.freeze({ ...measures });
    this.measureDirections = Object.freeze({ ...measureDirections });
    this.findings = Object.freeze(findings.map((finding) => Object.freeze({ ...finding })));
    this.report = report;
    this.followUpReport = followUpReport;
    this.evidence = evidence;
    this.scoredAt = scoredAt;
    this.carriedOverFrom = carriedOverFrom ? Object.freeze({ ...carriedOverFrom }) : null;
    Object.freeze(this);
  }

  // An error says nothing about the output, so it is never a value and never stops a retry.
  isError() {
    return this.status === "error";
  }

  carriedTo({ scorecardVersion, scoringId }) {
    return new ScoreRecord({
      ...this.toJSON(),
      scorecardVersion,
      scoringId,
      carriedOverFrom: { scorecardVersion: this.scorecardVersion, scoringId: this.scoringId },
    });
  }

  toJSON() {
    return {
      scoringId: this.scoringId,
      armResultId: this.armResultId,
      runIndex: this.runIndex,
      partId: this.partId,
      scorecardVersion: this.scorecardVersion,
      partFingerprint: this.partFingerprint,
      status: this.status,
      summary: this.summary,
      measures: { ...this.measures },
      measureDirections: { ...this.measureDirections },
      findings: this.findings.map((finding) => ({ ...finding })),
      report: this.report,
      followUpReport: this.followUpReport,
      evidence: this.evidence,
      scoredAt: this.scoredAt,
      carriedOverFrom: this.carriedOverFrom ? { ...this.carriedOverFrom } : null,
    };
  }
}

module.exports = { ScoreRecordError, ScoreRecord };

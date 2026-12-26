const childProcess = require("child_process");
const fs = require("fs");
const path = require("path");

const { ArmConfiguration, GuidanceSet } = require("./evaluation-definition");
const { CHECK_RESULT_READER } = require("./evaluation-check-runner");
const { ScoreRecord } = require("./evaluation-score-record");

class ScoreExecutorError extends Error {}

class PartOutcome {
  constructor({ status, summary = "", measures = {}, findings = [], report = null, followUpReport = null }) {
    this.status = status;
    this.summary = summary;
    this.measures = measures;
    this.findings = findings;
    this.report = report;
    this.followUpReport = followUpReport;
    Object.freeze(this);
  }

  static error(summary, report = null) {
    return new PartOutcome({ status: "error", summary, report });
  }

  static fromReport(report, source) {
    const measures = report.measures === undefined ? {} : report.measures;
    const malformed =
      !measures || typeof measures !== "object" || Array.isArray(measures)
        ? ["measures"]
        : Object.entries(measures)
            .filter(([, value]) => !(typeof value === "number" && Number.isFinite(value)))
            .map(([name]) => name);
    if (malformed.length > 0) {
      return PartOutcome.error(`${source} reported measures that are not numbers: ${malformed.join(", ")}.`, report);
    }
    return new PartOutcome({
      status: report.status,
      summary: typeof report.summary === "string" ? report.summary : "",
      measures,
      findings: Array.isArray(report.findings) ? report.findings : [],
      report,
    });
  }

  // The script's measures stand; the agent's whole block is kept for its per-item detail.
  afterAgentReport(agentReport) {
    const agentFindings = agentReport && Array.isArray(agentReport.findings) ? agentReport.findings : [];
    return new PartOutcome({
      ...this,
      findings: [...agentFindings, ...this.findings],
      report: agentReport,
      followUpReport: this.report,
    });
  }

  // A declared measure may be left out when there is nothing to compute; an undeclared one is a mistake.
  matching(measureDirections) {
    if (this.status === "error") return this;
    const undeclared = Object.keys(this.measures).filter((name) => !Object.hasOwn(measureDirections, name));
    if (undeclared.length === 0) return this;
    return new PartOutcome({
      ...this,
      status: "error",
      summary: `The reported measures do not match the part's: not declared ${undeclared.join(", ")}.`,
      measures: {},
    });
  }
}

class ScoringJob {
  constructor({ part, scorecardVersion, run, workspacePath, scratchPath, slot, fileSystem = fs }) {
    this.part = part;
    this.scorecardVersion = scorecardVersion;
    this.run = run;
    this.workspacePath = workspacePath;
    this.scratchPath = scratchPath;
    this.slot = slot;
    this.fileSystem = fileSystem;
    Object.freeze(this);
  }

  scoringVariables() {
    return {
      EVALUATION_ARM_RESULT: this.run.armResultPath,
      EVALUATION_RUN_INDEX: String(this.run.runIndex),
      EVALUATION_EVIDENCE_DIR: this.slot.evidencePath,
    };
  }

  evidencePath(name) {
    return path.join(this.slot.evidencePath, name);
  }

  prepareEvidenceFile(name) {
    this.fileSystem.mkdirSync(this.slot.evidencePath, { recursive: true });
    return this.evidencePath(name);
  }

  saveEvidence(name, contents) {
    this.fileSystem.writeFileSync(this.prepareEvidenceFile(name), contents, "utf8");
  }

  record(outcome) {
    const checked = outcome.matching(this.part.measureDirections);
    return new ScoreRecord({
      scoringId: this.slot.scoringId,
      armResultId: this.run.armResultId,
      runIndex: this.run.runIndex,
      partId: this.part.id,
      scorecardVersion: this.scorecardVersion,
      partFingerprint: this.part.fingerprint,
      status: checked.status,
      summary: checked.summary,
      measures: checked.measures,
      measureDirections: this.part.measureDirections,
      findings: checked.findings,
      report: checked.report,
      followUpReport: checked.followUpReport,
      evidence: this.slot.evidence,
    });
  }
}

class PartScriptRunner {
  constructor({ checkRunner }) {
    this.checkRunner = checkRunner;
  }

  async run({ scriptPath, timeoutMs, job, outputName }) {
    const name = path.basename(scriptPath);
    const run = await this.checkRunner.runScript(
      { file: process.execPath, args: [scriptPath] },
      {
        cwd: job.workspacePath,
        timeoutMs,
        env: this.checkRunner.environment(
          { workspacePath: job.workspacePath, checksPath: job.part.checksPath },
          job.scoringVariables()
        ),
        label: name,
      }
    );
    job.saveEvidence(`${outputName}.txt`, run.output());
    if (run.failure) return PartOutcome.error(run.failure.summary);
    return PartOutcome.fromReport(run.report, name);
  }
}

class ScratchRepository {
  constructor({ execFileSync = childProcess.execFileSync } = {}) {
    this.execFileSync = execFileSync;
  }

  // Local settings let the scoring agent commit and keep line endings as the run wrote them.
  initialize(workspacePath) {
    const git = (...args) =>
      this.execFileSync("git", args, { cwd: workspacePath, stdio: "pipe", windowsHide: true });
    git("init", "--quiet");
    git("config", "user.name", "Scoring agent");
    git("config", "user.email", "scoring@localhost");
    git("config", "core.autocrlf", "false");
    git("config", "commit.gpgsign", "false");
    git("add", "--all");
    git("commit", "--quiet", "--allow-empty", "-m", "Output as the run left it");
  }
}

class ScriptPartExecutor {
  constructor({ checkRunner }) {
    this.scripts = new PartScriptRunner({ checkRunner });
  }

  async execute(job) {
    const part = job.part;
    return job.record(
      await this.scripts.run({ scriptPath: part.scriptPath, timeoutMs: part.timeoutMs, job, outputName: "output" })
    );
  }
}

class AgentPartExecutor {
  constructor({ runner, isolatedHome, checkRunner, repository = new ScratchRepository(), fileSystem = fs }) {
    this.runner = runner;
    this.isolatedHome = isolatedHome;
    this.scripts = new PartScriptRunner({ checkRunner });
    this.repository = repository;
    this.fileSystem = fileSystem;
  }

  async execute(job) {
    this.repository.initialize(job.workspacePath);
    const arm = new ArmConfiguration({ ...job.part.scoringAgent, guidanceSet: new GuidanceSet([]) });
    const home = this.isolatedHome.create({ agent: arm.agent, homePath: path.join(job.scratchPath, "home") });
    try {
      const runRecord = await this.runner.run({
        role: job.part.role,
        arm,
        home,
        agentVersion: await this.runner.versionOrNull(arm.agent),
        workspacePath: job.workspacePath,
        prompt: this.fileSystem.readFileSync(job.part.briefPath, "utf8"),
        timeoutMs: job.part.timeoutMs,
        transcriptPath: job.prepareEvidenceFile("transcript.jsonl"),
        lastMessagePath: job.prepareEvidenceFile("last-message.txt"),
      });
      if (!this.fileSystem.existsSync(job.evidencePath("last-message.txt"))) {
        job.saveEvidence("last-message.txt", runRecord.lastMessage);
      }
      job.saveEvidence("agent-run.json", `${JSON.stringify(runRecord.toJSON(), null, 2)}\n`);
      return job.record(await this.outcomeOf(job, runRecord));
    } finally {
      this.isolatedHome.discard(home);
    }
  }

  async outcomeOf(job, runRecord) {
    if (!runRecord.succeeded()) {
      return PartOutcome.error(
        `The scoring agent did not finish: ${runRecord.failureReason || runRecord.status}.`
      );
    }
    const report = CHECK_RESULT_READER.fromReply(runRecord.lastMessage);
    const followUp = job.part.followUp;
    if (followUp) {
      const measured = await this.scripts.run({
        scriptPath: followUp.scriptPath,
        timeoutMs: followUp.timeoutMs,
        job,
        outputName: "follow-up",
      });
      return measured.afterAgentReport(report);
    }
    if (!report) return PartOutcome.error("The scoring agent's last message holds no JSON result block.");
    return PartOutcome.fromReport(report, "The scoring agent");
  }
}

class PartExecutorRegistry {
  constructor(executorsByKind) {
    this.executorsByKind = executorsByKind;
  }

  executorFor(part) {
    const executor = this.executorsByKind[part.kind];
    if (!executor) {
      throw new ScoreExecutorError(`No executor for scorecard parts of kind ${JSON.stringify(part.kind)}.`);
    }
    return executor;
  }
}

module.exports = {
  ScoringJob,
  PartOutcome,
  ScriptPartExecutor,
  AgentPartExecutor,
  PartExecutorRegistry,
};

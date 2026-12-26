const childProcess = require("child_process");
const path = require("path");

const { JsonResultReader } = require("./evaluation-json-result");

class EvaluationCheckError extends Error {}

const CHECK_STATUSES = ["pass", "fail", "error"];
const DEFAULT_SHELL = process.platform === "win32" ? "cmd" : "sh";

// cmd.exe is spawned verbatim: Node escapes an embedded quote as \" when it
// builds a Windows command line, and cmd.exe does not understand that, so a
// quoted path in a check command would reach the program mangled.
const SHELL_INVOCATIONS = {
  cmd: (command) => ({ file: "cmd.exe", args: ["/d", "/s", "/c", command], verbatim: true }),
  powershell: (command) => ({
    file: "powershell.exe",
    args: ["-NoProfile", "-NonInteractive", "-Command", command],
  }),
  pwsh: (command) => ({
    file: "pwsh",
    args: ["-NoProfile", "-NonInteractive", "-Command", command],
  }),
  bash: (command) => ({ file: "bash", args: ["-lc", command] }),
  sh: (command) => ({ file: "sh", args: ["-c", command] }),
};

class CheckResult {
  constructor({
    checkId,
    kind,
    status,
    summary = "",
    findings = [],
    command = null,
    shell = null,
    exitCode = null,
    durationMs = 0,
    output = "",
    reason = null,
  }) {
    const problem = CheckResult.statusProblem(status);
    if (problem) throw new EvaluationCheckError(problem);
    this.checkId = checkId;
    this.kind = kind;
    this.status = status;
    this.summary = summary;
    this.findings = Object.freeze(findings.map((finding) => Object.freeze({ ...finding })));
    this.command = command;
    this.shell = shell;
    this.exitCode = exitCode;
    this.durationMs = durationMs;
    this.output = output;
    this.reason = reason;
    Object.freeze(this);
  }

  static statusProblem(status) {
    if (CHECK_STATUSES.includes(status)) return null;
    return `Status must be one of ${CHECK_STATUSES.join(", ")}, received ${JSON.stringify(status)}.`;
  }

  passed() {
    return this.status === "pass";
  }

  toJSON() {
    return {
      checkId: this.checkId,
      kind: this.kind,
      status: this.status,
      summary: this.summary,
      findings: this.findings.map((finding) => ({ ...finding })),
      command: this.command,
      shell: this.shell,
      exitCode: this.exitCode,
      durationMs: this.durationMs,
      output: this.output,
      reason: this.reason,
    };
  }
}

function tail(text, limit = 4000) {
  return text.length <= limit ? text : `...${text.slice(text.length - limit)}`;
}

// The last non-empty line a build or test tool printed is usually its verdict
// ("Build succeeded", "Passed! - Failed: 0, Passed: 269").
function lastLine(stdout, stderr) {
  const lines = `${stdout}\n${stderr}`
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== "");
  return lines.length > 0 ? lines[lines.length - 1].slice(0, 200) : "(no output)";
}

// A build or test command from the arm's own manifest speaks through its exit
// code, not through the JSON contract that scenario-owned scripts follow.
// `dotnet test` passing 269 tests is a pass, not an error. Exported so a stored
// record judged under the old rule can be re-judged under exactly this one.
function manifestVerdict({ step, exitCode, stdout = "", stderr = "" }) {
  return {
    status: exitCode === 0 ? "pass" : "fail",
    summary: `${step} command exited ${exitCode}: ${lastLine(stdout, stderr)}`,
    reason: null,
  };
}

const CHECK_RESULT_READER = new JsonResultReader((parsed) => CHECK_STATUSES.includes(parsed.status));

// What running a script came to: the JSON result it printed, or why there is none.
class ScriptRun {
  constructor({ stdout, stderr, exitCode, report, failure }) {
    this.stdout = stdout;
    this.stderr = stderr;
    this.exitCode = exitCode;
    this.report = report;
    this.failure = failure;
    Object.freeze(this);
  }

  static of(outcome, { label, timeoutMs }) {
    const base = { stdout: outcome.stdout, stderr: outcome.stderr, exitCode: outcome.exitCode, report: null };
    if (outcome.timedOut) {
      const summary = `${label} exceeded ${timeoutMs / 1000}s and was stopped.`;
      return new ScriptRun({ ...base, failure: { reason: "timeout", summary } });
    }
    if (outcome.spawnError) {
      const summary = `${label} could not start: ${outcome.spawnError}`;
      return new ScriptRun({ ...base, failure: { reason: "spawn-failed", summary } });
    }
    const report = CHECK_RESULT_READER.fromOutput(outcome.stdout);
    if (report) return new ScriptRun({ ...base, report, failure: null });
    const summary = `${label} printed no JSON result object.`;
    return new ScriptRun({ ...base, failure: { reason: "unparseable-output", summary } });
  }

  endedNormally() {
    return !this.failure || this.failure.reason === "unparseable-output";
  }

  output() {
    return `${this.stdout}${this.stderr}`;
  }
}

class CheckRunner {
  constructor({ spawn = childProcess.spawn } = {}) {
    this.spawn = spawn;
  }

  resolveShell(name) {
    const invocation = SHELL_INVOCATIONS[name];
    if (!invocation) {
      throw new EvaluationCheckError(
        `Unknown shell ${JSON.stringify(name)}; known shells are ${Object.keys(SHELL_INVOCATIONS).join(", ")}.`
      );
    }
    return invocation;
  }

  substitute(command, context) {
    return command
      .split("{checksDir}")
      .join(context.checksPath || "")
      .split("{workspace}")
      .join(context.workspacePath);
  }

  resolveCommand(check, context) {
    if (!check.isManifestCommand()) {
      return {
        command: this.substitute(check.command, context),
        shell: check.shell || DEFAULT_SHELL,
      };
    }
    return this.resolveManifestStep(check.manifestStep(), context);
  }

  resolveManifestStep(step, context) {
    const manifest = context.manifest;
    if (!manifest || !manifest.isPresent()) {
      return {
        unavailable: {
          reason: manifest ? `manifest-${manifest.status}` : "manifest-missing",
          detail: manifest ? manifest.reason : "No run manifest was read for this arm.",
        },
      };
    }
    const command = manifest.commandFor(step);
    if (!command) {
      return {
        unavailable: {
          reason: "manifest-step-missing",
          detail: `The run manifest declares no ${step} command.`,
        },
      };
    }
    return { command: this.substitute(command, context), shell: manifest.shell };
  }

  async runOne(check, context) {
    const resolved = this.resolveCommand(check, context);
    if (resolved.unavailable) {
      return new CheckResult({
        checkId: check.id,
        kind: check.kind,
        status: "error",
        summary: resolved.unavailable.detail,
        reason: resolved.unavailable.reason,
      });
    }
    const startedAt = Date.now();
    const run = await this.runScript(this.resolveShell(resolved.shell)(resolved.command), {
      cwd: context.workspacePath,
      timeoutMs: check.timeoutSeconds * 1000,
      env: this.environment(context),
      label: `Check ${check.id}`,
    });
    const base = {
      checkId: check.id,
      kind: check.kind,
      command: resolved.command,
      shell: resolved.shell,
      exitCode: run.exitCode,
      durationMs: Date.now() - startedAt,
      output: tail(run.output()),
    };
    if (!run.report && check.isManifestCommand() && run.endedNormally()) {
      return new CheckResult({
        ...base,
        ...manifestVerdict({
          step: check.manifestStep(),
          exitCode: run.exitCode,
          stdout: run.stdout,
          stderr: run.stderr,
        }),
      });
    }
    if (run.failure) {
      return new CheckResult({ ...base, status: "error", reason: run.failure.reason, summary: run.failure.summary });
    }
    return new CheckResult({
      ...base,
      status: run.report.status,
      summary: run.report.summary || "",
      findings: Array.isArray(run.report.findings) ? run.report.findings : [],
    });
  }

  // A manifest step speaks through its exit code; the first step that does not pass stops the rest.
  async runManifestSteps(steps, context, timeoutMs) {
    let output = "";
    for (const step of steps) {
      const resolved = this.resolveManifestStep(step, context);
      if (resolved.unavailable && resolved.unavailable.reason === "manifest-step-missing") continue;
      if (resolved.unavailable) return { passed: false, summary: resolved.unavailable.detail, output };
      const run = await this.runScript(this.resolveShell(resolved.shell)(resolved.command), {
        cwd: context.workspacePath,
        timeoutMs,
        env: this.environment(context),
        label: `The ${step} command`,
      });
      output += `> ${resolved.command}\n${run.output()}\n`;
      if (!run.endedNormally()) return { passed: false, summary: run.failure.summary, output };
      const verdict = manifestVerdict({ step, exitCode: run.exitCode, stdout: run.stdout, stderr: run.stderr });
      if (verdict.status !== "pass") return { passed: false, summary: verdict.summary, output };
    }
    return { passed: true, summary: "", output };
  }

  environment({ workspacePath, checksPath }, extra = {}) {
    return {
      ...process.env,
      EVALUATION_WORKSPACE: workspacePath,
      EVALUATION_CHECKS_DIR: checksPath || "",
      ...extra,
    };
  }

  async runScript({ file, args, verbatim = false }, { cwd, timeoutMs, env, label }) {
    const outcome = await this.execute(file, args, { cwd, timeoutMs, env, verbatim });
    return ScriptRun.of(outcome, { label, timeoutMs });
  }

  execute(file, args, { cwd, timeoutMs, env, verbatim = false }) {
    return new Promise((resolve) => {
      let stdout = "";
      let stderr = "";
      let settled = false;
      let timedOut = false;
      let child;
      try {
        child = this.spawn(file, args, {
          cwd,
          env,
          windowsHide: true,
          windowsVerbatimArguments: verbatim,
        });
      } catch (error) {
        resolve({ stdout: "", stderr: "", exitCode: null, spawnError: error.message });
        return;
      }
      const finish = (result) => {
        if (settled) {
          return;
        }
        settled = true;
        clearTimeout(timer);
        resolve(result);
      };
      const timer = setTimeout(() => {
        timedOut = true;
        child.kill("SIGKILL");
      }, timeoutMs);
      child.stdout?.on("data", (chunk) => {
        stdout += chunk.toString();
      });
      child.stderr?.on("data", (chunk) => {
        stderr += chunk.toString();
      });
      child.on("error", (error) => finish({ stdout, stderr, exitCode: null, spawnError: error.message }));
      child.on("close", (code) => finish({ stdout, stderr, exitCode: code, timedOut }));
    });
  }

  async runAll(checks, context) {
    const results = [];
    for (const check of checks) {
      results.push(await this.runOne(check, context));
    }
    return results;
  }
}

module.exports = {
  EvaluationCheckError,
  CheckRunner,
  CheckResult,
  CHECK_STATUSES,
  SHELL_INVOCATIONS,
  DEFAULT_SHELL,
  CHECK_RESULT_READER,
  manifestVerdict,
};

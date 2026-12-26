const fs = require("fs");
const path = require("path");

const os = require("os");

const { EvaluationCatalog } = require("../electron/evaluation-catalog");
const { EvaluationDefinitionBuilder } = require("../electron/evaluation-definition-builder");
const { EvaluationStore } = require("../electron/evaluation-store");
const { createEvaluationService, createScoringService } = require("../electron/evaluation-wiring");
const { resolveCatalogRoot, resolveStoreRoot } = require("../electron/evaluation-paths");

const USAGE = `Usage: node scripts/evaluate.js <command> [options]

Commands:
  list                        List evaluation targets and scenarios.
  define --input <file.json>  Build and save an evaluation definition.
  show <definitionId>         Print a saved definition.
  run <definitionId>          Run both arms and build the blinded review bundle.
  review <comparisonId>       Record a user verdict from --input <file.json>.
  report <comparisonId>       Print the path of a comparison's report.
  model-review <comparisonId> Have the evaluation model review the bundle.
                              Needs --agent, --model and --effort.
  score                       Score stored runs with the target's scorecard.
                              Needs --arm-results or --definitions, and
                              --scorecard-version <version>.
                              --part <ids>        only these scorecard parts
                              --again             add another scoring to parts
                                                  already scored
                              --carry-over-from <version>
                                                  copy scorings of unchanged
                                                  parts from <version> before
                                                  scoring
  scores                      Report the scores of stored runs as Markdown.
                              --scorecard-version <version>
                                                  default: the scorecard's
                                                  current version
                              --output <file>     write the report to a file
                              --exclude <ids>     arm results to list but leave
                                                  out of averages and noise
                              --status            print which runs count and
                                                  which parts are scored,
                                                  instead of the report

  score and scores select runs with --arm-results <ids> or
  --definitions <ids> (every arm result stored for those definitions).
  Ids are comma-separated. --temp <dir> sets where scoring copies are made
  (default: the system temp folder).

Options:
  --catalog <dir>        Catalog root (default: skill-manager/evaluations)
  --store <dir>          Store root (default: skill-manager/evaluations-data)
  --timeout <minutes>    How long one task run may take (default: the adapter's
                         30 minutes, or SKILL_MANAGER_TASK_TIMEOUT_MINUTES)
`;

function parseArguments(argv) {
  const positional = [];
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (token.startsWith("--")) {
      const name = token.slice(2);
      const next = argv[index + 1];
      if (next === undefined || next.startsWith("--")) {
        options[name] = true;
      } else {
        options[name] = next;
        index += 1;
      }
    } else {
      positional.push(token);
    }
  }
  return { positional, options };
}

function buildCatalog(options) {
  return new EvaluationCatalog({
    rootPath: resolveCatalogRoot({ override: options.catalog || null }),
  });
}

function buildStore(options) {
  return new EvaluationStore({
    rootPath: resolveStoreRoot({ override: options.store || null }),
  });
}

function commandList(options) {
  const catalog = buildCatalog(options);
  const targets = catalog.listTargets();
  const scenarios = catalog.listScenarios();
  process.stdout.write(`Catalog root: ${catalog.rootPath}\n\n`);
  process.stdout.write(`Targets (${targets.length}):\n`);
  for (const target of targets) {
    process.stdout.write(`  ${target.id} [${target.shape}] ${target.description}\n`);
  }
  process.stdout.write(`\nScenarios (${scenarios.length}):\n`);
  for (const scenario of scenarios) {
    const checkSummary = scenario.checks.map((check) => check.id).join(", ") || "none";
    process.stdout.write(`  ${scenario.id} -> target ${scenario.targetId}; checks: ${checkSummary}\n`);
  }
  if (targets.length === 0 && scenarios.length === 0) {
    process.stdout.write("\nThe catalog is empty. Add fixtures and scenarios to populate it.\n");
  }
}

function commandDefine(options) {
  const inputPath = options.input;
  if (!inputPath || inputPath === true) {
    throw new Error("define requires --input <file.json>");
  }
  const request = JSON.parse(fs.readFileSync(path.resolve(inputPath), "utf8"));
  const catalog = buildCatalog(options);
  const store = buildStore(options);
  const builder = new EvaluationDefinitionBuilder({ catalog });
  const existingVersion = store.latestVersion(request.id);
  const definition = builder.build({
    ...request,
    version: existingVersion === null ? 1 : existingVersion + 1,
  });
  const savedPath = store.saveDefinition(definition);
  process.stdout.write(`Saved ${definition.id} v${definition.version} to ${savedPath}\n`);
  process.stdout.write(`Varied factor: ${definition.variedFactor}\n`);
  if (definition.guidanceDifferenceMode) {
    process.stdout.write(`Guidance difference mode: ${definition.guidanceDifferenceMode}\n`);
  }
  process.stdout.write(`Reference arm: ${definition.referenceArm.describe()}\n`);
  process.stdout.write(`Candidate arm: ${definition.candidateArm.describe()}\n`);
  process.stdout.write(`Comparability key: ${definition.comparabilityKey()}\n`);
}

function commandShow(positional, options) {
  const [, definitionId] = positional;
  if (!definitionId) {
    throw new Error("show requires a definition id");
  }
  const store = buildStore(options);
  const definition = store.loadDefinition(definitionId);
  process.stdout.write(`${JSON.stringify(definition.toJSON(), null, 2)}\n`);
}

function taskTimeoutFrom(options) {
  if (options.timeout === undefined) {
    return null;
  }
  const minutes = Number(options.timeout);
  if (options.timeout === true || !Number.isFinite(minutes) || minutes <= 0) {
    throw new Error(`--timeout needs a positive number of minutes, received ${JSON.stringify(options.timeout)}`);
  }
  return minutes * 60 * 1000;
}

function buildService(options) {
  return createEvaluationService({
    tempRootPath: options.temp || os.tmpdir(),
    userDataPath: null,
    taskTimeoutMs: taskTimeoutFrom(options),
  });
}

function describeProgress(event) {
  if (event.phase === "run-event") {
    return null;
  }
  if (event.phase === "run-started") {
    return `  ${event.role} run ${event.runIndex} started on ${event.agent}`;
  }
  if (event.phase === "run-finished") {
    const checks = (event.checks || []).map((check) => `${check.id}=${check.status}`).join(", ");
    return `  ${event.role} run ${event.runIndex}: ${event.status}${checks ? ` (${checks})` : ""}`;
  }
  if (event.phase === "arm-started") {
    return `${event.role} arm starting`;
  }
  return `${event.phase}`;
}

async function commandRun(positional, options) {
  const [, definitionId] = positional;
  if (!definitionId) {
    throw new Error("run requires a definition id");
  }
  const service = buildService(options);
  const result = await service.startEvaluation(definitionId, {
    onProgress: (event) => {
      const line = describeProgress(event);
      if (line) {
        process.stdout.write(`${line}\n`);
      }
    },
  });
  process.stdout.write(`\nComparison: ${result.comparisonId}\n`);
  process.stdout.write(`Varied factor: ${result.comparison.variedFactor}\n`);
  for (const note of result.comparison.drift) {
    process.stdout.write(`Drift: ${note}\n`);
  }
  process.stdout.write(`Review bundle: ${result.bundle.rootPath}\n`);
  process.stdout.write(`Blinding: ${result.bundle.blinding}\n`);
  process.stdout.write(
    `Rubric: ${result.bundle.rubric.join(", ")}\n` +
      "Read A/ and B/ in the bundle, then record a verdict with:\n" +
      `  node scripts/evaluate.js review ${result.comparisonId} --input verdict.json\n`
  );
}

async function commandReview(positional, options) {
  const [, comparisonId] = positional;
  if (!comparisonId || !options.input || options.input === true) {
    throw new Error("review requires a comparison id and --input <file.json>");
  }
  const service = buildService(options);
  const input = JSON.parse(fs.readFileSync(path.resolve(options.input), "utf8"));
  const result = service.addUserReview(comparisonId, input);
  process.stdout.write(`Report written to ${result.reportPath}\n`);
}

async function commandModelReview(positional, options) {
  const [, comparisonId] = positional;
  if (!comparisonId) {
    throw new Error("model-review requires a comparison id");
  }
  const { ArmConfiguration, GuidanceSet } = require("../electron/evaluation-definition");
  const service = buildService(options);
  const arm = new ArmConfiguration({
    agent: options.agent || "codex",
    model: options.model || "gpt-5.6-luna",
    effort: options.effort || "medium",
    guidanceSet: new GuidanceSet([]),
  });
  process.stdout.write(`Reviewing ${comparisonId} with ${arm.describe()}...\n`);
  const result = await service.addModelReview(comparisonId, { arm });
  process.stdout.write(`Report written to ${result.reportPath}\n`);
}

const SCORING_SHARED_OPTIONS = ["arm-results", "definitions", "scorecard-version", "catalog", "store", "temp"];
const SCORE_OPTIONS = [...SCORING_SHARED_OPTIONS, "part", "again", "carry-over-from"];
const SCORES_OPTIONS = [...SCORING_SHARED_OPTIONS, "output", "exclude", "status"];

function assertKnownOptions(options, known) {
  const unknown = Object.keys(options).find((name) => !known.includes(name));
  if (unknown) throw new Error(`Unknown option --${unknown}; run node scripts/evaluate.js for usage.`);
}

function idList(options, name) {
  const raw = options[name];
  if (raw === undefined) return [];
  if (raw === true) throw new Error(`--${name} needs a comma-separated list of ids`);
  return raw
    .split(",")
    .map((id) => id.trim())
    .filter((id) => id !== "");
}

function versionOption(options, { required }) {
  const version = options["scorecard-version"];
  if (version === true || (required && version === undefined)) {
    throw new Error("--scorecard-version needs a version, such as draft-1");
  }
  return version === undefined ? null : version;
}

function buildScoringService(options) {
  return createScoringService({
    tempRootPath: options.temp || os.tmpdir(),
    catalogRoot: options.catalog || null,
    storeRoot: options.store || null,
  });
}

function selectedRuns(service, options) {
  return service.selectRuns({
    armResultIds: idList(options, "arm-results"),
    definitionIds: idList(options, "definitions"),
  });
}

function plural(count, noun) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

function describeMeasures(measures) {
  const entries = Object.entries(measures);
  return entries.length === 0 ? "no measures" : entries.map(([name, value]) => `${name}=${value}`).join(", ");
}

function describeScoring(event) {
  if (event.phase === "started") {
    return `Scoring ${plural(event.runCount, "run")} under scorecard version ${event.version}`;
  }
  const { run } = event;
  if (event.phase === "run-skipped") {
    return `  ${run.label()}: not scored, ${event.reason}`;
  }
  if (event.phase === "already-scored") {
    return `  ${run.label()} ${event.partId}: already scored; --again adds another scoring`;
  }
  if (event.phase === "scoring") {
    return `  ${run.label()} ${event.partId}: scoring...`;
  }
  const { record } = event;
  return (
    `  ${run.label()} ${record.partId}: ${record.status} (${describeMeasures(record.measures)})` +
    `${record.summary ? `\n    ${record.summary}` : ""}\n    saved to ${event.recordPath}`
  );
}

async function commandScore(options) {
  assertKnownOptions(options, SCORE_OPTIONS);
  const version = versionOption(options, { required: true });
  const service = buildScoringService(options);
  const runs = selectedRuns(service, options);
  const fromVersion = options["carry-over-from"];
  if (fromVersion === true) throw new Error("--carry-over-from needs a scorecard version");
  if (fromVersion !== undefined) {
    const { carried, notCarried } = service.carryOver({ runs, fromVersion, toVersion: version });
    process.stdout.write(`Carried over from ${fromVersion} to ${version}: ${carried.length}\n`);
    for (const entry of carried) {
      process.stdout.write(`  ${entry.run.label()} ${entry.record.partId} -> ${entry.recordPath}\n`);
    }
    for (const entry of notCarried) {
      process.stdout.write(`  ${entry.run.label()} ${entry.partId}: the part changed, so it is scored again\n`);
    }
  }
  const result = await service.scoreRuns({
    runs,
    version,
    partIds: options.part === undefined ? null : idList(options, "part"),
    again: options.again === true,
    onProgress: (event) => process.stdout.write(`${describeScoring(event)}\n`),
  });
  const failed = result.scored.filter((entry) => entry.record.isError()).length;
  const skipped = result.skipped.length;
  process.stdout.write(
    `Scored ${plural(result.scored.length, "part")}, ${result.alreadyScored.length} already scored; ` +
      `skipped ${plural(skipped, "run")} that ${skipped === 1 ? "does" : "do"} not count` +
      `${failed > 0 ? `; ${failed} failed, the next score tries them again` : ""}.\n`
  );
  return failed > 0 ? 1 : 0;
}

function describePartStatus(part) {
  return `${part.partId}: ${plural(part.scorings, "scoring")}${part.errors > 0 ? `, ${part.errors} with errors` : ""}`;
}

function commandScores(options) {
  assertKnownOptions(options, SCORES_OPTIONS);
  const service = buildScoringService(options);
  const runs = selectedRuns(service, options);
  const namedVersion = versionOption(options, { required: false });
  if (namedVersion !== null) service.assertScoredUnder({ runs, version: namedVersion });
  const version = namedVersion || service.currentVersion(runs);
  if (options.output === true) throw new Error("--output needs a file path");
  if (options.status === true) {
    process.stdout.write(`Scorecard version ${version}\n`);
    for (const entry of service.status({ runs, version })) {
      const counting = entry.reason === null ? "counts" : `does not count (${entry.reason})`;
      const parts = entry.parts.length === 0 ? "not scored" : entry.parts.map(describePartStatus).join("; ");
      process.stdout.write(`  ${entry.run.label()}: ${counting}; ${parts}\n`);
    }
    return 0;
  }
  const markdown = service
    .report({ runs, version, excludedArmResultIds: idList(options, "exclude") })
    .toMarkdown();
  if (options.output === undefined) {
    process.stdout.write(markdown);
    return 0;
  }
  const outputPath = path.resolve(options.output);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, markdown, "utf8");
  process.stdout.write(`Report written to ${outputPath}\n`);
  return 0;
}

function commandReport(positional, options) {
  const [, comparisonId] = positional;
  if (!comparisonId) {
    throw new Error("report requires a comparison id");
  }
  const service = buildService(options);
  process.stdout.write(`${service.store.reportPath(comparisonId)}\n`);
}

function main(argv) {
  const { positional, options } = parseArguments(argv);
  const [command] = positional;
  switch (command) {
    case "list":
      commandList(options);
      return 0;
    case "define":
      commandDefine(options);
      return 0;
    case "show":
      commandShow(positional, options);
      return 0;
    case "run":
      return commandRun(positional, options);
    case "review":
      return commandReview(positional, options);
    case "model-review":
      return commandModelReview(positional, options);
    case "report":
      commandReport(positional, options);
      return 0;
    case "score":
      return commandScore(options);
    case "scores":
      return commandScores(options);
    default:
      process.stdout.write(USAGE);
      return command === undefined ? 0 : 1;
  }
}

Promise.resolve()
  .then(() => main(process.argv.slice(2)))
  .then((code) => {
    process.exitCode = code || 0;
  })
  .catch((error) => {
    process.stderr.write(`${error.name}: ${error.message}\n`);
    process.exitCode = 1;
  });

const { ArmResult } = require("./evaluation-arm-result");

class ScoreReportError extends Error {}

const NO_VALUE = "-";
const NO_SCORINGS = "No scorings under this version.";
const MINUTE_MS = 60 * 1000;

class MeasureKey {
  constructor({ partId, name, direction }) {
    this.partId = partId;
    this.name = name;
    this.direction = direction;
    this.text = `${partId}.${name}`;
    Object.freeze(this);
  }

  isDuration() {
    return this.name.endsWith("Ms");
  }

  static allIn(scorings) {
    const keys = new Map();
    for (const record of scorings.filter((scoring) => !scoring.isError())) {
      for (const name of Object.keys(record.measures)) {
        const key = new MeasureKey({ partId: record.partId, name, direction: record.measureDirections[name] || null });
        keys.set(key.text, key);
      }
    }
    return [...keys.values()].sort((left, right) => left.text.localeCompare(right.text));
  }
}

class MeasureValues {
  constructor(values) {
    this.values = values;
  }

  count() {
    return this.values.length;
  }

  average() {
    return this.values.reduce((total, value) => total + value, 0) / this.values.length;
  }

  spread() {
    return Math.max(...this.values) - Math.min(...this.values);
  }

  worst(direction) {
    if (direction === "lower") return Math.max(...this.values);
    if (direction === "higher") return Math.min(...this.values);
    return null;
  }

  summary(direction) {
    if (this.count() === 0) return { runs: 0, average: null, worst: null, spread: null };
    return {
      runs: this.count(),
      average: this.average(),
      worst: this.worst(direction),
      spread: this.count() < 2 ? null : this.spread(),
    };
  }

  static meanSpread(groups) {
    const spreads = groups.filter((group) => group.count() >= 2).map((group) => group.spread());
    return spreads.length === 0 ? null : new MeasureValues(spreads).average();
  }
}

class RunRow {
  constructor({ run, scorings, excluded, configurationLabel, measures }) {
    this.run = run;
    this.armResultId = run.armResultId;
    this.label = run.label();
    this.configurationLabel = configurationLabel;
    this.counts = run.counts();
    this.reason = run.notCountedReason();
    this.excluded = excluded;
    this.agentVersion = run.agentVersion();
    this.scorings = scorings;
    this.values = Object.freeze(
      Object.fromEntries(
        measures.map((key) => {
          const scored = this.scoringValues(key);
          return [key.text, { value: scored.count() === 0 ? null : scored.average(), scorings: scored.count() }];
        })
      )
    );
    Object.freeze(this);
  }

  // Excluded and non-counting runs are shown but never enter averages, worst runs, spreads or noise.
  isIncluded() {
    return this.counts && !this.excluded;
  }

  scoringValues(key) {
    return new MeasureValues(
      this.scorings
        .filter((record) => !record.isError() && record.partId === key.partId)
        .map((record) => record.measures[key.name])
        .filter((value) => typeof value === "number")
    );
  }

  hasErrorFor(partId) {
    return this.scorings.some((record) => record.isError() && record.partId === partId);
  }

  valueOf(key) {
    return this.values[key.text].value;
  }
}

class ConfigurationSummary {
  constructor({ label, configuration, rows, measures }) {
    this.label = label;
    this.description = configuration.description;
    this.subjects = configuration.subjects;
    this.rows = Object.freeze([...rows]);
    this.measures = Object.freeze(
      Object.fromEntries(measures.map((key) => [key.text, this.valuesOf(key).summary(key.direction)]))
    );
    this.activation = Object.freeze(this.countActivation());
    Object.freeze(this);
  }

  includedRows() {
    return this.rows.filter((row) => row.isIncluded());
  }

  get armResultIds() {
    return [...new Set(this.rows.map((row) => row.armResultId))];
  }

  get agentVersions() {
    return [...new Set(this.includedRows().map((row) => row.agentVersion).filter(Boolean))].sort();
  }

  valuesOf(key) {
    return new MeasureValues(
      this.includedRows()
        .map((row) => row.valueOf(key))
        .filter((value) => value !== null)
    );
  }

  countActivation() {
    const summary = ArmResult.activationOf(
      this.subjects,
      this.includedRows().map((row) => row.run.runRecord)
    );
    return Object.fromEntries(
      Object.entries(summary)
        .filter(([, entry]) => entry.state !== "always-in-context")
        .map(([name, entry]) => [name, { activated: entry.activated, runs: entry.totalRuns }])
    );
  }
}

class ScoreReport {
  constructor({ version, rows, configurations, measures, noise }) {
    this.version = version;
    this.rows = rows;
    this.configurations = configurations;
    this.measures = measures;
    this.noise = noise;
  }

  static build({ version, entries, excludedArmResultIds = [] }) {
    ScoreReport.assertSelected(entries, excludedArmResultIds);
    const measures = MeasureKey.allIn(entries.flatMap((entry) => entry.scorings));
    const groups = ScoreReport.configurationGroups(entries);
    const rows = entries.map(
      ({ run, scorings }) =>
        new RunRow({
          run,
          scorings,
          measures,
          excluded: excludedArmResultIds.includes(run.armResultId),
          configurationLabel: groups.get(run.configuration().key).label,
        })
    );
    const configurations = [...groups.values()].map(
      ({ label, configuration }) =>
        new ConfigurationSummary({
          label,
          configuration,
          rows: rows.filter((row) => row.configurationLabel === label),
          measures,
        })
    );
    const noise = ScoreReport.noiseOf(measures, rows, configurations);
    return new ScoreReport({ version, rows, configurations, measures, noise });
  }

  static assertSelected(entries, excludedArmResultIds) {
    const selected = new Set(entries.map((entry) => entry.run.armResultId));
    const unknown = excludedArmResultIds.filter((id) => !selected.has(id));
    if (unknown.length > 0) {
      throw new ScoreReportError(`Cannot exclude arm results that are not selected: ${unknown.join(", ")}.`);
    }
  }

  static configurationGroups(entries) {
    const groups = new Map();
    for (const { run } of entries) {
      const configuration = run.configuration();
      if (!groups.has(configuration.key)) {
        groups.set(configuration.key, { label: `C${groups.size + 1}`, configuration });
      }
    }
    return groups;
  }

  static noiseOf(measures, rows, configurations) {
    const included = rows.filter((row) => row.isIncluded());
    return Object.fromEntries(
      measures.map((key) => [
        key.text,
        {
          run: MeasureValues.meanSpread(configurations.map((summary) => summary.valuesOf(key))),
          scoring: MeasureValues.meanSpread(included.map((row) => row.scoringValues(key))),
        },
      ])
    );
  }

  partIds() {
    return [...new Set(this.measures.map((key) => key.partId))];
  }

  toMarkdown() {
    return new ScoreReportMarkdown(this).render();
  }
}

class ScoreReportMarkdown {
  constructor(report) {
    this.report = report;
  }

  number(value, key) {
    if (value === null || value === undefined) return NO_VALUE;
    const text = Number.isInteger(value)
      ? value.toLocaleString("en-US")
      : value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return key.isDuration() ? `${text} (${(value / MINUTE_MS).toFixed(1)} min)` : text;
  }

  table(header, rows) {
    return [
      `| ${header.join(" | ")} |`,
      `|${header.map(() => "---").join("|")}|`,
      ...rows.map((cells) => `| ${cells.join(" | ")} |`),
    ];
  }

  subjectLabel(subject) {
    return `${subject.name}@${subject.fingerprint.replace(/^sha256:/, "").slice(0, 8)}`;
  }

  rowLabel(row) {
    return `${row.label}${row.excluded ? " (excluded)" : ""}${row.counts ? "" : " (does not count)"}`;
  }

  configurationSection() {
    const { configurations } = this.report;
    const identities = (configuration) => configuration.subjects.map((subject) => this.subjectLabel(subject));
    const shared = identities(configurations[0] || { subjects: [] }).filter((identity) =>
      configurations.every((configuration) => identities(configuration).includes(identity))
    );
    const rows = configurations.map((configuration) => {
      const differing = identities(configuration).filter((identity) => !shared.includes(identity));
      return [
        configuration.label,
        configuration.armResultIds.join(", "),
        configuration.description,
        differing.length === 0 ? NO_VALUE : differing.join(", "),
      ];
    });
    return [
      "## Configurations",
      "",
      ...this.table(["Configuration", "Arm results", "Agent/model/effort", "Differs by"], rows),
      "",
      `Shared by every configuration: ${shared.length === 0 ? "nothing" : shared.join(", ")}`,
    ];
  }

  runCell(row, key) {
    const value = row.valueOf(key);
    if (value !== null) return this.number(value, key);
    return row.hasErrorFor(key.partId) ? "error" : NO_VALUE;
  }

  partRunTable(partId) {
    const { measures, rows } = this.report;
    const ofPart = measures.filter((key) => key.partId === partId);
    return [
      "",
      `### ${partId}`,
      "",
      ...this.table(
        ["Run", ...ofPart.map((key) => key.name)],
        rows.map((row) => [this.rowLabel(row), ...ofPart.map((key) => this.runCell(row, key))])
      ),
    ];
  }

  runSection() {
    const { rows } = this.report;
    const partIds = this.report.partIds();
    return [
      "## Runs",
      "",
      ...this.table(
        ["Run", "Configuration", "CLI version"],
        rows.map((row) => [this.rowLabel(row), row.configurationLabel, row.agentVersion || NO_VALUE])
      ),
      ...(partIds.length === 0 ? ["", NO_SCORINGS] : partIds.flatMap((partId) => this.partRunTable(partId))),
    ];
  }

  configurationMeasuresSection() {
    const { configurations, measures } = this.report;
    const rows = configurations.flatMap((configuration) =>
      measures.map((key) => {
        const summary = configuration.measures[key.text];
        return [
          configuration.label,
          key.text,
          String(summary.runs),
          this.number(summary.average, key),
          this.number(summary.worst, key),
          this.number(summary.spread, key),
        ];
      })
    );
    return [
      "## By configuration",
      "",
      "Over the runs that count and are not excluded.",
      "",
      ...(measures.length === 0
        ? [NO_SCORINGS]
        : this.table(["Configuration", "Measure", "Runs", "Average", "Worst run", "Spread"], rows)),
    ];
  }

  noiseSection() {
    const { measures, noise } = this.report;
    return [
      "## Noise",
      "",
      "Run noise is the mean spread between runs of one configuration; " +
        "scoring noise is the mean spread between scorings of one run. " +
        "Needs two runs per configuration (run noise) or two scorings per run (scoring noise).",
      "",
      ...(measures.length === 0
        ? [NO_SCORINGS]
        : this.table(
            ["Measure", "Run noise", "Scoring noise"],
            measures.map((key) => [
              key.text,
              this.number(noise[key.text].run, key),
              this.number(noise[key.text].scoring, key),
            ])
          )),
    ];
  }

  activationSection() {
    const { configurations } = this.report;
    const named = configurations.flatMap((configuration) => Object.keys(configuration.activation));
    const subjects = [...new Set(named)].sort();
    if (subjects.length === 0) return ["## Activation", "", "No skills or referenced documents."];
    return [
      "## Activation",
      "",
      ...this.table(
        ["Subject", ...configurations.map((configuration) => configuration.label)],
        subjects.map((subject) => [
          subject,
          ...configurations.map((configuration) => {
            const counted = configuration.activation[subject];
            return counted ? `${counted.activated} of ${counted.runs}` : NO_VALUE;
          }),
        ])
      ),
    ];
  }

  listSection(title, lines) {
    return [`## ${title}`, "", ...(lines.length === 0 ? ["None."] : lines.map((line) => `- ${line}`))];
  }

  render() {
    const { rows, configurations, version } = this.report;
    const sections = [
      [`# Scores under scorecard version ${version}`],
      this.configurationSection(),
      this.runSection(),
      this.configurationMeasuresSection(),
      this.noiseSection(),
      this.activationSection(),
      this.listSection(
        "Runs that do not count",
        rows.filter((row) => !row.counts).map((row) => `${row.label}: ${row.reason}`)
      ),
      this.listSection("Excluded runs", rows.filter((row) => row.excluded).map((row) => row.label)),
      this.listSection(
        "CLI versions",
        configurations.map((configuration) => {
          const versions = configuration.agentVersions;
          const changed = versions.length > 1 ? " (changed within the configuration)" : "";
          return `${configuration.label}: ${versions.join(", ") || NO_VALUE}${changed}`;
        })
      ),
    ];
    return `${sections.map((lines) => lines.join("\n")).join("\n\n")}\n`;
  }
}

module.exports = {
  ScoreReportError,
  ScoreReport,
};

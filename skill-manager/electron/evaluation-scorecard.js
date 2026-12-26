const fs = require("fs");
const path = require("path");

const { RUN_ROLES } = require("./evaluation-agent-runner");
const { fingerprintDirectory, fingerprintValues } = require("./evaluation-fingerprint");
const { readJsonFile } = require("./evaluation-fs");

class ScorecardError extends Error {}

const SCORECARD_FILENAME = "scorecard.json";
const MEASURE_DIRECTIONS = ["lower", "higher"];
const NAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
const PART_ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/;
const MINUTE_MS = 60 * 1000;
const DEFAULT_SCORING_AGENT = Object.freeze({ agent: "claude", model: "claude-opus-5-6", effort: "high" });
const COMMON_FIELDS = [
  "id",
  "kind",
  "timeoutMinutes",
  "needsBuild",
  "buildFailureMeasures",
  "blinded",
  "decides",
  "measures",
];

class ScorecardFields {
  constructor(raw, label) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      throw new ScorecardError(`${label} must be a JSON object.`);
    }
    this.raw = raw;
    this.label = label;
  }

  assertOnly(allowedFields) {
    const unknown = Object.keys(this.raw).filter((name) => !allowedFields.includes(name));
    if (unknown.length > 0) throw new ScorecardError(`${this.label} has unknown fields: ${unknown.join(", ")}.`);
  }

  name(field, pattern = NAME_PATTERN) {
    const value = this.raw[field];
    if (typeof value !== "string" || !pattern.test(value)) {
      throw new ScorecardError(
        `${this.label} ${field} must match ${pattern}, received ${JSON.stringify(value)}.`
      );
    }
    return value;
  }

  oneOf(field, allowed) {
    const value = this.raw[field];
    if (!allowed.includes(value)) {
      throw new ScorecardError(
        `${this.label} ${field} must be one of ${allowed.join(", ")}, received ${JSON.stringify(value)}.`
      );
    }
    return value;
  }

  flag(field) {
    const value = this.raw[field];
    if (value === undefined) return false;
    if (typeof value !== "boolean") {
      throw new ScorecardError(`${this.label} ${field} must be true or false, received ${JSON.stringify(value)}.`);
    }
    return value;
  }

  textOr(field, fallback) {
    const value = this.raw[field];
    if (value === undefined) return fallback;
    if (typeof value !== "string" || value.trim() === "") {
      throw new ScorecardError(`${this.label} ${field} must be a non-empty string, received ${JSON.stringify(value)}.`);
    }
    return value;
  }

  timeoutMs() {
    const minutes = this.raw.timeoutMinutes;
    if (!(typeof minutes === "number" && Number.isFinite(minutes) && minutes > 0)) {
      throw new ScorecardError(
        `${this.label} timeoutMinutes must be a positive number, received ${JSON.stringify(minutes)}.`
      );
    }
    return minutes * MINUTE_MS;
  }

  fileIn(folderPath, field, fileSystem) {
    const relativePath = this.raw[field];
    if (typeof relativePath !== "string" || relativePath.trim() === "") {
      throw new ScorecardError(`${this.label} ${field} must name a file in ${folderPath}.`);
    }
    const filePath = path.resolve(folderPath, relativePath);
    if (!fileSystem.existsSync(filePath)) {
      throw new ScorecardError(`${this.label} ${field} ${filePath} does not exist.`);
    }
    return filePath;
  }

  measureDirections() {
    const measures = this.raw.measures;
    if (!measures || typeof measures !== "object" || Object.keys(measures).length === 0) {
      throw new ScorecardError(
        `${this.label} measures must name each measure with "lower" or "higher" as the better direction.`
      );
    }
    for (const [name, direction] of Object.entries(measures)) {
      if (!MEASURE_DIRECTIONS.includes(direction)) {
        throw new ScorecardError(
          `${this.label} measure ${name} must be "lower" or "higher", received ${JSON.stringify(direction)}.`
        );
      }
    }
    return { ...measures };
  }

  buildFailureMeasures(needsBuild, measureDirections) {
    const measures = this.raw.buildFailureMeasures;
    if (!needsBuild) {
      if (measures !== undefined) {
        throw new ScorecardError(`${this.label} declares buildFailureMeasures but does not need the built tool.`);
      }
      return null;
    }
    if (!measures || typeof measures !== "object" || Object.keys(measures).length === 0) {
      throw new ScorecardError(
        `${this.label} needs the built tool, so it must give buildFailureMeasures: ` +
          "what it records when the build fails."
      );
    }
    for (const [name, value] of Object.entries(measures)) {
      if (!(name in measureDirections) || !(typeof value === "number" && Number.isFinite(value))) {
        throw new ScorecardError(
          `${this.label} buildFailureMeasures ${name} must be a number for one of its declared measures.`
        );
      }
    }
    const missing = Object.keys(measureDirections).filter((name) => !(name in measures));
    if (missing.length > 0) {
      throw new ScorecardError(
        `${this.label} buildFailureMeasures must give every declared measure; missing ${missing.join(", ")}.`
      );
    }
    return { ...measures };
  }

  // Key order is sorted so that reformatting scorecard.json does not move a fingerprint.
  canonicalText() {
    const sortKeys = (value) => {
      if (Array.isArray(value)) return value.map(sortKeys);
      if (!value || typeof value !== "object") return value;
      return Object.fromEntries(
        Object.keys(value)
          .sort()
          .map((key) => [key, sortKeys(value[key])])
      );
    };
    return JSON.stringify(sortKeys(this.raw));
  }
}

class ScorecardPart {
  constructor({ fields, folderPath, checksPath, fingerprint }) {
    this.id = fields.name("id", PART_ID_PATTERN);
    this.kind = fields.oneOf("kind", PART_KINDS);
    this.folderPath = folderPath;
    this.checksPath = checksPath;
    this.fingerprint = fingerprint;
    this.timeoutMs = fields.timeoutMs();
    this.needsBuild = fields.flag("needsBuild");
    this.blinded = fields.flag("blinded");
    this.decides = fields.flag("decides");
    this.measureDirections = Object.freeze(fields.measureDirections());
    const buildFailureMeasures = fields.buildFailureMeasures(this.needsBuild, this.measureDirections);
    this.buildFailureMeasures = buildFailureMeasures ? Object.freeze(buildFailureMeasures) : null;
  }

  static runsScripts() {
    return false;
  }

  // The fixture's check helpers belong to a part only when it runs scripts that may reuse them.
  static fingerprintOf({ fields, folderPath, checksPath, fileSystem }) {
    if (!fileSystem.existsSync(folderPath)) {
      throw new ScorecardError(`Scorecard part ${fields.raw.id} has no folder at ${folderPath}.`);
    }
    const checks =
      this.runsScripts(fields) && fileSystem.existsSync(checksPath)
        ? fingerprintDirectory(checksPath, fileSystem)
        : "no-check-helpers";
    return fingerprintValues([fingerprintDirectory(folderPath, fileSystem), fields.canonicalText(), checks]);
  }
}

class ScriptPart extends ScorecardPart {
  constructor({ fields, folderPath, checksPath, fingerprint, fileSystem }) {
    fields.assertOnly([...COMMON_FIELDS, "script"]);
    super({ fields, folderPath, checksPath, fingerprint });
    this.scriptPath = fields.fileIn(folderPath, "script", fileSystem);
    Object.freeze(this);
  }

  static runsScripts() {
    return true;
  }
}

class AgentPart extends ScorecardPart {
  constructor({ fields, folderPath, checksPath, fingerprint, fileSystem }) {
    fields.assertOnly([...COMMON_FIELDS, "brief", "role", "model", "effort", "followUp"]);
    super({ fields, folderPath, checksPath, fingerprint });
    this.briefPath = fields.fileIn(folderPath, "brief", fileSystem);
    this.role = fields.oneOf("role", RUN_ROLES);
    this.scoringAgent = Object.freeze({
      agent: DEFAULT_SCORING_AGENT.agent,
      model: fields.textOr("model", DEFAULT_SCORING_AGENT.model),
      effort: fields.textOr("effort", DEFAULT_SCORING_AGENT.effort),
    });
    this.followUp = AgentPart.readFollowUp(fields, folderPath, fileSystem);
    Object.freeze(this);
  }

  static readFollowUp(fields, folderPath, fileSystem) {
    if (fields.raw.followUp === undefined) return null;
    const followUpFields = new ScorecardFields(fields.raw.followUp, `${fields.label} followUp`);
    followUpFields.assertOnly(["script", "timeoutMinutes"]);
    return Object.freeze({
      scriptPath: followUpFields.fileIn(folderPath, "script", fileSystem),
      timeoutMs: followUpFields.timeoutMs(),
    });
  }

  static runsScripts(fields) {
    return fields.raw.followUp !== undefined;
  }
}

const PART_TYPES = { script: ScriptPart, agent: AgentPart };
const PART_KINDS = Object.keys(PART_TYPES);

class Scorecard {
  constructor({ rootPath, version, parts }) {
    this.rootPath = rootPath;
    this.version = version;
    this.parts = Object.freeze([...parts]);
    Object.freeze(this);
  }

  part(id) {
    const found = this.parts.find((part) => part.id === id);
    if (!found) {
      throw new ScorecardError(
        `Scorecard version ${this.version} has no part ${JSON.stringify(id)}; its parts are ` +
          `${this.parts.map((part) => part.id).join(", ")}.`
      );
    }
    return found;
  }

  partsNamed(ids = null) {
    return ids === null ? [...this.parts] : ids.map((id) => this.part(id));
  }

  static load({ rootPath, checksPath, fileSystem = fs }) {
    const filePath = path.join(rootPath, SCORECARD_FILENAME);
    if (!fileSystem.existsSync(filePath)) throw new ScorecardError(`No scorecard at ${filePath}.`);
    let raw;
    try {
      raw = readJsonFile(filePath, fileSystem);
    } catch (error) {
      throw new ScorecardError(`${filePath} is not valid JSON: ${error.message}`);
    }
    const document = new ScorecardFields(raw, filePath);
    document.assertOnly(["version", "parts"]);
    const version = document.name("version");
    if (!Array.isArray(raw.parts) || raw.parts.length === 0) {
      throw new ScorecardError(`${filePath} must list at least one part.`);
    }
    const parts = raw.parts.map((rawPart, index) =>
      Scorecard.readPart({
        fields: new ScorecardFields(rawPart, `${filePath} part ${rawPart && rawPart.id ? rawPart.id : index + 1}`),
        rootPath,
        checksPath,
        fileSystem,
      })
    );
    const seen = new Set();
    for (const part of parts) {
      if (seen.has(part.id)) throw new ScorecardError(`${filePath}: part id ${JSON.stringify(part.id)} appears twice.`);
      seen.add(part.id);
    }
    return new Scorecard({ rootPath, version, parts });
  }

  static readPart({ fields, rootPath, checksPath, fileSystem }) {
    const PartType = PART_TYPES[fields.oneOf("kind", PART_KINDS)];
    const folderPath = path.join(rootPath, fields.name("id", PART_ID_PATTERN));
    const fingerprint = PartType.fingerprintOf({ fields, folderPath, checksPath, fileSystem });
    return new PartType({ fields, folderPath, checksPath, fingerprint, fileSystem });
  }
}

class ScorecardLibrary {
  constructor({ catalog, fileSystem = fs }) {
    this.catalog = catalog;
    this.fileSystem = fileSystem;
  }

  forTarget(targetId) {
    return Scorecard.load({
      rootPath: path.join(this.catalog.scorecardsPath(), targetId),
      checksPath: this.catalog.getTarget(targetId).checksPath,
      fileSystem: this.fileSystem,
    });
  }
}

module.exports = {
  ScorecardError,
  Scorecard,
  ScorecardLibrary,
};

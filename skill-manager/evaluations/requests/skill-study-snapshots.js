// The two setups the skill contribution study compares, as snapshots in the catalog.
const fs = require("fs");
const path = require("path");

const { SkillDiscovery } = require("../../electron/skill-discovery");
const { AnchorWordDocuments } = require("./anchor-word-documents");

const CATALOG_ROOT = path.resolve(__dirname, "..");
const REPOSITORY_ROOT = path.resolve(CATALOG_ROOT, "..", "..");
const SNAPSHOT_ROOT = "subjects/skill-study";
const FOLDED_CODING_QUALITY = path.join(REPOSITORY_ROOT, "coding-quality.md");
const FOLDED_DOCUMENTS = {
  instructionFile: "instruction-file-claude.md",
  plans: "plans.md",
  codingQuality: "coding-quality.md",
};
const KEPT_SKILLS = ["code-quality-review", "plan-review"];

// A skill whose name is an ordinary word counts as named only in backticks.
const IN_SCOPE_SKILLS = [
  { name: "code-quality-review", pack: "repository", source: "skills/code-quality-review" },
  { name: "plan-review", pack: "repository", source: "skills/plan-review" },
  { name: "pre-commit-self-review", pack: "97", source: ".agents/skills/pre-commit-self-review" },
  { name: "receiving-code-review", pack: "superpowers", source: ".agents/skills/receiving-code-review" },
  { name: "testing-discipline", pack: "97", source: ".agents/skills/testing-discipline" },
  { name: "writing-clean-code", pack: "97", source: ".agents/skills/writing-clean-code" },
  { name: "domain-modeling", pack: "97", source: ".agents/skills/domain-modeling" },
  { name: "api-and-interface-design", pack: "97", source: ".agents/skills/api-and-interface-design" },
  { name: "error-and-correctness-traps", pack: "97", source: ".agents/skills/error-and-correctness-traps" },
  { name: "observability", pack: "97", source: ".agents/skills/observability", ordinaryWord: true },
  { name: "build-deploy-and-tooling", pack: "97", source: ".agents/skills/build-deploy-and-tooling" },
  { name: "before-you-refactor", pack: "97", source: ".agents/skills/before-you-refactor" },
  { name: "systematic-debugging", pack: "superpowers", source: ".agents/skills/systematic-debugging" },
  { name: "using-97", pack: "97", source: ".agents/skills/using-97" },
  { name: "using-superpowers", pack: "superpowers", source: ".agents/skills/using-superpowers" },
];

class SetupSnapshot {
  constructor(setName) {
    this.setName = setName;
    this.catalogPath = `${SNAPSHOT_ROOT}/${setName}`;
    this.rootPath = path.join(CATALOG_ROOT, this.catalogPath);
  }

  exists() {
    return fs.existsSync(this.rootPath);
  }

  requireExists() {
    if (!this.exists()) throw new Error(`There is no ${this.setName} snapshot at ${this.rootPath}.`);
  }

  skillNames() {
    this.requireExists();
    return fs
      .readdirSync(this.rootPath, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
  }

  skillPath(name) {
    return path.join(this.rootPath, name);
  }

  skillSubjects() {
    return this.skillNames().map((name) => ({ kind: "skill", name, sourcePath: `${this.catalogPath}/${name}` }));
  }
}

class CurrentSetupSnapshot extends SetupSnapshot {
  constructor() {
    super("current");
  }

  create() {
    if (this.exists()) {
      throw new Error(`The current snapshot already exists at ${this.rootPath}; it is never overwritten.`);
    }
    // Copying into a sibling first keeps a failed copy from blocking the next attempt.
    const partialPath = `${this.rootPath}.partial`;
    fs.rmSync(partialPath, { recursive: true, force: true });
    for (const skill of IN_SCOPE_SKILLS) {
      fs.cpSync(path.join(REPOSITORY_ROOT, skill.source), path.join(partialPath, skill.name), { recursive: true });
    }
    fs.renameSync(partialPath, this.rootPath);
  }

  documents() {
    return AnchorWordDocuments.repositorySnapshot({
      catalogRoot: CATALOG_ROOT,
      codingQualitySnapshot: "coding-quality-v2.md",
    });
  }

  // A null difference means the snapshot matches its source.
  comparisons() {
    return IN_SCOPE_SKILLS.map(({ name, pack, source }) => ({
      name,
      pack,
      difference: new DirectoryComparison(
        path.join(REPOSITORY_ROOT, source),
        this.skillPath(name)
      ).firstDifference(),
    }));
  }
}

class FoldedSetupSnapshot extends SetupSnapshot {
  constructor() {
    super("folded");
  }

  documents() {
    this.requireExists();
    return new AnchorWordDocuments({
      catalogRoot: CATALOG_ROOT,
      instructionFile: `${this.catalogPath}/${FOLDED_DOCUMENTS.instructionFile}`,
      plans: `${this.catalogPath}/${FOLDED_DOCUMENTS.plans}`,
      codingQuality: `${this.catalogPath}/${FOLDED_DOCUMENTS.codingQuality}`,
    });
  }

  problemsAgainst(currentSetup) {
    const missing = this.missingDocumentProblems();
    return [
      ...missing,
      ...this.skillSetProblems(),
      ...this.skillFileProblems(),
      ...this.removedSkillProblems(),
      ...(missing.length > 0 ? [] : [...this.codingQualityProblems(), ...this.pointerProblems(currentSetup)]),
    ];
  }

  missingDocumentProblems() {
    return Object.values(FOLDED_DOCUMENTS)
      .filter((file) => !fs.existsSync(path.join(this.rootPath, file)))
      .map((file) => this.missingProblem(file));
  }

  missingProblem(name) {
    return `${name}: missing`;
  }

  skillSetProblems() {
    const names = this.skillNames();
    return [
      ...KEPT_SKILLS.filter((name) => !names.includes(name)).map((name) => this.missingProblem(name)),
      ...names.filter((name) => !KEPT_SKILLS.includes(name)).map((name) => `${name}: is not a kept skill`),
    ];
  }

  skillFileProblems() {
    const discovery = new SkillDiscovery({ fileSystem: fs });
    const problems = [];
    for (const name of this.skillNames()) {
      const skillFile = path.join(this.skillPath(name), "SKILL.md");
      if (!fs.existsSync(skillFile)) {
        problems.push(`${name}: has no SKILL.md`);
        continue;
      }
      const metadata = discovery.parseSkillMetadata(fs.readFileSync(skillFile, "utf8"));
      for (const key of ["name", "description"].filter((field) => !metadata[field])) {
        problems.push(`${name}: SKILL.md has no ${key}`);
      }
    }
    return problems;
  }

  codingQualityProblems() {
    const file = FOLDED_DOCUMENTS.codingQuality;
    const matches = fs.readFileSync(path.join(this.rootPath, file)).equals(fs.readFileSync(FOLDED_CODING_QUALITY));
    return matches ? [] : [`${file}: differs from the repository's ${path.basename(FOLDED_CODING_QUALITY)}`];
  }

  // The pointer wording changes how often an agent reads a document, so both setups must share it.
  pointerProblems(currentSetup) {
    const currentPointers = currentSetup.documents().pointerTexts();
    return Object.entries(this.documents().pointerTexts())
      .filter(([name, text]) => text !== currentPointers[name])
      .map(([name]) => `${name}: its pointer text differs from the current setup's`);
  }

  removedSkillProblems() {
    const removed = IN_SCOPE_SKILLS.filter((skill) => !KEPT_SKILLS.includes(skill.name));
    return new DirectoryFiles(this.rootPath).relativePaths().flatMap((file) => {
      const text = fs.readFileSync(path.join(this.rootPath, file), "utf8");
      return removed
        .filter((skill) => this.mentions(text, skill))
        .map((skill) => `${file}: names removed skill ${skill.name}`);
    });
  }

  mentions(text, { name, ordinaryWord }) {
    if (ordinaryWord) return text.includes(`\`${name}\``);
    return new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(text);
  }
}

class DirectoryComparison {
  constructor(sourceRoot, copyRoot) {
    this.sourceRoot = sourceRoot;
    this.copyRoot = copyRoot;
  }

  firstDifference() {
    if (!fs.existsSync(this.copyRoot)) return "no snapshot";
    const sourceFiles = new DirectoryFiles(this.sourceRoot).relativePaths();
    const copyFiles = new DirectoryFiles(this.copyRoot).relativePaths();
    const missing = sourceFiles.find((file) => !copyFiles.includes(file));
    if (missing) return `${missing} missing from the snapshot`;
    const extra = copyFiles.find((file) => !sourceFiles.includes(file));
    if (extra) return `${extra} is not in the source`;
    const changed = sourceFiles.find((file) => !this.sameBytes(file));
    return changed ? `${changed} has different bytes` : null;
  }

  sameBytes(file) {
    return fs.readFileSync(path.join(this.sourceRoot, file)).equals(fs.readFileSync(path.join(this.copyRoot, file)));
  }
}

class DirectoryFiles {
  constructor(rootPath) {
    this.rootPath = rootPath;
  }

  relativePaths() {
    return fs
      .readdirSync(this.rootPath, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => path.relative(this.rootPath, path.join(entry.parentPath, entry.name)))
      .sort();
  }
}

module.exports = { CurrentSetupSnapshot, FoldedSetupSnapshot };

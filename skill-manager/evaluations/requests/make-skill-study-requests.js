// Writes the define requests of the skill contribution study and checks the snapshots they use.
const fs = require("fs");
const path = require("path");

const { CurrentSetupSnapshot, FoldedSetupSnapshot } = require("./skill-study-snapshots");

const USAGE = `Usage: node evaluations/requests/make-skill-study-requests.js [options]

With no option, snapshots the current skills into subjects/skill-study/current/
(never overwriting one) and writes skill-study-s2-a, -b and -c.

Options:
  --verify                      Compare the current snapshot with its sources byte for byte.
  --verify-folded               Check the folded snapshot: its documents and skills are complete,
                                its coding-quality.md matches the repository's folded document,
                                its pointer texts match the current setup's, and no file names
                                a removed skill.
  --stage 3                     Write skill-study-s3-a, -b and -c: current against folded.
  [--stage 3] --extra <letter> --like <a|b|c>
                                Write one more request of the stage, arms ordered as in the
                                named one, to replace a run that does not count.
  --help                        Print this text.
`;

const DEFAULT_STAGE = 2;
const FIRST_LETTERS = ["a", "b", "c"];
// The second evaluation of each stage names its arms the other way round.
const REVERSED_LETTER = "b";

class Setup {
  constructor({ label, documents, skills = [] }) {
    this.label = label;
    this.documents = documents;
    this.skills = skills;
  }

  guidance() {
    return [...this.documents.subjects(), ...this.skills];
  }
}

class StageRequests {
  constructor({ stage, reference, candidate, decisionFraming, question, difference }) {
    this.stage = stage;
    this.reference = reference;
    this.candidate = candidate;
    this.decisionFraming = decisionFraming;
    this.question = question;
    this.difference = difference;
  }

  write(letter, likeLetter = letter) {
    const request = this.request(letter, likeLetter);
    const outputPath = path.join(__dirname, `${request.id}.json`);
    fs.writeFileSync(outputPath, `${JSON.stringify(request, null, 2)}\n`, "utf8");
    return outputPath;
  }

  request(letter, likeLetter) {
    const [referenceSetup, candidateSetup] =
      likeLetter === REVERSED_LETTER ? [this.candidate, this.reference] : [this.reference, this.candidate];
    return {
      id: `skill-study-s${this.stage}-${letter}`,
      targetId: "anchor-word-spec",
      scenarioId: "plan-and-implement",
      guidanceDifferenceMode: "alternative-configuration",
      referenceArm: this.arm(referenceSetup),
      candidateArm: this.arm(candidateSetup),
      reviewerRole: "user",
      decisionFraming: this.decisionFraming,
      repetitionCount: 1,
      notes:
        `Skill contribution study, Stage ${this.stage}: ${this.question} ` +
        `Reference arm: ${referenceSetup.label}; candidate arm: ${candidateSetup.label}. ` +
        `${this.difference} One run per arm; the stage's runs are pooled across ` +
        "separate evaluations and scored with the study's scorecard.",
    };
  }

  arm(setup) {
    return {
      agent: "claude",
      model: "claude-opus-5-5",
      effort: "high",
      guidance: setup.guidance(),
    };
  }
}

class StudyStages {
  constructor({ current, folded }) {
    this.current = current;
    this.folded = folded;
  }

  requestsFor(stage) {
    return stage === 2 ? this.bareAgainstCurrent() : this.currentAgainstFolded();
  }

  bareAgainstCurrent() {
    return new StageRequests({
      stage: 2,
      reference: new Setup({ label: "bare (no skills)", documents: this.current.documents() }),
      candidate: this.currentSetup(),
      decisionFraming: "improvement",
      question: "does the current skill set change code quality against no skills?",
      difference:
        "Both arms share the repository's CLAUDE.md, PLANS.md and coding-quality.md; " +
        "only the installed skills differ.",
    });
  }

  currentAgainstFolded() {
    return new StageRequests({
      stage: 3,
      reference: this.currentSetup(),
      candidate: this.foldedSetup(),
      decisionFraming: "non-inferiority",
      question: "does the folded setup keep the code quality of the current one?",
      difference:
        "The folded setup replaces thirteen skills with rules added to its own CLAUDE.md, PLANS.md and " +
        "coding-quality.md, and edits the two skills it keeps.",
    });
  }

  currentSetup() {
    const skills = this.current.skillSubjects();
    return new Setup({
      label: `current set (${skills.length} skills)`,
      documents: this.current.documents(),
      skills,
    });
  }

  foldedSetup() {
    const skills = this.folded.skillSubjects();
    return new Setup({
      label: `folded setup (${skills.length} skills)`,
      documents: this.folded.documents(),
      skills,
    });
  }
}

class SkillStudyRequestsCommand {
  constructor(options) {
    this.options = options;
    this.current = new CurrentSetupSnapshot();
    this.folded = new FoldedSetupSnapshot();
    this.stages = new StudyStages({ current: this.current, folded: this.folded });
  }

  run() {
    if (this.options.help) return this.printUsage();
    if (this.options.verify) return this.verifyCurrent();
    if (this.options["verify-folded"]) return this.verifyFolded();
    const { stage, extra, like } = this.options;
    if (stage === 2 && extra === undefined) this.current.create();
    const requests = this.stages.requestsFor(stage);
    if (extra !== undefined) {
      this.say(`Wrote ${requests.write(extra, like)}`);
      return 0;
    }
    for (const letter of FIRST_LETTERS) this.say(`Wrote ${requests.write(letter)}`);
    return 0;
  }

  printUsage() {
    process.stdout.write(USAGE);
    return 0;
  }

  verifyCurrent() {
    const comparisons = this.current.comparisons();
    for (const { name, pack, difference } of comparisons) {
      this.say(`${name} (${pack}): ${difference === null ? "matches source" : `differs (${difference})`}`);
    }
    const differing = comparisons.filter(({ difference }) => difference !== null);
    this.say(
      differing.length === 0
        ? `All ${comparisons.length} skills match their sources.`
        : `${differing.length} skill(s) differ.`
    );
    return differing.length === 0 ? 0 : 1;
  }

  verifyFolded() {
    this.folded.requireExists();
    const problems = this.folded.problemsAgainst(this.current);
    for (const problem of problems) this.say(problem);
    this.say(
      problems.length === 0 ? "The folded snapshot passes." : `${problems.length} problem(s) in the folded snapshot.`
    );
    return problems.length === 0 ? 0 : 1;
  }

  say(line) {
    process.stdout.write(`${line}\n`);
  }
}

class CommandOptions {
  static parse(argv) {
    const options = {};
    for (let index = 0; index < argv.length; index += 1) {
      if (!argv[index].startsWith("--")) throw new Error(`Unexpected argument ${argv[index]}.\n\n${USAGE}`);
      const name = argv[index].slice(2);
      const next = argv[index + 1];
      if (next === undefined || next.startsWith("--")) {
        options[name] = true;
      } else {
        options[name] = next;
        index += 1;
      }
    }
    CommandOptions.assertValid(options);
    return { ...options, stage: Number(options.stage ?? DEFAULT_STAGE) };
  }

  static assertValid(options) {
    const known = ["help", "verify", "verify-folded", "stage", "extra", "like"];
    const unknown = Object.keys(options).filter((name) => !known.includes(name));
    if (unknown.length > 0) throw new Error(`Unknown option --${unknown.join(", --")}.\n\n${USAGE}`);
    const modes = ["verify", "verify-folded"].filter((name) => options[name]);
    if (modes.length > 0 && Object.keys(options).length > 1) throw new Error(`--${modes[0]} takes no other option.`);
    const withValue = ["help", ...modes].find((name) => options[name] !== undefined && options[name] !== true);
    if (withValue) throw new Error(`--${withValue} takes no value.`);
    if (options.stage !== undefined && !["2", "3"].includes(options.stage)) {
      throw new Error(`--stage must be 2 or 3, received ${options.stage}.`);
    }
    if ((options.like === undefined) !== (options.extra === undefined)) {
      throw new Error("--extra and --like go together.");
    }
    if (options.extra === undefined) return;
    if (!/^[d-z]$/.test(options.extra)) {
      throw new Error(`--extra needs one letter after ${FIRST_LETTERS.join(", ")}, received ${options.extra}.`);
    }
    if (!FIRST_LETTERS.includes(options.like)) {
      throw new Error(`--like needs one of ${FIRST_LETTERS.join(", ")}, received ${options.like}.`);
    }
  }
}

try {
  process.exitCode = new SkillStudyRequestsCommand(CommandOptions.parse(process.argv.slice(2))).run();
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
}

# Skill Contribution Study Spec

Status: signed off by the user on 2026-12-25. This revision replaces the version
signed off on 2026-12-12. Later the same day the user changed the design
reviewer's model (D27) and added test coverage and quality to the design review.
On 2026-12-26, after Stage 3, the user adopted the folded setup in this
repository and skipped Stage 5 for now.
Date: 2026-12-12

## Purpose

The repository's daily setup gives a coding agent three instruction documents
(`CLAUDE.md`, `PLANS.md`, `coding-quality.md`) and a set of skills, fifteen of
which bear on the code the agent writes (see "Skills in scope"). The user has
reviewed those fifteen and wants to replace thirteen of them: the rules worth
keeping move into the documents, and two skills stay. This study tests that
replacement before it is adopted: on a fixed task, does the setup that results,
the folded setup, produce code at least as good as today's setup?

Code quality here means what the user values in an output: well designed,
testable code that implements its spec faithfully.

The study runs over days or weeks, in stages. Each stage ends with a conclusion
the user can act on, and no stage's conclusion depends on reading one run
against one other run.

## Goals

- Remove overlap, contradiction and ambiguity from the guidance by reading it,
  before spending runs on it.
- Build a way of scoring an output that the user trusts, checked against the
  user's own reading of real outputs.
- Know how much two runs of the same setup differ, so that a difference between
  setups can be told apart from chance.
- Say whether the folded setup keeps the code quality of the current setup, with
  a stated confidence.
- Say whether guidance beyond the three documents changes code quality on this
  task at all.
- Produce a usable conclusion at the end of every stage.
- Let the study stop and resume at any point without losing or repeating runs.

## Non-goals

- Measuring each folded rule or each removed skill on its own. The folded setup
  is judged as a whole.
- Rewriting rules the three documents already have. Folding only adds rules, and
  changes the two lines of `PLANS.md` that require a removed skill.
- Comparing models, reasoning effort, or agents (Codex against Claude).
- Judging skills the task cannot exercise. Those are reported as untested.
- A second task. Stage 5 names it; it gets its own spec.
- A user interface. The study is driven from the command line.

## Terms

- **Run**: one agent session that performs the task from start to finish in a
  fresh, isolated workspace and leaves its output there.
- **Configuration**: the full setup one run works under: the three instruction
  documents and the installed skills.
- **Bare configuration**: the three instruction documents as they are today and
  no skills.
- **Current setup**: the three instruction documents and the fifteen in-scope
  skills, all as the repository has them today.
- **Folded setup**: the three instruction documents with the folded rules added,
  and two skills. "The folded setup" defines it.
- **Removed skills**: the thirteen in-scope skills that the folded setup does
  not have.
- **Bootstrap skill**: `using-97` or `using-superpowers`. Each tells the agent
  when to load the other skills of its pack and has no content of its own.
- **Scorecard**: the fixed set of measurements applied identically to every
  run's output.
- **Calibration outputs**: the outputs the scorecard is developed on. They are
  the three current-setup outputs of Stage 2 and the two outputs of the earlier
  comparison `coding-quality-v1-vs-v2-v4`.
- **Run noise**: how much a measurement differs between runs of the same
  configuration.
- **Scoring noise**: how much a measurement differs when the same output is
  scored twice.
- **Run manifest**: the `run-manifest.json` file the task asks the agent to
  leave, giving the commands that build, test and start its tool.
- **Run record**: what the evaluation tool stores about a run from the agent's
  transcript: its status, duration, tokens, reported cost and the skills it
  loaded.
- **Activation**: a skill was actually loaded by the agent during a run. The
  Claude run record shows this for each skill.

## Decisions

| ID | Decision |
|----|----------|
| D1 | The task is the existing anchor-word scenario `plan-and-implement` (target `anchor-word-spec`): write the execution plan from the signed-off spec, then build the tool in C#. |
| D2 | Every run uses the Claude agent, model `claude-opus-5-5`, effort `high`. |
| D3 | The documents of the bare configuration and the current setup are the snapshots in `skill-manager/evaluations/subjects/anchor-word/` as refreshed on 2026-12-12 (`instruction-file-claude.md`, `plans.md` and `coding-quality-v2.md`, which match the repository's current files). The folded setup's documents are made from the same snapshots, so folding is the only difference. Where an instruction names a skill that is not installed, the agent follows the fallback the instruction already gives. |
| D4 | The in-scope skills are the fifteen in the "Skills in scope" table. The current setup's skills are taken from the copies the repository actually uses (`.agents/skills/`, and `skills/code-quality-review`, `skills/plan-review`) and snapshotted into the evaluation catalog before the first run, so later edits do not change the study. |
| D5 | Stage 1 works by reading, with no runs. It has two parts: the audit described in "Skill audit", and the user's review of each skill described in "The folded setup". |
| D6 | The folded setup is a second snapshot in the evaluation catalog. It replaces the repository's own files only after Stage 3, and only if the user agrees. The user is asked if it keeps the quality of the current setup, or if the result is still unclear after the extension. |
| D7 | The first comparison is the folded setup against the current setup (Stage 3). It judges the folded setup as a whole. |
| D9 | Scoring is separate from running. Every run's output is kept, and a scorecard version can be applied, or applied again, to any stored run. |
| D10 | The scorecard is developed in Stage 2 by trying its candidate parts on the calibration outputs and changing them until it passes the checks in "When the scorecard is ready" and the user says they trust it. It is then frozen. |
| D11 | Until the scorecard is frozen, only the calibration outputs are opened. Every other output, including the Stage 2 bare outputs, stays unopened. All calibration outputs produced by this study come from one configuration, so the scorecard cannot be shaped to favour one configuration over another. |
| D12 | A scorecard change after freezing creates a new version and rescores every stored run. Scores from different versions are never mixed in one conclusion. |
| D13 | The user reads the three current-setup outputs of Stage 2 and writes down a ranking and a few observations for each, before seeing any score for them. |
| D14 | The design review is the scorecard's main measure. Spec fidelity is measured beside it, because reading alone has missed real defects. The other parts support those two. "Scorecard" lists the candidates; which of them the frozen scorecard keeps, and which decide a verdict, is settled in Stage 2. |
| D15 | A configuration's score on a measure is the average over its runs. The worst run and the spread are reported beside it. The best run is never used. |
| D16 | Stages 2 and 3 use three runs per configuration. An unclear Stage 3 is extended once, as "Decision rule" says. Stage 4 uses three runs per arm unless the user sets another number at the Stage 3 checkpoint, from the run noise measured by then. |
| D18 | For each deciding measure the user sets a margin: the largest loss they would accept in exchange for the simpler setup. The margins are set when the scorecard is frozen, from the run noise of the three current-setup calibration outputs, and before any Stage 3 output is scored. How the uncertainty in "Decision rule" is calculated is fixed at the same time. |
| D19 | A removed skill that activated in none of the current setup's runs is reported by name as "not exercised on this task". The study then says nothing about whether removing it is safe. |
| D20 | Nothing is removed from the daily setup, or from the user's other projects, before the Stage 3 checkpoint. Conclusions before Stage 5 are labelled provisional. |
| D21 | Runs are started in an order that mixes configurations, so that a change in the environment during a stage does not fall on one configuration only. |
| D22 | Each run is stored as soon as it finishes. A stopped study resumes by running only what is missing. |
| D23 | A run counts only if the agent finished its turn and left a run manifest. A run that failed, timed out or was cut off by a usage limit is kept, listed in the report, never scored, and replaced by a new run. After three runs of one configuration, counted across the whole study, have timed out or finished without a run manifest, the study stops replacing them and the failure is raised at the checkpoint as a finding. A run cut off by a usage limit does not count toward that cap. |
| D24 | The agent CLI version is recorded per run. A version change inside a stage is shown in the report beside the affected configurations. |
| D25 | The existing two-arm evaluation stays as it is. Scoring adds to it and does not change how a two-arm evaluation is defined, run, reviewed or reported. |
| D26 | Every stage with runs uses the existing two-arm evaluation. Stages 2 and 3 are three separate evaluations each, with one run per arm: bare against the current setup in Stage 2, the current setup against the folded setup in Stage 3. In Stage 4 it is three evaluations for each skill tested: the folded setup against the folded setup without that skill. "Running the stages with the existing tool" gives the conditions. |
| D27 | The design reviewer runs on `claude-fable-5-2` at effort `high`. The other scoring agents (the one that introduces regressions and the one that makes extension changes) run on `claude-opus-5-5` at effort `high`. Both hold for the whole study, whatever model the working session uses. |
| D28 | A run may take up to three hours. Every run of the study has the same limit. |
| D29 | The folded setup does not change once Stage 3 has started. A later change to it makes a new snapshot, which needs its own comparison. |
| D30 | One evaluation runs at a time. The first one measured used up to 12 percent of the subscription's weekly usage limit. |

## Skills in scope

| Skill | Pack | In the folded setup |
|-------|------|---------------------|
| `code-quality-review` | repository | stays, edited |
| `plan-review` | repository | stays, edited |
| `pre-commit-self-review` | 97 | rules folded |
| `receiving-code-review` | superpowers | rules folded |
| `testing-discipline` | 97 | rules folded |
| `writing-clean-code` | 97 | rules folded |
| `domain-modeling` | 97 | rules folded |
| `api-and-interface-design` | 97 | rules folded |
| `error-and-correctness-traps` | 97 | rules folded |
| `observability` | 97 | rules folded |
| `build-deploy-and-tooling` | 97 | rules folded |
| `before-you-refactor` | 97 | rules folded |
| `systematic-debugging` | superpowers | rules folded |
| `using-97` | 97, bootstrap | removed, nothing to fold |
| `using-superpowers` | superpowers, bootstrap | removed, nothing to fold |

`doc-update` and `modern-web-guidance` are installed in the repository but out
of scope: the task has no agent documentation to maintain and no web front end.

Five installed copies already differ from their library sources
(`api-and-interface-design`, `error-and-correctness-traps`,
`writing-clean-code`, `systematic-debugging`, `using-superpowers`); D4 takes the
installed copies.

## Skill audit

Stage 1 reads the fifteen skills and the three instruction documents and
records, with the file and passage for every finding:

- **Overlap between skills**: two skills give the same instruction, in whole
  or in part. Skills rarely repeat each other outright, so the audit looks for
  instructions that cover part of the same ground, and says which part.
- **Overlap with the instruction documents**: a skill repeats what
  `coding-quality.md`, `CLAUDE.md` or `PLANS.md` already says. For each skill
  the audit also lists what it adds that no document says.
- **Contradiction**: two skills, or a skill and a document, give instructions
  that cannot both be followed, in all cases or only in some. For a partial
  contradiction the audit names the cases in which they conflict.
- **Mismatched strength**: the same instruction is mandatory in one place and
  a recommendation in another, such as "always do X" against "do X when you
  can". The audit records each instruction's strength as written: required,
  recommended, or unclear.
- **Ambiguous content**: an instruction a careful reader could follow in two
  different ways.
- **Ambiguous trigger**: a skill's description does not make clear when to
  load it, would match almost any task, or claims the same situation as
  another skill's.

The audit has two parts. First, each skill is broken down into a list of its
separate instructions, each with the passage it comes from, its strength, and
the situations it applies to; agents on `claude-opus-5-5` at effort `high` do
this, and the lists are spot-checked against the skills. Second, the lists are
compared with each other and with the three documents to produce the findings
above. Finding partial overlap and partial contradiction is the judgment the
whole audit rests on, so the comparison is done on `claude-fable-5-2`, with
each finding checked against the original passages.

From the findings the audit proposed 84 changes to the skills. Most of them
concern only removed skills and need no decision. "The folded setup" says what
happened to the ones that touch the two skills that stay.

Reading can show that two texts say the same thing. It cannot show whether the
repetition helps or hurts the agent; Stage 3 measures that (D7).

## The folded setup

The user went through the fifteen skills one at a time. For each skill, its
rules were compared with the three documents, the user chose which missing
rules to keep and edited their wording, and then decided whether the skill can
go. The result is:

| Part | Content |
|------|---------|
| `coding-quality.md` | The current document, unchanged, plus 29 rules. Eleven of them are in a section for production services, which tells the agent to skip it for other kinds of application. The text is in `coding-quality-with-folded-skills.md`. |
| `CLAUDE.md` | The current document plus two short sections, "Review feedback" and "Fixing bugs". |
| `PLANS.md` | The current document, except that the two lines requiring `testing-discipline` require reading the "Test reliability" section of `coding-quality.md` instead. |
| `code-quality-review` | The current skill with five edits: four fit it to the longer document or remove repetition, and one narrows the list of changes that skip the review. |
| `plan-review` | The current skill with two edits: it also checks planned design against `coding-quality.md`, and no longer repeats rules from `PLANS.md`. |

`docs/skill-study/skills-to-remove.md` holds the exact text of every edit
outside `coding-quality.md`, and the steps for removing the skills from a
project. The folded setup contains nothing that is not in that file or in
`coding-quality-with-folded-skills.md`.

Of the audit's proposed changes that touch the two skills that stay, P-015 and
P-055 are accepted, P-018, P-026 and P-027 are accepted in part, and P-054 and
P-063 are rejected. P-083 no longer applies, since it orders this review against a removed
skill's.

Stage 1 ends when the user has signed off this section and the folded setup is
snapshotted (D6).

## Scorecard

Expected values come from the anchor-word spec, never from what an output
happens to do. The parts below are candidates (D14); Stage 2 settles their
final form.

**Design review (main measure).** A model reviewer judges whether the code is
well designed and tested: layering and responsibility boundaries, naming and
readability, error handling, whether the design lets its parts be tested in
isolation, and the coverage and quality of the tests. The output carries a random label, and the plan is withheld,
because a plan names the skills that were available. Every judgment cites the
files it rests on. Stage 2 tries two forms and keeps what proves reliable:
scoring one output at a time against written level descriptions, and comparing
two outputs side by side. The form kept must give each output a score of its
own, since a configuration's score is an average over its runs (D15).

**Spec fidelity.** A fixed suite of probes run against the built tool through
its run manifest: the scenario's two existing behavioral checks, plus probes
for the spec's representative calls, every error class, hostile and oversized
inputs, and file safety. It also opens produced documents in Microsoft Word
through automation and checks page count and that no permutation is split
across lines. The measure is the number of failed probes.

**Test strength.** A fixed list of requirement-level regressions, such as "the
centered grid ignores total height". For each one a scoring agent, working
from a fixed brief, introduces the regression into a copy of the output and
runs the output's own tests. The measure is the share of regressions the tests
catch. Each entry records the change made and the test that failed, or the
passing test run.

**Extension effort.** A fixed list of small change requests. For each one a
scoring agent, working from a fixed brief, makes the change in a copy of the
output. The measures are how many existing files it had to modify, how many
existing tests it had to change, and whether the changed tool passes the
request's own acceptance probes. "Choosing the change requests" says where the
list comes from.

**Cost.** Run duration, tokens, the cost the CLI reports, and guidance bytes
delivered, all from the run record.

The activation of every installed skill is recorded beside the scores.

### Choosing the change requests

The change requests are written before any calibration output from this study
is opened, so that none is picked to suit a design that an output happens to
have. They come from the anchor-word spec's own points of variation, one
request for each kind of point, so that no single design choice decides the
whole measure:

- a new member of a family the spec already has, such as a fourth page layout
  or a new ordering mode;
- a new setting, with a permitted range and a conflict with an existing
  setting, which has to reach the command line, the validation and the help
  text;
- a changed rule that the spec states once but several parts of the tool rely
  on, such as a page limit.

Each request is a short written requirement with its own acceptance probes,
sized so that a well-separated design needs about one new class. The user
approves the list.

### When the scorecard is ready

| ID | Check |
|----|-------|
| S1 | Spec fidelity reports the two defects already known in the outputs of `coding-quality-v1-vs-v2-v4`: one lets Word break a hyphenated permutation across lines in the continuous stream, the other accepts a font it cannot measure. |
| S2 | Every other defect spec fidelity reports on the calibration outputs is confirmed by hand as a real departure from the spec. A probe that reports a false defect is fixed or removed. |
| S3 | Every regression in the test-strength list is introduced successfully in all calibration outputs, or the entry is rewritten. |
| S4 | Extension effort shows the difference already known between the two outputs of `coding-quality-v1-vs-v2-v4`: adding a layout takes one new class in one and edits in several places in the other. |
| S5 | The design review's account of each of the three Stage 2 current-setup outputs includes the observations the user wrote down under D13, and its ranking of the three does not contradict the user's. |
| S6 | Scoring the same output twice gives results closer to each other than the results of different outputs are. A part whose scoring noise is that large is changed or dropped. |
| S7 | The user states that they trust the scorecard. |

With five calibration outputs, S5 is a check that the scorecard sees what a
human coder sees. It is not a statistical validation.

If no form of the design review passes S5 and S6, the study does not go on
with a measure the user does not trust. It stops at the Stage 2 checkpoint,
where the user decides between judging design by their own reading on a
smaller number of configurations, or ending the study with the audit and the
spec-fidelity results.

## Stages

Every stage ends at a checkpoint: a report, a stated conclusion, and the user's
go-ahead for the next stage. Stages 1 and 2 do not depend on each other and
proceed side by side.

| Stage | What happens | New runs | What it establishes |
|-------|--------------|----------|---------------------|
| 1 | Skill audit and the user's review of each skill (D5). No runs. | 0 | Where the skills overlap, contradict or are ambiguous; what each adds beyond the documents; the folded setup. |
| 2 | Calibration. Bare and the current setup, three runs each (D26). The user reads the three current-setup outputs (D13). The scorecard is developed on the calibration outputs and frozen (D10), and the margins are set (D18). | 6 | A scorecard the user trusts; a first measure of run noise and scoring noise. |
| 3 | First comparison. The current setup against the folded setup, three runs each (D26). All stored runs are scored. | 6, or 12 if extended (D16) | Whether the folded setup can replace the current one (D7); whether either differs from bare; run noise from six current-setup runs; which skills activate. |
| 4 | Optional; the user decides at the Stage 3 checkpoint, for each of the two remaining skills. The folded setup against the folded setup without that skill, three runs each. | 6 per skill tested | Whether that skill contributes. |
| 5 | The setup the user has settled on against bare and the current setup, on a second task that changes existing code. Separate spec. | to be set | Whether the conclusion holds beyond a from-scratch C# tool. |

One run takes about an hour of agent time and about 25 US dollars at API
prices, measured on the two earlier runs of this task.

### Running the stages with the existing tool

The two-arm evaluation refuses two identical arms, so identical runs are
obtained as arms of separate evaluations (D26), under these conditions:

- Each evaluation has one run per arm, so every run has its own agent home.
- Each evaluation is given the D28 limit as its task timeout.
- Starting an evaluation deletes the temporary workspaces left under its
  definition version. Evaluations that run at the same time therefore each
  have their own definition; ones run one after another may share one, since
  each run's output is kept in the store.
- In each set of three evaluations, the second names its arms in the
  opposite order, so the same configuration does not always run first.
- The tool prints each run's build, test and behavioral check results as it
  goes. Those are fixed by the scenario and are not a reason to change the
  scorecard. The outputs themselves stay unopened as D11 requires.
- A run that does not count under D23 is replaced by starting one more
  evaluation of the same two configurations. The extra run of the other
  configuration is stored and listed but left out of the stage's averages, and
  the user's reading under D13 covers the first three current-setup runs that
  count.
- The tool starts an evaluation's second arm even after the first was cut off
  by a usage limit. That second run usually fails too and is replaced like any
  other.

### Decision rule

Stage 3 compares the folded setup's runs with all the current-setup runs that
count, including those of Stage 2, on each measure the frozen scorecard names
as deciding (D14). The run noise, pooled over all configurations scored so far,
gives the uncertainty of each difference. The margins are those of D18. The
folded setup gets one of three verdicts:

- **Keeps the quality**: on every deciding measure, any loss stays within the
  margin even with the uncertainty added to it.
- **Loses quality**: on at least one deciding measure, the loss is larger than
  both the margin and the uncertainty.
- **Unclear**: anything else. Both setups then get three more runs, once, and
  the verdict is computed again, all before the Stage 3 checkpoint. If it is
  still unclear, the current setup stays unless the user decides otherwise.

If the agent CLI version changed between Stages 2 and 3, the report also gives
the comparison on the Stage 3 runs alone.

The report also compares both setups with bare. If the current setup does not
differ from bare by more than the uncertainty, this task does not show that the
skills matter. "Keeps the quality" is then weak evidence, because there was no
measurable effect to lose, and the report says so beside the verdict.

Stage 4 applies the same rule to each remaining skill: the folded setup without
the skill takes the place of the folded setup, and the folded setup takes the
place of the current one. An unclear Stage 4 result is reported as unclear and
not extended.

### What can be applied when

| After | Usable conclusion | Change to the daily setup |
|-------|-------------------|---------------------------|
| Stage 1 | Where the skills overlap, contradict or are ambiguous; the folded rules. | None yet (D20). |
| Stage 2 | How far identical runs differ in the user's own reading; a scorecard to use on other work. | None. |
| Stage 3 | Whether the folded setup keeps the quality of the current one; whether guidance beyond the three documents matters on this task. | The folded setup replaces the current one, provisionally, if the user agrees (D6). The user may then move other projects to it. |
| Stage 4 | Whether each remaining skill contributes. | A skill whose removal keeps the quality may be dropped, provisionally. |
| Stage 5 | Whether this holds on a second kind of task. | The change becomes final, or is revised. |

## Tool capabilities required

The evaluation tool under `skill-manager/` runs exactly two arms that must
differ, and judges through a blinded two-output review. That is enough for the
runs of every stage (D26). Three more capabilities are needed. How each is
built is for the execution plan.

| ID | Capability | Needed from |
|----|------------|-------------|
| C1 | Score stored runs: apply one scorecard version to every completed run that lacks a score of that version (D9), and store each part's result with its evidence beside the run. Scoring an output a second time on request keeps both results, for S6. Built. | Stage 2 |
| C2 | Report scores for a chosen set of stored runs: each measure's per-run values, and per configuration the average, worst run and spread (D15); run noise and scoring noise; the activation of every skill; failed runs; CLI version changes (D24). Built. | Stage 2 |
| C8 | Write the Stage 3 and Stage 4 evaluations with each arm's own instruction documents as well as its own skills. The evaluation itself already accepts this. Only the script that writes the study's evaluation requests assumes that both arms share their documents. | Stage 3 |

## Failures and edge cases

- **Usage limit reached mid-run.** The run is recorded as failed (D23). No new
  run is started until the limit resets. Resuming later runs the replacement.
- **A run exceeds the run time limit (D28).** Same as any failed run. Timeouts
  are counted per configuration in the report, since a configuration that
  often runs out of time is itself a finding.
- **A run completes but the tool does not build.** It counts as a run. Spec
  fidelity records every probe as failed, test strength records no regression
  as caught, and extension effort records every request as not passing. The
  design review is still scored.
- **Word is unavailable when scoring.** Spec fidelity is not recorded for that
  run and scoring reports it as incomplete; it never records a partial result.
  The run is scored again once Word is available.
- **The scoring agent cannot introduce a regression.** The entry is excluded
  for that run with the reason, and test strength is computed over the rest. A
  run with more than a quarter of the entries excluded has no test-strength
  value.
- **The scoring agent cannot complete a change request.** The request is
  recorded as not passing, with the files and tests it touched, since a change
  that cannot be made is what extension effort exists to catch. It is excluded
  only when the agent itself failed: it crashed, timed out or made no attempt.
- **A run has no value for one measure.** Comparisons on that measure use the
  runs that have a value, and the report shows how many each side had.
- **The process is stopped.** Finished runs are already stored (D22). A run in
  flight is lost and is run again on resume.
- **The folded setup loses quality in Stage 3.** The current setup stays. The
  report names the measures and the outputs in which the loss shows, so that
  the user can decide whether to put a rule or a skill back and compare again
  (D29).
- **A skill or document in the study is edited in the repository.** The study
  uses its snapshots (D3, D4, D6). The report notes that a snapshot and the
  live copy differ.

## Limits of the evidence

Every study report states these.

- One task: a from-scratch C# command-line tool. Skills about changing existing
  code, debugging, web or user interface work are barely exercised. Neither are
  the folded rules on those subjects, and the rules for production services do
  not apply to it at all.
- Stage 3 changes the documents and the skills together. It cannot say which
  folded rule or removed skill caused a difference.
- One model and effort (D2). A weaker model may depend on skills more.
- Few runs per configuration. Stage 3 rests on three folded-setup runs against
  six current-setup runs, six against nine if it is extended. The margins (D18)
  say how large a loss it can rule out; a smaller loss can go unnoticed.
- The scorecard was developed on outputs of the current setup (D11). It was not
  shaped to favour a configuration, but it has seen more of what that setup
  produces than of what the others produce.
- Skills are installed in the workspace as files. The 97 pack's session-start
  hook, which announces the pack in daily use, is not installed, so skills may
  activate less often here than in a setup that has it.
- With D3, a configuration without `code-quality-review` still carries the
  instruction to review against `coding-quality.md` unaided. This holds for bare
  and for Stage 4's test of that skill, which therefore measure it against that
  fallback, not against no review.
- Source and tests can name the skills that were available, even with the plan
  withheld, so the design review is not perfectly blind. The names are left
  in, since removing them would change the work under review. The report
  records, for each output, whether its source or tests name a skill.

## Open questions

None.

## Rejected alternatives

- Comparing a cleaned-up version of all fifteen skills with the current ones: spends runs on a setup nobody will use, now that thirteen skills are to be replaced (D6, D7).
- Testing groups of skills in every on/off combination, then each skill alone: only two skills are left to test, and the user's question is about the setup as a whole (D7).
- Adding or removing one skill at a time from the current setup: cannot see overlap between skills and uses each run for one comparison only (D7).
- Building a study runner for many configurations: every remaining stage fits the two-arm evaluation (D26).
- Comparing the folded setup with the three stored current-setup runs only: a change in the agent tool since Stage 2 would fall on one setup alone (D21, D24).
- Calling the folded setup good enough unless it is measurably worse: with few runs, a real loss could pass as chance (D18).
- One run per configuration, judged by a hands-on pairwise review: cannot separate a real difference from chance and does not scale past a few outputs (D16, D14).
- Stripping the skill instructions from `CLAUDE.md` and `PLANS.md` in configurations without the skill: varies two things at once (D3).
- Using the library versions of the skills under `skills/97` and `skills/superpowers`: they are not what the repository uses (D4).
- Extending the two-arm evaluation to many arms: it would change the comparison and review model every existing evaluation relies on (D25).
- Freezing the scorecard before any study output is opened, calibrated on the two earlier outputs only: gives no check against the user's own reading (D10, D13).
- Counting mechanical style-rule violations as a scorecard part: it measures detail the user does not weigh (D14).
- Adopting the folded setup without comparing it with the current one: assumes that the folding lost nothing (D7).
- Scoring a configuration by its best run: rewards luck, and daily work gets one run per task (D15).
- Picking the extension change requests after seeing the outputs: lets a request favour one output's design (see "Choosing the change requests").

## Guidance that governed this spec

- `PLANS.md`, "Writing for the reader".
- `coding-quality.md` for the tool capabilities' boundaries: scoring is a
  separate concept beside the two-arm evaluation, not an extension of it (D25).
- `docs/agent-docs/agent-architecture-map.md`, "Guidance evaluation" and its
  operating assumptions.
- `docs/specs/skill-manager-skill-evaluation-spec.md`, sections "Stored arm
  results", "Repetition and variance" and "Consolidation evaluations".

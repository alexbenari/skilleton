# Skill Contribution Study Spec

Status: signed off by the user on 2026-12-12
Date: 2026-12-12

## Purpose

The repository's daily setup gives a coding agent three instruction documents
(`CLAUDE.md`, `PLANS.md`, `coding-quality.md`) and a set of skills, fifteen of
which bear on the code the agent writes (see "Skills in scope"). Nobody knows
which of those fifteen improve that code. This study answers that question with
evidence: which skills, alone or in combination, change code quality on a fixed
task, and what is the smallest set that keeps the quality of the full set.

Code quality here means what the user values in an output: well designed,
testable code that implements its spec faithfully.

The study runs over days or weeks, in stages. Each stage ends with a conclusion
the user can act on, and no stage's conclusion depends on reading one run
against one other run.

## Goals

- Remove overlap, contradiction and ambiguity from the skills by reading them,
  before spending runs on them.
- Build a way of scoring an output that the user trusts, checked against the
  user's own reading of real outputs.
- Know how much two runs of the same setup differ, so that a difference between
  setups can be told apart from chance.
- Say, for each skill group and then for each skill, whether it contributes to
  code quality on the task, with a stated confidence.
- Produce a usable conclusion at the end of every stage.
- Let the study stop and resume at any point without losing or repeating runs.

## Non-goals

- Changing `CLAUDE.md`, `PLANS.md` or `coding-quality.md`. They are held fixed.
  Problems the audit finds inside them are reported, not fixed here.
- Comparing models, reasoning effort, or agents (Codex against Claude).
- Judging skills the task cannot exercise. Those are reported as untested.
- A second task. Stage 6 names it; it gets its own spec.
- A user interface. The study is driven from the command line.

## Terms

- **Run**: one agent session that performs the task from start to finish in a
  fresh, isolated workspace and leaves its output there.
- **Configuration**: the full setup one run works under. In this study two
  configurations differ only in which skills are installed.
- **Bare configuration**: the three instruction documents and no skills.
- **Current set**: the fifteen in-scope skills as the repository has them today.
- **Cleaned set**: the skills after the Stage 1 audit's agreed changes.
- **Skill group**: several skills switched on or off together in Stage 4.
- **Bootstrap skill**: `using-97` or `using-superpowers`. Each tells the agent
  when to load the other skills of its pack and has no content of its own.
- **Scorecard**: the fixed set of measurements applied identically to every
  run's output.
- **Calibration outputs**: the outputs the scorecard is developed on. They are
  the three current-set outputs of Stage 2 and the two outputs of the earlier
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
- **Study**: a named set of configurations, a number of runs for each, and the
  scores of those runs.

## Decisions

| ID | Decision |
|----|----------|
| D1 | The task is the existing anchor-word scenario `plan-and-implement` (target `anchor-word-spec`): write the execution plan from the signed-off spec, then build the tool in C#. |
| D2 | Every run uses the Claude agent, model `claude-opus-5-5`, effort `high`. |
| D3 | `CLAUDE.md`, `PLANS.md` and `coding-quality.md` are identical in every configuration, taken from the snapshots in `skill-manager/evaluations/subjects/anchor-word/` as refreshed on 2026-12-12 (`instruction-file-claude.md`, `plans.md` and `coding-quality-v2.md`, which match the repository's current files). Only skill availability varies. Where an instruction names a skill that is not installed, the agent follows the fallback the instruction already gives. |
| D4 | The in-scope skills are the fifteen in the "Skills in scope" table. The current set is taken from the copies the repository actually uses (`.agents/skills/`, and `skills/code-quality-review`, `skills/plan-review`) and snapshotted into the evaluation catalog before the first run, so later edits do not change the study. |
| D5 | Stage 1 audits the current set by reading, with no runs, and produces the cleaned set. What the audit looks for and what it may change is in "Skill audit". Its findings are written to one file kept in the repository, from which the user agrees each change before it is made. "Skill audit" says who does which part. |
| D6 | The cleaned set is a second snapshot in the evaluation catalog. It replaces the repository's own copies only after Stage 3 shows it is no worse than the current set. Editing the skills that came from the 97 and superpowers packs separates them from their upstream versions; the user accepts that. |
| D7 | The first comparison is the cleaned set against the current set (Stage 3). The set that wins is the study's full set from then on. |
| D8 | A bootstrap skill is installed whenever at least one other skill of its pack is installed, and never otherwise. It is not tested on its own until Stage 5. |
| D9 | Scoring is separate from running. Every run's output is kept, and a scorecard version can be applied, or applied again, to any stored run. |
| D10 | The scorecard is developed in Stage 2 by trying its candidate parts on the calibration outputs and changing them until it passes the checks in "When the scorecard is ready" and the user says they trust it. It is then frozen. |
| D11 | Until the scorecard is frozen, only the calibration outputs are opened. Every other output, including the Stage 2 bare outputs, stays unopened. All calibration outputs produced by this study come from one configuration, so the scorecard cannot be shaped to favour one configuration over another. |
| D12 | A scorecard change after freezing creates a new version and rescores every stored run. Scores from different versions are never mixed in one conclusion. |
| D13 | The user reads the three current-set outputs of Stage 2 and writes down a ranking and a few observations for each, before seeing any score for them. |
| D14 | The design review is the scorecard's main measure. Spec fidelity is measured beside it, because reading alone has missed real defects. The other parts support those two. "Scorecard" lists the candidates; which of them the frozen scorecard keeps, and which decide a verdict, is settled in Stage 2. |
| D15 | A configuration's score on a measure is the average over its runs. The worst run and the spread are reported beside it. The best run is never used. |
| D16 | Stages 2 and 3 use three runs per configuration. The number of runs per configuration for later stages is set at the Stage 3 checkpoint from the run noise measured by then, and may be lower. |
| D17 | Stage 4 tests skill groups in every on/off combination (a factorial design). With three groups that is eight configurations. The groups are formed from the audit's findings and confirmed at the Stage 3 checkpoint. |
| D18 | The decision rule and its thresholds are fixed at the Stage 3 checkpoint, after the run noise is known and before Stage 4 runs start. The rule's form is given in "Decision rule". |
| D19 | A skill of the study's full set that activated in none of that set's runs so far is reported as "not testable on this task" and gets no verdict: it is neither kept nor dropped on this evidence, and Stage 5 does not test it. It stays installed wherever its group is on. A group in which no skill activated is left out of Stage 4, which halves the number of configurations; its skills stay installed in every Stage 4 configuration. |
| D20 | Apart from adopting the cleaned set under D6, nothing is removed from the daily setup before Stage 4 ends. Conclusions before Stage 6 are labelled provisional. |
| D21 | Runs of one study may execute at the same time. Runs are started in an order that mixes configurations, so that a change in the environment during a stage does not fall on one configuration only. |
| D22 | Each run is stored as soon as it finishes. A stopped study resumes by running only what is missing. |
| D23 | A run counts only if the agent finished its turn and left a run manifest. A run that failed, timed out or was cut off by a usage limit is kept, listed in the report, never scored, and replaced by a new run. After three runs of one configuration, counted across the whole study, have timed out or finished without a run manifest, the study stops replacing them and the failure is raised at the checkpoint as a finding. A run cut off by a usage limit does not count toward that cap. |
| D24 | The agent CLI version is recorded per run. A version change inside a stage is shown in the report beside the affected configurations. |
| D25 | The existing two-arm evaluation stays as it is. A study adds to it and does not change how a two-arm evaluation is defined, run, reviewed or reported. |
| D26 | Stages 2 and 3 are run with the existing two-arm evaluation, so they do not wait for the study tooling. Each stage is three separate evaluations with one run per arm: bare against the current set in Stage 2, the current set against the cleaned set in Stage 3. "Running Stages 2 and 3 with the existing tool" gives the conditions. |
| D27 | Every scoring agent (design reviewers, the agent that introduces regressions, the agent that makes extension changes) runs on `claude-opus-5-5` at effort `high` for the whole study, whatever model the working session uses. |
| D28 | A run may take up to three hours. Every run of the study has the same limit. |

## Skills in scope

| Skill | Pack |
|-------|------|
| `code-quality-review` | repository |
| `plan-review` | repository |
| `pre-commit-self-review` | 97 |
| `receiving-code-review` | superpowers |
| `testing-discipline` | 97 |
| `writing-clean-code` | 97 |
| `domain-modeling` | 97 |
| `api-and-interface-design` | 97 |
| `error-and-correctness-traps` | 97 |
| `observability` | 97 |
| `build-deploy-and-tooling` | 97 |
| `before-you-refactor` | 97 |
| `systematic-debugging` | superpowers |
| `using-97` | 97, bootstrap (D8) |
| `using-superpowers` | superpowers, bootstrap (D8) |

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
whole cleanup rests on, so the comparison is done on `claude-fable-5-2`, with
each finding checked against the original passages.

From the findings the audit proposes changes: reword a passage, remove a
duplicated passage, merge skills or parts of skills, split a skill, or rewrite
a trigger. Three rules bound them:

- Where a skill contradicts an instruction document, the skill changes (D3).
- A merge or removal that affects a pack's bootstrap skill updates the
  bootstrap's list of skills in the same change.
- A change never adds guidance that no skill or document had.

Reading can show that two skills say the same thing. It cannot show whether
the repetition helps or hurts the agent; Stage 3 measures that (D7).

The audit's list of what each skill uniquely adds is also what the Stage 4
groups are formed from (D17).

Stage 1 ends when the user has accepted or rejected every proposed change and
the accepted ones are snapshotted as the cleaned set (D6).

## Scorecard

Expected values come from the anchor-word spec, never from what an output
happens to do. The parts below are candidates (D14); Stage 2 settles their
final form.

**Design review (main measure).** A model reviewer judges whether the code is
well designed and testable: layering and responsibility boundaries, naming and
readability, error handling, and whether the design lets its parts be tested
in isolation. The output carries a random label, and the plan is withheld,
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
| S5 | The design review's account of each of the three Stage 2 current-set outputs includes the observations the user wrote down under D13, and its ranking of the three does not contradict the user's. |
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
| 1 | Skill audit (D5). No runs. | 0 | Where the skills overlap, contradict or are ambiguous; what each adds beyond the documents; the cleaned set. |
| 2 | Calibration. Bare and the current set, three runs each (D26). The user reads the three current-set outputs (D13). The scorecard is developed on the calibration outputs and frozen (D10). | 6 | A scorecard the user trusts; a first measure of run noise and scoring noise. |
| 3 | First comparison. The current set against the cleaned set, three runs each (D26). All stored runs are scored. | 6 | Whether cleaning changed quality (D7); whether skills as a whole change quality, from bare against both sets; run noise from six current-set runs; which skills activate; the run count and decision thresholds for later stages (D16, D18). |
| 4 | Every on/off combination of the groups (eight for three groups), on the study's full set. All-on reuses earlier runs of that set; all-off reuses the bare runs when no group is left out (D19). | set by D16 | Each group's contribution, and whether groups overlap. |
| 5 | Within the groups Stage 4 kept: the best configuration with one skill removed at a time. Bootstrap skills are tested here too. | set by D16 | The smallest skill set that keeps the best configuration's scores. |
| 6 | The Stage 5 result against bare and the full set on a second task that changes existing code. Separate spec. | to be set | Whether the conclusion holds beyond a from-scratch C# tool. |

One run takes about an hour of agent time and about 25 US dollars at API
prices, measured on the two earlier runs of this task.

### Running Stages 2 and 3 with the existing tool

The two-arm evaluation refuses two identical arms, so identical runs are
obtained as arms of separate evaluations (D26). These conditions make such
runs equal to study runs:

- Each evaluation has one run per arm, so every run has its own agent home.
- Each evaluation is given the D28 limit as its task timeout.
- Starting an evaluation deletes the temporary workspaces left under its
  definition version. Evaluations that run at the same time therefore each
  have their own definition; ones run one after another may share one, since
  each run's output is kept in the store.
- In each stage the second of the three evaluations names its arms in the
  opposite order, so the same configuration does not always run first.
- The tool prints each run's build, test and behavioral check results as it
  goes. Those are fixed by the scenario and are not a reason to change the
  scorecard. The outputs themselves stay unopened as D11 requires.
- A run that does not count under D23 is replaced by starting one more
  evaluation of the same two configurations. The extra run of the other
  configuration is stored and listed but left out of the stage's averages, and
  the user's reading under D13 covers the first three current-set runs that
  count.
- The tool starts an evaluation's second arm even after the first was cut off
  by a usage limit. That second run usually fails too and is replaced like any
  other.

### Decision rule

For each group, Stage 4 compares the runs with the group on against the runs
with it off, on each measure the frozen scorecard names as deciding (D14). The
run noise, pooled over all configurations scored so far, gives the uncertainty
of that difference. Each group gets one of three verdicts:

- **Contributes**: at least one deciding measure is better with the group on
  by more than the uncertainty, and none is worse by more than the uncertainty.
- **No detectable contribution**: on every deciding measure the difference is
  smaller than a margin set under D18.
- **Unclear**: anything else. Every configuration of the stage then gets as
  many more runs as it already has, once, and all verdicts are computed again.
  A group still unclear after that is reported as unclear.

The same comparison is made separately with each other group on and off. Where
a group's effect depends on another group, the report says which combination
the verdict holds for. Stage 5 applies the same rule to single skills, and
Stage 3 applies it to the cleaned set against the current set: the cleaned set
wins unless the current set is better on any deciding measure by more than the
uncertainty, so a winning cleaned set is no worse on every one (D6).

### What can be applied when

| After | Usable conclusion | Change to the daily setup |
|-------|-------------------|---------------------------|
| Stage 1 | Where the skills overlap, contradict or are ambiguous. | None yet (D6). |
| Stage 2 | How far identical runs differ in the user's own reading; a scorecard to use on other work. | None. |
| Stage 3 | Whether the cleaned set is at least as good as the current one; whether skills matter at all on this task. | The cleaned set replaces the current one, if it won (D6). |
| Stage 4 | Which groups contribute. | A group with "no detectable contribution" and no dependence on another group may be dropped, provisionally. |
| Stage 5 | Which individual skills contribute. | The smallest set may replace the full one, provisionally. |
| Stage 6 | Whether this holds on a second kind of task. | The change becomes final, or is revised. |

## Tool capabilities required

The evaluation tool under `skill-manager/` today runs exactly two arms that
must differ, runs all of an arm's repetitions before storing anything, and
judges through a blinded two-output review. Stage 1 needs no tooling. Stages 2
and 3 need scoring (C1, C2). Stage 4 onward needs the rest. How each is built
is for the execution plan.

| ID | Capability | Needed from |
|----|------------|-------------|
| C1 | Score stored runs: apply one scorecard version to every completed run that lacks a score of that version (D9), whether the run came from a two-arm evaluation or a study, and store each part's result with its evidence beside the run. Scoring an output a second time on request keeps both results, for S6. | Stage 2 |
| C2 | Report scores for a chosen set of stored runs: each measure's per-run values, and per configuration the average, worst run and spread (D15); run noise and scoring noise; the activation of every skill; failed runs; CLI version changes (D24). | Stage 2 |
| C3 | Define a study: a base guidance set, a list of skills, a list of configurations given as skill subsets, a run count, the run time limit (D28), and the scorecard version. The definition is generated by a script from the skill list, as the existing coding-quality request is, and is stored versioned like an evaluation definition. Bootstrap skills are added by the rule in D8, not listed by hand. | Stage 4 |
| C4 | Run a study: start the missing runs in a mixed order (D21), a chosen number at a time, each in its own isolated workspace and agent home, under the study's run time limit. Store each run when it finishes (D22). Refuse a study whose skills collide with ambient guidance (skills an isolated agent home cannot remove), as two-arm evaluations are refused today. | Stage 4 |
| C5 | Show study status: for each configuration, the runs that completed, failed or are missing (D23). | Stage 4 |
| C6 | Take stored arm results of a two-arm evaluation into a study when their task, scenario and guidance match one of its configurations, with any scores they already have. It uses the copies of each run's workspace and transcript kept in the store, since the temporary workspace may already be deleted. | Stage 4 |
| C7 | Report a study: everything in C2, plus each group's or skill's difference, uncertainty and verdict under the fixed rule, and the limits listed under "Limits of the evidence". | Stage 4 |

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
- **The audit proposes nothing, or the user accepts no change.** There is no
  cleaned set. Stage 3 runs three more current-set runs against bare instead,
  and the current set is the study's full set.
- **The cleaned set loses Stage 3.** The current set stays the study's full
  set. The Stage 3 report lists the audit changes so the user can decide
  whether to try a smaller cleanup.
- **The cleaned set has a different number of skills.** Activation, D19 and
  the groups are worked out on whichever set is the study's full set.
- **A skill in the study is edited in the repository.** The study uses its
  snapshots (D4, D6). The report notes that a snapshot and the live copy
  differ.

## Limits of the evidence

Every study report states these.

- One task: a from-scratch C# command-line tool. Skills about changing
  existing code, debugging, web or user interface work are barely exercised.
- One model and effort (D2). A weaker model may depend on skills more.
- Few runs per configuration. Group verdicts rest on half of a stage's runs
  against the other half; single-skill verdicts in Stage 5 rest on one
  configuration against another, so Stage 5 will often answer "unclear" and
  need more runs.
- The scorecard was developed on outputs of the current set (D11). It was not
  shaped to favour a configuration, but it has seen more of what that set
  produces than of what the others produce.
- Skills are installed in the workspace as files. The 97 pack's session-start
  hook, which announces the pack in daily use, is not installed, so skills may
  activate less often here than in a setup that has it.
- With D3, a configuration without `code-quality-review` still carries the
  instruction to review against `coding-quality.md` unaided. The study
  therefore measures the skill against that fallback, not against no review.
- Source and tests can name the skills that were available, even with the plan
  withheld, so the design review is not perfectly blind. The names are left
  in, since removing them would change the work under review. The report
  records, for each output, whether its source or tests name a skill.

## Open questions

| ID | Question | Proposed answer |
|----|----------|-----------------|
| Q1 | How many runs at the same time? | Decide after the first run shows what share of the subscription's weekly usage limit one run uses. Three simultaneous one-word calls with the subscription's login token succeeded on 2026-12-12. |

## Rejected alternatives

- Adding or removing one skill at a time from a single baseline: cannot see overlap between skills and uses each run for one comparison only (D17).
- One run per configuration, judged by a hands-on pairwise review: cannot separate a real difference from chance and does not scale past a few outputs (D16, D14).
- Stripping the skill instructions from `CLAUDE.md` and `PLANS.md` in configurations without the skill: varies two things at once (D3).
- Using the library versions of the skills under `skills/97` and `skills/superpowers`: they are not what the repository uses (D4).
- Treating each bootstrap skill as a group of its own in Stage 4: a pack without its bootstrap is not a setup anyone would use, and it doubles the configurations (D8).
- Extending the two-arm evaluation to many arms: it would change the comparison and review model every existing evaluation relies on (D25).
- Freezing the scorecard before any study output is opened, calibrated on the two earlier outputs only: gives no check against the user's own reading (D10, D13).
- Counting mechanical style-rule violations as a scorecard part: it measures detail the user does not weigh (D14).
- Studying the current set as it is and cleaning the skills afterwards: spends runs measuring overlap that reading can find (D5).
- Adopting the cleaned set without comparing it to the current one: assumes the cleanup helped (D7).
- Scoring a configuration by its best run: rewards luck, and daily work gets one run per task (D15).
- Three runs per configuration throughout: more than needed if identical runs score close together (D16).
- Picking the extension change requests after seeing the outputs: lets a request favour one output's design (see "Choosing the change requests").

## Guidance that governed this spec

- `PLANS.md`, "Writing for the reader".
- `coding-quality.md` for the tool capabilities' boundaries: the study is a new
  concept beside the two-arm evaluation, not an extension of it (D25).
- `docs/agent-docs/agent-architecture-map.md`, "Guidance evaluation" and its
  operating assumptions.
- `docs/specs/skill-manager-skill-evaluation-spec.md`, sections "Stored arm
  results", "Repetition and variance" and "Consolidation evaluations".

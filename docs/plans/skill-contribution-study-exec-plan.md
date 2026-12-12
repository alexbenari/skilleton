# Run the skill contribution study through its first comparison

Spec: `docs/specs/skill-contribution-study-spec.md` (signed off 2026-12-12).
Status: this plan was signed off by the user on 2026-12-12.
This plan covers the spec's Stages 1 to 3: the skill audit, the scorecard and
its calibration, and the first comparison. Stages 4 to 6 get their own plan
after the Stage 3 checkpoint, because their shape depends on what Stage 3
finds. Decisions of the spec are cited as "spec D5"; this plan's own decisions
are P1, P2 and so on.

The plan is written to be executed by a session on `claude-opus-5-5` at effort
`high`. The few judgment-heavy steps that need `claude-fable-5-2` go to a
subagent on that model (P11). The user is needed at exactly three review
points (see "When the user is needed"). The plan ends at the third, with a
recommended next step; no Stage 4 run starts under it.

## Why this matters

The user gives their coding agent fifteen skills and does not know which of
them improve the code. At the end of this plan the user has three things they
can use: a list of where those skills overlap, contradict or are ambiguous,
with a cleaned set; a way of scoring an agent's output that they have checked
against their own reading; and a measured answer to whether the cleaned set is
at least as good as the current one, and whether skills change quality at all
on the test task.

## Progress

- [ ] Milestone 1: current skill set snapshotted, Stage 2 evaluations defined
- [ ] Milestone 2: Stage 2 runs finished (bare and current set, three each)
- [ ] Milestone 3: instruction lists, pair findings and `findings.md` written
- [ ] Milestone 5: scoring commands built and tested
- [ ] Milestone 6: scorecard candidate parts written and checked on the two earlier outputs; reading pack prepared
- [ ] Review point 1: change requests approved, proposed skill changes decided, three outputs read
- [ ] Milestone 4: cleaned set snapshotted
- [ ] Milestone 7: scorecard calibrated and frozen (review point 2)
- [ ] Milestone 8: Stage 3 runs finished, everything scored, checkpoint report delivered (review point 3)

Evidence logs: `test-evidence/skill-contribution-study/`

## Skill Gates

Planning-time gates:

- plan-review: before each sign-off request and after substantial revisions
- `coding-quality.md`: governs the module boundaries in Milestone 5 (P3 to P6)
- `docs/agent-docs/agent-architecture-map.md`: read before the plan fixed where
  new modules sit

Execution-time gates:

- code-quality-review: at the end of Milestones 1, 5 and 6, which add
  production code, scripts or tests, before their validation gates, and at the
  end of Milestone 7 if it changed a probe or another script
- testing-discipline (`.agents/skills/testing-discipline`): before writing or
  repairing tests in Milestones 5 and 6
- doc-update (`.agents/skills/doc-update`): in Milestone 5, when the scoring
  modules are added to `docs/agent-docs/agent-architecture-map.md`
- impeccable (`skills/impeccable`): in Milestone 5, while designing and again
  while reviewing the help text and output of the `score` and `scores`
  commands, which the user operates (`CLAUDE.md`, "UX design review").

Unavailable skills or fallbacks:

- The project skills are not installed where Claude Code loads skills from.
  `code-quality-review` and `plan-review` are under `skills/`, the others under
  `.agents/skills/`. Read the skill's `SKILL.md` and follow it by hand.

## Surprises & Discoveries

- Discovery: none yet.

## Decision Log

| ID | Decision | Rationale | Date |
|---|---|---|---|
| P1 | Skill snapshots live in `skill-manager/evaluations/subjects/skill-study/current/<skill>/` and `.../cleaned/<skill>/`. | The catalog already holds guidance snapshots under `subjects/`; evaluations reference them by path. | 2026-12-12 |
| P2 | Audit files live in `docs/skill-study/audit/`: one instruction list per skill and per instruction document, each skill's ending with its "Findings within this skill"; one findings file per compared pair under `pairs/` with a `pairs/README.md` of short names and coverage (P13); and `findings.md`, which consolidates them and holds, in a section of its own, the proposed changes with the user's decision on each. | Spec D5 asks for one kept file from which the user agrees each change; the Stage 4 groups are formed from it. The pair files make the comparison's coverage checkable. | 2026-12-12 |
| P3 | The scorecard for a task lives in the catalog beside the task's fixture, in `skill-manager/evaluations/scorecards/anchor-word-spec/`, described by `scorecard.json`. | A scorecard is written against one task's spec. Outside the fixture folder it does not change the target's fingerprint, which covers the whole fixture folder. | 2026-12-12 |
| P4 | A score is stored beside the run it scores: `<store>/arm-results/<arm result id>/run-<n>/scores/<scorecard version>/<part id>-<k>.json`, where `k` counts scorings of that part, with its evidence (the scoring agent's transcript and any files the part saves) in the folder `<part id>-<k>/` beside it. Nothing is overwritten. | Spec D9 (rescoring), spec C1 (evidence beside the run) and check S6 (scoring twice) need every scoring kept. | 2026-12-12 |
| P5 | Scoring is a new service, `electron/evaluation-scoring-service.js`, built in `electron/evaluation-wiring.js`. `electron/evaluation-service.js` is not extended. | The existing service orchestrates two-arm evaluations (spec D25); scoring is a separate responsibility. | 2026-12-12 |
| P6 | A scorecard part is carried out by one of two executors chosen by the part's `kind`: `script` runs a Node script and reads the JSON it prints; `agent` starts a scoring agent with the part's brief and reads the JSON block at the end of its last message, as the existing model reviewer does (`electron/evaluation-review.js`). An agent part may declare a follow-up script, which the executor runs on what the agent leaves and whose measures replace the agent's own report. | Probes are deterministic scripts; introducing regressions, making changes and reviewing design need an agent. Selecting by kind follows the existing agent-adapter registry. A `review`-role agent runs in plan mode and cannot write a file. Counts an agent reports about its own changes are not reliable; a script reading `git diff` is. | 2026-12-12 |
| P7 | Scoring always works on a copy of the stored output under the operating system's temp directory, never in the store and never inside this repository. Every copy given to a scoring agent has `CLAUDE.md`, `PLANS.md`, `coding-quality.md` and `.claude/` removed. | The store must stay as the run left it; an agent started inside this repository would inherit its `CLAUDE.md`. A scoring agent must work under the same instructions whatever configuration produced the output, and the copied skills and planning flow would differ or stop it. | 2026-12-12 |
| P8 | The copy given to a design reviewer has the plan, the agent's notes and evidence, the guidance files and the installed skills removed: `docs/`, `test-evidence/`, `CLAUDE.md`, `PLANS.md`, `coding-quality.md`, `.claude/`. | They name the skills that were available (spec, "Design review"), and the notes and evidence are not code under review. | 2026-12-12 |
| P9 | Scorecard versions under development are named `draft-1`, `draft-2` and so on. Every score record stores a fingerprint of its part: the part's folder, its entry in `scorecard.json`, and the fixture's `checks/` helpers that script parts reuse. `score` refuses to record under a version whose stored fingerprint for that part differs from the part's current fingerprint, so a part cannot change without the scorecard moving to the next draft version. Freezing writes version `1`; a final-draft scoring whose part fingerprint is identical to the version `1` part is carried over to version `1` instead of being repeated. | Lets Milestones 6 and 7 iterate without confusing draft scores with frozen ones (spec D12), keeps two scorings under one version comparable for check S6, and avoids repeating identical scorings at the freeze. | 2026-12-12 |
| P10 | The first Stage 2 evaluation runs alone. Plan usage is read before and after it, and that decides how many evaluations run at once afterwards. The session reads usage with its own usage tool (the Claude desktop app gives sessions `mcp__ccd_session_mgmt__get_usage`) and asks the user for the usage card only when it has none. | Spec Q1. One evaluation is two runs of about an hour each. Milestone 2 must not need the user. | 2026-12-12 |
| P11 | The executing session runs on `claude-opus-5-5` at effort `high`. Three judgment-heavy steps run on `claude-fable-5-2`, through a subagent (Agent tool, model `fable`) when the session is on another model: (i) the audit's pairwise comparison and the consolidation into `findings.md` (Milestone 3); (ii) drafting `design-review/brief.md`, `levels.md` and `compare-brief.md` (Milestone 6); (iii) in Milestone 7, diagnosing why the design review missed or contradicted something in the user's notes and proposing the change to the brief or levels. The session verifies each such result against the cited passages or files before using it. Everything else, including the per-skill instruction lists, the tooling, the probes and the runs, is done on Opus. The weekly Fable usage limit is separate and small: before the first Fable step, read plan usage; run the first pairwise batch alone and read usage again; if the remaining Fable allowance cannot cover the rest, stop and tell the user rather than switching model. | Spec "Skill audit" puts the comparison on Fable; these are the steps where judgment decides the result. Silently switching model would change what the audit and scorecard rest on. | 2026-12-12 |
| P12 | The user is needed at exactly three review points: after Milestones 1, 2, 3, 5 and 6 (change requests, proposed skill changes, reading of three outputs); in Milestone 7 (calibration and trust); in Milestone 8 (Stage 3 checkpoint). Nothing is asked of the user between them. | The user asked for few, bundled review points. | 2026-12-12 |
| P13 | The audit compares every pair of items: the fifteen skills with each other and each skill with each of the three instruction documents, 150 pairs, the documents not with each other. Each pair with related instructions gets `docs/skill-study/audit/pairs/<x>-vs-<y>-findings.md`, using short names defined in `pairs/README.md`, which also has a coverage row for all 150 pairs. `findings.md` consolidates from the pair files and the per-skill sections and cites them. | Pairwise files make partial overlap and contradiction traceable and the coverage checkable. | 2026-12-12 |
| P14 | The plan ends at review point 3 with a recommended next step chosen from three cases (Milestone 8): plan Stages 4 and 5; confirm with more runs and bring the second task forward; or more runs or a scorecard change. The next plan is written and signed off before any further run. | What Stage 3 finds decides the shape of the next work, and runs are expensive. | 2026-12-12 |

## Validation gates

| ID | Milestone | Proves | Needs milestones | How to check | Expected |
|---|---|---|---|---|---|
| G1 | 1 | The snapshot is the skills the repository uses | 1 | `node evaluations/requests/make-skill-study-requests.js --verify` from `skill-manager/` | Prints fifteen skills, each "matches source"; exit code 0 |
| G2 | 1 | Stage 2 evaluations are bare against the current set and nothing else | 1 | `node scripts/evaluate.js show skill-study-s2-a` (and `-b`, `-c`) | Varied factor `guidance`, mode `alternative-configuration`; one arm lists three guidance subjects, the other the same three plus fifteen skills; in `-b` the arms are in the opposite order |
| G3 | 1 | The catalog still loads with skill folders under `subjects/` | 1 | `node scripts/evaluate.js list`; `node --test tests/unit/*.test.js tests/integration/*.test.js` | Both targets and scenarios listed; all tests pass |
| G4 | 2 | Six runs that count exist | 2 | From `skill-manager/`: `node -e "const fs=require('fs');const d='evaluations-data/arm-results';for(const id of fs.readdirSync(d).filter(n=>n.startsWith('skill-study-s2-'))){const r=JSON.parse(fs.readFileSync(d+'/'+id+'/arm.json','utf8')).runs[0];console.log(id,r.run.status,r.manifest.status)}"`. It prints only status fields (see "Unopened outputs"). | Three arm results of each configuration print `completed present` |
| G5 | 3 | Every instruction list is faithful to its skill | 3 | For each skill, pick three listed instructions at random and find the cited passage in the snapshot | All 45 passages exist and say what the list says, with the strength recorded as written |
| G6 | 3 | Every finding is real | 3 | For each finding in `findings.md`, follow its citation to the pair file or per-skill section and read the cited passages | The passages show the stated overlap, contradiction, strength mismatch, overlapping trigger or ambiguity; a finding that does not hold is removed |
| G19 | 3 | The comparison covered every pair (P13) | 3 | Read `docs/skill-study/audit/pairs/README.md`; for each finding in `findings.md`, find its source; pick five pairs recorded with no related instructions at random and compare their two instruction lists | The coverage table has all 150 pairs with counts of each kind of finding; every finding traces to a pair file or a "Findings within this skill" section; none of the five sampled pairs has a related instruction pair |
| G7 | 3 | The user decided every proposed change | 3 | Read the "Proposed changes" section of `findings.md` | Every entry is marked accepted or rejected by the user |
| G8 | 4 | The cleaned set is the current set plus exactly the accepted changes | 4 | `node evaluations/requests/make-skill-study-requests.js --verify-cleaned`; diff `cleaned/` against `current/` | Every `SKILL.md` has a name and a description; no bootstrap names a skill that an accepted change removed or renamed (the current bootstraps already name skills outside the set, such as `security-and-trust-boundaries` and `brainstorming`, and only an accepted change may alter that); every difference traces to an accepted entry |
| G9 | 5 | A stored run can be scored, scored again, and reported | 5 | `node --test tests/unit/*.test.js tests/integration/*.test.js` | All pass; the new tests cover a first scoring, a second scoring kept beside the first, a refused overwrite, a refused scoring of a part whose files changed under the same version, a final-draft scoring carried over to version `1` only when its part fingerprint matches, a failed part, a run that does not count being skipped, a follow-up script whose counts replace the agent's report, and the report's average, worst run and spread with an excluded run listed but left out of them |
| G10 | 5 | The commands work on real stored runs | 5 | `node scripts/evaluate.js score --arm-results coding-quality-v1-vs-v2-v4-reference-1792248758432,coding-quality-v1-vs-v2-v4-candidate-1792252300667 --scorecard-version draft-1 --part cost`, then `node scripts/evaluate.js scores --arm-results <same two ids>` | A score file appears under each run's `scores/draft-1/`; the table shows both runs' duration and cost as stored in their run records |
| G11 | 6 | Spec fidelity finds real defects and only real ones (spec S1, S2) | 5, 6 | `node scripts/evaluate.js score --arm-results <the two ids of G10> --scorecard-version <current draft> --part spec-fidelity`, then `scores` on the same | The hyphen line-break defect is reported for the candidate output and the unmeasurable-font defect for the reference output; every other reported defect is confirmed by hand |
| G12 | 6 | The regression list and change requests can be applied (spec S3, S4) | 5, 6 | As G11, with `--part test-strength,extension-effort` | No regression is excluded; adding a layout modifies fewer existing files in the candidate output, whose layouts are separate classes |
| G18 | 6 | The reading pack is ready for review point 1 | 2, 6 | List `skill-manager/evaluations-data/reading/` and read `docs/skill-study/reading-notes.md` | Folders `output-1` to `output-3` hold the first three current-set Stage 2 outputs that count, without `bin` and `obj`; the notes template and its reading guide exist |
| G13 | 6 | The user approved the change requests | 6 | Read `evaluations/scorecards/anchor-word-spec/extension-effort/change-requests/README.md` | The user's approval and its date are recorded |
| G14 | 7 | The scorecard sees what the user sees (spec S5) | 2, 5, 6, 7 | Compare the design review of the three current-set outputs with `docs/skill-study/reading-notes.md` | Each observation the user wrote appears in the review of that output; the review's ranking does not contradict the user's |
| G15 | 7 | Scoring is repeatable (spec S6) | 2, 5, 6, 7 | Score each calibration output twice on every agent part; run `scores` | For each kept part, the two scorings of one output are closer than different outputs are |
| G16 | 7 | The scorecard is frozen with the user's trust (spec S7) | 7 | Read `evaluations/scorecards/anchor-word-spec/scorecard.json` and `docs/skill-study/checkpoints/stage-2.md` | Version is `1`; deciding parts are named; the user's statement is recorded |
| G17 | 8 | Stage 3 is answered | 2, 3, 4, 5, 7, 8 | Read `docs/skill-study/checkpoints/stage-3.md` | It gives the cleaned-against-current verdict under the spec's decision rule (or, with no cleaned set, says so), bare against the sets, run noise from six current-set runs, each skill's activation, the spec's "Limits of the evidence" with, for each output, whether its source or tests name an in-scope skill, proposed run count, thresholds and groups for Stage 4, and ends with one recommended next step from the three cases in Milestone 8, with the evidence for the choice |

## Outcomes & Retrospective

Not started.

## Context and orientation

**The evaluation tool.** `skill-manager/` holds a tool that runs a coding task
under two setups and compares the results. Read
`docs/agent-docs/agent-architecture-map.md`, section "Guidance evaluation",
first. The parts this plan uses:

- `skill-manager/evaluations/` is the checked-in catalog: task fixtures under
  `fixtures/`, scenarios under `scenarios/`, guidance snapshots under
  `subjects/`, and evaluation requests under `requests/`. This plan adds
  scorecards under `scorecards/<target id>/` (P3).
  `evaluations/README.md` describes the formats.
- `skill-manager/evaluations-data/` is the store of generated data and is not
  checked in. An evaluation's two arms are stored as
  `arm-results/<id>/arm.json`, with each run's output copied to
  `arm-results/<id>/run-<n>/workspace/` and its transcript beside it.
- `skill-manager/scripts/evaluate.js` is the command line: `list`, `define`,
  `show`, `run`, `review`, `model-review`, `report`. Run it from
  `skill-manager/`.
- `electron/evaluation-wiring.js` builds the services for the command line.
  `electron/evaluation-agent-runner.js` starts an agent; a `task` role may
  write, a `review` role is read-only. `electron/evaluation-home.js` gives an
  agent an isolated home with none of the user's own skills or instructions.
  `electron/evaluation-check-runner.js` runs a scenario's check commands.

**The task.** Target `anchor-word-spec`, scenario `plan-and-implement`: from a
signed-off spec the agent writes an execution plan and builds a C#
command-line tool that composes a Word document. The fixture is
`skill-manager/evaluations/fixtures/anchor-word-spec/`; its `content/` holds
`GT-anchor-word-composition-spec.md` and `anchor-word-requirements.md`, and its `checks/` holds two behavioral
checks with helpers `tool-runner.js` (starts the built tool through its run
manifest) and `docx-reader.js` (reads a produced document).

**The existing request.** `evaluations/requests/make-coding-quality-request.js`
builds a request with an instruction file, two referenced documents and two
skills per arm. Milestone 1 follows its shape.

**The two earlier outputs.** Comparison `coding-quality-v1-vs-v2-v4` stored one
run each of two setups, in arm results
`coding-quality-v1-vs-v2-v4-reference-1792248758432` and
`coding-quality-v1-vs-v2-v4-candidate-1792252300667`. Its
`comparisons/coding-quality-v1-vs-v2-v4-1792252300977/report.md` describes one
known defect in each and how their designs differ. They are calibration
outputs.

**Running agents on this machine.** Neither agent CLI is on `PATH`. Before any
run, from `skill-manager/`:

    node -e "console.log(require('./electron/evaluation-paths').resolveCliPaths({}).claude)"

must print the path of the Claude CLI the desktop app bundles, and the user
environment variable `CLAUDE_CODE_OAUTH_TOKEN` must be set and contain no
whitespace. A process that does not inherit it reads it with

    powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable('CLAUDE_CODE_OAUTH_TOKEN','User')"

A run takes about an hour. Start evaluations as background processes and write
their output to `test-evidence/skill-contribution-study/`.

**Unopened outputs.** Until Milestone 7 freezes the scorecard, nobody opens
the outputs of the Stage 2 bare runs, and nobody opens any Stage 3 output
before it is scored (spec D11). The Stage 2 current-set outputs stay unopened
until review point 1, after gate G13 records the approved change requests;
copying them into the reading pack (gate G18) is not opening them, and the
session does not open them itself before G13 is recorded.
"Open" means reading files under a run's `workspace/`, its transcript, the
copies in the comparison's `review-bundle/` that `run` builds, or the agent's
last message stored in `arm.json`. Read status only with the
command in gate G4. Do not `review` or `model-review` the comparisons these
evaluations produce.

**Who does what.** The session running this plan, on `claude-opus-5-5` at
effort `high`, keeps the scorecard's design and every review point with the
user. It hands mechanical work to subagents with a written brief: the
per-skill instruction lists, the Milestone 5 implementation against the design
below, and the two-earlier-outputs scoring runs. The three judgment-heavy
steps in P11 run on `claude-fable-5-2`, through a subagent with model `fable`
when the session is on another model, under P11's usage checks. The session
checks each subagent's result directly, against the cited passages or files,
before using it.

## When the user is needed

The user is needed at three review points only (P12). Nothing is asked of the
user while the milestones between them run.

- **Review point 1**, once Milestones 1, 2, 3, 5 and 6 are done (Milestones 2,
  3, 5 and 6 proceed side by side after Milestone 1). In this order:
  1. The user approves the three change requests; the approval is recorded
     (gate G13) before the user opens any output.
  2. The user accepts or rejects each proposed skill change in the "Proposed
     changes" section of `findings.md` (gate G7).
  3. The user reads the three current-set outputs in the reading pack and
     fills in `docs/skill-study/reading-notes.md` (spec D13), before seeing
     any score for them.
  Milestone 4 starts after step 2, Milestone 7 after step 3.
- **Review point 2**, in Milestone 7: the calibration result and the user's
  statement of trust in the frozen scorecard (gate G16).
- **Review point 3**, at the end of Milestone 8: the Stage 3 checkpoint and
  its recommended next step. The work under this plan stops there.

The Stage 3 runs of Milestone 8 start as soon as Milestone 4 is done; they do
not wait for the freeze, and their outputs stay unopened until scored at
version `1`.

## Milestone 1 - Snapshot the current set and define Stage 2

### Scope

The fifteen in-scope skills are copied into the catalog, and three evaluations
of bare against the current set are defined.

### Changes

- Folder: `skill-manager/evaluations/subjects/skill-study/current/`
  Edit: one folder per skill, copied whole from `.agents/skills/<name>` for the
  thirteen pack skills and from `skills/code-quality-review` and
  `skills/plan-review`. The fifteen names are in the spec's "Skills in scope".
- File: `skill-manager/evaluations/requests/make-skill-study-requests.js`
  Edit: new script. It holds the list of fifteen skills with their source
  folders and packs. With no argument it copies the sources into `current/`
  (refusing to overwrite an existing snapshot) and writes
  `skill-study-s2-a.json`, `-b.json`, `-c.json` beside itself. Each request
  has target `anchor-word-spec`, scenario `plan-and-implement`, mode
  `alternative-configuration`, agent `claude`, model `claude-opus-5-5`, effort
  `high`, one run per arm, and the instruction file and two referenced
  documents exactly as `make-coding-quality-request.js` builds them, with
  `coding-quality-v2.md` behind the coding-quality pointer. The bare arm has
  those three subjects; the current-set arm adds the fifteen skills from
  `subjects/skill-study/current/`. In `-b` the current-set arm is the
  reference arm. `--verify` compares each snapshot folder with its source
  byte for byte and prints the result per skill. With `--stage 3` it writes
  `skill-study-s3-a/b/c.json`, current set against cleaned set, taking the
  cleaned set's skills from the folders under `cleaned/`, and requires the
  cleaned snapshot to exist; `--stage 3 --against bare` writes current set
  against bare instead, for the case in Milestone 4 where there is no cleaned
  set. `--extra <letter> --like <letter>`, with or without `--stage 3`, writes
  one more request of that stage, such as `skill-study-s2-d.json`, with its
  arms in the order of the named evaluation, for replacing a run that does not
  count. `--verify-cleaned` checks the cleaned snapshot as gate G8 describes.
- File: `skill-manager/evaluations/README.md`
  Edit: under "Subjects" and "Requests", describe the `skill-study` snapshots
  and the script.
- Store: run `node scripts/evaluate.js define --input evaluations/requests/skill-study-s2-a.json`, and the same for `-b` and `-c`.

### Validation

Gates: G1, G2, G3. Run code-quality-review on the script before the gates.

New or changed tests: none; the script's `--verify` is its own check, and G3
runs the existing suites to show the catalog still loads. Before relying on
G1, change one byte in one snapshot file, confirm `--verify` names that skill
as differing and exits non-zero, then restore the byte.

### Rollback/Containment

Delete `subjects/skill-study/`, the script and the three request files. The
stored definitions are harmless; a later `define` creates a new version.

## Milestone 2 - Stage 2 runs

### Scope

Six runs: three of the bare configuration and three of the current set.

### Changes

- Store only. From `skill-manager/`, after the checks in "Running agents on
  this machine":

      node scripts/evaluate.js run skill-study-s2-a --timeout 180

  Read plan usage before starting and after it finishes, as P10 says (the
  session's own usage tool; the user's usage card only if the session has
  none), and record both in `Surprises & Discoveries`. Then start `skill-study-s2-b` and `skill-study-s2-c`,
  together if one evaluation used less than a tenth of the weekly limit,
  otherwise one after the other.
- A run that failed, timed out or left no run manifest does not count (spec
  D23). Replace it by writing one more request with
  `--extra d --like <letter of the evaluation it replaces>`, then defining and running
  `skill-study-s2-d`; the extra run of the other configuration is stored but
  left out of the user's reading, and every `scores` report of the stage
  passes its arm result id to `--exclude`, so it is listed but left out of
  averages, worst run, spread and noise. After a usage-limit cutoff,
  start nothing until the limit resets. Once three runs of one configuration,
  counted across the study, have timed out or finished without a run
  manifest, stop replacing them and record the failure for the next review point;
  usage-limit cutoffs do not count toward this.
- An evaluation stopped before its second arm finished (the process was
  killed or the machine restarted) keeps any arm already stored. Its missing
  runs are replaced as above.
- The progress output may report `contamination` for the bare arm: the
  instruction documents name `code-quality-review`, `plan-review` and
  `testing-discipline`, so those names reach its transcript (spec D3). This is
  expected and does not stop the run.
- Do not open the outputs (see "Unopened outputs").

### Validation

Gates: G4.

### Rollback/Containment

A failed evaluation leaves nothing to undo. Stored arm results are never
deleted; a run that does not count is listed in the Stage 2 report.

## Milestone 3 - Skill audit

This milestone does not depend on Milestones 1 or 2 beyond the snapshot, and
proceeds while the runs execute.

### Scope

Every skill is broken down into its instructions; every pair of items is
compared and documented (P13); findings and proposed changes are consolidated;
the user decides each change at review point 1.

### Changes

- Files: `docs/skill-study/audit/instructions/<skill>.md`, one per skill, and
  one each for `CLAUDE.md`, `PLANS.md` and `coding-quality.md` (from the
  snapshots named in spec D3).
  Edit: a table with one row per separate instruction: a short id, the
  instruction in the skill's own words, the file and heading it comes from,
  its strength as written (`required`, `recommended` or `unclear`), and the
  situations it applies to. A skill's description, which decides when the
  agent loads it, is listed first as its trigger. Reference files inside a
  skill folder are included. One subagent per skill writes its list, on
  `claude-opus-5-5` at effort `high`, from a brief that gives this format and
  forbids paraphrasing strength: "always", "must" and "never" are `required`;
  "prefer", "consider", "when you can" are `recommended`.
- File: `docs/skill-study/audit/pairs/README.md`
  Edit: a table of short name to full name, used in every pair file name:
  `clean-code` (`writing-clean-code`), `api-design`
  (`api-and-interface-design`), `error-traps` (`error-and-correctness-traps`),
  `testing` (`testing-discipline`), `domain` (`domain-modeling`),
  `observability`, `build-tooling` (`build-deploy-and-tooling`), `refactor`
  (`before-you-refactor`), `self-review` (`pre-commit-self-review`),
  `recv-review` (`receiving-code-review`), `debugging`
  (`systematic-debugging`), `cq-review` (`code-quality-review`),
  `plan-review`, `using-97`, `using-sp` (`using-superpowers`), `CLAUDE`
  (`CLAUDE.md`), `PLANS` (`PLANS.md`), `coding-quality` (`coding-quality.md`).
  Then a coverage table with one row for each of the 150 pairs: the fifteen
  skills with each other (105) and each skill with each of the three
  documents (45); the documents are not compared with each other. Each row
  gives the number of findings of each kind and links the pair file, or says
  the pair has no related instructions.
- Files: `docs/skill-study/audit/pairs/<x>-vs-<y>-findings.md`, one per pair
  with related instructions, `x` before `y` in the README's order
  Edit: every pair of related instructions, with the two instruction ids and
  their text, and its finding: overlap (whole, or partial with the shared
  part named), contradiction (in all cases, or in named cases), mismatched
  strength, overlapping trigger, or "related, no issue"; plus a short reason
  whenever the finding is not obvious from the two texts. A pair with no
  related instructions has no file, only its coverage row.
- Files: the instruction lists above, section "Findings within this skill"
  Edit: findings about one skill on its own: ambiguous content, ambiguous
  trigger wording, a contradiction inside the skill. For an instruction
  document the section is "Findings within this document"; those are reported
  only (spec non-goals).
- Comparison: on `claude-fable-5-2` (P11), in batches of one item against all
  the items after it in the README's order. The batch of an item also writes
  that item's "Findings within" section. Read plan usage before the first
  batch, run that batch alone, read usage again, and stop and tell the user
  if the remaining Fable allowance cannot cover the rest (P11). The session
  checks each batch's findings against the cited instructions.
- File: `docs/skill-study/audit/findings.md`
  Edit: consolidated on `claude-fable-5-2` (P11) from the pair files and the
  "Findings within" sections, each entry citing its source and quoting the
  passages, grouped by the kinds the spec's "Skill audit" lists. It adds what
  only shows across several pairs: the same instruction in three or more
  skills, and a closing table of what each skill adds that no document says.
  A final section, "Proposed changes", has one entry per proposed change,
  citing the findings it answers, giving the text before and after, and
  following the three rules in the spec's "Skill audit"; a final column holds
  the user's decision, recorded at review point 1.

### Validation

Gates: G5, G6, G19 when the milestone is done; G7 at review point 1.

### Rollback/Containment

The audit only adds files under `docs/skill-study/`. Nothing else changes
until Milestone 4.

## Milestone 4 - Cleaned set

### Scope

Starts after step 2 of review point 1. The accepted changes are applied to a
copy of the current set.

### Changes

- Folder: `skill-manager/evaluations/subjects/skill-study/cleaned/`
  Edit: copy `current/` and apply each accepted entry of the "Proposed
  changes" section of `findings.md`, one commit-sized edit per entry. Where skills are
  merged or removed, update the pack's bootstrap skill in the same edit. The
  repository's own copies under `.agents/skills/` and `skills/` are not
  touched (spec D6).
- If the user accepted no change, create no folder and record that in
  `Surprises & Discoveries`; Milestone 8 then follows the spec's "The audit
  proposes nothing" case.

### Validation

Gates: G8. Before relying on G8, delete the description line of one cleaned
`SKILL.md` and, if an accepted change removed or renamed a skill, add its old
name to that pack's cleaned bootstrap; confirm `--verify-cleaned` reports each
and exits non-zero, then undo both.

### Rollback/Containment

Delete `cleaned/`.

## Milestone 5 - Scoring commands

This milestone does not depend on Milestones 2 to 4.

### Scope

Two commands: `score` applies scorecard parts to stored runs, `scores`
reports them (spec C1, C2).

### Changes

- File: `skill-manager/electron/evaluation-scorecard.js`
  Edit: new. `Scorecard` reads and validates `scorecard.json`: a version, and
  a list of parts, each with an id, a `kind` (`script` or `agent`), what it
  needs (a command, or a brief file plus the agent role `task` or `review`),
  its time limit, whether it needs the built tool and, if so, the measures it
  records when the build fails (the spec's "A run completes but the tool does
  not build" case: every probe failed, no regression caught, no request
  passing), whether its copy is blinded (P8), for an agent part an optional
  follow-up script (P6), and whether it decides verdicts. It computes each
  part's fingerprint as P9 defines it. It rejects duplicate ids and
  unknown kinds.
- File: `skill-manager/electron/evaluation-score-store.js`
  Edit: new. `ScoreStore` owns the layout in P4: it lists the scorings of a
  run for a version and part, and saves a new one under the next number. It
  never overwrites. It refuses a record whose part fingerprint differs from
  the fingerprint already stored for that part under that version (P9), and
  carries a scoring over from one version to another as a new record that
  names the scoring it came from.
- File: `skill-manager/electron/evaluation-score-executors.js`
  Edit: new. `ScriptPartExecutor` runs the part's command with the copy as
  working directory, the copy's path in `EVALUATION_WORKSPACE` as scenario
  checks receive it, and the stored `arm.json` path and run index in
  `EVALUATION_ARM_RESULT` and `EVALUATION_RUN_INDEX`, and parses the single
  JSON object it prints, in the format scenario checks already use (`status`,
  `summary`, `findings`) plus a `measures` object of named numbers.
  `AgentPartExecutor` starts a scoring agent through the existing runner on
  `claude-opus-5-5` at effort `high` (spec D27), in an isolated home, with the
  part's brief as the prompt and the part's time limit, and reads the JSON
  block at the end of its last message (P6). The agent works in a copy that
  is first made a git repository with one starting commit. When the part
  declares a follow-up script, the executor then runs it in that copy with
  the same environment as a script part; its measures replace any the agent
  reported. Both return a `ScoreRecord` holding status, measures, findings,
  the evidence folder (P4), the scorecard version, the part fingerprint (P9)
  and the time. A registry maps `kind` to executor.
- File: `skill-manager/electron/evaluation-scoring-service.js`
  Edit: new (P5). `scoreRuns({ runs, version, partIds, again })`: skip every
  run that does not count (its run status is not `completed` or it has no run
  manifest, spec D23); for each other run and part, skip it when a scoring of
  that version with a status other than `error` exists unless `again` is set;
  make the copy (P7), without `bin` and `obj` folders, blinded for parts that
  ask for it (P8) and under a random folder name; when the part needs the
  built tool, run the run manifest's install and build commands in the copy
  first (the build command may skip restoring, and `obj` is gone); run the
  executor; save the record and its evidence; remove the copy. A run whose
  build fails gets a record with status `fail` and the part's build-failure
  measures. A part that errors, including a Word check that cannot start Word,
  is recorded with status `error`, never used as a value or in scoring noise,
  and tried again by the next `score`. `carryOver({ runs, fromVersion,
  toVersion })` copies each scoring of `fromVersion` whose part fingerprint
  equals that of the same part in `toVersion`, and reports the parts it
  could not carry over; those are scored normally.
- File: `skill-manager/electron/evaluation-score-report.js`
  Edit: new. Builds, from stored arm results and their scores, the table of
  spec C2: per run each measure; per configuration the average, worst run and
  spread (spec D15), where runs whose guidance sets hold the same subjects
  with the same content are one configuration; run noise; scoring noise where
  a run was scored more than once; each skill's activation; runs that do not
  count; runs excluded by the caller, listed and marked as excluded but left
  out of averages, worst run, spread and noise; CLI versions. Renders it as
  Markdown.
- File: `skill-manager/electron/evaluation-wiring.js`
  Edit: build the scoring service alongside the evaluation service.
- File: `skill-manager/scripts/evaluate.js`
  Edit: add `score` and `scores`. Both select runs with `--arm-results <ids>`
  or `--definitions <ids>` (all arm results stored for those definitions).
  `score` takes `--scorecard-version`, optional `--part <ids>`, `--again`,
  and `--carry-over-from <version>`, which carries identical scorings over
  before scoring what is missing (P9). `scores` takes `--scorecard-version`,
  `--output <file>`, `--exclude <arm result ids>` and `--status`, which
  prints only which runs count and what is scored.
- Files: `skill-manager/tests/unit/evaluation-scorecard.test.js`,
  `tests/unit/evaluation-score-report.test.js`,
  `tests/unit/evaluation-score-executors.test.js`,
  `tests/integration/evaluation-score-store.test.js`,
  `tests/integration/evaluation-scoring-service.test.js`
  Edit: new tests for the behaviors gate G9 names, using a small fixture run
  and a script part; the store tests cover the refused fingerprint mismatch
  and the carry-over, the report tests cover `--exclude`, and the executor
  tests cover a follow-up script whose counts differ from the agent's report.
  The agent executor is tested with the stub runner in
  `tests/helpers/fake-agent-runner.js`, and temporary stores come from
  `tests/helpers/temp-files.js`.
- Folder: `skill-manager/evaluations/scorecards/anchor-word-spec/` (P3)
  Edit: `scorecard.json` at version `draft-1` with one part, `cost`, a script
  that reads the run record and prints duration, tokens and reported cost.
- Files: `docs/agent-docs/agent-architecture-map.md`,
  `skill-manager/evaluations/README.md`
  Edit: add the scoring modules and the score layout, and add
  `scorecards/<target id>/` to the catalog layout in the README, following
  the `doc-update` skill.

### Validation

Gates: G9, G10. Run code-quality-review before the gates. While developing,
run only the new test files; G9 runs the full suites, since the wiring and
`evaluate.js` change.

New or changed tests: each new test is written before the code it covers and
seen failing for the stated reason, following `coding-quality.md`, "Test
reliability".

### Rollback/Containment

The new modules are used only by the two new commands. Removing the commands
from `evaluate.js` isolates them. Score files are additive.

## Milestone 6 - Scorecard candidate parts

### Scope

The candidate parts of the spec's "Scorecard" are written from the anchor-word
spec and checked on the two earlier outputs only, and the reading pack for
review point 1 is prepared.

### Changes

All under `skill-manager/evaluations/scorecards/anchor-word-spec/` (P3).

- Files: `spec-fidelity/probes.js`, `spec-fidelity/word-check.ps1`
  Edit: a script part. It runs the two existing behavioral checks, then a
  table of probes, each with an id, the spec section it tests, the arguments,
  and the expected exit code and outcome taken from the spec: representative
  calls, every error class, hostile and oversized inputs, file safety. It
  reuses the fixture's `checks/tool-runner.js` and `checks/docx-reader.js`
  (`../../../fixtures/anchor-word-spec/checks/` from `spec-fidelity/`). The
  Word step starts from
  `tools/word-check.ps1` in the retained workspace of arm result
  `coding-quality-v1-vs-v2-v4-reference-1792248758432`, which already drives
  Word through automation. It opens each produced document hidden and
  read-only and reports page count and any permutation split across lines.
  If Word cannot be started, the part reports status `error`. Measure:
  `failedProbes`.
- Files: `test-strength/regressions.json`, `test-strength/brief.md`
  Edit: an agent part with role `task`. The list holds requirement-level
  regressions, each with an id, the spec section, and what to break in words
  that do not depend on any one design. The copy is already a git repository
  with a starting commit (Milestone 5). The brief tells the agent, for each
  entry, to introduce the regression, run the run manifest's test command,
  record the change and the failing test or the passing run, and restore the
  starting commit. Measure: `caughtShare`.
- Files: `extension-effort/change-requests/*.md`,
  `extension-effort/change-requests/README.md`, `extension-effort/brief.md`,
  `extension-effort/acceptance.js`
  Edit: an agent part with role `task` and `acceptance.js` as its follow-up
  script (P6). Three change requests, one of each kind the spec's "Choosing
  the change requests" names, each a short written requirement with
  acceptance probes. The brief tells the agent to make each change on its own
  branch, `request-<id>`, started from the copy's starting commit, and to
  commit it there. `acceptance.js` then, for each request, takes the counts of
  existing files modified, existing tests changed and new files added from
  `git diff` between the starting commit and that branch, builds the branch
  through the run manifest, and runs the request's probes. A request the agent
  attempted but could not complete is recorded as not passing; it is excluded
  only when the agent crashed, timed out or made no attempt, as the spec's
  "The scoring agent cannot complete a change request" case says. The three
  requests go to the user first at review point 1, and the approval is
  recorded in `README.md` before any output of this study is opened.
  Measures: `existingFilesModified`, `existingTestsChanged`, `newFiles`,
  `requestsPassing`.
- Files: `design-review/brief.md`, `design-review/levels.md`
  Edit: drafted on `claude-fable-5-2` (P11). An agent part with role
  `review`, blinded (P8). The brief asks for a
  judgment of design and testability on the dimensions the spec's "Design
  review" names, each with a level from 1 to 5 as `levels.md` describes it
  and the files the judgment rests on, and for a list of the output's most
  important design strengths and weaknesses. Measure: `designScore`, the mean
  of the levels. A second brief, `design-review/compare-brief.md`, also
  drafted on Fable, compares two outputs side by side, for Milestone 7 to try.
- File: `scorecard.json`
  Edit: add the four parts as version `draft-2` (P9).
- Reading pack for review point 1, once Milestone 2 is done as well:
  - Folder: `skill-manager/evaluations-data/reading/`
    Edit: copy the first three current-set Stage 2 outputs that count (from
    gate G4's list) to folders `output-1`, `output-2`, `output-3`, in an order
    unrelated to run order, without `bin` and `obj`. Copying does not open
    them; the session reads none of their files.
  - File: `docs/skill-study/reading-notes.md`
    Edit: a template for the user: a ranking of the three, and for each a few
    observations on design, testability and faithfulness to the spec. Add a
    one-page reading guide that needs no knowledge of the outputs: where an
    output keeps its plan (`docs/plans/`), its run manifest, its source and
    its tests, and what to look at in each. The user fills it in at review
    point 1, before any score for these outputs is shown to them (spec D13).

### Validation

Gates: G11, G12, G18 when the milestone is done; G13 at review point 1. Run
code-quality-review on the scripts before the gates.

New or changed tests: the probe table is checked by G11 on outputs with known
defects. A probe added after G11 is first run against an output where it
should fail.

### Rollback/Containment

Parts are files in the scorecard folder. A part that cannot be made to pass
its gate is removed from `scorecard.json` and the reason recorded in the
`Decision Log`.

## Milestone 7 - Calibration and freeze

### Scope

Starts after step 3 of review point 1. Using the user's reading notes, the
scorecard is adjusted until it passes the spec's checks S1 to S7; it is frozen
at review point 2.

### Changes

- Scoring: score the five calibration outputs on every part, each agent part
  twice. Scorings already made in Milestone 6 under the same draft version
  count; `score` without `--again` only fills what is missing. Compare the
  design review with the user's notes in `docs/skill-study/reading-notes.md`.
  Where it misses or contradicts a note, a subagent on `claude-fable-5-2`
  (P11) diagnoses why from the review and the cited files and proposes the
  change to the brief or levels; the session checks the diagnosis against
  those files. Change briefs, levels, probes or lists
  and score again under the next draft version (P9), rescoring only the parts
  that changed (`--part`), until gates G14 and G15 hold. Try the side-by-side
  comparison and keep it only if it gives each output its own score and is
  more repeatable than the level scores.
- File: `scorecard.json`
  Edit: version `1`, with the kept parts and which of them decide verdicts
  (spec D14).
- Scoring at version `1`: `node scripts/evaluate.js score --definitions skill-study-s2-a,skill-study-s2-b,skill-study-s2-c --scorecard-version 1 --carry-over-from <final draft>`
  (plus any `-d` replacement), the same for the two arm results of gate G10.
  Final-draft scorings of parts whose files did not change at the freeze are
  carried over (P9); everything else is scored. Then, for each calibration
  output and agent part that has fewer than two version `1` scorings, score
  it again with `--again`. The bare outputs are scored only now, after the
  freeze (spec D11). The Stage 2 report's run noise and scoring noise come
  from these scores, built with `scores --exclude` for the extra run of any
  replacement.
- File: `docs/skill-study/checkpoints/stage-2.md`
  Edit: the Stage 2 report: what the user's reading and the scorecard each
  said about the three outputs, run noise and scoring noise, the frozen
  scorecard, and the user's statement of trust, given at review point 2. If
  no form of the design review passes, stop here and put the spec's two
  options to the user at review point 2.

### Validation

Gates: G14, G15, G16. Gates G11 and G12 are checked again on the version `1`
scores, with the hand confirmation of spec S2 and the no-exclusion check of
spec S3 covering all five calibration outputs.

### Rollback/Containment

Draft scores stay in the store under their draft versions and are ignored by
anything that asks for version `1`.

## Milestone 8 - Stage 3 and its checkpoint

### Scope

The current set is compared with the cleaned set, every stored run is scored,
and the Stage 3 checkpoint report is written.

### Changes

- Requests: `node evaluations/requests/make-skill-study-requests.js --stage 3`
  (with `--against bare` if Milestone 4 recorded that there is no cleaned
  set), then define and run `skill-study-s3-a`, `-b`, `-c` as in Milestone 2,
  with `--timeout 180`, replacing runs that do not count the same way. This
  can start as soon as Milestone 4 is done; the outputs stay unopened until
  they are scored.
- Scoring: `node scripts/evaluate.js score --definitions <the Stage 2 and Stage 3 definitions> --scorecard-version 1`.
  Runs already scored at version `1` in Milestone 7 are skipped.
- File: `docs/skill-study/checkpoints/stage-3.md`
  Edit: the report gate G17 describes, built from `scores --output`, with
  `--exclude` naming the extra run of every replacement in Stages 2 and 3, with the
  verdict worked out under the spec's "Decision rule", the spec's "Limits of
  the evidence" with, for each output, whether a search of its source and
  test files finds an in-scope skill name, and proposals for the Stage 4 run
  count (spec D16), thresholds (spec D18) and groups (spec D17, from the
  audit's table of what each skill adds). The report ends with one
  recommended next step, chosen from these cases with the evidence for the
  choice (P14):
  1. Skills change quality (bare differs from the full set beyond the
     uncertainty): write the execution plan for Stages 4 and 5 (the study
     runner, spec C3 to C7, and the group comparison) with the proposed run
     count, thresholds and groups.
  2. No detectable difference between bare and either skill set: do not run
     the group comparison. Propose confirming with more runs of bare and the
     full set, and bringing the second task (spec Stage 6) forward, before any
     skill is dropped. This departs from the spec's stage order, so the report
     says the spec needs amending and the user decides.
  3. Differences smaller than the run noise or scoring noise lets the
     scorecard see (unclear): propose more runs of the existing
     configurations, or a scorecard change (a new version, spec D12), before
     anything else.
  In every case the next plan is written and signed off before further runs.
- Review point 3: present the report to the user. If the cleaned set won, ask
  whether to replace the repository's copies with it (spec D6). The work under
  this plan stops here; the next steps are planned with the user, and no
  Stage 4 run starts under this plan.

### Validation

Gates: G17.

### Rollback/Containment

Nothing in the repository's own skills changes without the user's answer at
review point 3.

## Rejected alternatives

- R1: Adding scoring to `evaluation-service.js` - rejected because that service orchestrates two-arm evaluations and would take on a second responsibility; superseded by P5.
- R2: Storing scores in one file per scorecard version - rejected because a second scoring would overwrite or need merging; superseded by P4.
- R3: Building the study runner (spec C3 to C7) in this plan - rejected because Stages 2 and 3 run on the existing tool (spec D26) and the runner's needs depend on the Stage 3 checkpoint; left to the next plan; superseded by spec D26.
- R4: Running all three Stage 2 evaluations at once from the start - rejected because one evaluation's share of the weekly usage limit is not known; superseded by P10.
- R5: Keeping the scorecard inside the task's fixture folder - rejected because the target's fingerprint covers that whole folder, so every scorecard change would make runs of the same task look like different tasks; superseded by P3.
- R6: Keeping the proposed changes in a file separate from the findings - rejected because spec D5 asks for one file from which the user agrees each change; superseded by P2.
- R7: Taking extension-effort counts from the scoring agent's own report - rejected because an agent's account of its own changes is not reliable; superseded by P6.
- R8: A user checkpoint inside each milestone that needs the user - rejected because the user asked for few, bundled review points; superseded by P12.
- R9: Writing `findings.md` directly from the instruction lists - rejected because the coverage of the comparison could not be checked; superseded by P13.
- R10: Continuing into Stage 4 under this plan - rejected because the shape of the next work depends on what Stage 3 finds; superseded by P14.

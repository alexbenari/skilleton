# Run the skill contribution study through its first comparison

Spec: `docs/specs/skill-contribution-study-spec.md` (signed off 2026-12-25).
Status: signed off by the user on 2026-12-25, after a revision to match the
spec. The first version was signed off on 2026-12-12; Milestones 1, 2, 3, 5 and
6 were carried out under it.
This plan covers the spec's Stages 1 to 3: the skill audit and the folded
setup, the scorecard and its calibration, and the first comparison. Stages 4
and 5 get their own plan after the Stage 3 checkpoint, because whether and how
they run depends on what Stage 3 finds. Decisions of the spec are cited as
"spec D5"; this plan's own decisions are P1, P2 and so on.

The plan is written to be executed by a session on `claude-opus-5-5` at effort
`high`. The few judgment-heavy steps that need `claude-fable-5-2` go to a
subagent on that model (P11). The user is needed at exactly three review
points (see "When the user is needed"). The plan ends at the third, with a
recommended next step; no Stage 4 run starts under it.

## Why this matters

The user gives their coding agent fifteen skills and wants to replace thirteen
of them with rules in the instruction documents. At the end of this plan the
user has three things they can use: the folded setup, ready to install; a way
of scoring an agent's output that they have checked against their own reading;
and a measured answer to whether the folded setup keeps the code quality of the
current one, and whether the skills change quality at all on the test task.

## Progress

- [x] Milestone 1: current skill set snapshotted, Stage 2 evaluations defined (2026-12-12). G1: fifteen
  skills "matches source", exit 0; a flipped byte in `observability/SKILL.md` was reported as differing with
  exit 1 first, then restored. G2: `-a`/`-c` reference bare (3 subjects) and candidate current (18), `-b`
  reversed; all three varied factor `guidance`, mode `alternative-configuration`. G3: both targets and
  scenarios listed; 297/297 tests pass. `--verify-cleaned` was also exercised on a throwaway copy of
  `current/` with `observability` removed: it reported `using-97` still naming it and exited 1; the copy was
  deleted. code-quality-review (fresh-context subagent): 14 findings, all fixed — method names say what they
  return (`differingSkills`, `problems`), the cleaned check split in two, `SnapshotSet` and `DirectoryText`
  folded into `SkillSnapshot`, guidance injected into `StageRequests`, unknown and misplaced options
  rejected, usage moved into `--help`, a failed copy no longer blocks a retry, multi-line front-matter
  values accepted, long lines wrapped, comments trimmed; one noted and left: symbolic-linked skill folders
  are not followed, since every source is a real directory. Not committed.
- [x] Milestone 2: Stage 2 runs finished (bare and current setup, three each)
  - s2-b and s2-c finished by 16:18 UTC (2026-12-12). G4 passes: all six arms of s2-b, s2-c and s2-d
    print `completed present`; s2-a's two arms print `failed missing` and do not count. The current
    set is s2-b's reference arm and the candidate arm of s2-c and s2-d.
  - `skill-study-s2-d`, which replaces s2-a, finished at 12:10 UTC (2026-12-12). It ran from about 10:20
    UTC. G4 prints `completed present` for both arms. The two s2-a arm results print `failed missing` and
    do not count.
  - Weekly all-models usage went from 63% to 75% across s2-d. That is an upper bound, because comparison
    batches and the Milestone 5 agent ran at the same time. It is above 1/10, so under P15 s2-b and s2-c
    run one after the other, starting after the 12:30 UTC reset of the 5-hour window.
- [x] Milestone 3: instruction lists, pair findings and `findings.md` written
  - 2026-12-12: all 18 instruction lists written under `docs/skill-study/audit/instructions/` by Opus
    subagents (P16 names the three document lists). Their writers' notes on passages that did not fit the
    format, and on places where a skill's `principles.md` describes content its `SKILL.md` lacks, were
    passed to the comparison step as leads. G5: three random rows per list (54 rows, 18 lists) searched
    in the snapshot; all found, the five apparent misses being Red Flag rows that join the table's two
    cells with an arrow, each confirmed by grep; strengths follow the brief's rules. One writer
    (`error-and-correctness-traps`) left out `principles.md` sentences that repeat a `SKILL.md` row with
    the same content and strength, and says so in its list; the lists otherwise aim to be complete.
    `pairs/README.md` holds the short names and 150 coverage rows.
  - First Fable comparison batch (`clean-code` against the 17 items after it) ran alone: 15 pair files,
    2 pairs with no related instructions, 14 findings within `writing-clean-code`; coverage rows merged
    into `pairs/README.md` (17 of 150 filled). Checked: the four `clean-code vs debugging` contradictions
    rest on passages that exist as quoted (`writing-clean-code/SKILL.md` decision 1, `principles.md`
    line 206; `systematic-debugging/SKILL.md` "No bundled refactoring", `defense-in-depth.md` core
    principle) and each names the cases in which it holds. The batch flagged three list rows whose
    strength is inconsistent with other lists (`clean-code-66`, `-93`, `-94`); left for consolidation.
  - Weekly Fable usage went from 96% to 99% on that batch. The remaining 17 batches, the consolidation
    and the Milestone 6 drafting cannot fit in 1%, so under P11 the Fable steps stop here, without a
    model switch, until the weekly reset at 2026-12-13 04:00 UTC. Batch 1 suggests the rest takes
    roughly a third of a fresh weekly Fable allowance.
  - The user then chose (2026-12-12) to switch instead of waiting (P21): the remaining 17 batches, the
    consolidation into `findings.md` and the Milestone 6 design-review drafting run on
    `claude-opus-5-5` at effort `xhigh`, in waves of two to four batches to keep the 5-hour window clear
    for the Stage 2 runs.
  - All 17 remaining batches finished on Opus `xhigh` (2026-12-12). The coverage table holds all 150
    pairs.
    - Each batch was checked by quoting at least one of its findings back from the skill sources.
    - Two cross-batch corrections were made by hand:
      - two rows had claimed the debugging skill's CI example prints only SET/UNSET for a secret.
        `${IDENTITY:+SET}${IDENTITY:-UNSET}` prints the value too, which was confirmed in Bash.
      - one row in `testing-vs-cq-review` was relabeled from "related, no issue" to "overlap (whole)".
    - The briefs for the last two batches also asked for document-vs-document pairs, which the spec
      excludes. The three files are kept but marked in `pairs/README.md` as outside the 150.
  - Consolidation into `findings.md` runs as four parts (contradictions; overlaps and three-skill
    repeats; strength, triggers and ambiguity; what each skill adds) under
    `docs/skill-study/audit/findings-parts/`. A final step adds "Proposed changes" and assembles the file.
  - `findings.md` is assembled (2026-12-12).
    - It has 743 entries with unique ids and 84 proposed changes; 22 of the changes are choices between
      existing readings.
    - Every quote and every "before" text was matched against its source by script, with 0 mismatches.
  - G19:
    - The coverage table holds all 150 pairs.
    - Every finding traces to a pair file or a "Findings within" section through its cited row.
    - Of 5 sampled "none" pairs, 2 had related rows. They were added; see Surprises.
  - G6 was run on a random sample of 40 findings by an independent agent, not on every finding:
    - 29 hold;
    - 10 hold only in part;
    - 1 (OS52) does not hold and is marked removed.
    Each of the 11 now carries a "G6 check" note in place. Proposed changes P-010, P-021, P-023 and P-048
    rest on contradictions that held only in part.
  - All 97 contradiction entries were then re-checked (2026-12-12, see Surprises): 5 hold, 85 in part,
    7 do not hold. `findings.md` carries a "Re-check" note on every entry and on the 55 proposals that
    answer one; the Contradictions intro states the counts. Working files:
    the session scratchpad's `recheck/` folder.
- [x] Milestone 5: scoring commands built and tested
  - Built, with 364 tests passing (2026-12-12). G9: tests for each scoring rule pass, and each new or
    changed test was first seen failing under a one-line mutation of the production code.
  - G10 passes. `score` under draft-1 wrote `cost-1.json` for both earlier v4 runs, and the stored
    `durationMs` (3,911,546) and `costUsd` (24.50) equal `arm.json`. `scores --status` shows the scorings
    for draft-1 and draft-2, and the draft-2 report renders.
  - Reviews:
    - The first code-quality review found 28 issues and 6 bugs, and impeccable found 16 wording and layout
      issues in `score`/`scores`. All were applied (P19); half of one was declined: the BOM regex inside
      the cost part's script stays, because changing it would change the part's fingerprint.
    - A second code-quality review, in a fresh context, found 18 more issues. All were applied:
      - stored runs are rebuilt with `fromJSON` on the domain types;
      - the check runner owns running a script and reading its result, and runs the build steps of the copy being scored;
      - the JSON result reader has its own module;
      - an undeclared measure makes a scoring an error;
      - `buildFailureMeasures` must cover every declared measure.
    - The stored fingerprints were unchanged after each round.
  - doc-update: the architecture map has a "Scoring" group and operating assumptions, and
    `evaluations/README.md` documents the scorecard format, script environment, score layout and commands.
  - The measure rule was then narrowed (P18): a scoring may leave out a declared measure, which shows as
    `-`, and an undeclared measure is still an error. All 364 tests pass.
- [x] Milestone 6: scorecard candidate parts written and checked on the two earlier outputs; reading pack prepared
  - draft-2 has four parts: cost, spec-fidelity, test-strength and extension-effort (P18, P20).
  - G11 passes (2026-12-12). spec-fidelity runs 116 probes; each earlier output fails exactly 2.
    - The reference fails the two font-unmeasurable probes, which is defect S1.
    - The candidate fails the two hyphen-anchor-stream probes, which is the known defect.
    - Nothing else fails. Evidence: `test-evidence/skill-contribution-study/g11-score.log`.
  - The test-strength and extension-effort parts are written.
  - G12 passes (2026-12-12, evidence `test-evidence/skill-contribution-study/g12-score.log`):
    - No regression is excluded in either output. Both catch 14 of 15 (`caughtShare` 0.9333).
    - All 3 change requests pass their acceptance probes in both outputs.
    - For left-aligned-grid the candidate modifies 5 existing files and the reference 6. The candidate
      adds the layout as a new class (2 new files).
    - Totals over the three requests are 20 modified files in the candidate and 18 in the reference.
      See Surprises.
    Each part's author ran code-quality-review on its scripts.
  - Three change requests are written in `extension-effort/change-requests/`; the user approved them at
    review point 1 (G13).
  - The design-review part is drafted on Opus `xhigh` (P21) and added as `draft-3`.
    - Files: `design-review/brief.md`, `levels.md`, `compare-brief.md`.
    - Dimensions, from the spec's "Design review": layering, naming, error handling, testability in
      isolation.
    - The reviewer is blinded and reads no plan (P8).
    - The four existing parts' fingerprints are unchanged. Both earlier outputs are scored under draft-3:
      the draft-2 scorings carried over, cost was scored again, and the design review ran (`designScore`
      4 for both; see Surprises).
  - G18 passes (2026-12-12). The three current-setup outputs are copied, unopened and without `bin` and
    `obj`, to `evaluations-data/reading/output-1..3` (163, 134 and 183 files). The folder-to-arm key is
    in `evaluations-data/reading-key.json`, kept out of the reading so it does not reveal run order.
    `docs/skill-study/reading-notes.md` holds the template and its reading guide.
- [x] Review point 1: change requests approved, folded setup decided, three outputs read
  - G13 passes (2026-12-12): the user approved all three change requests as written, and the approval
    is recorded in `extension-effort/change-requests/README.md`. The outputs may now be opened.
  - G7 passes (2026-12-25): the user reviewed each skill (P22) and signed off the spec's "The folded setup".
    13 of the 15 skills are to go; `code-quality-review` and `plan-review` stay with small edits. Nothing is
    applied yet.
  - The user ranked the three outputs on 2026-12-25, before any score existed for them: output-3 (domain in
    sub-folders, more tests, a readme), then output-1 (close), then output-2 (poorer layering). They judge the
    code quality of all three comparable and have no further observations.
- [x] Milestone 4: folded setup snapshotted, Stage 3 evaluations defined (2026-12-25)
  - G8 passes: `--verify-folded` exits 0; the `coding-quality.md` diff adds 35 lines, 29 of them rules, and
    removes none; the other diffs show only the agreed text and edits.
  - G20 passes: s3-a, s3-b and s3-c put the three current documents and fifteen skills against the three
    folded documents and two skills, reversed in s3-b, with the settings of s2-b.
  - The coding-quality request, s2-d and s2-b are still written byte for byte. Each bad snapshot tried was
    named with exit code 1: missing description, changed `coding-quality.md`, removed skill named, reworded
    pointer text, extra or missing skill, missing document. 364/364 tests pass.
  - code-quality-review: 18 findings from an independent reviewer. Applied: the snapshots moved to
    `skill-study-snapshots.js`, the stages to a class of their own, option checks to one place, a second
    front-matter parser removed, `anchor-word-guidance.js` renamed `anchor-word-documents.js`, clearer names,
    and a check that both setups have the same pointer texts. Left: the paragraph rule that
    `evaluation-project-discovery.js` also holds, and that request's long note lines, both from before this change.
    Not committed.
- [x] Milestone 7: scorecard calibrated and frozen, margins set (review point 2)
  - 2026-12-25: cost and spec-fidelity of the three outputs started under draft-3.
  - The design review started on Opus under draft-3 and was stopped before any review finished, when the user chose
    Fable (P26) and asked for test coverage and quality (P27). Its empty evidence folders stay in the store.
  - draft-4 holds both changes; the other four parts are unchanged. A scorecard part can now name its model and
    effort. The new tests were seen failing first; 368/368 tests pass.
  - The design review of all five calibration outputs, twice each, started under draft-4.
  - code-quality-review of the model change (independent reviewer): 4 small findings. Fixed: a test split in two, the
    README says the model is a Claude model, this plan's Milestone 5 text. Declined: sharing a three-line string
    check between two methods whose messages differ.
  - spec-fidelity under draft-3 reported 6, 1 and 2 failed probes for output-1, -2 and -3. Checked by hand (spec S2):
    five of the nine came from a reader that skips Word's non-breaking hyphen, and output-1's two font failures from
    a wrong assumption (see Surprises). Real: output-2's hyphen break and output-1's incomplete conflict list. The
    probes are fixed.
  - spec-fidelity under draft-4: 1, 1 and 0 failed probes for output-1, -2 and -3. The two earlier outputs still
    fail exactly the probes for their known defects, so G11 holds.
  - Design review under draft-4, both scorings: output-1 3.8 and 3.8, output-2 4.2 and 4.2, output-3 4.2 and 4.2,
    earlier reference 4.0 and 4.2, earlier candidate 4.0 and 4.0. A review takes about 5 minutes and $4.
  - G15 for the design review: the largest gap between two scorings of one output is 0.2 and between outputs 0.4.
    It holds, by a small distance.
  - G14 is not met yet. The review agrees that output-3 is best (tied with output-2) but puts output-2 above
    output-1, while the user has them the other way round. Layering is level 4 for all five outputs.
    - Confirmed in the code: output-1 has no test of its workflow, exit codes, report or help, and an unreadable
      font file is not caught in its font adapter.
    - The user then said, having seen the scores: no strong view on 2nd and 3rd place, Fable's order is accepted,
      and error handling was not part of their comparison. What they liked in output-3 is its domain divided into
      subfolders. The ranking no longer contradicts the review, but was settled after the scores were known, so
      only the 1st place is evidence that the review sees what the user sees.
    - No review mentioned the subfolders. draft-5 adds them to level 5 of `naming`; all ten reviews run again.
  - Test strength of the three outputs under draft-4 (2026-12-26): 13, 13 and 14 of 15 faults caught. The list held
    almost no fault in the workflow, exit codes, report or limits, so it could not test what the design review
    says about output-1. draft-5 adds five such faults, written from the spec, for a total of 20.
  - Design review under draft-5, both scorings: output-1 3.8 and 3.8, output-2 4.2 and 4.2, output-3 4.2 and 4.2,
    earlier reference 4.2 and 4.0, earlier candidate 4.0 and 4.0. The added point works: the reviews name the flat
    domain folder of the other four outputs, and one of output-3's two praises its division by concept. No level
    moved.
  - G14: met on what the user wrote about layout of the domain, tests and first place. Not covered: the readme,
    which the user was told is left out. G15 holds as before (0.2 within an output, 0.4 between outputs).
  - The draft-5 test-strength runs covered only the first 15 faults. The five new ones had been added to
    `regressions.json`, but the scoring agent reads the copy in `brief.md`, which was not updated. draft-6 puts all
    20 in both; the two files must change together. The ten draft-5 runs still show that the measure repeats: both
    scorings of every output missed the same faults (output-1 and -2 two, the other three one).
  - draft-6 scoring started (2026-12-26): test strength and extension effort twice each on all five outputs; the
    other parts are carried over.
  - Trust (spec S7), the user on 2026-12-26: "I don't see why I would not trust the scorecard from what I saw so
    far." They had seen the design review, spec-fidelity and the 15-fault test strength, not yet the 20 faults or
    extension effort. The freeze goes ahead without asking again only if those two turn out steady and change
    nothing the user was told; the margins are still theirs to set.
  - Margins, the user's principle on 2026-12-26: they expect no loss from folding, hope for a gain, and accept "no
    real degradation", only what the process's randomness explains. A margin of zero would make "keeps the quality"
    unreachable for equal setups, because the rule adds the uncertainty to the loss. Confirmed by the user the same
    day, before any Stage 3 output was scored (P28): 0.4 points for `designScore` and 1 for `failedProbes`. If the noise stays that of the three current-setup
    outputs, P25 gives uncertainties of 0.37 and 0.92 for three runs against six (9 degrees of freedom), and 0.26
    and 0.65 for six against nine (15).
  - draft-6 results (2026-12-26), both scorings:
    - Test strength: output-1 0.70 and 0.70, every other output 0.90 and 0.90. Both scorings missed the same faults
      each time. output-1 misses all four new faults in the workflow, exit codes, streams and report, which confirms
      what the design review said about its tests.
    - Extension effort, existing files modified: output-1 15 and 16, output-2 15 and 15, output-3 22 and 21,
      earlier reference 19 and 19, earlier candidate 19 and 20. All requests pass. `newFiles` varies by up to 2 on
      the same output, so it is not used.
    - Nothing was excluded (G12). G15 holds for every kept part.
  - The scorecard is frozen as version `1` (P29), and the draft-6 scorings are carried over.
  - The three bare runs are scored at version `1`: design review 4.1, 4.2 and 4.2, failed probes 1, 0 and 1. The
    current setup does not score better than bare. `docs/skill-study/checkpoints/stage-2.md` is written; G16 passes.
- [x] Milestone 8: Stage 3 runs finished, everything scored, checkpoint report delivered (review point 3)
  - `skill-study-s3-a` started on 2026-12-25 with the weekly limit at 41% and the 5-hour limit at 36% (P24).
    It started while the review fixes to the scripts were being made; they changed no request and no snapshot.
  - s3-a finished before 00:46 UTC (2026-12-25): both arms print `completed present` (59 and 81 minutes) and
    pass build, tests and both behavioral checks. Weekly usage went from 41% to 43%. The folded run is flagged for
    contamination by "observability" only, an ordinary word `PLANS.md` uses; its two skills were the only ones installed.
  - s3-b started at about 00:50 UTC with the weekly limit at 43% and the 5-hour limit at 1%.
  - s3-b finished by 03:12 UTC: both arms print `completed present` (71 and 74 minutes) and pass the same
    checks. Weekly usage went from 43% to 46%. The folded run is flagged for "observability" only, as in s3-a.
  - s3-c started at about 03:13 UTC with the weekly limit at 46% and the 5-hour limit at 17%.
  - s3-c finished at 06:28 UTC: both arms print `completed present` (current setup 58 minutes, folded setup 138)
    and pass the same checks. Weekly usage went from 46% to 49%. The folded run is flagged for "observability" only.
  - G21 passes (2026-12-25): three runs of each setup print `completed present`.
  - Scoring of the six Stage 3 runs at version `1` started on 2026-12-26, after G16, and finished the same night.
  - **First verdict (2026-12-26): unclear.** Six current-setup runs against three folded ones, noise pooled over
    12 runs (9 degrees of freedom):
    - `designScore`: 4.08 against 4.13, so no loss; uncertainty 0.20, margin 0.4. Within the margin.
    - `failedProbes`: 0.50 against 0.67, a loss of 0.17; uncertainty 0.90, margin 1. Together 1.06, just over it.
    - s3-b runs the folded setup as its reference arm. Take each run's setup from `armConfiguration.guidanceSet`
      in its `arm.json`, not from its role: a first calculation by role gave the opposite result.
    - The one new kind of failed probe, `hostile-unknown-coverage`, is confirmed in the source of the s3-a
      reference: any unknown `--coverage` value silently becomes the default.
  - Extension (spec D16): `skill-study-s3-d`, `-e` and `-f` are written like -a, -b and -c, and defined. They
    run one after another once the 5-hour limit resets at 02:10 UTC. Weekly limit at 65%.
  - s3-d finished at 04:53 UTC: both arms print `completed present` (current setup 77 minutes, folded setup 84)
    and pass all checks. Weekly limit at 68%, 5-hour at 14%.
  - s3-e finished at 07:25 UTC: both arms print `completed present` (current setup 58 minutes, folded setup 93)
    and pass all checks. Weekly limit at 70%, 5-hour at 2%. s3-f started right after.
  - s3-f finished at 10:25 UTC: both arms print `completed present` (current setup 95 minutes, folded setup 83)
    and pass all checks. G21 passes for the extended stage: six runs of each setup. Weekly limit at 73%.
    Scoring of s3-d, -e and -f at version `1` started right after.
  - **Final verdict (2026-12-26): the folded setup keeps the quality.** Nine current-setup runs against six folded
    ones, 15 degrees of freedom. `designScore` 4.10 against 4.18, uncertainty 0.13, margin 0.4. `failedProbes` 0.78
    against 0.50, uncertainty 0.81, margin 1. The averages match the `scores` report.
  - The evidence is weak, because the current setup does not differ from bare (4.17 and 0.67).
  - Folded runs started 5.3 review rounds on average and current ones 4.2, and took 92 minutes against 70.
  - `docs/skill-study/checkpoints/stage-3.md` is written; G17 passes. The recommended next step is case 2: a second
    task before the user's other projects change.
  - Review point 3 (2026-12-26): the user chose to switch this repository to the folded setup (P30). Done the same
    day and uncommitted: the thirteen folders are gone from `.agents/skills/`; `coding-quality.md`, `PLANS.md`,
    `skills/code-quality-review/` and `skills/plan-review/` equal the tested snapshot byte for byte; `CLAUDE.md`
    and `AGENTS.md` have the two added sections. 369/369 tests pass and `--verify-folded` passes. `--verify` no
    longer works, because its sources are gone.
  - The user skipped the second task (spec Stage 5) for now on 2026-12-26. The user's other projects have not been
    changed.
  - With no more scoring due, `DEFAULT_SCORING_AGENT` is `claude-opus-5-6`. The two Opus parts of the anchor-word
    scorecard now name `claude-opus-5-5`, which makes it version `2`. The study's scores stay under version `1`:
    pass `--scorecard-version 1` to report them.
  - The independent review of the `probes.js` change is done. No score is affected. To fix when the scorecard gets a
    new version, not before, because a fix changes the fingerprint:
    - `font-unmeasurable-symbol` would pass a tool that silently measures another font. A sharper check
      (`--font-family Symbol --anchor vPFy --columns 3 --font-size 63`, which fits in Arial but not in Symbol) was run
      on copies of all 18 outputs: every one refuses the request, for a true reason. Use it as the probe.
    - Tie each accepted exit code to what the message must mention, and rename the two `font-unmeasurable-*` probes,
      which also accept a tool that measures the font.
    - Rename `ComposedDocument` to `HyphenReadingDocument`.
  - The 138-minute run (s3-c, folded) is explained: it reviewed its code in eight rounds instead of the usual four
    to six, three of them on its last milestone, and reviewed its plan again at minute 132.
    One folded edit to `code-quality-review` may contribute: a small fix now skips the review only if it also
    leaves the control flow unchanged, so more review fixes need a review of their own. One run cannot show whether
    that is the cause; compare the review counts of all folded and current runs once s3-d to s3-f are scored.
  - Skill names in the twelve scored outputs of Stages 2 and 3 appear only in the execution plan and
    one test log, never in source or test files. The design review does not see `docs/` or `test-evidence/`.

Evidence logs: `test-evidence/skill-contribution-study/`

## Skill Gates

Planning-time gates:

- plan-review: before each sign-off request and after substantial revisions
- `coding-quality.md`: governs the module boundaries in Milestone 5 (P3 to P6)
- `docs/agent-docs/agent-architecture-map.md`: read before the plan fixed where
  new modules sit

Execution-time gates:

- code-quality-review: at the end of Milestones 1, 4, 5 and 6, which add or
  change production code, scripts or tests, before their validation gates, and
  at the end of Milestone 7 if it changed a probe or another script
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

- Discovery (2026-12-12, G6 sample): 4 of the 7 contradictions sampled (C26, C28, C50, C74) can both
  be followed.
  - In each, one side permits or is silent where the other forbids, so doing the strict thing satisfies
    both.
  - If the sample is typical, roughly half of the 97 contradiction entries may be of this weaker kind.
    The entries rest on the comparison brief's "cannot both be followed", applied loosely.
  - At the user's request, two independent Opus `xhigh` agents (P21) re-checked all 97 entries against
    that definition, reading each passage in its source. Far fewer hold than the sample suggested:
    - 5 hold (C31, C54, C58, C93, C94);
    - 85 hold only in part: one side permits what the other forbids, is silent, or the conflict is
      narrower than its named cases;
    - 7 do not hold (C36, C39, C70, C80, C87, C95, C96). C87 is a real defect in debugging's example
      (it prints the secret) but not a clash between instructions; P-029 still fixes it.
  - The agents differed on C97 (holds against in part); the narrower reading was kept, as for the other
    entries where a partner's standing request meets a rigid rule. C31, of the same kind, was judged to
    hold by one agent and no second agent saw it.
  - What this changes: most proposed changes remove tension or ambiguity rather than a conflict. P-052
    and P-062 answer only entries that do not hold, and P-003's reason rested on C95, so the document
    already favours its Option A. Each entry and each proposal carries a "Re-check" note.
  - Agents' readings that decided many verdicts, which the user may weigh: "prefer the simplest thing"
    read as a relaxation; skip lists read as carve-outs from triggers. Read literally, C73, C77, C83 and
    C88 would hold.

- Discovery (2026-12-12, G19 sample): batches drew the line for "related, no issue" in different places.
  - Method: five of the 15 pairs recorded with no related instructions were picked at random and checked
    independently.
  - Two were wrong. `error-traps vs recv-review` has two related rows and one contradiction in named
    cases: trusted feedback from the partner against a rigid rule, the same pattern as
    `refactor-vs-recv-review` row 5. `testing vs plan-review` has two related rows.
  - One is borderline: `build-tooling vs plan-review`, about a repeated manual step that should become a
    script. It was left as none.
  - Two hold.
  - Pair files were added for the two wrong pairs and their coverage rows updated.
  - "Related, no issue" rows produce no finding, so the effect on `findings.md` is the one contradiction
    row. The other 10 pairs recorded as none were not re-checked. Expect similarly weak links there, not
    missing findings of other kinds.

- Discovery (2026-12-12, draft-3 on the two earlier outputs): the design review gives both outputs 4 on every
  dimension (`designScore` 4 and 4). Its own findings see the difference the earlier comparison found:
  - in the reference, layout switches are spread over five places;
  - in the candidate, the arrangements are polymorphic.
  The levels still do not separate them. This is the first thing for the Milestone 7 calibration of
  `levels.md`. Evidence: `test-evidence/skill-contribution-study/draft3-score.log`.

- Discovery (2026-12-12, design-review drafting) — for the Milestone 7 calibration:
  - The reviewer's copy holds no scorecard files, so `levels.md` cannot reach it on its own. Both briefs
    repeat its levels section word for word, and the three files must change together.
  - G14 asks that every observation in the reading notes appear in the design review. The notes ask about
    faithfulness to the spec and whether the tests catch a broken requirement. Those belong to
    spec-fidelity and test-strength, not to the design review's four dimensions (layering, naming, error
    handling, testability in isolation). Milestone 7 must decide whether G14 checks only the design notes
    or the whole scorecard.
  - `compare-brief.md` has no runner: a part scores one run, so trying it means setting up two blinded
    copies by hand.

- Discovery (2026-12-12, G12): extension-effort barely separates the two earlier outputs.
  - On left-aligned-grid, the request meant to favour the candidate's separate layout classes, the
    candidate modifies 5 existing files and the reference 6.
  - The candidate's separation shows up instead as 2 new files: a new arrangement class and its tests.
    `newFiles` is scored "lower" (P20), so it counts against the candidate.
  - Over all three requests the candidate modifies more existing files (20 vs 18) and changes more
    existing tests (18 vs 13).
  - This is for the Milestone 7 calibration: whether `newFiles` should count against an output, and
    whether the file counts measure the property the spec meant.

- Discovery (2026-12-12): `skill-study-s2-a` failed in both arms within about a second. The background
  shell that started it did not inherit `CLAUDE_CODE_OAUTH_TOKEN`, so the isolated homes fell back to a
  copied `.credentials.json` (`credentialSource: "copied-file"`). The two copies were deleted from the temp
  homes. Both arm results are kept and do not count (D23); they are not timeouts or runs that finished
  without a manifest, so they do not count toward the cap of three. Replaced by `skill-study-s2-d`
  (`--extra d --like a`), started with the token exported from the user environment. The tool falls back
  to copying credentials silently; a run started without the token should probably be refused instead.
  Evidence: `test-evidence/skill-contribution-study/s2-a-run.log`.
- Plan usage before `skill-study-s2-d` (P10), 2026-12-12 ~10:18 UTC: 5-hour 20%, weekly all models 63%,
  weekly Fable 96%; both weekly limits reset 2026-12-13 04:00 UTC. The Milestone 3 instruction-list agents
  and the Milestone 5 implementation agent run at the same time, so the change after it is an upper bound
  on one evaluation's share (P15).
- Discovery: the weekly Fable allowance is at 96% before the first Fable step (P11). See the Milestone 3
  entry in Progress for how the Fable steps are handled.
- The agent CLI changed between and within the stages, because the desktop app updates it: Stage 2 ran on
  2.1.345, s3-a on 2.1.355, s3-b and s3-c on 2.1.358. The two arms of each evaluation share a version. The checkpoint
  report therefore needs the comparison on Stage 3 runs alone.
- The folded setup cost more than the current one in all three Stage 3 evaluations, by the CLI's own cost
  figure: $32.20, $35.70 and $56.79 against $29.19, $30.51 and $27.78 for the current
  setup. In minutes: 81, 71 and 138 against 59, 74 and 58. The 138-minute run was not a sleeping computer: the
  system log has no sleep event. Its cause is unknown, because its transcript stays unopened until it is
  scored. The checkpoint report should state cost and time next to quality.

- Discovery (2026-12-25): two kinds of spec-fidelity probe reported false defects on the outputs the user read.
  - Two outputs store a hyphen as Word's `noBreakHyphen` element, which is the right way to keep a permutation on
    one line. The shared document reader skips that element, so each permutation lost a character. `probes.js` now
    reads it. The reader itself is part of the scenario's checks and was left alone.
  - The probes for Wingdings and Symbol assumed that no tool can measure them. output-1 can: the largest size it
    accepts fits in Word, while the earlier reference output accepts sizes at which every row wraps. The probes now
    use sizes that do not fit, so a tool passes by measuring correctly or by rejecting the font.

## Decision Log

| ID | Decision | Rationale | Date |
|---|---|---|---|
| P1 | Snapshots live in `skill-manager/evaluations/subjects/skill-study/`. `current/<skill>/` holds the current setup's skills. `folded/` holds the folded setup: its three documents as files and its two skills as folders beside them. | The catalog already holds guidance snapshots under `subjects/`; evaluations reference them by path. Keeping the folded setup in one folder makes it one thing to check and to install. | 2026-12-25 |
| P2 | Audit files live in `docs/skill-study/audit/`: one instruction list per skill and per instruction document, each skill's ending with its "Findings within this skill"; one findings file per compared pair under `pairs/` with a `pairs/README.md` of short names and coverage (P13); and `findings.md`, which consolidates them and holds the proposed changes in a section of its own. | The pair files make the comparison's coverage checkable. | 2026-12-12 |
| P3 | The scorecard for a task lives in the catalog beside the task's fixture, in `skill-manager/evaluations/scorecards/anchor-word-spec/`, described by `scorecard.json`. | A scorecard is written against one task's spec. Outside the fixture folder it does not change the target's fingerprint, which covers the whole fixture folder. | 2026-12-12 |
| P4 | A score is stored beside the run it scores: `<store>/arm-results/<arm result id>/run-<n>/scores/<scorecard version>/<part id>-<k>.json`, where `k` counts scorings of that part, with its evidence (the scoring agent's transcript and any files the part saves) in the folder `<part id>-<k>/` beside it. Nothing is overwritten. | Spec D9 (rescoring), spec C1 (evidence beside the run) and check S6 (scoring twice) need every scoring kept. | 2026-12-12 |
| P5 | Scoring is a new service, `electron/evaluation-scoring-service.js`, built in `electron/evaluation-wiring.js`. `electron/evaluation-service.js` is not extended. | The existing service orchestrates two-arm evaluations (spec D25); scoring is a separate responsibility. | 2026-12-12 |
| P6 | A scorecard part is carried out by one of two executors chosen by the part's `kind`: `script` runs a Node script and reads the JSON it prints; `agent` starts a scoring agent with the part's brief and reads the JSON block at the end of its last message, as the existing model reviewer does (`electron/evaluation-review.js`). An agent part may declare a follow-up script, which the executor runs on what the agent leaves and whose measures replace the agent's own report. | Probes are deterministic scripts; introducing regressions, making changes and reviewing design need an agent. Selecting by kind follows the existing agent-adapter registry. A `review`-role agent runs in plan mode and cannot write a file. Counts an agent reports about its own changes are not reliable; a script reading `git diff` is. | 2026-12-12 |
| P7 | Scoring always works on a copy of the stored output under the operating system's temp directory, never in the store and never inside this repository. Every copy given to a scoring agent has `CLAUDE.md`, `PLANS.md`, `coding-quality.md` and `.claude/` removed. | The store must stay as the run left it; an agent started inside this repository would inherit its `CLAUDE.md`. A scoring agent must work under the same instructions whatever configuration produced the output, and the copied skills and planning flow would differ or stop it. | 2026-12-12 |
| P8 | The copy given to a design reviewer has the plan, the agent's notes and evidence, the guidance files and the installed skills removed: `docs/`, `test-evidence/`, `CLAUDE.md`, `PLANS.md`, `coding-quality.md`, `.claude/`. | They name the skills that were available (spec, "Design review"), and the notes and evidence are not code under review. | 2026-12-12 |
| P9 | Scorecard versions under development are named `draft-1`, `draft-2` and so on. Every score record stores a fingerprint of its part: the part's folder, its entry in `scorecard.json`, and the fixture's `checks/` helpers that script parts reuse. `score` refuses to record under a version whose stored fingerprint for that part differs from the part's current fingerprint, so a part cannot change without the scorecard moving to the next draft version. Freezing writes version `1`; a final-draft scoring whose part fingerprint is identical to the version `1` part is carried over to version `1` instead of being repeated. | Lets Milestones 6 and 7 iterate without confusing draft scores with frozen ones (spec D12), keeps two scorings under one version comparable for check S6, and avoids repeating identical scorings at the freeze. | 2026-12-12 |
| P10 | The first Stage 2 evaluation runs alone. Plan usage is read before and after it, and that decides how many evaluations run at once afterwards. The session reads usage with its own usage tool (the Claude desktop app gives sessions `mcp__ccd_session_mgmt__get_usage`) and asks the user for the usage card only when it has none. | One evaluation is two runs of about an hour each, and its share of the weekly limit was not known. The reading led to spec D30. | 2026-12-12 |
| P11 | The executing session runs on `claude-opus-5-5` at effort `high`. Three judgment-heavy steps run on `claude-fable-5-2`, through a subagent (Agent tool, model `fable`) when the session is on another model: (i) the audit's pairwise comparison and the consolidation into `findings.md` (Milestone 3); (ii) drafting `design-review/brief.md`, `levels.md` and `compare-brief.md` (Milestone 6); (iii) in Milestone 7, diagnosing why the design review missed or contradicted something in the user's notes and proposing the change to the brief or levels. The session verifies each such result against the cited passages or files before using it. Everything else, including the per-skill instruction lists, the tooling, the probes and the runs, is done on Opus. The weekly Fable usage limit is separate and small: before the first Fable step, read plan usage; run the first pairwise batch alone and read usage again; if the remaining Fable allowance cannot cover the rest, stop and tell the user rather than switching model. | Spec "Skill audit" puts the comparison on Fable; these are the steps where judgment decides the result. Silently switching model would change what the audit and scorecard rest on. | 2026-12-12 |
| P12 | The user is needed at exactly three review points: after Milestones 1, 2, 3, 5 and 6 (change requests, contents of the folded setup, reading of three outputs); in Milestone 7 (calibration, trust and margins); in Milestone 8 (Stage 3 checkpoint). Nothing is asked of the user between them, except as P24 says. | The user asked for few, bundled review points. | 2026-12-12 |
| P13 | The audit compares every pair of items: the fifteen skills with each other and each skill with each of the three instruction documents, 150 pairs, the documents not with each other. Each pair with related instructions gets `docs/skill-study/audit/pairs/<x>-vs-<y>-findings.md`, using short names defined in `pairs/README.md`, which also has a coverage row for all 150 pairs. `findings.md` consolidates from the pair files and the per-skill sections and cites them. | Pairwise files make partial overlap and contradiction traceable and the coverage checkable. | 2026-12-12 |
| P14 | The plan ends at review point 3 with a recommended next step chosen from the four cases in Milestone 8. The next plan is written and signed off before any further run. | What Stage 3 finds decides the shape of the next work, and runs are expensive. | 2026-12-25 |
| P15 | The usage reading after the first Stage 2 evaluation is taken as an upper bound on its share, since the Milestone 3 and 5 subagents run alongside it; `-b` and `-c` run together only if that upper bound is below a tenth of the weekly limit. | The user asked for Milestones 2, 3, 5 and 6 to run side by side; waiting for a clean reading would idle the rest for two hours. | 2026-12-12 |
| P16 | The instruction lists of the three documents are named `claude-md.md`, `plans-md.md` and `coding-quality-md.md`. | A file named `CLAUDE.md` under `docs/` would be loaded by Claude Code as instructions whenever a file in that folder is read. | 2026-12-12 |
| P17 | The instruction file and two referenced documents shared by every anchor-word request moved into `evaluations/requests/anchor-word-documents.js`, used by both request scripts; the coding-quality request regenerates byte for byte. | One place builds the pointer text, so the study's requests cannot drift from the earlier comparison's. | 2026-12-12 |
| P18 | Test strength and extension effort are written from the anchor-word spec alone, with no output opened. The three change requests are `left-aligned-grid` (a fourth layout, for S4), `row-gap` (a new setting with a range and a conflict) and `wide-grids` (closest-to-square becomes columns ≥ rows). Each agent brief ends with a JSON block carrying `status`, `summary` and per-item detail; a missing `caughtShare` is left out of `measures`, not `null`. Extension counts: `existingFilesModified` counts production files only; deletions count as modifications, renames as a deletion plus an addition; `.md` and produced `.docx` files are listed but not counted. A brief repeats its regression list or request texts, since the scoring agent's copy holds no scorecard files. | The scoring executor accepts only numeric measures and a pass/fail/error status. Counting tests once and keeping documentation out keeps the measure on code. `wide-grids` needs a one-place edit in a well-separated design rather than "about one new class"; it is kept because it is the spec's one rule that several parts rely on. | 2026-12-12 |
| P19 | Milestone 5 review decisions, all within P4–P9: the arm-result layout stays owned by `EvaluationStore`, and the scoring code asks it for run folders; stored runs are read through the existing domain types (run manifest, run record) rather than raw JSON; `StoredRun` and `ScoreRecord` get modules of their own; one JSON-block parser and one script environment (which now carries `EVALUATION_CHECKS_DIR`) are shared with the check runner; part fingerprints are computed when the scorecard loads. Configurations in the report are keyed by agent, model and effort as well as guidance content. `score` refuses any version other than the scorecard's current one; `scores` refuses a version with no stored scorings for the selected runs. | Each removes a second owner of a rule the evaluation tool already has; none changes what is stored or how a scoring is fingerprinted. | 2026-12-12 |
| P20 | `draft-2` holds `cost`, `spec-fidelity`, `test-strength` and `extension-effort`; the design review joins as `draft-3` once its brief and levels are drafted on Fable (P11). `newFiles` is given direction "lower" only because the report needs one for the worst run; it is read beside `existingFilesModified`, not alone. | The Fable allowance ran out before the design-review drafting (Surprises). | 2026-12-12 |
| P21 | By the user's decision on 2026-12-12, the P11 steps still to run go to `claude-opus-5-5` at effort `xhigh` instead of waiting for the Fable reset. The first comparison batch (`clean-code`) stays as run on Fable. `findings.md` states which batches ran on which model. | The user preferred progress to waiting 17 hours; `xhigh` is the strongest Opus setting for the judgment these steps rest on. The model of each batch stays traceable. | 2026-12-12 |
| P22 | The user reviewed the fifteen skills one at a time. What a skill adds goes into `coding-quality-with-folded-skills.md`, which started as a copy of `coding-quality.md`, or into the text and edits listed in `docs/skill-study/skills-to-remove.md`, which also lists the skills that go. | The end goal is one guidelines document. | 2026-12-25 |
| P23 | Stage 3 compares the current setup with the folded setup (spec D7). Each arm carries its own three documents. | The user wants to know whether the thirteen skills can be replaced, not whether fifteen edited skills beat fifteen unedited ones. | 2026-12-25 |
| P24 | Plan usage is read before each Stage 3 evaluation. If the weekly limit would not cover it, or runs out during a run, the session stops and tells the user. Nothing restarts after the reset until the user says so. | The user allows using the limits fully but asked to be consulted before work restarts after a weekly reset. | 2026-12-25 |
| P25 | The uncertainty of a difference between two configurations is `t × s × √(1/n₁ + 1/n₂)`. `s` is the standard deviation between runs of the same configuration, pooled over every configuration scored so far; `n₁` and `n₂` are the two run counts; `t` is the two-sided 95% value for the pooled degrees of freedom. The user confirms it at review point 2, together with the margins (spec D18). | It is the standard way to judge a difference between averages of few runs, and it narrows as runs are added. Fixing it before Stage 3 is scored keeps the verdict from being fitted to the scores. | 2026-12-25 |
| P26 | The design-review part names its own model, `claude-fable-5-2` at effort `high`. The other agent parts name none and keep `claude-opus-5-5` at `high`, so their entries and stored scorings are unchanged. | The user chose Fable for the review (spec D27). A reviewer other than the model that wrote the outputs is also less likely to favour its own style. | 2026-12-25 |
| P27 | The design review has a fifth dimension, `tests`: coverage and quality of the tests, judged by reading. `testability` now judges only the design. `designScore` is the mean of five levels, and the part may take 90 minutes. Test strength stays a separate measure, because it runs the tests against introduced faults. | The user asked for it; it was also part of their reason for ranking output-3 first. | 2026-12-25 |
| P28 | The deciding measures are `designScore`, with a margin of 0.4, and `failedProbes`, with a margin of 1. The uncertainty is calculated as P25 says. Test strength, extension effort and cost are reported beside the verdict. A folded setup that scores better by more than the uncertainty is reported as a gain. | The user accepts no real degradation; the margins sit just above what chance is expected to produce with three runs against six. The user was told that a smaller real loss could go unnoticed. | 2026-12-26 |
| P29 | `scorecard.json` does not set the `decides` flag; P28 and the Stage 2 report name the deciding measures. `newFiles` stays in the part but is not used. | Nothing reads the flag, and setting it would change the fingerprints of the two deciding parts, so the calibrated scorings the margins rest on could not be carried over. | 2026-12-26 |
| P30 | This repository uses the folded setup from 2026-12-26. `coding-quality-with-folded-skills.md` became `coding-quality.md`, so there is one guidelines document. The skill packs under `skills/97` and `skills/superpowers` stay. | The user's decision at review point 3. The packs are the library this repository manages, not the skills it uses. | 2026-12-26 |
| P31 | `master` is merged into this branch: its newer naming rules replace the older ones, and the folded domain-term rule is shortened to fit them. `code-quality-review` keeps the milestone rule that the folded version had dropped, and `--verify-folded` no longer compares the live `coding-quality.md` with the study's copy. | The study tested the guidelines as they were before these newer rules. `PLANS.md` now refers to the milestone rule in the skill, and the live guidelines keep changing after the study. | 2026-12-26 |
| P32 | The error rule in `coding-quality.md` now separates failures the caller can act on from bugs and failures it can do nothing about. The study's `folded/` snapshot keeps the old wording. | The rule was folded from an older text of `error-and-correctness-traps`. The newer text in `skills/97` lets the caller handle an operational failure, such as a timeout, when it can recover from it. | 2026-12-26 |

## Validation gates

| ID | Milestone | Proves | Needs milestones | How to check | Expected |
|---|---|---|---|---|---|
| G1 | 1 | The snapshot is the skills the repository uses | 1 | `node evaluations/requests/make-skill-study-requests.js --verify` from `skill-manager/` | Prints fifteen skills, each "matches source"; exit code 0 |
| G2 | 1 | Stage 2 evaluations are bare against the current setup and nothing else | 1 | `node scripts/evaluate.js show skill-study-s2-a` (and `-b`, `-c`) | Varied factor `guidance`, mode `alternative-configuration`; one arm lists three guidance subjects, the other the same three plus fifteen skills; in `-b` the arms are in the opposite order |
| G3 | 1 | The catalog still loads with skill folders under `subjects/` | 1 | `node scripts/evaluate.js list`; `node --test tests/unit/*.test.js tests/integration/*.test.js` | Both targets and scenarios listed; all tests pass |
| G4 | 2 | Six runs that count exist | 2 | From `skill-manager/`: `node -e "const fs=require('fs');const d='evaluations-data/arm-results';for(const id of fs.readdirSync(d).filter(n=>n.startsWith('skill-study-s2-'))){const r=JSON.parse(fs.readFileSync(d+'/'+id+'/arm.json','utf8')).runs[0];console.log(id,r.run.status,r.manifest.status)}"`. It prints only status fields (see "Unopened outputs"). | Three arm results of each configuration print `completed present` |
| G5 | 3 | Every instruction list is faithful to its skill | 3 | For each skill, pick three listed instructions at random and find the cited passage in the snapshot | All 45 passages exist and say what the list says, with the strength recorded as written |
| G6 | 3 | Every finding is real | 3 | For each finding in `findings.md`, follow its citation to the pair file or per-skill section and read the cited passages | The passages show the stated overlap, contradiction, strength mismatch, overlapping trigger or ambiguity; a finding that does not hold is removed |
| G19 | 3 | The comparison covered every pair (P13) | 3 | Read `docs/skill-study/audit/pairs/README.md`; for each finding in `findings.md`, find its source; pick five pairs recorded with no related instructions at random and compare their two instruction lists | The coverage table has all 150 pairs with counts of each kind of finding; every finding traces to a pair file or a "Findings within this skill" section; none of the five sampled pairs has a related instruction pair |
| G7 | 3 | The user decided what the folded setup contains | 3 | Read the spec's "The folded setup" and its status line | The spec is signed off, and the section names a decision for every audit proposal that touches a skill that stays |
| G8 | 4 | The folded setup is the current one plus exactly the agreed changes | 4 | From `skill-manager/`: `node evaluations/requests/make-skill-study-requests.js --verify-folded`; then `git diff --no-index` of each folded document against its snapshot in `subjects/anchor-word/`, and of each folded skill against its folder in `current/` | The command exits 0. The `coding-quality.md` diff has only added lines, 29 of them rules. The other diffs show exactly the text and edits in `docs/skill-study/skills-to-remove.md` and nothing else |
| G20 | 4 | Stage 3 evaluations are the current setup against the folded setup and nothing else | 4 | `node scripts/evaluate.js show skill-study-s3-a` (and `-b`, `-c`) | One arm lists the three current documents and fifteen skills, the other the three folded documents and two skills; model, effort, task and scenario are the same as in `skill-study-s2-b`; in `-b` the arms are in the opposite order |
| G9 | 5 | A stored run can be scored, scored again, and reported | 5 | `node --test tests/unit/*.test.js tests/integration/*.test.js` | All pass; the new tests cover a first scoring, a second scoring kept beside the first, a refused overwrite, a refused scoring of a part whose files changed under the same version, a final-draft scoring carried over to version `1` only when its part fingerprint matches, a failed part, a run that does not count being skipped, a follow-up script whose counts replace the agent's report, and the report's average, worst run and spread with an excluded run listed but left out of them |
| G10 | 5 | The commands work on real stored runs | 5 | `node scripts/evaluate.js score --arm-results coding-quality-v1-vs-v2-v4-reference-1792248758432,coding-quality-v1-vs-v2-v4-candidate-1792252300667 --scorecard-version draft-1 --part cost`, then `node scripts/evaluate.js scores --arm-results <same two ids>` | A score file appears under each run's `scores/draft-1/`; the table shows both runs' duration and cost as stored in their run records |
| G11 | 6 | Spec fidelity finds real defects and only real ones (spec S1, S2) | 5, 6 | `node scripts/evaluate.js score --arm-results <the two ids of G10> --scorecard-version <current draft> --part spec-fidelity`, then `scores` on the same | The hyphen line-break defect is reported for the candidate output and the unmeasurable-font defect for the reference output; every other reported defect is confirmed by hand |
| G12 | 6 | The regression list and change requests can be applied (spec S3, S4) | 5, 6 | As G11, with `--part test-strength,extension-effort` | No regression is excluded; adding a layout modifies fewer existing files in the candidate output, whose layouts are separate classes |
| G18 | 6 | The reading pack is ready for review point 1 | 2, 6 | List `skill-manager/evaluations-data/reading/` and read `docs/skill-study/reading-notes.md` | Folders `output-1` to `output-3` hold the first three current-setup Stage 2 outputs that count, without `bin` and `obj`; the notes template and its reading guide exist |
| G13 | 6 | The user approved the change requests | 6 | Read `evaluations/scorecards/anchor-word-spec/extension-effort/change-requests/README.md` | The user's approval and its date are recorded |
| G14 | 7 | The scorecard sees what the user sees (spec S5) | 2, 5, 6, 7 | Compare the design review of the three current-setup outputs with `docs/skill-study/reading-notes.md` | Each observation the user wrote appears in the review of that output; the review's ranking does not contradict the user's |
| G15 | 7 | Scoring is repeatable (spec S6) | 2, 5, 6, 7 | Score each calibration output twice on every agent part; run `scores` | For each kept part, the two scorings of one output are closer than different outputs are |
| G16 | 7 | The scorecard is frozen with the user's trust, and the margins are set (spec S7, D18) | 7 | Read `evaluations/scorecards/anchor-word-spec/scorecard.json` and `docs/skill-study/checkpoints/stage-2.md`; list `scores/` under the `skill-study-s3-*` arm results | Version is `1`; deciding parts are named; the user's statement, a margin for each deciding measure and the uncertainty calculation are recorded; no Stage 3 run has a score yet |
| G21 | 8 | Six Stage 3 runs that count exist | 4, 8 | The command of gate G4 with `skill-study-s3-` in place of `skill-study-s2-` | Three arm results of each setup print `completed present`; six of each if the verdict was unclear and the stage was extended |
| G17 | 8 | Stage 3 is answered | 2, 3, 4, 5, 7, 8 | Read `docs/skill-study/checkpoints/stage-3.md` | It gives everything the Milestone 8 entry for that file lists, and ends with one recommended next step with the evidence for the choice |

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
before it is scored (spec D11). The Stage 2 current-setup outputs stay unopened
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
user while the milestones between them run, unless the weekly usage limit runs
out (P24).

- **Review point 1**, once Milestones 1, 2, 3, 5 and 6 are done (Milestones 2,
  3, 5 and 6 proceed side by side after Milestone 1). In this order:
  1. The user approves the three change requests; the approval is recorded
     (gate G13) before the user opens any output.
  2. The user decides what the folded setup contains, by signing off the
     spec's "The folded setup" (gate G7).
  3. The user reads the three current-setup outputs in the reading pack and
     fills in `docs/skill-study/reading-notes.md` (spec D13), before seeing
     any score for them.
  Milestone 4 starts after step 2, Milestone 7 after step 3.
- **Review point 2**, in Milestone 7: the calibration result, the user's
  statement of trust in the frozen scorecard, and the margins (gate G16).
- **Review point 3**, at the end of Milestone 8: the Stage 3 checkpoint and
  its recommended next step. The work under this plan stops there.

The Stage 3 runs of Milestone 8 start as soon as Milestone 4 is done; they do
not wait for the freeze, and their outputs stay unopened until scored at
version `1`.

## Milestone 1 - Snapshot the current setup and define Stage 2

### Scope

The fifteen in-scope skills are copied into the catalog, and three evaluations
of bare against the current setup are defined.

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
  those three subjects; the current-setup arm adds the fifteen skills from
  `subjects/skill-study/current/`. In `-b` the current-setup arm is the
  reference arm. `--verify` compares each snapshot folder with its source
  byte for byte and prints the result per skill. `--extra <letter> --like
  <letter>` writes one more request, such as `skill-study-s2-d.json`, with its
  arms in the order of the named evaluation, for replacing a run that does not
  count. Milestone 4 adds the Stage 3 requests.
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

Six runs: three of the bare configuration and three of the current setup.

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
compared and documented (P13); findings and proposed changes are consolidated.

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
  citing the findings it answers and giving the text before and after.

### Validation

Gates: G5, G6, G19 when the milestone is done; G7 at review point 1.

### Rollback/Containment

The audit only adds files under `docs/skill-study/`. Nothing else changes
until Milestone 4.

## Milestone 4 - Folded setup and Stage 3 evaluations

### Scope

The folded setup is snapshotted, and the three Stage 3 evaluations are defined.
Starts after step 2 of review point 1. The repository's own `CLAUDE.md`,
`AGENTS.md`, `PLANS.md`, `coding-quality.md` and skills are not touched (spec
D6).

### Changes

- Folder: `skill-manager/evaluations/subjects/skill-study/folded/`
  Edit: new (P1), holding:
  - `coding-quality.md`: a copy of `coding-quality-with-folded-skills.md`.
  - `instruction-file-claude.md`: the snapshot of that name in
    `subjects/anchor-word/`, plus the text under "Text to add to `CLAUDE.md`"
    in `docs/skill-study/skills-to-remove.md`.
  - `plans.md`: the snapshot of that name in `subjects/anchor-word/`, with the
    two `testing-discipline` lines changed as "Mentions to fix" in the same
    file says.
  - `code-quality-review/` and `plan-review/`: copies from `current/`, with the
    edits under "Changes to skills we keep" in the same file.
- File: `skill-manager/evaluations/requests/anchor-word-documents.js`
  Edit: renamed from `anchor-word-guidance.js`. `AnchorWordDocuments` is built from the paths of the three documents
  instead of a fixed folder, so that each arm can bring its own. The pointer
  text comes from the same arm's instruction file.
- File: `skill-manager/evaluations/requests/make-coding-quality-request.js`
  Edit: pass the paths it uses today.
- File: `skill-manager/evaluations/requests/make-skill-study-requests.js`
  Edit:
  - Each arm supplies its documents as well as its skills. The request's notes
    say what differs between the arms.
  - `FoldedSetupSnapshot` replaces `CleanedSetSnapshot`, and `--verify-folded`
    replaces `--verify-cleaned`. It checks that the folder has the three
    documents and exactly the two skills, that each `SKILL.md` has a name and a
    description, that `coding-quality.md` has the same bytes as
    `coding-quality-with-folded-skills.md`, and that no file names a removed
    skill. For `observability`, which is also an ordinary word, only the name
    in backticks counts.
  - The snapshots and their checks live in `skill-study-snapshots.js` beside it.
    `--verify-folded` also checks that both setups have the same pointer texts.
  - `--stage 3` writes the current setup against the folded setup and requires
    the folded snapshot. `--against bare` is removed.
- File: `skill-manager/evaluations/README.md`
  Edit: describe `folded/`, `--verify-folded` and the changed `--stage 3` in
  place of the cleaned set.
- File: `docs/skill-study/audit/findings.md`
  Edit: one line at the top of "Proposed changes" saying that the decisions are
  in the spec's "The folded setup".
- Requests: `node evaluations/requests/make-skill-study-requests.js --stage 3`,
  then `node scripts/evaluate.js define --input evaluations/requests/skill-study-s3-a.json`,
  and the same for `-b` and `-c`.

### Validation

Gates: G8, G20. Run code-quality-review on the scripts before the gates.

New or changed tests: none; the checks below exercise the scripts directly.

- Existing requests do not change: keep copies of `coding-quality-v1-vs-v2.json`
  and `skill-study-s2-d.json`, write both again (the second with
  `--extra d --like a`), and compare them byte for byte.
- `--verify-folded` catches a bad snapshot: one at a time, delete a skill's
  description line, change a byte of the folded `coding-quality.md`, and add
  the word `testing-discipline` to the folded `plans.md`. Confirm that each is
  named and exits non-zero, then undo it.

### Rollback/Containment

Delete `folded/` and the `skill-study-s3-*` requests. A definition that has
not been run has no effect.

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
  the model and effort its part names, by default `claude-opus-5-5` at `high`
  (spec D27), in an isolated home, with the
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
    Edit: copy the first three current-setup Stage 2 outputs that count (from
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
- Margins, in the same report (spec D18): for each deciding measure, show the
  user the scores of the three current-setup outputs, the uncertainty that P25
  gives for three folded runs against six current ones if the noise stays the
  same, and what that means: a margin below it cannot give "keeps the quality"
  unless the folded setup scores better. Record the margin the user chooses.
  No Stage 3 output is scored before this is recorded.

### Validation

Gates: G14, G15, G16. Gates G11 and G12 are checked again on the version `1`
scores, with the hand confirmation of spec S2 and the no-exclusion check of
spec S3 covering all five calibration outputs.

### Rollback/Containment

Draft scores stay in the store under their draft versions and are ignored by
anything that asks for version `1`.

## Milestone 8 - Stage 3 and its checkpoint

### Scope

The current setup is compared with the folded setup, every stored run is
scored, and the Stage 3 checkpoint report is written.

### Changes

- Runs: run `skill-study-s3-a`, `-b` and `-c` one after another (spec D30), with
  `--timeout 180`, reading plan usage before each (P24). Replace a run that does
  not count as in Milestone 2. The runs can start as soon as Milestone 4 is
  done; the outputs stay unopened until they are scored.
- Scoring, once gate G16 holds: `node scripts/evaluate.js score --definitions <the Stage 2 and Stage 3 definitions> --scorecard-version 1`.
  Runs already scored at version `1` in Milestone 7 are skipped.
- Verdict: work it out under the spec's "Decision rule" with the recorded
  margins and P25, from the per-run values of `scores`, with `--exclude` naming
  the extra run of every replacement in Stages 2 and 3.
- If the verdict is unclear, extend the stage once: write three more requests
  with `--stage 3 --extra <next free letter> --like a`, then `--like b` and
  `--like c`, define, run and score them the same way, and work out the verdict
  again.
- File: `docs/skill-study/checkpoints/stage-3.md`
  Edit: the report, built from `scores --output`:
  - the verdict, with each deciding measure's difference, uncertainty and
    margin, and the first verdict too if the stage was extended;
  - if the agent CLI version changed between Stages 2 and 3, the same
    comparison on the Stage 3 runs alone;
  - both setups against bare, and whether that makes the verdict weak evidence;
  - run noise and each skill's activation, naming every removed skill that was
    not exercised (spec D19);
  - the spec's "Limits of the evidence" with, for each output, whether a search
    of its source and test files finds an in-scope skill name;
  - one recommended next step, from the cases below (P14).
- Cases for the recommended next step:
  1. The folded setup keeps the quality, and the current setup differs from
     bare: adopt the folded setup in this repository, following
     `docs/skill-study/skills-to-remove.md`. Say whether Stage 4 is worth its
     runs.
  2. It keeps the quality, but the current setup does not differ from bare: the
     task shows little either way. Propose the second task (spec Stage 5) before
     the change goes to the user's other projects.
  3. It loses quality: keep the current setup. Say where the loss shows, and
     which rule or skill to put back before comparing again.
  4. It is still unclear after the extension: the current setup stays unless
     the user decides otherwise. Give the choices with their cost.
- Review point 3: present the report to the user. Any change to the
  repository's own files, and any further run, is planned with the user after
  it. The work under this plan stops here.
- After review point 3, once no more scoring is due under this scorecard: move
  `DEFAULT_SCORING_AGENT` in `electron/evaluation-scorecard.js`, its test and
  `evaluations/README.md` to the newest Opus. The user asked for this on
  2026-12-26. In the same change, name `claude-opus-5-5` in this scorecard for
  the agent parts that name no model, so that a later rescoring stays comparable.

### Validation

Gates: G21, G17.

### Rollback/Containment

Nothing in the repository's own documents or skills changes without the user's
answer at review point 3.

## Rejected alternatives

- R1: Adding scoring to `evaluation-service.js` - rejected because that service orchestrates two-arm evaluations and would take on a second responsibility; superseded by P5.
- R2: Storing scores in one file per scorecard version - rejected because a second scoring would overwrite or need merging; superseded by P4.
- R3: Building a study runner for many configurations - rejected because every stage with runs fits the existing two-arm evaluation; superseded by spec D26.
- R4: Running all three Stage 2 evaluations at once from the start - rejected because one evaluation's share of the weekly usage limit is not known; superseded by P10.
- R5: Keeping the scorecard inside the task's fixture folder - rejected because the target's fingerprint covers that whole folder, so every scorecard change would make runs of the same task look like different tasks; superseded by P3.
- R6: Keeping the proposed changes in a file separate from the findings - rejected because each proposed change is read beside the findings it answers; superseded by P2.
- R7: Taking extension-effort counts from the scoring agent's own report - rejected because an agent's account of its own changes is not reliable; superseded by P6.
- R8: A user checkpoint inside each milestone that needs the user - rejected because the user asked for few, bundled review points; superseded by P12.
- R9: Writing `findings.md` directly from the instruction lists - rejected because the coverage of the comparison could not be checked; superseded by P13.
- R10: Continuing into Stage 4 under this plan - rejected because the shape of the next work depends on what Stage 3 finds; superseded by P14.

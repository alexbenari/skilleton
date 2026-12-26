# Stage 3 checkpoint: the folded setup against the current one

Date: 2026-12-26. Stage 3 ran the anchor-word task with the current setup (15
skills) and with the folded setup (13 skills removed, their useful rules moved
into the three instruction documents, `code-quality-review` and `plan-review`
kept). All runs are scored with scorecard version `1`, frozen before any Stage 3
output was opened or scored.

## Verdict

**The folded setup keeps the quality of the current one.** It scored slightly
better on both deciding measures, by less than chance can explain, so this is
not a proven gain.

**The evidence is weak.** The current setup does not score better than no skills
at all on this task, so there was no measurable benefit to lose.

| Deciding measure | Current (9 runs) | Folded (6 runs) | Loss | Uncertainty | Loss plus uncertainty | Margin |
|---|---|---|---|---|---|---|
| Design review (of 5) | 4.10 | 4.18 | -0.08 | 0.13 | 0.05 | 0.4 |
| Failed spec checks (of 116) | 0.78 | 0.50 | -0.28 | 0.81 | 0.53 | 1 |

A negative loss means the folded setup did better. The verdict is "keeps the
quality" when the loss plus the uncertainty stays within the margin on both.

### First verdict, before the extension

After three folded runs the verdict was **unclear**, so both setups got three
more runs, as the spec's decision rule says.

| Deciding measure | Current (6 runs) | Folded (3 runs) | Loss | Uncertainty | Loss plus uncertainty | Margin |
|---|---|---|---|---|---|---|
| Design review | 4.08 | 4.13 | -0.05 | 0.20 | 0.15 | 0.4 |
| Failed spec checks | 0.50 | 0.67 | 0.17 | 0.90 | 1.06 | 1 |

### Stage 3 runs alone

The agent CLI changed from 2.1.345 in Stage 2 to 2.1.355 and 2.1.358 in Stage 3.
On the Stage 3 runs alone, six of each setup, the design review again keeps the
quality: 4.12 against 4.18, uncertainty 0.13. So do the spec checks: 0.83
against 0.50, uncertainty 1.02, which leaves 0.69 against the margin of 1.

## Against no skills

| Measure | No skills (3 runs) | Current (9 runs) | Folded (6 runs) |
|---|---|---|---|
| Design review (of 5) | 4.17 | 4.10 | 4.18 |
| Failed spec checks (of 116) | 0.67 | 0.78 | 0.50 |
| Planted faults caught | 90% | 89% | 91% |
| Existing files modified by three change requests | 17.7 | 17.8 | 19.5 |
| Minutes per run | 44 | 70 | 92 |
| Cost per run | $14 | $29 | $35 |

- **Quality:** no difference between any two setups is larger than chance
  explains.
- **Cost and time:** both setups with skills cost more and take longer than no
  skills, by more than chance explains.
- **Folded against current:** the folded setup took 22 minutes longer on average.
  That is just beyond what chance explains (20 minutes) over all runs, but not on
  the Stage 3 runs alone. The cost difference of $6 is within chance.

"No skills" still has the three instruction documents, which tell the agent to
review its own code when no review skill is available.

## Why the folded setup took longer

- The folded runs started 5.3 review rounds on average, the current ones 4.2.
  The runs without skills started none.
- The longest run, at 138 minutes and $57, did eight code reviews, three of them
  on its last milestone, and one more review of its plan.
- One edit in the folded `code-quality-review` may contribute: a small fix now
  skips the review only if it also leaves the control flow unchanged. This is not
  proven.

## Every run

| Run | Setup | Design review | Failed checks | Faults caught | Minutes | Cost |
|---|---|---|---|---|---|---|
| s2-b candidate | No skills | 4.1 | 1 | 95% | 46 | $16 |
| s2-c reference | No skills | 4.2 | 0 | 90% | 41 | $14 |
| s2-d reference | No skills | 4.2 | 1 | 85% | 44 | $12 |
| s2-b reference | Current | 4.2 | 0 | 90% | 91 | $41 |
| s2-c candidate | Current | 3.8 | 1 | 70% | 48 | $21 |
| s2-d candidate | Current | 4.2 | 1 | 90% | 67 | $28 |
| s3-a reference | Current | 4.2 | 1 | 98% | 59 | $29 |
| s3-b candidate | Current | 4.1 | 0 | 90% | 74 | $31 |
| s3-c reference | Current | 4.0 | 0 | 90% | 58 | $28 |
| s3-d reference | Current | 4.1 | 0 | 90% | 77 | $30 |
| s3-e candidate | Current | 4.0 | 2 | 90% | 58 | $23 |
| s3-f reference | Current | 4.3 | 2 | 95% | 95 | $31 |
| s3-a candidate | Folded | 4.1 | 0 | 95% | 81 | $32 |
| s3-b reference | Folded | 4.1 | 1 | 90% | 71 | $36 |
| s3-c candidate | Folded | 4.2 | 1 | 90% | 138 | $57 |
| s3-d candidate | Folded | 4.2 | 1 | 95% | 84 | $25 |
| s3-e reference | Folded | 4.2 | 0 | 95% | 93 | $31 |
| s3-f candidate | Folded | 4.3 | 0 | 83% | 83 | $29 |

**Run noise** (standard deviation between runs of one setup):

| Measure | No skills | Current | Folded | Pooled |
|---|---|---|---|---|
| Design review | 0.06 | 0.15 | 0.08 | 0.12 |
| Failed spec checks | 0.58 | 0.83 | 0.55 | 0.72 |

**The failed checks are real.** Each kind that first appeared after the
calibration was confirmed by hand: an unknown `--coverage` value silently becomes
the default, and `.DOCX` is accepted where the spec asks for `.docx`.

## Which skills were used

In the nine current-setup runs:

| Skill | Runs that used it | In the folded setup |
|---|---|---|
| `api-and-interface-design` | 9 | Removed |
| `build-deploy-and-tooling` | 9 | Removed |
| `domain-modeling` | 9 | Removed |
| `error-and-correctness-traps` | 9 | Removed |
| `testing-discipline` | 9 | Removed |
| `writing-clean-code` | 8 | Removed |
| `pre-commit-self-review` | 5 | Removed |
| `systematic-debugging` | 2 | Removed |
| `before-you-refactor` | 0 | Removed |
| `observability` | 0 | Removed |
| `receiving-code-review` | 0 | Removed |
| `using-97` | 0 | Removed |
| `using-superpowers` | 0 | Removed |
| `code-quality-review` | 9 | Kept, used in all 6 runs |
| `plan-review` | 9 | Kept, used in all 6 runs |

This task says nothing about removing the five skills that were never used.

## Limits of the evidence

- One task: a from-scratch C# command-line tool. Skills about changing existing
  code, debugging, web or user interface work are barely exercised. Neither are
  the folded rules on those subjects, and the rules for production services do
  not apply to it at all.
- The documents and the skills changed together. The study cannot say which
  folded rule or removed skill caused a difference.
- One model and effort: Opus 5.5 at high effort. A weaker model may depend on
  skills more.
- Few runs. A real loss smaller than the margins can go unnoticed.
- The design review uses little of its range: every run scores between 3.8 and
  4.3. It shows a clear drop in quality, not a small one.
- The scorecard was developed on outputs of the current setup and has seen more
  of what that setup produces.
- Skills are installed in the workspace as files. The 97 pack's session-start
  hook, which announces the pack in daily use, is not installed, so skills may
  activate less often here.
- The runs without skills still carry the instruction to review against
  `coding-quality.md`, so they do not show the effect of having no review rule.
- The design review is not perfectly blind in principle, because an output can
  name the skills it had. None of the 18 outputs names one in its source or
  tests. The plans do, but the reviewer does not see them.

## Recommended next step

**Try a second task that changes existing code (spec Stage 5) before the change
goes to the user's other projects.** This task shows no benefit from any skill,
so it cannot show that removing them is safe for other kinds of work. The second
task should also exercise the skills that were never used here, and include runs
without skills, since those did as well for less than half the cost.

**Decision.** The user chose on 2026-12-26 to switch this repository to the
folded setup. It was done the same day, following
`docs/skill-study/skills-to-remove.md`. They then chose to skip the second task
for now, confident enough in the result. Whether the folded setup does as well on
changes to existing code therefore stays untested.

# Stage 2 checkpoint: the scorecard and its calibration

Date: 2026-12-26. Stage 2 ran the anchor-word task three times without skills
(bare) and three times with the current setup, and developed the scorecard that
Stage 3 is judged with. No Stage 3 output had been opened or scored when this
report was written.

## Conclusion

- The scorecard is ready and frozen as version `1`. It repeats well and agrees
  with the user on which output is best.
- On this task, the current setup does not score better than bare. If that
  holds, a Stage 3 verdict of "keeps the quality" is weak evidence, because the
  skills had no measurable effect to lose.

## What the user and the scorecard said

The user read the three current-setup outputs before any score existed.

| Output | User's rank | Design review | Failed spec checks | Planted faults caught |
|---|---|---|---|---|
| output-3 | 1 | 4.2 | 0 | 90% |
| output-1 | 2 | 3.8 | 1 | 70% |
| output-2 | 3 | 4.2 | 1 | 90% |

- The review and the user agree on output-3 as best, although the review ties it
  with output-2.
- The user had no strong view on second and third place and accepted the
  review's order after seeing the scores. That part is therefore not independent
  evidence.
- output-1's low score comes from its tests: nothing covers its workflow, exit
  codes, error stream or success report. The planted faults confirm it.
- The user liked output-3's domain folder being divided into subfolders. The
  first reviews missed that, so the review levels now ask for it.
- The user also credited output-3 with a readme. The scorecard does not judge
  that.

## Scores at version 1

The design review, planted faults and change requests are scored twice per run;
the table gives the average of the two.

| Setup | Run | Design review (of 5) | Failed spec checks (of 116) | Planted faults caught | Existing files modified |
|---|---|---|---|---|---|
| Current | s2-b reference (output-3) | 4.2 | 0 | 90% | 21.5 |
| Current | s2-c candidate (output-1) | 3.8 | 1 | 70% | 15.5 |
| Current | s2-d candidate (output-2) | 4.2 | 1 | 90% | 15 |
| **Current** | **average** | **4.07** | **0.67** | **83%** | **17.3** |
| Bare | s2-b candidate | 4.1 | 1 | 95% | 19 |
| Bare | s2-c reference | 4.2 | 0 | 90% | 17 |
| Bare | s2-d reference | 4.2 | 1 | 85% | 17 |
| **Bare** | **average** | **4.17** | **0.67** | **90%** | **17.7** |

- **Run noise** (standard deviation between runs of one setup): design review
  0.23 for the current setup and 0.06 for bare, 0.17 pooled; failed spec checks
  0.58 for both.
- **Scoring noise** (largest gap between two scorings of one output): design
  review 0.2, planted faults 0, existing files modified 2.

## The frozen scorecard

| Part | Judged by | Role |
|---|---|---|
| Design review: layering, naming, error handling, testability, tests | Fable 5.2, high effort | Decides |
| Spec fidelity: 116 checks on the built tool, some in Microsoft Word | Script | Decides |
| Test strength: 20 planted faults | Opus 5.5, high effort | Reported beside the verdict |
| Extension effort: three small change requests | Opus 5.5, high effort, counted by script | Reported beside the verdict |
| Cost | Run record | Reported beside the verdict |

- Every defect that spec fidelity reports on the five calibration outputs was
  confirmed by hand. Seven false reports were found on the way and their checks
  were corrected.
- The number of existing files modified favors designs with fewer, larger files:
  output-3 modifies the most. The count of new files varies between scorings of
  the same output and is not used.
- The design review uses little of its range. Every output so far scores between
  3.8 and 4.2, so it shows a clear drop in quality but not a small one.

## Trust and margins

- **Trust.** The user, on 2026-12-26: "I don't see why I would not trust the
  scorecard from what I saw so far." The 20 planted faults and the change
  requests were scored after that; both were steady and changed nothing the user
  had been told.
- **Margins.** The user accepts no real degradation, only what chance explains.
  They confirmed 0.4 points on the design review and 1 failed spec check.
- **Uncertainty.** The difference between two setups is uncertain by
  `t × s × √(1/n₁ + 1/n₂)`, with `s` the run noise pooled over all setups and `t`
  the two-sided 95% value. With the current setup's noise, that is 0.37 points
  and 0.92 checks for three runs against six.
- **What this cannot show.** A real loss smaller than the margins can go
  unnoticed.

# testing vs plan-review

Added after gate G19's sample found this pair recorded as having no related instructions.

| # | testing instruction | plan-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `testing-30`: "Split the suite: a small mandatory profile on commit, the heavy profiles overnight, the multi-day matrices on weekends." (required) | `plan-review-27`: Examples: reusing fixtures, probes, and result formats, not repeating measurements unnecessarily, narrower commands during iteration while keeping the full run at the gate. (unclear) | related, no issue | Both run a narrow set often and the full set at a set point. Neither says whether "the full run at the gate" includes the slow suites. |
| 2 | `testing-42`: "**Run new or changed end-to-end tests several times** before committing, for example with Playwright's `--only-changed --repeat-each=3`, through the project's command that rebuilds first if it has one." (required) | `plan-review-27` (as row 1); `plan-review-29`: "Never compromise correctness, test coverage, or code quality." (required) | related, no issue | A token-saving reviewer could read repeated end-to-end runs as needless repetition. `plan-review-29` keeps them only if repeating a run for reliability counts as correctness. |

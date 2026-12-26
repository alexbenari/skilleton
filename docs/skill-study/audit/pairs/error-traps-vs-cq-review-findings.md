# error-traps vs cq-review

| # | error-traps instruction | cq-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `error-traps-09`: "Invoke when you're about to: … Choose a data structure or algorithm on a path that runs often or on large inputs" (required) | `cq-review-11`: "replaces an algorithm or rewrites a function's control flow" (counts as non-trivial) (required) | related, no issue | The same kind of change at different moments: error-traps while writing it, cq-review after it builds and passes. |
| 2 | `error-traps-01`: "When you write code in one of these domains, stop and run the matching checks before you commit." (required) | `cq-review-68`: "Correctness bugs are out of scope." (required) | related, no issue | cq-review's reviewer does not re-check error-traps' correctness traps; it lists any it notices under "Other" (`cq-review-69`). |

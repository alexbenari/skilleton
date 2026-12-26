# error-traps vs PLANS

| # | error-traps instruction | PLANS instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `error-traps-04`: "Invoke when you're about to: … Add or change error-handling around a call that can fail" (required) | `PLANS-62`: "…plus skills or guidance used before the plan records design decisions such as architecture, module boundaries, public interfaces, state ownership, refactoring strategy, test strategy, build or dependency changes, observability, error handling, security boundaries, frontend behavior, or documentation updates." (required) | related, no issue | PLANS wants a skill gate before a plan records an error-handling decision; error-traps' triggers are all about writing code, so whether it is that skill is left to the planner. |

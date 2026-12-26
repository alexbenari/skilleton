# error-traps vs refactor

| # | error-traps instruction | refactor instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `error-traps-09`: "Invoke when you're about to: … Choose a data structure or algorithm on a path that runs often or on large inputs" (required) | `refactor-11`: "Invoke when you're about to: … Replace an existing implementation with a 'better' one" (required) | trigger overlap | Replacing a hot path's data structure for speed meets both lists; neither sends it to the other. |
| 2 | `error-traps-94`: "**Limits & Performance:** … perf claims are measured, not reasoned." (required) | `refactor-74`: "identify a concrete user- or maintainability-visible benefit before you start." (required) | related, no issue | For a refactor done for speed, the benefit refactor asks for is a performance claim, which error-traps wants measured. refactor's row is in the on-demand `principles.md`. |
| 3 | `error-traps-49`: "**Resist the singleton.**" (unclear) | `refactor-37`: "**Identify coupling and complexity hotspots before you cut.** Skim for high fan-in / fan-out classes, long methods, deep inheritance, and hidden globals" (required) | related, no issue | error-traps keeps new hidden globals out; refactor counts existing ones as a cost before cutting. |

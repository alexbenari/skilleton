# domain vs observability

| # | domain instruction | observability instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required) | `observability-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended) | related, no issue | Both relax their own discipline for small or one-off scripts. |

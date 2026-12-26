# clean-code vs observability

| # | clean-code instruction | observability instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `clean-code-02`: "Invoke when you're about to: … Add a new function, method, class, struct, or module" (required) | `observability-04`: "Invoke when you're about to: … Add a request handler, RPC method, or background job that will run in production" (required) | trigger overlap | A new handler or job is a new function, so it meets both lists; neither sends it to the other skill. |
| 2 | `clean-code-58`: "I'll add this configuration knob in case someone wants to override it." … "Default to the simplest thing that works; add the knob when a real caller arrives." (required) | `observability-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended) | related, no issue | Same phrase, different use: clean-code rejects speculative knobs in all code; observability relaxes its checks for early-stage code. |

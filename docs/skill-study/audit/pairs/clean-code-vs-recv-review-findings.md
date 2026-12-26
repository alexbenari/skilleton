# clean-code vs recv-review

| # | clean-code instruction | recv-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `clean-code-48`: "Don't invest in speculative parameters, configuration knobs, abstraction layers, or "extension points" for hypothetical future maintainers" (required) | `recv-review-39`: "If we don't need this feature, don't add it." (required) | overlap (partial: no code for a need that does not exist yet) | recv-review applies it to features a reviewer asks for. |
| 2 | `clean-code-62`: "No dead code, no commented-out blocks, no speculative parameters or configuration knobs." (required) | `recv-review-37`: "IF unused: "This endpoint isn't called. Remove it (YAGNI)?"" (required) | overlap (partial: unused code is removed) | recv-review asks before removing; clean-code states the end state. |

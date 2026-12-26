# error-traps vs recv-review

Added after gate G19's sample found this pair recorded as having no related instructions.

| # | error-traps instruction | recv-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `error-traps-94`: "**Limits & Performance:** … perf claims are measured, not reasoned." (required) | `recv-review-07`: "VERIFY: Check against codebase reality" (required); `recv-review-26`: "BEFORE implementing: 1. Check: Technically correct for THIS codebase?" (required) | related, no issue | A reviewer suggests a performance change. recv-review says to verify it before implementing it, and error-traps says how: by measuring. |
| 2 | `error-traps-03`: "These checks matter most when code will reach real users in production. In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended); `error-traps-117` (same, recommended) | `recv-review-39`: "If we don't need this feature, don't add it." (required); `recv-review-46`: "Push back when: … - Violates YAGNI (unused feature)" (required) | related, no issue | A reviewer asks for hardening in a prototype, and both skills hold back. This is weaker than the build-tooling row of the same kind, because recv-review frames YAGNI as unused features. |
| 3 | `error-traps-25`: "**Never write the empty `catch`.** `try { ... } catch (...) {}` silently swallows everything." (required) | `recv-review-22`: "**Trusted** - implement after understanding" (required) | contradiction (cases: the human partner's review asks for what error-traps forbids, such as swallowing an exception) | This is the same pattern as `refactor-vs-recv-review` row 5. It holds for any rigid skill paired with recv-review. |

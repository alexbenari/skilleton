# api-design vs PLANS

| # | api-design instruction | PLANS instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `api-design-T`: "Use when designing a public API, an exported function signature, a module boundary, an exported type/interface, or any contract other code will depend on" (trigger) | `PLANS-62`: "…plus skills or guidance used before the plan records design decisions such as architecture, module boundaries, public interfaces, …" (required); `PLANS-65`: "…plus skills or guidance required before implementation, tests, refactors, API changes, …" (required) | related, no issue | PLANS asks for a skill gate wherever a plan decides a module boundary or public interface or calls for an API change; api-design is the skill whose trigger names those, though PLANS does not name it. |

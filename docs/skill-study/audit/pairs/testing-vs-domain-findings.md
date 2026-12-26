# testing vs domain

| # | testing instruction | domain instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `testing-08`: "**Treat the test as the engineering rigor of the change, not optional polish.**" (required) | `domain-63`: "…treat tests as the equivalent of physical simulations — they are how a design is validated before it is relied upon." (required) | overlap (partial: tests are how a change or a design is validated before it is relied on) | domain-modeling's row is in the on-demand `principles.md`; testing-discipline's is checklist step 1. |
| 2 | `testing-64`: done when: "The test name describes the scenario and the entry point in domain language." (required) | `domain-24`: "**Name the concept the way the domain expert names it.** If the user says "trader", "portfolio", "booking", "policy" — that's the type name." (required) | related, no issue | Both name things in the domain's words: testing-discipline a test, domain-modeling a type. |

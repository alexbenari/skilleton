320 entries: 166 from 193 skill-vs-skill overlap rows, 127 from 143 skill-vs-document overlap rows, and 27 instructions found across pairs; 336 overlap rows in all, from the pair files under `pairs/`.

Each entry gives its source row, the finding as the pair file states it (for a partial overlap, the shared part follows "partial:"), and the two passages as the pair file quotes them, with ids and strengths. Where a pair file quotes an instruction by reference ("as row N" or "same"), the quoted text from that row follows. No "Findings within" section records an overlap, so every entry comes from a pair file.

## Overlap between skills

### clean-code

**clean-code and api-design: a domain type in place of a primitive parameter**

Source: `pairs/clean-code-vs-api-design-findings.md` rows 2, 3, 4, merged as one overlap.
- Row 2. Finding: overlap (partial: domain types instead of primitive parameters); strength mismatch (required unless a reason is named vs "Prefer").
  - clean-code: `clean-code-23`: "*Check:* every parameter that could be a domain type is one (or there's a named reason it's not — measured perf, language limitation, deferred to a tracked issue)." (required)
  - api-design: `api-design-34`: "**Prefer domain-specific types to primitives.**" (recommended)
- Row 3. Finding: overlap (partial: no primitive parameter where a domain type would help).
  - clean-code: `clean-code-64`: "No primitive parameter where a domain-specific type would shrink the function's input space — or there's a named reason recorded." (required)
  - api-design: `api-design-67`: "… No public parameter is a primitive where a domain type would close a class of bugs." (required)
- Row 4. Finding: overlap (whole).
  - clean-code: `clean-code-55`: "I'll use `int`/`string` for now — we can wrap it later." … "A domain type collapses the function to something checkable." (unclear)
  - api-design: `api-design-51`: "It takes a `string` — callers can pass whatever." → "… A named type closes the door on the Mars-Orbiter class of bugs." (required)

**clean-code and api-design: a unit, or an exported surface, has one reason to change and is split when it has more**

Source: `pairs/clean-code-vs-api-design-findings.md` rows 5, 6, merged as one overlap.
- Row 5. Finding: overlap (partial: single responsibility, applied to an exported surface).
  - clean-code: `clean-code-24`: "**One reason to change per unit.** … a function, class, or module should have one reason to change." (unclear)
  - api-design: `api-design-31`: "The exported surface should have one reason for callers to depend on it." (unclear)
- Row 6. Finding: overlap (partial: split a class that holds more than one concern).
  - clean-code: `clean-code-57`: "Every function on this class belongs together — they all touch `Order`." … "Ask what changes for what reason; if the answers differ, split." (required)
  - api-design: `api-design-57`: "This class is the right home for it — it's already imported here." → "… The exported surface should have one reason for callers to depend on it; split it." (required)

**clean-code and api-design: behavior sits on the type that owns the state**

Source: `pairs/clean-code-vs-api-design-findings.md` row 9. Finding: overlap (partial: behavior sits on the type that owns the state).
- clean-code: `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- api-design: `api-design-27`: "**Encapsulate behavior, not just state.**" (required)

**clean-code and api-design: no setters that let callers get around the type's rules**

Source: `pairs/clean-code-vs-api-design-findings.md` row 10. Finding: overlap (partial: setters that let callers bypass the type's rules); strength mismatch ("Discourage" vs required).
- clean-code: `clean-code-86`: "Discourage setters that let callers break invariants." (unclear)
- api-design: `api-design-49`: "I'll expose the field with a getter and setter — callers know what to do." → "You've pushed the business rule into every caller. Encapsulate the behavior on the type that owns the state." (required)

**clean-code and api-design: a small interface**

Source: `pairs/clean-code-vs-api-design-findings.md` row 11. Finding: overlap (partial: a small interface surface).
- clean-code: `clean-code-84`: "Narrow interfaces over wide ones." (recommended)
- api-design: `api-design-93`: "When designing an interface, prefer fewer / more-powerful methods that hide complexity over many / thin methods that expose it." (recommended)

**clean-code and error-traps: no globally shared mutable state**

Source: `pairs/clean-code-vs-error-traps-findings.md` row 2. Finding: overlap (partial: avoid globally shared mutable state); strength mismatch (flat ban vs "Resist").
- clean-code: `clean-code-76`: "No modifiable globals." (required)
- error-traps: `error-traps-49`: "**Resist the singleton.**" (unclear)

**clean-code and error-traps: a performance reason must be measured**

Source: `pairs/clean-code-vs-error-traps-findings.md` row 4. Finding: overlap (partial: a performance reason must be measured).
- clean-code: `clean-code-44`: "… Occasional duplication for a measured performance reason is fine; speculative duplication is not." (required)
- error-traps: `error-traps-48`: "When perf matters, **measure** rather than reason from complexity alone." (required)

**clean-code and testing: a code change comes with automated tests**

Source: `pairs/clean-code-vs-testing-findings.md` row 2. Finding: overlap (partial: a code change comes with automated tests).
- clean-code: `clean-code-107`: "write automated tests that document intended behavior" (required)
- testing: `testing-08`: "**Treat the test as the engineering rigor of the change, not optional polish.**" (required)

**clean-code and testing: repeated testing is automated**

Source: `pairs/clean-code-vs-testing-findings.md` row 4. Finding: overlap (partial: repeated testing is automated).
- clean-code: `clean-code-93`: "*Repetition in process calls for automation* — manual testing is slow and unreliable (use automated suites)" (required)
- testing: `testing-78`: "Cross-platform matrices (32/64-bit × OS × protocol) … automate them and schedule the run when nobody is competing for the hardware." (required)

**clean-code and domain: names use the domain's terms**

Source: `pairs/clean-code-vs-domain-findings.md` row 3. Finding: overlap (partial: names use the domain's terms).
- clean-code: `clean-code-33`: "**Names match the domain**" (required)
- domain: `domain-24`: "**Name the concept the way the domain expert names it.** …" (required)

**clean-code and domain: a named domain type in place of a raw primitive**

Source: `pairs/clean-code-vs-domain-findings.md` rows 4, 6, merged as one overlap.
- Row 4. Finding: overlap (partial: domain types in place of primitives).
  - clean-code: `clean-code-23`: "*Check:* every parameter that could be a domain type is one (or there's a named reason it's not — measured perf, language limitation, deferred to a tracked issue)." (required)
  - domain: `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required)
- Row 6. Finding: overlap (partial: a raw primitive standing in for a domain value).
  - clean-code: `clean-code-55`: "I'll use `int`/`string` for now — we can wrap it later." … "A domain type collapses the function to something checkable." (unclear)
  - domain: `domain-51`: "I'll use a `string` for the email — we validate it on input." → "Smart constructor instead. …" (required)

**clean-code and domain: when a domain type is called for, with different exceptions for small scripts**

Source: `pairs/clean-code-vs-domain-findings.md` row 5. Finding: overlap (partial: when a domain type is called for); strength mismatch (required unless a reason is recorded vs not wanted in a small script).
- clean-code: `clean-code-64`: "No primitive parameter where a domain-specific type would shrink the function's input space — or there's a named reason recorded." (required)
- domain: `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required)

**clean-code and domain: immutable state, at different strengths**

Source: `pairs/clean-code-vs-domain-findings.md` row 7. Finding: overlap (partial: prefer immutable state); strength mismatch (recommended "where it fits" vs required default).
- clean-code: `clean-code-78`: "Immutability where it fits." (recommended)
- domain: `domain-45`: "It's just a data class — five mutable fields with getters and setters." → "Default to immutable value types; reach for mutability only when the concept inherently has identity over time." (required)

**clean-code and domain: one definition for each piece of knowledge, here a domain concept**

Source: `pairs/clean-code-vs-domain-findings.md` row 8. Finding: overlap (partial: one definition per piece of knowledge, here a domain concept).
- clean-code: `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** …" (required)
- domain: `domain-38`: "**Place the concept in one canonical location.** One file, one module, one table — not three competing definitions." (required)

**clean-code and domain: a named type in place of a raw collection or relationship**

Source: `pairs/clean-code-vs-domain-findings.md` row 9. Finding: overlap (partial: wrap a raw collection in a named type).
- clean-code: `clean-code-118`: "A common DRY violation is exposing raw collections to clients … Wrapping the collection in a domain-specific type — `CustomerList` rather than a raw `ArrayList<Customer>` — moves the queries to one place" (unclear)
- domain: `domain-26`: "**Make implicit relationships explicit as types or methods.**" (required)

**clean-code and domain: ask the object to do the work instead of reading its data**

Source: `pairs/clean-code-vs-domain-findings.md` row 10. Finding: overlap (partial: ask the object instead of reading its data); strength mismatch (required vs "prefer").
- clean-code: `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- domain: `domain-27`: "If the rule is "some traders cannot view some portfolios," prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended)

**clean-code and build-tooling: a repeated manual process is automated or scripted**

Source: `pairs/clean-code-vs-build-tooling-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: a repeated manual process is automated).
  - clean-code: `clean-code-93`: "*Repetition in process calls for automation* — manual testing is slow and unreliable (use automated suites)" (required)
  - build-tooling: `build-tooling-77`: "**Step back when you notice yourself doing the same manual sequence twice — automate it.**" (required)
- Row 2. Finding: overlap (partial: one scripted way to do a repeated process); strength mismatch ("should" vs required).
  - clean-code: `clean-code-95`: "painful repeated processes should be standardized so there's only one way to do them." (unclear)
  - build-tooling: `build-tooling-78`: "The deploy you click through, the report you copy-paste, the file you reformat by hand — wrap each in a script the first time you repeat it." (required)

**clean-code and build-tooling: no duplication, here in build scripts**

Source: `pairs/clean-code-vs-build-tooling-findings.md` row 4. Finding: overlap (partial: no duplication, here in build scripts).
- clean-code: `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** … DRY applies to data, logic, and process. …" (required)
- build-tooling: `build-tooling-36`: "factor out duplication" (required)

**clean-code and build-tooling: no dead code and no commented-out blocks, here in build scripts**

Source: `pairs/clean-code-vs-build-tooling-findings.md` rows 5, 6, merged as one overlap.
- Row 5. Finding: overlap (partial: no dead code, here in build scripts).
  - clean-code: `clean-code-62`: "No dead code, no commented-out blocks, no speculative parameters or configuration knobs." (required)
  - build-tooling: `build-tooling-37`: "delete dead branches" (required)
- Row 6. Finding: overlap (partial: no commented-out code).
  - clean-code: `clean-code-62`: "No dead code, no commented-out blocks, no speculative parameters or configuration knobs." (required)
  - build-tooling: `build-tooling-142`: "fearless changes (no commented-out "just in case" blocks)" (unclear)

**clean-code and build-tooling: the reason for a change goes in the commit message**

Source: `pairs/clean-code-vs-build-tooling-findings.md` row 7. Finding: overlap (partial: the reason for a change goes in the commit message).
- clean-code: `clean-code-103`: "Explain a *change* in the version control message, not in the code." (required)
- build-tooling: `build-tooling-94`: "`fix bug` is a fine commit message — git blame will explain it." → "The next reader needs the *why*. One commit per logical change, with a message that names the intent, is the contract." (required)

**clean-code and refactor: the same single-responsibility rule: one reason to change, split along axes of change, checked by a one-sentence test**

Source: `pairs/clean-code-vs-refactor-findings.md` rows 6, 7, 8, 9, merged as one overlap.
- Row 6. Finding: overlap (whole).
  - clean-code: `clean-code-24`: "**One reason to change per unit.** … a function, class, or module should have one reason to change." (unclear)
  - refactor: `refactor-85`: "a function, class, or module should have no more than one reason to change." (unclear)
- Row 7. Finding: overlap (whole).
  - clean-code: `clean-code-25`: "Split along axes of change, not axes of "things that share a noun."" (required)
  - refactor: `refactor-87`: "… then split along the axes of change rather than along axes of 'things that share a noun.'" (required)
- Row 8. Finding: overlap (partial: the one-sentence "and also" test).
  - clean-code: `clean-code-27`: "*Check:* the responsibility of each function/class/module fits in one sentence with no "and also."" (required)
  - refactor: `refactor-86`: "As a refactoring trigger, the test is verbal — can you state the unit's responsibility in one sentence with no 'and also'?" (required)
- Row 9. Finding: overlap (partial: split a unit with more than one reason to change); strength mismatch (required vs "consider").
  - clean-code: `clean-code-57`: "Every function on this class belongs together — they all touch `Order`." … "Ask what changes for what reason; if the answers differ, split." (required)
  - refactor: `refactor-88`: "this skill names the trigger to *consider* the split on existing code" (recommended)

**clean-code and refactor: no dead code and no commented-out blocks when the work is done**

Source: `pairs/clean-code-vs-refactor-findings.md` row 14. Finding: overlap (partial: no dead code and no commented-out blocks when done).
- clean-code: `clean-code-62`: "No dead code, no commented-out blocks, no speculative parameters or configuration knobs." (required)
- refactor: `refactor-63`: "No file you touched is left in a half-refactored state — no dead code, no commented-out blocks, no `TODO: finish this`." (required)

**clean-code and refactor: a long function is split into named helpers, at different strengths**

Source: `pairs/clean-code-vs-refactor-findings.md` row 15. Finding: overlap (partial: a long function is split into named helpers); strength mismatch (required, with a line limit, vs a default with a stated exception).
- clean-code: `clean-code-82`: "Keep functions short and focused — the 24-line cognitive limit hasn't moved because human cognition hasn't moved." (required)
- refactor: `refactor-90`: "The signal is not a strict line count — it is the moment a reader has to scroll … The response is **Extract Function** … When not to: some genuinely linear pipelines (parsers, code generators) are easier to read as one block … Use judgement; default to extract." (recommended)

**clean-code and refactor: extract named helpers so the names explain the code**

Source: `pairs/clean-code-vs-refactor-findings.md` row 16. Finding: overlap (partial: extract named helpers so the names explain the code).
- clean-code: `clean-code-90`: "When you find yourself writing a comment to compensate for a poor name or a long function, the comment is telling you to rename or extract instead." (required)
- refactor: `refactor-54`: "'I'll just rename some variables — the function isn't *that* long.' … Extract helpers whose names explain the *why*; the body shrinks to a sequence of named steps." (required)

**clean-code and refactor: code that changes together lives together**

Source: `pairs/clean-code-vs-refactor-findings.md` row 17. Finding: overlap (partial: code that changes together lives together).
- clean-code: `clean-code-114`: "gather together the things that change for the same reason, and separate the things that change for different reasons." (required)
- refactor: `refactor-57`: "'The same change keeps forcing me to edit the same eight files.' … Move related fields and methods together until the next instance of the change is one file." (required)

**clean-code and refactor: behavior sits on the type whose data it uses**

Source: `pairs/clean-code-vs-refactor-findings.md` row 18. Finding: overlap (partial: behavior sits on the type whose data it uses).
- clean-code: `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- refactor: `refactor-92`: "A method on `A` that calls `b.x()`, `b.y()`, `b.z()` and barely touches `A`'s own state is on the wrong type. … The response is **Move Method** …" (required)

**clean-code and self-review: a comment explains why, not what**

Source: `pairs/clean-code-vs-self-review-findings.md` row 1. Finding: overlap (whole); strength mismatch (required vs "should").
- clean-code: `clean-code-37`: "The legitimate space is *why this approach, not what it does*." (required)
- self-review: `self-review-40`: "Inline comments should explain *why*, not narrate *what*." (unclear)

**clean-code and self-review: rename or restructure until the code explains itself**

Source: `pairs/clean-code-vs-self-review-findings.md` row 4. Finding: overlap (partial: rename or restructure until the code explains itself).
- clean-code: `clean-code-52`: "I'll comment what the code is doing so the reader follows along." … "Rename, extract, or simplify until the code says what the comment was going to." (required)
- self-review: `self-review-14`: "… rename, comment, or restructure until the diff explains itself." (required)

**clean-code and recv-review: no code for a need that does not exist yet**

Source: `pairs/clean-code-vs-recv-review-findings.md` row 1. Finding: overlap (partial: no code for a need that does not exist yet).
- clean-code: `clean-code-48`: "Don't invest in speculative parameters, configuration knobs, abstraction layers, or "extension points" for hypothetical future maintainers" (required)
- recv-review: `recv-review-39`: "If we don't need this feature, don't add it." (required)

**clean-code and recv-review: unused code is removed**

Source: `pairs/clean-code-vs-recv-review-findings.md` row 2. Finding: overlap (partial: unused code is removed).
- clean-code: `clean-code-62`: "No dead code, no commented-out blocks, no speculative parameters or configuration knobs." (required)
- recv-review: `recv-review-37`: "IF unused: "This endpoint isn't called. Remove it (YAGNI)?"" (required)

**clean-code and using-97: the Trigger Map row restates the description and three of its six exclusions**

Source: `pairs/clean-code-vs-using-97-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (whole).
  - clean-code: `clean-code-T`: "Use when adding a new function/class, naming a new entity, or modifying ≥3 lines of non-trivial logic" (trigger)
  - using-97: `using-97-07`: `writing-clean-code` — "Adding a new function/class, naming a new entity, or modifying ≥3 lines of non-trivial logic (NOT typos, config, or test code)" (required)
- Row 2. Finding: overlap (partial: three of clean-code's six non-triggers).
  - clean-code: `clean-code-08`: "do NOT invoke for … Typo fixes or one-line bug fixes where the change is obvious" (required); `clean-code-09`: "… Config edits …" (required); `clean-code-10`: "… Test code …" (required)
  - using-97: `using-97-07`: "… (NOT typos, config, or test code)" (required)

**clean-code and using-97: refactoring and test code go to other skills**

Source: `pairs/clean-code-vs-using-97-findings.md` rows 6, 7, merged as one overlap.
- Row 6. Finding: overlap (partial: refactoring goes to `before-you-refactor`).
  - clean-code: `clean-code-11`: "do NOT invoke for … Refactoring existing code (use `before-you-refactor` instead)" (required)
  - using-97: `using-97-21`: "`before-you-refactor` wins over `writing-clean-code` when both could apply." (required)
- Row 7. Finding: overlap (partial: test code goes to `testing-discipline`).
  - clean-code: `clean-code-10`: "do NOT invoke for … Test code (use `testing-discipline` instead)" (required)
  - using-97: `using-97-22`: "`testing-discipline` wins over `writing-clean-code` for test code." (required)

**clean-code and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/clean-code-vs-using-sp-findings.md` row 2. Finding: overlap (partial: when unsure, invoke).
- clean-code: `clean-code-07`: "If you're unsure whether the change is non-trivial, ask: *would a reviewer pause on this hunk to think about it?* If yes, invoke." (required)
- using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

### api-design

**api-design and error-traps: bad input is caught at the entry point**

Source: `pairs/api-design-vs-error-traps-findings.md` row 1. Finding: overlap (partial: bad input is caught at the entry point, before it travels inward).
- api-design: `api-design-100`: "At a public API boundary, parse untrusted input into a domain type that proves its shape; do not "validate and pass through" a primitive." (required)
- error-traps: `error-traps-61`: "Validate at the entry point" (required); `error-traps-80`: "I'll validate after the DB lookup — saves a branch." → "Validate at the entry; fail fast." (required)

**api-design and error-traps: a burden of error handling on callers is fixed in the interface, not by hiding the error**

Source: `pairs/api-design-vs-error-traps-findings.md` row 4. Finding: overlap (partial: an error-handling burden on callers is fixed in the interface, not by hiding the error).
- api-design: `api-design-95`: "The principle is not "swallow errors"; it is "redefine the operation so the case the caller would have to handle is no longer exceptional."" (required)
- error-traps: `error-traps-105`: "if handling errors feels onerous, the interface is wrong — fix the interface, don't bury the error." (required)

**api-design and error-traps: a single-instance or locked-down dependency stays substitutable in tests**

Source: `pairs/api-design-vs-error-traps-findings.md` row 5. Finding: overlap (partial: a single-instance or locked-down dependency stays substitutable in its users' tests).
- api-design: `api-design-42`: "Treat testability as a design constraint." (required), where decision 8 says "Locking everything down with `final` / `sealed` / singleton / static … makes callers' code untestable"
- error-traps: `error-traps-95`: "any new singleton is justified, narrowly scoped, and accessed through an interface that can be substituted in tests." (required); `error-traps-51`: "everywhere else, accept the dependency through a parameter typed by interface." (required)

**api-design and testing: code that is hard to test is fixed in the production design**

Source: `pairs/api-design-vs-testing-findings.md` row 3. Finding: overlap (partial: code that is hard to test is fixed in the production design, not worked around in the test).
- api-design: `api-design-42`: "Treat testability as a design constraint." (required); `api-design-53`: "I'll mark everything `final` / `sealed` to keep my options open." → "Locked-down APIs are untestable for the code that uses them. Write a test of a *caller* before you decide what to seal." (required)
- testing: `testing-58`: "The test setup is fifty lines, then a one-line assert — but it works." → "Test pain is design pressure. If the setup dwarfs the body, reshape the production code. Do not mock harder." (required); `testing-84`: "when a test is hard to write, the design is wrong; reshape the production code rather than mocking harder." (required)

**api-design and testing: calls to the code are written in a test before the code**

Source: `pairs/api-design-vs-testing-findings.md` row 4. Finding: overlap (partial: calls to the code are written in a test before the code).
- api-design: `api-design-20`: "Before the API exists, write a handful of realistic call sites — on a whiteboard, in a scratch file, in a test." (required); `api-design-90`: "test-drive the code so invalid transitions surface as failing tests" (recommended)
- testing: `testing-37`: "Write the test first where you can." (recommended)

**api-design and domain: primitives that stand for domain values become named types**

Source: `pairs/api-design-vs-domain-findings.md` rows 3, 4, merged as one overlap.
- Row 3. Finding: overlap (partial: primitives that stand for domain values become named types); strength mismatch ("Prefer" vs required).
  - api-design: `api-design-34`: "**Prefer domain-specific types to primitives.**" (recommended)
  - domain: `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required)
- Row 4. Finding: overlap (partial: a primitive parameter becomes a named type so wrong or swapped arguments fail).
  - api-design: `api-design-51`: "It takes a `string` — callers can pass whatever." → "Strings and floats are an invitation to pass the wrong thing. A named type closes the door on the Mars-Orbiter class of bugs." (required)
  - domain: `domain-53`: "Both `userId` and `accountId` are `string` — argument order is enough." → "… Brand the types (`UserId`, `AccountId`) so swapped arguments fail at compile time." (required)

**api-design and domain: parse, don't validate: one checking function returns the domain type, and later code does not check again**

Source: `pairs/api-design-vs-domain-findings.md` rows 5, 6, merged as one overlap.
- Row 5. Finding: overlap (whole).
  - api-design: `api-design-62`: "I'll validate the input and pass the raw `string` downstream." → "Parse, don't validate. Return a parsed domain type from the boundary; downstream code receives the proven shape, not the raw primitive." (required)
  - domain: `domain-51`: "I'll use a `string` for the email — we validate it on input." → "Smart constructor instead. The type itself carries the proof; downstream code receives `EmailAddress`, not `string`, and never re-validates." (required)
- Row 6. Finding: overlap (partial: one checking function produces the domain type or a structured error, and later code does not re-check).
  - api-design: `api-design-100`: "At a public API boundary, parse untrusted input into a domain type that proves its shape …" (required); `api-design-101`: "… (or in dynamic languages: a parsed domain object or a structured error, with no path that returns the raw input)." (unclear); `api-design-102`: "… downstream code stops re-checking." (unclear)
  - domain: `domain-72`: "A domain type is constructed only through a function that enforces its invariant." (unclear); `domain-73`: "…the raw constructor is private or unavailable; downstream code receives an `EmailAddress` and never re-checks." (unclear); `domain-74`: "In dynamic languages: a parser that returns the parsed domain object or raises a structured error, with no way to skip the parser and pass a raw string into the same function." (unclear)

**api-design and domain: state that limits what is legal is modeled explicitly, not as loose flags**

Source: `pairs/api-design-vs-domain-findings.md` row 7. Finding: overlap (partial: state that limits what is legal is modeled explicitly, not as loose flags).
- api-design: `api-design-37`: "Either split into state types, or check the current state at the start of every operation that depends on it." (required)
- domain: `domain-71`: "Boolean flags carrying state (`isActive`, `isBanned`) and nullable-fields-only-valid-in-some-states … permit invalid combinations the language won't catch — drop them in favor of the sum type." (required); `domain-52`: "… Use a discriminated union; let the compiler refuse the impossible state." (required)

**api-design and domain: a business rule is a method on a domain type**

Source: `pairs/api-design-vs-domain-findings.md` rows 9, 10, merged as one overlap.
- Row 9. Finding: overlap (partial: a rule between two domain objects is a method on a domain type, not a check in the caller).
  - api-design: `api-design-28`: "If `Order.addItem` needs a credit check, the credit limit and the check belong on `Customer`, and `Order` asks `Customer`." (required)
  - domain: `domain-26`: "**Make implicit relationships explicit as types or methods.**" (required); `domain-27`: "… prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended)
- Row 10. Finding: overlap (partial: a business rule lives as a method on the domain type).
  - api-design: `api-design-27`: "**Encapsulate behavior, not just state.**" (required)
  - domain: `domain-49`: "This rule is just a one-line `if` — no need for a domain method." → "If the same `if` recurs across the codebase representing the same business rule, it's a method on a domain type. Encapsulate it." (required)

**api-design and domain: a type made of fields with getters and setters is a red flag**

Source: `pairs/api-design-vs-domain-findings.md` row 11. Finding: overlap (partial: a type made of fields with getters and setters is a red flag).
- api-design: `api-design-49`: "I'll expose the field with a getter and setter — callers know what to do." → "You've pushed the business rule into every caller. Encapsulate the behavior on the type that owns the state." (required)
- domain: `domain-45`: "It's just a data class — five mutable fields with getters and setters." → "Default to immutable value types; reach for mutability only when the concept inherently has identity over time." (required)

**api-design and domain: a design is tried against realistic uses before it is settled**

Source: `pairs/api-design-vs-domain-findings.md` row 14. Finding: overlap (partial: a design is tried against realistic uses before it is settled).
- api-design: `api-design-20`: "Before the API exists, write a handful of realistic call sites …" (required); `api-design-64`: "You wrote at least three realistic call sites … before finalizing the signature." (required)
- domain: `domain-31`: "Validate the chosen shape against at least two realistic scenarios — if it forces awkward workarounds in either, it's the wrong shape." (required)

**api-design and domain: a small wrapper class stands in for a domain type in dynamic languages**

Source: `pairs/api-design-vs-domain-findings.md` row 16. Finding: overlap (partial: in dynamic languages a small wrapper class stands in for the domain type).
- api-design: `api-design-35`: "in dynamic ones, a small wrapper class plus a unit test gives you the same readability and the same encapsulation point for domain rules." (unclear)
- domain: `domain-78`: "The response is **Replace Primitive with Object** (or, in dynamic languages, a small wrapper class / dataclass / branded type)." (unclear)

**api-design and refactor: a unit that carries a second concern is split**

Source: `pairs/api-design-vs-refactor-findings.md` row 2. Finding: overlap (partial: a unit carrying a second concern is split).
- api-design: `api-design-57`: "This class is the right home for it — it's already imported here." → "Wedging a second concern onto a class … The exported surface should have one reason for callers to depend on it; split it." (required)
- refactor: `refactor-55`: "The function does X *and also* Y, but they're related." → "State the unit's responsibility in one sentence; if you can't without 'and also,' split." (required)

**api-design and refactor: two similar occurrences are not yet enough to extract a shared abstraction**

Source: `pairs/api-design-vs-refactor-findings.md` row 3. Finding: overlap (partial: two similar occurrences are not yet enough to extract a shared abstraction).
- api-design: `api-design-72`: "… You did not extract a shared abstraction whose two call sites are not yet provably the same concept." (required)
- refactor: `refactor-94`: "… When not to: a clump that appears in exactly two places, with no behavior depending on the combination, is not yet a type — wait for the third occurrence." (required)

**api-design and refactor: logic that works on another type's state moves to that type**

Source: `pairs/api-design-vs-refactor-findings.md` row 4. Finding: overlap (partial: logic that works on another type's state belongs on that type).
- api-design: `api-design-28`: "If `Order.addItem` needs a credit check, the credit limit and the check belong on `Customer`, and `Order` asks `Customer`." (required)
- refactor: `refactor-92`: "A method on `A` that calls `b.x()`, `b.y()`, `b.z()` and barely touches `A`'s own state is on the wrong type. … The response is **Move Method** …" (required)

**api-design and refactor: primitive parameters are replaced by a named type**

Source: `pairs/api-design-vs-refactor-findings.md` row 5. Finding: overlap (partial: primitive parameters are replaced by a named type).
- api-design: `api-design-67`: "… No public parameter is a primitive where a domain type would close a class of bugs." (required)
- refactor: `refactor-58`: "This function already takes seven primitives — I'll just add an eighth." → "Extract a class / dataclass / parameter object before adding the eighth." (required)

**api-design and debugging: invalid input is rejected at the API boundary**

Source: `pairs/api-design-vs-debugging-findings.md` row 1. Finding: overlap (partial: invalid input is rejected at the API boundary).
- api-design: `api-design-100`: "At a public API boundary, parse untrusted input into a domain type that proves its shape; do not "validate and pass through" a primitive." (required)
- debugging: `debugging-121`: "Layer 1: Entry Point Validation **Purpose:** Reject obviously invalid input at API boundary" (required)

**api-design and using-97: the Trigger Map row restates the description**

Source: `pairs/api-design-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- api-design: `api-design-T`: "Use when designing a public API, an exported function signature, a module boundary, an exported type/interface, or any contract other code will depend on" (trigger)
- using-97: `using-97-10`: `api-and-interface-design` — "Designing a public API, exported function signature, module boundary, exported type, or any contract other code depends on" (required)

**api-design and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/api-design-vs-using-sp-findings.md` row 2. Finding: overlap (partial: when unsure, invoke).
- api-design: `api-design-12`: "If you're not sure whether a change is "public," ask: *will any code outside this file depend on the shape of what I'm about to write?* If yes, invoke." (required)
- using-sp: `using-sp-02` (as row 1)
  - `using-sp-02` as row 1 quotes it: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

### error-traps

**error-traps and domain: a fallible operation's failure is part of its contract**

Source: `pairs/error-traps-vs-domain-findings.md` rows 2, 4, merged as one overlap.
- Row 2. Finding: overlap (partial: a fallible operation shows its failure in its signature).
  - error-traps: `error-traps-28`: "Expose erroneous conditions in your interfaces" (required)
  - domain: `domain-75`: "Use the type system to track effects and state explicitly: `Result<T, E>` for fallible operations, …" (required)
- Row 4. Finding: overlap (partial: an expected business failure is a return path the caller must handle).
  - error-traps: `error-traps-23`: "A *business* exception is part of the contract … and is an alternative return path the caller is expected to handle." (unclear)
  - domain: `domain-76`: same (required)
    - `domain-76` as row 3 quotes it: `domain-76`: "In typed languages this is non-negotiable — fallible code returns `Result`, partial code returns `Option`, identifiers wear their type." (required)

**error-traps and observability: the same early-stage clause relaxes each skill's checks**

Source: `pairs/error-traps-vs-observability-findings.md` row 2. Finding: overlap (partial: in MVPs, prototypes, internal dev tools and one-off scripts, prefer the simplest thing that works).
- error-traps: `error-traps-03`: "These checks matter most when code will reach real users in production. In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended)
- observability: `observability-03`: "These checks matter most when adding a request handler, RPC, or background job that will run in production … In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended)

**error-traps and build-tooling: a build step nobody understands gets documented**

Source: `pairs/error-traps-vs-build-tooling-findings.md` row 1. Finding: overlap (partial: an unexplained build step gets documented).
- error-traps: `error-traps-67`: "Nobody on the team knows how this build step works, but it works." → "Find the person who knows or document it now." (required)
- build-tooling: `build-tooling-38`: "document non-obvious steps" (required)

**error-traps and build-tooling: the same early-stage clause, in nearly the same words**

Source: `pairs/error-traps-vs-build-tooling-findings.md` row 5. Finding: overlap (whole).
- error-traps: `error-traps-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended)
- build-tooling: `build-tooling-08`: "In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works." (recommended)

**error-traps and self-review: a catch block that swallows the error is a defect**

Source: `pairs/error-traps-vs-self-review-findings.md` row 1. Finding: overlap (partial: a catch block that swallows the error is a defect).
- error-traps: `error-traps-25`: "**Never write the empty `catch`.** `try { ... } catch (...) {}` silently swallows everything." (required)
- self-review: `self-review-19`: "**Swallowed exceptions.** Broad `except:` / `except Exception:` / `catch (Throwable)` blocks with `pass`, an empty body, or a comment-only body …" (required)

**error-traps and self-review: the summary tells the user what the change rests on that is uncertain**

Source: `pairs/error-traps-vs-self-review-findings.md` row 2. Finding: overlap (partial: the summary tells the user what the change rests on that is not understood or certain).
- error-traps: `error-traps-31`: "… surface it in your summary to the user before shipping — don't bury the dependency." (required)
- self-review: `self-review-45`: "**Frame your summary as a review, not a defense.** When you summarize for the user, mention the trade-offs, the parts you are least sure about, and any debt you incurred." (required)

**error-traps and using-97: the Trigger Map row restates the description**

Source: `pairs/error-traps-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- error-traps: `error-traps-T`: "Use when adding error handling to a call that can fail, comparing or calculating with floating-point numbers, writing concurrent or parallel code, calling a remote process or another service, adding a singleton or globally-shared mutable state, choosing a data structure for a hot path, or adding/changing log statements" (trigger)
- using-97: `using-97-12`: `error-and-correctness-traps` — "Writing error handling, comparing/calculating with floats, writing concurrent code, calling a remote process, adding a singleton/global, choosing a data structure for a hot path, or adding/changing log statements" (required)

**error-traps and using-97: using-97 repeats the early-stage clause, once as a recommendation and once as a required rule**

Source: `pairs/error-traps-vs-using-97-findings.md` rows 2, 3, merged as one overlap.
- Row 2. Finding: overlap (whole).
  - error-traps: `error-traps-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended)
  - using-97: `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)
- Row 3. Finding: overlap (partial: production discipline is relaxed for code whose architecture is not settled); strength mismatch (recommended "prefer" vs required "Don't").
  - error-traps: `error-traps-03`: same (recommended)
    - `error-traps-03` as row 2 quotes it: `error-traps-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended)
  - using-97: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)

**error-traps and using-97: a swallowed exception is a defect**

Source: `pairs/error-traps-vs-using-97-findings.md` row 6. Finding: overlap (partial: a swallowed exception is a defect).
- error-traps: `error-traps-25`: "**Never write the empty `catch`.** …" (required)
- using-97: `using-97-24`: "and as you read, scan for unsafe code adjacent to your edit (hardcoded credentials, string-built SQL/shell, unsafe deserialization on untrusted input, swallowed exceptions)." (required)

### testing

**testing and domain: tests are how a change or a design is validated**

Source: `pairs/testing-vs-domain-findings.md` row 1. Finding: overlap (partial: tests are how a change or a design is validated before it is relied on).
- testing: `testing-08`: "**Treat the test as the engineering rigor of the change, not optional polish.**" (required)
- domain: `domain-63`: "…treat tests as the equivalent of physical simulations — they are how a design is validated before it is relied upon." (required)

**testing and build-tooling: repeated test runs are automated**

Source: `pairs/testing-vs-build-tooling-findings.md` row 4. Finding: overlap (partial: repeated test runs are automated, not run by hand).
- testing: `testing-78`: "Cross-platform matrices (32/64-bit × OS × protocol) … automate them and schedule the run when nobody is competing for the hardware." (required)
- build-tooling: `build-tooling-77`: "**Step back when you notice yourself doing the same manual sequence twice — automate it.**" (required); `build-tooling-79`: "Misconceptions to refuse: "automation is just for testing" (no — also for build, package, deploy, doc generation, reporting)" (required)

**testing and refactor: the test for new behavior is written before the code, at different strengths**

Source: `pairs/testing-vs-refactor-findings.md` row 4. Finding: overlap (partial: a test for new behavior is written before the code); strength mismatch (required "write it under TDD" vs recommended "where you can").
- testing: `testing-37`: "Write the test first where you can." (recommended)
- refactor: `refactor-61`: "Any new behavior or new edge case has a new test" (required); `refactor-62`: "(write it under TDD per `superpowers/test-driven-development`)" (required)

**testing and refactor: a test that looks flaky is investigated, not pushed past**

Source: `pairs/testing-vs-refactor-findings.md` row 5. Finding: overlap (partial: a test that looks flaky is investigated, not pushed past).
- testing: `testing-44`: "**Repairing a flaky test:** find out first whether it shows a product bug." (required)
- refactor: `refactor-51`: "'The tests are failing but it's just flaky — I'll keep going.' … Stop, investigate, fix or revert. Don't push through." (required)

**testing and refactor: the existing tests of the behavior are found first**

Source: `pairs/testing-vs-refactor-findings.md` row 6. Finding: overlap (partial: the existing tests of the behavior are found first).
- testing: `testing-34`: "**Find the test's home.** Search the test folders for an existing test of the behavior" (required)
- refactor: `refactor-25`: "**Find the tests that already cover it.** List them." (required)

**testing and self-review: a flaky test is first taken as a sign of a bug in the code**

Source: `pairs/testing-vs-self-review-findings.md` row 1. Finding: overlap (partial: a flaky test is first taken as a sign of a bug in the code).
- testing: `testing-44`: "**Repairing a flaky test:** find out first whether it shows a product bug." (required)
- self-review: `self-review-27`: "**Suspect your own code first.** Before you blame the framework, the library, or the flaky test, assume the bug is yours." (required)

**testing and self-review: what was just written must make sense without the author's memory**

Source: `pairs/testing-vs-self-review-findings.md` row 2. Finding: overlap (partial: what was just written must make sense without the author's memory, through naming and structure).
- testing: `testing-55`: "I know what this test means — I just wrote it." → "Name the scenario, structure as context/act/assert, hide scaffolding." (required); `testing-14`: "**Write the test for the next person who has to read it.**" (required)
- self-review: `self-review-14`: "If a section needs you to remember what you were thinking yesterday to make sense of it, the next reader will not have that memory — rename, comment, or restructure until the diff explains itself." (required)

**testing and self-review: text in code is written as if an outside audience will read it**

Source: `pairs/testing-vs-self-review-findings.md` row 3. Finding: overlap (partial: a comment is written as if an outside audience will read it); strength mismatch (required "Never" vs "should").
- testing: `testing-71`: "any text you write into code (test data, comments, log messages, dialog strings, sample database rows) should be evaluated as if it will appear in front of the most conservative customer you have." (unclear)
- self-review: `self-review-42`: "Never paste anything into a comment you would not want quoted back in a meeting." (required); `self-review-77`: "… adds the explicit warning to never commit a comment you wouldn't want quoted back at you." (required)

**testing and debugging: the cause of a failing test is found before anything is changed**

Source: `pairs/testing-vs-debugging-findings.md` row 2. Finding: overlap (partial: the cause of a failing or flaky test is found before anything is changed).
- testing: `testing-44`: "**Repairing a flaky test:** find out first whether it shows a product bug." (required)
- debugging: `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required); `debugging-01`: "**Core principle:** ALWAYS find root cause before attempting fixes. Symptom fixes are failure." (required)

**testing and debugging: the failing test is written before the code is changed, at different strengths**

Source: `pairs/testing-vs-debugging-findings.md` row 3. Finding: overlap (partial: the test that shows the problem is written, and fails, before the code is changed); strength mismatch (required before every fix vs recommended "where you can").
- testing: `testing-37`: "Write the test first where you can." (recommended)
- debugging: `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required); `debugging-46`: "MUST have before fixing" (required)

**testing and debugging: a change does not go out with its test skipped**

Source: `pairs/testing-vs-debugging-findings.md` row 5. Finding: overlap (partial: a change does not go out with its test skipped).
- testing: `testing-54`: "No time to write the test — we'll add it later." → "shipping without verification is professionally irresponsible. The test is part of the change." (required)
- debugging: `debugging-64`: "If you catch yourself thinking: … - "Skip the test, I'll manually verify" … **ALL of these mean: STOP. Return to Phase 1.**" (required)

**testing and cq-review: each test has a stated requirement and a bug that would make it fail**

Source: `pairs/testing-vs-cq-review-findings.md` row 2. Finding: overlap (partial: each test has a stated requirement and a bug in the code that would make it fail).
- testing: `testing-32`: "**Write the requirement sentence first.** One sentence saying what the user or caller relies on." (required); `testing-38`: "For existing code, break the specific behavior the test names and confirm it fails with a readable message; if it still passes, the test never reaches that behavior." (required)
- cq-review: `cq-review-64`: "For each added or rewritten test, name the requirement it protects and a one-line bug in the code under test that would make it fail." (required); `cq-review-65`: "Report a test for which you cannot name one." (required)

**testing and cq-review: the same exclusion for a one-line test fix whose intent is unchanged**

Source: `pairs/testing-vs-cq-review-findings.md` row 4. Finding: overlap (whole).
- testing: `testing-04`: "do NOT invoke for: … Fixing a one-line broken assertion where the intent is unchanged …" (required)
- cq-review: `cq-review-15`: "Skip … a one-line test fix whose intent is unchanged …" (required)

**testing and using-97: the Trigger Map row restates the description, less flaky-test repair**

Source: `pairs/testing-vs-using-97-findings.md` row 1. Finding: overlap (partial: writing tests, designing test data, naming a test, choosing assertions, writing helpers, mocks and fixtures).
- testing: `testing-T`: "Use when writing new tests, repairing a flaky or failing test, designing test data, naming a test, choosing what to assert, or writing test helpers/mocks/fixtures" (trigger)
- using-97: `using-97-09`: `testing-discipline` — "Writing tests, designing test data, naming a test, choosing what to assert, or writing test helpers/mocks/fixtures" (required)

**testing and using-97: when unsure whether the trigger fits, invoke**

Source: `pairs/testing-vs-using-97-findings.md` row 2. Finding: overlap (partial: when unsure whether the trigger fits, invoke).
- testing: `testing-05`: "If you're not sure whether a change counts as 'writing a test,' **invoke anyway**" (required)
- using-97: `using-97-37`: "The trigger almost matches but not quite." → "Almost-matches are the easiest to rationalize past. Invoke; the skill will tell you if it doesn't apply." (required)

**testing and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/testing-vs-using-sp-findings.md` row 2. Finding: overlap (partial: when unsure, invoke).
- testing: `testing-05`: "If you're not sure whether a change counts as 'writing a test,' **invoke anyway**" (required)
- using-sp: `using-sp-02` (as row 1)
  - `using-sp-02` as row 1 quotes it: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

### domain

**domain and build-tooling: data that must survive a restart is kept in a database or backing service**

Source: `pairs/domain-vs-build-tooling-findings.md` row 4. Finding: overlap (partial: data that must survive a restart is kept in a database or other backing service, not in the process).
- domain: `domain-46` (as row 2)
  - `domain-46` as row 2 quotes it: `domain-46`: "I'll keep this dataset in a `HashMap` for now — we can move it to a DB later." → "… If the data is large, persistent, or interconnected, it belongs in a database from the start. SQLite is fine." (required)
- build-tooling: `build-tooling-158`: "If the data needs to survive that, it belongs in a backing service." (unclear)

**domain and refactor: primitives that stand for one thing become a named type**

Source: `pairs/domain-vs-refactor-findings.md` row 3. Finding: overlap (partial: primitives that stand for one thing become a named type).
- domain: `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required)
- refactor: `refactor-58`: "This function already takes seven primitives — I'll just add an eighth." → "Extract a class / dataclass / parameter object before adding the eighth." (required)

**domain and using-97: the Trigger Map row restates the description**

Source: `pairs/domain-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- domain: `domain-T`: "Use when introducing a new top-level type, table, or domain concept; renaming an existing domain concept; or choosing where state lives (in-memory vs persistent)" (trigger)
- using-97: `using-97-16`: `domain-modeling` — "Introducing a new top-level type/table/domain concept, renaming a domain concept, or deciding where state lives" (required)

**domain and using-97: when unsure whether the trigger fits, invoke**

Source: `pairs/domain-vs-using-97-findings.md` row 2. Finding: overlap (partial: when unsure whether the trigger fits, invoke).
- domain: `domain-13`: "If you're not sure whether a change introduces a *new domain concept* (vs. a local helper), **invoke anyway** …" (required)
- using-97: `using-97-37`: "The trigger almost matches but not quite." → "Almost-matches are the easiest to rationalize past. Invoke; the skill will tell you if it doesn't apply." (required)

**domain and using-97: a small script uses the simplest data shape, at different strengths**

Source: `pairs/domain-vs-using-97-findings.md` row 5. Finding: overlap (partial: in a small or one-off script the simplest data shape wins over the skill's discipline); strength mismatch (required "is the right answer" vs recommended "prefer").
- domain: `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required)
- using-97: `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)

**domain and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/domain-vs-using-sp-findings.md` row 2. Finding: overlap (partial: when unsure, invoke).
- domain: `domain-13`: "If you're not sure whether a change introduces a *new domain concept* (vs. a local helper), **invoke anyway** …" (required)
- using-sp: `using-sp-02` (as row 1)
  - `using-sp-02` as row 1 quotes it: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

### observability

**observability and build-tooling: no secrets and no PII in logs**

Source: `pairs/observability-vs-build-tooling-findings.md` row 1. Finding: overlap (partial: no secrets and no PII in logs).
- observability: `observability-48`: "**Content boundaries:** no secrets, no PII, no auth tokens in logs or traces (verified against `security-and-trust-boundaries`)." (required)
- build-tooling: `principles.md` › 12F/XI, a cross-reference note the list leaves out: "`error-and-correctness-traps` owns log *content limits* (no secrets, no PII, no raw stack traces in prod)." (no strength recorded)

**observability and build-tooling: the same early-stage clause relaxes each skill's checks**

Source: `pairs/observability-vs-build-tooling-findings.md` row 4. Finding: overlap (partial: in MVPs, prototypes, internal dev tools and one-off scripts, prefer the simplest thing that works).
- observability: `observability-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended)
- build-tooling: `build-tooling-08`: "In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works." (recommended)

**observability and debugging: a log line carries a timestamp and the context needed to read it**

Source: `pairs/observability-vs-debugging-findings.md` row 3. Finding: overlap (partial: a log line carries a timestamp and the context needed to read it).
- observability: `observability-17`: "Keys: `timestamp`, `level`, `event` (a short stable name like `user_login_failed`), plus the relevant context fields (`request_id`, `user_id` when not sensitive, `route`, `duration_ms`, `status`)." (required)
- debugging: `debugging-117`: "**Include context:** Directory, cwd, environment variables, timestamps" (required)

**observability and using-97: the Trigger Map row restates the description**

Source: `pairs/observability-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- observability: `observability-T`: "Use when adding a request handler, RPC, or background job that will run in production; adding tracing, metrics, or structured-log calls; or making cross-process diagnosability decisions" (trigger)
- using-97: `using-97-14`: `observability` — "Adding a request handler, RPC, or background job that will run in production; adding tracing, metrics, or structured-log calls; or making cross-process diagnosability decisions" (required)

**observability and using-97: using-97 repeats the early-stage clause, once as a recommendation and once as a required rule**

Source: `pairs/observability-vs-using-97-findings.md` rows 2, 3, merged as one overlap.
- Row 2. Finding: overlap (whole).
  - observability: `observability-03`: "These checks matter most when adding a request handler, RPC, or background job that will run in production with users depending on diagnosability. In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended)
  - using-97: `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended), after the sentence "Production discipline — resilience patterns, observability, deploy hygiene, security boundaries — matters most when code reaches real users." (no list row)
- Row 3. Finding: overlap (partial: production discipline is relaxed for code whose architecture is not settled); strength mismatch (recommended "prefer" vs required "Don't").
  - observability: `observability-03`: same (recommended)
    - `observability-03` as row 2 quotes it: `observability-03`: "These checks matter most when adding a request handler, RPC, or background job that will run in production with users depending on diagnosability. In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended)
  - using-97: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)

### build-tooling

**build-tooling and refactor: a running production server is not patched in place**

Source: `pairs/build-tooling-vs-refactor-findings.md` row 1. Finding: overlap (partial: a running production server is not patched in place; the change ships through the normal release path).
- build-tooling: `build-tooling-96`: ""I'll patch the running prod box — faster than cutting a new release." → … Roll forward to a new release; do not edit the running one." (required); `build-tooling-156`: "If a release is broken, roll forward to a new release; do not edit the running one." (required)
- refactor: `refactor-50`: "'I can patch it directly on the staging/production server, just this once.' … No. Refactors flow through your normal commit → test → review → deploy path." (required); `refactor-81`: "Refactors and bug fixes belong on a branch in source control, not as a hot patch on a staging or production server." (required)

**build-tooling and refactor: work is split into small commits of one change each**

Source: `pairs/build-tooling-vs-refactor-findings.md` row 2. Finding: overlap (partial: work is split into small commits of one change each).
- build-tooling: `build-tooling-30`: "Each commit should isolate one logical change" (unclear); `build-tooling-94`: "… One commit per logical change, with a message that names the intent, is the contract." (required)
- refactor: `refactor-34`: "Refactor in **many small commits, not one massive change.**" (required)

**build-tooling and refactor: every commit leaves the project building**

Source: `pairs/build-tooling-vs-refactor-findings.md` row 3. Finding: overlap (partial: every commit leaves the project building).
- build-tooling: `build-tooling-140`: "[Spinellis's three operating rules:] … and never commit code that breaks the build." (required); `build-tooling-32`: "[Each commit should] … and not break the build." (unclear)
- refactor: `refactor-64`: "Each commit on the branch keeps the tests green (you can revert any single commit and the project still builds)." (required)

**build-tooling and refactor: no dead code and no commented-out blocks are left behind**

Source: `pairs/build-tooling-vs-refactor-findings.md` row 4. Finding: overlap (partial: no dead code or commented-out blocks are left behind).
- build-tooling: `build-tooling-37`: "delete dead branches" (required); `build-tooling-142`: "fearless changes (no commented-out "just in case" blocks)" (unclear)
- refactor: `refactor-63`: "No file you touched is left in a half-refactored state — no dead code, no commented-out blocks, no `TODO: finish this`." (required)

**build-tooling and self-review: one logical change per commit**

Source: `pairs/build-tooling-vs-self-review-findings.md` row 1. Finding: overlap (partial: one logical change per commit).
- build-tooling: `build-tooling-30`: "Each commit should isolate one logical change" (unclear); `build-tooling-94`: ""`fix bug` is a fine commit message — git blame will explain it." → … One commit per logical change, with a message that names the intent, is the contract." (required)
- self-review: `self-review-30`: "**Know what your next commit is.** State, in one sentence, what this commit does." (required); `self-review-31`: "If the sentence contains "and also" or "various", the commit is two commits. Split it." (required)

**build-tooling and self-review: new warnings and lint errors are not left for later**

Source: `pairs/build-tooling-vs-self-review-findings.md` row 2. Finding: overlap (partial: new warnings and lint errors are not left for later).
- build-tooling: `build-tooling-112`: "Break the build on violations, because a warning nobody must address is a warning nobody will." (required); `build-tooling-69`: "… and break the build when violated." (required)
- self-review: `self-review-35`: "**Clean the build before you leave it.** New compiler warnings, lint errors, or deprecation notices introduced by this change get fixed now, not later." (required); `self-review-53`: ""There are a few new warnings, but the build still passes." … Fix warnings as they appear, not in a future cleanup pass." (required)

**build-tooling and self-review: a warning class that does not fit is turned off in shared configuration, not ignored**

Source: `pairs/build-tooling-vs-self-review-findings.md` row 3. Finding: overlap (partial: a warning class that does not fit the project is turned off in the shared configuration, not ignored).
- build-tooling: `build-tooling-73`: "configure it to your project's signal/noise tolerance" (required)
- self-review: `self-review-80`: "If a class of warning genuinely doesn't apply …, change the team's warning policy explicitly so the suppression is visible." (unclear)

**build-tooling and self-review: tools, not people, check coding conventions**

Source: `pairs/build-tooling-vs-self-review-findings.md` row 4. Finding: overlap (partial: coding conventions are checked by tools, not by people).
- build-tooling: `build-tooling-67`: "**Automate the coding standard; do not rely on humans to follow it.**" (required)
- self-review: `self-review-74`: "… Coding conventions get checked by tools, so formatting never comes up in review." (unclear)

**build-tooling and self-review: a credential hard-coded in source or a config file is a defect**

Source: `pairs/build-tooling-vs-self-review-findings.md` row 5. Finding: overlap (partial: a credential hard-coded in source or a config file is a defect).
- build-tooling: `build-tooling-95`: ""I'll hardcode the staging API key in the config file — easy to swap later." → … Push every per-deploy value out into env vars or a secrets manager." (required); `build-tooling-152`: "Anything that varies between deploys — credentials, endpoints, feature flags, log levels, third-party API keys — lives in the environment (env vars, mounted files, a secrets manager), never in source." (required)
- self-review: `self-review-16`: "**Hardcoded credentials.** String literals that look like API keys, OAuth client secrets, database passwords, … — assigned to a variable, passed as an argument, or written into a config file." (required)

**build-tooling and debugging: a fix is not mixed with unrelated changes**

Source: `pairs/build-tooling-vs-debugging-findings.md` row 4. Finding: overlap (partial: a fix is not mixed with unrelated changes).
- build-tooling: `build-tooling-94`: "… One commit per logical change, with a message that names the intent, is the contract." (required)
- debugging: `debugging-49`: "ONE change at a time" (required); `debugging-51`: "No bundled refactoring" (required)

**build-tooling and using-97: the Trigger Map row restates the description**

Source: `pairs/build-tooling-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- build-tooling: `build-tooling-T`: "Use when authoring or changing build scripts, CI workflows, deploy pipelines, repo setup files, or evaluating a new tool/dependency for adoption into the project" (trigger)
- using-97: `using-97-15`: `build-deploy-and-tooling` — "Authoring/changing build scripts, CI config, deploy pipelines, repo setup, or evaluating a new tool/dependency for adoption" (required)

**build-tooling and using-97: using-97 repeats the early-stage clause, once as a recommendation and once as a required rule**

Source: `pairs/build-tooling-vs-using-97-findings.md` rows 2, 3, merged as one overlap.
- Row 2. Finding: overlap (whole).
  - build-tooling: `build-tooling-08`: "In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works." (recommended)
  - using-97: `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended), after the sentence "Production discipline — resilience patterns, observability, deploy hygiene, security boundaries — matters most when code reaches real users." (no list row)
- Row 3. Finding: overlap (partial: production discipline is relaxed for code whose architecture is not settled); strength mismatch (recommended "prefer" vs required "Don't").
  - build-tooling: `build-tooling-08` (as row 2)
    - `build-tooling-08` as row 2 quotes it: `build-tooling-08`: "In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works." (recommended)
  - using-97: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)

**build-tooling and using-97: a hard-coded credential is a defect**

Source: `pairs/build-tooling-vs-using-97-findings.md` row 6. Finding: overlap (partial: a hard-coded credential is a defect).
- build-tooling: `build-tooling-95`: ""I'll hardcode the staging API key in the config file — easy to swap later." → … Push every per-deploy value out into env vars or a secrets manager." (required); `build-tooling-152`: "Anything that varies between deploys — credentials, … — lives in the environment …, never in source." (required)
- using-97: `using-97-24`: "and as you read, scan for unsafe code adjacent to your edit (hardcoded credentials, string-built SQL/shell, unsafe deserialization on untrusted input, swallowed exceptions)." (required)

**build-tooling and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/build-tooling-vs-using-sp-findings.md` row 2. Finding: overlap (partial: when unsure, invoke).
- build-tooling: `build-tooling-26`: "If you're not sure whether a change counts as "authoring infrastructure," **invoke anyway** …" (required)
- using-sp: `using-sp-02` (as row 1)
  - `using-sp-02` as row 1 quotes it: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

### refactor

**refactor and self-review: the change is described in one sentence without "and also", and work stops when it cannot be**

Source: `pairs/refactor-vs-self-review-findings.md` rows 2, 8, merged as one overlap.
- Row 2. Finding: overlap (partial: the change is stated in one sentence, and a change that cannot be stated is not carried on as it is).
  - refactor: `refactor-29`: "**State the goal in one sentence.** 'I am restructuring X so that Y.'" (required); `refactor-30`: "If you can't write that sentence, you don't have a refactor — you have a wish. Stop. Talk to the user." (required)
  - self-review: `self-review-30`: "**Know what your next commit is.** State, in one sentence, what this commit does." (required); `self-review-32`: "If you cannot name a clear, bounded change, you are committing speculation — throw the speculative parts away and re-scope." (required)
- Row 8. Finding: overlap (partial: the finished change can be described without "and also").
  - refactor: `refactor-66`: "You can describe the change to the user in two sentences without saying 'and also.'" (required)
  - self-review: `self-review-61`: "The commit (or summary) can be described in one sentence with no "and also."" (required)

**refactor and self-review: a large change is split into smaller commits**

Source: `pairs/refactor-vs-self-review-findings.md` row 3. Finding: overlap (partial: a large change is split into smaller commits).
- refactor: `refactor-45`: "'I'll do it all in one big PR — easier to review.' … Many small commits keep tests green and changes reviewable." (required)
- self-review: `self-review-31`: "If the sentence contains "and also" or "various", the commit is two commits. Split it." (required); `self-review-51`: ""I'll squash this giant commit and figure out the message later." … Split it or throw the speculative parts away." (required)

**refactor and self-review: work that will not reach a commit point soon is restarted smaller**

Source: `pairs/refactor-vs-self-review-findings.md` row 4. Finding: overlap (partial: work that will not reach a commit point soon is restarted smaller).
- refactor: `refactor-36`: "If your plan starts with 'first I'll rip out X and then over the next hour I'll …', you're doing it wrong — restart with a smaller first step." (required)
- self-review: `self-review-82`: "The heuristic: if you can't commit in roughly two hours, you don't have a task — you have speculation. Throw the changes away, define a real task with what you've learned. …" (unclear)

**refactor and self-review: a failing test is not written off as flaky; the agent's own change is suspected first**

Source: `pairs/refactor-vs-self-review-findings.md` row 5. Finding: overlap (partial: a failing test is not written off as flaky; the agent's own change is suspected first).
- refactor: `refactor-51`: "'The tests are failing but it's just flaky — I'll keep going.' … Stop, investigate, fix or revert. Don't push through." (required)
- self-review: `self-review-27`: "**Suspect your own code first.** Before you blame the framework, the library, or the flaky test, assume the bug is yours." (required)

**refactor and self-review: problems outside the scope are written down for the user, not fixed in the change**

Source: `pairs/refactor-vs-self-review-findings.md` row 6. Finding: overlap (partial: problems found outside the scope are written down for the user, not fixed in the change).
- refactor: `refactor-48`: "'I'll fix everything I see while I'm in there.' … Bounded improvement only." (required); `refactor-49`: "Write the rest down for later." (required); `refactor-65`: "If you found tangled spots outside your scope, they are written down (issue, todo, note to the user) — not silently expanded into the PR." (required)
- self-review: `self-review-23`: "When you find one of these in the surrounding code (not in your diff), **surface it in your summary to the user**" (required); `self-review-24`: "**do not silently rewrite the file outside the scope you were asked to change.**" (required)

**refactor and recv-review: before existing code is replaced, find out why it is the way it is**

Source: `pairs/refactor-vs-recv-review-findings.md` row 2. Finding: overlap (partial: before existing code is replaced, find out why it is the way it is).
- refactor: `refactor-24`: "**Read the existing code.** Read it through once. Then read it again." (required); `refactor-43`: "'I'll just rewrite this from scratch — it'll be faster.' … Throwing away tested, battle-hardened code throws away every bug fix and edge case it absorbed." (required)
- recv-review: `recv-review-28`: "3. Check: Reason for current implementation?" (required); `recv-review-48`: "Push back when: … - Legacy/compatibility reasons exist" (required)

**refactor and recv-review: one change at a time, with the tests run after each**

Source: `pairs/refactor-vs-recv-review-findings.md` row 3. Finding: overlap (partial: changes go in one at a time, with the tests run after each).
- refactor: `refactor-03`: "Take small steps." (required); `refactor-35`: "Each step must keep the tests green." (required)
- recv-review: `recv-review-10`: "IMPLEMENT: One item at a time" (required); `recv-review-11`: "IMPLEMENT: … test each" (required); `recv-review-42`: "3. Test each fix individually" (required)

**refactor and recv-review: nothing that worked before is broken at the end**

Source: `pairs/refactor-vs-recv-review-findings.md` row 4. Finding: overlap (partial: nothing that worked before is broken at the end).
- refactor: `refactor-60`: "All tests that passed before the refactor still pass." (required)
- recv-review: `recv-review-43`: "4. Verify no regressions" (required)

**refactor and debugging: a test that fails during the change is investigated before anything else**

Source: `pairs/refactor-vs-debugging-findings.md` row 2. Finding: overlap (partial: a test that fails during the change is investigated before anything else, not pushed past).
- refactor: `refactor-51`: "'The tests are failing but it's just flaky — I'll keep going.' … Stop, investigate, fix or revert. Don't push through." (required)
- debugging: `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required); `debugging-05`: "Use for ANY technical issue: - Test failures …" (required)

**refactor and debugging: one small change at a time, so each can be checked on its own**

Source: `pairs/refactor-vs-debugging-findings.md` row 3. Finding: overlap (partial: one small change at a time, so each can be checked on its own).
- refactor: `refactor-03`: "Take small steps." (required); `refactor-71`: "Make many small changes rather than one large change so each step is verifiable and revertable" (required)
- debugging: `debugging-34`: "Make the SMALLEST possible change to test hypothesis" (required); `debugging-49`: "ONE change at a time" (required)

**refactor and debugging: the test is written first, under the same outside TDD skill**

Source: `pairs/refactor-vs-debugging-findings.md` row 4. Finding: overlap (partial: the test is written first, under the same outside TDD skill).
- refactor: `refactor-61`: "Any new behavior or new edge case has a new test" (required); `refactor-62`: "(write it under TDD per `superpowers/test-driven-development`)" (required)
- debugging: `debugging-46`: "MUST have before fixing" (required), said of `debugging-44` "**Create Failing Test Case**"; `debugging-47`: "Use the `superpowers:test-driven-development` skill for writing proper failing tests" (required)

**refactor and using-97: the Trigger Map row restates the description**

Source: `pairs/refactor-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- refactor: `refactor-T`: "Use when about to refactor, restructure, rename across files, or "clean up" existing code" (trigger)
- using-97: `using-97-08`: `before-you-refactor` — "About to refactor, restructure, rename across files, or "clean up" existing code" (required)

**refactor and using-97: a small or concrete clean-up is no reason to skip the skill**

Source: `pairs/refactor-vs-using-97-findings.md` row 3. Finding: overlap (partial: a small or concrete clean-up is no reason to skip the skill).
- refactor: `refactor-47`: "'It's just a small cleanup, no need for a checklist.' … Run the checklist." (required)
- using-97: `using-97-34` (as row 2); `using-97-35`: "The user gave me a concrete file or function — I should just go edit it." → "Action-target prompts are the most common trigger, not an excuse to skip. Invoke first, then act." (required)
  - `using-97-34` as row 2 quotes it: `using-97-34`: "This change is small enough that I'll just do it." → "Small changes are exactly where the discipline pays off. Invoke." (required)

**refactor and using-97: when unsure whether the trigger fits, invoke**

Source: `pairs/refactor-vs-using-97-findings.md` row 4. Finding: overlap (partial: when unsure whether the trigger fits, invoke).
- refactor: `refactor-21`: "If you're not sure whether a change counts as a refactor, **invoke anyway**" (required)
- using-97: `using-97-37`: "The trigger almost matches but not quite." → "Almost-matches are the easiest to rationalize past. Invoke; the skill will tell you if it doesn't apply." (required)

**refactor and using-97: the code is read before it is edited**

Source: `pairs/refactor-vs-using-97-findings.md` row 7. Finding: overlap (partial: the code is read before it is edited).
- refactor: `refactor-24`: "**Read the existing code.** Read it through once. Then read it again." (required)
- using-97: `using-97-23`: "Before editing a file you haven't read this session, read it first" (required)

**refactor and using-97: problems outside the scope go to the user, not into the change**

Source: `pairs/refactor-vs-using-97-findings.md` row 8. Finding: overlap (partial: problems found outside the scope go to the user, not into the change).
- refactor: `refactor-49`: "Write the rest down for later." (required); `refactor-65`: "If you found tangled spots outside your scope, they are written down (issue, todo, note to the user) — not silently expanded into the PR." (required)
- using-97: `using-97-25`: "If you find one, surface it in your summary to the user; do not silently rewrite outside scope." (required)

**refactor and using-sp: a task that seems too small still gets the skill**

Source: `pairs/refactor-vs-using-sp-findings.md` row 2. Finding: overlap (partial: a task that seems too small for the skill still gets it).
- refactor: `refactor-47`: "'It's just a small cleanup, no need for a checklist.' … Run the checklist." (required)
- using-sp: `using-sp-21` (as row 1)
  - `using-sp-21` as row 1 quotes it: `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)

**refactor and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/refactor-vs-using-sp-findings.md` row 3. Finding: overlap (partial: when unsure, invoke).
- refactor: `refactor-21`: "If you're not sure whether a change counts as a refactor, **invoke anyway**" (required)
- using-sp: `using-sp-02` (as row 1)
  - `using-sp-02` as row 1 quotes it: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

**refactor and using-sp: the skill's steps are not skipped**

Source: `pairs/refactor-vs-using-sp-findings.md` row 4. Finding: overlap (partial: the skill's steps are not skipped).
- refactor: `refactor-06`: "Don't skip steps." (required)
- using-sp: `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)

### self-review

**self-review and debugging: an outside cause is concluded only after the code itself is ruled out**

Source: `pairs/self-review-vs-debugging-findings.md` row 1. Finding: overlap (partial: an external cause is concluded only after investigation has ruled out the code itself).
- self-review: `self-review-27`: "**Suspect your own code first.** Before you blame the framework, the library, or the flaky test, assume the bug is yours." (required); `self-review-29`: "Reach for "compiler bug" only after you have ruled out yours." (required); `self-review-58`: "You ruled out your own code as the source of any unresolved oddness before blaming external systems." (required)
- debugging: `debugging-90`: "If systematic investigation reveals issue is truly environmental, timing-dependent, or external: 1. You've completed the process 2. Document what you investigated" (required); `debugging-93`: "**But:** 95% of "no root cause" cases are incomplete investigation." (unclear)

**self-review and debugging: the failing input is followed through the code and its assumptions are checked**

Source: `pairs/self-review-vs-debugging-findings.md` row 2. Finding: overlap (partial: the failing input is followed through the code and the code's assumptions are checked).
- self-review: `self-review-28`: "Walk the code path with the failing input in mind; confirm assumptions about types, ordering, null cases, and shared state." (required)
- debugging: `debugging-21`: "**Quick version:** - Where does bad value originate? - What called this with bad value? - Keep tracing up until you find the source" (required); `debugging-30`: "**Understand Dependencies** … - What assumptions does it make?" (required)

**self-review and debugging: the failing part is isolated and the suspect code is put under a test**

Source: `pairs/self-review-vs-debugging-findings.md` row 3. Finding: overlap (partial: the failing part is isolated and the suspect code is put under a test).
- self-review: `self-review-69`: "The remedy is plain debugging discipline: isolate the failing path, stub external calls, surround the suspect code with tests, check calling conventions and library versions, explain the problem out loud to someone else, and watch for the classics — stack corruption, type mismatches, multi-threaded races." (unclear)
- debugging: `debugging-19`: "Run once to gather evidence showing WHERE it breaks THEN analyze evidence to identify failing component THEN investigate that specific component" (required); `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required); `debugging-46`: "MUST have before fixing" (required)

**self-review and debugging: a bug that cannot be reproduced calls for more data, not a guess**

Source: `pairs/self-review-vs-debugging-findings.md` row 4. Finding: overlap (partial: a bug that cannot be reproduced calls for more data on the exact steps, not a guess).
- self-review: `self-review-70`: "When someone reports a bug you can't reproduce, go watch them; they are often doing the steps in a different order." (unclear)
- debugging: `debugging-15`: "If not reproducible → gather more data, don't guess" (required); `debugging-14`: "**Reproduce Consistently** - Can you trigger it reliably? - What are the exact steps? …" (required)

**self-review and debugging: a fix does not ship together with unrelated changes**

Source: `pairs/self-review-vs-debugging-findings.md` row 6. Finding: overlap (partial: a fix does not ship together with unrelated changes).
- self-review: `self-review-31`: "If the sentence contains "and also" or "various", the commit is two commits. Split it." (required)
- debugging: `debugging-49`: "ONE change at a time" (required); `debugging-50`: "No "while I'm here" improvements" (required); `debugging-51`: "No bundled refactoring" (required)

**self-review and debugging: code beside the change that the task did not ask about is left alone**

Source: `pairs/self-review-vs-debugging-findings.md` row 7. Finding: overlap (partial: code beside the change that the task did not ask about is left as it is).
- self-review: `self-review-24`: "**do not silently rewrite the file outside the scope you were asked to change.**" (required)
- debugging: `debugging-50`: "No "while I'm here" improvements" (required)

**self-review and cq-review: the change is read as a new reader would read it**

Source: `pairs/self-review-vs-cq-review-findings.md` row 3. Finding: overlap (partial: the change is read as a new reader would, without the author's context).
- self-review: `self-review-13`: "**Re-read the diff as a stranger** … Open the diff fresh and read it top to bottom without context." (required)
- cq-review: `cq-review-23`: "Start a reviewer with a fresh context and give it reviewer-brief.md filled in with that input. A fresh context means the reviewer receives only the brief, not this conversation" (required); `cq-review-54`: "Judge the code as a new reader would." (required)

**self-review and using-97: the Trigger Map row restates most of the description**

Source: `pairs/self-review-vs-using-97-findings.md` row 1. Finding: overlap (partial: about to commit, finish a task, open a PR or summarize work, or asked for a review).
- self-review: `self-review-T`: "Use when about to commit, finish a task, open a PR, summarize work for the user, or when the user asks for a review or summary — NOT just on autonomous commits, which are rare in OpenCode usage" (trigger)
- using-97: `using-97-11`: `pre-commit-self-review` — "About to commit, finish a task, open a PR, summarize work, or when asked for a review or hand-off" (required)

**self-review and using-97: a small change is no reason to skip the skill**

Source: `pairs/self-review-vs-using-97-findings.md` row 3. Finding: overlap (partial: a small change is no reason to skip the skill).
- self-review: `self-review-11`: "If the change is small but introduces real logic, **invoke anyway** — the checklist is short." (required)
- using-97: `using-97-34`: ""This change is small enough that I'll just do it." → "Small changes are exactly where the discipline pays off. Invoke."" (required)

**self-review and using-97: using-97 repeats the scan for unsafe code beside the edit and the rule to report, not rewrite, what it finds**

Source: `pairs/self-review-vs-using-97-findings.md` rows 4, 5, merged as one overlap.
- Row 4. Finding: overlap (partial: code next to the edit is scanned for hardcoded credentials, string-built SQL or shell commands, unsafe deserialization and swallowed exceptions).
  - self-review: `self-review-15`: "read the **20 lines above and below each hunk** in every touched file and look for these six unsafe patterns in the surrounding code, whether or not your change introduced them" (required); `self-review-16` to `-19`: "Hardcoded credentials", "String-built SQL, LDAP, or shell commands", "Unsafe deserialization on untrusted input", "Swallowed exceptions" (required)
  - using-97: `using-97-24`: "and as you read, scan for unsafe code adjacent to your edit (hardcoded credentials, string-built SQL/shell, unsafe deserialization on untrusted input, swallowed exceptions)." (required)
- Row 5. Finding: overlap (whole).
  - self-review: `self-review-23`: "When you find one of these in the surrounding code (not in your diff), **surface it in your summary to the user**" (required); `self-review-24`: "**do not silently rewrite the file outside the scope you were asked to change.**" (required)
  - using-97: `using-97-25`: "If you find one, surface it in your summary to the user; do not silently rewrite outside scope." (required)

**self-review and using-97: whether the change works is a separate gate from the self-review**

Source: `pairs/self-review-vs-using-97-findings.md` row 8. Finding: overlap (partial: whether the change works is a separate gate from the self-review).
- self-review: `self-review-48`: ""It works on my machine — shipping it." … Re-read the diff as a stranger before claiming done." (required)
- using-97: `using-97-19`: "**Process and methodology skills run before content skills.** … A verification skill decides whether the work is done; `97/pre-commit-self-review` decides whether it was well-considered." (required)

**self-review and using-sp: a small change is no reason to skip the skill**

Source: `pairs/self-review-vs-using-sp-findings.md` row 2. Finding: overlap (partial: a small change is no reason to skip the skill).
- self-review: `self-review-11`: "If the change is small but introduces real logic, **invoke anyway** — the checklist is short." (required)
- using-sp: `using-sp-21` (as row 1)
  - `using-sp-21` as row 1 quotes it: `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)

### recv-review

**recv-review and debugging: nothing is changed on a first reading; the problem is checked against the code first**

Source: `pairs/recv-review-vs-debugging-findings.md` row 2. Finding: overlap (partial: nothing is changed on a first reading; the problem is checked against the code first).
- recv-review: `recv-review-02`: "Verify before implementing." (required); `recv-review-69`: Mistake "Blind implementation" — Fix "Verify against codebase first" (required); `recv-review-14`: "NEVER: … "Let me implement that now" (before verification)" (required)
- debugging: `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required); `debugging-65`: "If you catch yourself thinking: … - "It's probably X, let me fix that" … **ALL of these mean: STOP. Return to Phase 1.**" (required)

**recv-review and debugging: changes go in one at a time, each checked before the next**

Source: `pairs/recv-review-vs-debugging-findings.md` row 3. Finding: overlap (partial: changes go in one at a time, each checked before the next).
- recv-review: `recv-review-10`: "IMPLEMENT: One item at a time" (required); `recv-review-11`: "IMPLEMENT: … test each" (required); `recv-review-70`: Mistake "Batch without testing" — Fix "One at a time, test each" (required)
- debugging: `debugging-49`: "ONE change at a time" (required); `debugging-36`: "Don't fix multiple things at once" (required); `debugging-63`: "If you catch yourself thinking: … - "Add multiple changes, run tests" … **ALL of these mean: STOP. Return to Phase 1.**" (required)

**recv-review and debugging: after a change, the other tests are checked for breakage**

Source: `pairs/recv-review-vs-debugging-findings.md` row 4. Finding: overlap (partial: after the change, the other tests are checked for breakage).
- recv-review: `recv-review-43`: "4. Verify no regressions" (required)
- debugging: `debugging-52`: "**Verify Fix** - Test passes now? - No other tests broken? - Issue actually resolved?" (required)

**recv-review and debugging: what is not understood is said and asked about, and nothing is changed on a guess**

Source: `pairs/recv-review-vs-debugging-findings.md` row 6. Finding: overlap (partial: what is not understood is said and asked about, and nothing is changed on a guess).
- recv-review: `recv-review-03`: "Ask before assuming." (required); `recv-review-19`: "IF any item is unclear: STOP - do not implement anything yet" (required); `recv-review-20`: "ASK for clarification on unclear items" (required)
- debugging: `debugging-39`: "**When You Don't Know** - Say "I don't understand X"" (required); `debugging-40`: "Don't pretend to know" (required); `debugging-41`: "Ask for help" (required); `debugging-66`: "If you catch yourself thinking: … - "I don't fully understand but this might work" … **ALL of these mean: STOP. Return to Phase 1.**" (required)

**recv-review and debugging: an architectural question goes to the human partner before more changes**

Source: `pairs/recv-review-vs-debugging-findings.md` row 8. Finding: overlap (partial: an architectural question goes to the human partner before more changes are made).
- recv-review: `recv-review-53`: "How to push back: … - Involve your human partner if architectural" (required); `recv-review-33`: "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" (required)
- debugging: `debugging-60`: "**Discuss with your human partner before attempting more fixes**" (required); `debugging-57`: "DON'T attempt Fix #4 without architectural discussion" (required)

**recv-review and cq-review: each finding is judged before it is acted on, and fixed when it is right**

Source: `pairs/recv-review-vs-cq-review-findings.md` row 2. Finding: overlap (partial: each finding is judged before it is acted on, and fixed when it is right).
- recv-review: `recv-review-07`: "VERIFY: Check against codebase reality" (required); `recv-review-08`: "EVALUATE: Technically sound for THIS codebase?" (required)
- cq-review: `cq-review-33`: "Triage every finding" (required); `cq-review-34`: "Fix it when it has one correct resolution consistent with the agreed design, for example an unused parameter, a field named by its type instead of what it holds, or a duplicated error message." (required)

**recv-review and cq-review: a finding that would change the architecture or an agreed decision goes to the user**

Source: `pairs/recv-review-vs-cq-review-findings.md` row 3. Finding: overlap (partial: a finding that would change the architecture or depart from what the user agreed goes to the user instead of being implemented).
- recv-review: `recv-review-33`: "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" (required); `recv-review-49`: "Push back when: … - Conflicts with your human partner's architectural decisions" (required); `recv-review-53`: "How to push back: … - Involve your human partner if architectural" (required)
- cq-review: `cq-review-35`: "List it for a decision when resolving it means choosing between designs, moving a class or layer boundary, adding or removing an abstraction, changing behavior, or departing from a signed-off spec or plan." (required)

**recv-review and cq-review: a wrong finding is refused with a technical reason**

Source: `pairs/recv-review-vs-cq-review-findings.md` row 4. Finding: overlap (partial: a wrong finding is refused with a technical reason).
- recv-review: `recv-review-31`: "IF suggestion seems wrong: Push back with technical reasoning" (required); `recv-review-50`: "How to push back: - Use technical reasoning, not defensiveness" (required)
- cq-review: `cq-review-36`: "Decline it only when it is wrong, with a one-line reason." (required); `cq-review-46`: "Declined: the finding and why it is wrong." (required)

**recv-review and cq-review: tests are run after the review's fixes**

Source: `pairs/recv-review-vs-cq-review-findings.md` row 7. Finding: overlap (partial: tests are run after the review's fixes).
- recv-review: `recv-review-42`: "3. Test each fix individually" (required); `recv-review-43`: "4. Verify no regressions" (required)
- cq-review: `cq-review-38`: "Re-run the builds and tests that cover the fixed code." (required)

**recv-review and plan-review: a change against a decision the user already made goes to the user**

Source: `pairs/recv-review-vs-plan-review-findings.md` row 1. Finding: overlap (partial: a change that would go against a decision the user already made is taken to the user, not made).
- recv-review: `recv-review-33`: "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" (required)
- plan-review: `plan-review-10`: "Do not resolve issues that need a decision: a choice between behaviors, a scope change, a conflict between two agreed decisions, or a plan that diverges from its signed-off spec." (required); `plan-review-11`: "List them instead." (required)

### debugging

**debugging and cq-review: a change to the architecture is put to the user**

Source: `pairs/debugging-vs-cq-review-findings.md` row 5. Finding: overlap (partial: a change to the architecture is put to the user rather than made by the agent).
- debugging: `debugging-59`: "**STOP and question fundamentals:** … - Should we refactor architecture vs. continue fixing symptoms?" (required); `debugging-60`: "**Discuss with your human partner before attempting more fixes**" (required)
- cq-review: `cq-review-35`: "List it for a decision when resolving it means choosing between designs, moving a class or layer boundary, adding or removing an abstraction, changing behavior, or departing from a signed-off spec or plan." (required); `cq-review-45`: "Needs your decision: the question, the options, and a recommendation." (required)

**debugging and using-97: code beside the change that the task did not ask about is left alone**

Source: `pairs/debugging-vs-using-97-findings.md` row 3. Finding: overlap (partial: code beside the change that the task did not ask about is left as it is).
- debugging: `debugging-50`: "No "while I'm here" improvements" (required)
- using-97: `using-97-25`: "If you find one, surface it in your summary to the user; do not silently rewrite outside scope." (required)

**debugging and using-sp: the process is followed as written**

Source: `pairs/debugging-vs-using-sp-findings.md` row 2. Finding: overlap (partial: debugging's process is followed as written, not reinterpreted).
- debugging: `debugging-02`: "**Violating the letter of this process is violating the spirit of debugging.**" (unclear)
- using-sp: `using-sp-07`: "…and follow the skill exactly." (required)

**debugging and using-sp: a task that looks simple is no reason to skip the skill**

Source: `pairs/debugging-vs-using-sp-findings.md` row 3. Finding: overlap (partial: a task that looks simple is no reason to skip the skill).
- debugging: `debugging-07`: "**Don't skip when:** - Issue seems simple (simple bugs have root causes too) - You're in a hurry (rushing guarantees rework) - Manager wants it fixed NOW (systematic is faster than thrashing)" (required); `debugging-78`: ""Issue is simple, don't need process" \| Simple issues have root causes too. Process is fast for simple bugs." (unclear)
- using-sp: `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)

### cq-review

**cq-review and plan-review: the same triage: fix an issue with one correct resolution, list one that needs a decision**

Source: `pairs/cq-review-vs-plan-review-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: the reviewing agent fixes each issue that has one correct resolution consistent with what was already agreed).
  - cq-review: `cq-review-34`: "Fix it when it has one correct resolution consistent with the agreed design, for example an unused parameter, a field named by its type instead of what it holds, or a duplicated error message." (required)
  - plan-review: `plan-review-09`: "Fix each issue that has one correct resolution consistent with the agreed decisions." (required)
- Row 2. Finding: overlap (partial: an issue whose resolution needs a choice, or departs from a signed-off spec, is listed for the user instead of resolved).
  - cq-review: `cq-review-35`: "List it for a decision when resolving it means choosing between designs, moving a class or layer boundary, adding or removing an abstraction, changing behavior, or departing from a signed-off spec or plan." (required)
  - plan-review: `plan-review-10`: "Do not resolve issues that need a decision: a choice between behaviors, a scope change, a conflict between two agreed decisions, or a plan that diverges from its signed-off spec." (required); `plan-review-11`: "List them instead." (required)

**cq-review and plan-review: the same short report: Fixed, Needs your decision, Clean**

Source: `pairs/cq-review-vs-plan-review-findings.md` rows 3, 4, 5, 6, merged as one overlap.
- Row 3. Finding: overlap (whole).
  - cq-review: `cq-review-43`: "Keep the report short" (required)
  - plan-review: `plan-review-30`: "Keep the report short" (required)
- Row 4. Finding: overlap (whole).
  - cq-review: `cq-review-44`: "Fixed: one line per fix." (required)
  - plan-review: `plan-review-31`: "Fixed: one line per fix." (required)
- Row 5. Finding: overlap (whole).
  - cq-review: `cq-review-45`: "Needs your decision: the question, the options, and a recommendation." (required)
  - plan-review: `plan-review-32`: "Needs your decision: the question, the options, and a recommendation." (required)
- Row 6. Finding: overlap (partial: the report names what was examined and found nothing).
  - cq-review: `cq-review-47`: "Clean: the areas the reviewer found nothing in." (required)
  - plan-review: `plan-review-33`: "Clean: the checks that found nothing." (required)

**cq-review and plan-review: the review's report goes into the hand-off to the user**

Source: `pairs/cq-review-vs-plan-review-findings.md` row 7. Finding: overlap (partial: the review's report goes into the message that hands the work to the user).
- cq-review: `cq-review-49`: "Include the report in the completion report." (required)
- plan-review: `plan-review-34`: "When the review runs as part of a sign-off request, include the report in that request." (required)

**cq-review and plan-review: anything beyond the reviewed object is read only to check one point**

Source: `pairs/cq-review-vs-plan-review-findings.md` row 8. Finding: overlap (partial: anything beyond the object under review is read only to check one specific point).
- cq-review: `cq-review-63`: "Read other files only to check a specific suspicion, for example that an existing class already owns a responsibility the change adds again." (required)
- plan-review: `plan-review-06`: "Read code only to verify a specific claim the document makes." (required)

**cq-review and plan-review: the review's own fixes are checked before the report**

Source: `pairs/cq-review-vs-plan-review-findings.md` row 9. Finding: overlap (partial: the review's own fixes are checked for new problems before the report).
- cq-review: `cq-review-38`: "Re-run the builds and tests that cover the fixed code." (required); `cq-review-39`: "If a fix itself moved a responsibility, review the fix again." (required)
- plan-review: `plan-review-12`: "Re-read the sections you changed to confirm the fixes did not introduce new contradictions or leftovers." (required)

**cq-review and using-sp: a Codex subagent is spawned the same way: clean context, explicit model and effort**

Source: `pairs/cq-review-vs-using-sp-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: a Codex subagent is spawned with `fork_turns: "none"` so it starts with a clean context).
  - cq-review: `cq-review-25`: "Codex: `spawn_agent` with `fork_turns` set to `"none"`." (required)
  - using-sp: `using-sp-34`: "**Spawning:** give children a clean context with `spawn_agent {fork_turns: "none"}`; the default `"all"` copies your entire transcript into the child." (required)
- Row 2. Finding: overlap (partial: in Codex the reviewer's spawn sets `model` and `reasoning_effort` explicitly).
  - cq-review: `cq-review-26`: "Give the reviewer the same model and reasoning effort as this session." (required); `cq-review-27`: "In Codex, pass `model` and `reasoning_effort` explicitly, because an isolated spawn otherwise falls back to the configured subagent default." (required)
  - using-sp: `using-sp-47`: "Every `spawn_agent` you issue … sets `model` AND `reasoning_effort` explicitly, per the Model Selection rules of the skill you are executing. Setting `model` alone is a trap" (required)

**cq-review and using-sp: with no subagent tool, the agent does the delegated work itself**

Source: `pairs/cq-review-vs-using-sp-findings.md` row 5. Finding: overlap (partial: with no subagent tool, the agent does the delegated work in its own session instead of inventing a dispatch).
- cq-review: `cq-review-29`: "If no subagent can be started, follow the brief yourself …" (required); `cq-review-30`: "… and say in the report that the review was not independent." (required)
- using-sp: `using-sp-57`: "If no subagent tool is available, do not fabricate `Task` calls; execute sequentially in the current session or explain that the optional subagent capability is not installed." (required); `using-sp-72`: "If `delegate_task` is unavailable, do the work inline rather than inventing tool calls." (required); `using-sp-82`: "If no subagent tool is available, do the work inline rather than inventing tool calls." (required)

**cq-review and using-sp: the prompt template is filled in completely before it is passed on**

Source: `pairs/cq-review-vs-using-sp-findings.md` row 7. Finding: overlap (partial: the prompt template is filled in completely before it is passed to the subagent).
- cq-review: `cq-review-52`: "Fill in the bracketed input …" (required); `cq-review-53`: "… and pass everything below the line to the reviewer." (required)
- using-sp: `using-sp-81`: "Fill prompt templates (e.g., `implementer-prompt.md`, `task-reviewer-prompt.md`) before dispatching." (required); `using-sp-90`: "Fill all placeholders before passing the complete prompt to `invoke_agent`." (required)

### plan-review

**plan-review and using-97: the document is read before it is edited**

Source: `pairs/plan-review-vs-using-97-findings.md` row 4. Finding: overlap (partial: the document is read before plan-review edits it with its fixes).
- plan-review: `plan-review-04`: "Read the whole document." (required)
- using-97: `using-97-23`: "Before editing a file you haven't read this session, read it first" (required)

**plan-review and using-sp: none of the skill's checks is skipped**

Source: `pairs/plan-review-vs-using-sp-findings.md` row 2. Finding: overlap (partial: none of the skill's checks is skipped).
- plan-review: `plan-review-08` (as row 1)
  - `plan-review-08` as row 1 quotes it: `plan-review-08`: "Run every check below." (required)
- using-sp: `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)

### using-97

**using-97 and using-sp: the same invoke rule: a 1% match is enough, and the skill comes before any other action**

Source: `pairs/using-97-vs-using-sp-findings.md` rows 3, 5, merged as one overlap.
- Row 3. Finding: overlap (partial: a matching skill is invoked before any other action and before the reply).
  - using-97: `using-97-01`: "When a user message matches a row in the Trigger Map, you MUST invoke the named skill before taking any other tool action and before writing your reply." (required)
  - using-sp: `using-sp-04`: "**Invoke relevant or requested skills BEFORE any response or action** — including clarifying questions, exploring the codebase, or checking files. …" (required)
- Row 5. Finding: overlap (partial: a 1% match is enough to invoke, and the rule is not negotiable).
  - using-97: `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required); `using-sp-03`: "IF A SKILL APPLIES TO YOUR TASK, YOU DO NOT HAVE A CHOICE. YOU MUST USE IT. This is not negotiable. …" (required)

**using-97 and using-sp: a small or simple change is no reason to skip the skill**

Source: `pairs/using-97-vs-using-sp-findings.md` row 6. Finding: overlap (partial: a small or simple change is no reason to skip the skill).
- using-97: `using-97-04`: "The trigger fires on user words, not on file size or task complexity. …" (required); `using-97-34`: ""This change is small enough that I'll just do it." → "Small changes are exactly where the discipline pays off. Invoke."" (required)
- using-sp: `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)

**using-97 and using-sp: the urge to act at once is no reason to skip the skill check**

Source: `pairs/using-97-vs-using-sp-findings.md` row 7. Finding: overlap (partial: the urge to act on the request at once is no reason to act before the skill check).
- using-97: `using-97-06`: "Action-target prompts ("refactor file X", "clean up function Y", "write tests for Z") are the most common trigger and MUST NOT be treated as "just do it" requests." (required); `using-97-35`: ""The user gave me a concrete file or function — I should just go edit it." → "… Invoke first, then act."" (required)
- using-sp: `using-sp-22`: ""I'll just do this one thing first" — Check BEFORE doing anything." (required)

**using-97 and using-sp: the user's instruction files and direct requests rank above the skill's rules**

Source: `pairs/using-97-vs-using-sp-findings.md` row 9. Finding: overlap (partial: the user's instruction files and direct requests take precedence over the skill's rules).
- using-97: `using-97-18`: "Your human partner's instructions (CLAUDE.md, GEMINI.md, AGENTS.md, direct prompts) override everything below." (required)
- using-sp: `using-sp-26`: "User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior." (required)

**using-97 and using-sp: skills that set the approach run before skills that do the work**

Source: `pairs/using-97-vs-using-sp-findings.md` row 10. Finding: overlap (partial: skills that set the approach run before the skills that carry out the work).
- using-97: `using-97-19`: "**Process and methodology skills run before content skills.** … skills that decide *whether* and *how to approach* — debugging, verification, planning, TDD, brainstorming — run before 97. 97 skills decide *what makes the code good* once you're writing it." (required)
- using-sp: `using-sp-09`: "When multiple skills apply, process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. … the rule holds for any of them." (required)

**using-97 and using-sp: a bug goes first to systematic-debugging**

Source: `pairs/using-97-vs-using-sp-findings.md` row 12. Finding: overlap (partial: a bug goes first to systematic-debugging).
- using-97: `using-97-26`: "**When debugging, defer to a systematic-debugging skill if one is available.**" (required)
- using-sp: `using-sp-11`: ""Fix this bug" → superpowers:systematic-debugging first, then domain skills." (required)

**using-97 and using-sp: both Red Flags tables open with the same line: these thoughts mean STOP**

Source: `pairs/using-97-vs-using-sp-findings.md` row 16. Finding: overlap (partial: the listed thoughts mean stop before acting).
- using-97: `using-97-33`: "These thoughts mean STOP — invoke the matching skill instead of acting" (required)
- using-sp: `using-sp-12`: "These thoughts mean STOP—you're rationalizing" (required)

**using-97 and using-sp: already knowing the skill or its concept is no reason to skip it**

Source: `pairs/using-97-vs-using-sp-findings.md` rows 17, 18, merged as one overlap.
- Row 17. Finding: overlap (whole).
  - using-97: `using-97-36`: ""I don't need the skill — I already know this one." → "Skills evolve and the checklist matters. Invoke and read the current version."" (required)
  - using-sp: `using-sp-19`: ""I remember this skill" — Skills evolve. Read current version." (required)
- Row 18. Finding: overlap (partial: already knowing what the skill covers is no reason to skip invoking it).
  - using-97: `using-97-36` (as row 17)
    - `using-97-36` as row 17 quotes it: `using-97-36`: ""I don't need the skill — I already know this one." → "Skills evolve and the checklist matters. Invoke and read the current version."" (required)
  - using-sp: `using-sp-24`: ""I know what that means" — Knowing the concept ≠ using the skill. Invoke it." (required)

**using-97 and using-sp: invoke on a doubtful match, and drop the skill if it does not fit**

Source: `pairs/using-97-vs-using-sp-findings.md` row 19. Finding: overlap (partial: on a doubtful match, invoke, and drop the skill once loaded if it does not fit).
- using-97: `using-97-37`: ""The trigger almost matches but not quite." → "Almost-matches are the easiest to rationalize past. Invoke; the skill will tell you if it doesn't apply."" (required)
- using-sp: `using-sp-04`: "… If it turns out wrong for the situation, you don't have to use it." (required)

## Overlap with the instruction documents

In every entry the skill repeats, in whole or in part, what the document already says.

### clean-code

**clean-code and CLAUDE: clean-code copies the comment rules word for word: rare, simple language, at most two short sentences, no outside references**

Source: `pairs/clean-code-vs-CLAUDE-findings.md` rows 1, 2, 3, 4, merged as one overlap.
- Row 1. Finding: overlap (whole).
  - clean-code: `clean-code-38`: "House rule: comments are rare" (required)
  - CLAUDE: `CLAUDE-40`: "Comments are rare…" (required)
- Row 2. Finding: overlap (whole).
  - clean-code: `clean-code-39`: "House rule: comments are … phrased in simple language" (required)
  - CLAUDE: `CLAUDE-41`: "…phrased in simple language…" (required)
- Row 3. Finding: overlap (whole).
  - clean-code: `clean-code-40`: "House rule: comments are … at most two short sentences" (required)
  - CLAUDE: `CLAUDE-42`: "…and at most two short sentences." (required)
- Row 4. Finding: overlap (whole).
  - clean-code: `clean-code-41`: "never reference external documents, specs, calibration records, decision dates, or people — state the constraint itself, in place." (required)
  - CLAUDE: `CLAUDE-44`: "Never reference external documents, specs, calibration records, decision dates, or people — state the constraint itself, in place." (required)

**clean-code and CLAUDE: a comment only for what the code cannot convey**

Source: `pairs/clean-code-vs-CLAUDE-findings.md` row 5. Finding: overlap (partial: a comment only for what the code cannot convey).
- clean-code: `clean-code-36`: "**Comment only what the code cannot say.**" (required)
- CLAUDE: `CLAUDE-43`: "Write one only when the reader needs context that cannot be deduced from the code itself, or when the implementation is deliberately hacky or counterintuitive." (required)

**clean-code and CLAUDE: no comment that says what the code does**

Source: `pairs/clean-code-vs-CLAUDE-findings.md` row 6. Finding: overlap (partial: no comment that says what the code does).
- clean-code: `clean-code-42`: "*Check:* every comment in the hunk explains *why*, not *what*, in simple language, in at most two short sentences with no external references" (required)
- CLAUDE: `CLAUDE-45`: "Do not narrate what the code does, why a change is correct, or where a value came from." (required)

**clean-code and CLAUDE: the reason for a change stays out of comments**

Source: `pairs/clean-code-vs-CLAUDE-findings.md` row 7. Finding: overlap (partial: the reason for a change stays out of comments).
- clean-code: `clean-code-103`: "Explain a *change* in the version control message, not in the code." (required)
- CLAUDE: `CLAUDE-45`: "Do not narrate what the code does, why a change is correct, or where a value came from." (required)

**clean-code and CLAUDE: comments that add nothing are deleted**

Source: `pairs/clean-code-vs-CLAUDE-findings.md` row 8. Finding: overlap (partial: comments that add nothing are deleted).
- clean-code: `clean-code-43`: "comments that describe the code itself are deleted, and the underlying name or extraction is improved instead." (required)
- CLAUDE: `CLAUDE-46`: "When touching existing code that carries verbose comments, trimming or deleting them is part of the change." (required)

**clean-code and coding-quality: one responsibility per class, and no god classes**

Source: `pairs/clean-code-vs-coding-quality-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: one responsibility per class).
  - clean-code: `clean-code-24`: "**One reason to change per unit.** … a function, class, or module should have one reason to change." (unclear)
  - coding-quality: `coding-quality-05`: "A class should represent a single concept or action." (unclear)
- Row 2. Finding: overlap (partial: a class must not gather unrelated responsibilities).
  - clean-code: `clean-code-57`: "Every function on this class belongs together — they all touch `Order`." … "Ask what changes for what reason; if the answers differ, split." (required)
  - coding-quality: `coding-quality-06`: "Do not grow god classes." (required)

**clean-code and coding-quality: no duplicated logic**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: no duplicated logic).
- clean-code: `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** …" (required)
- coding-quality: `coding-quality-27`: "[No two classes should have …] and no two methods duplicate or overlapping logic." (unclear)

**clean-code and coding-quality: one source for repeated data, here error messages**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 7. Finding: overlap (partial: one source for repeated data, here error messages).
- clean-code: `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** … DRY applies to data, logic, and process." (required)
- coding-quality: `coding-quality-45`: "Do not duplicate error message strings. If two paths generate the same error message, get the message from a single location in the code." (required)

**clean-code and coding-quality: no abstraction that is not needed**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 8. Finding: overlap (partial: no abstraction that is not needed).
- clean-code: `clean-code-48`: "Don't invest in speculative parameters, configuration knobs, abstraction layers, or "extension points" for hypothetical future maintainers" (required)
- coding-quality: `coding-quality-13`: "Avoid over-engineering and abstractions that do not earn their cost." (required)

**clean-code and coding-quality: short parameter lists, with different limits**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 9. Finding: overlap (partial: keep parameter lists short).
- clean-code: `clean-code-83`: "Keep parameter lists short (≤4)." (required)
- coding-quality: `coding-quality-30`: "More than three parameters often signal missing structure, confused ownership, or weak boundaries. Look for the missing concept before adding another parameter." (required)

**clean-code and coding-quality: behavior sits with the state it governs, at different strengths**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 11. Finding: overlap (partial: behavior sits with the state it governs); strength mismatch (required vs "Prefer").
- clean-code: `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- coding-quality: `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)

**clean-code and coding-quality: callers cannot break a class's invariants, at different strengths**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 12. Finding: overlap (partial: no way for callers to break a class's invariants); strength mismatch ("Discourage" vs "must not").
- clean-code: `clean-code-86`: "Discourage setters that let callers break invariants." (unclear)
- coding-quality: `coding-quality-23`: "A class must not expose mutable state or mutable object references that let callers bypass its invariants." (required)

**clean-code and coding-quality: a small interface, at different strengths**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 13. Finding: overlap (partial: a small interface); strength mismatch (recommended vs required).
- clean-code: `clean-code-84`: "Narrow interfaces over wide ones." (recommended)
- coding-quality: `coding-quality-22`: "Keep APIs small, intention-revealing, and hard to call incorrectly." (required)

**clean-code and coding-quality: comments and doc blocks only for what the code cannot say**

Source: `pairs/clean-code-vs-coding-quality-findings.md` rows 17, 18, merged as one overlap.
- Row 17. Finding: overlap (partial: the same test, applied to doc blocks).
  - clean-code: `clean-code-36`: "**Comment only what the code cannot say.**" (required)
  - coding-quality: `coding-quality-53`: "Keep a doc block only where it records something the signature cannot: a non-obvious reason or constraint." (required)
- Row 18. Finding: overlap (partial: no comment that restates the code, here introductory doc blocks).
  - clean-code: `clean-code-63`: "Every comment in the diff says something the code cannot say (every comment that restates the code has been removed and the code improved instead)." (required)
  - coding-quality: `coding-quality-50`: "Do not emit introductory doc blocks on methods, classes, properties or enums — … This is a rule, not a preference." (required)

**clean-code and coding-quality: comments give the reason**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 19. Finding: overlap (partial: comments give the reason).
- clean-code: `clean-code-37`: "The legitimate space is *why this approach, not what it does*." (required)
- coding-quality: `coding-quality-54`: "Prefer moving that reason into the code as a why-comment at the place it applies." (recommended)

**clean-code and coding-quality: no speculative trade for performance**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 21. Finding: overlap (partial: no speculative trade for performance).
- clean-code: `clean-code-44`: "… Occasional duplication for a measured performance reason is fine; speculative duplication is not." (required)
- coding-quality: `coding-quality-48`: "but do not trade clarity for speculative micro-optimizations." (required)

**clean-code and coding-quality: code is written for the reader**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 22. Finding: overlap (partial: write for the reader).
- clean-code: `clean-code-01`: "Code is read far more often than it is written, so optimize the artifact for the next reader." (required)
- coding-quality: `coding-quality-38`: "Prefer code that a reader can understand quickly over clever compactness." (recommended)

### api-design

**api-design and coding-quality: an API is hard to call incorrectly**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 1. Finding: overlap (partial: an API is hard to call incorrectly).
- api-design: `api-design-01`: "The headline rule … governs everything else: **make interfaces easy to use correctly and hard to use incorrectly.**" (required)
- coding-quality: `coding-quality-22`: "Keep APIs small, intention-revealing, and hard to call incorrectly." (required)

**api-design and coding-quality: a small API surface, at different strengths**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 2. Finding: overlap (partial: a small API surface); strength mismatch ("prefer" vs required).
- api-design: `api-design-93`: "When designing an interface, prefer fewer / more-powerful methods that hide complexity over many / thin methods that expose it." (recommended)
- coding-quality: `coding-quality-22` (as row 1)
  - `coding-quality-22` as row 1 quotes it: `coding-quality-22`: "Keep APIs small, intention-revealing, and hard to call incorrectly." (required)

**api-design and coding-quality: behavior sits with the state it depends on, at different strengths**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: behavior sits with the state it depends on); strength mismatch (required vs "Prefer").
- api-design: `api-design-27`: "**Encapsulate behavior, not just state.**" (required)
- coding-quality: `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)

**api-design and coding-quality: no setter or mutable state that lets callers get around the type's rules**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: no setter or mutable state that lets callers bypass the type's rules).
- api-design: `api-design-49`: "I'll expose the field with a getter and setter — callers know what to do." → "You've pushed the business rule into every caller. Encapsulate the behavior on the type that owns the state." (required)
- coding-quality: `coding-quality-23`: "A class must not expose mutable state or mutable object references that let callers bypass its invariants." (required)

**api-design and coding-quality: polymorphism instead of branching on type, at different strengths**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 5. Finding: overlap (partial: polymorphism instead of branching on type); strength mismatch (required, with a named reason for any conditional, vs "Prefer").
- api-design: `api-design-43`: "**Reach for polymorphism before chains of `if`/`switch` on type tags.**" (required); `api-design-45`: "… default to polymorphism and justify the conditional." (required)
- coding-quality: `coding-quality-09`: "Prefer interfaces and capability-based polymorphism over logic that branches on type or kind - the behavior should live on the owning abstraction instead." (recommended)

**api-design and coding-quality: duplication stays until a shared abstraction is shown to fit, at different strengths**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: duplication stays until a shared abstraction is shown to fit); strength mismatch (required vs "Prefer" and "often better").
- api-design: `api-design-33`: "Localize first; extract only when a real shared concept emerges and you can name it in the domain." (required)
- coding-quality: `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended); `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)

**api-design and coding-quality: no shallow wrapper that only forwards**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 9. Finding: overlap (partial: no shallow wrapper that only forwards).
- api-design: `api-design-58`: "I'll add another thin method that just forwards to an internal." → "Shallow modules pay no abstraction tax. Make the module deep …" (required)
- coding-quality: `coding-quality-46`: "Avoid shallow constructor wrapper functions - initialize directly instead." (required)

**api-design and coding-quality: one concept per class or exported surface**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 10. Finding: overlap (partial: one concept per class or exported surface).
- api-design: `api-design-31`: "The exported surface should have one reason for callers to depend on it." (unclear)
- coding-quality: `coding-quality-05`: "A class should represent a single concept or action." (unclear); `coding-quality-06`: "Do not grow god classes." (required)

**api-design and coding-quality: no second concern is added to a class because it is convenient**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 11. Finding: overlap (partial: no second concern is added to an existing class because it is convenient).
- api-design: `api-design-57`: "This class is the right home for it — it's already imported here." → "Wedging a second concern onto a class … split it." (required)
- coding-quality: `coding-quality-17`: "Extend an existing layer, class, or method only when the new behavior fits its current responsibility or is a natural extension of it." (required); `coding-quality-25`: "Before adding behavior to an existing class or module, ask whether this behavior naturally extends the existing code's responsibilities." (required)

**api-design and coding-quality: types are designed so their users' tests can substitute them**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 12. Finding: overlap (partial: types are designed so that their users' tests can substitute them).
- api-design: `api-design-42`: "Treat testability as a design constraint." (required); `api-design-53`: "… Locked-down APIs are untestable for the code that uses them. …" (required)
- coding-quality: `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required)

### error-traps

**error-traps and CLAUDE: a performance result is checked by running the real thing**

Source: `pairs/error-traps-vs-CLAUDE-findings.md` row 3. Finding: overlap (partial: a performance result is checked by running the real thing, not by reasoning from the code).
- error-traps: `error-traps-94`: "**Limits & Performance:** … perf claims are measured, not reasoned." (required)
- CLAUDE: `CLAUDE-61`: "If the goal involves perceived UX, real app behavior, performance, media playback, layout, or other behavior not fully covered by tests, perform targeted manual QA in the actual app…" (required)

**error-traps and coding-quality: no error is silently ignored**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 1. Finding: overlap (partial: no error is silently ignored).
- error-traps: `error-traps-25`: "**Never write the empty `catch`.** …" (required); `error-traps-26`: "Same for ignoring return codes (`printf`'s return value, `write()`'s short-write count) and pretending `errno` doesn't exist." (required)
- coding-quality: `coding-quality-40`: "Handle errors explicitly" (required)

**error-traps and coding-quality: failure modes are visible**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 2. Finding: overlap (partial: failure modes are visible to the caller or reader).
- error-traps: `error-traps-28`: "Expose erroneous conditions in your interfaces" (required)
- coding-quality: `coding-quality-41`: "[Handle errors explicitly] and make failure modes clear." (required)

**error-traps and coding-quality: a dependency is passed in, typed by an interface, at different strengths**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: a dependency is passed in, typed by an interface); strength mismatch (required for code that uses a singleton vs "Prefer" for all dependencies).
- error-traps: `error-traps-51`: "… everywhere else, accept the dependency through a parameter typed by interface." (required)
- coding-quality: `coding-quality-11`: "Prefer expressing dependencies as injection of interfaces." (recommended)

**error-traps and coding-quality: a dependency can be replaced in tests through an interface**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: a dependency can be replaced in tests through an interface).
- error-traps: `error-traps-95`: "… accessed through an interface that can be substituted in tests." (required)
- coding-quality: `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required)

**error-traps and coding-quality: obvious inefficiencies are avoided**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: avoid obvious inefficiencies).
- error-traps: `error-traps-46`: "**Don't recompute invariants inside loops.** … The same shape applies to repeated DB lookups, repeated config parses, and repeated regex compilations inside hot loops." (required)
- coding-quality: `coding-quality-47`: "Avoid obvious performance or memory inefficiencies" (required)

**error-traps and coding-quality: no performance change on speculation**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 7. Finding: overlap (partial: no performance change on speculation).
- error-traps: `error-traps-48`: "When perf matters, **measure** rather than reason from complexity alone." (required)
- coding-quality: `coding-quality-48`: "but do not trade clarity for speculative micro-optimizations." (required)

**error-traps and coding-quality: approximate values are compared with a tolerance**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 9. Finding: overlap (partial: approximate values are compared with a tolerance).
- error-traps: `error-traps-33`: "Compare with a tolerance appropriate to the magnitude of the values involved …" (required)
- coding-quality: `coding-quality-84`: "use a justified tolerance for approximate values." (required)

### testing

**testing and CLAUDE: coding-quality.md is read before tests are written**

Source: `pairs/testing-vs-CLAUDE-findings.md` row 1. Finding: overlap (partial: `coding-quality.md` is read before tests are written).
- testing: `testing-31`: "The rules are in `coding-quality.md` § Test reliability; read it before writing or repairing a test." (required)
- CLAUDE: `CLAUDE-25`: "When writing or modifying code — implementation, design, refactoring, architecture, or review — first read the repository's design-guidance document `coding-quality.md`, if it exists." (required)

**testing and CLAUDE: a new or changed test is seen failing for the right reason**

Source: `pairs/testing-vs-CLAUDE-findings.md` row 2. Finding: overlap (partial: a new or changed test is seen failing for the right reason).
- testing: `testing-36`: "**Watch it fail for the right reason.**" (required); `testing-67`: done when: "You verified the test fails for the right reason — by introducing a deliberate bug on a private branch and reading the failure message." (required)
- CLAUDE: `CLAUDE-60`: "A new or changed test counts as evidence only after it has been seen failing for the right reason (`coding-quality.md` § Test reliability)." (required)

**testing and CLAUDE: one sentence states what the user relies on, and the check proves that**

Source: `pairs/testing-vs-CLAUDE-findings.md` row 3. Finding: overlap (partial: one sentence states what the user relies on, and the check proves that rather than how the code works).
- testing: `testing-32`: "**Write the requirement sentence first.** One sentence saying what the user or caller relies on." (required); `testing-33`: "The test name states it; the assertion checks it, not how the code produces it." (required)
- CLAUDE: `CLAUDE-57`: "Before claiming a feature or fix is complete, identify the user-visible goal or acceptance behavior in one sentence." (required); `CLAUDE-58`: "Verification must prove that goal, not just prove that code changed or tests pass." (required)

**testing and PLANS: the requirement a new test protects and how it was seen failing are written down**

Source: `pairs/testing-vs-PLANS-findings.md` row 2. Finding: overlap (partial: the requirement a new test protects and how it was seen failing are written down).
- testing: `testing-32`: "**Write the requirement sentence first.** One sentence saying what the user or caller relies on." (required); `testing-41`: "When the property is subtle (ordering, caching, concurrency, cleanup), say in the commit message which mutation you tried." (required)
- PLANS: `PLANS-88`: "New or changed tests: <for each, the requirement it protects and how it was seen failing: written first, or the mutation tried>" (unclear)

**testing and coding-quality: assert the contract, not incidental details such as call counts on mocks**

Source: `pairs/testing-vs-coding-quality-findings.md` rows 2, 3, merged as one overlap.
- Row 2. Finding: overlap (whole).
  - testing: `testing-10`: "**Assert the required behavior, not an incidental of the current implementation.** …" (required); `testing-62`: done when: "The assertion targets the contract, not an incidental of the current implementation." (required)
  - coding-quality: `coding-quality-80`: "Assert only what the requirement guarantees: the outcome a user or caller can observe." (required); `coding-quality-81`: "Do not assert internal or incidental details that can change without breaking the requirement, …" (required)
- Row 3. Finding: overlap (partial: call counts on mocks are not asserted unless the interaction is the contract).
  - testing: `testing-59`: "I'll assert that `repo.save` was called exactly three times." → "Over-specifying mock interactions makes the test red on innocent refactors. Assert on the observable contract, not the call shape." (required)
  - coding-quality: `coding-quality-81`: "… such as private DOM structure, call counts or order, …" (required); `coding-quality-87`: "Assert a mock interaction only when the interaction is the contract, such as "never sends a path to the service"." (required)

**testing and coding-quality: concrete inputs with exact expected outputs**

Source: `pairs/testing-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: concrete inputs with exact expected outputs, not a loose property that wrong answers also meet).
- testing: `testing-11`: "**Be precise *and* accurate.** … 'Adding to an empty collection' is not 'now non-empty' — it's 'now contains exactly one item, and that item is X.'" (required); `testing-12`: "Use concrete examples." (required); `testing-50`: "Same length, all elements in range — that's enough for a sort test." → "Use a concrete input/output pair so the only correct answer is the one in the assertion." (required)
- coding-quality: `coding-quality-88`: "Use exact expected values for concrete inputs. A range that admits every possible result, a substring match on an argument list, or `toThrow()` without the expected message is not an assertion." (required)

**testing and coding-quality: each test checks one claim, and a test that would check several is split**

Source: `pairs/testing-vs-coding-quality-findings.md` rows 6, 8, merged as one overlap.
- Row 6. Finding: overlap (partial: each test checks one claim a user or caller relies on).
  - testing: `testing-32`: "**Write the requirement sentence first.** One sentence saying what the user or caller relies on." (required); `testing-33`: "The test name states it; the assertion checks it, not how the code produces it." (required)
  - coding-quality: `coding-quality-75`: "Each test checks a single claim that a user or caller relies on." (required)
- Row 8. Finding: overlap (partial: a test that would check several separate things is split into tests that check one each).
  - testing: `testing-61`: "I'll branch on the return value and assert different things in each branch." → "Split into two tests, or use named parameterized cases." (required); `testing-91`: "No branching that changes *what the test asserts*. …" (required); `testing-87`: "The fix is one of: … split the test into multiple tests, one per behavior; …" (unclear)
  - coding-quality: `coding-quality-75` (as row 6); `coding-quality-79`: "Steps that do not depend on each other belong in separate tests." (required)
    - `coding-quality-75` as row 6 quotes it: `coding-quality-75`: "Each test checks a single claim that a user or caller relies on." (required)

**testing and coding-quality: the test name states the scenario in domain terms**

Source: `pairs/testing-vs-coding-quality-findings.md` row 7. Finding: overlap (partial: the test name states the scenario in domain terms).
- testing: `testing-17`: "Give the test a name describing the scenario *and* the entry point — `Stack_pop_on_empty_throws` reads better than `test17`." (required); `testing-64`: done when: "The test name describes the scenario and the entry point in domain language." (required)
- coding-quality: `coding-quality-76`: "Its name states the scenario and that claim in domain terms." (required)

**testing and coding-quality: the behavior a test names is broken to confirm the test fails**

Source: `pairs/testing-vs-coding-quality-findings.md` row 10. Finding: overlap (partial: the behavior a test names is broken to confirm it fails with a readable message; a test that still passes never reaches it).
- testing: `testing-36`: "**Watch it fail for the right reason.**" (required); `testing-38`: "For existing code, break the specific behavior the test names and confirm it fails with a readable message; if it still passes, the test never reaches that behavior." (required); `testing-67`: done when: "You verified the test fails for the right reason — by introducing a deliberate bug on a private branch and reading the failure message." (required)
- coding-quality: `coding-quality-92`: "See every new or changed test fail for the right reason before relying on it: write it first, or break the behavior it names and confirm it fails with a readable message." (required); `coding-quality-94`: "If the test still passes with the behavior broken, it never reaches that behavior: fix the setup, or test it at a level that can reach it." (required)

**testing and coding-quality: a negative test creates the conditions, then waits**

Source: `pairs/testing-vs-coding-quality-findings.md` row 12. Finding: overlap (partial: a negative test creates the conditions, then waits).
- testing: `testing-39`: "For a negative test, make sure it creates the conditions and waits" (required)
- coding-quality: `coding-quality-96`: "When it can only be negative ("never sends a file path"), the test first creates the conditions in which the forbidden thing would happen, then waits until it would have been observable; checking straight away proves nothing, and so does writing the test first." (required)

**testing and coding-quality: an ordering test holds the first step open**

Source: `pairs/testing-vs-coding-quality-findings.md` row 13. Finding: overlap (partial: an ordering test holds the first step open).
- testing: `testing-40`: "for an ordering test, hold the first step open." (required)
- coding-quality: `coding-quality-98`: "Hold A open, for example with a deferred promise, and check that B has not started before releasing A." (required)

**testing and coding-quality: the same repair for a flaky test: check for a product bug, take one of three outcomes, name it in the commit message**

Source: `pairs/testing-vs-coding-quality-findings.md` row 14. Finding: overlap (whole).
- testing: `testing-44`: "**Repairing a flaky test:** find out first whether it shows a product bug." (required); `testing-45`: "Then take one of the three outcomes in `coding-quality.md`" (required); `testing-46`: "and name it in the commit message." (required)
- coding-quality: `coding-quality-135`: "Check whether the failure reveals a product bug" (required); `coding-quality-136`: "then take one of three outcomes …: make it deterministic; move the timing-sensitive part to a level where timing can be controlled; or remove the test and record the coverage gap." (required); `coding-quality-137`: "[take one of three outcomes] and say which in the commit message" (required)

**testing and coding-quality: a test's name changes when what it checks changes**

Source: `pairs/testing-vs-coding-quality-findings.md` row 15. Finding: overlap (partial: a test's name changes when what it checks changes).
- testing: `testing-47`: "If the scenario changes, change the name." (required)
- coding-quality: `coding-quality-138`: "Never keep a test's name over a body that no longer does what the name says." (required)

**testing and coding-quality: search for an existing test before adding one**

Source: `pairs/testing-vs-coding-quality-findings.md` row 16. Finding: overlap (whole).
- testing: `testing-34`: "**Find the test's home.** Search the test folders for an existing test of the behavior" (required)
- coding-quality: `coding-quality-131`: "Search for an existing test before adding one." (required)

**testing and coding-quality: shared test helpers are reused, not copied**

Source: `pairs/testing-vs-coding-quality-findings.md` row 17. Finding: overlap (partial: shared test helpers are reused, not copied).
- testing: `testing-35`: "use the project's shared test helpers instead of copying setup. The project's agent documentation says where they are." (required)
- coding-quality: `coding-quality-132`: "Keep shared test helpers in one support folder rather than copying them between files." (required)

**testing and coding-quality: each test's inputs are explicit and its own**

Source: `pairs/testing-vs-coding-quality-findings.md` row 18. Finding: overlap (partial: each test's inputs are explicit and its own, not left in shared or external state).
- testing: `testing-60`: "The test reads from `/tmp/fixtures/users.json` set up in `conftest.py`." → "Mystery Guest. … Build the fixture in the test or in a function named for what it returns." (required); `testing-90`: "The fix is in-test fixtures or a named factory function: every input the test depends on is constructed inside the test or returned by a function named for what it returns (`a_user_with_no_orders()`)." (unclear)
- coding-quality: `coding-quality-109`: "Do not let tests depend on execution order, shared user data, random input, live services, or machine-specific state." (required); `coding-quality-110`: "Give each test explicit fixtures and isolated state" (required)

**testing and coding-quality: testability is fixed in the production design, not worked around in the test**

Source: `pairs/testing-vs-coding-quality-findings.md` row 19. Finding: overlap (partial: testability is fixed in the production design, not worked around in the test).
- testing: `testing-58`: "The test setup is fifty lines, then a one-line assert — but it works." → "Test pain is design pressure. If the setup dwarfs the body, reshape the production code. Do not mock harder." (required); `testing-84`: "when a test is hard to write, the design is wrong; reshape the production code rather than mocking harder." (required)
- coding-quality: `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required)

### domain

**domain and coding-quality: a type whose fields callers can set freely is rejected**

Source: `pairs/domain-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: a type whose fields callers can set freely is rejected).
- domain: `domain-45`: "It's just a data class — five mutable fields with getters and setters." → "Default to immutable value types; reach for mutability only when the concept inherently has identity over time." (required)
- coding-quality: `coding-quality-23`: "A class must not expose mutable state or mutable object references that let callers bypass its invariants." (required)

**domain and coding-quality: no two definitions of one concept or responsibility, at different strengths**

Source: `pairs/domain-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: no two definitions of one concept or responsibility); strength mismatch (required vs "should").
- domain: `domain-38`: "**Place the concept in one canonical location.** One file, one module, one table — not three competing definitions." (required); `domain-39`: "… stop and unify before adding a third." (required)
- coding-quality: `coding-quality-26`: "No two classes should have duplicate or overlapping responsibilities" (unclear)

**domain and coding-quality: a business rule lives on the type whose state it reads, at different strengths**

Source: `pairs/domain-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: a business rule lives as a method on the type whose state it reads); strength mismatch (required once the same rule recurs vs "Prefer").
- domain: `domain-49`: "This rule is just a one-line `if` — no need for a domain method." → "If the same `if` recurs across the codebase representing the same business rule, it's a method on a domain type. Encapsulate it." (required); `domain-27`: "… prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended)
- coding-quality: `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)

**domain and coding-quality: alternatives are weighed and the choice has a stated reason, at different strengths**

Source: `pairs/domain-vs-coding-quality-findings.md` row 8. Finding: overlap (partial: alternatives are weighed and the choice has a stated reason); strength mismatch (required sketches vs recommended "Consider alternatives").
- domain: `domain-30`: "Sketch two or three alternatives before committing." (required); `domain-56`: "… You sketched at least one alternative shape and rejected it for a stated reason." (required)
- coding-quality: `coding-quality-20`: "Consider alternatives." (recommended); `coding-quality-21`: "Have a convincing rationale for each decision, so you can defend it." (required)

### build-tooling

**build-tooling and coding-quality: an outside dependency is reached through an interface the project owns, at different strengths**

Source: `pairs/build-tooling-vs-coding-quality-findings.md` row 2. Finding: overlap (partial: an external dependency is reached through an interface the project owns); strength mismatch (required "isolate" vs recommended "Prefer" in `coding-quality-11`).
- build-tooling: `build-tooling-54` (as row 1)
  - `build-tooling-54` as row 1 quotes it: `build-tooling-54`: "isolate each external tool behind an internal interface so it can be swapped later with bounded pain." (required)
- coding-quality: `coding-quality-11`: "Prefer expressing dependencies as injection of interfaces." (recommended); `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required)

**build-tooling and coding-quality: a linter enforces the mechanical rules and people handle the rest**

Source: `pairs/build-tooling-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: a linter enforces the mechanical rules and people handle the rest).
- build-tooling: `build-tooling-67`: "**Automate the coding standard; do not rely on humans to follow it.**" (required); `build-tooling-70`: "The rules you cannot automate are guidelines, and you should expect them to drift." (unclear)
- coding-quality: `coding-quality-73`: "Where the project lints its tests, the linter enforces the mechanical parts of these rules and review checks the rest." (unclear)

**build-tooling and coding-quality: the project's checks run automatically in pre-commit or CI**

Source: `pairs/build-tooling-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: the project's checks run automatically in pre-commit or CI, not by hand).
- build-tooling: `build-tooling-68`: "Formatting, import order, banned APIs, complexity thresholds, test-coverage floors — encode them as commit-blocking checks" (required); `build-tooling-105`: "[done when all are true:] The coding standard, the static analysis, and the test-coverage floor are enforced by the build, not by reviewer memory." (required)
- coding-quality: `coding-quality-133`: "Every kind of check a test relies on, such as `tsc`, a native build, or a fixture generator, runs in pre-commit or CI; otherwise the test is not coverage." (required)

### refactor

**refactor and CLAUDE: the goal is stated in one sentence and the finished work is checked against it**

Source: `pairs/refactor-vs-CLAUDE-findings.md` row 1. Finding: overlap (partial: the change's goal is stated in one sentence and the finished work is checked against it).
- refactor: `refactor-29`: "**State the goal in one sentence.** 'I am restructuring X so that Y.'" (required); `refactor-46`: "… State the actual user-visible benefit or stop." (required); `refactor-59`: "You are done when **all** of the following are true: … The goal sentence from checklist step 3 is satisfied." (required)
- CLAUDE: `CLAUDE-57`: "Before claiming a feature or fix is complete, identify the user-visible goal or acceptance behavior in one sentence." (required); `CLAUDE-58`: "Verification must prove that goal, not just prove that code changed or tests pass." (required)

**refactor and PLANS: the work is cut into steps that can each be verified and undone**

Source: `pairs/refactor-vs-PLANS-findings.md` row 2. Finding: overlap (partial: the work is cut into steps that can each be verified and undone).
- refactor: `refactor-71`: "Make many small changes rather than one large change so each step is verifiable and revertable" (required); `refactor-82`: "don't refactor anywhere you can't safely revert." (required)
- PLANS: `PLANS-50`: "Milestones must be concrete and independently verifiable." (required); `PLANS-54`: "For each milestone, include: … Rollback/Containment: how to recover if the step fails." (required)

**refactor and PLANS: the benefit to users is stated before the work starts**

Source: `pairs/refactor-vs-PLANS-findings.md` row 3. Finding: overlap (partial: the benefit to users is stated before the work starts).
- refactor: `refactor-46`: "'The old code is ugly and uses outdated patterns — I should modernize it.' … State the actual user-visible benefit or stop." (required); `refactor-74`: "identify a concrete user- or maintainability-visible benefit before you start." (required)
- PLANS: `PLANS-24`: "Start with a short explanation of why the work matters to users" (required); `PLANS-76`: "Describe the user-visible capability and why it is needed." (required)

**refactor and coding-quality: a method that does several things is split into named steps**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 1. Finding: overlap (partial: a method that does several things is split so its body reads as named steps at one level).
- refactor: `refactor-54`: "'I'll just rename some variables — the function isn't *that* long.' … Extract helpers whose names explain the *why*; the body shrinks to a sequence of named steps." (required); `refactor-90`: "… The response is **Extract Function** … Use judgement; default to extract." (recommended)
- coding-quality: `coding-quality-15`: "Keep methods and classes at a consistent level of abstraction." (required); `coding-quality-16`: "If a method mixes workflow steps, domain rules, and low-level mechanics, split it." (required)

**refactor and coding-quality: a unit holds one responsibility, and one that holds more is split**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: a unit holds one responsibility, and one holding more is split).
- refactor: `refactor-55`: "'The function does X *and also* Y, but they're related.' … State the unit's responsibility in one sentence; if you can't without 'and also,' split." (required); `refactor-85`: "a function, class, or module should have no more than one reason to change." (unclear)
- coding-quality: `coding-quality-05`: "A class should represent a single concept or action." (unclear); `coding-quality-06`: "Do not grow god classes." (required)

**refactor and coding-quality: one concern is kept in one place**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: one concern is kept in one place rather than spread across files).
- refactor: `refactor-57`: "'The same change keeps forcing me to edit the same eight files.' … Move related fields and methods together until the next instance of the change is one file." (required); `refactor-93`: "… When not to: if the distribution is genuinely orthogonal (a cross-cutting logging concern, an event-handler fan-out where each handler is independent), the smell is fake — leave it alone." (required)
- coding-quality: `coding-quality-18`: "Do not spread concerns across boundaries." (required)

**refactor and coding-quality: behavior sits with the state it uses, at different strengths**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 5. Finding: overlap (partial: behavior sits with the state it uses); strength mismatch (required "Move Method" vs recommended "Prefer").
- refactor: `refactor-92`: "A method on `A` that calls `b.x()`, `b.y()`, `b.z()` and barely touches `A`'s own state is on the wrong type. … The response is **Move Method** …" (required)
- coding-quality: `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)

**refactor and coding-quality: the missing type is looked for before a long parameter list grows**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: before another parameter joins a long list, the missing type is looked for).
- refactor: `refactor-58`: "'This function already takes seven primitives — I'll just add an eighth.' … Extract a class / dataclass / parameter object before adding the eighth." (required)
- coding-quality: `coding-quality-30`: "More than three parameters often signal missing structure, confused ownership, or weak boundaries. Look for the missing concept before adding another parameter." (required)

**refactor and coding-quality: a pattern seen twice is not yet made a shared abstraction, at different strengths**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 8. Finding: overlap (partial: a pattern seen only twice is not yet made a shared abstraction); strength mismatch (required "wait for the third occurrence" vs recommended "often better" and "Prefer").
- refactor: `refactor-94` (as row 7)
  - `refactor-94` as row 7 quotes it: `refactor-94`: "The clump is a missing type. … When not to: a clump that appears in exactly two places, with no behavior depending on the combination, is not yet a type — wait for the third occurrence." (required)
- coding-quality: `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended); `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)

**refactor and coding-quality: a characterization test records current behavior before a restructuring**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 9. Finding: overlap (partial: a characterization test records current behavior before a restructuring).
- refactor: `refactor-28`: "If there are no tests, **stop and add a characterization test that pins down current behavior** before touching the code." (required)
- coding-quality: `coding-quality-89`: "Write expected values from the requirement, never by copying what the code currently outputs … The exception is a characterization test that records current behavior before a restructuring" (required); `coding-quality-90`: "name it as one" (required); `coding-quality-92`: "See every new or changed test fail for the right reason before relying on it: write it first, or break the behavior it names and confirm it fails with a readable message." (required)

**refactor and coding-quality: existing tests are searched for before a new one is added**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 11. Finding: overlap (partial: existing tests are searched for before a new one is added).
- refactor: `refactor-25`: "**Find the tests that already cover it.** List them." (required)
- coding-quality: `coding-quality-131`: "Search for an existing test before adding one." (required)

**refactor and coding-quality: the test for new behavior is seen failing before it is relied on**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 12. Finding: overlap (partial: the test for new behavior is seen failing before it is relied on).
- refactor: `refactor-61`: "Any new behavior or new edge case has a new test" (required); `refactor-62`: "(write it under TDD per `superpowers/test-driven-development`)" (required)
- coding-quality: `coding-quality-92` (as row 9); `coding-quality-93`: "Failing only because the code does not exist yet is not enough." (required)
  - `coding-quality-92` as row 9 quotes it: `coding-quality-92`: "See every new or changed test fail for the right reason before relying on it: write it first, or break the behavior it names and confirm it fails with a readable message." (required)

**refactor and coding-quality: a test failure that looks flaky is investigated, not pushed past**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 13. Finding: overlap (partial: a test failure that looks flaky is investigated, not pushed past).
- refactor: `refactor-51`: "'The tests are failing but it's just flaky — I'll keep going.' … Stop, investigate, fix or revert. Don't push through." (required)
- coding-quality: `coding-quality-134`: "Do not weaken assertions or raise timeouts to make a flaky test pass." (required); `coding-quality-135`: "Check whether the failure reveals a product bug" (required); `coding-quality-136`: "then take one of three outcomes …: make it deterministic; move the timing-sensitive part to a level where timing can be controlled; or remove the test and record the coverage gap." (required)

### self-review

**self-review and CLAUDE: no comment narrates what the code does, at different strengths**

Source: `pairs/self-review-vs-CLAUDE-findings.md` row 1. Finding: overlap (partial: a comment does not narrate what the code does); strength mismatch (required "Do not" vs "should").
- self-review: `self-review-40`: "Inline comments should explain *why*, not narrate *what*." (unclear)
- CLAUDE: `CLAUDE-45`: "Do not narrate what the code does, why a change is correct, or where a value came from." (required)

**self-review and CLAUDE: comments stay few and short, at different strengths**

Source: `pairs/self-review-vs-CLAUDE-findings.md` row 4. Finding: overlap (partial: comments stay few and short enough not to bury the code); strength mismatch (required vs "should").
- self-review: `self-review-76`: "Comments can also go too far — they should clarify, not bury the code." (unclear)
- CLAUDE: `CLAUDE-40`: "Comments are rare…" (required); `CLAUDE-42`: "…and at most two short sentences." (required)

**self-review and PLANS: follow-up work is written down when the work closes**

Source: `pairs/self-review-vs-PLANS-findings.md` row 3. Finding: overlap (partial: follow-up work left by the change is written down when the work closes).
- self-review: `self-review-34`: "File a follow-up note (issue, todo, line in your summary) so the debt is visible." (required); `self-review-62`: "Any shortcut taken is named in a tracked follow-up." (required)
- PLANS: `PLANS-85`: "Summarize shipped behavior, evidence, and follow-up work." (required)

**self-review and coding-quality: a comment where the reason applies gives the reason**

Source: `pairs/self-review-vs-coding-quality-findings.md` row 2. Finding: overlap (partial: a comment at the place it applies gives the reason).
- self-review: `self-review-40`: "Inline comments should explain *why*, not narrate *what*." (unclear)
- coding-quality: `coding-quality-54`: "Prefer moving that reason into the code as a why-comment at the place it applies." (recommended)

**self-review and coding-quality: code is shaped so a new reader understands it, at different strengths**

Source: `pairs/self-review-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: code is shaped so a new reader understands it without help); strength mismatch (required "until the diff explains itself" vs recommended "Prefer").
- self-review: `self-review-14`: "… rename, comment, or restructure until the diff explains itself." (required); `self-review-84`: "a hard problem deserves code that makes the solution look easy." (unclear)
- coding-quality: `coding-quality-38`: "Prefer code that a reader can understand quickly over clever compactness." (recommended)

**self-review and coding-quality: a failure is not silently absorbed**

Source: `pairs/self-review-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: a failure is not silently absorbed).
- self-review: `self-review-19`: "**Swallowed exceptions.** Broad `except:` / `except Exception:` / `catch (Throwable)` blocks with `pass`, an empty body, or a comment-only body — the call site silently absorbs failures the caller cannot see." (required)
- coding-quality: `coding-quality-40`: "Handle errors explicitly" (required); `coding-quality-41`: "[Handle errors explicitly] and make failure modes clear." (required)

**self-review and coding-quality: a flaky test is first taken as a sign of a product bug**

Source: `pairs/self-review-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: a flaky test is first taken as a sign of a bug in the code).
- self-review: `self-review-27`: "**Suspect your own code first.** Before you blame the framework, the library, or the flaky test, assume the bug is yours." (required)
- coding-quality: `coding-quality-135`: "Check whether the failure reveals a product bug" (required)

**self-review and coding-quality: a gap the change leaves on purpose is written down**

Source: `pairs/self-review-vs-coding-quality-findings.md` row 8. Finding: overlap (partial: a gap deliberately left by the change is written down).
- self-review: `self-review-34`: "File a follow-up note (issue, todo, line in your summary) so the debt is visible." (required)
- coding-quality: `coding-quality-136`: "then take one of three outcomes …: make it deterministic; move the timing-sensitive part to a level where timing can be controlled; or remove the test and record the coverage gap." (required); `coding-quality-137`: "[take one of three outcomes] and say which in the commit message" (required)

### recv-review

**recv-review and CLAUDE: a review report from a subagent is checked against the code before acting on it**

Source: `pairs/recv-review-vs-CLAUDE-findings.md` row 1. Finding: overlap (partial: a review report from a subagent is checked against the code before the agent acts on it).
- recv-review: `recv-review-02`: "Verify before implementing." (required); `recv-review-07`: "VERIFY: Check against codebase reality" (required)
- CLAUDE: `CLAUDE-78`: "Before relaying a subagent's report or building on it, independently verify its load-bearing claims through the cheapest direct channel (re-run tests, count rows, check git state, probe "identical" claims, byte-check encodings of deliverables)." (required)

**recv-review and CLAUDE: no departure from the user's architecture decisions without the user**

Source: `pairs/recv-review-vs-CLAUDE-findings.md` row 2. Finding: overlap (partial: a departure from the architecture the user decided is not made without the user).
- recv-review: `recv-review-33`: "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" (required); `recv-review-49`: "Push back when: … - Conflicts with your human partner's architectural decisions" (required)
- CLAUDE: `CLAUDE-19`: "treat its architecture and code-design axioms as normative unless the user approves a challenge." (required)

**recv-review and coding-quality: nothing is built that the code does not need**

Source: `pairs/recv-review-vs-coding-quality-findings.md` row 1. Finding: overlap (partial: nothing is built that the code does not need).
- recv-review: `recv-review-39`: "If we don't need this feature, don't add it." (required); `recv-review-46`: "Push back when: … - Violates YAGNI (unused feature)" (required)
- coding-quality: `coding-quality-13`: "Avoid over-engineering and abstractions that do not earn their cost." (required)

### debugging

**debugging and CLAUDE: a fix is done when the reported problem is shown gone, beyond the tests passing**

Source: `pairs/debugging-vs-CLAUDE-findings.md` row 1. Finding: overlap (partial: a fix is not done until the reported problem is shown to be gone, beyond the tests passing).
- debugging: `debugging-52`: "**Verify Fix** - Test passes now? - No other tests broken? - Issue actually resolved?" (required)
- CLAUDE: `CLAUDE-57`: "Before claiming a feature or fix is complete, identify the user-visible goal or acceptance behavior in one sentence." (required); `CLAUDE-58`: "Verification must prove that goal, not just prove that code changed or tests pass." (required)

**debugging and CLAUDE: the test that proves a fix is seen failing before the fix**

Source: `pairs/debugging-vs-CLAUDE-findings.md` row 2. Finding: overlap (partial: the test that proves a fix is seen failing before the fix).
- debugging: `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required); `debugging-46`: "MUST have before fixing" (required); `debugging-81`: ""I'll write test after confirming fix works" \| Untested fixes don't stick. Test first proves it." (unclear)
- CLAUDE: `CLAUDE-60`: "A new or changed test counts as evidence only after it has been seen failing for the right reason (`coding-quality.md` § Test reliability)." (required)

**debugging and CLAUDE: an automated test where one can prove the fix, at different strengths**

Source: `pairs/debugging-vs-CLAUDE-findings.md` row 4. Finding: overlap (partial: an automated test is used where one can prove the fix); strength mismatch (required vs recommended "if possible").
- debugging: `debugging-45`: "Automated test if possible - One-off test script if no framework" (recommended)
- CLAUDE: `CLAUDE-59`: "Use automated verification when unit, integration, or e2e tests can directly prove the goal." (required)

**debugging and CLAUDE: a challenge to the architecture goes to the user first**

Source: `pairs/debugging-vs-CLAUDE-findings.md` row 9. Finding: overlap (partial: a challenge to the architecture is taken to the user before any change follows from it).
- debugging: `debugging-59`: "**STOP and question fundamentals:** … - Should we refactor architecture vs. continue fixing symptoms?" (required); `debugging-60`: "**Discuss with your human partner before attempting more fixes**" (required)
- CLAUDE: `CLAUDE-19`: "treat its architecture and code-design axioms as normative unless the user approves a challenge." (required)

**debugging and coding-quality: a test waits for an observable condition with a bounded timeout, not a fixed delay**

Source: `pairs/debugging-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: a test waits for an observable condition, with a bounded timeout, instead of a fixed delay).
- debugging: `debugging-130`: "**Core principle:** Wait for the actual condition you care about, not a guess about how long it takes." (required); `debugging-135`: "// ❌ BEFORE: Guessing at timing `await new Promise(r => setTimeout(r, 50));` … // ✅ AFTER: Waiting for condition `await waitFor(() => getResult() !== undefined);`" (required); `debugging-140`: "**❌ No timeout:** Loop forever if condition never met **✅ Fix:** Always include timeout with clear error" (required)
- coding-quality: `coding-quality-100`: "Do not use fixed sleeps" (required); `coding-quality-103`: "Wait for an observable completion condition with a bounded timeout" (required)

**debugging and coding-quality: the cause of a flaky test is found before the test is changed**

Source: `pairs/debugging-vs-coding-quality-findings.md` row 7. Finding: overlap (partial: the cause of a flaky test is found before the test is changed).
- debugging: `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required); `debugging-05`: "Use for ANY technical issue: - Test failures …" (required)
- coding-quality: `coding-quality-135`: "Check whether the failure reveals a product bug" (required)

**debugging and coding-quality: the new test is seen failing before it is relied on, by writing it before the fix**

Source: `pairs/debugging-vs-coding-quality-findings.md` row 10. Finding: overlap (partial: the new test is seen failing before it is relied on, by writing it before the fix).
- debugging: `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required); `debugging-46`: "MUST have before fixing" (required); `debugging-81`: ""I'll write test after confirming fix works" \| Untested fixes don't stick. Test first proves it." (unclear)
- coding-quality: `coding-quality-92`: "See every new or changed test fail for the right reason before relying on it: write it first, or break the behavior it names and confirm it fails with a readable message." (required); `coding-quality-93`: "Failing only because the code does not exist yet is not enough." (required)

### cq-review

**cq-review and CLAUDE: CLAUDE.md restates the trigger: when the review runs and which changes count as non-trivial**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: the review runs after a non-trivial code change, before the change is reported done or committed).
  - cq-review: `cq-review-T`: "… Use after every non-trivial code change, before reporting it done or committing it, …" (trigger); `cq-review-04`: "Run once per logical change …" (required); `cq-review-05`: "… after it builds and its tests pass, and before reporting it done or committing it." (required)
  - CLAUDE: `CLAUDE-32`: "After each non-trivial code change, run the project-local `code-quality-review` skill before reporting the change done or committing it…" (required)
- Row 2. Finding: overlap (partial: the same list of changes that count as non-trivial).
  - cq-review: `cq-review-07` to `cq-review-13`: "A change is non-trivial when it creates, splits, merges, moves, or redefines a responsibility." … "adds a class, module, or production source file"; "changes a signature or public interface that has callers"; "moves code between classes, files, or layers"; "replaces an algorithm or rewrites a function's control flow"; "adds a feature"; "adds or rewrites tests, including test-only changes" (required)
  - CLAUDE: `CLAUDE-32` (as row 1), with its definition: "A change is non-trivial when it adds a class, module, or production file, changes a public interface, moves code between classes or layers, replaces an algorithm, adds a feature, or adds or rewrites tests; the skill defines the full trigger."
    - `CLAUDE-32` as row 1 quotes it: `CLAUDE-32`: "After each non-trivial code change, run the project-local `code-quality-review` skill before reporting the change done or committing it…" (required)

**cq-review and CLAUDE: the review runs at the end of each milestone, before its validation gate**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 5. Finding: overlap (whole).
- cq-review: `cq-review-06`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate, so the gate also covers the review's fixes." (required)
- CLAUDE: `CLAUDE-34`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate." (required)

**cq-review and CLAUDE: the review's report goes in the completion report**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 7. Finding: overlap (whole).
- cq-review: `cq-review-49`: "Include the report in the completion report." (required)
- CLAUDE: `CLAUDE-33`: "…and include its report." (required)

**cq-review and CLAUDE: when the reviewer cannot run, the agent reviews the change itself and says so**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 8. Finding: overlap (partial: the agent reviews the change against the design guidance itself and says so in the report).
- cq-review: `cq-review-29`: "If no subagent can be started, follow the brief yourself …" (required); `cq-review-30`: "… and say in the report that the review was not independent." (required)
- CLAUDE: `CLAUDE-35`: "If `code-quality-review` is unavailable, review the change against the design-guidance document yourself…" (required); `CLAUDE-36`: "…and say so in the report." (required)

**cq-review and CLAUDE: coding-quality.md is the standard the code is judged by**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 9. Finding: overlap (partial: `coding-quality.md` is the standard the code is judged by).
- cq-review: `cq-review-01`: "The review standard is the repository's design-guidance document, `coding-quality.md`, together with any guidance document it delegates a kind of code to, such as UI guidelines." (required); `cq-review-56`: "Their rules are the review standard: check the change against each one." (required)
- CLAUDE: `CLAUDE-26`: "Treat that document as the repository's source of truth for local design preferences." (required); `CLAUDE-27`: "The repository design-guidance document takes precedence over conflicting skill guidance on matters of code structure, layering, naming, responsibility boundaries, and review standards." (required)

**cq-review and CLAUDE: orientation comes from the architecture map, and only the code that matters is read**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 12. Finding: overlap (partial: orientation comes from the architecture map, and only the code that matters is read).
- cq-review: `cq-review-59`: "If an architecture map is given, read it for the layers and their responsibilities." (required); `cq-review-60`: "Do not map the whole application yourself." (required); `cq-review-63`: "Read other files only to check a specific suspicion, …" (required)
- CLAUDE: `CLAUDE-17`: "Before planning substantial work, changing architecture, or working in an unfamiliar area: 1. read `docs/agent-docs/agent-architecture-map.md` first," (required); `CLAUDE-18`: "follow its cross-references to only the relevant code and deeper docs," (required)

**cq-review and CLAUDE: review is not handed to a weak model**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 14. Finding: overlap (partial: review, whose output is checked by judgment, is not handed to a weak model).
- cq-review: `cq-review-28`: "Review is a judgment task; do not downgrade it." (required)
- CLAUDE: `CLAUDE-69`: "Err stronger in doubt — and always when the output is expensive to verify…" (required); `CLAUDE-71`: "…judgment-checked results stay up or go to a strong model." (required)

**cq-review and CLAUDE: a delegated agent reports disagreement instead of silently adapting**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 19. Finding: overlap (partial: the delegated agent reports disagreement with its standard instead of silently adapting).
- cq-review: `cq-review-70` (as row 10); `cq-review-74`: "… ## Other - [noticed bugs, disagreements with a rule, missing context; or "none"]" (required)
  - `cq-review-70` as row 10 quotes it: `cq-review-70`: "If a rule seems wrong for this code, say so under "Other" instead of silently skipping it." (required)
- CLAUDE: `CLAUDE-76`: "…and instructs it to report disagreements with the brief rather than adapt silently." (required); `CLAUDE-80`: "Delegation briefs must instruct agents to report spec/oracle disagreements rather than tune to match them." (required)

**cq-review and CLAUDE: impeccable reviews a UX change, and its review goes in the completion report**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` rows 23, 24, merged as one overlap.
- Row 23. Finding: overlap (partial: in a project with impeccable, a UX change gets impeccable's review before it is reported done).
  - cq-review: `cq-review-40`: "If the project has impeccable installed and the change is a UX change, also have impeccable review it …" (required)
  - CLAUDE: `CLAUDE-38`: "…and again to review it before reporting it done or committing it." (required)
- Row 24. Finding: overlap (partial: impeccable's review goes into the completion report).
  - cq-review: `cq-review-41`: "… and include both reports." (required)
  - CLAUDE: `CLAUDE-39`: "Include its review in the completion report." (required)

**cq-review and PLANS: the review runs at the end of each milestone, before its validation gate**

Source: `pairs/cq-review-vs-PLANS-findings.md` row 1. Finding: overlap (whole).
- cq-review: `cq-review-06`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate, so the gate also covers the review's fixes." (required)
- PLANS: `PLANS-63`: "Execution gates: `code-quality-review` at the end of each milestone that changes production code or adds or rewrites tests, before its validation gate" (required)

**cq-review and PLANS: the review's outcome goes into Progress and its decisions into the Decision Log**

Source: `pairs/cq-review-vs-PLANS-findings.md` row 2. Finding: overlap (partial: the review's outcome goes into `Progress` and the decisions it raises into the `Decision Log` while the plan is executed).
- cq-review: `cq-review-50`: "In an execution plan, record it in the milestone's `Progress` entry …" (required); `cq-review-51`: "… and put open decisions in the `Decision Log` once they are made." (required)
- PLANS: `PLANS-15`: "Keep the `Skill Gates`, `Progress`, and `Decision Log` sections current as skills are used and decisions change." (required); `PLANS-58`: "Update these sections during execution, not after." (required)

**cq-review and PLANS: each new test is named with the requirement it protects and a way it fails**

Source: `pairs/cq-review-vs-PLANS-findings.md` row 4. Finding: overlap (partial: each new test is named with the requirement it protects and a way it fails).
- cq-review: `cq-review-64`: "For each added or rewritten test, name the requirement it protects and a one-line bug in the code under test that would make it fail." (required)
- PLANS: `PLANS-88`: "New or changed tests: <for each, the requirement it protects and how it was seen failing: written first, or the mutation tried>" (unclear)

**cq-review and coding-quality: review checks tests against the Test reliability rules**

Source: `pairs/cq-review-vs-coding-quality-findings.md` row 1. Finding: overlap (partial: review checks tests against the Test reliability rules).
- cq-review: `cq-review-14`: "The reviewer checks them against `coding-quality.md` § Test reliability." (required)
- coding-quality: `coding-quality-73`: "Where the project lints its tests, the linter enforces the mechanical parts of these rules and review checks the rest." (unclear)

**cq-review and coding-quality: each test is tied to one requirement and must fail when that behavior breaks**

Source: `pairs/cq-review-vs-coding-quality-findings.md` rows 2, 3, merged as one overlap.
- Row 2. Finding: overlap (partial: each test is tied to one requirement that a user or caller relies on).
  - cq-review: `cq-review-64`: "For each added or rewritten test, name the requirement it protects and a one-line bug in the code under test that would make it fail." (required); `cq-review-65`: "Report a test for which you cannot name one." (required)
  - coding-quality: `coding-quality-75`: "Each test checks a single claim that a user or caller relies on." (required)
- Row 3. Finding: overlap (partial: a test must fail when the behavior it protects is broken).
  - cq-review: `cq-review-64`, `cq-review-65` (as row 2)
    - `cq-review-64` as row 2 quotes it: `cq-review-64`: "For each added or rewritten test, name the requirement it protects and a one-line bug in the code under test that would make it fail." (required)
    - `cq-review-65` as row 2 quotes it: `cq-review-65`: "Report a test for which you cannot name one." (required)
  - coding-quality: `coding-quality-92`: "See every new or changed test fail for the right reason before relying on it: write it first, or break the behavior it names and confirm it fails with a readable message." (required); `coding-quality-94`: "If the test still passes with the behavior broken, it never reaches that behavior: fix the setup, or test it at a level that can reach it." (required)

### plan-review

**plan-review and CLAUDE: CLAUDE.md restates when plan-review runs: before sign-off and after a substantial revision**

Source: `pairs/plan-review-vs-CLAUDE-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: plan-review runs on a spec or plan before the user is asked to sign it off).
  - plan-review: `plan-review-T`: "… Use before asking the user to sign off a spec or plan …" (trigger)
  - CLAUDE: `CLAUDE-06`: "…run the project-local `plan-review` skill on it…" (required); `CLAUDE-07`: "…and ask the user to sign it off." (required); `CLAUDE-09`: "…run `plan-review` on it…" (required); `CLAUDE-10`: "…then ask the user to sign it off." (required)
- Row 2. Finding: overlap (whole).
  - plan-review: `plan-review-T`: "… Use … after any substantial revision of one …" (trigger)
  - CLAUDE: `CLAUDE-13`: "Run `plan-review` again after any substantial revision of a spec or plan…" (required)

**plan-review and CLAUDE: the review's report goes in the sign-off request**

Source: `pairs/plan-review-vs-CLAUDE-findings.md` row 3. Finding: overlap (partial: the review's report goes in the sign-off request).
- plan-review: `plan-review-34`: "When the review runs as part of a sign-off request, include the report in that request." (required)
- CLAUDE: `CLAUDE-14`: "…and include its report in the sign-off request." (required)

**plan-review and CLAUDE: specs are held to the "Writing for the reader" rules of PLANS.md**

Source: `pairs/plan-review-vs-CLAUDE-findings.md` row 4. Finding: overlap (partial: specs are held to the "Writing for the reader" rules of `PLANS.md`).
- plan-review: `plan-review-03`: "The document rules being checked are defined in `PLANS.md` ("Writing for the reader" and "Milestones"). They apply to specs as well as plans, except gate ordering, which applies only where there are milestones." (unclear)
- CLAUDE: `CLAUDE-12`: "Specs follow the "Writing for the reader" rules in `PLANS.md`." (required)

**plan-review and PLANS: plan-review runs before each sign-off request and after substantial revisions**

Source: `pairs/plan-review-vs-PLANS-findings.md` row 1. Finding: overlap (partial: plan-review runs on a plan before each sign-off request and after substantial revisions).
- plan-review: `plan-review-T`: "… Use before asking the user to sign off a spec or plan, after any substantial revision of one …" (trigger)
- PLANS: `PLANS-61`: "Planning gates: `plan-review` before each sign-off request" (required); `PLANS-80`: "plan-review: before each sign-off request and after substantial revisions" (unclear)

**plan-review and PLANS: the writing rules apply to specs as well as plans**

Source: `pairs/plan-review-vs-PLANS-findings.md` row 2. Finding: overlap (partial: the "Writing for the reader" rules apply to specs as well as plans).
- plan-review: `plan-review-03`: "… They apply to specs as well as plans, except gate ordering, which applies only where there are milestones." (unclear)
- PLANS: `PLANS-34`: "These rules also apply to feature specs." (unclear)

**plan-review and PLANS: rejected designs get one line each in Rejected alternatives and stay out of the active body**

Source: `pairs/plan-review-vs-PLANS-findings.md` row 5. Finding: overlap (partial: rejected designs get one line each in `## Rejected alternatives` and are not mentioned in the active body).
- plan-review: `plan-review-17`: "Leftovers from previous design decisions or document versions: references to rejected designs, removed milestones, renamed concepts, or stale IDs." (required); `plan-review-18`: "Rejected designs appear only in `## Rejected alternatives`, one line each." (required)
- PLANS: `PLANS-40`: "Rejected designs get one line each in `## Rejected alternatives` at the bottom, with the reason and the superseding decision ID." (unclear); `PLANS-41`: "Never mention them in the active body." (required)

**plan-review and PLANS: a superseded decision leaves the decisions table, at different strengths**

Source: `pairs/plan-review-vs-PLANS-findings.md` row 6. Finding: overlap (partial: a superseded decision leaves the decisions table); strength mismatch (required "must not remain" vs unclear "leaves").
- plan-review: `plan-review-19`: "A superseded decision must not remain in the decisions table." (required)
- PLANS: `PLANS-12`: "A superseded decision leaves the `Decision Log` and becomes a line in `Rejected alternatives`." (unclear)

**plan-review and PLANS: the same gate-ordering rule in the same words**

Source: `pairs/plan-review-vs-PLANS-findings.md` row 7. Finding: overlap (partial: every gate uses only capabilities delivered by its own milestone or an earlier one).
- plan-review: `plan-review-20`: "Gate ordering (plans only): every milestone validation gate uses only capabilities delivered by its own milestone or an earlier one." (required)
- PLANS: `PLANS-55`: "Every gate uses only capabilities delivered by its own milestone or an earlier one." (unclear); `PLANS-56`: "The table's `Needs milestones` column makes this checkable: each value must be at most the gate's own milestone number." (required)

**plan-review and PLANS: the readability check restates the "Writing for the reader" rules: plain language, no shorthand, identifiers beside a plain description, terms defined**

Source: `pairs/plan-review-vs-PLANS-findings.md` rows 8, 9, 10, 11, merged as one overlap.
- Row 8. Finding: overlap (partial: the document is easy for the user to read).
  - plan-review: `plan-review-21`: "Readability: the user can understand the document quickly." (required)
  - PLANS: `PLANS-35`: "Use plain language." (required)
- Row 9. Finding: overlap (whole).
  - plan-review: `plan-review-22`: "No compressed internal shorthand…" (required); `plan-review-24`: "…and no sentence that needs the codebase open to parse." (required)
  - PLANS: `PLANS-36`: "Avoid compressed internal shorthand and phrasing that requires the codebase open to parse." (required)
- Row 10. Finding: overlap (whole).
  - plan-review: `plan-review-25`: "Code identifiers appear as references beside a plain description, not as the description." (required)
  - PLANS: `PLANS-37`: "Code identifiers appear as references beside a plain description, not as the description." (unclear)
- Row 11. Finding: overlap (partial: terms the document uses are defined).
  - plan-review: `plan-review-23`: "…no undefined terms…" (required)
  - PLANS: `PLANS-23`: "Every ExecPlan MUST define any specialized term in plain language or avoid it." (required); `PLANS-42`: "Define any non-obvious term immediately" (required); `PLANS-43`: "…and point to where it appears in this repo." (required)

### using-97

**using-97 and CLAUDE: the user's explicit instructions rank above written guidance**

Source: `pairs/using-97-vs-CLAUDE-findings.md` row 10. Finding: overlap (partial: the user's explicit instructions win over written guidance).
- using-97: `using-97-18` (as row 9)
  - `using-97-18` as row 9 quotes it: `using-97-18`: "Your human partner's instructions (CLAUDE.md, GEMINI.md, AGENTS.md, direct prompts) override everything below." (required)
- CLAUDE: `CLAUDE-29`: "If the repository guidance conflicts with framework conventions, correctness, security, explicit user instructions, or hard technical constraints, follow the constraint…" (required)

**using-97 and PLANS: a triggered skill is applied before the work it covers**

Source: `pairs/using-97-vs-PLANS-findings.md` row 1. Finding: overlap (partial: a triggered skill is applied before the work it covers).
- using-97: `using-97-01`: "When a user message matches a row in the Trigger Map, you MUST invoke the named skill before taking any other tool action and before writing your reply." (required)
- PLANS: `PLANS-14`: "apply them before the work is performed." (required)

**using-97 and PLANS: PLANS.md's lists of work and decisions that need a skill follow the Trigger Map row for row, without naming the skills**

Source: `pairs/using-97-vs-PLANS-findings.md` rows 3, 4, 5, merged as one overlap.
- Row 3. Finding: overlap (partial: implementation, refactors, API changes, build changes and completion review each bring in their skill before the work).
  - using-97: `using-97-07`: `writing-clean-code` — "Adding a new function/class, …" (required); `using-97-08`: `before-you-refactor` — "About to refactor, restructure, …" (required); `using-97-10`: `api-and-interface-design` — "Designing a public API, …" (required); `using-97-11`: `pre-commit-self-review` — "About to commit, finish a task, …" (required); `using-97-15`: `build-deploy-and-tooling` — "Authoring/changing build scripts, …" (required)
  - PLANS: `PLANS-65`: "…plus skills or guidance required before implementation, tests, refactors, API changes, build changes, documentation updates, architecture changes, or completion review." (required); `PLANS-63`: "Execution gates: `code-quality-review` at the end of each milestone that changes production code or adds or rewrites tests, before its validation gate" (required)
- Row 4. Finding: overlap (partial: a decision about module boundaries, public interfaces, state ownership, refactoring, tests, build or dependencies, observability, error handling or security boundaries brings in its skill before the decision is recorded).
  - using-97: `using-97-08` (as row 3); `using-97-09`: `testing-discipline` — "Writing tests, …" (required); `using-97-10` (as row 3); `using-97-12`: `error-and-correctness-traps` — "Writing error handling, …" (required); `using-97-13`: `security-and-trust-boundaries` — "Parsing user input, …" (required); `using-97-14`: `observability` — "… adding tracing, metrics, or structured-log calls; or making cross-process diagnosability decisions" (required); `using-97-15` (as row 3); `using-97-16`: `domain-modeling` — "… deciding where state lives" (required)
    - `using-97-08` as row 3 quotes it: `using-97-08`: `before-you-refactor` — "About to refactor, restructure, …" (required)
    - `using-97-10` as row 3 quotes it: `using-97-10`: `api-and-interface-design` — "Designing a public API, …" (required)
    - `using-97-15` as row 3 quotes it: `using-97-15`: `build-deploy-and-tooling` — "Authoring/changing build scripts, …" (required)
  - PLANS: `PLANS-62`: "…plus skills or guidance used before the plan records design decisions such as architecture, module boundaries, public interfaces, state ownership, refactoring strategy, test strategy, build or dependency changes, observability, error handling, security boundaries, frontend behavior, or documentation updates." (required)
- Row 5. Finding: overlap (partial: testing-discipline is invoked before tests are written).
  - using-97: `using-97-09`: `testing-discipline` — "Writing tests, designing test data, naming a test, choosing what to assert, or writing test helpers/mocks/fixtures" (required)
  - PLANS: `PLANS-64`: "…`testing-discipline` before writing or repairing tests" (required)

**using-97 and coding-quality: a failing test is first checked for a bug in the product code**

Source: `pairs/using-97-vs-coding-quality-findings.md` row 2. Finding: overlap (partial: a failing test is first checked for a bug in the product code before the test is blamed).
- using-97: `using-97-28`: "Otherwise fall back to … `pre-commit-self-review` step 2 (suspect your own code first) for general debugging." (required)
- coding-quality: `coding-quality-135`: "Check whether the failure reveals a product bug" (required)

**using-97 and coding-quality: the rules apply more lightly to scripts**

Source: `pairs/using-97-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: the rules are applied more lightly to scripts).
- using-97: `using-97-30`: "**Match principle weight to stage and stakes.**" (required); `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)
- coding-quality: `coding-quality-01`: "When coding other types of applications, such as scripts, data pipelines, framework glue, or codebases built around functional or data-oriented patterns, adjust them." (required)

### using-sp

**using-sp and CLAUDE: work is not exempt from its skills because it seems minor or was not named**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 8. Finding: overlap (partial: work is not exempt from the skills it triggers because it seems minor or because the request did not name that kind of work).
- using-sp: `using-sp-18`: ""This doesn't need a formal skill" — If a skill exists, use it." (required); `using-sp-20`: ""This doesn't count as a task" — Action = task. Check for skills." (required); `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)
- CLAUDE: `CLAUDE-47` (as row 2); `CLAUDE-48`: "Do not treat an execution plan as an exemption from skill use because the user asked to "execute the plan" rather than explicitly asking to write code." (required); `CLAUDE-49`: "Similarly, do not treat writing a spec as an exemption because the user did not explicitly ask to design or refactor." (required)
  - `CLAUDE-47` as row 2 quotes it: `CLAUDE-47`: "Scripts, guards, CI configuration, test tooling, diagnostic verbs and one-off measurement code are code: each skill's own trigger and non-trigger lists apply to them as written, and nothing is exempt for being "just tooling"." (required)

**using-sp and CLAUDE: the repository's own instructions win over conflicting skill guidance**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 9. Finding: overlap (partial: the repository's own instructions win over conflicting skill guidance).
- using-sp: `using-sp-26`: "User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior." (required); `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)
- CLAUDE: `CLAUDE-27`: "The repository design-guidance document takes precedence over conflicting skill guidance on matters of code structure, layering, naming, responsibility boundaries, and review standards." (required); `CLAUDE-28`: "Prefer the repository guidance over general design instincts or conflicting skill preferences." (unclear)

**using-sp and CLAUDE: only the user's explicit word lets a step of a required workflow be skipped**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 11. Finding: overlap (partial: the user's explicit word is what lets a step of a required workflow be skipped).
- using-sp: `using-sp-27` (as row 9)
  - `using-sp-27` as row 9 quotes it: `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)
- CLAUDE: `CLAUDE-16`: "If the user explicitly waives part of this flow for the current task, follow the user's instruction." (required)

**using-sp and CLAUDE: a subagent that finished without its report is not taken as having reported**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 16. Finding: overlap (partial: a subagent that finished without delivering its report is not taken as having reported).
- using-sp: `using-sp-44`: "…and chase any child that finished without reporting." (required)
- CLAUDE: `CLAUDE-79`: "A completion notification without the brief's deliverable is a stalled agent, not a report." (unclear)

**using-sp and CLAUDE: without a subagent tool, the agent does the work itself and does not improvise delegation**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 18. Finding: overlap (partial: without a subagent tool, the agent does not improvise delegation and does the work itself).
- using-sp: `using-sp-57`: "If no subagent tool is available, do not fabricate `Task` calls; execute sequentially in the current session or explain that the optional subagent capability is not installed." (required); `using-sp-72`: "If `delegate_task` is unavailable, do the work inline rather than inventing tool calls." (required); `using-sp-82`: "If no subagent tool is available, do the work inline rather than inventing tool calls." (required)
- CLAUDE: `CLAUDE-64` (as row 14); `CLAUDE-65`: "…do not emulate delegation by spawning nested CLI processes." (required)
  - `CLAUDE-64` as row 14 quotes it: `CLAUDE-64`: "In a harness without subagent support (e.g. Codex CLI), skip this section entirely…" (required)

**using-sp and CLAUDE: independent subagent work runs at the same time and dependent work in turn**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 20. Finding: overlap (partial: independent subagent work runs at the same time and dependent work in turn).
- using-sp: `using-sp-91`: "Issue multiple `invoke_agent` calls in the same response (or multiple `@generalist` invocations in one prompt) to run independent subagent work in parallel." (required); `using-sp-92`: "Keep dependent tasks sequential" (required); `using-sp-93`: "…but do not serialize independent subagent tasks just to preserve a simpler history." (required)
- CLAUDE: `CLAUDE-72`: "Run independent agents concurrently with disjoint file scopes…" (required); `CLAUDE-73`: "…serialize agents that touch the same files." (required)

**using-sp and PLANS: a step of a plan gets the skills it triggers, before the step**

Source: `pairs/using-sp-vs-PLANS-findings.md` row 2. Finding: overlap (partial: work done as a step of a plan gets the skills it triggers, before it is done).
- using-sp: `using-sp-04`: "**Invoke relevant or requested skills BEFORE any response or action** — including clarifying questions, exploring the codebase, or checking files. If it turns out wrong for the situation, you don't have to use it." (required); `using-sp-20`: ""This doesn't count as a task" — Action = task. Check for skills." (required)
- PLANS: `PLANS-13` (as row 1); `PLANS-14`: "apply them before the work is performed." (required)
  - `PLANS-13` as row 1 quotes it: `PLANS-13`: "When executing an ExecPlan, treat each implementation step as triggering the same skills it would trigger if requested directly" (required)

**using-sp and PLANS: workflow skills are used before planning settles the design**

Source: `pairs/using-sp-vs-PLANS-findings.md` row 4. Finding: overlap (partial: workflow skills are used before planning settles the design).
- using-sp: `using-sp-05`: "**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first." (required); `using-sp-09`: "When multiple skills apply, process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. … the rule holds for any of them." (required)
- PLANS: `PLANS-05`: "When writing an ExecPlan, use applicable workflow and design skills before the plan records design decisions." (required)

**using-sp and PLANS: a checklist of the plan's steps is kept current during the work**

Source: `pairs/using-sp-vs-PLANS-findings.md` row 10. Finding: overlap (partial: a checklist of the plan's steps is kept current during the work, each step ticked `- [x]` when done, and the list changed when the plan changes).
- using-sp: `using-sp-62`: "At the start of any multi-step task, create the task artifact listing every step of your plan." (required); `using-sp-63`: "As you complete each step, edit the artifact to mark it done (`- [x]`)." (required); `using-sp-64`: "If the plan changes, update the checklist." (required); `using-sp-65`: "Keep it current — it is your source of truth for what remains" (required)
- PLANS: `PLANS-09`: "Keep all sections current" (required); `PLANS-58`: "Update these sections during execution, not after." (required); `PLANS-77` (as row 9)
  - `PLANS-77` as row 9 quotes it: `PLANS-77`: "`- [ ] (YYYY-MM-DD HH:MMZ) <Concrete deliverable>` … `- [x] (YYYY-MM-DD HH:MMZ) <Completed item>`" (unclear)

## The same instruction in three or more skills

Each entry follows overlap rows across pair files to one instruction that three or more skills hold. It lists every skill and document holding it, with the passages as the linking rows quote them, and notes how their strengths differ. A document is listed when a linking row shows it holding the instruction. Entries are grouped under the first skill, in the README's order, that holds them.

### clean-code

**A domain type in place of a primitive parameter**

Skills: clean-code, api-design, domain, refactor (4). Documents: coding-quality.md, in part.

Linking rows: `clean-code-vs-api-design` rows 2, 3, 4; `clean-code-vs-domain` rows 4, 6; `api-design-vs-domain` rows 3, 4; `api-design-vs-refactor` row 5; `domain-vs-refactor` row 3; `refactor-vs-coding-quality` row 6.

- clean-code:
  - `clean-code-23`: "*Check:* every parameter that could be a domain type is one (or there's a named reason it's not — measured perf, language limitation, deferred to a tracked issue)." (required) (`clean-code-vs-api-design` row 2)
  - `clean-code-64`: "No primitive parameter where a domain-specific type would shrink the function's input space — or there's a named reason recorded." (required) (`clean-code-vs-api-design` row 3)
  - `clean-code-55`: "I'll use `int`/`string` for now — we can wrap it later." … "A domain type collapses the function to something checkable." (unclear) (`clean-code-vs-api-design` row 4)
- api-design:
  - `api-design-34`: "**Prefer domain-specific types to primitives.**" (recommended) (`clean-code-vs-api-design` row 2)
  - `api-design-67`: "… No public parameter is a primitive where a domain type would close a class of bugs." (required) (`clean-code-vs-api-design` row 3)
  - `api-design-51`: "It takes a `string` — callers can pass whatever." → "… A named type closes the door on the Mars-Orbiter class of bugs." (required) (`clean-code-vs-api-design` row 4)
- domain:
  - `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required) (`clean-code-vs-domain` row 4)
  - `domain-51`: "I'll use a `string` for the email — we validate it on input." → "Smart constructor instead. …" (required) (`clean-code-vs-domain` row 6)
  - `domain-53`: "Both `userId` and `accountId` are `string` — argument order is enough." → "… Brand the types (`UserId`, `AccountId`) so swapped arguments fail at compile time." (required) (`api-design-vs-domain` row 4)
- refactor (partial: a long list of primitives becomes one parameter object):
  - `refactor-58`: "This function already takes seven primitives — I'll just add an eighth." → "Extract a class / dataclass / parameter object before adding the eighth." (required) (`api-design-vs-refactor` row 5)
- coding-quality (partial: a missing concept is looked for before a parameter list grows):
  - `coding-quality-30`: "More than three parameters often signal missing structure, confused ownership, or weak boundaries. Look for the missing concept before adding another parameter." (required) (`refactor-vs-coding-quality` row 6)

Strength: api-design-34 is recommended ("Prefer") while api-design-67 and -51 are required. clean-code-23 and -64 are required but accept a named or recorded reason; clean-code-55 is unclear. domain-28 is required, but the same skill's domain-21 says a dict is right in a small script (row 5 of clean-code-vs-domain). refactor-58 and coding-quality-30 are required and apply only once a parameter list is long, at different lengths.

**Behavior sits on the type that owns the state it uses**

Skills: clean-code, api-design, domain, refactor (4). Documents: coding-quality.md.

Linking rows: `clean-code-vs-api-design` row 9; `clean-code-vs-domain` row 10; `clean-code-vs-refactor` row 18; `api-design-vs-domain` rows 9, 10; `api-design-vs-refactor` row 4; `clean-code-vs-coding-quality` row 11; `api-design-vs-coding-quality` row 3; `domain-vs-coding-quality` row 6; `refactor-vs-coding-quality` row 5.

- clean-code:
  - `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required) (`clean-code-vs-api-design` row 9)
- api-design:
  - `api-design-27`: "**Encapsulate behavior, not just state.**" (required) (`clean-code-vs-api-design` row 9)
  - `api-design-28`: "If `Order.addItem` needs a credit check, the credit limit and the check belong on `Customer`, and `Order` asks `Customer`." (required) (`api-design-vs-domain` row 9)
- domain:
  - `domain-26`: "**Make implicit relationships explicit as types or methods.**" (required) (`api-design-vs-domain` row 9)
  - `domain-27`: "If the rule is "some traders cannot view some portfolios," prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended) (`clean-code-vs-domain` row 10)
  - `domain-49`: "This rule is just a one-line `if` — no need for a domain method." → "If the same `if` recurs across the codebase representing the same business rule, it's a method on a domain type. Encapsulate it." (required) (`api-design-vs-domain` row 10)
- refactor:
  - `refactor-92`: "A method on `A` that calls `b.x()`, `b.y()`, `b.z()` and barely touches `A`'s own state is on the wrong type. … The response is **Move Method** …" (required) (`clean-code-vs-refactor` row 18)
- coding-quality:
  - `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended) (`clean-code-vs-coding-quality` row 11)

Strength: clean-code-85, api-design-27 and -28, domain-26 and refactor-92 are required. domain-27 is recommended ("prefer"), and domain-49 requires the method only once the same rule recurs. coding-quality-02 is recommended ("Prefer"). The clean-code and refactor rows are in the on-demand principles.md files.

**Callers cannot set fields in a way that breaks the type's rules**

Skills: clean-code, api-design, domain (3). Documents: coding-quality.md.

Linking rows: `clean-code-vs-api-design` row 10; `clean-code-vs-domain` row 7; `api-design-vs-domain` row 11; `clean-code-vs-coding-quality` row 12; `api-design-vs-coding-quality` row 4; `domain-vs-coding-quality` row 3.

- clean-code:
  - `clean-code-86`: "Discourage setters that let callers break invariants." (unclear) (`clean-code-vs-api-design` row 10)
  - `clean-code-78`: "Immutability where it fits." (recommended) (`clean-code-vs-domain` row 7)
- api-design:
  - `api-design-49`: "I'll expose the field with a getter and setter — callers know what to do." → "You've pushed the business rule into every caller. Encapsulate the behavior on the type that owns the state." (required) (`clean-code-vs-api-design` row 10)
- domain:
  - `domain-45`: "It's just a data class — five mutable fields with getters and setters." → "Default to immutable value types; reach for mutability only when the concept inherently has identity over time." (required) (`api-design-vs-domain` row 11)
- coding-quality:
  - `coding-quality-23`: "A class must not expose mutable state or mutable object references that let callers bypass its invariants." (required) (`clean-code-vs-coding-quality` row 12)

Strength: clean-code-86 is unclear ("Discourage") and clean-code-78 recommended ("where it fits"); api-design-49, domain-45 and coding-quality-23 are required. The remedies differ: behavior on the type (api-design), immutable values unless the concept has identity (domain), no exposed mutable state (coding-quality).

**One responsibility per unit, and a unit with more is split**

Skills: clean-code, api-design, refactor (3). Documents: coding-quality.md.

Linking rows: `clean-code-vs-api-design` rows 5, 6; `clean-code-vs-refactor` rows 6, 7, 9; `api-design-vs-refactor` row 2; `clean-code-vs-coding-quality` rows 1, 2; `api-design-vs-coding-quality` rows 10, 11; `refactor-vs-coding-quality` row 3.

- clean-code:
  - `clean-code-24`: "**One reason to change per unit.** … a function, class, or module should have one reason to change." (unclear) (`clean-code-vs-api-design` row 5)
  - `clean-code-25`: "Split along axes of change, not axes of "things that share a noun."" (required) (`clean-code-vs-refactor` row 7)
  - `clean-code-57`: "Every function on this class belongs together — they all touch `Order`." … "Ask what changes for what reason; if the answers differ, split." (required) (`clean-code-vs-api-design` row 6)
- api-design:
  - `api-design-31`: "The exported surface should have one reason for callers to depend on it." (unclear) (`clean-code-vs-api-design` row 5)
  - `api-design-57`: "This class is the right home for it — it's already imported here." → "… The exported surface should have one reason for callers to depend on it; split it." (required) (`clean-code-vs-api-design` row 6)
- refactor:
  - `refactor-85`: "a function, class, or module should have no more than one reason to change." (unclear) (`clean-code-vs-refactor` row 6)
  - `refactor-87`: "… then split along the axes of change rather than along axes of 'things that share a noun.'" (required) (`clean-code-vs-refactor` row 7)
  - `refactor-55`: "The function does X *and also* Y, but they're related." → "State the unit's responsibility in one sentence; if you can't without 'and also,' split." (required) (`api-design-vs-refactor` row 2)
  - `refactor-88`: "this skill names the trigger to *consider* the split on existing code" (recommended) (`clean-code-vs-refactor` row 9)
- coding-quality:
  - `coding-quality-05`: "A class should represent a single concept or action." (unclear) (`clean-code-vs-coding-quality` row 1)
  - `coding-quality-06`: "Do not grow god classes." (required) (`clean-code-vs-coding-quality` row 2)
  - `coding-quality-17`: "Extend an existing layer, class, or method only when the new behavior fits its current responsibility or is a natural extension of it." (required) (`api-design-vs-coding-quality` row 11)

Strength: The principle itself is unclear in every source (clean-code-24, api-design-31, refactor-85, coding-quality-05). The split is required in clean-code-25 and -57, api-design-57, refactor-55 and -87, and coding-quality-06 and -17, but only recommended in refactor-88 ("consider"). clean-code-24 and refactor-85 are nearly the same sentence, and clean-code-25 and refactor-87 are the same wording.

**A unit or a change is stated in one sentence without "and also"**

Skills: clean-code, refactor, self-review (3). Documents: none.

Linking rows: `clean-code-vs-refactor` row 8; `api-design-vs-refactor` row 2; `refactor-vs-self-review` rows 2, 8; `build-tooling-vs-self-review` row 1.

- clean-code (for a function, class or module):
  - `clean-code-27`: "*Check:* the responsibility of each function/class/module fits in one sentence with no "and also."" (required) (`clean-code-vs-refactor` row 8)
- refactor (for a unit, and for the whole change):
  - `refactor-86`: "As a refactoring trigger, the test is verbal — can you state the unit's responsibility in one sentence with no 'and also'?" (required) (`clean-code-vs-refactor` row 8)
  - `refactor-55`: "The function does X *and also* Y, but they're related." → "State the unit's responsibility in one sentence; if you can't without 'and also,' split." (required) (`api-design-vs-refactor` row 2)
  - `refactor-29`: "**State the goal in one sentence.** 'I am restructuring X so that Y.'" (required) (`refactor-vs-self-review` row 2)
  - `refactor-66`: "You can describe the change to the user in two sentences without saying 'and also.'" (required) (`refactor-vs-self-review` row 8)
- self-review (for a commit or summary):
  - `self-review-31`: "If the sentence contains "and also" or "various", the commit is two commits. Split it." (required) (`build-tooling-vs-self-review` row 1)
  - `self-review-61`: "The commit (or summary) can be described in one sentence with no "and also."" (required) (`refactor-vs-self-review` row 8)

Strength: All are required. The test is the same; the object differs. clean-code and refactor apply it to a unit, refactor and self-review to a change. No row compares clean-code with self-review on it.

**When unsure whether a skill applies, invoke it**

Skills: clean-code, api-design, testing, domain, build-tooling, refactor, using-97, using-sp (8). Documents: none.

Linking rows: `clean-code-vs-using-sp` row 2; `api-design-vs-using-sp` row 2; `testing-vs-using-97` row 2; `testing-vs-using-sp` row 2; `domain-vs-using-97` row 2; `domain-vs-using-sp` row 2; `build-tooling-vs-using-sp` row 2; `refactor-vs-using-97` row 4; `refactor-vs-using-sp` row 3; `using-97-vs-using-sp` rows 5, 19.

- clean-code:
  - `clean-code-07`: "If you're unsure whether the change is non-trivial, ask: *would a reviewer pause on this hunk to think about it?* If yes, invoke." (required) (`clean-code-vs-using-sp` row 2)
- api-design:
  - `api-design-12`: "If you're not sure whether a change is "public," ask: *will any code outside this file depend on the shape of what I'm about to write?* If yes, invoke." (required) (`api-design-vs-using-sp` row 2)
- testing:
  - `testing-05`: "If you're not sure whether a change counts as 'writing a test,' **invoke anyway**" (required) (`testing-vs-using-97` row 2)
- domain:
  - `domain-13`: "If you're not sure whether a change introduces a *new domain concept* (vs. a local helper), **invoke anyway** …" (required) (`domain-vs-using-97` row 2)
- build-tooling:
  - `build-tooling-26`: "If you're not sure whether a change counts as "authoring infrastructure," **invoke anyway** …" (required) (`build-tooling-vs-using-sp` row 2)
- refactor:
  - `refactor-21`: "If you're not sure whether a change counts as a refactor, **invoke anyway**" (required) (`refactor-vs-using-97` row 4)
- using-97:
  - `using-97-37`: "The trigger almost matches but not quite." → "Almost-matches are the easiest to rationalize past. Invoke; the skill will tell you if it doesn't apply." (required) (`testing-vs-using-97` row 2)
  - `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required) (`using-97-vs-using-sp` row 5)
- using-sp:
  - `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required) (`using-97-vs-using-sp` row 5)

Strength: All are required. The thresholds differ: a reviewer would pause (clean-code), code outside the file depends on it (api-design), "invoke anyway" (testing, domain, build-tooling, refactor), an almost-match (using-97-37), a 1% chance (using-sp-02, using-97-03).

**No dead code and no commented-out blocks**

Skills: clean-code, build-tooling, refactor, recv-review (4). Documents: none.

Linking rows: `clean-code-vs-build-tooling` rows 5, 6; `clean-code-vs-refactor` row 14; `build-tooling-vs-refactor` row 4; `clean-code-vs-recv-review` row 2.

- clean-code:
  - `clean-code-62`: "No dead code, no commented-out blocks, no speculative parameters or configuration knobs." (required) (`clean-code-vs-build-tooling` row 5)
- build-tooling:
  - `build-tooling-37`: "delete dead branches" (required) (`clean-code-vs-build-tooling` row 5)
  - `build-tooling-142`: "fearless changes (no commented-out "just in case" blocks)" (unclear) (`clean-code-vs-build-tooling` row 6)
- refactor:
  - `refactor-63`: "No file you touched is left in a half-refactored state — no dead code, no commented-out blocks, no `TODO: finish this`." (required) (`clean-code-vs-refactor` row 14)
- recv-review (partial: unused code, removed after asking):
  - `recv-review-37`: "IF unused: "This endpoint isn't called. Remove it (YAGNI)?"" (required) (`clean-code-vs-recv-review` row 2)

Strength: All are required except build-tooling-142, which is unclear and given as a benefit of version control.

**A repeated manual process is automated**

Skills: clean-code, build-tooling, testing (3). Documents: none.

Linking rows: `clean-code-vs-testing` row 4; `clean-code-vs-build-tooling` rows 1, 2; `testing-vs-build-tooling` row 4.

- clean-code:
  - `clean-code-93`: "*Repetition in process calls for automation* — manual testing is slow and unreliable (use automated suites)" (required) (`clean-code-vs-build-tooling` row 1)
  - `clean-code-95`: "painful repeated processes should be standardized so there's only one way to do them." (unclear) (`clean-code-vs-build-tooling` row 2)
- build-tooling:
  - `build-tooling-77`: "**Step back when you notice yourself doing the same manual sequence twice — automate it.**" (required) (`clean-code-vs-build-tooling` row 1)
  - `build-tooling-78`: "The deploy you click through, the report you copy-paste, the file you reformat by hand — wrap each in a script the first time you repeat it." (required) (`clean-code-vs-build-tooling` row 2)
  - `build-tooling-79`: "Misconceptions to refuse: "automation is just for testing" (no — also for build, package, deploy, doc generation, reporting)" (required) (`testing-vs-build-tooling` row 4)
- testing (for cross-platform test matrices):
  - `testing-78`: "Cross-platform matrices (32/64-bit × OS × protocol) … automate them and schedule the run when nobody is competing for the hardware." (required) (`clean-code-vs-testing` row 4)

Strength: All are required except clean-code-95, which is unclear ("should"). clean-code-93 and testing-78 are in the on-demand principles.md files.

**Each piece of knowledge has one definition**

Skills: clean-code, domain, build-tooling (3). Documents: coding-quality.md.

Linking rows: `clean-code-vs-domain` row 8; `clean-code-vs-build-tooling` row 4; `clean-code-vs-coding-quality` rows 6, 7; `domain-vs-coding-quality` row 4.

- clean-code:
  - `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** …" (required) (`clean-code-vs-domain` row 8)
- domain:
  - `domain-38`: "**Place the concept in one canonical location.** One file, one module, one table — not three competing definitions." (required) (`clean-code-vs-domain` row 8)
  - `domain-39`: "… stop and unify before adding a third." (required) (`domain-vs-coding-quality` row 4)
- build-tooling:
  - `build-tooling-36`: "factor out duplication" (required) (`clean-code-vs-build-tooling` row 4)
- coding-quality:
  - `coding-quality-26`: "No two classes should have duplicate or overlapping responsibilities" (unclear) (`domain-vs-coding-quality` row 4)
  - `coding-quality-27`: "[No two classes should have …] and no two methods duplicate or overlapping logic." (unclear) (`clean-code-vs-coding-quality` row 6)
  - `coding-quality-45`: "Do not duplicate error message strings. If two paths generate the same error message, get the message from a single location in the code." (required) (`clean-code-vs-coding-quality` row 7)

Strength: clean-code-44, domain-38 and -39, build-tooling-36 and coding-quality-45 are required; coding-quality-26 and -27 are unclear ("should"). Among the skills, the pair files link domain and build-tooling to clean-code only.

**Code is written and checked for a reader without the author's context**

Skills: clean-code, self-review, testing, cq-review (4). Documents: coding-quality.md.

Linking rows: `clean-code-vs-self-review` row 4; `testing-vs-self-review` row 2; `self-review-vs-cq-review` row 3; `clean-code-vs-coding-quality` row 22; `self-review-vs-coding-quality` row 3.

- clean-code:
  - `clean-code-01`: "Code is read far more often than it is written, so optimize the artifact for the next reader." (required) (`clean-code-vs-coding-quality` row 22)
  - `clean-code-52`: "I'll comment what the code is doing so the reader follows along." … "Rename, extract, or simplify until the code says what the comment was going to." (required) (`clean-code-vs-self-review` row 4)
- self-review:
  - `self-review-13`: "**Re-read the diff as a stranger** … Open the diff fresh and read it top to bottom without context." (required) (`self-review-vs-cq-review` row 3)
  - `self-review-14`: "… rename, comment, or restructure until the diff explains itself." (required) (`clean-code-vs-self-review` row 4)
- testing:
  - `testing-14`: "**Write the test for the next person who has to read it.**" (required) (`testing-vs-self-review` row 2)
  - `testing-55`: "I know what this test means — I just wrote it." → "Name the scenario, structure as context/act/assert, hide scaffolding." (required) (`testing-vs-self-review` row 2)
- cq-review:
  - `cq-review-54`: "Judge the code as a new reader would." (required) (`self-review-vs-cq-review` row 3)
- coding-quality:
  - `coding-quality-38`: "Prefer code that a reader can understand quickly over clever compactness." (recommended) (`clean-code-vs-coding-quality` row 22)

Strength: All are required except coding-quality-38, which is recommended ("Prefer"). The pair files link each skill to self-review; self-review has the author imitate a stranger, cq-review hands the diff to an actual one.

### api-design

**Input is checked at the boundary where it enters**

Skills: api-design, error-traps, domain, debugging (4). Documents: none.

Linking rows: `api-design-vs-error-traps` row 1; `api-design-vs-domain` rows 5, 6; `api-design-vs-debugging` row 1.

- api-design:
  - `api-design-100`: "At a public API boundary, parse untrusted input into a domain type that proves its shape; do not "validate and pass through" a primitive." (required) (`api-design-vs-error-traps` row 1)
  - `api-design-62`: "I'll validate the input and pass the raw `string` downstream." → "Parse, don't validate. Return a parsed domain type from the boundary; downstream code receives the proven shape, not the raw primitive." (required) (`api-design-vs-domain` row 5)
- error-traps:
  - `error-traps-61`: "Validate at the entry point" (required) (`api-design-vs-error-traps` row 1)
  - `error-traps-80`: "I'll validate after the DB lookup — saves a branch." → "Validate at the entry; fail fast." (required) (`api-design-vs-error-traps` row 1)
- domain:
  - `domain-51`: "I'll use a `string` for the email — we validate it on input." → "Smart constructor instead. The type itself carries the proof; downstream code receives `EmailAddress`, not `string`, and never re-validates." (required) (`api-design-vs-domain` row 5)
  - `domain-72`: "A domain type is constructed only through a function that enforces its invariant." (unclear) (`api-design-vs-domain` row 6)
- debugging:
  - `debugging-121`: "Layer 1: Entry Point Validation **Purpose:** Reject obviously invalid input at API boundary" (required) (`api-design-vs-debugging` row 1)

Strength: All are required except domain-72, which is unclear. The pair files link each skill to api-design only. api-design and domain want a parsed type passed on; error-traps says "validate"; the pair file api-design-vs-debugging records a contradiction because debugging's own example passes the checked string on.

**A test is written first, or otherwise seen failing for the right reason, before it is trusted**

Skills: testing, refactor, debugging, cq-review, api-design (5). Documents: CLAUDE.md, coding-quality.md and PLANS.md.

Linking rows: `api-design-vs-testing` row 4; `testing-vs-refactor` row 4; `testing-vs-debugging` row 3; `refactor-vs-debugging` row 4; `testing-vs-cq-review` row 2; `testing-vs-CLAUDE` row 2; `testing-vs-PLANS` row 2; `testing-vs-coding-quality` row 10; `refactor-vs-coding-quality` row 12; `debugging-vs-CLAUDE` row 2; `debugging-vs-coding-quality` row 10; `cq-review-vs-PLANS` row 4; `cq-review-vs-coding-quality` row 3.

- testing:
  - `testing-37`: "Write the test first where you can." (recommended) (`testing-vs-refactor` row 4)
  - `testing-36`: "**Watch it fail for the right reason.**" (required) (`testing-vs-coding-quality` row 10)
  - `testing-38`: "For existing code, break the specific behavior the test names and confirm it fails with a readable message; if it still passes, the test never reaches that behavior." (required) (`testing-vs-coding-quality` row 10)
  - `testing-67`: done when: "You verified the test fails for the right reason — by introducing a deliberate bug on a private branch and reading the failure message." (required) (`testing-vs-coding-quality` row 10)
- refactor:
  - `refactor-61`: "Any new behavior or new edge case has a new test" (required) (`testing-vs-refactor` row 4)
  - `refactor-62`: "(write it under TDD per `superpowers/test-driven-development`)" (required) (`testing-vs-refactor` row 4)
- debugging:
  - `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required) (`testing-vs-debugging` row 3)
  - `debugging-46`: "MUST have before fixing" (required) (`testing-vs-debugging` row 3)
  - `debugging-47`: "Use the `superpowers:test-driven-development` skill for writing proper failing tests" (required) (`refactor-vs-debugging` row 4)
- cq-review (the reviewer names a bug that would make the test fail):
  - `cq-review-64`: "For each added or rewritten test, name the requirement it protects and a one-line bug in the code under test that would make it fail." (required) (`testing-vs-cq-review` row 2)
  - `cq-review-65`: "Report a test for which you cannot name one." (required) (`testing-vs-cq-review` row 2)
- api-design (partial: call sites written before the API, a test being one place for them):
  - `api-design-20`: "Before the API exists, write a handful of realistic call sites — on a whiteboard, in a scratch file, in a test." (required) (`api-design-vs-testing` row 4)
- CLAUDE:
  - `CLAUDE-60`: "A new or changed test counts as evidence only after it has been seen failing for the right reason (`coding-quality.md` § Test reliability)." (required) (`testing-vs-CLAUDE` row 2)
- coding-quality:
  - `coding-quality-92`: "See every new or changed test fail for the right reason before relying on it: write it first, or break the behavior it names and confirm it fails with a readable message." (required) (`testing-vs-coding-quality` row 10)
  - `coding-quality-94`: "If the test still passes with the behavior broken, it never reaches that behavior: fix the setup, or test it at a level that can reach it." (required) (`testing-vs-coding-quality` row 10)
  - `coding-quality-93`: "Failing only because the code does not exist yet is not enough." (required) (`refactor-vs-coding-quality` row 12)
- PLANS:
  - `PLANS-88`: "New or changed tests: <for each, the requirement it protects and how it was seen failing: written first, or the mutation tried>" (unclear) (`testing-vs-PLANS` row 2)

Strength: Writing the test first is recommended in testing-37 ("where you can") but required in refactor-62 and debugging-46 ("MUST"). Seeing the test fail is required in testing, CLAUDE.md and coding-quality.md; PLANS-88 is unclear because it is a skeleton placeholder. The accepted routes differ: testing-67 demands a deliberate bug, debugging allows only test-first, coding-quality-92 accepts either.

**A dependency stays substitutable in tests, and a test that is hard to write is fixed in the design**

Skills: api-design, error-traps, testing, build-tooling (4). Documents: coding-quality.md.

Linking rows: `api-design-vs-error-traps` row 5; `api-design-vs-testing` row 3; `api-design-vs-coding-quality` row 12; `error-traps-vs-coding-quality` rows 3, 4; `testing-vs-coding-quality` row 19; `build-tooling-vs-coding-quality` row 2.

- api-design:
  - `api-design-42`: "Treat testability as a design constraint." (required), where decision 8 says "Locking everything down with `final` / `sealed` / singleton / static … makes callers' code untestable" (`api-design-vs-error-traps` row 5)
  - `api-design-53`: "I'll mark everything `final` / `sealed` to keep my options open." → "Locked-down APIs are untestable for the code that uses them. Write a test of a *caller* before you decide what to seal." (required) (`api-design-vs-testing` row 3)
- error-traps:
  - `error-traps-95`: "any new singleton is justified, narrowly scoped, and accessed through an interface that can be substituted in tests." (required) (`api-design-vs-error-traps` row 5)
  - `error-traps-51`: "everywhere else, accept the dependency through a parameter typed by interface." (required) (`api-design-vs-error-traps` row 5)
- testing:
  - `testing-58`: "The test setup is fifty lines, then a one-line assert — but it works." → "Test pain is design pressure. If the setup dwarfs the body, reshape the production code. Do not mock harder." (required) (`api-design-vs-testing` row 3)
  - `testing-84`: "when a test is hard to write, the design is wrong; reshape the production code rather than mocking harder." (required) (`api-design-vs-testing` row 3)
- build-tooling (partial: an interface for a different reason, swapping the tool later):
  - `build-tooling-54`: "isolate each external tool behind an internal interface so it can be swapped later with bounded pain." (required) (`build-tooling-vs-coding-quality` row 1)
- coding-quality:
  - `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required) (`api-design-vs-coding-quality` row 12)
  - `coding-quality-11`: "Prefer expressing dependencies as injection of interfaces." (recommended) (`error-traps-vs-coding-quality` row 3)

Strength: All are required except coding-quality-11, which is recommended ("Prefer"). No row compares error-traps with testing on it.

### error-traps

**Early-stage code gets the simplest thing that works**

Skills: error-traps, observability, build-tooling, using-97, domain (5). Documents: coding-quality.md, in part.

Linking rows: `error-traps-vs-observability` row 2; `error-traps-vs-build-tooling` row 5; `error-traps-vs-using-97` rows 2, 3; `observability-vs-build-tooling` row 4; `observability-vs-using-97` rows 2, 3; `build-tooling-vs-using-97` rows 2, 3; `domain-vs-using-97` row 5; `using-97-vs-coding-quality` row 3.

- error-traps:
  - `error-traps-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended) (`error-traps-vs-using-97` row 2)
- observability:
  - `observability-03`: "These checks matter most when adding a request handler, RPC, or background job that will run in production with users depending on diagnosability. In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended) (`observability-vs-using-97` row 2)
- build-tooling:
  - `build-tooling-08`: "In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works." (recommended) (`build-tooling-vs-using-97` row 2)
- using-97:
  - `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended) (`error-traps-vs-using-97` row 2)
  - `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required) (`error-traps-vs-using-97` row 3)
- domain (partial: a small script only):
  - `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required) (`domain-vs-using-97` row 5)
- coding-quality (partial: scripts and other kinds of code):
  - `coding-quality-01`: "When coding other types of applications, such as scripts, data pipelines, framework glue, or codebases built around functional or data-oriented patterns, adjust them." (required) (`using-97-vs-coding-quality` row 3)

Strength: The shared clause is recommended ("prefer") in error-traps-03, observability-03, build-tooling-08 and using-97-31, nearly word for word. using-97-32 makes it required ("Don't retrofit"), as does domain-21 for a small script and coding-quality-01 ("adjust them").

**A swallowed exception is a defect**

Skills: error-traps, self-review, using-97 (3). Documents: coding-quality.md, in a general form.

Linking rows: `error-traps-vs-self-review` row 1; `error-traps-vs-using-97` row 6; `self-review-vs-using-97` row 4; `error-traps-vs-coding-quality` row 1; `self-review-vs-coding-quality` row 4.

- error-traps:
  - `error-traps-25`: "**Never write the empty `catch`.** `try { ... } catch (...) {}` silently swallows everything." (required) (`error-traps-vs-self-review` row 1)
- self-review:
  - `self-review-19`: "**Swallowed exceptions.** Broad `except:` / `except Exception:` / `catch (Throwable)` blocks with `pass`, an empty body, or a comment-only body …" (required) (`error-traps-vs-self-review` row 1)
- using-97:
  - `using-97-24`: "and as you read, scan for unsafe code adjacent to your edit (hardcoded credentials, string-built SQL/shell, unsafe deserialization on untrusted input, swallowed exceptions)." (required) (`error-traps-vs-using-97` row 6)
- coding-quality:
  - `coding-quality-40`: "Handle errors explicitly" (required) (`error-traps-vs-coding-quality` row 1)
  - `coding-quality-41`: "[Handle errors explicitly] and make failure modes clear." (required) (`self-review-vs-coding-quality` row 4)

Strength: All are required. error-traps forbids writing one; self-review and using-97 look for existing ones beside the edit and, outside the diff, only report them.

### testing

**A failing or flaky test is investigated, and the code is suspected before the test**

Skills: testing, refactor, self-review, debugging, using-97 (5). Documents: coding-quality.md.

Linking rows: `testing-vs-refactor` row 5; `testing-vs-self-review` row 1; `testing-vs-debugging` row 2; `refactor-vs-self-review` row 5; `refactor-vs-debugging` row 2; `self-review-vs-debugging` row 1; `testing-vs-coding-quality` row 14; `refactor-vs-coding-quality` row 13; `self-review-vs-coding-quality` row 6; `debugging-vs-coding-quality` row 7; `using-97-vs-coding-quality` row 2.

- testing:
  - `testing-44`: "**Repairing a flaky test:** find out first whether it shows a product bug." (required) (`testing-vs-refactor` row 5)
- refactor:
  - `refactor-51`: "'The tests are failing but it's just flaky — I'll keep going.' … Stop, investigate, fix or revert. Don't push through." (required) (`testing-vs-refactor` row 5)
- self-review:
  - `self-review-27`: "**Suspect your own code first.** Before you blame the framework, the library, or the flaky test, assume the bug is yours." (required) (`testing-vs-self-review` row 1)
  - `self-review-29`: "Reach for "compiler bug" only after you have ruled out yours." (required) (`self-review-vs-debugging` row 1)
- debugging:
  - `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required) (`testing-vs-debugging` row 2)
  - `debugging-05`: "Use for ANY technical issue: - Test failures …" (required) (`refactor-vs-debugging` row 2)
- using-97 (only as a pointer to self-review's step):
  - `using-97-28`: "Otherwise fall back to … `pre-commit-self-review` step 2 (suspect your own code first) for general debugging." (required) (`using-97-vs-coding-quality` row 2)
- coding-quality:
  - `coding-quality-134`: "Do not weaken assertions or raise timeouts to make a flaky test pass." (required) (`refactor-vs-coding-quality` row 13)
  - `coding-quality-135`: "Check whether the failure reveals a product bug" (required) (`refactor-vs-coding-quality` row 13)
  - `coding-quality-136`: "then take one of three outcomes …: make it deterministic; move the timing-sensitive part to a level where timing can be controlled; or remove the test and record the coverage gap." (required) (`refactor-vs-coding-quality` row 13)

Strength: All are required. testing, refactor, self-review and debugging are compared pairwise on it in all six pairs. The next steps differ: coding-quality and testing allow removing the test, refactor allows a revert, and debugging runs its four phases.

**State the goal in one sentence and check that, not only that the tests pass**

Skills: testing, refactor, debugging (3). Documents: CLAUDE.md.

Linking rows: `testing-vs-CLAUDE` row 3; `refactor-vs-CLAUDE` row 1; `debugging-vs-CLAUDE` row 1.

- testing (for each test, before writing it):
  - `testing-32`: "**Write the requirement sentence first.** One sentence saying what the user or caller relies on." (required) (`testing-vs-CLAUDE` row 3)
  - `testing-33`: "The test name states it; the assertion checks it, not how the code produces it." (required) (`testing-vs-CLAUDE` row 3)
- refactor (for a refactor, before the first edit):
  - `refactor-29`: "**State the goal in one sentence.** 'I am restructuring X so that Y.'" (required) (`refactor-vs-CLAUDE` row 1)
  - `refactor-59`: "You are done when **all** of the following are true: … The goal sentence from checklist step 3 is satisfied." (required) (`refactor-vs-CLAUDE` row 1)
- debugging (partial: asks whether the issue is actually resolved):
  - `debugging-52`: "**Verify Fix** - Test passes now? - No other tests broken? - Issue actually resolved?" (required) (`debugging-vs-CLAUDE` row 1)
- CLAUDE:
  - `CLAUDE-57`: "Before claiming a feature or fix is complete, identify the user-visible goal or acceptance behavior in one sentence." (required) (`testing-vs-CLAUDE` row 3)
  - `CLAUDE-58`: "Verification must prove that goal, not just prove that code changed or tests pass." (required) (`testing-vs-CLAUDE` row 3)

Strength: All are required. The chain runs only through CLAUDE.md: no row compares the three skills with each other on it.

### build-tooling

**One logical change per commit, and a fix is not bundled with other work**

Skills: build-tooling, refactor, self-review, debugging (4). Documents: none.

Linking rows: `build-tooling-vs-refactor` row 2; `build-tooling-vs-self-review` row 1; `refactor-vs-self-review` row 3; `build-tooling-vs-debugging` row 4; `self-review-vs-debugging` row 6.

- build-tooling:
  - `build-tooling-30`: "Each commit should isolate one logical change" (unclear) (`build-tooling-vs-refactor` row 2)
  - `build-tooling-94`: "… One commit per logical change, with a message that names the intent, is the contract." (required) (`build-tooling-vs-refactor` row 2)
- refactor:
  - `refactor-34`: "Refactor in **many small commits, not one massive change.**" (required) (`build-tooling-vs-refactor` row 2)
  - `refactor-45`: "'I'll do it all in one big PR — easier to review.' … Many small commits keep tests green and changes reviewable." (required) (`refactor-vs-self-review` row 3)
- self-review:
  - `self-review-30`: "**Know what your next commit is.** State, in one sentence, what this commit does." (required) (`build-tooling-vs-self-review` row 1)
  - `self-review-31`: "If the sentence contains "and also" or "various", the commit is two commits. Split it." (required) (`build-tooling-vs-self-review` row 1)
  - `self-review-51`: ""I'll squash this giant commit and figure out the message later." … Split it or throw the speculative parts away." (required) (`refactor-vs-self-review` row 3)
- debugging:
  - `debugging-49`: "ONE change at a time" (required) (`build-tooling-vs-debugging` row 4)
  - `debugging-51`: "No bundled refactoring" (required) (`build-tooling-vs-debugging` row 4)
  - `debugging-50`: "No "while I'm here" improvements" (required) (`self-review-vs-debugging` row 6)

Strength: All are required except build-tooling-30, which is unclear ("should"). debugging keeps other changes out of a fix altogether; self-review lets them through as a separate commit; refactor sizes commits so each keeps the tests green.

**A hard-coded credential is a defect**

Skills: build-tooling, self-review, using-97 (3). Documents: none.

Linking rows: `build-tooling-vs-self-review` row 5; `build-tooling-vs-using-97` row 6; `self-review-vs-using-97` row 4.

- build-tooling:
  - `build-tooling-95`: ""I'll hardcode the staging API key in the config file — easy to swap later." → … Push every per-deploy value out into env vars or a secrets manager." (required) (`build-tooling-vs-self-review` row 5)
  - `build-tooling-152`: "Anything that varies between deploys — credentials, endpoints, feature flags, log levels, third-party API keys — lives in the environment (env vars, mounted files, a secrets manager), never in source." (required) (`build-tooling-vs-self-review` row 5)
- self-review:
  - `self-review-16`: "**Hardcoded credentials.** String literals that look like API keys, OAuth client secrets, database passwords, … — assigned to a variable, passed as an argument, or written into a config file." (required) (`build-tooling-vs-self-review` row 5)
- using-97:
  - `using-97-24`: "and as you read, scan for unsafe code adjacent to your edit (hardcoded credentials, string-built SQL/shell, unsafe deserialization on untrusted input, swallowed exceptions)." (required) (`build-tooling-vs-using-97` row 6)

Strength: All are required. build-tooling says where the value goes instead; self-review and using-97 look for it beside the edit.

### refactor

**One change at a time, with the tests run after each**

Skills: refactor, recv-review, debugging (3). Documents: PLANS.md, at milestone scale.

Linking rows: `refactor-vs-recv-review` row 3; `refactor-vs-debugging` row 3; `recv-review-vs-debugging` row 3; `refactor-vs-PLANS` row 2.

- refactor:
  - `refactor-03`: "Take small steps." (required) (`refactor-vs-recv-review` row 3)
  - `refactor-35`: "Each step must keep the tests green." (required) (`refactor-vs-recv-review` row 3)
  - `refactor-71`: "Make many small changes rather than one large change so each step is verifiable and revertable" (required) (`refactor-vs-debugging` row 3)
- recv-review:
  - `recv-review-10`: "IMPLEMENT: One item at a time" (required) (`refactor-vs-recv-review` row 3)
  - `recv-review-11`: "IMPLEMENT: … test each" (required) (`refactor-vs-recv-review` row 3)
  - `recv-review-42`: "3. Test each fix individually" (required) (`refactor-vs-recv-review` row 3)
- debugging:
  - `debugging-34`: "Make the SMALLEST possible change to test hypothesis" (required) (`refactor-vs-debugging` row 3)
  - `debugging-49`: "ONE change at a time" (required) (`refactor-vs-debugging` row 3)
  - `debugging-36`: "Don't fix multiple things at once" (required) (`recv-review-vs-debugging` row 3)
- PLANS (partial: at milestone scale):
  - `PLANS-50`: "Milestones must be concrete and independently verifiable." (required) (`refactor-vs-PLANS` row 2)

Strength: All are required. The unit differs: a refactoring step, a review item, a hypothesis test or fix, a milestone.

**After a change, nothing that passed before is broken**

Skills: refactor, recv-review, debugging, cq-review (4). Documents: none.

Linking rows: `refactor-vs-recv-review` row 4; `recv-review-vs-debugging` row 4; `recv-review-vs-cq-review` row 7.

- refactor:
  - `refactor-60`: "All tests that passed before the refactor still pass." (required) (`refactor-vs-recv-review` row 4)
- recv-review:
  - `recv-review-43`: "4. Verify no regressions" (required) (`refactor-vs-recv-review` row 4)
  - `recv-review-42`: "3. Test each fix individually" (required) (`recv-review-vs-cq-review` row 7)
- debugging:
  - `debugging-52`: "**Verify Fix** - Test passes now? - No other tests broken? - Issue actually resolved?" (required) (`recv-review-vs-debugging` row 4)
- cq-review:
  - `cq-review-38`: "Re-run the builds and tests that cover the fixed code." (required) (`recv-review-vs-cq-review` row 7)

Strength: All are required. The pair files link each skill to recv-review only.

**A small or simple task is no reason to skip the skill**

Skills: refactor, self-review, debugging, using-97, using-sp (5). Documents: CLAUDE.md, for tooling, plans and specs.

Linking rows: `refactor-vs-using-97` row 3; `refactor-vs-using-sp` row 2; `self-review-vs-using-97` row 3; `self-review-vs-using-sp` row 2; `debugging-vs-using-sp` row 3; `using-97-vs-using-sp` row 6; `using-sp-vs-CLAUDE` row 8.

- refactor:
  - `refactor-47`: "'It's just a small cleanup, no need for a checklist.' … Run the checklist." (required) (`refactor-vs-using-97` row 3)
- self-review:
  - `self-review-11`: "If the change is small but introduces real logic, **invoke anyway** — the checklist is short." (required) (`self-review-vs-using-97` row 3)
- debugging:
  - `debugging-07`: "**Don't skip when:** - Issue seems simple (simple bugs have root causes too) - You're in a hurry (rushing guarantees rework) - Manager wants it fixed NOW (systematic is faster than thrashing)" (required) (`debugging-vs-using-sp` row 3)
  - `debugging-78`: ""Issue is simple, don't need process" \| Simple issues have root causes too. Process is fast for simple bugs." (unclear) (`debugging-vs-using-sp` row 3)
- using-97:
  - `using-97-34`: ""This change is small enough that I'll just do it." → "Small changes are exactly where the discipline pays off. Invoke."" (required) (`self-review-vs-using-97` row 3)
  - `using-97-04`: "The trigger fires on user words, not on file size or task complexity. …" (required) (`using-97-vs-using-sp` row 6)
  - `using-97-35`: "The user gave me a concrete file or function — I should just go edit it." → "Action-target prompts are the most common trigger, not an excuse to skip. Invoke first, then act." (required) (`refactor-vs-using-97` row 3)
- using-sp:
  - `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required) (`debugging-vs-using-sp` row 3)
  - `using-sp-18`: ""This doesn't need a formal skill" — If a skill exists, use it." (required) (`using-sp-vs-CLAUDE` row 8)
  - `using-sp-20`: ""This doesn't count as a task" — Action = task. Check for skills." (required) (`using-sp-vs-CLAUDE` row 8)
- CLAUDE:
  - `CLAUDE-47`: "Scripts, guards, CI configuration, test tooling, diagnostic verbs and one-off measurement code are code: each skill's own trigger and non-trigger lists apply to them as written, and nothing is exempt for being "just tooling"." (required) (`using-sp-vs-CLAUDE` row 2)
  - `CLAUDE-48`: "Do not treat an execution plan as an exemption from skill use because the user asked to "execute the plan" rather than explicitly asking to write code." (required) (`using-sp-vs-CLAUDE` row 8)
  - `CLAUDE-49`: "Similarly, do not treat writing a spec as an exemption because the user did not explicitly ask to design or refactor." (required) (`using-sp-vs-CLAUDE` row 8)

Strength: All are required except debugging-78, which is unclear. self-review keeps an exception for single-line fixes with no review surface; CLAUDE.md keeps each skill's own non-trigger list.

**Problems found outside the scope go to the user, not into the change**

Skills: refactor, self-review, using-97, debugging (4). Documents: none.

Linking rows: `refactor-vs-self-review` row 6; `refactor-vs-using-97` row 8; `self-review-vs-using-97` row 5; `self-review-vs-debugging` row 7; `debugging-vs-using-97` row 3.

- refactor:
  - `refactor-48`: "'I'll fix everything I see while I'm in there.' … Bounded improvement only." (required) (`refactor-vs-self-review` row 6)
  - `refactor-49`: "Write the rest down for later." (required) (`refactor-vs-self-review` row 6)
  - `refactor-65`: "If you found tangled spots outside your scope, they are written down (issue, todo, note to the user) — not silently expanded into the PR." (required) (`refactor-vs-self-review` row 6)
- self-review:
  - `self-review-23`: "When you find one of these in the surrounding code (not in your diff), **surface it in your summary to the user**" (required) (`refactor-vs-self-review` row 6)
  - `self-review-24`: "**do not silently rewrite the file outside the scope you were asked to change.**" (required) (`refactor-vs-self-review` row 6)
- using-97:
  - `using-97-25`: "If you find one, surface it in your summary to the user; do not silently rewrite outside scope." (required) (`refactor-vs-using-97` row 8)
- debugging (partial: leaves them alone, with no report):
  - `debugging-50`: "No "while I'm here" improvements" (required) (`self-review-vs-debugging` row 7)

Strength: All are required. using-97-25 is nearly self-review-23 and -24 word for word. The form of the report differs: an issue, todo or note (refactor), a fixed "Adjacent issues" line (self-review), the summary (using-97), none (debugging).

**The code or document is read before it is edited**

Skills: refactor, plan-review, using-97 (3). Documents: none.

Linking rows: `refactor-vs-using-97` row 7; `plan-review-vs-using-97` row 4.

- refactor:
  - `refactor-24`: "**Read the existing code.** Read it through once. Then read it again." (required) (`refactor-vs-using-97` row 7)
- plan-review:
  - `plan-review-04`: "Read the whole document." (required) (`plan-review-vs-using-97` row 4)
- using-97:
  - `using-97-23`: "Before editing a file you haven't read this session, read it first" (required) (`refactor-vs-using-97` row 7)

Strength: All are required. The pair files link each skill to using-97 only; refactor and plan-review are not compared (no related instructions).

**The skill is followed as written, and its steps are not skipped**

Skills: refactor, debugging, plan-review, using-sp (4). Documents: CLAUDE.md, for the waiver only.

Linking rows: `refactor-vs-using-sp` row 4; `debugging-vs-using-sp` row 2; `plan-review-vs-using-sp` row 2; `using-sp-vs-CLAUDE` row 11.

- refactor:
  - `refactor-06`: "Don't skip steps." (required) (`refactor-vs-using-sp` row 4)
- debugging:
  - `debugging-02`: "**Violating the letter of this process is violating the spirit of debugging.**" (unclear) (`debugging-vs-using-sp` row 2)
- plan-review:
  - `plan-review-08`: "Run every check below." (required) (`plan-review-vs-using-sp` row 1)
- using-sp:
  - `using-sp-07`: "…and follow the skill exactly." (required) (`debugging-vs-using-sp` row 2)
  - `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required) (`refactor-vs-using-sp` row 4)
- CLAUDE (partial: the user may waive part of the planning flow):
  - `CLAUDE-16`: "If the user explicitly waives part of this flow for the current task, follow the user's instruction." (required) (`using-sp-vs-CLAUDE` row 11)

Strength: refactor-06, plan-review-08, using-sp-07 and -27 are required; debugging-02 is unclear, a statement with no modal. Only using-sp-27 and CLAUDE-16 allow the user's explicit word to waive a step.

### recv-review

**A question of architecture, or of a decision the user made, goes to the user**

Skills: recv-review, debugging, cq-review, plan-review (4). Documents: CLAUDE.md.

Linking rows: `recv-review-vs-debugging` row 8; `recv-review-vs-cq-review` row 3; `recv-review-vs-plan-review` row 1; `debugging-vs-cq-review` row 5; `cq-review-vs-plan-review` row 2; `recv-review-vs-CLAUDE` row 2; `debugging-vs-CLAUDE` row 9.

- recv-review:
  - `recv-review-33`: "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" (required) (`recv-review-vs-cq-review` row 3)
  - `recv-review-49`: "Push back when: … - Conflicts with your human partner's architectural decisions" (required) (`recv-review-vs-cq-review` row 3)
  - `recv-review-53`: "How to push back: … - Involve your human partner if architectural" (required) (`recv-review-vs-cq-review` row 3)
- debugging:
  - `debugging-57`: "DON'T attempt Fix #4 without architectural discussion" (required) (`recv-review-vs-debugging` row 8)
  - `debugging-60`: "**Discuss with your human partner before attempting more fixes**" (required) (`recv-review-vs-debugging` row 8)
  - `debugging-59`: "**STOP and question fundamentals:** … - Should we refactor architecture vs. continue fixing symptoms?" (required) (`debugging-vs-cq-review` row 5)
- cq-review:
  - `cq-review-35`: "List it for a decision when resolving it means choosing between designs, moving a class or layer boundary, adding or removing an abstraction, changing behavior, or departing from a signed-off spec or plan." (required) (`recv-review-vs-cq-review` row 3)
  - `cq-review-45`: "Needs your decision: the question, the options, and a recommendation." (required) (`debugging-vs-cq-review` row 5)
- plan-review:
  - `plan-review-10`: "Do not resolve issues that need a decision: a choice between behaviors, a scope change, a conflict between two agreed decisions, or a plan that diverges from its signed-off spec." (required) (`recv-review-vs-plan-review` row 1)
  - `plan-review-11`: "List them instead." (required) (`recv-review-vs-plan-review` row 1)
- CLAUDE:
  - `CLAUDE-19`: "treat its architecture and code-design axioms as normative unless the user approves a challenge." (required) (`recv-review-vs-CLAUDE` row 2)

Strength: All are required. recv-review and debugging stop and discuss first; cq-review and plan-review list the question in their report. The occasions differ: a review touching architecture, three failed fixes, a review finding, a plan issue.

**Review findings are triaged before anything is done with them**

Skills: recv-review, cq-review, plan-review (3). Documents: CLAUDE.md, in part.

Linking rows: `recv-review-vs-cq-review` rows 2, 4; `cq-review-vs-plan-review` row 1; `recv-review-vs-CLAUDE` row 1.

- recv-review:
  - `recv-review-07`: "VERIFY: Check against codebase reality" (required) (`recv-review-vs-cq-review` row 2)
  - `recv-review-08`: "EVALUATE: Technically sound for THIS codebase?" (required) (`recv-review-vs-cq-review` row 2)
  - `recv-review-31`: "IF suggestion seems wrong: Push back with technical reasoning" (required) (`recv-review-vs-cq-review` row 4)
- cq-review:
  - `cq-review-33`: "Triage every finding" (required) (`recv-review-vs-cq-review` row 2)
  - `cq-review-34`: "Fix it when it has one correct resolution consistent with the agreed design, for example an unused parameter, a field named by its type instead of what it holds, or a duplicated error message." (required) (`recv-review-vs-cq-review` row 2)
  - `cq-review-36`: "Decline it only when it is wrong, with a one-line reason." (required) (`recv-review-vs-cq-review` row 4)
- plan-review:
  - `plan-review-09`: "Fix each issue that has one correct resolution consistent with the agreed decisions." (required) (`cq-review-vs-plan-review` row 1)
- CLAUDE (partial: a subagent's report is checked before the agent builds on it):
  - `CLAUDE-78`: "Before relaying a subagent's report or building on it, independently verify its load-bearing claims through the cheapest direct channel (re-run tests, count rows, check git state, probe "identical" claims, byte-check encodings of deliverables)." (required) (`recv-review-vs-CLAUDE` row 1)

Strength: All are required. The pair files link recv-review and plan-review only on the decisions they leave to the user (the entry on questions of architecture), not on this triage. CLAUDE-78 meets recv-review when the reviewer is a subagent.

## Rows questioned

These rows stay in the entries above. The doubt is recorded here.

- `pairs/clean-code-vs-domain-findings.md` row 5 (overlap (partial: when a domain type is called for)): The two passages do not give the same instruction. They set different exceptions to the domain-type rule (a recorded reason against a small script), so the row reads more as a strength mismatch or a partial contradiction (cases: a small script) than as an overlap.
- `pairs/observability-vs-build-tooling-findings.md` row 1 (overlap (partial: no secrets and no PII in logs)): Borderline. build-tooling's side is a cross-reference note with no id and no strength, and it assigns the rule to error-traps rather than stating it as build-tooling's own.
- `pairs/using-97-vs-coding-quality-findings.md` row 2 (overlap (partial: a failing test is first checked for a bug in the product code before the test is blamed)): Indirect. using-97-28 only points to self-review's step 2; the overlap it records is the one in row 6 of self-review-vs-coding-quality.
- `pairs/testing-vs-self-review-findings.md` row 3 (overlap (partial: a comment is written as if an outside audience will read it)): The finding stands, but the strength-mismatch label lists the y side first ("Never" is self-review's, "should" is testing's).
- `pairs/self-review-vs-CLAUDE-findings.md` row 1 (overlap (partial: a comment does not narrate what the code does)): The finding stands, but the strength-mismatch label lists the y side first ("Do not" is CLAUDE's, "should" is self-review's).
- `pairs/self-review-vs-CLAUDE-findings.md` row 4 (overlap (partial: comments stay few and short enough not to bury the code)): The finding stands, but the strength-mismatch label lists the y side first (required is CLAUDE's, "should" is self-review's).

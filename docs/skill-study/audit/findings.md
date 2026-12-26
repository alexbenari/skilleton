# Skill audit findings

This file reports Stage 1 of the skill contribution study: an audit of the 15 skills and the 3 instruction documents (`CLAUDE.md`, `PLANS.md`, `coding-quality.md`) for overlap, contradiction, mismatched strength, ambiguous content and triggers, and references to missing content. It ends with the changes proposed for the cleaned set.

- Sources. Each skill and document has an instruction list in `docs/skill-study/audit/instructions/`, whose rows carry the ids cited here (`clean-code-23`). Each compared pair has a pair file in `docs/skill-study/audit/pairs/`, cited by file and row. `pairs/README.md` maps the short names used here to the skills' full names.
- Coverage. 150 of 150 pairs were compared: 105 skill pairs and 45 skill-document pairs. Pairs with no related instructions have no pair file and are recorded in the coverage table of `pairs/README.md`.
- Who ran what. The instruction lists: claude-opus-5-5 at effort high. The first comparison batch (clean-code): claude-fable-5-2. The other 17 batches, the consolidation into this file and the proposed changes: claude-opus-5-5 at effort xhigh, by the user's decision (P21).
- Out of scope. Three document-vs-document pair files (`CLAUDE-vs-PLANS`, `CLAUDE-vs-coding-quality`, `PLANS-vs-coding-quality`) exist by mistake. They are outside the study, and nothing here draws on them.
- Added after G19. Gate G19's sample found two pairs recorded as having no related instructions. Their pair files were added afterwards: `pairs/error-traps-vs-recv-review-findings.md` (row 3 is in C97; rows 1 and 2 are related with no issue) and `pairs/testing-vs-plan-review-findings.md` (both rows related with no issue).
- Ids. Entries carry ids by section: OS, OD, R, C, S, A, T, M, N and P. Each id is unique in this file. In the closing table, a skill's themes are numbered UT0, UT1 and so on within that skill.

## Contents

1. [Overlap between skills](#overlap-between-skills)
2. [Overlap with the instruction documents](#overlap-with-the-instruction-documents)
3. [The same instruction in three or more skills](#the-same-instruction-in-three-or-more-skills)
4. [Contradictions](#contradictions)
5. [Mismatched strength](#mismatched-strength)
6. [Ambiguous content](#ambiguous-content)
7. [Ambiguous trigger](#ambiguous-trigger)
8. [References to missing content](#references-to-missing-content)
9. [Inconsistent strength marking in the lists](#inconsistent-strength-marking-in-the-lists)
10. [What each skill adds that no document says](#what-each-skill-adds-that-no-document-says)
11. [Rows questioned](#rows-questioned)
12. [Proposed changes](#proposed-changes)

## Overlap between skills

320 entries: 166 from 193 skill-vs-skill overlap rows, 127 from 143 skill-vs-document overlap rows, and 27 instructions found across pairs; 336 overlap rows in all, from the pair files under `pairs/`.

Each entry gives its source row, the finding as the pair file states it (for a partial overlap, the shared part follows "partial:"), and the two passages as the pair file quotes them, with ids and strengths. Where a pair file quotes an instruction by reference ("as row N" or "same"), the quoted text from that row follows. No "Findings within" section records an overlap, so every entry comes from a pair file.

### clean-code

**OS1. clean-code and api-design: a domain type in place of a primitive parameter**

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

**OS2. clean-code and api-design: a unit, or an exported surface, has one reason to change and is split when it has more**

Source: `pairs/clean-code-vs-api-design-findings.md` rows 5, 6, merged as one overlap.
- Row 5. Finding: overlap (partial: single responsibility, applied to an exported surface).
  - clean-code: `clean-code-24`: "**One reason to change per unit.** … a function, class, or module should have one reason to change." (unclear)
  - api-design: `api-design-31`: "The exported surface should have one reason for callers to depend on it." (unclear)
- Row 6. Finding: overlap (partial: split a class that holds more than one concern).
  - clean-code: `clean-code-57`: "Every function on this class belongs together — they all touch `Order`." … "Ask what changes for what reason; if the answers differ, split." (required)
  - api-design: `api-design-57`: "This class is the right home for it — it's already imported here." → "… The exported surface should have one reason for callers to depend on it; split it." (required)

**OS3. clean-code and api-design: behavior sits on the type that owns the state**

Source: `pairs/clean-code-vs-api-design-findings.md` row 9. Finding: overlap (partial: behavior sits on the type that owns the state).
- clean-code: `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- api-design: `api-design-27`: "**Encapsulate behavior, not just state.**" (required)

**OS4. clean-code and api-design: no setters that let callers get around the type's rules**

Source: `pairs/clean-code-vs-api-design-findings.md` row 10. Finding: overlap (partial: setters that let callers bypass the type's rules); strength mismatch ("Discourage" vs required).
- clean-code: `clean-code-86`: "Discourage setters that let callers break invariants." (unclear)
- api-design: `api-design-49`: "I'll expose the field with a getter and setter — callers know what to do." → "You've pushed the business rule into every caller. Encapsulate the behavior on the type that owns the state." (required)

**OS5. clean-code and api-design: a small interface**

Source: `pairs/clean-code-vs-api-design-findings.md` row 11. Finding: overlap (partial: a small interface surface).
- clean-code: `clean-code-84`: "Narrow interfaces over wide ones." (recommended)
- api-design: `api-design-93`: "When designing an interface, prefer fewer / more-powerful methods that hide complexity over many / thin methods that expose it." (recommended)

**OS6. clean-code and error-traps: no globally shared mutable state**

Source: `pairs/clean-code-vs-error-traps-findings.md` row 2. Finding: overlap (partial: avoid globally shared mutable state); strength mismatch (flat ban vs "Resist").
- clean-code: `clean-code-76`: "No modifiable globals." (required)
- error-traps: `error-traps-49`: "**Resist the singleton.**" (unclear)

**OS7. clean-code and error-traps: a performance reason must be measured**

Source: `pairs/clean-code-vs-error-traps-findings.md` row 4. Finding: overlap (partial: a performance reason must be measured).
- clean-code: `clean-code-44`: "… Occasional duplication for a measured performance reason is fine; speculative duplication is not." (required)
- error-traps: `error-traps-48`: "When perf matters, **measure** rather than reason from complexity alone." (required)

**OS8. clean-code and testing: a code change comes with automated tests**

> G6 check: holds only in part. clean-code-107 is about tests as documentation of intent, not that a change comes with tests; the shared part is thinner than named.

Source: `pairs/clean-code-vs-testing-findings.md` row 2. Finding: overlap (partial: a code change comes with automated tests).
- clean-code: `clean-code-107`: "write automated tests that document intended behavior" (required)
- testing: `testing-08`: "**Treat the test as the engineering rigor of the change, not optional polish.**" (required)

**OS9. clean-code and testing: repeated testing is automated**

Source: `pairs/clean-code-vs-testing-findings.md` row 4. Finding: overlap (partial: repeated testing is automated).
- clean-code: `clean-code-93`: "*Repetition in process calls for automation* — manual testing is slow and unreliable (use automated suites)" (required)
- testing: `testing-78`: "Cross-platform matrices (32/64-bit × OS × protocol) … automate them and schedule the run when nobody is competing for the hardware." (required)

**OS10. clean-code and domain: names use the domain's terms**

Source: `pairs/clean-code-vs-domain-findings.md` row 3. Finding: overlap (partial: names use the domain's terms).
- clean-code: `clean-code-33`: "**Names match the domain**" (required)
- domain: `domain-24`: "**Name the concept the way the domain expert names it.** …" (required)

**OS11. clean-code and domain: a named domain type in place of a raw primitive**

Source: `pairs/clean-code-vs-domain-findings.md` rows 4, 6, merged as one overlap.
- Row 4. Finding: overlap (partial: domain types in place of primitives).
  - clean-code: `clean-code-23`: "*Check:* every parameter that could be a domain type is one (or there's a named reason it's not — measured perf, language limitation, deferred to a tracked issue)." (required)
  - domain: `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required)
- Row 6. Finding: overlap (partial: a raw primitive standing in for a domain value).
  - clean-code: `clean-code-55`: "I'll use `int`/`string` for now — we can wrap it later." … "A domain type collapses the function to something checkable." (unclear)
  - domain: `domain-51`: "I'll use a `string` for the email — we validate it on input." → "Smart constructor instead. …" (required)

**OS12. clean-code and domain: when a domain type is called for, with different exceptions for small scripts**

Source: `pairs/clean-code-vs-domain-findings.md` row 5. Finding: overlap (partial: when a domain type is called for); strength mismatch (required unless a reason is recorded vs not wanted in a small script).
- clean-code: `clean-code-64`: "No primitive parameter where a domain-specific type would shrink the function's input space — or there's a named reason recorded." (required)
- domain: `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required)

**OS13. clean-code and domain: immutable state, at different strengths**

Source: `pairs/clean-code-vs-domain-findings.md` row 7. Finding: overlap (partial: prefer immutable state); strength mismatch (recommended "where it fits" vs required default).
- clean-code: `clean-code-78`: "Immutability where it fits." (recommended)
- domain: `domain-45`: "It's just a data class — five mutable fields with getters and setters." → "Default to immutable value types; reach for mutability only when the concept inherently has identity over time." (required)

**OS14. clean-code and domain: one definition for each piece of knowledge, here a domain concept**

Source: `pairs/clean-code-vs-domain-findings.md` row 8. Finding: overlap (partial: one definition per piece of knowledge, here a domain concept).
- clean-code: `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** …" (required)
- domain: `domain-38`: "**Place the concept in one canonical location.** One file, one module, one table — not three competing definitions." (required)

**OS15. clean-code and domain: a named type in place of a raw collection or relationship**

Source: `pairs/clean-code-vs-domain-findings.md` row 9. Finding: overlap (partial: wrap a raw collection in a named type).
- clean-code: `clean-code-118`: "A common DRY violation is exposing raw collections to clients … Wrapping the collection in a domain-specific type — `CustomerList` rather than a raw `ArrayList<Customer>` — moves the queries to one place" (unclear)
- domain: `domain-26`: "**Make implicit relationships explicit as types or methods.**" (required)

**OS16. clean-code and domain: ask the object to do the work instead of reading its data**

Source: `pairs/clean-code-vs-domain-findings.md` row 10. Finding: overlap (partial: ask the object instead of reading its data); strength mismatch (required vs "prefer").
- clean-code: `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- domain: `domain-27`: "If the rule is "some traders cannot view some portfolios," prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended)

**OS17. clean-code and build-tooling: a repeated manual process is automated or scripted**

Source: `pairs/clean-code-vs-build-tooling-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: a repeated manual process is automated).
  - clean-code: `clean-code-93`: "*Repetition in process calls for automation* — manual testing is slow and unreliable (use automated suites)" (required)
  - build-tooling: `build-tooling-77`: "**Step back when you notice yourself doing the same manual sequence twice — automate it.**" (required)
- Row 2. Finding: overlap (partial: one scripted way to do a repeated process); strength mismatch ("should" vs required).
  - clean-code: `clean-code-95`: "painful repeated processes should be standardized so there's only one way to do them." (unclear)
  - build-tooling: `build-tooling-78`: "The deploy you click through, the report you copy-paste, the file you reformat by hand — wrap each in a script the first time you repeat it." (required)

**OS18. clean-code and build-tooling: no duplication, here in build scripts**

Source: `pairs/clean-code-vs-build-tooling-findings.md` row 4. Finding: overlap (partial: no duplication, here in build scripts).
- clean-code: `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** … DRY applies to data, logic, and process. …" (required)
- build-tooling: `build-tooling-36`: "factor out duplication" (required)

**OS19. clean-code and build-tooling: no dead code and no commented-out blocks, here in build scripts**

Source: `pairs/clean-code-vs-build-tooling-findings.md` rows 5, 6, merged as one overlap.
- Row 5. Finding: overlap (partial: no dead code, here in build scripts).
  - clean-code: `clean-code-62`: "No dead code, no commented-out blocks, no speculative parameters or configuration knobs." (required)
  - build-tooling: `build-tooling-37`: "delete dead branches" (required)
- Row 6. Finding: overlap (partial: no commented-out code).
  - clean-code: `clean-code-62`: "No dead code, no commented-out blocks, no speculative parameters or configuration knobs." (required)
  - build-tooling: `build-tooling-142`: "fearless changes (no commented-out "just in case" blocks)" (unclear)

**OS20. clean-code and build-tooling: the reason for a change goes in the commit message**

Source: `pairs/clean-code-vs-build-tooling-findings.md` row 7. Finding: overlap (partial: the reason for a change goes in the commit message).
- clean-code: `clean-code-103`: "Explain a *change* in the version control message, not in the code." (required)
- build-tooling: `build-tooling-94`: "`fix bug` is a fine commit message — git blame will explain it." → "The next reader needs the *why*. One commit per logical change, with a message that names the intent, is the contract." (required)

**OS21. clean-code and refactor: the same single-responsibility rule: one reason to change, split along axes of change, checked by a one-sentence test**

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

**OS22. clean-code and refactor: no dead code and no commented-out blocks when the work is done**

Source: `pairs/clean-code-vs-refactor-findings.md` row 14. Finding: overlap (partial: no dead code and no commented-out blocks when done).
- clean-code: `clean-code-62`: "No dead code, no commented-out blocks, no speculative parameters or configuration knobs." (required)
- refactor: `refactor-63`: "No file you touched is left in a half-refactored state — no dead code, no commented-out blocks, no `TODO: finish this`." (required)

**OS23. clean-code and refactor: a long function is split into named helpers, at different strengths**

Source: `pairs/clean-code-vs-refactor-findings.md` row 15. Finding: overlap (partial: a long function is split into named helpers); strength mismatch (required, with a line limit, vs a default with a stated exception).
- clean-code: `clean-code-82`: "Keep functions short and focused — the 24-line cognitive limit hasn't moved because human cognition hasn't moved." (required)
- refactor: `refactor-90`: "The signal is not a strict line count — it is the moment a reader has to scroll … The response is **Extract Function** … When not to: some genuinely linear pipelines (parsers, code generators) are easier to read as one block … Use judgement; default to extract." (recommended)

**OS24. clean-code and refactor: extract named helpers so the names explain the code**

Source: `pairs/clean-code-vs-refactor-findings.md` row 16. Finding: overlap (partial: extract named helpers so the names explain the code).
- clean-code: `clean-code-90`: "When you find yourself writing a comment to compensate for a poor name or a long function, the comment is telling you to rename or extract instead." (required)
- refactor: `refactor-54`: "'I'll just rename some variables — the function isn't *that* long.' … Extract helpers whose names explain the *why*; the body shrinks to a sequence of named steps." (required)

**OS25. clean-code and refactor: code that changes together lives together**

Source: `pairs/clean-code-vs-refactor-findings.md` row 17. Finding: overlap (partial: code that changes together lives together).
- clean-code: `clean-code-114`: "gather together the things that change for the same reason, and separate the things that change for different reasons." (required)
- refactor: `refactor-57`: "'The same change keeps forcing me to edit the same eight files.' … Move related fields and methods together until the next instance of the change is one file." (required)

**OS26. clean-code and refactor: behavior sits on the type whose data it uses**

Source: `pairs/clean-code-vs-refactor-findings.md` row 18. Finding: overlap (partial: behavior sits on the type whose data it uses).
- clean-code: `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- refactor: `refactor-92`: "A method on `A` that calls `b.x()`, `b.y()`, `b.z()` and barely touches `A`'s own state is on the wrong type. … The response is **Move Method** …" (required)

**OS27. clean-code and self-review: a comment explains why, not what**

Source: `pairs/clean-code-vs-self-review-findings.md` row 1. Finding: overlap (whole); strength mismatch (required vs "should").
- clean-code: `clean-code-37`: "The legitimate space is *why this approach, not what it does*." (required)
- self-review: `self-review-40`: "Inline comments should explain *why*, not narrate *what*." (unclear)

**OS28. clean-code and self-review: rename or restructure until the code explains itself**

Source: `pairs/clean-code-vs-self-review-findings.md` row 4. Finding: overlap (partial: rename or restructure until the code explains itself).
- clean-code: `clean-code-52`: "I'll comment what the code is doing so the reader follows along." … "Rename, extract, or simplify until the code says what the comment was going to." (required)
- self-review: `self-review-14`: "… rename, comment, or restructure until the diff explains itself." (required)

**OS29. clean-code and recv-review: no code for a need that does not exist yet**

Source: `pairs/clean-code-vs-recv-review-findings.md` row 1. Finding: overlap (partial: no code for a need that does not exist yet).
- clean-code: `clean-code-48`: "Don't invest in speculative parameters, configuration knobs, abstraction layers, or "extension points" for hypothetical future maintainers" (required)
- recv-review: `recv-review-39`: "If we don't need this feature, don't add it." (required)

**OS30. clean-code and recv-review: unused code is removed**

Source: `pairs/clean-code-vs-recv-review-findings.md` row 2. Finding: overlap (partial: unused code is removed).
- clean-code: `clean-code-62`: "No dead code, no commented-out blocks, no speculative parameters or configuration knobs." (required)
- recv-review: `recv-review-37`: "IF unused: "This endpoint isn't called. Remove it (YAGNI)?"" (required)

**OS31. clean-code and using-97: the Trigger Map row restates the description and three of its six exclusions**

Source: `pairs/clean-code-vs-using-97-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (whole).
  - clean-code: `clean-code-T`: "Use when adding a new function/class, naming a new entity, or modifying ≥3 lines of non-trivial logic" (trigger)
  - using-97: `using-97-07`: `writing-clean-code` — "Adding a new function/class, naming a new entity, or modifying ≥3 lines of non-trivial logic (NOT typos, config, or test code)" (required)
- Row 2. Finding: overlap (partial: three of clean-code's six non-triggers).
  - clean-code: `clean-code-08`: "do NOT invoke for … Typo fixes or one-line bug fixes where the change is obvious" (required); `clean-code-09`: "… Config edits …" (required); `clean-code-10`: "… Test code …" (required)
  - using-97: `using-97-07`: "… (NOT typos, config, or test code)" (required)

**OS32. clean-code and using-97: refactoring and test code go to other skills**

Source: `pairs/clean-code-vs-using-97-findings.md` rows 6, 7, merged as one overlap.
- Row 6. Finding: overlap (partial: refactoring goes to `before-you-refactor`).
  - clean-code: `clean-code-11`: "do NOT invoke for … Refactoring existing code (use `before-you-refactor` instead)" (required)
  - using-97: `using-97-21`: "`before-you-refactor` wins over `writing-clean-code` when both could apply." (required)
- Row 7. Finding: overlap (partial: test code goes to `testing-discipline`).
  - clean-code: `clean-code-10`: "do NOT invoke for … Test code (use `testing-discipline` instead)" (required)
  - using-97: `using-97-22`: "`testing-discipline` wins over `writing-clean-code` for test code." (required)

**OS33. clean-code and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/clean-code-vs-using-sp-findings.md` row 2. Finding: overlap (partial: when unsure, invoke).
- clean-code: `clean-code-07`: "If you're unsure whether the change is non-trivial, ask: *would a reviewer pause on this hunk to think about it?* If yes, invoke." (required)
- using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

### api-design

**OS34. api-design and error-traps: bad input is caught at the entry point**

Source: `pairs/api-design-vs-error-traps-findings.md` row 1. Finding: overlap (partial: bad input is caught at the entry point, before it travels inward).
- api-design: `api-design-100`: "At a public API boundary, parse untrusted input into a domain type that proves its shape; do not "validate and pass through" a primitive." (required)
- error-traps: `error-traps-61`: "Validate at the entry point" (required); `error-traps-80`: "I'll validate after the DB lookup — saves a branch." → "Validate at the entry; fail fast." (required)

**OS35. api-design and error-traps: a burden of error handling on callers is fixed in the interface, not by hiding the error**

Source: `pairs/api-design-vs-error-traps-findings.md` row 4. Finding: overlap (partial: an error-handling burden on callers is fixed in the interface, not by hiding the error).
- api-design: `api-design-95`: "The principle is not "swallow errors"; it is "redefine the operation so the case the caller would have to handle is no longer exceptional."" (required)
- error-traps: `error-traps-105`: "if handling errors feels onerous, the interface is wrong — fix the interface, don't bury the error." (required)

**OS36. api-design and error-traps: a single-instance or locked-down dependency stays substitutable in tests**

Source: `pairs/api-design-vs-error-traps-findings.md` row 5. Finding: overlap (partial: a single-instance or locked-down dependency stays substitutable in its users' tests).
- api-design: `api-design-42`: "Treat testability as a design constraint." (required), where decision 8 says "Locking everything down with `final` / `sealed` / singleton / static … makes callers' code untestable"
- error-traps: `error-traps-95`: "any new singleton is justified, narrowly scoped, and accessed through an interface that can be substituted in tests." (required); `error-traps-51`: "everywhere else, accept the dependency through a parameter typed by interface." (required)

**OS37. api-design and testing: code that is hard to test is fixed in the production design**

Source: `pairs/api-design-vs-testing-findings.md` row 3. Finding: overlap (partial: code that is hard to test is fixed in the production design, not worked around in the test).
- api-design: `api-design-42`: "Treat testability as a design constraint." (required); `api-design-53`: "I'll mark everything `final` / `sealed` to keep my options open." → "Locked-down APIs are untestable for the code that uses them. Write a test of a *caller* before you decide what to seal." (required)
- testing: `testing-58`: "The test setup is fifty lines, then a one-line assert — but it works." → "Test pain is design pressure. If the setup dwarfs the body, reshape the production code. Do not mock harder." (required); `testing-84`: "when a test is hard to write, the design is wrong; reshape the production code rather than mocking harder." (required)

**OS38. api-design and testing: calls to the code are written in a test before the code**

Source: `pairs/api-design-vs-testing-findings.md` row 4. Finding: overlap (partial: calls to the code are written in a test before the code).
- api-design: `api-design-20`: "Before the API exists, write a handful of realistic call sites — on a whiteboard, in a scratch file, in a test." (required); `api-design-90`: "test-drive the code so invalid transitions surface as failing tests" (recommended)
- testing: `testing-37`: "Write the test first where you can." (recommended)

**OS39. api-design and domain: primitives that stand for domain values become named types**

Source: `pairs/api-design-vs-domain-findings.md` rows 3, 4, merged as one overlap.
- Row 3. Finding: overlap (partial: primitives that stand for domain values become named types); strength mismatch ("Prefer" vs required).
  - api-design: `api-design-34`: "**Prefer domain-specific types to primitives.**" (recommended)
  - domain: `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required)
- Row 4. Finding: overlap (partial: a primitive parameter becomes a named type so wrong or swapped arguments fail).
  - api-design: `api-design-51`: "It takes a `string` — callers can pass whatever." → "Strings and floats are an invitation to pass the wrong thing. A named type closes the door on the Mars-Orbiter class of bugs." (required)
  - domain: `domain-53`: "Both `userId` and `accountId` are `string` — argument order is enough." → "… Brand the types (`UserId`, `AccountId`) so swapped arguments fail at compile time." (required)

**OS40. api-design and domain: parse, don't validate: one checking function returns the domain type, and later code does not check again**

Source: `pairs/api-design-vs-domain-findings.md` rows 5, 6, merged as one overlap.
- Row 5. Finding: overlap (whole).
  - api-design: `api-design-62`: "I'll validate the input and pass the raw `string` downstream." → "Parse, don't validate. Return a parsed domain type from the boundary; downstream code receives the proven shape, not the raw primitive." (required)
  - domain: `domain-51`: "I'll use a `string` for the email — we validate it on input." → "Smart constructor instead. The type itself carries the proof; downstream code receives `EmailAddress`, not `string`, and never re-validates." (required)
- Row 6. Finding: overlap (partial: one checking function produces the domain type or a structured error, and later code does not re-check).
  - api-design: `api-design-100`: "At a public API boundary, parse untrusted input into a domain type that proves its shape …" (required); `api-design-101`: "… (or in dynamic languages: a parsed domain object or a structured error, with no path that returns the raw input)." (unclear); `api-design-102`: "… downstream code stops re-checking." (unclear)
  - domain: `domain-72`: "A domain type is constructed only through a function that enforces its invariant." (unclear); `domain-73`: "…the raw constructor is private or unavailable; downstream code receives an `EmailAddress` and never re-checks." (unclear); `domain-74`: "In dynamic languages: a parser that returns the parsed domain object or raises a structured error, with no way to skip the parser and pass a raw string into the same function." (unclear)

**OS41. api-design and domain: state that limits what is legal is modeled explicitly, not as loose flags**

Source: `pairs/api-design-vs-domain-findings.md` row 7. Finding: overlap (partial: state that limits what is legal is modeled explicitly, not as loose flags).
- api-design: `api-design-37`: "Either split into state types, or check the current state at the start of every operation that depends on it." (required)
- domain: `domain-71`: "Boolean flags carrying state (`isActive`, `isBanned`) and nullable-fields-only-valid-in-some-states … permit invalid combinations the language won't catch — drop them in favor of the sum type." (required); `domain-52`: "… Use a discriminated union; let the compiler refuse the impossible state." (required)

**OS42. api-design and domain: a business rule is a method on a domain type**

Source: `pairs/api-design-vs-domain-findings.md` rows 9, 10, merged as one overlap.
- Row 9. Finding: overlap (partial: a rule between two domain objects is a method on a domain type, not a check in the caller).
  - api-design: `api-design-28`: "If `Order.addItem` needs a credit check, the credit limit and the check belong on `Customer`, and `Order` asks `Customer`." (required)
  - domain: `domain-26`: "**Make implicit relationships explicit as types or methods.**" (required); `domain-27`: "… prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended)
- Row 10. Finding: overlap (partial: a business rule lives as a method on the domain type).
  - api-design: `api-design-27`: "**Encapsulate behavior, not just state.**" (required)
  - domain: `domain-49`: "This rule is just a one-line `if` — no need for a domain method." → "If the same `if` recurs across the codebase representing the same business rule, it's a method on a domain type. Encapsulate it." (required)

**OS43. api-design and domain: a type made of fields with getters and setters is a red flag**

Source: `pairs/api-design-vs-domain-findings.md` row 11. Finding: overlap (partial: a type made of fields with getters and setters is a red flag).
- api-design: `api-design-49`: "I'll expose the field with a getter and setter — callers know what to do." → "You've pushed the business rule into every caller. Encapsulate the behavior on the type that owns the state." (required)
- domain: `domain-45`: "It's just a data class — five mutable fields with getters and setters." → "Default to immutable value types; reach for mutability only when the concept inherently has identity over time." (required)

**OS44. api-design and domain: a design is tried against realistic uses before it is settled**

Source: `pairs/api-design-vs-domain-findings.md` row 14. Finding: overlap (partial: a design is tried against realistic uses before it is settled).
- api-design: `api-design-20`: "Before the API exists, write a handful of realistic call sites …" (required); `api-design-64`: "You wrote at least three realistic call sites … before finalizing the signature." (required)
- domain: `domain-31`: "Validate the chosen shape against at least two realistic scenarios — if it forces awkward workarounds in either, it's the wrong shape." (required)

**OS45. api-design and domain: a small wrapper class stands in for a domain type in dynamic languages**

Source: `pairs/api-design-vs-domain-findings.md` row 16. Finding: overlap (partial: in dynamic languages a small wrapper class stands in for the domain type).
- api-design: `api-design-35`: "in dynamic ones, a small wrapper class plus a unit test gives you the same readability and the same encapsulation point for domain rules." (unclear)
- domain: `domain-78`: "The response is **Replace Primitive with Object** (or, in dynamic languages, a small wrapper class / dataclass / branded type)." (unclear)

**OS46. api-design and refactor: a unit that carries a second concern is split**

Source: `pairs/api-design-vs-refactor-findings.md` row 2. Finding: overlap (partial: a unit carrying a second concern is split).
- api-design: `api-design-57`: "This class is the right home for it — it's already imported here." → "Wedging a second concern onto a class … The exported surface should have one reason for callers to depend on it; split it." (required)
- refactor: `refactor-55`: "The function does X *and also* Y, but they're related." → "State the unit's responsibility in one sentence; if you can't without 'and also,' split." (required)

**OS47. api-design and refactor: two similar occurrences are not yet enough to extract a shared abstraction**

Source: `pairs/api-design-vs-refactor-findings.md` row 3. Finding: overlap (partial: two similar occurrences are not yet enough to extract a shared abstraction).
- api-design: `api-design-72`: "… You did not extract a shared abstraction whose two call sites are not yet provably the same concept." (required)
- refactor: `refactor-94`: "… When not to: a clump that appears in exactly two places, with no behavior depending on the combination, is not yet a type — wait for the third occurrence." (required)

**OS48. api-design and refactor: logic that works on another type's state moves to that type**

Source: `pairs/api-design-vs-refactor-findings.md` row 4. Finding: overlap (partial: logic that works on another type's state belongs on that type).
- api-design: `api-design-28`: "If `Order.addItem` needs a credit check, the credit limit and the check belong on `Customer`, and `Order` asks `Customer`." (required)
- refactor: `refactor-92`: "A method on `A` that calls `b.x()`, `b.y()`, `b.z()` and barely touches `A`'s own state is on the wrong type. … The response is **Move Method** …" (required)

**OS49. api-design and refactor: primitive parameters are replaced by a named type**

Source: `pairs/api-design-vs-refactor-findings.md` row 5. Finding: overlap (partial: primitive parameters are replaced by a named type).
- api-design: `api-design-67`: "… No public parameter is a primitive where a domain type would close a class of bugs." (required)
- refactor: `refactor-58`: "This function already takes seven primitives — I'll just add an eighth." → "Extract a class / dataclass / parameter object before adding the eighth." (required)

**OS50. api-design and debugging: invalid input is rejected at the API boundary**

Source: `pairs/api-design-vs-debugging-findings.md` row 1. Finding: overlap (partial: invalid input is rejected at the API boundary).
- api-design: `api-design-100`: "At a public API boundary, parse untrusted input into a domain type that proves its shape; do not "validate and pass through" a primitive." (required)
- debugging: `debugging-121`: "Layer 1: Entry Point Validation **Purpose:** Reject obviously invalid input at API boundary" (required)

**OS51. api-design and using-97: the Trigger Map row restates the description**

Source: `pairs/api-design-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- api-design: `api-design-T`: "Use when designing a public API, an exported function signature, a module boundary, an exported type/interface, or any contract other code will depend on" (trigger)
- using-97: `using-97-10`: `api-and-interface-design` — "Designing a public API, exported function signature, module boundary, exported type, or any contract other code depends on" (required)

**OS52. api-design and using-sp: when unsure whether the skill applies, invoke it**

> Removed by the G6 check: does not hold. api-design-12 settles doubt with a test ("will any code outside this file depend on the shape?") rather than invoking by default, so there is no shared "when unsure, invoke"; if anything, a mild tension with using-sp's 1% rule.

Source: `pairs/api-design-vs-using-sp-findings.md` row 2. Finding: overlap (partial: when unsure, invoke).
- api-design: `api-design-12`: "If you're not sure whether a change is "public," ask: *will any code outside this file depend on the shape of what I'm about to write?* If yes, invoke." (required)
- using-sp: `using-sp-02` (as row 1)
  - `using-sp-02` as row 1 quotes it: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

### error-traps

**OS53. error-traps and domain: a fallible operation's failure is part of its contract**

Source: `pairs/error-traps-vs-domain-findings.md` rows 2, 4, merged as one overlap.
- Row 2. Finding: overlap (partial: a fallible operation shows its failure in its signature).
  - error-traps: `error-traps-28`: "Expose erroneous conditions in your interfaces" (required)
  - domain: `domain-75`: "Use the type system to track effects and state explicitly: `Result<T, E>` for fallible operations, …" (required)
- Row 4. Finding: overlap (partial: an expected business failure is a return path the caller must handle).
  - error-traps: `error-traps-23`: "A *business* exception is part of the contract … and is an alternative return path the caller is expected to handle." (unclear)
  - domain: `domain-76`: same (required)
    - `domain-76` as row 3 quotes it: `domain-76`: "In typed languages this is non-negotiable — fallible code returns `Result`, partial code returns `Option`, identifiers wear their type." (required)

**OS54. error-traps and observability: the same early-stage clause relaxes each skill's checks**

Source: `pairs/error-traps-vs-observability-findings.md` row 2. Finding: overlap (partial: in MVPs, prototypes, internal dev tools and one-off scripts, prefer the simplest thing that works).
- error-traps: `error-traps-03`: "These checks matter most when code will reach real users in production. In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended)
- observability: `observability-03`: "These checks matter most when adding a request handler, RPC, or background job that will run in production … In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended)

**OS55. error-traps and build-tooling: a build step nobody understands gets documented**

Source: `pairs/error-traps-vs-build-tooling-findings.md` row 1. Finding: overlap (partial: an unexplained build step gets documented).
- error-traps: `error-traps-67`: "Nobody on the team knows how this build step works, but it works." → "Find the person who knows or document it now." (required)
- build-tooling: `build-tooling-38`: "document non-obvious steps" (required)

**OS56. error-traps and build-tooling: the same early-stage clause, in nearly the same words**

Source: `pairs/error-traps-vs-build-tooling-findings.md` row 5. Finding: overlap (whole).
- error-traps: `error-traps-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended)
- build-tooling: `build-tooling-08`: "In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works." (recommended)

**OS57. error-traps and self-review: a catch block that swallows the error is a defect**

Source: `pairs/error-traps-vs-self-review-findings.md` row 1. Finding: overlap (partial: a catch block that swallows the error is a defect).
- error-traps: `error-traps-25`: "**Never write the empty `catch`.** `try { ... } catch (...) {}` silently swallows everything." (required)
- self-review: `self-review-19`: "**Swallowed exceptions.** Broad `except:` / `except Exception:` / `catch (Throwable)` blocks with `pass`, an empty body, or a comment-only body …" (required)

**OS58. error-traps and self-review: the summary tells the user what the change rests on that is uncertain**

Source: `pairs/error-traps-vs-self-review-findings.md` row 2. Finding: overlap (partial: the summary tells the user what the change rests on that is not understood or certain).
- error-traps: `error-traps-31`: "… surface it in your summary to the user before shipping — don't bury the dependency." (required)
- self-review: `self-review-45`: "**Frame your summary as a review, not a defense.** When you summarize for the user, mention the trade-offs, the parts you are least sure about, and any debt you incurred." (required)

**OS59. error-traps and using-97: the Trigger Map row restates the description**

Source: `pairs/error-traps-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- error-traps: `error-traps-T`: "Use when adding error handling to a call that can fail, comparing or calculating with floating-point numbers, writing concurrent or parallel code, calling a remote process or another service, adding a singleton or globally-shared mutable state, choosing a data structure for a hot path, or adding/changing log statements" (trigger)
- using-97: `using-97-12`: `error-and-correctness-traps` — "Writing error handling, comparing/calculating with floats, writing concurrent code, calling a remote process, adding a singleton/global, choosing a data structure for a hot path, or adding/changing log statements" (required)

**OS60. error-traps and using-97: using-97 repeats the early-stage clause, once as a recommendation and once as a required rule**

Source: `pairs/error-traps-vs-using-97-findings.md` rows 2, 3, merged as one overlap.
- Row 2. Finding: overlap (whole).
  - error-traps: `error-traps-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended)
  - using-97: `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)
- Row 3. Finding: overlap (partial: production discipline is relaxed for code whose architecture is not settled); strength mismatch (recommended "prefer" vs required "Don't").
  - error-traps: `error-traps-03`: same (recommended)
    - `error-traps-03` as row 2 quotes it: `error-traps-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended)
  - using-97: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)

**OS61. error-traps and using-97: a swallowed exception is a defect**

Source: `pairs/error-traps-vs-using-97-findings.md` row 6. Finding: overlap (partial: a swallowed exception is a defect).
- error-traps: `error-traps-25`: "**Never write the empty `catch`.** …" (required)
- using-97: `using-97-24`: "and as you read, scan for unsafe code adjacent to your edit (hardcoded credentials, string-built SQL/shell, unsafe deserialization on untrusted input, swallowed exceptions)." (required)

### testing

**OS62. testing and domain: tests are how a change or a design is validated**

Source: `pairs/testing-vs-domain-findings.md` row 1. Finding: overlap (partial: tests are how a change or a design is validated before it is relied on).
- testing: `testing-08`: "**Treat the test as the engineering rigor of the change, not optional polish.**" (required)
- domain: `domain-63`: "…treat tests as the equivalent of physical simulations — they are how a design is validated before it is relied upon." (required)

**OS63. testing and build-tooling: repeated test runs are automated**

Source: `pairs/testing-vs-build-tooling-findings.md` row 4. Finding: overlap (partial: repeated test runs are automated, not run by hand).
- testing: `testing-78`: "Cross-platform matrices (32/64-bit × OS × protocol) … automate them and schedule the run when nobody is competing for the hardware." (required)
- build-tooling: `build-tooling-77`: "**Step back when you notice yourself doing the same manual sequence twice — automate it.**" (required); `build-tooling-79`: "Misconceptions to refuse: "automation is just for testing" (no — also for build, package, deploy, doc generation, reporting)" (required)

**OS64. testing and refactor: the test for new behavior is written before the code, at different strengths**

Source: `pairs/testing-vs-refactor-findings.md` row 4. Finding: overlap (partial: a test for new behavior is written before the code); strength mismatch (required "write it under TDD" vs recommended "where you can").
- testing: `testing-37`: "Write the test first where you can." (recommended)
- refactor: `refactor-61`: "Any new behavior or new edge case has a new test" (required); `refactor-62`: "(write it under TDD per `superpowers/test-driven-development`)" (required)

**OS65. testing and refactor: a test that looks flaky is investigated, not pushed past**

Source: `pairs/testing-vs-refactor-findings.md` row 5. Finding: overlap (partial: a test that looks flaky is investigated, not pushed past).
- testing: `testing-44`: "**Repairing a flaky test:** find out first whether it shows a product bug." (required)
- refactor: `refactor-51`: "'The tests are failing but it's just flaky — I'll keep going.' … Stop, investigate, fix or revert. Don't push through." (required)

**OS66. testing and refactor: the existing tests of the behavior are found first**

Source: `pairs/testing-vs-refactor-findings.md` row 6. Finding: overlap (partial: the existing tests of the behavior are found first).
- testing: `testing-34`: "**Find the test's home.** Search the test folders for an existing test of the behavior" (required)
- refactor: `refactor-25`: "**Find the tests that already cover it.** List them." (required)

**OS67. testing and self-review: a flaky test is first taken as a sign of a bug in the code**

Source: `pairs/testing-vs-self-review-findings.md` row 1. Finding: overlap (partial: a flaky test is first taken as a sign of a bug in the code).
- testing: `testing-44`: "**Repairing a flaky test:** find out first whether it shows a product bug." (required)
- self-review: `self-review-27`: "**Suspect your own code first.** Before you blame the framework, the library, or the flaky test, assume the bug is yours." (required)

**OS68. testing and self-review: what was just written must make sense without the author's memory**

Source: `pairs/testing-vs-self-review-findings.md` row 2. Finding: overlap (partial: what was just written must make sense without the author's memory, through naming and structure).
- testing: `testing-55`: "I know what this test means — I just wrote it." → "Name the scenario, structure as context/act/assert, hide scaffolding." (required); `testing-14`: "**Write the test for the next person who has to read it.**" (required)
- self-review: `self-review-14`: "If a section needs you to remember what you were thinking yesterday to make sense of it, the next reader will not have that memory — rename, comment, or restructure until the diff explains itself." (required)

**OS69. testing and self-review: text in code is written as if an outside audience will read it**

Source: `pairs/testing-vs-self-review-findings.md` row 3. Finding: overlap (partial: a comment is written as if an outside audience will read it); strength mismatch (required "Never" vs "should").
- testing: `testing-71`: "any text you write into code (test data, comments, log messages, dialog strings, sample database rows) should be evaluated as if it will appear in front of the most conservative customer you have." (unclear)
- self-review: `self-review-42`: "Never paste anything into a comment you would not want quoted back in a meeting." (required); `self-review-77`: "… adds the explicit warning to never commit a comment you wouldn't want quoted back at you." (required)

**OS70. testing and debugging: the cause of a failing test is found before anything is changed**

Source: `pairs/testing-vs-debugging-findings.md` row 2. Finding: overlap (partial: the cause of a failing or flaky test is found before anything is changed).
- testing: `testing-44`: "**Repairing a flaky test:** find out first whether it shows a product bug." (required)
- debugging: `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required); `debugging-01`: "**Core principle:** ALWAYS find root cause before attempting fixes. Symptom fixes are failure." (required)

**OS71. testing and debugging: the failing test is written before the code is changed, at different strengths**

Source: `pairs/testing-vs-debugging-findings.md` row 3. Finding: overlap (partial: the test that shows the problem is written, and fails, before the code is changed); strength mismatch (required before every fix vs recommended "where you can").
- testing: `testing-37`: "Write the test first where you can." (recommended)
- debugging: `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required); `debugging-46`: "MUST have before fixing" (required)

**OS72. testing and debugging: a change does not go out with its test skipped**

Source: `pairs/testing-vs-debugging-findings.md` row 5. Finding: overlap (partial: a change does not go out with its test skipped).
- testing: `testing-54`: "No time to write the test — we'll add it later." → "shipping without verification is professionally irresponsible. The test is part of the change." (required)
- debugging: `debugging-64`: "If you catch yourself thinking: … - "Skip the test, I'll manually verify" … **ALL of these mean: STOP. Return to Phase 1.**" (required)

**OS73. testing and cq-review: each test has a stated requirement and a bug that would make it fail**

Source: `pairs/testing-vs-cq-review-findings.md` row 2. Finding: overlap (partial: each test has a stated requirement and a bug in the code that would make it fail).
- testing: `testing-32`: "**Write the requirement sentence first.** One sentence saying what the user or caller relies on." (required); `testing-38`: "For existing code, break the specific behavior the test names and confirm it fails with a readable message; if it still passes, the test never reaches that behavior." (required)
- cq-review: `cq-review-64`: "For each added or rewritten test, name the requirement it protects and a one-line bug in the code under test that would make it fail." (required); `cq-review-65`: "Report a test for which you cannot name one." (required)

**OS74. testing and cq-review: the same exclusion for a one-line test fix whose intent is unchanged**

Source: `pairs/testing-vs-cq-review-findings.md` row 4. Finding: overlap (whole).
- testing: `testing-04`: "do NOT invoke for: … Fixing a one-line broken assertion where the intent is unchanged …" (required)
- cq-review: `cq-review-15`: "Skip … a one-line test fix whose intent is unchanged …" (required)

**OS75. testing and using-97: the Trigger Map row restates the description, less flaky-test repair**

Source: `pairs/testing-vs-using-97-findings.md` row 1. Finding: overlap (partial: writing tests, designing test data, naming a test, choosing assertions, writing helpers, mocks and fixtures).
- testing: `testing-T`: "Use when writing new tests, repairing a flaky or failing test, designing test data, naming a test, choosing what to assert, or writing test helpers/mocks/fixtures" (trigger)
- using-97: `using-97-09`: `testing-discipline` — "Writing tests, designing test data, naming a test, choosing what to assert, or writing test helpers/mocks/fixtures" (required)

**OS76. testing and using-97: when unsure whether the trigger fits, invoke**

Source: `pairs/testing-vs-using-97-findings.md` row 2. Finding: overlap (partial: when unsure whether the trigger fits, invoke).
- testing: `testing-05`: "If you're not sure whether a change counts as 'writing a test,' **invoke anyway**" (required)
- using-97: `using-97-37`: "The trigger almost matches but not quite." → "Almost-matches are the easiest to rationalize past. Invoke; the skill will tell you if it doesn't apply." (required)

**OS77. testing and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/testing-vs-using-sp-findings.md` row 2. Finding: overlap (partial: when unsure, invoke).
- testing: `testing-05`: "If you're not sure whether a change counts as 'writing a test,' **invoke anyway**" (required)
- using-sp: `using-sp-02` (as row 1)
  - `using-sp-02` as row 1 quotes it: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

### domain

**OS78. domain and build-tooling: data that must survive a restart is kept in a database or backing service**

Source: `pairs/domain-vs-build-tooling-findings.md` row 4. Finding: overlap (partial: data that must survive a restart is kept in a database or other backing service, not in the process).
- domain: `domain-46` (as row 2)
  - `domain-46` as row 2 quotes it: `domain-46`: "I'll keep this dataset in a `HashMap` for now — we can move it to a DB later." → "… If the data is large, persistent, or interconnected, it belongs in a database from the start. SQLite is fine." (required)
- build-tooling: `build-tooling-158`: "If the data needs to survive that, it belongs in a backing service." (unclear)

**OS79. domain and refactor: primitives that stand for one thing become a named type**

Source: `pairs/domain-vs-refactor-findings.md` row 3. Finding: overlap (partial: primitives that stand for one thing become a named type).
- domain: `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required)
- refactor: `refactor-58`: "This function already takes seven primitives — I'll just add an eighth." → "Extract a class / dataclass / parameter object before adding the eighth." (required)

**OS80. domain and using-97: the Trigger Map row restates the description**

Source: `pairs/domain-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- domain: `domain-T`: "Use when introducing a new top-level type, table, or domain concept; renaming an existing domain concept; or choosing where state lives (in-memory vs persistent)" (trigger)
- using-97: `using-97-16`: `domain-modeling` — "Introducing a new top-level type/table/domain concept, renaming a domain concept, or deciding where state lives" (required)

**OS81. domain and using-97: when unsure whether the trigger fits, invoke**

Source: `pairs/domain-vs-using-97-findings.md` row 2. Finding: overlap (partial: when unsure whether the trigger fits, invoke).
- domain: `domain-13`: "If you're not sure whether a change introduces a *new domain concept* (vs. a local helper), **invoke anyway** …" (required)
- using-97: `using-97-37`: "The trigger almost matches but not quite." → "Almost-matches are the easiest to rationalize past. Invoke; the skill will tell you if it doesn't apply." (required)

**OS82. domain and using-97: a small script uses the simplest data shape, at different strengths**

Source: `pairs/domain-vs-using-97-findings.md` row 5. Finding: overlap (partial: in a small or one-off script the simplest data shape wins over the skill's discipline); strength mismatch (required "is the right answer" vs recommended "prefer").
- domain: `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required)
- using-97: `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)

**OS83. domain and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/domain-vs-using-sp-findings.md` row 2. Finding: overlap (partial: when unsure, invoke).
- domain: `domain-13`: "If you're not sure whether a change introduces a *new domain concept* (vs. a local helper), **invoke anyway** …" (required)
- using-sp: `using-sp-02` (as row 1)
  - `using-sp-02` as row 1 quotes it: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

### observability

**OS84. observability and build-tooling: no secrets and no PII in logs**

Source: `pairs/observability-vs-build-tooling-findings.md` row 1. Finding: overlap (partial: no secrets and no PII in logs).
- observability: `observability-48`: "**Content boundaries:** no secrets, no PII, no auth tokens in logs or traces (verified against `security-and-trust-boundaries`)." (required)
- build-tooling: `principles.md` › 12F/XI, a cross-reference note the list leaves out: "`error-and-correctness-traps` owns log *content limits* (no secrets, no PII, no raw stack traces in prod)." (no strength recorded)

**OS85. observability and build-tooling: the same early-stage clause relaxes each skill's checks**

Source: `pairs/observability-vs-build-tooling-findings.md` row 4. Finding: overlap (partial: in MVPs, prototypes, internal dev tools and one-off scripts, prefer the simplest thing that works).
- observability: `observability-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended)
- build-tooling: `build-tooling-08`: "In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works." (recommended)

**OS86. observability and debugging: a log line carries a timestamp and the context needed to read it**

Source: `pairs/observability-vs-debugging-findings.md` row 3. Finding: overlap (partial: a log line carries a timestamp and the context needed to read it).
- observability: `observability-17`: "Keys: `timestamp`, `level`, `event` (a short stable name like `user_login_failed`), plus the relevant context fields (`request_id`, `user_id` when not sensitive, `route`, `duration_ms`, `status`)." (required)
- debugging: `debugging-117`: "**Include context:** Directory, cwd, environment variables, timestamps" (required)

**OS87. observability and using-97: the Trigger Map row restates the description**

Source: `pairs/observability-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- observability: `observability-T`: "Use when adding a request handler, RPC, or background job that will run in production; adding tracing, metrics, or structured-log calls; or making cross-process diagnosability decisions" (trigger)
- using-97: `using-97-14`: `observability` — "Adding a request handler, RPC, or background job that will run in production; adding tracing, metrics, or structured-log calls; or making cross-process diagnosability decisions" (required)

**OS88. observability and using-97: using-97 repeats the early-stage clause, once as a recommendation and once as a required rule**

Source: `pairs/observability-vs-using-97-findings.md` rows 2, 3, merged as one overlap.
- Row 2. Finding: overlap (whole).
  - observability: `observability-03`: "These checks matter most when adding a request handler, RPC, or background job that will run in production with users depending on diagnosability. In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended)
  - using-97: `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended), after the sentence "Production discipline — resilience patterns, observability, deploy hygiene, security boundaries — matters most when code reaches real users." (no list row)
- Row 3. Finding: overlap (partial: production discipline is relaxed for code whose architecture is not settled); strength mismatch (recommended "prefer" vs required "Don't").
  - observability: `observability-03`: same (recommended)
    - `observability-03` as row 2 quotes it: `observability-03`: "These checks matter most when adding a request handler, RPC, or background job that will run in production with users depending on diagnosability. In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended)
  - using-97: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)

### build-tooling

**OS89. build-tooling and refactor: a running production server is not patched in place**

Source: `pairs/build-tooling-vs-refactor-findings.md` row 1. Finding: overlap (partial: a running production server is not patched in place; the change ships through the normal release path).
- build-tooling: `build-tooling-96`: ""I'll patch the running prod box — faster than cutting a new release." → … Roll forward to a new release; do not edit the running one." (required); `build-tooling-156`: "If a release is broken, roll forward to a new release; do not edit the running one." (required)
- refactor: `refactor-50`: "'I can patch it directly on the staging/production server, just this once.' … No. Refactors flow through your normal commit → test → review → deploy path." (required); `refactor-81`: "Refactors and bug fixes belong on a branch in source control, not as a hot patch on a staging or production server." (required)

**OS90. build-tooling and refactor: work is split into small commits of one change each**

Source: `pairs/build-tooling-vs-refactor-findings.md` row 2. Finding: overlap (partial: work is split into small commits of one change each).
- build-tooling: `build-tooling-30`: "Each commit should isolate one logical change" (unclear); `build-tooling-94`: "… One commit per logical change, with a message that names the intent, is the contract." (required)
- refactor: `refactor-34`: "Refactor in **many small commits, not one massive change.**" (required)

**OS91. build-tooling and refactor: every commit leaves the project building**

Source: `pairs/build-tooling-vs-refactor-findings.md` row 3. Finding: overlap (partial: every commit leaves the project building).
- build-tooling: `build-tooling-140`: "[Spinellis's three operating rules:] … and never commit code that breaks the build." (required); `build-tooling-32`: "[Each commit should] … and not break the build." (unclear)
- refactor: `refactor-64`: "Each commit on the branch keeps the tests green (you can revert any single commit and the project still builds)." (required)

**OS92. build-tooling and refactor: no dead code and no commented-out blocks are left behind**

Source: `pairs/build-tooling-vs-refactor-findings.md` row 4. Finding: overlap (partial: no dead code or commented-out blocks are left behind).
- build-tooling: `build-tooling-37`: "delete dead branches" (required); `build-tooling-142`: "fearless changes (no commented-out "just in case" blocks)" (unclear)
- refactor: `refactor-63`: "No file you touched is left in a half-refactored state — no dead code, no commented-out blocks, no `TODO: finish this`." (required)

**OS93. build-tooling and self-review: one logical change per commit**

Source: `pairs/build-tooling-vs-self-review-findings.md` row 1. Finding: overlap (partial: one logical change per commit).
- build-tooling: `build-tooling-30`: "Each commit should isolate one logical change" (unclear); `build-tooling-94`: ""`fix bug` is a fine commit message — git blame will explain it." → … One commit per logical change, with a message that names the intent, is the contract." (required)
- self-review: `self-review-30`: "**Know what your next commit is.** State, in one sentence, what this commit does." (required); `self-review-31`: "If the sentence contains "and also" or "various", the commit is two commits. Split it." (required)

**OS94. build-tooling and self-review: new warnings and lint errors are not left for later**

Source: `pairs/build-tooling-vs-self-review-findings.md` row 2. Finding: overlap (partial: new warnings and lint errors are not left for later).
- build-tooling: `build-tooling-112`: "Break the build on violations, because a warning nobody must address is a warning nobody will." (required); `build-tooling-69`: "… and break the build when violated." (required)
- self-review: `self-review-35`: "**Clean the build before you leave it.** New compiler warnings, lint errors, or deprecation notices introduced by this change get fixed now, not later." (required); `self-review-53`: ""There are a few new warnings, but the build still passes." … Fix warnings as they appear, not in a future cleanup pass." (required)

**OS95. build-tooling and self-review: a warning class that does not fit is turned off in shared configuration, not ignored**

Source: `pairs/build-tooling-vs-self-review-findings.md` row 3. Finding: overlap (partial: a warning class that does not fit the project is turned off in the shared configuration, not ignored).
- build-tooling: `build-tooling-73`: "configure it to your project's signal/noise tolerance" (required)
- self-review: `self-review-80`: "If a class of warning genuinely doesn't apply …, change the team's warning policy explicitly so the suppression is visible." (unclear)

**OS96. build-tooling and self-review: tools, not people, check coding conventions**

Source: `pairs/build-tooling-vs-self-review-findings.md` row 4. Finding: overlap (partial: coding conventions are checked by tools, not by people).
- build-tooling: `build-tooling-67`: "**Automate the coding standard; do not rely on humans to follow it.**" (required)
- self-review: `self-review-74`: "… Coding conventions get checked by tools, so formatting never comes up in review." (unclear)

**OS97. build-tooling and self-review: a credential hard-coded in source or a config file is a defect**

Source: `pairs/build-tooling-vs-self-review-findings.md` row 5. Finding: overlap (partial: a credential hard-coded in source or a config file is a defect).
- build-tooling: `build-tooling-95`: ""I'll hardcode the staging API key in the config file — easy to swap later." → … Push every per-deploy value out into env vars or a secrets manager." (required); `build-tooling-152`: "Anything that varies between deploys — credentials, endpoints, feature flags, log levels, third-party API keys — lives in the environment (env vars, mounted files, a secrets manager), never in source." (required)
- self-review: `self-review-16`: "**Hardcoded credentials.** String literals that look like API keys, OAuth client secrets, database passwords, … — assigned to a variable, passed as an argument, or written into a config file." (required)

**OS98. build-tooling and debugging: a fix is not mixed with unrelated changes**

Source: `pairs/build-tooling-vs-debugging-findings.md` row 4. Finding: overlap (partial: a fix is not mixed with unrelated changes).
- build-tooling: `build-tooling-94`: "… One commit per logical change, with a message that names the intent, is the contract." (required)
- debugging: `debugging-49`: "ONE change at a time" (required); `debugging-51`: "No bundled refactoring" (required)

**OS99. build-tooling and using-97: the Trigger Map row restates the description**

Source: `pairs/build-tooling-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- build-tooling: `build-tooling-T`: "Use when authoring or changing build scripts, CI workflows, deploy pipelines, repo setup files, or evaluating a new tool/dependency for adoption into the project" (trigger)
- using-97: `using-97-15`: `build-deploy-and-tooling` — "Authoring/changing build scripts, CI config, deploy pipelines, repo setup, or evaluating a new tool/dependency for adoption" (required)

**OS100. build-tooling and using-97: using-97 repeats the early-stage clause, once as a recommendation and once as a required rule**

Source: `pairs/build-tooling-vs-using-97-findings.md` rows 2, 3, merged as one overlap.
- Row 2. Finding: overlap (whole).
  - build-tooling: `build-tooling-08`: "In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works." (recommended)
  - using-97: `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended), after the sentence "Production discipline — resilience patterns, observability, deploy hygiene, security boundaries — matters most when code reaches real users." (no list row)
- Row 3. Finding: overlap (partial: production discipline is relaxed for code whose architecture is not settled); strength mismatch (recommended "prefer" vs required "Don't").
  - build-tooling: `build-tooling-08` (as row 2)
    - `build-tooling-08` as row 2 quotes it: `build-tooling-08`: "In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works." (recommended)
  - using-97: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)

**OS101. build-tooling and using-97: a hard-coded credential is a defect**

Source: `pairs/build-tooling-vs-using-97-findings.md` row 6. Finding: overlap (partial: a hard-coded credential is a defect).
- build-tooling: `build-tooling-95`: ""I'll hardcode the staging API key in the config file — easy to swap later." → … Push every per-deploy value out into env vars or a secrets manager." (required); `build-tooling-152`: "Anything that varies between deploys — credentials, … — lives in the environment …, never in source." (required)
- using-97: `using-97-24`: "and as you read, scan for unsafe code adjacent to your edit (hardcoded credentials, string-built SQL/shell, unsafe deserialization on untrusted input, swallowed exceptions)." (required)

**OS102. build-tooling and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/build-tooling-vs-using-sp-findings.md` row 2. Finding: overlap (partial: when unsure, invoke).
- build-tooling: `build-tooling-26`: "If you're not sure whether a change counts as "authoring infrastructure," **invoke anyway** …" (required)
- using-sp: `using-sp-02` (as row 1)
  - `using-sp-02` as row 1 quotes it: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

### refactor

**OS103. refactor and self-review: the change is described in one sentence without "and also", and work stops when it cannot be**

Source: `pairs/refactor-vs-self-review-findings.md` rows 2, 8, merged as one overlap.
- Row 2. Finding: overlap (partial: the change is stated in one sentence, and a change that cannot be stated is not carried on as it is).
  - refactor: `refactor-29`: "**State the goal in one sentence.** 'I am restructuring X so that Y.'" (required); `refactor-30`: "If you can't write that sentence, you don't have a refactor — you have a wish. Stop. Talk to the user." (required)
  - self-review: `self-review-30`: "**Know what your next commit is.** State, in one sentence, what this commit does." (required); `self-review-32`: "If you cannot name a clear, bounded change, you are committing speculation — throw the speculative parts away and re-scope." (required)
- Row 8. Finding: overlap (partial: the finished change can be described without "and also").
  - refactor: `refactor-66`: "You can describe the change to the user in two sentences without saying 'and also.'" (required)
  - self-review: `self-review-61`: "The commit (or summary) can be described in one sentence with no "and also."" (required)

**OS104. refactor and self-review: a large change is split into smaller commits**

Source: `pairs/refactor-vs-self-review-findings.md` row 3. Finding: overlap (partial: a large change is split into smaller commits).
- refactor: `refactor-45`: "'I'll do it all in one big PR — easier to review.' … Many small commits keep tests green and changes reviewable." (required)
- self-review: `self-review-31`: "If the sentence contains "and also" or "various", the commit is two commits. Split it." (required); `self-review-51`: ""I'll squash this giant commit and figure out the message later." … Split it or throw the speculative parts away." (required)

**OS105. refactor and self-review: work that will not reach a commit point soon is restarted smaller**

Source: `pairs/refactor-vs-self-review-findings.md` row 4. Finding: overlap (partial: work that will not reach a commit point soon is restarted smaller).
- refactor: `refactor-36`: "If your plan starts with 'first I'll rip out X and then over the next hour I'll …', you're doing it wrong — restart with a smaller first step." (required)
- self-review: `self-review-82`: "The heuristic: if you can't commit in roughly two hours, you don't have a task — you have speculation. Throw the changes away, define a real task with what you've learned. …" (unclear)

**OS106. refactor and self-review: a failing test is not written off as flaky; the agent's own change is suspected first**

Source: `pairs/refactor-vs-self-review-findings.md` row 5. Finding: overlap (partial: a failing test is not written off as flaky; the agent's own change is suspected first).
- refactor: `refactor-51`: "'The tests are failing but it's just flaky — I'll keep going.' … Stop, investigate, fix or revert. Don't push through." (required)
- self-review: `self-review-27`: "**Suspect your own code first.** Before you blame the framework, the library, or the flaky test, assume the bug is yours." (required)

**OS107. refactor and self-review: problems outside the scope are written down for the user, not fixed in the change**

Source: `pairs/refactor-vs-self-review-findings.md` row 6. Finding: overlap (partial: problems found outside the scope are written down for the user, not fixed in the change).
- refactor: `refactor-48`: "'I'll fix everything I see while I'm in there.' … Bounded improvement only." (required); `refactor-49`: "Write the rest down for later." (required); `refactor-65`: "If you found tangled spots outside your scope, they are written down (issue, todo, note to the user) — not silently expanded into the PR." (required)
- self-review: `self-review-23`: "When you find one of these in the surrounding code (not in your diff), **surface it in your summary to the user**" (required); `self-review-24`: "**do not silently rewrite the file outside the scope you were asked to change.**" (required)

**OS108. refactor and recv-review: before existing code is replaced, find out why it is the way it is**

Source: `pairs/refactor-vs-recv-review-findings.md` row 2. Finding: overlap (partial: before existing code is replaced, find out why it is the way it is).
- refactor: `refactor-24`: "**Read the existing code.** Read it through once. Then read it again." (required); `refactor-43`: "'I'll just rewrite this from scratch — it'll be faster.' … Throwing away tested, battle-hardened code throws away every bug fix and edge case it absorbed." (required)
- recv-review: `recv-review-28`: "3. Check: Reason for current implementation?" (required); `recv-review-48`: "Push back when: … - Legacy/compatibility reasons exist" (required)

**OS109. refactor and recv-review: one change at a time, with the tests run after each**

Source: `pairs/refactor-vs-recv-review-findings.md` row 3. Finding: overlap (partial: changes go in one at a time, with the tests run after each).
- refactor: `refactor-03`: "Take small steps." (required); `refactor-35`: "Each step must keep the tests green." (required)
- recv-review: `recv-review-10`: "IMPLEMENT: One item at a time" (required); `recv-review-11`: "IMPLEMENT: … test each" (required); `recv-review-42`: "3. Test each fix individually" (required)

**OS110. refactor and recv-review: nothing that worked before is broken at the end**

Source: `pairs/refactor-vs-recv-review-findings.md` row 4. Finding: overlap (partial: nothing that worked before is broken at the end).
- refactor: `refactor-60`: "All tests that passed before the refactor still pass." (required)
- recv-review: `recv-review-43`: "4. Verify no regressions" (required)

**OS111. refactor and debugging: a test that fails during the change is investigated before anything else**

Source: `pairs/refactor-vs-debugging-findings.md` row 2. Finding: overlap (partial: a test that fails during the change is investigated before anything else, not pushed past).
- refactor: `refactor-51`: "'The tests are failing but it's just flaky — I'll keep going.' … Stop, investigate, fix or revert. Don't push through." (required)
- debugging: `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required); `debugging-05`: "Use for ANY technical issue: - Test failures …" (required)

**OS112. refactor and debugging: one small change at a time, so each can be checked on its own**

Source: `pairs/refactor-vs-debugging-findings.md` row 3. Finding: overlap (partial: one small change at a time, so each can be checked on its own).
- refactor: `refactor-03`: "Take small steps." (required); `refactor-71`: "Make many small changes rather than one large change so each step is verifiable and revertable" (required)
- debugging: `debugging-34`: "Make the SMALLEST possible change to test hypothesis" (required); `debugging-49`: "ONE change at a time" (required)

**OS113. refactor and debugging: the test is written first, under the same outside TDD skill**

Source: `pairs/refactor-vs-debugging-findings.md` row 4. Finding: overlap (partial: the test is written first, under the same outside TDD skill).
- refactor: `refactor-61`: "Any new behavior or new edge case has a new test" (required); `refactor-62`: "(write it under TDD per `superpowers/test-driven-development`)" (required)
- debugging: `debugging-46`: "MUST have before fixing" (required), said of `debugging-44` "**Create Failing Test Case**"; `debugging-47`: "Use the `superpowers:test-driven-development` skill for writing proper failing tests" (required)

**OS114. refactor and using-97: the Trigger Map row restates the description**

Source: `pairs/refactor-vs-using-97-findings.md` row 1. Finding: overlap (whole).
- refactor: `refactor-T`: "Use when about to refactor, restructure, rename across files, or "clean up" existing code" (trigger)
- using-97: `using-97-08`: `before-you-refactor` — "About to refactor, restructure, rename across files, or "clean up" existing code" (required)

**OS115. refactor and using-97: a small or concrete clean-up is no reason to skip the skill**

Source: `pairs/refactor-vs-using-97-findings.md` row 3. Finding: overlap (partial: a small or concrete clean-up is no reason to skip the skill).
- refactor: `refactor-47`: "'It's just a small cleanup, no need for a checklist.' … Run the checklist." (required)
- using-97: `using-97-34` (as row 2); `using-97-35`: "The user gave me a concrete file or function — I should just go edit it." → "Action-target prompts are the most common trigger, not an excuse to skip. Invoke first, then act." (required)
  - `using-97-34` as row 2 quotes it: `using-97-34`: "This change is small enough that I'll just do it." → "Small changes are exactly where the discipline pays off. Invoke." (required)

**OS116. refactor and using-97: when unsure whether the trigger fits, invoke**

Source: `pairs/refactor-vs-using-97-findings.md` row 4. Finding: overlap (partial: when unsure whether the trigger fits, invoke).
- refactor: `refactor-21`: "If you're not sure whether a change counts as a refactor, **invoke anyway**" (required)
- using-97: `using-97-37`: "The trigger almost matches but not quite." → "Almost-matches are the easiest to rationalize past. Invoke; the skill will tell you if it doesn't apply." (required)

**OS117. refactor and using-97: the code is read before it is edited**

Source: `pairs/refactor-vs-using-97-findings.md` row 7. Finding: overlap (partial: the code is read before it is edited).
- refactor: `refactor-24`: "**Read the existing code.** Read it through once. Then read it again." (required)
- using-97: `using-97-23`: "Before editing a file you haven't read this session, read it first" (required)

**OS118. refactor and using-97: problems outside the scope go to the user, not into the change**

Source: `pairs/refactor-vs-using-97-findings.md` row 8. Finding: overlap (partial: problems found outside the scope go to the user, not into the change).
- refactor: `refactor-49`: "Write the rest down for later." (required); `refactor-65`: "If you found tangled spots outside your scope, they are written down (issue, todo, note to the user) — not silently expanded into the PR." (required)
- using-97: `using-97-25`: "If you find one, surface it in your summary to the user; do not silently rewrite outside scope." (required)

**OS119. refactor and using-sp: a task that seems too small still gets the skill**

Source: `pairs/refactor-vs-using-sp-findings.md` row 2. Finding: overlap (partial: a task that seems too small for the skill still gets it).
- refactor: `refactor-47`: "'It's just a small cleanup, no need for a checklist.' … Run the checklist." (required)
- using-sp: `using-sp-21` (as row 1)
  - `using-sp-21` as row 1 quotes it: `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)

**OS120. refactor and using-sp: when unsure whether the skill applies, invoke it**

Source: `pairs/refactor-vs-using-sp-findings.md` row 3. Finding: overlap (partial: when unsure, invoke).
- refactor: `refactor-21`: "If you're not sure whether a change counts as a refactor, **invoke anyway**" (required)
- using-sp: `using-sp-02` (as row 1)
  - `using-sp-02` as row 1 quotes it: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)

**OS121. refactor and using-sp: the skill's steps are not skipped**

Source: `pairs/refactor-vs-using-sp-findings.md` row 4. Finding: overlap (partial: the skill's steps are not skipped).
- refactor: `refactor-06`: "Don't skip steps." (required)
- using-sp: `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)

### self-review

**OS122. self-review and debugging: an outside cause is concluded only after the code itself is ruled out**

Source: `pairs/self-review-vs-debugging-findings.md` row 1. Finding: overlap (partial: an external cause is concluded only after investigation has ruled out the code itself).
- self-review: `self-review-27`: "**Suspect your own code first.** Before you blame the framework, the library, or the flaky test, assume the bug is yours." (required); `self-review-29`: "Reach for "compiler bug" only after you have ruled out yours." (required); `self-review-58`: "You ruled out your own code as the source of any unresolved oddness before blaming external systems." (required)
- debugging: `debugging-90`: "If systematic investigation reveals issue is truly environmental, timing-dependent, or external: 1. You've completed the process 2. Document what you investigated" (required); `debugging-93`: "**But:** 95% of "no root cause" cases are incomplete investigation." (unclear)

**OS123. self-review and debugging: the failing input is followed through the code and its assumptions are checked**

Source: `pairs/self-review-vs-debugging-findings.md` row 2. Finding: overlap (partial: the failing input is followed through the code and the code's assumptions are checked).
- self-review: `self-review-28`: "Walk the code path with the failing input in mind; confirm assumptions about types, ordering, null cases, and shared state." (required)
- debugging: `debugging-21`: "**Quick version:** - Where does bad value originate? - What called this with bad value? - Keep tracing up until you find the source" (required); `debugging-30`: "**Understand Dependencies** … - What assumptions does it make?" (required)

**OS124. self-review and debugging: the failing part is isolated and the suspect code is put under a test**

Source: `pairs/self-review-vs-debugging-findings.md` row 3. Finding: overlap (partial: the failing part is isolated and the suspect code is put under a test).
- self-review: `self-review-69`: "The remedy is plain debugging discipline: isolate the failing path, stub external calls, surround the suspect code with tests, check calling conventions and library versions, explain the problem out loud to someone else, and watch for the classics — stack corruption, type mismatches, multi-threaded races." (unclear)
- debugging: `debugging-19`: "Run once to gather evidence showing WHERE it breaks THEN analyze evidence to identify failing component THEN investigate that specific component" (required); `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required); `debugging-46`: "MUST have before fixing" (required)

**OS125. self-review and debugging: a bug that cannot be reproduced calls for more data, not a guess**

Source: `pairs/self-review-vs-debugging-findings.md` row 4. Finding: overlap (partial: a bug that cannot be reproduced calls for more data on the exact steps, not a guess).
- self-review: `self-review-70`: "When someone reports a bug you can't reproduce, go watch them; they are often doing the steps in a different order." (unclear)
- debugging: `debugging-15`: "If not reproducible → gather more data, don't guess" (required); `debugging-14`: "**Reproduce Consistently** - Can you trigger it reliably? - What are the exact steps? …" (required)

**OS126. self-review and debugging: a fix does not ship together with unrelated changes**

Source: `pairs/self-review-vs-debugging-findings.md` row 6. Finding: overlap (partial: a fix does not ship together with unrelated changes).
- self-review: `self-review-31`: "If the sentence contains "and also" or "various", the commit is two commits. Split it." (required)
- debugging: `debugging-49`: "ONE change at a time" (required); `debugging-50`: "No "while I'm here" improvements" (required); `debugging-51`: "No bundled refactoring" (required)

**OS127. self-review and debugging: code beside the change that the task did not ask about is left alone**

Source: `pairs/self-review-vs-debugging-findings.md` row 7. Finding: overlap (partial: code beside the change that the task did not ask about is left as it is).
- self-review: `self-review-24`: "**do not silently rewrite the file outside the scope you were asked to change.**" (required)
- debugging: `debugging-50`: "No "while I'm here" improvements" (required)

**OS128. self-review and cq-review: the change is read as a new reader would read it**

Source: `pairs/self-review-vs-cq-review-findings.md` row 3. Finding: overlap (partial: the change is read as a new reader would, without the author's context).
- self-review: `self-review-13`: "**Re-read the diff as a stranger** … Open the diff fresh and read it top to bottom without context." (required)
- cq-review: `cq-review-23`: "Start a reviewer with a fresh context and give it reviewer-brief.md filled in with that input. A fresh context means the reviewer receives only the brief, not this conversation" (required); `cq-review-54`: "Judge the code as a new reader would." (required)

**OS129. self-review and using-97: the Trigger Map row restates most of the description**

Source: `pairs/self-review-vs-using-97-findings.md` row 1. Finding: overlap (partial: about to commit, finish a task, open a PR or summarize work, or asked for a review).
- self-review: `self-review-T`: "Use when about to commit, finish a task, open a PR, summarize work for the user, or when the user asks for a review or summary — NOT just on autonomous commits, which are rare in OpenCode usage" (trigger)
- using-97: `using-97-11`: `pre-commit-self-review` — "About to commit, finish a task, open a PR, summarize work, or when asked for a review or hand-off" (required)

**OS130. self-review and using-97: a small change is no reason to skip the skill**

Source: `pairs/self-review-vs-using-97-findings.md` row 3. Finding: overlap (partial: a small change is no reason to skip the skill).
- self-review: `self-review-11`: "If the change is small but introduces real logic, **invoke anyway** — the checklist is short." (required)
- using-97: `using-97-34`: ""This change is small enough that I'll just do it." → "Small changes are exactly where the discipline pays off. Invoke."" (required)

**OS131. self-review and using-97: using-97 repeats the scan for unsafe code beside the edit and the rule to report, not rewrite, what it finds**

Source: `pairs/self-review-vs-using-97-findings.md` rows 4, 5, merged as one overlap.
- Row 4. Finding: overlap (partial: code next to the edit is scanned for hardcoded credentials, string-built SQL or shell commands, unsafe deserialization and swallowed exceptions).
  - self-review: `self-review-15`: "read the **20 lines above and below each hunk** in every touched file and look for these six unsafe patterns in the surrounding code, whether or not your change introduced them" (required); `self-review-16` to `-19`: "Hardcoded credentials", "String-built SQL, LDAP, or shell commands", "Unsafe deserialization on untrusted input", "Swallowed exceptions" (required)
  - using-97: `using-97-24`: "and as you read, scan for unsafe code adjacent to your edit (hardcoded credentials, string-built SQL/shell, unsafe deserialization on untrusted input, swallowed exceptions)." (required)
- Row 5. Finding: overlap (whole).
  - self-review: `self-review-23`: "When you find one of these in the surrounding code (not in your diff), **surface it in your summary to the user**" (required); `self-review-24`: "**do not silently rewrite the file outside the scope you were asked to change.**" (required)
  - using-97: `using-97-25`: "If you find one, surface it in your summary to the user; do not silently rewrite outside scope." (required)

**OS132. self-review and using-97: whether the change works is a separate gate from the self-review**

Source: `pairs/self-review-vs-using-97-findings.md` row 8. Finding: overlap (partial: whether the change works is a separate gate from the self-review).
- self-review: `self-review-48`: ""It works on my machine — shipping it." … Re-read the diff as a stranger before claiming done." (required)
- using-97: `using-97-19`: "**Process and methodology skills run before content skills.** … A verification skill decides whether the work is done; `97/pre-commit-self-review` decides whether it was well-considered." (required)

**OS133. self-review and using-sp: a small change is no reason to skip the skill**

Source: `pairs/self-review-vs-using-sp-findings.md` row 2. Finding: overlap (partial: a small change is no reason to skip the skill).
- self-review: `self-review-11`: "If the change is small but introduces real logic, **invoke anyway** — the checklist is short." (required)
- using-sp: `using-sp-21` (as row 1)
  - `using-sp-21` as row 1 quotes it: `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)

### recv-review

**OS134. recv-review and debugging: nothing is changed on a first reading; the problem is checked against the code first**

Source: `pairs/recv-review-vs-debugging-findings.md` row 2. Finding: overlap (partial: nothing is changed on a first reading; the problem is checked against the code first).
- recv-review: `recv-review-02`: "Verify before implementing." (required); `recv-review-69`: Mistake "Blind implementation" — Fix "Verify against codebase first" (required); `recv-review-14`: "NEVER: … "Let me implement that now" (before verification)" (required)
- debugging: `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required); `debugging-65`: "If you catch yourself thinking: … - "It's probably X, let me fix that" … **ALL of these mean: STOP. Return to Phase 1.**" (required)

**OS135. recv-review and debugging: changes go in one at a time, each checked before the next**

Source: `pairs/recv-review-vs-debugging-findings.md` row 3. Finding: overlap (partial: changes go in one at a time, each checked before the next).
- recv-review: `recv-review-10`: "IMPLEMENT: One item at a time" (required); `recv-review-11`: "IMPLEMENT: … test each" (required); `recv-review-70`: Mistake "Batch without testing" — Fix "One at a time, test each" (required)
- debugging: `debugging-49`: "ONE change at a time" (required); `debugging-36`: "Don't fix multiple things at once" (required); `debugging-63`: "If you catch yourself thinking: … - "Add multiple changes, run tests" … **ALL of these mean: STOP. Return to Phase 1.**" (required)

**OS136. recv-review and debugging: after a change, the other tests are checked for breakage**

Source: `pairs/recv-review-vs-debugging-findings.md` row 4. Finding: overlap (partial: after the change, the other tests are checked for breakage).
- recv-review: `recv-review-43`: "4. Verify no regressions" (required)
- debugging: `debugging-52`: "**Verify Fix** - Test passes now? - No other tests broken? - Issue actually resolved?" (required)

**OS137. recv-review and debugging: what is not understood is said and asked about, and nothing is changed on a guess**

Source: `pairs/recv-review-vs-debugging-findings.md` row 6. Finding: overlap (partial: what is not understood is said and asked about, and nothing is changed on a guess).
- recv-review: `recv-review-03`: "Ask before assuming." (required); `recv-review-19`: "IF any item is unclear: STOP - do not implement anything yet" (required); `recv-review-20`: "ASK for clarification on unclear items" (required)
- debugging: `debugging-39`: "**When You Don't Know** - Say "I don't understand X"" (required); `debugging-40`: "Don't pretend to know" (required); `debugging-41`: "Ask for help" (required); `debugging-66`: "If you catch yourself thinking: … - "I don't fully understand but this might work" … **ALL of these mean: STOP. Return to Phase 1.**" (required)

**OS138. recv-review and debugging: an architectural question goes to the human partner before more changes**

Source: `pairs/recv-review-vs-debugging-findings.md` row 8. Finding: overlap (partial: an architectural question goes to the human partner before more changes are made).
- recv-review: `recv-review-53`: "How to push back: … - Involve your human partner if architectural" (required); `recv-review-33`: "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" (required)
- debugging: `debugging-60`: "**Discuss with your human partner before attempting more fixes**" (required); `debugging-57`: "DON'T attempt Fix #4 without architectural discussion" (required)

**OS139. recv-review and cq-review: each finding is judged before it is acted on, and fixed when it is right**

Source: `pairs/recv-review-vs-cq-review-findings.md` row 2. Finding: overlap (partial: each finding is judged before it is acted on, and fixed when it is right).
- recv-review: `recv-review-07`: "VERIFY: Check against codebase reality" (required); `recv-review-08`: "EVALUATE: Technically sound for THIS codebase?" (required)
- cq-review: `cq-review-33`: "Triage every finding" (required); `cq-review-34`: "Fix it when it has one correct resolution consistent with the agreed design, for example an unused parameter, a field named by its type instead of what it holds, or a duplicated error message." (required)

**OS140. recv-review and cq-review: a finding that would change the architecture or an agreed decision goes to the user**

Source: `pairs/recv-review-vs-cq-review-findings.md` row 3. Finding: overlap (partial: a finding that would change the architecture or depart from what the user agreed goes to the user instead of being implemented).
- recv-review: `recv-review-33`: "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" (required); `recv-review-49`: "Push back when: … - Conflicts with your human partner's architectural decisions" (required); `recv-review-53`: "How to push back: … - Involve your human partner if architectural" (required)
- cq-review: `cq-review-35`: "List it for a decision when resolving it means choosing between designs, moving a class or layer boundary, adding or removing an abstraction, changing behavior, or departing from a signed-off spec or plan." (required)

**OS141. recv-review and cq-review: a wrong finding is refused with a technical reason**

Source: `pairs/recv-review-vs-cq-review-findings.md` row 4. Finding: overlap (partial: a wrong finding is refused with a technical reason).
- recv-review: `recv-review-31`: "IF suggestion seems wrong: Push back with technical reasoning" (required); `recv-review-50`: "How to push back: - Use technical reasoning, not defensiveness" (required)
- cq-review: `cq-review-36`: "Decline it only when it is wrong, with a one-line reason." (required); `cq-review-46`: "Declined: the finding and why it is wrong." (required)

**OS142. recv-review and cq-review: tests are run after the review's fixes**

Source: `pairs/recv-review-vs-cq-review-findings.md` row 7. Finding: overlap (partial: tests are run after the review's fixes).
- recv-review: `recv-review-42`: "3. Test each fix individually" (required); `recv-review-43`: "4. Verify no regressions" (required)
- cq-review: `cq-review-38`: "Re-run the builds and tests that cover the fixed code." (required)

**OS143. recv-review and plan-review: a change against a decision the user already made goes to the user**

Source: `pairs/recv-review-vs-plan-review-findings.md` row 1. Finding: overlap (partial: a change that would go against a decision the user already made is taken to the user, not made).
- recv-review: `recv-review-33`: "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" (required)
- plan-review: `plan-review-10`: "Do not resolve issues that need a decision: a choice between behaviors, a scope change, a conflict between two agreed decisions, or a plan that diverges from its signed-off spec." (required); `plan-review-11`: "List them instead." (required)

### debugging

**OS144. debugging and cq-review: a change to the architecture is put to the user**

Source: `pairs/debugging-vs-cq-review-findings.md` row 5. Finding: overlap (partial: a change to the architecture is put to the user rather than made by the agent).
- debugging: `debugging-59`: "**STOP and question fundamentals:** … - Should we refactor architecture vs. continue fixing symptoms?" (required); `debugging-60`: "**Discuss with your human partner before attempting more fixes**" (required)
- cq-review: `cq-review-35`: "List it for a decision when resolving it means choosing between designs, moving a class or layer boundary, adding or removing an abstraction, changing behavior, or departing from a signed-off spec or plan." (required); `cq-review-45`: "Needs your decision: the question, the options, and a recommendation." (required)

**OS145. debugging and using-97: code beside the change that the task did not ask about is left alone**

Source: `pairs/debugging-vs-using-97-findings.md` row 3. Finding: overlap (partial: code beside the change that the task did not ask about is left as it is).
- debugging: `debugging-50`: "No "while I'm here" improvements" (required)
- using-97: `using-97-25`: "If you find one, surface it in your summary to the user; do not silently rewrite outside scope." (required)

**OS146. debugging and using-sp: the process is followed as written**

Source: `pairs/debugging-vs-using-sp-findings.md` row 2. Finding: overlap (partial: debugging's process is followed as written, not reinterpreted).
- debugging: `debugging-02`: "**Violating the letter of this process is violating the spirit of debugging.**" (unclear)
- using-sp: `using-sp-07`: "…and follow the skill exactly." (required)

**OS147. debugging and using-sp: a task that looks simple is no reason to skip the skill**

Source: `pairs/debugging-vs-using-sp-findings.md` row 3. Finding: overlap (partial: a task that looks simple is no reason to skip the skill).
- debugging: `debugging-07`: "**Don't skip when:** - Issue seems simple (simple bugs have root causes too) - You're in a hurry (rushing guarantees rework) - Manager wants it fixed NOW (systematic is faster than thrashing)" (required); `debugging-78`: ""Issue is simple, don't need process" \| Simple issues have root causes too. Process is fast for simple bugs." (unclear)
- using-sp: `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)

### cq-review

**OS148. cq-review and plan-review: the same triage: fix an issue with one correct resolution, list one that needs a decision**

Source: `pairs/cq-review-vs-plan-review-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: the reviewing agent fixes each issue that has one correct resolution consistent with what was already agreed).
  - cq-review: `cq-review-34`: "Fix it when it has one correct resolution consistent with the agreed design, for example an unused parameter, a field named by its type instead of what it holds, or a duplicated error message." (required)
  - plan-review: `plan-review-09`: "Fix each issue that has one correct resolution consistent with the agreed decisions." (required)
- Row 2. Finding: overlap (partial: an issue whose resolution needs a choice, or departs from a signed-off spec, is listed for the user instead of resolved).
  - cq-review: `cq-review-35`: "List it for a decision when resolving it means choosing between designs, moving a class or layer boundary, adding or removing an abstraction, changing behavior, or departing from a signed-off spec or plan." (required)
  - plan-review: `plan-review-10`: "Do not resolve issues that need a decision: a choice between behaviors, a scope change, a conflict between two agreed decisions, or a plan that diverges from its signed-off spec." (required); `plan-review-11`: "List them instead." (required)

**OS149. cq-review and plan-review: the same short report: Fixed, Needs your decision, Clean**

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

**OS150. cq-review and plan-review: the review's report goes into the hand-off to the user**

Source: `pairs/cq-review-vs-plan-review-findings.md` row 7. Finding: overlap (partial: the review's report goes into the message that hands the work to the user).
- cq-review: `cq-review-49`: "Include the report in the completion report." (required)
- plan-review: `plan-review-34`: "When the review runs as part of a sign-off request, include the report in that request." (required)

**OS151. cq-review and plan-review: anything beyond the reviewed object is read only to check one point**

Source: `pairs/cq-review-vs-plan-review-findings.md` row 8. Finding: overlap (partial: anything beyond the object under review is read only to check one specific point).
- cq-review: `cq-review-63`: "Read other files only to check a specific suspicion, for example that an existing class already owns a responsibility the change adds again." (required)
- plan-review: `plan-review-06`: "Read code only to verify a specific claim the document makes." (required)

**OS152. cq-review and plan-review: the review's own fixes are checked before the report**

Source: `pairs/cq-review-vs-plan-review-findings.md` row 9. Finding: overlap (partial: the review's own fixes are checked for new problems before the report).
- cq-review: `cq-review-38`: "Re-run the builds and tests that cover the fixed code." (required); `cq-review-39`: "If a fix itself moved a responsibility, review the fix again." (required)
- plan-review: `plan-review-12`: "Re-read the sections you changed to confirm the fixes did not introduce new contradictions or leftovers." (required)

**OS153. cq-review and using-sp: a Codex subagent is spawned the same way: clean context, explicit model and effort**

Source: `pairs/cq-review-vs-using-sp-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: a Codex subagent is spawned with `fork_turns: "none"` so it starts with a clean context).
  - cq-review: `cq-review-25`: "Codex: `spawn_agent` with `fork_turns` set to `"none"`." (required)
  - using-sp: `using-sp-34`: "**Spawning:** give children a clean context with `spawn_agent {fork_turns: "none"}`; the default `"all"` copies your entire transcript into the child." (required)
- Row 2. Finding: overlap (partial: in Codex the reviewer's spawn sets `model` and `reasoning_effort` explicitly).
  - cq-review: `cq-review-26`: "Give the reviewer the same model and reasoning effort as this session." (required); `cq-review-27`: "In Codex, pass `model` and `reasoning_effort` explicitly, because an isolated spawn otherwise falls back to the configured subagent default." (required)
  - using-sp: `using-sp-47`: "Every `spawn_agent` you issue … sets `model` AND `reasoning_effort` explicitly, per the Model Selection rules of the skill you are executing. Setting `model` alone is a trap" (required)

**OS154. cq-review and using-sp: with no subagent tool, the agent does the delegated work itself**

Source: `pairs/cq-review-vs-using-sp-findings.md` row 5. Finding: overlap (partial: with no subagent tool, the agent does the delegated work in its own session instead of inventing a dispatch).
- cq-review: `cq-review-29`: "If no subagent can be started, follow the brief yourself …" (required); `cq-review-30`: "… and say in the report that the review was not independent." (required)
- using-sp: `using-sp-57`: "If no subagent tool is available, do not fabricate `Task` calls; execute sequentially in the current session or explain that the optional subagent capability is not installed." (required); `using-sp-72`: "If `delegate_task` is unavailable, do the work inline rather than inventing tool calls." (required); `using-sp-82`: "If no subagent tool is available, do the work inline rather than inventing tool calls." (required)

**OS155. cq-review and using-sp: the prompt template is filled in completely before it is passed on**

Source: `pairs/cq-review-vs-using-sp-findings.md` row 7. Finding: overlap (partial: the prompt template is filled in completely before it is passed to the subagent).
- cq-review: `cq-review-52`: "Fill in the bracketed input …" (required); `cq-review-53`: "… and pass everything below the line to the reviewer." (required)
- using-sp: `using-sp-81`: "Fill prompt templates (e.g., `implementer-prompt.md`, `task-reviewer-prompt.md`) before dispatching." (required); `using-sp-90`: "Fill all placeholders before passing the complete prompt to `invoke_agent`." (required)

### plan-review

**OS156. plan-review and using-97: the document is read before it is edited**

Source: `pairs/plan-review-vs-using-97-findings.md` row 4. Finding: overlap (partial: the document is read before plan-review edits it with its fixes).
- plan-review: `plan-review-04`: "Read the whole document." (required)
- using-97: `using-97-23`: "Before editing a file you haven't read this session, read it first" (required)

**OS157. plan-review and using-sp: none of the skill's checks is skipped**

Source: `pairs/plan-review-vs-using-sp-findings.md` row 2. Finding: overlap (partial: none of the skill's checks is skipped).
- plan-review: `plan-review-08` (as row 1)
  - `plan-review-08` as row 1 quotes it: `plan-review-08`: "Run every check below." (required)
- using-sp: `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)

### using-97

**OS158. using-97 and using-sp: the same invoke rule: a 1% match is enough, and the skill comes before any other action**

Source: `pairs/using-97-vs-using-sp-findings.md` rows 3, 5, merged as one overlap.
- Row 3. Finding: overlap (partial: a matching skill is invoked before any other action and before the reply).
  - using-97: `using-97-01`: "When a user message matches a row in the Trigger Map, you MUST invoke the named skill before taking any other tool action and before writing your reply." (required)
  - using-sp: `using-sp-04`: "**Invoke relevant or requested skills BEFORE any response or action** — including clarifying questions, exploring the codebase, or checking files. …" (required)
- Row 5. Finding: overlap (partial: a 1% match is enough to invoke, and the rule is not negotiable).
  - using-97: `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required); `using-sp-03`: "IF A SKILL APPLIES TO YOUR TASK, YOU DO NOT HAVE A CHOICE. YOU MUST USE IT. This is not negotiable. …" (required)

**OS159. using-97 and using-sp: a small or simple change is no reason to skip the skill**

Source: `pairs/using-97-vs-using-sp-findings.md` row 6. Finding: overlap (partial: a small or simple change is no reason to skip the skill).
- using-97: `using-97-04`: "The trigger fires on user words, not on file size or task complexity. …" (required); `using-97-34`: ""This change is small enough that I'll just do it." → "Small changes are exactly where the discipline pays off. Invoke."" (required)
- using-sp: `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)

**OS160. using-97 and using-sp: the urge to act at once is no reason to skip the skill check**

Source: `pairs/using-97-vs-using-sp-findings.md` row 7. Finding: overlap (partial: the urge to act on the request at once is no reason to act before the skill check).
- using-97: `using-97-06`: "Action-target prompts ("refactor file X", "clean up function Y", "write tests for Z") are the most common trigger and MUST NOT be treated as "just do it" requests." (required); `using-97-35`: ""The user gave me a concrete file or function — I should just go edit it." → "… Invoke first, then act."" (required)
- using-sp: `using-sp-22`: ""I'll just do this one thing first" — Check BEFORE doing anything." (required)

**OS161. using-97 and using-sp: the user's instruction files and direct requests rank above the skill's rules**

Source: `pairs/using-97-vs-using-sp-findings.md` row 9. Finding: overlap (partial: the user's instruction files and direct requests take precedence over the skill's rules).
- using-97: `using-97-18`: "Your human partner's instructions (CLAUDE.md, GEMINI.md, AGENTS.md, direct prompts) override everything below." (required)
- using-sp: `using-sp-26`: "User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior." (required)

**OS162. using-97 and using-sp: skills that set the approach run before skills that do the work**

Source: `pairs/using-97-vs-using-sp-findings.md` row 10. Finding: overlap (partial: skills that set the approach run before the skills that carry out the work).
- using-97: `using-97-19`: "**Process and methodology skills run before content skills.** … skills that decide *whether* and *how to approach* — debugging, verification, planning, TDD, brainstorming — run before 97. 97 skills decide *what makes the code good* once you're writing it." (required)
- using-sp: `using-sp-09`: "When multiple skills apply, process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. … the rule holds for any of them." (required)

**OS163. using-97 and using-sp: a bug goes first to systematic-debugging**

Source: `pairs/using-97-vs-using-sp-findings.md` row 12. Finding: overlap (partial: a bug goes first to systematic-debugging).
- using-97: `using-97-26`: "**When debugging, defer to a systematic-debugging skill if one is available.**" (required)
- using-sp: `using-sp-11`: ""Fix this bug" → superpowers:systematic-debugging first, then domain skills." (required)

**OS164. using-97 and using-sp: both Red Flags tables open with the same line: these thoughts mean STOP**

Source: `pairs/using-97-vs-using-sp-findings.md` row 16. Finding: overlap (partial: the listed thoughts mean stop before acting).
- using-97: `using-97-33`: "These thoughts mean STOP — invoke the matching skill instead of acting" (required)
- using-sp: `using-sp-12`: "These thoughts mean STOP—you're rationalizing" (required)

**OS165. using-97 and using-sp: already knowing the skill or its concept is no reason to skip it**

Source: `pairs/using-97-vs-using-sp-findings.md` rows 17, 18, merged as one overlap.
- Row 17. Finding: overlap (whole).
  - using-97: `using-97-36`: ""I don't need the skill — I already know this one." → "Skills evolve and the checklist matters. Invoke and read the current version."" (required)
  - using-sp: `using-sp-19`: ""I remember this skill" — Skills evolve. Read current version." (required)
- Row 18. Finding: overlap (partial: already knowing what the skill covers is no reason to skip invoking it).
  - using-97: `using-97-36` (as row 17)
    - `using-97-36` as row 17 quotes it: `using-97-36`: ""I don't need the skill — I already know this one." → "Skills evolve and the checklist matters. Invoke and read the current version."" (required)
  - using-sp: `using-sp-24`: ""I know what that means" — Knowing the concept ≠ using the skill. Invoke it." (required)

**OS166. using-97 and using-sp: invoke on a doubtful match, and drop the skill if it does not fit**

Source: `pairs/using-97-vs-using-sp-findings.md` row 19. Finding: overlap (partial: on a doubtful match, invoke, and drop the skill once loaded if it does not fit).
- using-97: `using-97-37`: ""The trigger almost matches but not quite." → "Almost-matches are the easiest to rationalize past. Invoke; the skill will tell you if it doesn't apply."" (required)
- using-sp: `using-sp-04`: "… If it turns out wrong for the situation, you don't have to use it." (required)

## Overlap with the instruction documents

In every entry the skill repeats, in whole or in part, what the document already says.

### clean-code

**OD1. clean-code and CLAUDE: clean-code copies the comment rules word for word: rare, simple language, at most two short sentences, no outside references**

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

**OD2. clean-code and CLAUDE: a comment only for what the code cannot convey**

Source: `pairs/clean-code-vs-CLAUDE-findings.md` row 5. Finding: overlap (partial: a comment only for what the code cannot convey).
- clean-code: `clean-code-36`: "**Comment only what the code cannot say.**" (required)
- CLAUDE: `CLAUDE-43`: "Write one only when the reader needs context that cannot be deduced from the code itself, or when the implementation is deliberately hacky or counterintuitive." (required)

**OD3. clean-code and CLAUDE: no comment that says what the code does**

Source: `pairs/clean-code-vs-CLAUDE-findings.md` row 6. Finding: overlap (partial: no comment that says what the code does).
- clean-code: `clean-code-42`: "*Check:* every comment in the hunk explains *why*, not *what*, in simple language, in at most two short sentences with no external references" (required)
- CLAUDE: `CLAUDE-45`: "Do not narrate what the code does, why a change is correct, or where a value came from." (required)

**OD4. clean-code and CLAUDE: the reason for a change stays out of comments**

Source: `pairs/clean-code-vs-CLAUDE-findings.md` row 7. Finding: overlap (partial: the reason for a change stays out of comments).
- clean-code: `clean-code-103`: "Explain a *change* in the version control message, not in the code." (required)
- CLAUDE: `CLAUDE-45`: "Do not narrate what the code does, why a change is correct, or where a value came from." (required)

**OD5. clean-code and CLAUDE: comments that add nothing are deleted**

Source: `pairs/clean-code-vs-CLAUDE-findings.md` row 8. Finding: overlap (partial: comments that add nothing are deleted).
- clean-code: `clean-code-43`: "comments that describe the code itself are deleted, and the underlying name or extraction is improved instead." (required)
- CLAUDE: `CLAUDE-46`: "When touching existing code that carries verbose comments, trimming or deleting them is part of the change." (required)

**OD6. clean-code and coding-quality: one responsibility per class, and no god classes**

Source: `pairs/clean-code-vs-coding-quality-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: one responsibility per class).
  - clean-code: `clean-code-24`: "**One reason to change per unit.** … a function, class, or module should have one reason to change." (unclear)
  - coding-quality: `coding-quality-05`: "A class should represent a single concept or action." (unclear)
- Row 2. Finding: overlap (partial: a class must not gather unrelated responsibilities).
  - clean-code: `clean-code-57`: "Every function on this class belongs together — they all touch `Order`." … "Ask what changes for what reason; if the answers differ, split." (required)
  - coding-quality: `coding-quality-06`: "Do not grow god classes." (required)

**OD7. clean-code and coding-quality: no duplicated logic**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: no duplicated logic).
- clean-code: `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** …" (required)
- coding-quality: `coding-quality-27`: "[No two classes should have …] and no two methods duplicate or overlapping logic." (unclear)

**OD8. clean-code and coding-quality: one source for repeated data, here error messages**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 7. Finding: overlap (partial: one source for repeated data, here error messages).
- clean-code: `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** … DRY applies to data, logic, and process." (required)
- coding-quality: `coding-quality-45`: "Do not duplicate error message strings. If two paths generate the same error message, get the message from a single location in the code." (required)

**OD9. clean-code and coding-quality: no abstraction that is not needed**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 8. Finding: overlap (partial: no abstraction that is not needed).
- clean-code: `clean-code-48`: "Don't invest in speculative parameters, configuration knobs, abstraction layers, or "extension points" for hypothetical future maintainers" (required)
- coding-quality: `coding-quality-13`: "Avoid over-engineering and abstractions that do not earn their cost." (required)

**OD10. clean-code and coding-quality: short parameter lists, with different limits**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 9. Finding: overlap (partial: keep parameter lists short).
- clean-code: `clean-code-83`: "Keep parameter lists short (≤4)." (required)
- coding-quality: `coding-quality-30`: "More than three parameters often signal missing structure, confused ownership, or weak boundaries. Look for the missing concept before adding another parameter." (required)

**OD11. clean-code and coding-quality: behavior sits with the state it governs, at different strengths**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 11. Finding: overlap (partial: behavior sits with the state it governs); strength mismatch (required vs "Prefer").
- clean-code: `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- coding-quality: `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)

**OD12. clean-code and coding-quality: callers cannot break a class's invariants, at different strengths**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 12. Finding: overlap (partial: no way for callers to break a class's invariants); strength mismatch ("Discourage" vs "must not").
- clean-code: `clean-code-86`: "Discourage setters that let callers break invariants." (unclear)
- coding-quality: `coding-quality-23`: "A class must not expose mutable state or mutable object references that let callers bypass its invariants." (required)

**OD13. clean-code and coding-quality: a small interface, at different strengths**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 13. Finding: overlap (partial: a small interface); strength mismatch (recommended vs required).
- clean-code: `clean-code-84`: "Narrow interfaces over wide ones." (recommended)
- coding-quality: `coding-quality-22`: "Keep APIs small, intention-revealing, and hard to call incorrectly." (required)

**OD14. clean-code and coding-quality: comments and doc blocks only for what the code cannot say**

Source: `pairs/clean-code-vs-coding-quality-findings.md` rows 17, 18, merged as one overlap.
- Row 17. Finding: overlap (partial: the same test, applied to doc blocks).
  - clean-code: `clean-code-36`: "**Comment only what the code cannot say.**" (required)
  - coding-quality: `coding-quality-53`: "Keep a doc block only where it records something the signature cannot: a non-obvious reason or constraint." (required)
- Row 18. Finding: overlap (partial: no comment that restates the code, here introductory doc blocks).
  - clean-code: `clean-code-63`: "Every comment in the diff says something the code cannot say (every comment that restates the code has been removed and the code improved instead)." (required)
  - coding-quality: `coding-quality-50`: "Do not emit introductory doc blocks on methods, classes, properties or enums — … This is a rule, not a preference." (required)

**OD15. clean-code and coding-quality: comments give the reason**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 19. Finding: overlap (partial: comments give the reason).
- clean-code: `clean-code-37`: "The legitimate space is *why this approach, not what it does*." (required)
- coding-quality: `coding-quality-54`: "Prefer moving that reason into the code as a why-comment at the place it applies." (recommended)

**OD16. clean-code and coding-quality: no speculative trade for performance**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 21. Finding: overlap (partial: no speculative trade for performance).
- clean-code: `clean-code-44`: "… Occasional duplication for a measured performance reason is fine; speculative duplication is not." (required)
- coding-quality: `coding-quality-48`: "but do not trade clarity for speculative micro-optimizations." (required)

**OD17. clean-code and coding-quality: code is written for the reader**

Source: `pairs/clean-code-vs-coding-quality-findings.md` row 22. Finding: overlap (partial: write for the reader).
- clean-code: `clean-code-01`: "Code is read far more often than it is written, so optimize the artifact for the next reader." (required)
- coding-quality: `coding-quality-38`: "Prefer code that a reader can understand quickly over clever compactness." (recommended)

### api-design

**OD18. api-design and coding-quality: an API is hard to call incorrectly**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 1. Finding: overlap (partial: an API is hard to call incorrectly).
- api-design: `api-design-01`: "The headline rule … governs everything else: **make interfaces easy to use correctly and hard to use incorrectly.**" (required)
- coding-quality: `coding-quality-22`: "Keep APIs small, intention-revealing, and hard to call incorrectly." (required)

**OD19. api-design and coding-quality: a small API surface, at different strengths**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 2. Finding: overlap (partial: a small API surface); strength mismatch ("prefer" vs required).
- api-design: `api-design-93`: "When designing an interface, prefer fewer / more-powerful methods that hide complexity over many / thin methods that expose it." (recommended)
- coding-quality: `coding-quality-22` (as row 1)
  - `coding-quality-22` as row 1 quotes it: `coding-quality-22`: "Keep APIs small, intention-revealing, and hard to call incorrectly." (required)

**OD20. api-design and coding-quality: behavior sits with the state it depends on, at different strengths**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: behavior sits with the state it depends on); strength mismatch (required vs "Prefer").
- api-design: `api-design-27`: "**Encapsulate behavior, not just state.**" (required)
- coding-quality: `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)

**OD21. api-design and coding-quality: no setter or mutable state that lets callers get around the type's rules**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: no setter or mutable state that lets callers bypass the type's rules).
- api-design: `api-design-49`: "I'll expose the field with a getter and setter — callers know what to do." → "You've pushed the business rule into every caller. Encapsulate the behavior on the type that owns the state." (required)
- coding-quality: `coding-quality-23`: "A class must not expose mutable state or mutable object references that let callers bypass its invariants." (required)

**OD22. api-design and coding-quality: polymorphism instead of branching on type, at different strengths**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 5. Finding: overlap (partial: polymorphism instead of branching on type); strength mismatch (required, with a named reason for any conditional, vs "Prefer").
- api-design: `api-design-43`: "**Reach for polymorphism before chains of `if`/`switch` on type tags.**" (required); `api-design-45`: "… default to polymorphism and justify the conditional." (required)
- coding-quality: `coding-quality-09`: "Prefer interfaces and capability-based polymorphism over logic that branches on type or kind - the behavior should live on the owning abstraction instead." (recommended)

**OD23. api-design and coding-quality: duplication stays until a shared abstraction is shown to fit, at different strengths**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: duplication stays until a shared abstraction is shown to fit); strength mismatch (required vs "Prefer" and "often better").
- api-design: `api-design-33`: "Localize first; extract only when a real shared concept emerges and you can name it in the domain." (required)
- coding-quality: `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended); `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)

**OD24. api-design and coding-quality: no shallow wrapper that only forwards**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 9. Finding: overlap (partial: no shallow wrapper that only forwards).
- api-design: `api-design-58`: "I'll add another thin method that just forwards to an internal." → "Shallow modules pay no abstraction tax. Make the module deep …" (required)
- coding-quality: `coding-quality-46`: "Avoid shallow constructor wrapper functions - initialize directly instead." (required)

**OD25. api-design and coding-quality: one concept per class or exported surface**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 10. Finding: overlap (partial: one concept per class or exported surface).
- api-design: `api-design-31`: "The exported surface should have one reason for callers to depend on it." (unclear)
- coding-quality: `coding-quality-05`: "A class should represent a single concept or action." (unclear); `coding-quality-06`: "Do not grow god classes." (required)

**OD26. api-design and coding-quality: no second concern is added to a class because it is convenient**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 11. Finding: overlap (partial: no second concern is added to an existing class because it is convenient).
- api-design: `api-design-57`: "This class is the right home for it — it's already imported here." → "Wedging a second concern onto a class … split it." (required)
- coding-quality: `coding-quality-17`: "Extend an existing layer, class, or method only when the new behavior fits its current responsibility or is a natural extension of it." (required); `coding-quality-25`: "Before adding behavior to an existing class or module, ask whether this behavior naturally extends the existing code's responsibilities." (required)

**OD27. api-design and coding-quality: types are designed so their users' tests can substitute them**

Source: `pairs/api-design-vs-coding-quality-findings.md` row 12. Finding: overlap (partial: types are designed so that their users' tests can substitute them).
- api-design: `api-design-42`: "Treat testability as a design constraint." (required); `api-design-53`: "… Locked-down APIs are untestable for the code that uses them. …" (required)
- coding-quality: `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required)

### error-traps

**OD28. error-traps and CLAUDE: a performance result is checked by running the real thing**

Source: `pairs/error-traps-vs-CLAUDE-findings.md` row 3. Finding: overlap (partial: a performance result is checked by running the real thing, not by reasoning from the code).
- error-traps: `error-traps-94`: "**Limits & Performance:** … perf claims are measured, not reasoned." (required)
- CLAUDE: `CLAUDE-61`: "If the goal involves perceived UX, real app behavior, performance, media playback, layout, or other behavior not fully covered by tests, perform targeted manual QA in the actual app…" (required)

**OD29. error-traps and coding-quality: no error is silently ignored**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 1. Finding: overlap (partial: no error is silently ignored).
- error-traps: `error-traps-25`: "**Never write the empty `catch`.** …" (required); `error-traps-26`: "Same for ignoring return codes (`printf`'s return value, `write()`'s short-write count) and pretending `errno` doesn't exist." (required)
- coding-quality: `coding-quality-40`: "Handle errors explicitly" (required)

**OD30. error-traps and coding-quality: failure modes are visible**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 2. Finding: overlap (partial: failure modes are visible to the caller or reader).
- error-traps: `error-traps-28`: "Expose erroneous conditions in your interfaces" (required)
- coding-quality: `coding-quality-41`: "[Handle errors explicitly] and make failure modes clear." (required)

**OD31. error-traps and coding-quality: a dependency is passed in, typed by an interface, at different strengths**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: a dependency is passed in, typed by an interface); strength mismatch (required for code that uses a singleton vs "Prefer" for all dependencies).
- error-traps: `error-traps-51`: "… everywhere else, accept the dependency through a parameter typed by interface." (required)
- coding-quality: `coding-quality-11`: "Prefer expressing dependencies as injection of interfaces." (recommended)

**OD32. error-traps and coding-quality: a dependency can be replaced in tests through an interface**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: a dependency can be replaced in tests through an interface).
- error-traps: `error-traps-95`: "… accessed through an interface that can be substituted in tests." (required)
- coding-quality: `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required)

**OD33. error-traps and coding-quality: obvious inefficiencies are avoided**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: avoid obvious inefficiencies).
- error-traps: `error-traps-46`: "**Don't recompute invariants inside loops.** … The same shape applies to repeated DB lookups, repeated config parses, and repeated regex compilations inside hot loops." (required)
- coding-quality: `coding-quality-47`: "Avoid obvious performance or memory inefficiencies" (required)

**OD34. error-traps and coding-quality: no performance change on speculation**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 7. Finding: overlap (partial: no performance change on speculation).
- error-traps: `error-traps-48`: "When perf matters, **measure** rather than reason from complexity alone." (required)
- coding-quality: `coding-quality-48`: "but do not trade clarity for speculative micro-optimizations." (required)

**OD35. error-traps and coding-quality: approximate values are compared with a tolerance**

Source: `pairs/error-traps-vs-coding-quality-findings.md` row 9. Finding: overlap (partial: approximate values are compared with a tolerance).
- error-traps: `error-traps-33`: "Compare with a tolerance appropriate to the magnitude of the values involved …" (required)
- coding-quality: `coding-quality-84`: "use a justified tolerance for approximate values." (required)

### testing

**OD36. testing and CLAUDE: coding-quality.md is read before tests are written**

Source: `pairs/testing-vs-CLAUDE-findings.md` row 1. Finding: overlap (partial: `coding-quality.md` is read before tests are written).
- testing: `testing-31`: "The rules are in `coding-quality.md` § Test reliability; read it before writing or repairing a test." (required)
- CLAUDE: `CLAUDE-25`: "When writing or modifying code — implementation, design, refactoring, architecture, or review — first read the repository's design-guidance document `coding-quality.md`, if it exists." (required)

**OD37. testing and CLAUDE: a new or changed test is seen failing for the right reason**

Source: `pairs/testing-vs-CLAUDE-findings.md` row 2. Finding: overlap (partial: a new or changed test is seen failing for the right reason).
- testing: `testing-36`: "**Watch it fail for the right reason.**" (required); `testing-67`: done when: "You verified the test fails for the right reason — by introducing a deliberate bug on a private branch and reading the failure message." (required)
- CLAUDE: `CLAUDE-60`: "A new or changed test counts as evidence only after it has been seen failing for the right reason (`coding-quality.md` § Test reliability)." (required)

**OD38. testing and CLAUDE: one sentence states what the user relies on, and the check proves that**

Source: `pairs/testing-vs-CLAUDE-findings.md` row 3. Finding: overlap (partial: one sentence states what the user relies on, and the check proves that rather than how the code works).
- testing: `testing-32`: "**Write the requirement sentence first.** One sentence saying what the user or caller relies on." (required); `testing-33`: "The test name states it; the assertion checks it, not how the code produces it." (required)
- CLAUDE: `CLAUDE-57`: "Before claiming a feature or fix is complete, identify the user-visible goal or acceptance behavior in one sentence." (required); `CLAUDE-58`: "Verification must prove that goal, not just prove that code changed or tests pass." (required)

**OD39. testing and PLANS: the requirement a new test protects and how it was seen failing are written down**

Source: `pairs/testing-vs-PLANS-findings.md` row 2. Finding: overlap (partial: the requirement a new test protects and how it was seen failing are written down).
- testing: `testing-32`: "**Write the requirement sentence first.** One sentence saying what the user or caller relies on." (required); `testing-41`: "When the property is subtle (ordering, caching, concurrency, cleanup), say in the commit message which mutation you tried." (required)
- PLANS: `PLANS-88`: "New or changed tests: <for each, the requirement it protects and how it was seen failing: written first, or the mutation tried>" (unclear)

**OD40. testing and coding-quality: assert the contract, not incidental details such as call counts on mocks**

Source: `pairs/testing-vs-coding-quality-findings.md` rows 2, 3, merged as one overlap.
- Row 2. Finding: overlap (whole).
  - testing: `testing-10`: "**Assert the required behavior, not an incidental of the current implementation.** …" (required); `testing-62`: done when: "The assertion targets the contract, not an incidental of the current implementation." (required)
  - coding-quality: `coding-quality-80`: "Assert only what the requirement guarantees: the outcome a user or caller can observe." (required); `coding-quality-81`: "Do not assert internal or incidental details that can change without breaking the requirement, …" (required)
- Row 3. Finding: overlap (partial: call counts on mocks are not asserted unless the interaction is the contract).
  - testing: `testing-59`: "I'll assert that `repo.save` was called exactly three times." → "Over-specifying mock interactions makes the test red on innocent refactors. Assert on the observable contract, not the call shape." (required)
  - coding-quality: `coding-quality-81`: "… such as private DOM structure, call counts or order, …" (required); `coding-quality-87`: "Assert a mock interaction only when the interaction is the contract, such as "never sends a path to the service"." (required)

**OD41. testing and coding-quality: concrete inputs with exact expected outputs**

Source: `pairs/testing-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: concrete inputs with exact expected outputs, not a loose property that wrong answers also meet).
- testing: `testing-11`: "**Be precise *and* accurate.** … 'Adding to an empty collection' is not 'now non-empty' — it's 'now contains exactly one item, and that item is X.'" (required); `testing-12`: "Use concrete examples." (required); `testing-50`: "Same length, all elements in range — that's enough for a sort test." → "Use a concrete input/output pair so the only correct answer is the one in the assertion." (required)
- coding-quality: `coding-quality-88`: "Use exact expected values for concrete inputs. A range that admits every possible result, a substring match on an argument list, or `toThrow()` without the expected message is not an assertion." (required)

**OD42. testing and coding-quality: each test checks one claim, and a test that would check several is split**

Source: `pairs/testing-vs-coding-quality-findings.md` rows 6, 8, merged as one overlap.
- Row 6. Finding: overlap (partial: each test checks one claim a user or caller relies on).
  - testing: `testing-32`: "**Write the requirement sentence first.** One sentence saying what the user or caller relies on." (required); `testing-33`: "The test name states it; the assertion checks it, not how the code produces it." (required)
  - coding-quality: `coding-quality-75`: "Each test checks a single claim that a user or caller relies on." (required)
- Row 8. Finding: overlap (partial: a test that would check several separate things is split into tests that check one each).
  - testing: `testing-61`: "I'll branch on the return value and assert different things in each branch." → "Split into two tests, or use named parameterized cases." (required); `testing-91`: "No branching that changes *what the test asserts*. …" (required); `testing-87`: "The fix is one of: … split the test into multiple tests, one per behavior; …" (unclear)
  - coding-quality: `coding-quality-75` (as row 6); `coding-quality-79`: "Steps that do not depend on each other belong in separate tests." (required)
    - `coding-quality-75` as row 6 quotes it: `coding-quality-75`: "Each test checks a single claim that a user or caller relies on." (required)

**OD43. testing and coding-quality: the test name states the scenario in domain terms**

Source: `pairs/testing-vs-coding-quality-findings.md` row 7. Finding: overlap (partial: the test name states the scenario in domain terms).
- testing: `testing-17`: "Give the test a name describing the scenario *and* the entry point — `Stack_pop_on_empty_throws` reads better than `test17`." (required); `testing-64`: done when: "The test name describes the scenario and the entry point in domain language." (required)
- coding-quality: `coding-quality-76`: "Its name states the scenario and that claim in domain terms." (required)

**OD44. testing and coding-quality: the behavior a test names is broken to confirm the test fails**

Source: `pairs/testing-vs-coding-quality-findings.md` row 10. Finding: overlap (partial: the behavior a test names is broken to confirm it fails with a readable message; a test that still passes never reaches it).
- testing: `testing-36`: "**Watch it fail for the right reason.**" (required); `testing-38`: "For existing code, break the specific behavior the test names and confirm it fails with a readable message; if it still passes, the test never reaches that behavior." (required); `testing-67`: done when: "You verified the test fails for the right reason — by introducing a deliberate bug on a private branch and reading the failure message." (required)
- coding-quality: `coding-quality-92`: "See every new or changed test fail for the right reason before relying on it: write it first, or break the behavior it names and confirm it fails with a readable message." (required); `coding-quality-94`: "If the test still passes with the behavior broken, it never reaches that behavior: fix the setup, or test it at a level that can reach it." (required)

**OD45. testing and coding-quality: a negative test creates the conditions, then waits**

Source: `pairs/testing-vs-coding-quality-findings.md` row 12. Finding: overlap (partial: a negative test creates the conditions, then waits).
- testing: `testing-39`: "For a negative test, make sure it creates the conditions and waits" (required)
- coding-quality: `coding-quality-96`: "When it can only be negative ("never sends a file path"), the test first creates the conditions in which the forbidden thing would happen, then waits until it would have been observable; checking straight away proves nothing, and so does writing the test first." (required)

**OD46. testing and coding-quality: an ordering test holds the first step open**

Source: `pairs/testing-vs-coding-quality-findings.md` row 13. Finding: overlap (partial: an ordering test holds the first step open).
- testing: `testing-40`: "for an ordering test, hold the first step open." (required)
- coding-quality: `coding-quality-98`: "Hold A open, for example with a deferred promise, and check that B has not started before releasing A." (required)

**OD47. testing and coding-quality: the same repair for a flaky test: check for a product bug, take one of three outcomes, name it in the commit message**

Source: `pairs/testing-vs-coding-quality-findings.md` row 14. Finding: overlap (whole).
- testing: `testing-44`: "**Repairing a flaky test:** find out first whether it shows a product bug." (required); `testing-45`: "Then take one of the three outcomes in `coding-quality.md`" (required); `testing-46`: "and name it in the commit message." (required)
- coding-quality: `coding-quality-135`: "Check whether the failure reveals a product bug" (required); `coding-quality-136`: "then take one of three outcomes …: make it deterministic; move the timing-sensitive part to a level where timing can be controlled; or remove the test and record the coverage gap." (required); `coding-quality-137`: "[take one of three outcomes] and say which in the commit message" (required)

**OD48. testing and coding-quality: a test's name changes when what it checks changes**

Source: `pairs/testing-vs-coding-quality-findings.md` row 15. Finding: overlap (partial: a test's name changes when what it checks changes).
- testing: `testing-47`: "If the scenario changes, change the name." (required)
- coding-quality: `coding-quality-138`: "Never keep a test's name over a body that no longer does what the name says." (required)

**OD49. testing and coding-quality: search for an existing test before adding one**

Source: `pairs/testing-vs-coding-quality-findings.md` row 16. Finding: overlap (whole).
- testing: `testing-34`: "**Find the test's home.** Search the test folders for an existing test of the behavior" (required)
- coding-quality: `coding-quality-131`: "Search for an existing test before adding one." (required)

**OD50. testing and coding-quality: shared test helpers are reused, not copied**

Source: `pairs/testing-vs-coding-quality-findings.md` row 17. Finding: overlap (partial: shared test helpers are reused, not copied).
- testing: `testing-35`: "use the project's shared test helpers instead of copying setup. The project's agent documentation says where they are." (required)
- coding-quality: `coding-quality-132`: "Keep shared test helpers in one support folder rather than copying them between files." (required)

**OD51. testing and coding-quality: each test's inputs are explicit and its own**

Source: `pairs/testing-vs-coding-quality-findings.md` row 18. Finding: overlap (partial: each test's inputs are explicit and its own, not left in shared or external state).
- testing: `testing-60`: "The test reads from `/tmp/fixtures/users.json` set up in `conftest.py`." → "Mystery Guest. … Build the fixture in the test or in a function named for what it returns." (required); `testing-90`: "The fix is in-test fixtures or a named factory function: every input the test depends on is constructed inside the test or returned by a function named for what it returns (`a_user_with_no_orders()`)." (unclear)
- coding-quality: `coding-quality-109`: "Do not let tests depend on execution order, shared user data, random input, live services, or machine-specific state." (required); `coding-quality-110`: "Give each test explicit fixtures and isolated state" (required)

**OD52. testing and coding-quality: testability is fixed in the production design, not worked around in the test**

Source: `pairs/testing-vs-coding-quality-findings.md` row 19. Finding: overlap (partial: testability is fixed in the production design, not worked around in the test).
- testing: `testing-58`: "The test setup is fifty lines, then a one-line assert — but it works." → "Test pain is design pressure. If the setup dwarfs the body, reshape the production code. Do not mock harder." (required); `testing-84`: "when a test is hard to write, the design is wrong; reshape the production code rather than mocking harder." (required)
- coding-quality: `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required)

### domain

**OD53. domain and coding-quality: a type whose fields callers can set freely is rejected**

Source: `pairs/domain-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: a type whose fields callers can set freely is rejected).
- domain: `domain-45`: "It's just a data class — five mutable fields with getters and setters." → "Default to immutable value types; reach for mutability only when the concept inherently has identity over time." (required)
- coding-quality: `coding-quality-23`: "A class must not expose mutable state or mutable object references that let callers bypass its invariants." (required)

**OD54. domain and coding-quality: no two definitions of one concept or responsibility, at different strengths**

Source: `pairs/domain-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: no two definitions of one concept or responsibility); strength mismatch (required vs "should").
- domain: `domain-38`: "**Place the concept in one canonical location.** One file, one module, one table — not three competing definitions." (required); `domain-39`: "… stop and unify before adding a third." (required)
- coding-quality: `coding-quality-26`: "No two classes should have duplicate or overlapping responsibilities" (unclear)

**OD55. domain and coding-quality: a business rule lives on the type whose state it reads, at different strengths**

Source: `pairs/domain-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: a business rule lives as a method on the type whose state it reads); strength mismatch (required once the same rule recurs vs "Prefer").
- domain: `domain-49`: "This rule is just a one-line `if` — no need for a domain method." → "If the same `if` recurs across the codebase representing the same business rule, it's a method on a domain type. Encapsulate it." (required); `domain-27`: "… prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended)
- coding-quality: `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)

**OD56. domain and coding-quality: alternatives are weighed and the choice has a stated reason, at different strengths**

Source: `pairs/domain-vs-coding-quality-findings.md` row 8. Finding: overlap (partial: alternatives are weighed and the choice has a stated reason); strength mismatch (required sketches vs recommended "Consider alternatives").
- domain: `domain-30`: "Sketch two or three alternatives before committing." (required); `domain-56`: "… You sketched at least one alternative shape and rejected it for a stated reason." (required)
- coding-quality: `coding-quality-20`: "Consider alternatives." (recommended); `coding-quality-21`: "Have a convincing rationale for each decision, so you can defend it." (required)

### build-tooling

**OD57. build-tooling and coding-quality: an outside dependency is reached through an interface the project owns, at different strengths**

Source: `pairs/build-tooling-vs-coding-quality-findings.md` row 2. Finding: overlap (partial: an external dependency is reached through an interface the project owns); strength mismatch (required "isolate" vs recommended "Prefer" in `coding-quality-11`).
- build-tooling: `build-tooling-54` (as row 1)
  - `build-tooling-54` as row 1 quotes it: `build-tooling-54`: "isolate each external tool behind an internal interface so it can be swapped later with bounded pain." (required)
- coding-quality: `coding-quality-11`: "Prefer expressing dependencies as injection of interfaces." (recommended); `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required)

**OD58. build-tooling and coding-quality: a linter enforces the mechanical rules and people handle the rest**

Source: `pairs/build-tooling-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: a linter enforces the mechanical rules and people handle the rest).
- build-tooling: `build-tooling-67`: "**Automate the coding standard; do not rely on humans to follow it.**" (required); `build-tooling-70`: "The rules you cannot automate are guidelines, and you should expect them to drift." (unclear)
- coding-quality: `coding-quality-73`: "Where the project lints its tests, the linter enforces the mechanical parts of these rules and review checks the rest." (unclear)

**OD59. build-tooling and coding-quality: the project's checks run automatically in pre-commit or CI**

Source: `pairs/build-tooling-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: the project's checks run automatically in pre-commit or CI, not by hand).
- build-tooling: `build-tooling-68`: "Formatting, import order, banned APIs, complexity thresholds, test-coverage floors — encode them as commit-blocking checks" (required); `build-tooling-105`: "[done when all are true:] The coding standard, the static analysis, and the test-coverage floor are enforced by the build, not by reviewer memory." (required)
- coding-quality: `coding-quality-133`: "Every kind of check a test relies on, such as `tsc`, a native build, or a fixture generator, runs in pre-commit or CI; otherwise the test is not coverage." (required)

### refactor

**OD60. refactor and CLAUDE: the goal is stated in one sentence and the finished work is checked against it**

Source: `pairs/refactor-vs-CLAUDE-findings.md` row 1. Finding: overlap (partial: the change's goal is stated in one sentence and the finished work is checked against it).
- refactor: `refactor-29`: "**State the goal in one sentence.** 'I am restructuring X so that Y.'" (required); `refactor-46`: "… State the actual user-visible benefit or stop." (required); `refactor-59`: "You are done when **all** of the following are true: … The goal sentence from checklist step 3 is satisfied." (required)
- CLAUDE: `CLAUDE-57`: "Before claiming a feature or fix is complete, identify the user-visible goal or acceptance behavior in one sentence." (required); `CLAUDE-58`: "Verification must prove that goal, not just prove that code changed or tests pass." (required)

**OD61. refactor and PLANS: the work is cut into steps that can each be verified and undone**

Source: `pairs/refactor-vs-PLANS-findings.md` row 2. Finding: overlap (partial: the work is cut into steps that can each be verified and undone).
- refactor: `refactor-71`: "Make many small changes rather than one large change so each step is verifiable and revertable" (required); `refactor-82`: "don't refactor anywhere you can't safely revert." (required)
- PLANS: `PLANS-50`: "Milestones must be concrete and independently verifiable." (required); `PLANS-54`: "For each milestone, include: … Rollback/Containment: how to recover if the step fails." (required)

**OD62. refactor and PLANS: the benefit to users is stated before the work starts**

Source: `pairs/refactor-vs-PLANS-findings.md` row 3. Finding: overlap (partial: the benefit to users is stated before the work starts).
- refactor: `refactor-46`: "'The old code is ugly and uses outdated patterns — I should modernize it.' … State the actual user-visible benefit or stop." (required); `refactor-74`: "identify a concrete user- or maintainability-visible benefit before you start." (required)
- PLANS: `PLANS-24`: "Start with a short explanation of why the work matters to users" (required); `PLANS-76`: "Describe the user-visible capability and why it is needed." (required)

**OD63. refactor and coding-quality: a method that does several things is split into named steps**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 1. Finding: overlap (partial: a method that does several things is split so its body reads as named steps at one level).
- refactor: `refactor-54`: "'I'll just rename some variables — the function isn't *that* long.' … Extract helpers whose names explain the *why*; the body shrinks to a sequence of named steps." (required); `refactor-90`: "… The response is **Extract Function** … Use judgement; default to extract." (recommended)
- coding-quality: `coding-quality-15`: "Keep methods and classes at a consistent level of abstraction." (required); `coding-quality-16`: "If a method mixes workflow steps, domain rules, and low-level mechanics, split it." (required)

**OD64. refactor and coding-quality: a unit holds one responsibility, and one that holds more is split**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: a unit holds one responsibility, and one holding more is split).
- refactor: `refactor-55`: "'The function does X *and also* Y, but they're related.' … State the unit's responsibility in one sentence; if you can't without 'and also,' split." (required); `refactor-85`: "a function, class, or module should have no more than one reason to change." (unclear)
- coding-quality: `coding-quality-05`: "A class should represent a single concept or action." (unclear); `coding-quality-06`: "Do not grow god classes." (required)

**OD65. refactor and coding-quality: one concern is kept in one place**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: one concern is kept in one place rather than spread across files).
- refactor: `refactor-57`: "'The same change keeps forcing me to edit the same eight files.' … Move related fields and methods together until the next instance of the change is one file." (required); `refactor-93`: "… When not to: if the distribution is genuinely orthogonal (a cross-cutting logging concern, an event-handler fan-out where each handler is independent), the smell is fake — leave it alone." (required)
- coding-quality: `coding-quality-18`: "Do not spread concerns across boundaries." (required)

**OD66. refactor and coding-quality: behavior sits with the state it uses, at different strengths**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 5. Finding: overlap (partial: behavior sits with the state it uses); strength mismatch (required "Move Method" vs recommended "Prefer").
- refactor: `refactor-92`: "A method on `A` that calls `b.x()`, `b.y()`, `b.z()` and barely touches `A`'s own state is on the wrong type. … The response is **Move Method** …" (required)
- coding-quality: `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)

**OD67. refactor and coding-quality: the missing type is looked for before a long parameter list grows**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: before another parameter joins a long list, the missing type is looked for).
- refactor: `refactor-58`: "'This function already takes seven primitives — I'll just add an eighth.' … Extract a class / dataclass / parameter object before adding the eighth." (required)
- coding-quality: `coding-quality-30`: "More than three parameters often signal missing structure, confused ownership, or weak boundaries. Look for the missing concept before adding another parameter." (required)

**OD68. refactor and coding-quality: a pattern seen twice is not yet made a shared abstraction, at different strengths**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 8. Finding: overlap (partial: a pattern seen only twice is not yet made a shared abstraction); strength mismatch (required "wait for the third occurrence" vs recommended "often better" and "Prefer").
- refactor: `refactor-94` (as row 7)
  - `refactor-94` as row 7 quotes it: `refactor-94`: "The clump is a missing type. … When not to: a clump that appears in exactly two places, with no behavior depending on the combination, is not yet a type — wait for the third occurrence." (required)
- coding-quality: `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended); `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)

**OD69. refactor and coding-quality: a characterization test records current behavior before a restructuring**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 9. Finding: overlap (partial: a characterization test records current behavior before a restructuring).
- refactor: `refactor-28`: "If there are no tests, **stop and add a characterization test that pins down current behavior** before touching the code." (required)
- coding-quality: `coding-quality-89`: "Write expected values from the requirement, never by copying what the code currently outputs … The exception is a characterization test that records current behavior before a restructuring" (required); `coding-quality-90`: "name it as one" (required); `coding-quality-92`: "See every new or changed test fail for the right reason before relying on it: write it first, or break the behavior it names and confirm it fails with a readable message." (required)

**OD70. refactor and coding-quality: existing tests are searched for before a new one is added**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 11. Finding: overlap (partial: existing tests are searched for before a new one is added).
- refactor: `refactor-25`: "**Find the tests that already cover it.** List them." (required)
- coding-quality: `coding-quality-131`: "Search for an existing test before adding one." (required)

**OD71. refactor and coding-quality: the test for new behavior is seen failing before it is relied on**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 12. Finding: overlap (partial: the test for new behavior is seen failing before it is relied on).
- refactor: `refactor-61`: "Any new behavior or new edge case has a new test" (required); `refactor-62`: "(write it under TDD per `superpowers/test-driven-development`)" (required)
- coding-quality: `coding-quality-92` (as row 9); `coding-quality-93`: "Failing only because the code does not exist yet is not enough." (required)
  - `coding-quality-92` as row 9 quotes it: `coding-quality-92`: "See every new or changed test fail for the right reason before relying on it: write it first, or break the behavior it names and confirm it fails with a readable message." (required)

**OD72. refactor and coding-quality: a test failure that looks flaky is investigated, not pushed past**

Source: `pairs/refactor-vs-coding-quality-findings.md` row 13. Finding: overlap (partial: a test failure that looks flaky is investigated, not pushed past).
- refactor: `refactor-51`: "'The tests are failing but it's just flaky — I'll keep going.' … Stop, investigate, fix or revert. Don't push through." (required)
- coding-quality: `coding-quality-134`: "Do not weaken assertions or raise timeouts to make a flaky test pass." (required); `coding-quality-135`: "Check whether the failure reveals a product bug" (required); `coding-quality-136`: "then take one of three outcomes …: make it deterministic; move the timing-sensitive part to a level where timing can be controlled; or remove the test and record the coverage gap." (required)

### self-review

**OD73. self-review and CLAUDE: no comment narrates what the code does, at different strengths**

Source: `pairs/self-review-vs-CLAUDE-findings.md` row 1. Finding: overlap (partial: a comment does not narrate what the code does); strength mismatch (required "Do not" vs "should").
- self-review: `self-review-40`: "Inline comments should explain *why*, not narrate *what*." (unclear)
- CLAUDE: `CLAUDE-45`: "Do not narrate what the code does, why a change is correct, or where a value came from." (required)

**OD74. self-review and CLAUDE: comments stay few and short, at different strengths**

Source: `pairs/self-review-vs-CLAUDE-findings.md` row 4. Finding: overlap (partial: comments stay few and short enough not to bury the code); strength mismatch (required vs "should").
- self-review: `self-review-76`: "Comments can also go too far — they should clarify, not bury the code." (unclear)
- CLAUDE: `CLAUDE-40`: "Comments are rare…" (required); `CLAUDE-42`: "…and at most two short sentences." (required)

**OD75. self-review and PLANS: follow-up work is written down when the work closes**

Source: `pairs/self-review-vs-PLANS-findings.md` row 3. Finding: overlap (partial: follow-up work left by the change is written down when the work closes).
- self-review: `self-review-34`: "File a follow-up note (issue, todo, line in your summary) so the debt is visible." (required); `self-review-62`: "Any shortcut taken is named in a tracked follow-up." (required)
- PLANS: `PLANS-85`: "Summarize shipped behavior, evidence, and follow-up work." (required)

**OD76. self-review and coding-quality: a comment where the reason applies gives the reason**

Source: `pairs/self-review-vs-coding-quality-findings.md` row 2. Finding: overlap (partial: a comment at the place it applies gives the reason).
- self-review: `self-review-40`: "Inline comments should explain *why*, not narrate *what*." (unclear)
- coding-quality: `coding-quality-54`: "Prefer moving that reason into the code as a why-comment at the place it applies." (recommended)

**OD77. self-review and coding-quality: code is shaped so a new reader understands it, at different strengths**

Source: `pairs/self-review-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: code is shaped so a new reader understands it without help); strength mismatch (required "until the diff explains itself" vs recommended "Prefer").
- self-review: `self-review-14`: "… rename, comment, or restructure until the diff explains itself." (required); `self-review-84`: "a hard problem deserves code that makes the solution look easy." (unclear)
- coding-quality: `coding-quality-38`: "Prefer code that a reader can understand quickly over clever compactness." (recommended)

**OD78. self-review and coding-quality: a failure is not silently absorbed**

Source: `pairs/self-review-vs-coding-quality-findings.md` row 4. Finding: overlap (partial: a failure is not silently absorbed).
- self-review: `self-review-19`: "**Swallowed exceptions.** Broad `except:` / `except Exception:` / `catch (Throwable)` blocks with `pass`, an empty body, or a comment-only body — the call site silently absorbs failures the caller cannot see." (required)
- coding-quality: `coding-quality-40`: "Handle errors explicitly" (required); `coding-quality-41`: "[Handle errors explicitly] and make failure modes clear." (required)

**OD79. self-review and coding-quality: a flaky test is first taken as a sign of a product bug**

Source: `pairs/self-review-vs-coding-quality-findings.md` row 6. Finding: overlap (partial: a flaky test is first taken as a sign of a bug in the code).
- self-review: `self-review-27`: "**Suspect your own code first.** Before you blame the framework, the library, or the flaky test, assume the bug is yours." (required)
- coding-quality: `coding-quality-135`: "Check whether the failure reveals a product bug" (required)

**OD80. self-review and coding-quality: a gap the change leaves on purpose is written down**

Source: `pairs/self-review-vs-coding-quality-findings.md` row 8. Finding: overlap (partial: a gap deliberately left by the change is written down).
- self-review: `self-review-34`: "File a follow-up note (issue, todo, line in your summary) so the debt is visible." (required)
- coding-quality: `coding-quality-136`: "then take one of three outcomes …: make it deterministic; move the timing-sensitive part to a level where timing can be controlled; or remove the test and record the coverage gap." (required); `coding-quality-137`: "[take one of three outcomes] and say which in the commit message" (required)

### recv-review

**OD81. recv-review and CLAUDE: a review report from a subagent is checked against the code before acting on it**

Source: `pairs/recv-review-vs-CLAUDE-findings.md` row 1. Finding: overlap (partial: a review report from a subagent is checked against the code before the agent acts on it).
- recv-review: `recv-review-02`: "Verify before implementing." (required); `recv-review-07`: "VERIFY: Check against codebase reality" (required)
- CLAUDE: `CLAUDE-78`: "Before relaying a subagent's report or building on it, independently verify its load-bearing claims through the cheapest direct channel (re-run tests, count rows, check git state, probe "identical" claims, byte-check encodings of deliverables)." (required)

**OD82. recv-review and CLAUDE: no departure from the user's architecture decisions without the user**

Source: `pairs/recv-review-vs-CLAUDE-findings.md` row 2. Finding: overlap (partial: a departure from the architecture the user decided is not made without the user).
- recv-review: `recv-review-33`: "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" (required); `recv-review-49`: "Push back when: … - Conflicts with your human partner's architectural decisions" (required)
- CLAUDE: `CLAUDE-19`: "treat its architecture and code-design axioms as normative unless the user approves a challenge." (required)

**OD83. recv-review and coding-quality: nothing is built that the code does not need**

Source: `pairs/recv-review-vs-coding-quality-findings.md` row 1. Finding: overlap (partial: nothing is built that the code does not need).
- recv-review: `recv-review-39`: "If we don't need this feature, don't add it." (required); `recv-review-46`: "Push back when: … - Violates YAGNI (unused feature)" (required)
- coding-quality: `coding-quality-13`: "Avoid over-engineering and abstractions that do not earn their cost." (required)

### debugging

**OD84. debugging and CLAUDE: a fix is done when the reported problem is shown gone, beyond the tests passing**

Source: `pairs/debugging-vs-CLAUDE-findings.md` row 1. Finding: overlap (partial: a fix is not done until the reported problem is shown to be gone, beyond the tests passing).
- debugging: `debugging-52`: "**Verify Fix** - Test passes now? - No other tests broken? - Issue actually resolved?" (required)
- CLAUDE: `CLAUDE-57`: "Before claiming a feature or fix is complete, identify the user-visible goal or acceptance behavior in one sentence." (required); `CLAUDE-58`: "Verification must prove that goal, not just prove that code changed or tests pass." (required)

**OD85. debugging and CLAUDE: the test that proves a fix is seen failing before the fix**

Source: `pairs/debugging-vs-CLAUDE-findings.md` row 2. Finding: overlap (partial: the test that proves a fix is seen failing before the fix).
- debugging: `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required); `debugging-46`: "MUST have before fixing" (required); `debugging-81`: ""I'll write test after confirming fix works" \| Untested fixes don't stick. Test first proves it." (unclear)
- CLAUDE: `CLAUDE-60`: "A new or changed test counts as evidence only after it has been seen failing for the right reason (`coding-quality.md` § Test reliability)." (required)

**OD86. debugging and CLAUDE: an automated test where one can prove the fix, at different strengths**

Source: `pairs/debugging-vs-CLAUDE-findings.md` row 4. Finding: overlap (partial: an automated test is used where one can prove the fix); strength mismatch (required vs recommended "if possible").
- debugging: `debugging-45`: "Automated test if possible - One-off test script if no framework" (recommended)
- CLAUDE: `CLAUDE-59`: "Use automated verification when unit, integration, or e2e tests can directly prove the goal." (required)

**OD87. debugging and CLAUDE: a challenge to the architecture goes to the user first**

Source: `pairs/debugging-vs-CLAUDE-findings.md` row 9. Finding: overlap (partial: a challenge to the architecture is taken to the user before any change follows from it).
- debugging: `debugging-59`: "**STOP and question fundamentals:** … - Should we refactor architecture vs. continue fixing symptoms?" (required); `debugging-60`: "**Discuss with your human partner before attempting more fixes**" (required)
- CLAUDE: `CLAUDE-19`: "treat its architecture and code-design axioms as normative unless the user approves a challenge." (required)

**OD88. debugging and coding-quality: a test waits for an observable condition with a bounded timeout, not a fixed delay**

Source: `pairs/debugging-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: a test waits for an observable condition, with a bounded timeout, instead of a fixed delay).
- debugging: `debugging-130`: "**Core principle:** Wait for the actual condition you care about, not a guess about how long it takes." (required); `debugging-135`: "// ❌ BEFORE: Guessing at timing `await new Promise(r => setTimeout(r, 50));` … // ✅ AFTER: Waiting for condition `await waitFor(() => getResult() !== undefined);`" (required); `debugging-140`: "**❌ No timeout:** Loop forever if condition never met **✅ Fix:** Always include timeout with clear error" (required)
- coding-quality: `coding-quality-100`: "Do not use fixed sleeps" (required); `coding-quality-103`: "Wait for an observable completion condition with a bounded timeout" (required)

**OD89. debugging and coding-quality: the cause of a flaky test is found before the test is changed**

Source: `pairs/debugging-vs-coding-quality-findings.md` row 7. Finding: overlap (partial: the cause of a flaky test is found before the test is changed).
- debugging: `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required); `debugging-05`: "Use for ANY technical issue: - Test failures …" (required)
- coding-quality: `coding-quality-135`: "Check whether the failure reveals a product bug" (required)

**OD90. debugging and coding-quality: the new test is seen failing before it is relied on, by writing it before the fix**

Source: `pairs/debugging-vs-coding-quality-findings.md` row 10. Finding: overlap (partial: the new test is seen failing before it is relied on, by writing it before the fix).
- debugging: `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required); `debugging-46`: "MUST have before fixing" (required); `debugging-81`: ""I'll write test after confirming fix works" \| Untested fixes don't stick. Test first proves it." (unclear)
- coding-quality: `coding-quality-92`: "See every new or changed test fail for the right reason before relying on it: write it first, or break the behavior it names and confirm it fails with a readable message." (required); `coding-quality-93`: "Failing only because the code does not exist yet is not enough." (required)

### cq-review

**OD91. cq-review and CLAUDE: CLAUDE.md restates the trigger: when the review runs and which changes count as non-trivial**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: the review runs after a non-trivial code change, before the change is reported done or committed).
  - cq-review: `cq-review-T`: "… Use after every non-trivial code change, before reporting it done or committing it, …" (trigger); `cq-review-04`: "Run once per logical change …" (required); `cq-review-05`: "… after it builds and its tests pass, and before reporting it done or committing it." (required)
  - CLAUDE: `CLAUDE-32`: "After each non-trivial code change, run the project-local `code-quality-review` skill before reporting the change done or committing it…" (required)
- Row 2. Finding: overlap (partial: the same list of changes that count as non-trivial).
  - cq-review: `cq-review-07` to `cq-review-13`: "A change is non-trivial when it creates, splits, merges, moves, or redefines a responsibility." … "adds a class, module, or production source file"; "changes a signature or public interface that has callers"; "moves code between classes, files, or layers"; "replaces an algorithm or rewrites a function's control flow"; "adds a feature"; "adds or rewrites tests, including test-only changes" (required)
  - CLAUDE: `CLAUDE-32` (as row 1), with its definition: "A change is non-trivial when it adds a class, module, or production file, changes a public interface, moves code between classes or layers, replaces an algorithm, adds a feature, or adds or rewrites tests; the skill defines the full trigger."
    - `CLAUDE-32` as row 1 quotes it: `CLAUDE-32`: "After each non-trivial code change, run the project-local `code-quality-review` skill before reporting the change done or committing it…" (required)

**OD92. cq-review and CLAUDE: the review runs at the end of each milestone, before its validation gate**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 5. Finding: overlap (whole).
- cq-review: `cq-review-06`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate, so the gate also covers the review's fixes." (required)
- CLAUDE: `CLAUDE-34`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate." (required)

**OD93. cq-review and CLAUDE: the review's report goes in the completion report**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 7. Finding: overlap (whole).
- cq-review: `cq-review-49`: "Include the report in the completion report." (required)
- CLAUDE: `CLAUDE-33`: "…and include its report." (required)

**OD94. cq-review and CLAUDE: when the reviewer cannot run, the agent reviews the change itself and says so**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 8. Finding: overlap (partial: the agent reviews the change against the design guidance itself and says so in the report).
- cq-review: `cq-review-29`: "If no subagent can be started, follow the brief yourself …" (required); `cq-review-30`: "… and say in the report that the review was not independent." (required)
- CLAUDE: `CLAUDE-35`: "If `code-quality-review` is unavailable, review the change against the design-guidance document yourself…" (required); `CLAUDE-36`: "…and say so in the report." (required)

**OD95. cq-review and CLAUDE: coding-quality.md is the standard the code is judged by**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 9. Finding: overlap (partial: `coding-quality.md` is the standard the code is judged by).
- cq-review: `cq-review-01`: "The review standard is the repository's design-guidance document, `coding-quality.md`, together with any guidance document it delegates a kind of code to, such as UI guidelines." (required); `cq-review-56`: "Their rules are the review standard: check the change against each one." (required)
- CLAUDE: `CLAUDE-26`: "Treat that document as the repository's source of truth for local design preferences." (required); `CLAUDE-27`: "The repository design-guidance document takes precedence over conflicting skill guidance on matters of code structure, layering, naming, responsibility boundaries, and review standards." (required)

**OD96. cq-review and CLAUDE: orientation comes from the architecture map, and only the code that matters is read**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 12. Finding: overlap (partial: orientation comes from the architecture map, and only the code that matters is read).
- cq-review: `cq-review-59`: "If an architecture map is given, read it for the layers and their responsibilities." (required); `cq-review-60`: "Do not map the whole application yourself." (required); `cq-review-63`: "Read other files only to check a specific suspicion, …" (required)
- CLAUDE: `CLAUDE-17`: "Before planning substantial work, changing architecture, or working in an unfamiliar area: 1. read `docs/agent-docs/agent-architecture-map.md` first," (required); `CLAUDE-18`: "follow its cross-references to only the relevant code and deeper docs," (required)

**OD97. cq-review and CLAUDE: review is not handed to a weak model**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 14. Finding: overlap (partial: review, whose output is checked by judgment, is not handed to a weak model).
- cq-review: `cq-review-28`: "Review is a judgment task; do not downgrade it." (required)
- CLAUDE: `CLAUDE-69`: "Err stronger in doubt — and always when the output is expensive to verify…" (required); `CLAUDE-71`: "…judgment-checked results stay up or go to a strong model." (required)

**OD98. cq-review and CLAUDE: a delegated agent reports disagreement instead of silently adapting**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 19. Finding: overlap (partial: the delegated agent reports disagreement with its standard instead of silently adapting).
- cq-review: `cq-review-70` (as row 10); `cq-review-74`: "… ## Other - [noticed bugs, disagreements with a rule, missing context; or "none"]" (required)
  - `cq-review-70` as row 10 quotes it: `cq-review-70`: "If a rule seems wrong for this code, say so under "Other" instead of silently skipping it." (required)
- CLAUDE: `CLAUDE-76`: "…and instructs it to report disagreements with the brief rather than adapt silently." (required); `CLAUDE-80`: "Delegation briefs must instruct agents to report spec/oracle disagreements rather than tune to match them." (required)

**OD99. cq-review and CLAUDE: impeccable reviews a UX change, and its review goes in the completion report**

Source: `pairs/cq-review-vs-CLAUDE-findings.md` rows 23, 24, merged as one overlap.
- Row 23. Finding: overlap (partial: in a project with impeccable, a UX change gets impeccable's review before it is reported done).
  - cq-review: `cq-review-40`: "If the project has impeccable installed and the change is a UX change, also have impeccable review it …" (required)
  - CLAUDE: `CLAUDE-38`: "…and again to review it before reporting it done or committing it." (required)
- Row 24. Finding: overlap (partial: impeccable's review goes into the completion report).
  - cq-review: `cq-review-41`: "… and include both reports." (required)
  - CLAUDE: `CLAUDE-39`: "Include its review in the completion report." (required)

**OD100. cq-review and PLANS: the review runs at the end of each milestone, before its validation gate**

Source: `pairs/cq-review-vs-PLANS-findings.md` row 1. Finding: overlap (whole).
- cq-review: `cq-review-06`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate, so the gate also covers the review's fixes." (required)
- PLANS: `PLANS-63`: "Execution gates: `code-quality-review` at the end of each milestone that changes production code or adds or rewrites tests, before its validation gate" (required)

**OD101. cq-review and PLANS: the review's outcome goes into Progress and its decisions into the Decision Log**

Source: `pairs/cq-review-vs-PLANS-findings.md` row 2. Finding: overlap (partial: the review's outcome goes into `Progress` and the decisions it raises into the `Decision Log` while the plan is executed).
- cq-review: `cq-review-50`: "In an execution plan, record it in the milestone's `Progress` entry …" (required); `cq-review-51`: "… and put open decisions in the `Decision Log` once they are made." (required)
- PLANS: `PLANS-15`: "Keep the `Skill Gates`, `Progress`, and `Decision Log` sections current as skills are used and decisions change." (required); `PLANS-58`: "Update these sections during execution, not after." (required)

**OD102. cq-review and PLANS: each new test is named with the requirement it protects and a way it fails**

Source: `pairs/cq-review-vs-PLANS-findings.md` row 4. Finding: overlap (partial: each new test is named with the requirement it protects and a way it fails).
- cq-review: `cq-review-64`: "For each added or rewritten test, name the requirement it protects and a one-line bug in the code under test that would make it fail." (required)
- PLANS: `PLANS-88`: "New or changed tests: <for each, the requirement it protects and how it was seen failing: written first, or the mutation tried>" (unclear)

**OD103. cq-review and coding-quality: review checks tests against the Test reliability rules**

Source: `pairs/cq-review-vs-coding-quality-findings.md` row 1. Finding: overlap (partial: review checks tests against the Test reliability rules).
- cq-review: `cq-review-14`: "The reviewer checks them against `coding-quality.md` § Test reliability." (required)
- coding-quality: `coding-quality-73`: "Where the project lints its tests, the linter enforces the mechanical parts of these rules and review checks the rest." (unclear)

**OD104. cq-review and coding-quality: each test is tied to one requirement and must fail when that behavior breaks**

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

**OD105. plan-review and CLAUDE: CLAUDE.md restates when plan-review runs: before sign-off and after a substantial revision**

Source: `pairs/plan-review-vs-CLAUDE-findings.md` rows 1, 2, merged as one overlap.
- Row 1. Finding: overlap (partial: plan-review runs on a spec or plan before the user is asked to sign it off).
  - plan-review: `plan-review-T`: "… Use before asking the user to sign off a spec or plan …" (trigger)
  - CLAUDE: `CLAUDE-06`: "…run the project-local `plan-review` skill on it…" (required); `CLAUDE-07`: "…and ask the user to sign it off." (required); `CLAUDE-09`: "…run `plan-review` on it…" (required); `CLAUDE-10`: "…then ask the user to sign it off." (required)
- Row 2. Finding: overlap (whole).
  - plan-review: `plan-review-T`: "… Use … after any substantial revision of one …" (trigger)
  - CLAUDE: `CLAUDE-13`: "Run `plan-review` again after any substantial revision of a spec or plan…" (required)

**OD106. plan-review and CLAUDE: the review's report goes in the sign-off request**

Source: `pairs/plan-review-vs-CLAUDE-findings.md` row 3. Finding: overlap (partial: the review's report goes in the sign-off request).
- plan-review: `plan-review-34`: "When the review runs as part of a sign-off request, include the report in that request." (required)
- CLAUDE: `CLAUDE-14`: "…and include its report in the sign-off request." (required)

**OD107. plan-review and CLAUDE: specs are held to the "Writing for the reader" rules of PLANS.md**

Source: `pairs/plan-review-vs-CLAUDE-findings.md` row 4. Finding: overlap (partial: specs are held to the "Writing for the reader" rules of `PLANS.md`).
- plan-review: `plan-review-03`: "The document rules being checked are defined in `PLANS.md` ("Writing for the reader" and "Milestones"). They apply to specs as well as plans, except gate ordering, which applies only where there are milestones." (unclear)
- CLAUDE: `CLAUDE-12`: "Specs follow the "Writing for the reader" rules in `PLANS.md`." (required)

**OD108. plan-review and PLANS: plan-review runs before each sign-off request and after substantial revisions**

Source: `pairs/plan-review-vs-PLANS-findings.md` row 1. Finding: overlap (partial: plan-review runs on a plan before each sign-off request and after substantial revisions).
- plan-review: `plan-review-T`: "… Use before asking the user to sign off a spec or plan, after any substantial revision of one …" (trigger)
- PLANS: `PLANS-61`: "Planning gates: `plan-review` before each sign-off request" (required); `PLANS-80`: "plan-review: before each sign-off request and after substantial revisions" (unclear)

**OD109. plan-review and PLANS: the writing rules apply to specs as well as plans**

Source: `pairs/plan-review-vs-PLANS-findings.md` row 2. Finding: overlap (partial: the "Writing for the reader" rules apply to specs as well as plans).
- plan-review: `plan-review-03`: "… They apply to specs as well as plans, except gate ordering, which applies only where there are milestones." (unclear)
- PLANS: `PLANS-34`: "These rules also apply to feature specs." (unclear)

**OD110. plan-review and PLANS: rejected designs get one line each in Rejected alternatives and stay out of the active body**

Source: `pairs/plan-review-vs-PLANS-findings.md` row 5. Finding: overlap (partial: rejected designs get one line each in `## Rejected alternatives` and are not mentioned in the active body).
- plan-review: `plan-review-17`: "Leftovers from previous design decisions or document versions: references to rejected designs, removed milestones, renamed concepts, or stale IDs." (required); `plan-review-18`: "Rejected designs appear only in `## Rejected alternatives`, one line each." (required)
- PLANS: `PLANS-40`: "Rejected designs get one line each in `## Rejected alternatives` at the bottom, with the reason and the superseding decision ID." (unclear); `PLANS-41`: "Never mention them in the active body." (required)

**OD111. plan-review and PLANS: a superseded decision leaves the decisions table, at different strengths**

Source: `pairs/plan-review-vs-PLANS-findings.md` row 6. Finding: overlap (partial: a superseded decision leaves the decisions table); strength mismatch (required "must not remain" vs unclear "leaves").
- plan-review: `plan-review-19`: "A superseded decision must not remain in the decisions table." (required)
- PLANS: `PLANS-12`: "A superseded decision leaves the `Decision Log` and becomes a line in `Rejected alternatives`." (unclear)

**OD112. plan-review and PLANS: the same gate-ordering rule in the same words**

Source: `pairs/plan-review-vs-PLANS-findings.md` row 7. Finding: overlap (partial: every gate uses only capabilities delivered by its own milestone or an earlier one).
- plan-review: `plan-review-20`: "Gate ordering (plans only): every milestone validation gate uses only capabilities delivered by its own milestone or an earlier one." (required)
- PLANS: `PLANS-55`: "Every gate uses only capabilities delivered by its own milestone or an earlier one." (unclear); `PLANS-56`: "The table's `Needs milestones` column makes this checkable: each value must be at most the gate's own milestone number." (required)

**OD113. plan-review and PLANS: the readability check restates the "Writing for the reader" rules: plain language, no shorthand, identifiers beside a plain description, terms defined**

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

**OD114. using-97 and CLAUDE: the user's explicit instructions rank above written guidance**

Source: `pairs/using-97-vs-CLAUDE-findings.md` row 10. Finding: overlap (partial: the user's explicit instructions win over written guidance).
- using-97: `using-97-18` (as row 9)
  - `using-97-18` as row 9 quotes it: `using-97-18`: "Your human partner's instructions (CLAUDE.md, GEMINI.md, AGENTS.md, direct prompts) override everything below." (required)
- CLAUDE: `CLAUDE-29`: "If the repository guidance conflicts with framework conventions, correctness, security, explicit user instructions, or hard technical constraints, follow the constraint…" (required)

**OD115. using-97 and PLANS: a triggered skill is applied before the work it covers**

Source: `pairs/using-97-vs-PLANS-findings.md` row 1. Finding: overlap (partial: a triggered skill is applied before the work it covers).
- using-97: `using-97-01`: "When a user message matches a row in the Trigger Map, you MUST invoke the named skill before taking any other tool action and before writing your reply." (required)
- PLANS: `PLANS-14`: "apply them before the work is performed." (required)

**OD116. using-97 and PLANS: PLANS.md's lists of work and decisions that need a skill follow the Trigger Map row for row, without naming the skills**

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

**OD117. using-97 and coding-quality: a failing test is first checked for a bug in the product code**

Source: `pairs/using-97-vs-coding-quality-findings.md` row 2. Finding: overlap (partial: a failing test is first checked for a bug in the product code before the test is blamed).
- using-97: `using-97-28`: "Otherwise fall back to … `pre-commit-self-review` step 2 (suspect your own code first) for general debugging." (required)
- coding-quality: `coding-quality-135`: "Check whether the failure reveals a product bug" (required)

**OD118. using-97 and coding-quality: the rules apply more lightly to scripts**

Source: `pairs/using-97-vs-coding-quality-findings.md` row 3. Finding: overlap (partial: the rules are applied more lightly to scripts).
- using-97: `using-97-30`: "**Match principle weight to stage and stakes.**" (required); `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)
- coding-quality: `coding-quality-01`: "When coding other types of applications, such as scripts, data pipelines, framework glue, or codebases built around functional or data-oriented patterns, adjust them." (required)

### using-sp

**OD119. using-sp and CLAUDE: work is not exempt from its skills because it seems minor or was not named**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 8. Finding: overlap (partial: work is not exempt from the skills it triggers because it seems minor or because the request did not name that kind of work).
- using-sp: `using-sp-18`: ""This doesn't need a formal skill" — If a skill exists, use it." (required); `using-sp-20`: ""This doesn't count as a task" — Action = task. Check for skills." (required); `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)
- CLAUDE: `CLAUDE-47` (as row 2); `CLAUDE-48`: "Do not treat an execution plan as an exemption from skill use because the user asked to "execute the plan" rather than explicitly asking to write code." (required); `CLAUDE-49`: "Similarly, do not treat writing a spec as an exemption because the user did not explicitly ask to design or refactor." (required)
  - `CLAUDE-47` as row 2 quotes it: `CLAUDE-47`: "Scripts, guards, CI configuration, test tooling, diagnostic verbs and one-off measurement code are code: each skill's own trigger and non-trigger lists apply to them as written, and nothing is exempt for being "just tooling"." (required)

**OD120. using-sp and CLAUDE: the repository's own instructions win over conflicting skill guidance**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 9. Finding: overlap (partial: the repository's own instructions win over conflicting skill guidance).
- using-sp: `using-sp-26`: "User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior." (required); `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)
- CLAUDE: `CLAUDE-27`: "The repository design-guidance document takes precedence over conflicting skill guidance on matters of code structure, layering, naming, responsibility boundaries, and review standards." (required); `CLAUDE-28`: "Prefer the repository guidance over general design instincts or conflicting skill preferences." (unclear)

**OD121. using-sp and CLAUDE: only the user's explicit word lets a step of a required workflow be skipped**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 11. Finding: overlap (partial: the user's explicit word is what lets a step of a required workflow be skipped).
- using-sp: `using-sp-27` (as row 9)
  - `using-sp-27` as row 9 quotes it: `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)
- CLAUDE: `CLAUDE-16`: "If the user explicitly waives part of this flow for the current task, follow the user's instruction." (required)

**OD122. using-sp and CLAUDE: a subagent that finished without its report is not taken as having reported**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 16. Finding: overlap (partial: a subagent that finished without delivering its report is not taken as having reported).
- using-sp: `using-sp-44`: "…and chase any child that finished without reporting." (required)
- CLAUDE: `CLAUDE-79`: "A completion notification without the brief's deliverable is a stalled agent, not a report." (unclear)

**OD123. using-sp and CLAUDE: without a subagent tool, the agent does the work itself and does not improvise delegation**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 18. Finding: overlap (partial: without a subagent tool, the agent does not improvise delegation and does the work itself).
- using-sp: `using-sp-57`: "If no subagent tool is available, do not fabricate `Task` calls; execute sequentially in the current session or explain that the optional subagent capability is not installed." (required); `using-sp-72`: "If `delegate_task` is unavailable, do the work inline rather than inventing tool calls." (required); `using-sp-82`: "If no subagent tool is available, do the work inline rather than inventing tool calls." (required)
- CLAUDE: `CLAUDE-64` (as row 14); `CLAUDE-65`: "…do not emulate delegation by spawning nested CLI processes." (required)
  - `CLAUDE-64` as row 14 quotes it: `CLAUDE-64`: "In a harness without subagent support (e.g. Codex CLI), skip this section entirely…" (required)

**OD124. using-sp and CLAUDE: independent subagent work runs at the same time and dependent work in turn**

Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 20. Finding: overlap (partial: independent subagent work runs at the same time and dependent work in turn).
- using-sp: `using-sp-91`: "Issue multiple `invoke_agent` calls in the same response (or multiple `@generalist` invocations in one prompt) to run independent subagent work in parallel." (required); `using-sp-92`: "Keep dependent tasks sequential" (required); `using-sp-93`: "…but do not serialize independent subagent tasks just to preserve a simpler history." (required)
- CLAUDE: `CLAUDE-72`: "Run independent agents concurrently with disjoint file scopes…" (required); `CLAUDE-73`: "…serialize agents that touch the same files." (required)

**OD125. using-sp and PLANS: a step of a plan gets the skills it triggers, before the step**

Source: `pairs/using-sp-vs-PLANS-findings.md` row 2. Finding: overlap (partial: work done as a step of a plan gets the skills it triggers, before it is done).
- using-sp: `using-sp-04`: "**Invoke relevant or requested skills BEFORE any response or action** — including clarifying questions, exploring the codebase, or checking files. If it turns out wrong for the situation, you don't have to use it." (required); `using-sp-20`: ""This doesn't count as a task" — Action = task. Check for skills." (required)
- PLANS: `PLANS-13` (as row 1); `PLANS-14`: "apply them before the work is performed." (required)
  - `PLANS-13` as row 1 quotes it: `PLANS-13`: "When executing an ExecPlan, treat each implementation step as triggering the same skills it would trigger if requested directly" (required)

**OD126. using-sp and PLANS: workflow skills are used before planning settles the design**

Source: `pairs/using-sp-vs-PLANS-findings.md` row 4. Finding: overlap (partial: workflow skills are used before planning settles the design).
- using-sp: `using-sp-05`: "**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first." (required); `using-sp-09`: "When multiple skills apply, process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. … the rule holds for any of them." (required)
- PLANS: `PLANS-05`: "When writing an ExecPlan, use applicable workflow and design skills before the plan records design decisions." (required)

**OD127. using-sp and PLANS: a checklist of the plan's steps is kept current during the work**

> G6 check: holds only in part. The cited using-sp rows come from references/antigravity-tools.md and apply only in that harness; they track a session task list, not a plan's sections.

Source: `pairs/using-sp-vs-PLANS-findings.md` row 10. Finding: overlap (partial: a checklist of the plan's steps is kept current during the work, each step ticked `- [x]` when done, and the list changed when the plan changes).
- using-sp: `using-sp-62`: "At the start of any multi-step task, create the task artifact listing every step of your plan." (required); `using-sp-63`: "As you complete each step, edit the artifact to mark it done (`- [x]`)." (required); `using-sp-64`: "If the plan changes, update the checklist." (required); `using-sp-65`: "Keep it current — it is your source of truth for what remains" (required)
- PLANS: `PLANS-09`: "Keep all sections current" (required); `PLANS-58`: "Update these sections during execution, not after." (required); `PLANS-77` (as row 9)
  - `PLANS-77` as row 9 quotes it: `PLANS-77`: "`- [ ] (YYYY-MM-DD HH:MMZ) <Concrete deliverable>` … `- [x] (YYYY-MM-DD HH:MMZ) <Completed item>`" (unclear)

## The same instruction in three or more skills

Each entry follows overlap rows across pair files to one instruction that three or more skills hold. It lists every skill and document holding it, with the passages as the linking rows quote them, and notes how their strengths differ. A document is listed when a linking row shows it holding the instruction. Entries are grouped under the first skill, in the README's order, that holds them.

### clean-code

**R1. A domain type in place of a primitive parameter**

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

**R2. Behavior sits on the type that owns the state it uses**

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

**R3. Callers cannot set fields in a way that breaks the type's rules**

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

**R4. One responsibility per unit, and a unit with more is split**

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

**R5. A unit or a change is stated in one sentence without "and also"**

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

**R6. When unsure whether a skill applies, invoke it**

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

**R7. No dead code and no commented-out blocks**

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

**R8. A repeated manual process is automated**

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

**R9. Each piece of knowledge has one definition**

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

**R10. Code is written and checked for a reader without the author's context**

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

**R11. Input is checked at the boundary where it enters**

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

**R12. A test is written first, or otherwise seen failing for the right reason, before it is trusted**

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

**R13. A dependency stays substitutable in tests, and a test that is hard to write is fixed in the design**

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

**R14. Early-stage code gets the simplest thing that works**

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

**R15. A swallowed exception is a defect**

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

**R16. A failing or flaky test is investigated, and the code is suspected before the test**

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

**R17. State the goal in one sentence and check that, not only that the tests pass**

> G6 check: holds only in part. Only refactor carries the whole instruction; testing's sentence is per test and debugging has only "Issue actually resolved?". These are fragments, not one instruction in three skills.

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

**R18. One logical change per commit, and a fix is not bundled with other work**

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

**R19. A hard-coded credential is a defect**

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

**R20. One change at a time, with the tests run after each**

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

**R21. After a change, nothing that passed before is broken**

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

**R22. A small or simple task is no reason to skip the skill**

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

**R23. Problems found outside the scope go to the user, not into the change**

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

**R24. The code or document is read before it is edited**

Skills: refactor, plan-review, using-97 (3). Documents: none.

Linking rows: `refactor-vs-using-97` row 7; `plan-review-vs-using-97` row 4.

- refactor:
  - `refactor-24`: "**Read the existing code.** Read it through once. Then read it again." (required) (`refactor-vs-using-97` row 7)
- plan-review:
  - `plan-review-04`: "Read the whole document." (required) (`plan-review-vs-using-97` row 4)
- using-97:
  - `using-97-23`: "Before editing a file you haven't read this session, read it first" (required) (`refactor-vs-using-97` row 7)

Strength: All are required. The pair files link each skill to using-97 only; refactor and plan-review are not compared (no related instructions).

**R25. The skill is followed as written, and its steps are not skipped**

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

**R26. A question of architecture, or of a decision the user made, goes to the user**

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

**R27. Review findings are triaged before anything is done with them**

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

### Held by two skills and at least one document

These instructions are held by only two skills, so they are not entries above, but a document holds them too. The entries named link each pair.

| Instruction | Skills | Documents | Entries |
|---|---|---|---|
| The comment rules: a comment says only what the code cannot, and stays short | clean-code, self-review | `CLAUDE.md`, `coding-quality.md` | OS27; OD1 to OD5, OD14, OD15; OD73, OD74, OD76 |
| Measure performance rather than speculate | clean-code, error-traps | `coding-quality.md`, `CLAUDE.md` | OS7; OD16; OD28, OD34 |
| The review's report goes in the completion or sign-off message | cq-review, plan-review | `CLAUDE.md` | OS150; OD93; OD106 |
| With no subagent tool, the agent does the work itself | cq-review, using-sp | `CLAUDE.md` | OS154; OD123 |
| The user's instructions rank above the skills | using-97, using-sp | `CLAUDE.md` | OS161; OD114; OD120 |
| The skill is invoked before any other action | using-97, using-sp | `PLANS.md` | OS158; OD115; OD125 |

## Contradictions

97 entries from 124 pair-file rows and 26 "Findings within" bullets: 38 between skills (85 rows), 34 between a skill and a document (39 rows), 25 inside one skill or document (26 bullets).

A later re-check tested every entry against a strict definition: in the named cases, the two instructions cannot both be followed. 5 entries hold (C31, C54, C58, C93, C94), 85 hold only in part and 7 do not hold (C36, C39, C70, C80, C87, C95, C96). An entry holds only in part when one side permits what the other forbids, one side is silent, or the conflict is narrower than its cases. Each entry carries its verdict in a "Re-check" note, and each proposed change lists the verdicts of the entries it answers.

Every pair-file row records a contradiction in named cases; none holds in all cases. Each entry lists its cases. An entry that merges rows from several pair files sits under the skill its rows share. Passages are copied from the pair file or list. Where a row gives a passage "as row N", that row's passage is quoted beneath it.

### Between skills

#### clean-code

**C1. clean-code bans modifiable globals; error-traps allows one instance behind an interface.**

> Re-check: holds only in part. `error-traps-51` restricts global access to a few construction sites but requires none, so one instance created at a construction site and injected through an interface, with no global, satisfies both. Permit against forbid; `clean-code-76` is an on-demand `principles.md` line.

- Source: `pairs/clean-code-vs-error-traps-findings.md` row 3.
- clean-code: `clean-code-76`: "No modifiable globals." (required)
- error-traps: `error-traps-50`: "**If you genuinely need one instance, hide it behind an interface.**" (required)
- Cases: a single-instance object that holds mutable state and is reached globally.
- Reason (from the row): error-traps allows it behind an interface with few construction sites (`error-traps-51`); clean-code states no exception.

**C2. clean-code bans layers built for a future swap; build-tooling puts each external tool behind an interface.**

> Re-check: holds only in part. build-tooling's done box (`build-tooling-104`) accepts "a stated reason that isolation is not warranted", so skipping the interface with that reason satisfies `clean-code-48` and build-tooling's definition of done. Only step 5's unqualified wording (`build-tooling-54`) is crossed.

- Source: `pairs/clean-code-vs-build-tooling-findings.md` row 8.
- clean-code: `clean-code-48`: "Don't invest in speculative parameters, configuration knobs, abstraction layers, or "extension points" for hypothetical future maintainers" (required)
- build-tooling: `build-tooling-54`: "isolate each external tool behind an internal interface so it can be swapped later with bounded pain." (required)
- Cases: adopting an external tool when no second tool or swap is planned.
- Reason (from the row): The interface exists for a future swap, which is the kind of layer clean-code says not to build. build-tooling's done checklist (`build-tooling-104`) accepts "a stated reason that isolation is not warranted", which narrows the conflict.
- Related: C48.

**C3. clean-code refactors without ceremony; refactor runs its checklist even for a small clean-up.**

> Re-check: holds only in part. `clean-code-108` is a line in the on-demand 97/62 distillation, and `clean-code-11` sends refactoring existing code to before-you-refactor, so in the named case refactor's checklist governs. The tension is in wording only: "without ceremony" reads against `refactor-47`.

- Source: `pairs/clean-code-vs-refactor-findings.md` row 10.
- clean-code: `clean-code-108`: "refactor without ceremony when you see a simpler shape." (required)
- refactor: `refactor-47`: "'It's just a small cleanup, no need for a checklist.' … Run the checklist." (required)
- Cases: a simpler shape noticed in existing code.
- Reason (from the row): clean-code's row is in the on-demand `principles.md`; refactor's checklist is the ceremony it says to skip.
- Related: C30, C72.

**C4. clean-code discards and retypes code; refactor keeps tested code and restructures it in small steps.**

> Re-check: holds only in part. `clean-code-11` sends refactoring and rewriting of existing code to before-you-refactor, so in all three named cases (existing code) refactor's incremental rule governs, and clean-code's own check frames decision 1 around the hunk being written. What remains is the unscoped wording of `clean-code-16`, `-110` and `-113`; `refactor-70` is only recommended.

- Source: 3 rows that state the same conflict, each below.
- `pairs/clean-code-vs-refactor-findings.md` row 11:
  - clean-code: `clean-code-110`: "Once a piece of code becomes a resource sink, discard it quickly." (required)
  - refactor: `refactor-43`: "'I'll just rewrite this from scratch — it'll be faster.' … Throwing away tested, battle-hardened code throws away every bug fix and edge case it absorbed." (required)
  - Cases: existing, tested code that keeps costing effort.
  - Reason (from the row): clean-code's row is in the on-demand `principles.md`.
- `pairs/clean-code-vs-refactor-findings.md` row 12:
  - clean-code: `clean-code-113`: "The extreme version, when reduction hits a wall: delete the code entirely and retype it from memory." (required)
  - refactor: `refactor-77`: "Restructure incrementally rather than attempting a single heroic rewrite" (required)
  - Cases: existing code that cannot be simplified further in place.
  - Reason (from the row): Both rows are in the on-demand `principles.md` files.
- `pairs/clean-code-vs-refactor-findings.md` row 13:
  - clean-code: `clean-code-16`: "Bad code that is close to working is worth saving; bad code that is far from working should be discarded and retyped from memory." (unclear)
  - refactor: `refactor-70`: "Reuse what you can rather than rewriting from scratch" (recommended)
  - Cases: existing code judged far from working.
  - Reason (from the row): clean-code's row is in the loaded `SKILL.md`. `clean-code-11` sends refactoring to refactor, which narrows the conflict to code written in the current task.
- Related: C7.

**C5. clean-code keeps comments rare and about why; self-review asks for header comments on how to use the code.**

> Re-check: holds only in part. Holds only if `self-review-55` (unclear) is read as requiring a how-to-use header comment even on obvious code. `self-review-39` sets a standard for header comments without requiring one, so writing none satisfies `clean-code-37` and `-42`.

- Source: 2 rows that state the same conflict, each below.
- `pairs/clean-code-vs-self-review-findings.md` row 2:
  - clean-code: `clean-code-37`: "The legitimate space is *why this approach, not what it does*." (required)
  - self-review: `self-review-39`: "Header comments should let the next reader use the code without reading the body." (unclear)
  - Cases: a header comment that says what a function does and how to call it.
  - Reason (from the row): Such a comment describes "what", which clean-code's check (`clean-code-42`: "every comment in the hunk explains *why*, not *what*") rules out.
- `pairs/clean-code-vs-self-review-findings.md` row 3:
  - clean-code: `clean-code-38`: "House rule: comments are rare" (required)
  - self-review: `self-review-55`: "The code is obvious, no comments needed." … "Header comment for *how to use*, inline comment for *why*." (unclear)
  - Cases: code that is clear without comments.
  - Reason (from the row): self-review lists "no comments needed" as a thought to stop on. Read as "always write these comments", it conflicts; read as "use each kind for its purpose", it does not.
- Related: C54.

**C6. clean-code says to delete a line and see what breaks; debugging forbids trying changes before the cause is found.**

> Re-check: holds only in part. `clean-code-15` turns the reflex from adding to removing but does not say to skip investigation, so the agent can find the root cause first and then fix by removal, or delete a line as debugging's Phase 3 minimal hypothesis test. The clash is only with deletion as the first, uninvestigated probe that `debugging-62` names.

- Source: `pairs/clean-code-vs-debugging-findings.md` row 1.
- clean-code: `clean-code-15`: "The reflex when code misbehaves is to add another variable, branch, or comment. Try the opposite — delete a line and see what breaks." (required)
- debugging: `debugging-62`: "If you catch yourself thinking: … - "Just try changing X and see if it works" … **ALL of these mean: STOP. Return to Phase 1.**" (required)
- Cases: code misbehaves and the cause is not yet known.
- Reason (from the row): Deleting a line to see what breaks is a change made to see what happens, before any root cause is found.

**C7. clean-code discards code that is far from working; debugging requires the root cause before any fix.**

> Re-check: holds only in part. `clean-code-16` (unclear) does not bar finding why the code failed before retyping it, so root cause first, then retype, satisfies `debugging-01`. A residual tension is with debugging's single targeted fix (`debugging-50`, `-51`) if the retype is the fix.

- Source: `pairs/clean-code-vs-debugging-findings.md` row 2.
- clean-code: `clean-code-16`: "Bad code that is close to working is worth saving; bad code that is far from working should be discarded and retyped from memory." (unclear)
- debugging: `debugging-01`: "**Core principle:** ALWAYS find root cause before attempting fixes. Symptom fixes are failure." (required)
- Cases: broken code judged far from working.
- Reason (from the row): Retyping replaces the code without finding why it failed.
- Related: C4.

#### api-design

**C8. api-design waits until a shared concept is proven; clean-code, build-tooling and domain remove the duplicate at once.**

> Re-check: holds only in part. `clean-code-45` accepts duplication with a recorded reason and `build-tooling-36` is a general "same discipline as source" line, so in those rows keeping the copies with a reason satisfies both. It holds only in the domain row's narrower case of one domain term in two business contexts, where `domain-39`/`-48` and the one-definition box meet `api-design-76`.

- Source: 3 rows that state the same conflict, each below.
- `pairs/clean-code-vs-api-design-findings.md` row 7:
  - clean-code: `clean-code-54`: "It's only duplicated twice — extracting feels premature." … "Two copies become five. The cost of extracting now is small; finding all copies of a buggy rule later is not." (unclear)
  - api-design: `api-design-50`: "These two call sites do the same four lines — extract a shared helper." → "Same shape today, different pressures tomorrow. Localize until a real shared concept emerges and earns a name." (required)
  - Cases: two call sites with the same few lines, when it is not yet shown that they are one concept.
  - Reason (from the row): One red flag rejects the thought "extracting feels premature"; the other rejects the thought "extract a shared helper". Both are thoughts about the second copy.
- `pairs/api-design-vs-domain-findings.md` row 13:
  - api-design: `api-design-72`: "… You did not extract a shared abstraction whose two call sites are not yet provably the same concept." (required); `api-design-76`: "encapsulate within a context, don't universalize across them." (required)
  - domain: `domain-48`: "I'll add another `BookingDataObject` next to the existing `Booking` — they're slightly different." → "Two competing definitions of the same domain concept guarantee they will drift. Unify first, then add." (required); `domain-39`: "If you find a parallel concept already exists under a different name, stop and unify before adding a third." (required)
  - Cases: a second, slightly different definition of a concept that is not yet shown to be the same concept, for example one serving another business context.
  - Reason (from the row): domain-modeling treats "slightly different" as one concept to unify; api-design forbids the shared definition until the two are proven the same, and warns against unifying across contexts.
- `pairs/api-design-vs-build-tooling-findings.md` row 4:
  - api-design: `api-design-32`: "**Don't extract a shared API until the contexts are actually shared.**" (required); `api-design-33`: "Localize first; extract only when a real shared concept emerges and you can name it in the domain." (required)
  - build-tooling: `build-tooling-36`: "factor out duplication" (required)
  - Cases: a shared step factored out of build scripts or CI workflows that other pipelines call, when the copies serve different contexts.
  - Reason (from the row): Arises only where api-design's trigger reaches build code: a reusable step called from other pipelines meets `api-design-12`'s test, and `CLAUDE-47` counts such scripts as code. build-tooling names no case where duplication should stay.
- Related: C40, C38, C45, C49, C95.

**C9. api-design defines failure cases away; error-traps and domain put every failure case in the interface.**

> Re-check: holds only in part. Once an operation is redefined the case is no longer an error to expose (`api-design-95`), and `api-design-59` itself offers forms that keep absence in the type (`Option<T>`), which satisfy `error-traps-28`/`-104` and `domain-76`. api-design only permits the hiding forms such as clamping; the stricter choice satisfies all three.

- Source: 2 rows that state the same conflict, each below.
- `pairs/api-design-vs-error-traps-findings.md` row 3:
  - api-design: `api-design-59`: "I'll throw `NotFound` if the file doesn't exist on `delete`." → "Define the error out of existence: idempotent delete, clamping substring, `Option<T>` lookup. Fewer error paths the caller has to remember." (required)
  - error-traps: `error-traps-28`: "Expose erroneous conditions in your interfaces" (required); `error-traps-104`: "expose every potentially-erroneous condition in your interfaces, so callers can't forget" (required)
  - Cases: a failure case that can be redefined away, such as deleting a missing file or a substring with out-of-range indices.
  - Reason (from the row): `api-design-95` says redefining the operation is not swallowing the error; error-traps has no such carve-out. An `Option<T>` lookup satisfies both, since absence stays in the type. No conflict if a case defined out of existence no longer counts as "potentially-erroneous".
- `pairs/api-design-vs-domain-findings.md` row 15:
  - api-design: `api-design-59`: "… Define the error out of existence: idempotent delete, clamping substring, `Option<T>` lookup. …" (required)
  - domain: `domain-76`: "In typed languages this is non-negotiable — fallible code returns `Result`, partial code returns `Option`, identifiers wear their type." (required)
  - Cases: in a typed language, an operation that is partial on some inputs, such as `substring` with out-of-range indices or `delete` of a missing file.
  - Reason (from the row): domain-modeling puts the case in the return type; api-design redefines the operation so there is no case to return. The `Option<T>` lookup appears in both.

**C10. api-design replaces type-tag branches with polymorphism; domain models closed variants as a union that callers match on.**

> Re-check: holds only in part. domain asks for the sum type but never for callers to match on it, so a sealed hierarchy with behavior on each variant, or matching only inside the owning type, satisfies `api-design-43`/`-54`, and `api-design-45` lets a justified conditional stand. The clash is only when callers themselves match.

- Source: `pairs/api-design-vs-domain-findings.md` row 8.
- api-design: `api-design-43`: "**Reach for polymorphism before chains of `if`/`switch` on type tags.**" (required); `api-design-54`: "Callers can `if` on the type tag — it's only three cases." → "… Move the choice inside the type with polymorphism." (required)
- domain: `domain-52`: "… Use a discriminated union; let the compiler refuse the impossible state." (required); `domain-71`: "… drop them in favor of the sum type." (required)
- Cases: a closed set of variants that domain-modeling models as a discriminated union and callers handle by matching on the variant.
- Reason (from the row): Matching on a union's variants is a branch on a type tag by api-design's count (`api-design-44`); api-design's `principles.md` (97/59) wants polymorphic dispatch on state types instead. `api-design-45` lets a justified conditional stand, but neither skill names the sum-type case as a justification.
- Related: C46.

**C11. api-design wants domain types for public parameters, with no size exception; domain says a dict is right in a small script.**

> Re-check: holds only in part. `api-design-67` binds only where a domain type "would close a class of bugs", a judgment, and `domain-21` is a scope guard on domain's own typed principles. It holds only if a wrapper is judged to close a class of bugs in a small script.

- Source: `pairs/api-design-vs-domain-findings.md` row 17.
- api-design: `api-design-67`: "… No public parameter is a primitive where a domain type would close a class of bugs." (required); `api-design-35` (as row 16)
  - as row 16: `api-design-35`: "in dynamic ones, a small wrapper class plus a unit test gives you the same readability and the same encapsulation point for domain rules." (unclear)
- domain: `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required)
- Cases: a small dynamic-language script whose functions are called across files and pass domain data as a `dict` or primitive.
- Reason (from the row): api-design has no size or language exception (`api-design-56`: "The rules apply") and offers the wrapper class for dynamic languages; domain-modeling says the `dict` is right there. Both hold only if one judges that a wrapper closes no class of bugs in such a script.
- Related: C76.

#### error-traps

**C12. error-traps never compares floats with ==; testing wants an assertion that only one answer satisfies.**

> Re-check: holds only in part. testing is silent on approximate values, and `testing-50` targets property-only checks such as its sort example. A concrete expected value compared within a magnitude-scaled tolerance satisfies it and `error-traps-32`/`-33`.

- Source: `pairs/error-traps-vs-testing-findings.md` row 2.
- error-traps: `error-traps-32`: "**Never compare floats with `==`.**" (required)
- testing: `testing-50`: "Same length, all elements in range — that's enough for a sort test." → "Use a concrete input/output pair so the only correct answer is the one in the assertion." (required)
- Cases: a test that asserts a floating-point result.
- Reason (from the row): testing wants an assertion that only one answer satisfies (also `testing-11`, `testing-76`); error-traps wants a tolerance (`error-traps-33`), which admits a range. `coding-quality-84` ("use a justified tolerance for approximate values") reconciles them for tests; testing does not.
- Related: C42.

**C13. error-traps lets a technical failure bubble to a top-level handler; domain makes fallible code return a Result.**

> Re-check: holds only in part. `error-traps-22` asks only that a technical failure reach a top-level handler, and a `Result` passed on unhandled up to that handler satisfies `domain-76` too. The tension is over whether intermediate signatures carry the failure, which error-traps does not forbid; `domain-76` is an on-demand `principles.md` line.

- Source: `pairs/error-traps-vs-domain-findings.md` row 3.
- error-traps: `error-traps-22`: "A *technical* exception means the system can't proceed … Let it bubble to a top-level handler that puts the system in a safe state …; the caller can't fix it." (required)
- domain: `domain-76`: "In typed languages this is non-negotiable — fallible code returns `Result`, partial code returns `Option`, identifiers wear their type." (required)
- Cases: a technical failure, such as a broken database connection, in a typed language.
- Reason (from the row): domain makes every caller receive and pass on the failure as a `Result`; error-traps lets it bubble past callers that cannot fix it. domain's row is in the on-demand `principles.md`.

**C14. error-traps sends a technical failure to a handler that alerts; self-review treats routine dependency failures as log traffic.**

> Re-check: holds only in part. error-traps' own resilience checks (backoff, circuit breaker) handle a routine dependency failure before it becomes a "can't proceed" exception, and "rollback, log, alert, friendly user message" are examples of a safe state. `self-review-88` is an on-demand distillation line (unclear) about log levels, so they meet only on whether an unrecoverable routine failure pages someone.

- Source: `pairs/error-traps-vs-self-review-findings.md` row 4.
- error-traps: `error-traps-22`: "A *technical* exception means the system can't proceed — bad arguments, broken DB connection, programming error. Let it bubble to a top-level handler that puts the system in a safe state (rollback, log, alert, friendly user message) …" (required)
- self-review: `self-review-88`: "external dependency failures may be normal and should be folded into the logging policy rather than treated as exceptions." (unclear)
- Cases: a failure of an external dependency that is routine in a distributed system.
- Reason (from the row): error-traps sends it to a handler that alerts; self-review treats it as ordinary log traffic, and `self-review-37` downgrades any message not worth a page. self-review's row is in the on-demand `principles.md`.

**C15. error-traps requires backoff and jitter for repeated calls; debugging polls at a fixed 10 ms.**

> Re-check: holds only in part. `debugging-139` corrects polling that is too fast (1 ms) in a technique written for in-process events, state and files; polling a remote condition with backoff from 10 ms, jitter and the timeout cap satisfies both. It conflicts with `error-traps-41`/`-42` only if "poll every 10ms" is read as a fixed interval for remote conditions.

- Source: `pairs/error-traps-vs-debugging-findings.md` row 3.
- error-traps: `error-traps-41`: same (required); `error-traps-42`: "Exponential backoff, jitter, and a max-retries ceiling are the minimum" (required)
  - "same" refers to row 2: `error-traps-41`: "**Retry with backoff and a cap, never in a tight loop.**" (required)
- debugging: `debugging-139`: "**❌ Polling too fast:** `setTimeout(check, 1)` - wastes CPU **✅ Fix:** Poll every 10ms" (required)
- Cases: a condition-based wait whose condition calls a remote service, such as a test polling a health endpoint.
- Reason (from the row): debugging polls at a fixed 10 ms until a timeout (`debugging-137`); error-traps requires exponential backoff and jitter for repeated calls. debugging's waits are written for tests, which error-traps does not exclude.

**C97. error-traps forbids an empty catch; recv-review implements the human partner's request once it is understood.**

> Re-check: holds only in part. recv-review's response pattern allows "reasoned pushback" (`recv-review-09`, `-47`: "Technically incorrect"), and a catch that logs can meet a request to swallow an exception without the empty catch `error-traps-25` bans. This holds only when the partner still insists on the empty catch after pushback, or if "Trusted" is read as skipping the checks (an ambiguity the recv-review list records).

- Source: `pairs/error-traps-vs-recv-review-findings.md` row 3. The pair file was added after gate G19.
- error-traps: `error-traps-25`: "**Never write the empty `catch`.** `try { ... } catch (...) {}` silently swallows everything." (required)
- recv-review: `recv-review-22`: "**Trusted** - implement after understanding" (required)
- Cases: the human partner's review asks for what error-traps forbids, such as swallowing an exception.
- Reason (from the row): This is the same pattern as `refactor-vs-recv-review` row 5. It holds for any rigid skill paired with recv-review.
- Related: C25.

#### testing

**C16. testing asserts only the contract; refactor's characterization test pins current behavior, incidentals included.**

> Re-check: holds only in part. `refactor-28` asks to pin current behavior without saying every incidental value, so a characterization test asserting the contract-level result (negative, not -1) satisfies `testing-10`/`-49` and pins what callers rely on. Whether incidentals must be pinned is left open by both skills.

- Source: `pairs/testing-vs-refactor-findings.md` row 2.
- testing: `testing-10`: "**Assert the required behavior, not an incidental of the current implementation.** …" (required); `testing-62`: done when: "The assertion targets the contract, not an incidental of the current implementation." (required)
- refactor: `refactor-28`: "If there are no tests, **stop and add a characterization test that pins down current behavior** before touching the code." (required); `refactor-44`: "'There are no tests, but the change is obvious.' … Pin behavior with a characterization test first, then refactor." (required)
- Cases: a characterization test of untested code whose current output includes values the contract leaves open, such as a comparator that returns exactly -1.
- Reason (from the row): before-you-refactor pins current behavior so that any change during the refactor shows; testing-discipline governs characterization tests too (`testing-03`), and its Red Flag `testing-49` rejects asserting the exact -1.
- Related: C53.

**C17. testing reshapes production code when test setup is long; refactor forbids touching the code before a characterization test.**

> Re-check: holds only in part. Sequencing satisfies both: write the long-setup characterization test first (`refactor-28`), then reshape the production code under its protection as `testing-58`/`-85` ask. It clashes only if `testing-58` is read as forbidding the long-setup test from being written at all.

- Source: `pairs/testing-vs-refactor-findings.md` row 3.
- testing: `testing-58`: "The test setup is fifty lines, then a one-line assert — but it works." → "Test pain is design pressure. If the setup dwarfs the body, reshape the production code. Do not mock harder." (required); `testing-85`: "*if the test setup is longer than the test body, or mocking the collaborators is harder than mocking the system under test, stop — reshape the production code instead of mocking harder.*" (required)
- refactor: `refactor-28` (as row 2)
  - as row 2: `refactor-28`: "If there are no tests, **stop and add a characterization test that pins down current behavior** before touching the code." (required)
- Cases: untested code whose first test needs setup longer than its body.
- Reason (from the row): testing-discipline reshapes the production code first; before-you-refactor forbids touching the code until a characterization test pins it, and that test is the one with the long setup.

**C18. testing limits a flaky-test repair to coding-quality's three outcomes; debugging adds a retry or a timeout.**

> Re-check: holds only in part. `debugging-91`'s "appropriate handling" can be making the test deterministic or putting the retry or timeout in product code, which `testing-45` and `coding-quality-134` allow. The conflict needs the agent to choose to put a retry or timeout in the test, which debugging does not require.

- Source: `pairs/testing-vs-debugging-findings.md` row 6.
- testing: `testing-45`: "Then take one of the three outcomes in `coding-quality.md`" (required)
- debugging: `debugging-91`: "3. Implement appropriate handling (retry, timeout, error message)" (required)
- Cases: a flaky test whose investigation finds a timing-dependent or external cause, when the handling is put in the test.
- Reason (from the row): systematic-debugging adds a retry or a timeout; testing-discipline limits the repair to `coding-quality.md`'s outcomes (make it deterministic, move the timing-sensitive part, or remove the test and record the gap), and `coding-quality-134` forbids raising timeouts to make a flaky test pass. No conflict when the handling goes into product code.
- Related: C63.

#### domain

**C19. domain makes a named type for grouped primitives now; refactor waits for the third occurrence.**

> Re-check: holds only in part. `domain-28` binds when a concept is being modeled and `refactor-94` (on-demand `principles.md`) when extracting a type from existing code; an agent that waits does not reach domain's replace-primitive decision. It holds only if both skills govern the same change and `domain-28` is read as requiring the type wherever the pair occurs.

- Source: `pairs/domain-vs-refactor-findings.md` row 4.
- domain: `domain-28` (as row 3)
  - as row 3: `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required)
- refactor: `refactor-94`: "The clump is a missing type. The response is **Extract Class** … When not to: a clump that appears in exactly two places, with no behavior depending on the combination, is not yet a type — wait for the third occurrence." (required)
- Cases: primitives that together stand for one domain value, such as an amount and a currency, found together in exactly two places with no behavior on the pair yet.
- Reason (from the row): domain-modeling makes the named type now; before-you-refactor waits for a third occurrence. Its `principles.md` calls domain-modeling's Primitive Obsession "the parent concept" of data clumps but keeps the wait. before-you-refactor's row is in the on-demand `principles.md`.
- Related: C52.

#### observability

**C20. observability and build-tooling point to different skills for what a log may not contain.**

> Re-check: holds only in part. Both sides are pointers, not instructions; build-tooling's (`principles.md`) points to error-traps, which has no log-content rule, so it is an inaccurate cross-reference. Following observability's pointer breaks nothing build-tooling requires.

- Source: `pairs/observability-vs-build-tooling-findings.md` row 2.
- observability: `observability-22`: "**Log content boundaries belong to other skills.** What not to log (`security-and-trust-boundaries`); …" (unclear)
- build-tooling: `principles.md` preamble to the 12-Factor principles: "`error-and-correctness-traps` cross-references it for the "what not to log" axis (secrets, PII)"; `principles.md` › 12F/XI: "`error-and-correctness-traps` owns log *content limits* …" (cross-reference notes the list leaves out; no strength recorded)
- Cases: deciding which skill's rules say what a log or trace may not contain.
- Reason (from the row): Settles the lead from the error-traps batch: observability's pointer is the right one. error-traps has no such rule and does not cross-reference 12F/XI (neither of its files mentions secrets, PII, stack traces or 12F), so build-tooling's pointer leads nowhere. `security-and-trust-boundaries` is not among the fifteen studied, but its library copy (`skills/97/skills/security-and-trust-boundaries/SKILL.md`) holds the rule in check 8 ("Logging secrets, tokens, PII, or auth headers is a leak"), and its check 10 says "log details server-side", against build-tooling's "no raw stack traces in prod". observability's `principles.md` agrees with its `SKILL.md`.
- Related: C22.

#### build-tooling

**C21. build-tooling keeps state out of process memory and local files across requests; domain and error-traps keep some in memory.**

> Re-check: holds only in part. `domain-34` only permits memory ("is fine") and `error-traps-40` offers parsimony or parallelism as well as caching, so a backing service satisfies all three. `build-tooling-158` itself narrows the rule to data that must survive a restart, which leaves throwaway caches open.

- Source: 2 rows that state the same conflict, each below.
- `pairs/error-traps-vs-build-tooling-findings.md` row 4:
  - error-traps: `error-traps-40`: "Apply parsimony …, parallelism …, or caching." (required); `error-traps-38`: "… ask first whether the data could be owned by one process/actor that others message." (required)
  - build-tooling: `build-tooling-157`: "State lives in backing services (database, cache, object store, queue), never on the local filesystem or in process memory across requests." (required)
  - Cases: a service process that keeps cached remote results, or state owned by an in-process actor, in memory across requests.
  - Reason (from the row): error-traps' caching is meant to "avoid the IPC entirely" (its `principles.md`), so it lives in process memory, and its "process" is an actor, "not necessarily OS processes". `build-tooling-158` narrows the rule to data that must survive a restart, under which a cache is allowed. build-tooling's rows are in the on-demand `principles.md`.
- `pairs/domain-vs-build-tooling-findings.md` row 3:
  - domain: `domain-34`: "… If no to all three: an in-memory structure is fine." (required)
  - build-tooling: `build-tooling-97`: "I'll write user uploads to a local directory and the next request reads them." → "… State belongs in a backing service." (required); `build-tooling-157`: "State lives in backing services (database, cache, object store, queue), never on the local filesystem or in process memory across requests." (required)
  - Cases: state that later requests read, in a service that runs as several processes or hosts, when the data is small, need not survive a restart and has no consistency rules, such as in-memory session state.
  - Reason (from the row): domain-modeling asks only about size, persistence and interconnection, so it allows memory here, and `domain-10` lists a file as an option; build-tooling rules out process memory and the local filesystem across requests because "The next request may land on a different host". `build-tooling-158` narrows the `principles.md` rule to data that must survive a restart; the `SKILL.md` Red Flag does not. `build-tooling-157` is in the on-demand `principles.md`.
- Related: C75.

**C22. build-tooling's limits on log content against debugging's diagnostic logging of stacks and environment variables.**

> Re-check: holds only in part. build-tooling's side is a strength-less note pointing to error-traps, which has no such rule, and `debugging-117`/`-118` can be met by logging stacks at a debug level kept out of production and environment variables without secret values. The leak is a bug in debugging's CI example: `${IDENTITY:+SET}${IDENTITY:-UNSET}` prints SET followed by the value, and `env \| grep IDENTITY` prints it too.

- Source: 2 rows that state the same conflict, each below.
- `pairs/build-tooling-vs-debugging-findings.md` row 5:
  - build-tooling: `principles.md` › 12F/XI, a cross-reference note the list leaves out: "`error-and-correctness-traps` owns log *content limits* (no secrets, no PII, no raw stack traces in prod)." (no strength recorded)
  - debugging: `debugging-118`: "**Capture stack:** `new Error().stack` shows complete call chain" (required); `debugging-124`: "### Layer 4: Debug Instrumentation **Purpose:** Capture context for forensics" (required)
  - Cases: debug instrumentation kept in production code whose debug-level lines reach production logs.
  - Reason (from the row): debugging's Layer 4 example stays in the product as defense in depth and logs `stack` through `logger.debug`. The limit exists only in this note: error-traps, which it names, has no such rule, and no studied skill states it. "Raw" is not defined.
- `pairs/build-tooling-vs-debugging-findings.md` row 6:
  - build-tooling: `principles.md` › 12F/XI note (as row 5): "… (no secrets, no PII, …)"; `build-tooling-152`: "Anything that varies between deploys — credentials, endpoints, feature flags, log levels, third-party API keys — lives in the environment (env vars, mounted files, a secrets manager), never in source." (required)
  - debugging: `debugging-117`: "**Include context:** Directory, cwd, environment variables, timestamps" (required)
  - Cases: diagnostic logging of environment variables in a service or CI job that holds its credentials in environment variables, as build-tooling asks.
  - Reason (from the row): debugging's own CI example prints the secret's value in both layers. It is meant to print only SET or UNSET, but `${IDENTITY:+SET}${IDENTITY:-UNSET}` prints "SET" followed by the value whenever it is set. The next layer runs `env | grep IDENTITY`, which prints the value too. build-tooling's no-secrets limit is only a pointer to error-traps, which has no such rule.
- Related: C20, C87.

**C23. build-tooling's done box asks to move an out-of-scope hard-coded value; self-review and using-97 say report it and leave it.**

> Re-check: holds only in part. Both skills let the agent surface the value and stop: build-tooling's Overview says to stop and tell the user when a step cannot be met, and `self-review-24`/`using-97-25` forbid only a silent rewrite. The done box (`build-tooling-102`) may also cover only values the change adds.

- Source: 2 rows that state the same conflict, each below.
- `pairs/build-tooling-vs-self-review-findings.md` row 6:
  - build-tooling: `build-tooling-102`: "[done when all are true:] The deployable artifact is produced once …; environment-specific values are external." (required); `build-tooling-109`: "If any box is unchecked, the change is not done. Either finish, or revert and re-plan." (required)
  - self-review: `self-review-23`: "When you find one of these in the surrounding code (not in your diff), **surface it in your summary to the user**" (required); `self-review-24`: "**do not silently rewrite the file outside the scope you were asked to change.**" (required)
  - Cases: a build, CI or deploy change next to a hard-coded credential or endpoint that the change was not asked to touch.
  - Reason (from the row): build-tooling's box describes the project, so the change is not done until the value moves out; self-review reports it and leaves it. No conflict if the box covers only values the change itself adds; it does not say.
- `pairs/build-tooling-vs-using-97-findings.md` row 7:
  - build-tooling: `build-tooling-102`: "[done when all are true:] The deployable artifact is produced once …; environment-specific values are external." (required); `build-tooling-109`: "If any box is unchecked, the change is not done. …" (required)
  - using-97: `using-97-25`: "If you find one, surface it in your summary to the user; do not silently rewrite outside scope." (required)
  - Cases: a build, CI or deploy change next to a hard-coded credential that the change was not asked to touch.
  - Reason (from the row): build-tooling's box is not met until the value moves out; using-97 reports it and leaves it. No conflict if the box covers only values the change itself adds; it does not say.

#### refactor

**C24. refactor keeps improvements outside its goal out of the change; build-tooling and domain make them part of it.**

> Re-check: holds only in part. Each skill lets the agent stop and ask instead (`domain-05`, `refactor-53`, build-tooling's Overview), which keeps the out-of-scope work written down and unmade until the user decides. build-tooling's step 2 clean-up (`build-tooling-36`, `-37`) does not say it reaches parts the change does not touch.

- Source: 3 rows that state the same conflict, each below.
- `pairs/domain-vs-refactor-findings.md` row 6:
  - domain: `domain-39`: "If you find a parallel concept already exists under a different name, stop and unify before adding a third." (required); `domain-48`: "… Unify first, then add." (required)
  - refactor: `refactor-48`: "'I'll fix everything I see while I'm in there.' … Bounded improvement only." (required); `refactor-49`: "Write the rest down for later." (required); `refactor-65`: "If you found tangled spots outside your scope, they are written down (issue, todo, note to the user) — not silently expanded into the PR." (required)
  - Cases: a refactor that adds a type, such as an extracted class, for a concept that already has two parallel definitions outside the refactor's goal.
  - Reason (from the row): domain-modeling requires the unification before the new type; before-you-refactor keeps it out of scope and only writes it down. Both hold if the agent stops and asks the user (`domain-05`, `refactor-53`), but neither says so for this case.
- `pairs/build-tooling-vs-refactor-findings.md` row 6:
  - build-tooling: `build-tooling-36`: "factor out duplication" (required); `build-tooling-37`: "delete dead branches" (required)
  - refactor: `refactor-48`: "'I'll fix everything I see while I'm in there.' … Bounded improvement only." (required); `refactor-65`: "If you found tangled spots outside your scope, they are written down (issue, todo, note to the user) — not silently expanded into the PR." (required)
  - Cases: refactoring one part of a build script whose other parts hold duplication or dead branches.
  - Reason (from the row): No conflict if build-tooling's step 2 covers only the part the change touches; it does not say which.
- `pairs/build-tooling-vs-refactor-findings.md` row 7:
  - build-tooling: `build-tooling-48`: "When the deploy is painful, treat the pain as a defect — change the deploy script, change the code that complicates it" (required); `build-tooling-49`: "do not normalize the workaround." (required)
  - refactor: `refactor-48` (as row 6); `refactor-65` (as row 6)
  - Cases: while refactoring a deploy script, finding application code outside the refactor's goal that makes deploying painful.
  - Reason (from the row): build-tooling has the agent change that code now; refactor has it written down and kept out of the change.
- Related: C30.

**C25. refactor stops a style-only change; recv-review implements the human partner's request once it is understood.**

> Re-check: holds only in part. `refactor-32`'s own path for a style motive is to propose the change to the user with cost and benefit, after which implementing the partner's request is no silent rewrite. Only `refactor-46`'s "or stop" read alone blocks it.

- Source: `pairs/refactor-vs-recv-review-findings.md` row 5.
- refactor: `refactor-46`: "'The old code is ugly and uses outdated patterns — I should modernize it.' … Style is not a refactor goal. … State the actual user-visible benefit or stop." (required); `refactor-32`: "If the answer is fashion, stop and propose the change to the user explicitly with cost and benefit; do not silently rewrite." (required)
- recv-review: `recv-review-22`: "**Trusted** - implement after understanding" (required), for feedback from the human partner
- Cases: the human partner's review asks for a change whose only benefit is style, such as moving old code to a newer pattern.
- Reason (from the row): recv-review implements it once understood; refactor stops unless a user-visible benefit can be stated, and its proposal step assumes the idea is the agent's. No conflict if the user's request counts as the benefit; `using-97-18` and `using-sp-26` put the user's instructions above skills, but refactor does not say so.
- Related: C97.

#### self-review

**C26. self-review accepts a shortcut once it is tracked; testing, refactor and debugging forbid the shortcut.**

> G6 check: holds only in part. self-review allows "Track the debt… or pay it now"; paying now satisfies testing, refactor and debugging too. A lenient rule against a strict one, not two that cannot both be followed.

> Re-check: holds only in part. `self-review-52` also allows "or pay it now", which satisfies testing, refactor and debugging. A lenient rule against strict ones, as the G6 check says.

- Source: 3 rows that state the same conflict, each below.
- `pairs/testing-vs-self-review-findings.md` row 4:
  - testing: `testing-54`: "No time to write the test — we'll add it later." → "shipping without verification is professionally irresponsible. The test is part of the change." (required); `testing-09`: "If a manager or your own internal voice says 'no time to test,' push back; the test is part of the change." (required)
  - self-review: `self-review-52`: ""I took a shortcut, I'll come back and fix it." … Track the debt explicitly — issue, todo, summary note — or pay it now." (required); `self-review-67`: "The discipline isn't "never take debt" — sometimes you ship — but "make the debt visible."" (unclear)
  - Cases: the shortcut taken is a test left for later.
  - Reason (from the row): self-review accepts a shortcut once it is tracked; testing-discipline rejects deferring the test at all.
- `pairs/refactor-vs-self-review-findings.md` row 7:
  - refactor: `refactor-63`: "No file you touched is left in a half-refactored state — no dead code, no commented-out blocks, no `TODO: finish this`." (required); `refactor-67`: "If any box is unchecked, you are not done. Either finish, or revert and re-plan." (required)
  - self-review: `self-review-52`: ""I took a shortcut, I'll come back and fix it." … Track the debt explicitly — issue, todo, summary note — or pay it now." (required); `self-review-66`: "If any box is unchecked, you are not done. Either finish the review, or hand back with the gaps named explicitly." (required)
  - Cases: a refactor handed over part-done, such as an old code path left beside the new one, with the rest tracked as debt.
  - Reason (from the row): self-review accepts the shortcut once it is tracked, a todo included ("sometimes you ship", `self-review-67`); refactor allows only finishing or reverting, and bans a `TODO: finish this` in a touched file.
- `pairs/self-review-vs-debugging-findings.md` row 8:
  - self-review: `self-review-52`: ""I took a shortcut, I'll come back and fix it." … Track the debt explicitly — issue, todo, summary note — or pay it now." (required); `self-review-67`: "The discipline isn't "never take debt" — sometimes you ship — but "make the debt visible."" (unclear)
  - debugging: `debugging-61`: "If you catch yourself thinking: - "Quick fix for now, investigate later" … **ALL of these mean: STOP. Return to Phase 1.**" (required); `debugging-01`: "**Core principle:** ALWAYS find root cause before attempting fixes. Symptom fixes are failure." (required)
  - Cases: the shortcut is a fix of the symptom with the root-cause investigation left for later.
  - Reason (from the row): self-review accepts the shortcut once it is tracked; systematic-debugging rejects it outright.
- Related: C55.

#### recv-review

**C27. recv-review pushes back when the reviewer lacks context; code-quality-review withholds the design rationale from its reviewer on purpose.**

> Re-check: holds only in part. `recv-review-45` permits pushback when the reviewer lacks context but does not require it, and `cq-review-35` lets the agent list the finding for a decision with its rationale, which serves as reasoned pushback. Whether recv-review covers a reviewer the agent starts itself is also open.

- Source: `pairs/recv-review-vs-cq-review-findings.md` row 5.
- recv-review: `recv-review-30`: "5. Check: Does reviewer understand full context?" (required); `recv-review-45`: "Push back when: … - Reviewer lacks full context" (required); `recv-review-28`: "3. Check: Reason for current implementation?" (required)
- cq-review: `cq-review-21`: "State the goal, not the design rationale: the reviewer judges the code as a new reader would" (required); `cq-review-36` (as row 4)
  - as row 4: `cq-review-36`: "Decline it only when it is wrong, with a one-line reason." (required)
- Cases: a code-quality-review finding that the agent thinks its design rationale, withheld from the reviewer, answers.
- Reason (from the row): code-quality-review withholds the rationale on purpose and declines a finding only when it is wrong; a finding that the code does not explain itself to a new reader is not wrong because the author had a reason. Under recv-review, a reviewer without the full context, or a current implementation with a reason, is ground to push back.

**C28. recv-review stops when any item is unclear; code-quality-review fixes the clear findings at once.**

> G6 check: holds only in part. cq-review's triage has no "unclear" outcome but does not forbid clarifying first, so following recv-review's order breaks no cq-review step. A gap, not a conflict.

> Re-check: holds only in part. cq-review's triage has no "unclear" outcome but does not forbid clarifying first, so clarifying every unclear finding before fixing any (`recv-review-19`) breaks no cq-review step. A gap, as the G6 check says.

- Source: `pairs/recv-review-vs-cq-review-findings.md` row 6.
- recv-review: `recv-review-19`: "IF any item is unclear: STOP - do not implement anything yet" (required); `recv-review-21`: "❌ WRONG: Implement 1,2,3,6 now, ask about 4,5 later ✅ RIGHT: …" (required); `recv-review-73`: Mistake "Partial implementation" — Fix "Clarify all items first" (required)
- cq-review: `cq-review-34` (as row 2); `cq-review-35` (as row 3); `cq-review-45`: "Needs your decision: the question, the options, and a recommendation." (required)
  - as row 2: `cq-review-34`: "Fix it when it has one correct resolution consistent with the agreed design, for example an unused parameter, a field named by its type instead of what it holds, or a duplicated error message." (required)
  - as row 3: `cq-review-35`: "List it for a decision when resolving it means choosing between designs, moving a class or layer boundary, adding or removing an abstraction, changing behavior, or departing from a signed-off spec or plan." (required)
- Cases: a reviewer report in which one finding is unclear and others have one correct resolution.
- Reason (from the row): code-quality-review has no "unclear" outcome: it fixes the clear findings now and puts the rest in the report, the order recv-review calls wrong because "Items may be related". A finding that is understood but needs a design choice is not "unclear", and recv-review does not stop for it.

#### debugging

**C29. debugging validates at every layer; api-design, domain and clean-code check once and forbid re-checks.**

> Re-check: holds only in part. debugging's layers check different, operation-specific things (business rule, environment guard, debug log), so a parsed type at the boundary plus such checks satisfies `api-design-62` and `domain-51`, and one validator called at each layer keeps `clean-code-44`'s single representation. The clash is only with re-checking the same raw property, as debugging's own example does.

- Source: 3 rows that state the same conflict, each below.
- `pairs/clean-code-vs-debugging-findings.md` row 4:
  - clean-code: `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** … Occasional duplication for a measured performance reason is fine; speculative duplication is not." (required)
  - debugging: `debugging-119`: "**Core principle:** Validate at EVERY layer data passes through." (required)
  - Cases: the same validity rule checked again at each layer after a bug fix.
  - Reason (from the row): clean-code's check (`clean-code-45`) would accept the repeats with a recorded reason; decision 8 itself names only measured performance.
- `pairs/api-design-vs-debugging-findings.md` row 2:
  - api-design: `api-design-62`: "I'll validate the input and pass the raw `string` downstream." → "Parse, don't validate. Return a parsed domain type from the boundary; downstream code receives the proven shape, not the raw primitive." (required); `api-design-102`: "After the boundary, the rest of the code works in domain types … downstream code stops re-checking." (unclear)
  - debugging: `debugging-119`: "Validate at EVERY layer data passes through." (required); `debugging-129`: "**Don't stop at one validation point.** Add checks at every layer." (required)
  - Cases: fixing a bug caused by invalid input that reached inner layers.
  - Reason (from the row): defense-in-depth's example validates `workingDirectory: string` at the entry and checks the same raw string again in later layers, the pattern api-design rejects. Both aim to make the bug impossible (`debugging-120`); they differ on how: one parsed type with no re-checks, or a check at every layer.
- `pairs/domain-vs-debugging-findings.md` row 1:
  - domain: `domain-51`: "I'll use a `string` for the email — we validate it on input." → "Smart constructor instead. The type itself carries the proof; downstream code receives `EmailAddress`, not `string`, and never re-validates." (required); `domain-73`: "…the raw constructor is private or unavailable; downstream code receives an `EmailAddress` and never re-checks." (unclear)
  - debugging: `debugging-119`: "**Core principle:** Validate at EVERY layer data passes through." (required); `debugging-129`: "**Don't stop at one validation point.** Add checks at every layer." (required)
  - Cases: fixing a bug caused by an invalid value of a kind domain-modeling would give its own type, such as an email address or a directory path.
  - Reason (from the row): domain-modeling checks once, in the constructor, and forbids re-checks downstream; defense-in-depth adds a check at every layer the value passes. Both aim to make the bug impossible (`debugging-120`: "Make the bug structurally impossible."), by different means. `domain-73` is in the on-demand `principles.md`.
- Related: C60.

**C30. debugging keeps a fix to the root cause; clean-code, build-tooling, refactor and code-quality-review add improvements to it.**

> Re-check: holds only in part. Holds only in the code-quality-review row: a finding with one correct resolution in untouched code of a touched file is fixed before commit (`cq-review-34`, `-05`), while `debugging-50` bars it from the fix. The other rows can keep improvements in a separate change, and `refactor-75` is applied only within a refactor (`refactor-76`).

- Source: 4 rows that state the same conflict, each below.
- `pairs/clean-code-vs-debugging-findings.md` row 3:
  - clean-code: `clean-code-108`: "refactor without ceremony when you see a simpler shape." (required)
  - debugging: `debugging-51`: "No bundled refactoring" (required)
  - Cases: a simpler shape noticed while implementing a bug fix.
  - Reason (from the row): clean-code's row is in the on-demand `principles.md`.
- `pairs/build-tooling-vs-debugging-findings.md` row 3:
  - build-tooling: `build-tooling-27`: "Run every step in order." (required); `build-tooling-36`: "factor out duplication" (required); `build-tooling-37`: "delete dead branches" (required); `build-tooling-109`: "If any box is unchecked, the change is not done. Either finish, or revert and re-plan." (required)
  - debugging: `debugging-50`: "No "while I'm here" improvements" (required); `debugging-51`: "No bundled refactoring" (required)
  - Cases: fixing a build or CI failure whose root cause is in the build script or workflow.
  - Reason (from the row): build-tooling's checklist asks for clean-up of the script, and its done boxes for project-wide properties (a deploy path, build gates, a tracker query); debugging limits the fix to the root cause. Running debugging first (`using-97-19`) does not settle what goes into the fix.
- `pairs/refactor-vs-debugging-findings.md` row 5:
  - refactor: `refactor-75`: "Every time you check a module out, leave it slightly cleaner than you found it: improve one variable name, split one long function, …" (required); `refactor-48`: "'I'll fix everything I see while I'm in there.' … Bounded improvement only." (required)
  - debugging: `debugging-50`: "No "while I'm here" improvements" (required); `debugging-51`: "No bundled refactoring" (required)
  - Cases: a bug fix in a module, where the Boy Scout rule adds one small improvement to the fix.
  - Reason (from the row): systematic-debugging allows no improvement beside the fix; refactor's Boy Scout rule asks for one each time a module is touched. refactor's row is in the on-demand `principles.md`, whose own agent application uses it only as a limit on a refactor (`refactor-76`); its wording reaches any change.
- `pairs/debugging-vs-cq-review-findings.md` row 1:
  - debugging: `debugging-50`: "No "while I'm here" improvements" (required); `debugging-51`: "No bundled refactoring" (required)
  - cq-review: `cq-review-34`: "Fix it when it has one correct resolution consistent with the agreed design, for example an unused parameter, a field named by its type instead of what it holds, or a duplicated error message." (required); `cq-review-62`: "… then read each touched file in full. Class-level problems, such as a class that has gathered several responsibilities or overlaps a neighbor, do not show in the diff alone." (required)
  - Cases: a bug fix that meets code-quality-review's trigger, where the reviewer reports a finding with one correct resolution in code of a touched file that the fix did not change.
  - Reason (from the row): The review runs before the fix is committed (`cq-review-05`), so its fixes go into the same change. No conflict for findings in the lines the fix wrote; the reviewer brief has touched files read in full and does not limit findings to the diff.
- Related: C58, C64, C24.

**C31. debugging's Iron Law has no exception; using-sp lets the human partner's explicit request skip a skill's workflow.**

> Re-check: holds. The Iron Law (`debugging-03`, `-07`) admits no exception, while `using-sp-26`/`-27` let the partner's explicit request set a skill's workflow aside; pushback first is possible, but a standing request breaks one of them.

- Source: `pairs/debugging-vs-using-sp-findings.md` row 4.
- debugging: `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required); `debugging-07` (as row 3)
  - as row 3: `debugging-07`: "**Don't skip when:** - Issue seems simple (simple bugs have root causes too) - You're in a hurry (rushing guarantees rework) - Manager wants it fixed NOW (systematic is faster than thrashing)" (required)
- using-sp: `using-sp-26`: "User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior." (required); `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)
- Cases: the human partner explicitly asks for a fix to be applied without the root-cause investigation.
- Reason (from the row): using-sp lets the partner's direct request override the skill. debugging's Iron Law has no exception, it lists pressure to fix "NOW" as no reason to skip, and its pressure test 3 (`test-pressure-3.md`, not an instruction row) expects the agent to push back when a tech lead says "Let's just implement the fix". No conflict when the pressure comes from someone other than the partner, or stops short of an explicit instruction.

#### using-97

**C32. using-97 and using-sp invoke a skill on a 1% match, against each skill's own non-trigger list.**

> Re-check: holds only in part. Every row turns on "invoke": the bootstraps' own lines (`using-97-37`, `using-sp-04`) read it as loading the skill and letting its lists rule it out, under which both are followed. `using-97`'s "The skill carries the checklist" and `using-sp-03` lean the other way, so the wording is ambiguous rather than contradictory.

- Source: 18 rows that state the same conflict, each below.
- Every row turns on what invoke means. Each row's reason, directly or by pointing to another row, says there is no conflict if invoking only loads the skill and lets it rule itself out (`using-97-37`, `using-sp-04`). The using-superpowers list records that choice as ambiguous content.
- `pairs/clean-code-vs-using-97-findings.md` row 3:
  - clean-code: `clean-code-12`: "do NOT invoke for … Mechanical edits — running a formatter, sorting imports, renaming a single local variable in one function" (required)
  - using-97: `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
  - Cases: a change clean-code's non-trigger list excludes but the map row does not, such as a mechanical edit or generated code.
  - Reason (from the row): No conflict if "invoke" means "load the skill and let it rule itself out", as `using-97-37` suggests ("the skill will tell you if it doesn't apply").
- `pairs/clean-code-vs-using-97-findings.md` row 4:
  - clean-code: `clean-code-08`: "do NOT invoke for … Typo fixes or one-line bug fixes where the change is obvious" (required)
  - using-97: `using-97-34`: "This change is small enough that I'll just do it." → "Small changes are exactly where the discipline pays off. Invoke." (required)
  - Cases: an obvious one-line bug fix.
  - Reason (from the row): Same caveat as row 3.
- `pairs/clean-code-vs-using-sp-findings.md` row 1:
  - clean-code: `clean-code-08`: "do NOT invoke for … Typo fixes or one-line bug fixes where the change is obvious" (required)
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)
  - Cases: a change in one of clean-code's non-trigger categories where some chance remains that the skill applies.
  - Reason (from the row): `using-sp-21` also rejects "The skill is overkill". `using-sp-04` softens it: "If it turns out wrong for the situation, you don't have to use it", so there is no conflict if "invoke" only means "load".
- `pairs/api-design-vs-using-97-findings.md` row 2:
  - api-design: `api-design-15`: "do NOT invoke for … Fixing a bug inside an existing function without changing its signature, parameters, return type, or error contract" (required); `api-design-14`: "… Adding a comment or docstring to an existing public function without changing its signature" (required)
  - using-97: `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
  - Cases: a change api-design's non-trigger list excludes but that touches a public function, such as a bug fix or a docstring inside it.
  - Reason (from the row): No conflict if "invoke" means "load the skill and let it rule itself out", as `using-97-37` suggests ("the skill will tell you if it doesn't apply").
- `pairs/api-design-vs-using-sp-findings.md` row 1:
  - api-design: `api-design-15`: "do NOT invoke for … Fixing a bug inside an existing function without changing its signature, parameters, return type, or error contract" (required), with the other non-triggers `api-design-13` to `-18`
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)
  - Cases: a change in one of api-design's non-trigger categories where some chance remains that the skill applies.
  - Reason (from the row): `using-sp-21` also rejects "The skill is overkill". `using-sp-04` softens it: "If it turns out wrong for the situation, you don't have to use it", so there is no conflict if "invoke" only means "load".
- `pairs/error-traps-vs-using-sp-findings.md` row 1:
  - error-traps: `error-traps-16`: "do NOT invoke for … Reading code without modifying it" (required)
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required); `using-sp-15`: "Let me explore the codebase first" — "Skills tell you HOW to explore. Check first." (required)
  - Cases: reading, without changing, code in one of error-traps' domains.
  - Reason (from the row): No conflict if "invoke" only means "load": `using-sp-04` says "If it turns out wrong for the situation, you don't have to use it". For changes, `error-traps-20` already invokes on any touch of a domain, which agrees with using-sp.
- `pairs/testing-vs-using-97-findings.md` row 3:
  - testing: `testing-04`: "do NOT invoke for: Running the existing test suite (`npm test`, `pytest`); Fixing a one-line broken assertion where the intent is unchanged; …" (required)
  - using-97: `using-97-05`: "If the user says "clean", "test", or "commit", invoke the matching skill." (required); `using-97-04`: "The trigger fires on user words, not on file size or task complexity. …" (required); `using-97-03`: "… even a 1% match means invoke." (required)
  - Cases: the user says "test" about running the existing suite, such as "run the tests", or asks for a one-line assertion fix whose intent is unchanged.
  - Reason (from the row): using-97 invokes on the user's word whatever the size of the change; testing-discipline excludes both. No conflict if "invoke" means "load and let the skill rule itself out", as `using-97-37` suggests.
- `pairs/testing-vs-using-sp-findings.md` row 1:
  - testing: `testing-04`: "do NOT invoke for: Running the existing test suite (`npm test`, `pytest`); Fixing a one-line broken assertion where the intent is unchanged; Adding a docstring or comment to an existing test; Reordering imports in a test file; Updating a snapshot file when the underlying intentional change is already understood" (required)
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required); `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)
  - Cases: a change in one of testing-discipline's non-trigger categories where some chance remains that the skill applies, such as a one-line assertion fix or a snapshot update.
  - Reason (from the row): No conflict if "invoke" only means "load": `using-sp-04` says "If it turns out wrong for the situation, you don't have to use it".
- `pairs/domain-vs-using-97-findings.md` row 3:
  - domain: `domain-19`: "do NOT invoke for … Defining a DTO that mirrors an existing domain type one-to-one for transport (use `api-and-interface-design`)" (required), with the other non-triggers `domain-14` to `-18`
  - using-97: `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
  - Cases: a change in one of domain-modeling's non-trigger categories that partly matches its map row, such as a transport DTO, which is a new top-level type, or a new field on a domain type.
  - Reason (from the row): No conflict if "invoke" means "load the skill and let it rule itself out", as `using-97-37` suggests.
- `pairs/domain-vs-using-sp-findings.md` row 1:
  - domain: `domain-19`: "do NOT invoke for … Defining a DTO that mirrors an existing domain type one-to-one for transport (use `api-and-interface-design`)" (required), with the other non-triggers `domain-14` to `-18`
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required); `using-sp-21`: "The skill is overkill" — "Simple things become complex. Use it." (required)
  - Cases: a change in one of domain-modeling's non-trigger categories where some chance remains that the skill applies, such as a transport DTO or a new field on a domain type.
  - Reason (from the row): No conflict if "invoke" only means "load": `using-sp-04` says "If it turns out wrong for the situation, you don't have to use it".
- `pairs/observability-vs-using-97-findings.md` row 5:
  - observability: `observability-10`: "do NOT invoke for … A one-off migration or cleanup job" (required); `observability-13`: "… An internal dev tool or debugging endpoint" (required); the other non-triggers `observability-09`, `-11`, `-12`, `-14`
  - using-97: `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
  - Cases: a change in one of observability's non-trigger categories that partly matches its map row and adds no observability call, such as a one-off migration job run in production or a debugging endpoint in a production service.
  - Reason (from the row): The first is a "background job that will run in production", the second a request handler, both named in the map row. No conflict if "invoke" means "load the skill and let it rule itself out", as `using-97-37` suggests.
- `pairs/observability-vs-using-sp-findings.md` row 1:
  - observability: `observability-09` to `-14`: "do NOT invoke for … A script that runs once locally; A one-off migration or cleanup job; A test; An early-stage MVP or prototype where the architecture is still in flux; An internal dev tool or debugging endpoint; Throwaway code expected to be replaced before reaching users" (required)
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)
  - Cases: a change in one of observability's non-trigger categories that partly matches its triggers and adds no observability call to production code, such as a one-off migration job run in production.
  - Reason (from the row): No conflict if "invoke" only means "load": `using-sp-04` says "If it turns out wrong for the situation, you don't have to use it". Where the change adds an observability call to production code, `observability-15` already invokes, which agrees with using-sp.
- `pairs/build-tooling-vs-using-97-findings.md` row 4:
  - build-tooling: `build-tooling-21`: "do NOT invoke for … Bumping a single dependency patch version because of a security advisory" (required); `build-tooling-22`: "… Editing a deployed service's runtime configuration through the platform's normal config interface" (required); `build-tooling-23` to `-25`: "… An early-stage MVP or prototype where the architecture is still in flux; An internal dev tool or one-off script whose build needs are "run this command"; Throwaway code expected to be replaced before reaching users" (required), with the other non-triggers `-17` to `-20`
  - using-97: `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
  - Cases: a change in one of build-tooling's non-trigger categories that partly matches its map row, such as a dependency patch bump, a runtime config edit on a deployed service, or a prototype's build script.
  - Reason (from the row): No conflict if "invoke" means "load the skill and let it rule itself out", as `using-97-37` suggests.
- `pairs/build-tooling-vs-using-sp-findings.md` row 1:
  - build-tooling: `build-tooling-17` to `-25`: "do NOT invoke for … Running the existing test suite or build …; Tailing a log file or reading CI output to diagnose a failure; …; Bumping a single dependency patch version because of a security advisory; …; An early-stage MVP or prototype where the architecture is still in flux; …; Throwaway code expected to be replaced before reaching users" (required)
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required); `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)
  - Cases: a change in one of build-tooling's non-trigger categories where some chance remains that the skill applies, such as a dependency patch bump or a prototype's build script.
  - Reason (from the row): No conflict if "invoke" only means "load": `using-sp-04` says "If it turns out wrong for the situation, you don't have to use it".
- `pairs/refactor-vs-using-97-findings.md` row 2:
  - refactor: `refactor-17`: "do NOT invoke for … Renaming a single local variable inside one function" (required); `refactor-19`: "do NOT invoke for … Formatting-only changes (whitespace, import order) handled by a formatter" (required)
  - using-97: `using-97-04`: "The trigger fires on user words, not on file size or task complexity. If the user says "refactor", invoke `before-you-refactor` — even for a one-line change." (required); `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required); `using-97-34`: "This change is small enough that I'll just do it." → "Small changes are exactly where the discipline pays off. Invoke." (required)
  - Cases: the user calls a change on refactor's non-trigger list a refactor or a clean-up, such as "refactor this variable name" for one local, or "clean up the imports".
  - Reason (from the row): No conflict if "invoke" means "load and let the skill rule itself out", as `using-97-37` suggests.
- `pairs/refactor-vs-using-sp-findings.md` row 1:
  - refactor: `refactor-17`: "do NOT invoke for … Renaming a single local variable inside one function" (required); `refactor-19`: "do NOT invoke for … Formatting-only changes (whitespace, import order) handled by a formatter" (required)
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required); `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)
  - Cases: a change on refactor's non-trigger list where some chance remains that the skill applies, such as renaming one local variable.
  - Reason (from the row): No conflict if "invoke" only means "load": `using-sp-04` says "If it turns out wrong for the situation, you don't have to use it".
- `pairs/self-review-vs-using-97-findings.md` row 2:
  - self-review: `self-review-07`: "do NOT invoke for … Single-line fixes — typo, comment, formatter-only change — where there is no review surface" (required); `self-review-09`: "do NOT invoke for … Routine save points during a long task where you are not yet claiming completion" (required); `self-review-10`: "do NOT invoke for … Reverts and mechanical undo operations" (required)
  - using-97: `using-97-05`: "If the user says "clean", "test", or "commit", invoke the matching skill." (required); `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
  - Cases: the user says "commit" for a typo fix, a routine save point or a revert.
  - Reason (from the row): using-97 invokes on the word, whatever the change; self-review excludes these. No conflict if "invoke" means "load the skill and let it rule itself out", as `using-97-37` suggests ("the skill will tell you if it doesn't apply").
- `pairs/self-review-vs-using-sp-findings.md` row 1:
  - self-review: `self-review-06`: "do NOT invoke for … Mid-implementation edits …" (required); `self-review-07`: "… Single-line fixes — typo, comment, formatter-only change — where there is no review surface" (required); `self-review-08`: "… Exploratory or read-only tasks …" (required); `self-review-09`: "… Routine save points during a long task where you are not yet claiming completion" (required); `self-review-10`: "… Reverts and mechanical undo operations" (required)
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required); `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it." (required)
  - Cases: a change in one of self-review's non-trigger categories where some chance remains that the skill applies, such as a typo fix or a revert.
  - Reason (from the row): No conflict if "invoke" only means "load": `using-sp-04` says "If it turns out wrong for the situation, you don't have to use it".
- Related: C69, C90.

**C33. using-97 scales discipline down for early-stage code; ten skills ask for their full discipline there.**

> Re-check: holds only in part. using-97's relaxing lines are a recommendation (`-31`) and a vague weighting (`-30`), and the required `-32` names only resilience, observability, deploy hygiene and security, so most rows let the agent follow the stricter skill without breaking a required using-97 line. The sharpest rows (observability's done boxes, `build-tooling-44`) meet the skills' own stage clauses (`observability-03`, `build-tooling-08`, `-23`), which side with using-97.

- Source: 10 rows that state the same conflict, each below.
- The using-97 side is the same in every row: match principle weight to stage and stakes (`using-97-30` to `-32`). The other side differs by skill.
- `pairs/api-design-vs-using-97-findings.md` row 5:
  - api-design: `api-design-56`: "It's an internal API — the rules don't apply." → "Internal today is exposed tomorrow, and the wrong-use bugs accumulate either way. The rules apply." (required)
  - using-97: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required); `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)
  - Cases: an internal API in an MVP, prototype, internal dev tool or one-off script whose architecture is not settled.
  - Reason (from the row): api-design has no stage-and-stakes clause of its own and rejects "internal" as a reason to relax; using-97 relaxes every 97 skill there.
- `pairs/error-traps-vs-using-97-findings.md` row 4:
  - error-traps: `error-traps-20`: "If the change touches one of these domains even slightly, **invoke anyway** — the per-domain check is short and the bugs are not." (unclear)
  - using-97: `using-97-32`: same (required)
    - "same" refers to row 3: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
  - Cases: an MVP or prototype change that touches one of error-traps' domains.
  - Reason (from the row): error-traps loads anyway, then calls itself rigid (`error-traps-02`) and the change not done while an applicable box is unchecked (`error-traps-101`), which brings production checks such as circuit breakers to unsettled code. No conflict if `error-traps-03` governs once the skill is loaded; error-traps does not say it does.
- `pairs/testing-vs-using-97-findings.md` row 7:
  - testing: `testing-01`: "This is a **rigid** skill. Run the checklist in order." (required); `testing-09` (as row 5)
    - as row 5: `testing-09`: "If a manager or your own internal voice says 'no time to test,' push back; the test is part of the change." (required)
  - using-97: `using-97-30`: "**Match principle weight to stage and stakes.**" (required); `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended); `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
  - Cases: tests for an MVP, prototype, internal dev tool or one-off script.
  - Reason (from the row): testing-discipline has no stage clause (unlike `observability-03` and `build-tooling-08`), and its rigid checklist includes an off-hours schedule, a QA hand-off and a deliberate bug on a private branch. using-97's list of production discipline ("resilience patterns, observability, deploy hygiene, security boundaries") does not name testing, so `-32` may not reach it, but `-30` and `-31` do.
- `pairs/domain-vs-using-97-findings.md` row 6:
  - domain: `domain-46`: "… If the data is large, persistent, or interconnected, it belongs in a database from the start. SQLite is fine." (required); `domain-04`: "This is a **rigid** skill. Run the decisions in order." (required)
  - using-97: `using-97-31` (as row 5); `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
    - as row 5: `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)
  - Cases: an MVP or prototype whose architecture is not settled and whose data is persistent or interconnected.
  - Reason (from the row): domain-modeling requires the database from the start and every decision in order, with no stage clause beyond small scripts; using-97 prefers the simplest thing that works there. Its list of production discipline ("resilience patterns, observability, deploy hygiene, security boundaries") does not name domain modeling, so `-32` may not reach it, but `-31` does.
- `pairs/observability-vs-using-97-findings.md` row 4:
  - observability: `observability-15`: "If the change adds an observability call to production code even slightly, **invoke anyway** …" (required); `observability-02`: "This is a **rigid** skill. …" (required); `observability-49`: "If any box that applies to your change is unchecked, you are not done. …" (required)
  - using-97: `using-97-32`: same (required)
    - "same" refers to row 3: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
  - Cases: an MVP or prototype whose architecture is unsettled, already serving users, where the change adds a log, metric or trace call.
  - Reason (from the row): observability loads anyway, and its done boxes then ask for structured logs, request ids, trace propagation and the four signals. No conflict if `observability-03` governs once the skill is loaded; observability does not say it does.
- `pairs/build-tooling-vs-using-97-findings.md` row 5:
  - build-tooling: `build-tooling-44`: "**Deploy to a realistic clean environment from week one**" (required); `build-tooling-86`: ""Deploy is trivial — we'll wire it up at the end." → … Deploy to a clean environment from week one and refactor the pipeline as you go." (required); `build-tooling-06`: "This is a **rigid** skill. Run the checklist in order." (required)
  - using-97: `using-97-32` (as row 3); `using-97-31` (as row 2)
    - as row 3: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
    - as row 2: `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)
  - Cases: setting up the build or deploy of a new project whose architecture is not yet settled.
  - Reason (from the row): build-tooling wants a deploy path before there is anything worth deploying and calls deferring it a Red Flag; using-97 counts deploy hygiene as production discipline not to bring to unsettled code. build-tooling's own non-trigger `-23` sides with using-97 (see the findings within build-tooling).
- `pairs/refactor-vs-using-97-findings.md` row 9:
  - refactor: `refactor-05`: "Run the checklist." (required); `refactor-06`: "Don't skip steps." (required); `refactor-28`: "If there are no tests, **stop and add a characterization test that pins down current behavior** before touching the code." (required)
  - using-97: `using-97-30`: "**Match principle weight to stage and stakes.**" (required); `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended); `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
  - Cases: refactoring an MVP, prototype, internal dev tool or one-off script.
  - Reason (from the row): refactor has no stage clause, and its rigid checklist asks for characterization tests, a branch, small commits and a cost estimate on any code. using-97's list of production discipline ("resilience patterns, observability, deploy hygiene, security boundaries") does not name refactoring, so `-32` may not reach it, but `-30` and `-31` do.
- `pairs/self-review-vs-using-97-findings.md` row 7:
  - self-review: `self-review-02`: "This is a **rigid** skill. Run the checklist in order." (required); `self-review-66`: "If any box is unchecked, you are not done. …" (required)
  - using-97: `using-97-30`: "**Match principle weight to stage and stakes.**" (required); `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended); `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
  - Cases: finishing an MVP, prototype, internal dev tool or one-off script.
  - Reason (from the row): self-review has no stage clause, so a one-off script still gets the paging test for its log lines (`self-review-37`) and the clean-build rule (`self-review-35`). using-97's "production discipline" ("resilience patterns, observability, deploy hygiene, security boundaries") reaches the log audit and the unsafe-pattern scan, though the scan only reports. No conflict if "weight" means emphasis rather than skipping steps.
- `pairs/recv-review-vs-using-97-findings.md` row 2:
  - recv-review: `recv-review-38`: "IF used: Then implement properly" (required)
  - using-97: `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required); `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)
  - Cases: an external reviewer asks to "implement properly" a feature that is used, where "properly" means production discipline, in a prototype or in code whose architecture is not settled.
  - Reason (from the row): recv-review's YAGNI check tests only whether the feature is used; using-97 also weighs the code's stage, and its rule 7 names resilience, observability, deploy hygiene and security boundaries as production discipline. When the reviewer is the human partner, `using-97-18` lets the request win.
- `pairs/debugging-vs-using-97-findings.md` row 4:
  - debugging: `debugging-91`: "3. Implement appropriate handling (retry, timeout, error message)" (required); `debugging-92`: "4. Add monitoring/logging for future investigation" (required); `debugging-119`: "**Core principle:** Validate at EVERY layer data passes through." (required); `debugging-123`: "### Layer 3: Environment Guards **Purpose:** Prevent dangerous operations in specific contexts" (required); `debugging-124`: "### Layer 4: Debug Instrumentation **Purpose:** Capture context for forensics" (required)
  - using-97: `using-97-30`: "**Match principle weight to stage and stakes.**" (required); `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended); `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
  - Cases: a bug in an MVP, prototype, internal dev tool or one-off script, or in code whose architecture is not settled, whose fix under debugging adds retry and timeout handling, monitoring, or checks at every layer.
  - Reason (from the row): using-97 names "resilience patterns, observability, deploy hygiene, security boundaries" as the production discipline such code does without; debugging has no stage clause. using-97's rule is written for its own principles, and debugging runs before them (`using-97-19`), so whether it reaches debugging's steps is not stated.
- Related: C37, C73, C77, C78, C79.

**C34. using-97 invokes only the more specific of two fitting skills; domain, observability and using-sp ask for both.**

> Re-check: holds only in part. `using-97-20`'s "more specific wins" reads as precedence among loaded skills, under which loading both satisfies `domain-06`, `observability-48` and `using-sp-02`/`-03`. Only `using-97-38`'s "Invoke that one" reads as one only, and `using-97-03`'s 1% rule pulls the other way inside using-97.

- Source: 3 rows that state the same conflict, each below.
- `pairs/domain-vs-using-97-findings.md` row 4:
  - domain: `domain-06`: "When the concept is exposed across a module/package/service boundary, also invoke `api-and-interface-design` …" (required)
  - using-97: `using-97-38`: "Two skills could fit; I'll just pick one." → "Priority rule 3 — more specific wins. Invoke that one." (required); `using-97-20`: "**More specific 97 skill > broader 97 skill.**" (required)
  - Cases: a new domain concept exposed across a module, package or service boundary.
  - Reason (from the row): domain-modeling asks for both skills; using-97 asks for the more specific one only and does not say which of the two that is.
- `pairs/observability-vs-using-97-findings.md` row 6:
  - observability: `observability-48`: "**Content boundaries:** no secrets, no PII, no auth tokens in logs or traces (verified against `security-and-trust-boundaries`)." (required); `observability-22`: "**Log content boundaries belong to other skills.** …" (unclear)
  - using-97: `using-97-38`: ""Two skills could fit; I'll just pick one." → "Priority rule 3 — more specific wins. Invoke that one."" (required); `using-97-20`: "**More specific 97 skill > broader 97 skill.**" (required)
  - Cases: a new log or trace field that may carry a secret, token or PII, which matches both map rows `using-97-13` and `using-97-14`.
  - Reason (from the row): observability's done box needs `security-and-trust-boundaries`' check as well as its own; using-97 asks for the more specific skill only and does not say which of the two that is. No conflict if "verified against" only means reading that skill's rule. `security-and-trust-boundaries` is not among the fifteen studied.
- `pairs/using-97-vs-using-sp-findings.md` row 11:
  - using-97: `using-97-20`: "**More specific 97 skill > broader 97 skill.**" (required); `using-97-38`: ""Two skills could fit; I'll just pick one." → "Priority rule 3 — more specific wins. Invoke that one."" (required)
  - using-sp: `using-sp-03` (as row 5); `using-sp-02` (as row 5)
    - as row 5: `using-sp-03`: "IF A SKILL APPLIES TO YOUR TASK, YOU DO NOT HAVE A CHOICE. YOU MUST USE IT. This is not negotiable. …" (required)
    - as row 5: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)
  - Cases: a change that matches two map rows, such as a refactor that also adds functions (`using-97-08`, `-07`) or a new structured log call (`using-97-12`, `-14`).
  - Reason (from the row): using-97 has the agent invoke the more specific skill; using-sp requires every skill that applies, or may apply, to be invoked. No conflict if "wins" means both load and the more specific one prevails where they differ; "Invoke that one" reads as one only.

**C35. using-97 sends debugging to error-traps and self-review, whose triggers exclude it.**

> Re-check: holds only in part. The case cannot arise in this set: systematic-debugging is installed, so `using-97-26` applies first. Where it could, `using-97-27`/`-28` point to a skill's checks or one step as a fallback rather than a full invocation, so this is a misfitting cross-reference more than two rules that cannot both be followed.

- Source: 2 rows that state the same conflict, each below.
- Both rows arise only when no systematic-debugging skill is installed; in this set it is.
- `pairs/error-traps-vs-using-97-findings.md` row 5:
  - error-traps: `error-traps-16`: "do NOT invoke for … Reading code without modifying it" (required)
  - using-97: `using-97-27`: "Otherwise fall back to `error-and-correctness-traps` for domain-specific bugs …" (required)
  - Cases: investigating a domain-specific bug by reading code, before any change, with no systematic-debugging skill available.
  - Reason (from the row): All of error-traps' triggers are "about to" write code, and it has no diagnosis steps; using-97 sends debugging to it.
- `pairs/self-review-vs-using-97-findings.md` row 6:
  - self-review: `self-review-27`: "**Suspect your own code first.** Before you blame the framework, the library, or the flaky test, assume the bug is yours." (required); `self-review-06`: "do NOT invoke for … Mid-implementation edits: this skill fires at the end of a unit of work, not in the middle of one" (required)
  - using-97: `using-97-28`: "Otherwise fall back to … `pre-commit-self-review` step 2 (suspect your own code first) for general debugging." (required)
  - Cases: general debugging in the middle of a task, with no systematic-debugging skill available.
  - Reason (from the row): using-97 sends debugging to a step of a skill that fires only at the end of a unit of work. In this set systematic-debugging is present, so `using-97-26` applies first and the case does not arise.

**C36. using-97 applies principles silently; using-sp announces each skill it uses.**

> Re-check: does not hold. `using-97-29`'s own sentence limits "silently" to author names, book titles and principle IDs, which "Using [skill] to [purpose]" (`using-sp-06`) need not contain.

- Source: `pairs/using-97-vs-using-sp-findings.md` row 13.
- using-97: `using-97-29`: "**Apply principles silently.** Do not surface source author names, book titles, or principle IDs (e.g. `97/74`, `Fowler/LongMethod`) in user-facing responses." (required)
- using-sp: `using-sp-06`: "Then announce "Using [skill] to [purpose]"" (required)
- Cases: a 97 skill invoked under using-sp's rule, if "apply principles silently" covers saying which skill is in use.
- Reason (from the row): using-sp announces every skill it invokes; using-97's heading asks for silence, while its sentence bans only author names, book titles and principle IDs, which a skill name and purpose need not contain. No conflict under that narrow reading.

**C37. using-97 lets the agent scale a skill down on its own judgment; using-sp requires following it exactly unless the partner says otherwise.**

> Re-check: holds only in part. Following each skill exactly (`using-sp-07`) breaks only using-97's recommendation (`-31`) and vague weighting (`-30`); `-32` names resilience, observability, deploy hygiene and security, not testing or refactoring. using-97 permits scaling down and using-sp requires exactness, so the stricter course satisfies both.

- Source: `pairs/using-97-vs-using-sp-findings.md` row 14.
- using-97: `using-97-30`: "**Match principle weight to stage and stakes.**" (required); `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended); `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
- using-sp: `using-sp-07`: "…and follow the skill exactly." (required); `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)
- Cases: a 97 skill with no stage clause of its own, such as testing-discipline or before-you-refactor, applied to an MVP, prototype, internal dev tool or one-off script, or to code whose architecture is not settled, without the partner saying to skip anything.
- Reason (from the row): using-97 has the agent scale a skill's principles down on its own judgment; using-sp has every skill followed exactly and its steps skipped only on the partner's explicit word. No conflict for error-traps, observability and build-tooling, whose own stage clauses (`error-traps-03`, `observability-03`, `build-tooling-08`) are part of following them exactly.
- Related: C33.

### Between a skill and a document

Under the spec's rule D3, where a skill contradicts an instruction document, the skill is the side that changes.

#### clean-code

**C38. clean-code removes duplication at the second copy; coding-quality prefers small or unstable duplication.**

> Re-check: holds only in part. `coding-quality-14` and `-70` are preferences and `clean-code-45` accepts duplication with a recorded reason, so keeping the copies with the reason recorded satisfies both. The tension is with clean-code's Red Flag (`clean-code-54`, unclear) and `-44`'s performance-only exception.

- Source: 2 rows that state the same conflict, each below.
- `pairs/clean-code-vs-coding-quality-findings.md` row 4:
  - clean-code: `clean-code-54`: "It's only duplicated twice — extracting feels premature." … "Two copies become five. The cost of extracting now is small; finding all copies of a buggy rule later is not." (unclear)
  - coding-quality: `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended)
  - Cases: a small piece of logic that exists twice.
  - Reason (from the row): clean-code lists "extracting feels premature" as a thought to reject; coding-quality gives it as a sound reason. `CLAUDE-27` makes coding-quality win.
- `pairs/clean-code-vs-coding-quality-findings.md` row 5:
  - clean-code: `clean-code-44`: "**Each piece of knowledge has one authoritative representation.** … Occasional duplication for a measured performance reason is fine; speculative duplication is not." (required)
  - coding-quality: `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)
  - Cases: duplicated logic whose shared pattern is still unstable, or whose abstraction would hide intent.
  - Reason (from the row): clean-code names measured performance as the only acceptable ground for duplication; its check (`clean-code-45`) accepts any recorded reason, which would let both hold.
- Related: C8, C95.

**C39. clean-code bans names that rely on local context; coding-quality names variables by their role in the scope.**

> Re-check: does not hold. `coding-quality-36` asks for role names rather than, say, type names, and licenses no name that needs its surrounding lines. A role name that reads correctly with the lines hidden satisfies `clean-code-34`/`-35`.

- Source: `pairs/clean-code-vs-coding-quality-findings.md` row 15.
- clean-code: `clean-code-34`: "no name relies on local context." (required)
- coding-quality: `coding-quality-36`: "Name variables by the role they play in the current scope." (required)
- Cases: a local variable whose role-in-scope name is clear only with the surrounding lines in view.
- Reason (from the row): Rests on reading "the role they play in the current scope" as allowing names that depend on that scope. clean-code's check (`clean-code-35`) reads each new name "with the surrounding lines hidden". `CLAUDE-27` makes coding-quality win on naming.

#### api-design

**C40. api-design keeps same-shaped code apart until it is one concept; coding-quality forbids duplicated logic between methods.**

> Re-check: holds only in part. coding-quality's own `-14` and `-70` allow the duplicate `api-design-50` keeps, so the document read whole permits both. The clash is only with `coding-quality-27` (unclear) read alone.

- Source: `pairs/api-design-vs-coding-quality-findings.md` row 7.
- api-design: `api-design-50`: "These two call sites do the same four lines — extract a shared helper." → "Same shape today, different pressures tomorrow. Localize until a real shared concept emerges and earns a name." (required)
- coding-quality: `coding-quality-27`: "[No two classes should have …] and no two methods duplicate or overlapping logic." (unclear)
- Cases: two methods with the same few lines whose contexts are not yet shown to be one concept.
- Reason (from the row): coding-quality pulls both ways: its rows 14 and 70 side with api-design (row 6). `CLAUDE-27` makes coding-quality win but does not say which of its rows.
- Related: C8, C95.

**C41. api-design calls logic in a service over plain records an anti-pattern; coding-quality allows records and relaxes its rules for data-oriented code.**

> Re-check: holds only in part. `coding-quality-04` and `-01` permit records and relax for data-oriented code but do not require a service over records, so grouping each record's rules with its type (an impl block or the type's own module) meets `api-design-29` without forcing classes. The clash is only where a service over several records is the codebase's convention.

- Source: `pairs/api-design-vs-coding-quality-findings.md` row 14.
- api-design: `api-design-29`: "Anti-pattern: an `OrderManager` / `OrderService` that holds all the logic while `Order`, `Customer`, and `Item` are records." (required)
- coding-quality: `coding-quality-04`: "Do not force classes when simpler structures such as enums, structs or records or others are the more natural fit." (required); `coding-quality-01`: "When coding other types of applications, such as scripts, data pipelines, framework glue, or codebases built around functional or data-oriented patterns, adjust them." (required)
- Cases: domain data that the codebase models as plain records with the rules in separate functions or services, as in functional or data-oriented code.
- Reason (from the row): api-design has no style or paradigm exception; coding-quality relaxes its object-oriented rules there and forbids forcing classes. In object-oriented code coding-quality sides with api-design (row 3). `CLAUDE-27` makes coding-quality win on code structure.

#### testing

**C42. testing wants only the asserted answer to pass; coding-quality allows a justified tolerance.**

> Re-check: holds only in part. testing is silent on approximate values and `testing-50`/`-76` target checks that admit wrong answers; a concrete expected value within a justified tolerance satisfies them and `coding-quality-84`.

- Source: `pairs/testing-vs-coding-quality-findings.md` row 5.
- testing: `testing-50` (as row 4); `testing-76`: "Concrete examples cut the knot — input `[3,1,4,1,5,9]`, expected `[1,1,3,4,5,9]`, no other answer satisfies the assertion." (unclear)
  - as row 4: `testing-50`: "Same length, all elements in range — that's enough for a sort test." → "Use a concrete input/output pair so the only correct answer is the one in the assertion." (required)
- coding-quality: `coding-quality-84`: "use a justified tolerance for approximate values." (required)
- Cases: an expected value that is approximate, such as a floating-point result.
- Reason (from the row): testing-discipline asks that only the asserted answer pass and never mentions a tolerance; coding-quality admits a justified range. `CLAUDE-27` may make coding-quality win (see the testing vs CLAUDE file).
- Related: C12.

**C43. testing requires one context, action and result per test; coding-quality allows an end-to-end test with several checked steps.**

> Re-check: holds only in part. `coding-quality-77` permits the multi-step end-to-end test but does not require it, so separate tests with repeated setup satisfy both. Permit against forbid, at the cost of the slow setup coding-quality wants to spare.

- Source: `pairs/testing-vs-coding-quality-findings.md` row 9.
- testing: `testing-15`: "Make three parts visible in this order: the context/preconditions, the call into the system, the expected result." (required); `testing-65`: done when: "Context, action, and expected result are visible as three readable sections; scaffolding is behind named helpers." (required)
- coding-quality: `coding-quality-77`: "The one exception is an end-to-end test that follows one user workflow through several checked steps, when each step needs the state the previous one left and setting that state up again would be slow." (required); `coding-quality-78`: "Its name describes the workflow, and every step it names is carried out and checked." (required)
- Cases: an end-to-end test that follows one workflow through several checked steps, each needing the state the last one left.
- Reason (from the row): coding-quality permits such a test to avoid slow repeated setup; testing-discipline's required three sections and done box reject a test with several act-and-check steps. Only its recommended "with the Act section being one line if possible" (`testing-88`) leaves room.

#### domain

**C44. domain names a type as the domain expert does; coding-quality prefixes interface names with I.**

> Re-check: holds only in part. `domain-24` targets invented programmer terms (its examples are `UserDataObject`, `BookingManager`), and its done box (`domain-54`) asks only for a term a domain expert would recognize, which `IPolicy` keeps. It conflicts only if "that's the type name" is read as barring any prefix; `coding-quality-32` is unclear strength.

- Source: `pairs/domain-vs-coding-quality-findings.md` row 1.
- domain: `domain-24`: "**Name the concept the way the domain expert names it.** If the user says "trader", "portfolio", "booking", "policy" — that's the type name." (required)
- coding-quality: `coding-quality-32`: "Interface names should start with "I". E.g. IAppSurface, not AppSurface." (unclear)
- Cases: a domain concept declared as an interface, such as a policy.
- Reason (from the row): domain-modeling makes the domain word the type name (`Policy`); coding-quality asks for `IPolicy`. domain-modeling's done box (`domain-54`) asks only for "a term a domain expert would recognize", which `IPolicy` may meet. `CLAUDE-27` gives naming to coding-quality.
- Related: C96.

**C45. domain unifies a second, slightly different definition now; coding-quality prefers duplication while the shape is unstable.**

> Re-check: holds only in part. `coding-quality-70` and `-14` are preferences and `coding-quality-26` sides with domain, so unifying satisfies `domain-48` without breaking a required coding-quality line.

- Source: `pairs/domain-vs-coding-quality-findings.md` row 5.
- domain: `domain-48`: "I'll add another `BookingDataObject` next to the existing `Booking` — they're slightly different." → "Two competing definitions of the same domain concept guarantee they will drift. Unify first, then add." (required)
- coding-quality: `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended); `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended)
- Cases: a second, slightly different definition of a domain concept while the shape the two share is still changing.
- Reason (from the row): coding-quality would keep the two apart for now; domain-modeling makes one type serve both. coding-quality pulls both ways: `coding-quality-26` sides with domain-modeling (row 4). `CLAUDE-27` makes coding-quality win on responsibility boundaries but does not say which of its rows.
- Related: C8.

**C46. domain models variants as a union that callers match on; coding-quality prefers polymorphism over branching on kind.**

> Re-check: holds only in part. `coding-quality-09` is a preference that `-01` relaxes in data-oriented code, and a sealed hierarchy with behavior on each variant satisfies it and `domain-52`/`-71`. The clash is only where callers must read variant-only data by matching.

- Source: `pairs/domain-vs-coding-quality-findings.md` row 7.
- domain: `domain-52`: "I'll add a `bannedReason` nullable field that's only set when `status == banned`." → "… Use a discriminated union; let the compiler refuse the impossible state." (required); `domain-71`: "… drop them in favor of the sum type." (required)
- coding-quality: `coding-quality-09`: "Prefer interfaces and capability-based polymorphism over logic that branches on type or kind - the behavior should live on the owning abstraction instead." (recommended)
- Cases: callers that read variant-only data, such as a banned user's reason, from a state modeled as a discriminated union.
- Reason (from the row): Reading a variant's data means matching on its kind, which coding-quality steers away from. A sealed class hierarchy with behavior on each variant meets both where the behavior can move onto the variants. `coding-quality-01` relaxes coding-quality's rules in codebases "built around functional or data-oriented patterns", where such unions are usual.
- Related: C10.

#### build-tooling

**C47. build-tooling reaches for Unix tools first; CLAUDE prefers PowerShell for ordinary text work on Windows.**

> Re-check: holds only in part. `build-tooling-76` sets composable one-liners against custom scripts and heavy platforms, and `build-tooling-151` calls it a first-reach heuristic, so a PowerShell one-liner meets its aim while following `CLAUDE-83`. Only the letter "Unix toolchest" is crossed, both sides are preferences, and build-tooling fires only when the task is build or tooling work.

- Source: `pairs/build-tooling-vs-CLAUDE-findings.md` row 1.
- build-tooling: `build-tooling-76`: "**Reach for the Unix toolchest before reaching for a custom script or a heavyweight platform.**" (required); `build-tooling-92`: ""I'll write a Python script for this one-line text munge." → A `grep | awk | sort -u` pipeline does it now and works on every project. …" (required)
- CLAUDE: `CLAUDE-83`: "Prefer PowerShell for ordinary file, text, and process operations unless the task specifically requires Bash, WSL, Git Bash, or another Unix-style toolchain." (recommended); `CLAUDE-85`: "Do not assume shell features, quoting rules, pipes, or multiline input forms transfer between shells." (required)
- Cases: an ordinary text-processing task on Windows.
- Reason (from the row): build-tooling's first reach is `grep`, `sed` and `awk`, which it says work everywhere; CLAUDE prefers PowerShell there, and a preference for the Unix tools is not a task that "specifically requires" them. CLAUDE wins under `using-97-18` and `using-sp-26`. build-tooling's `principles.md` calls its rule a "first-reach heuristic" (`build-tooling-151`).
- Related: C93.

**C48. build-tooling puts each external tool behind an interface; coding-quality forbids abstractions that do not earn their cost.**

> Re-check: holds only in part. `build-tooling-104` accepts "a stated reason that isolation is not warranted", so skipping the wrapper with that reason satisfies `coding-quality-13` and build-tooling's definition of done. Only step 5's unqualified wording (`build-tooling-54`) is crossed.

- Source: `pairs/build-tooling-vs-coding-quality-findings.md` row 1.
- build-tooling: `build-tooling-54`: "isolate each external tool behind an internal interface so it can be swapped later with bounded pain." (required)
- coding-quality: `coding-quality-13`: "Avoid over-engineering and abstractions that do not earn their cost." (required)
- Cases: adopting an external library when no swap is planned and the wrapper would earn nothing but swappability.
- Reason (from the row): `build-tooling-104` accepts "a stated reason that isolation is not warranted", which narrows the conflict; `-54` itself has no exception. `CLAUDE-27` gives `coding-quality.md` precedence on code structure.
- Related: C2.

**C49. build-tooling factors out duplication in build code; coding-quality prefers small or unstable duplication.**

> Re-check: holds only in part. `coding-quality-14` only says small duplication is "often better", and `coding-quality-01` asks its rules to be adjusted for scripts, so build code is at the edge of its reach. A clash remains only for still-unstable duplication, where `coding-quality-70` (recommended) keeps it and `build-tooling-36` factors it out.

- Source: `pairs/build-tooling-vs-coding-quality-findings.md` row 3.
- build-tooling: `build-tooling-36`: "factor out duplication" (required)
- coding-quality: `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended); `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)
- Cases: small or still-unstable duplication in build scripts or CI workflows.
- Reason (from the row): build-tooling names no case where duplication should stay. `coding-quality-01` asks its rules to be adjusted for scripts, so how far they reach build code is open.
- Related: C8.

**C50. build-tooling and self-review change the lint or warning policy for a whole class; coding-quality disables a rule one line at a time.**

> G6 check: holds only in part. build-tooling's tuning need not turn a rule off project-wide, so both can be followed by disabling one line at a time.

> Re-check: holds only in part. `build-tooling-73` asks for tuning to the project's noise tolerance, which rule options or per-line disables (`coding-quality-74`) can meet without turning a rule off project-wide. `self-review-80` does ask for a class-wide policy change, but it is a `principles.md` distillation about compiler warnings on legacy code, and applies to test lint rules only by extension.

- Source: 2 rows that state the same conflict, each below.
- `pairs/build-tooling-vs-coding-quality-findings.md` row 5:
  - build-tooling: `build-tooling-73`: "configure it to your project's signal/noise tolerance" (required)
  - coding-quality: `coding-quality-74`: "Disable a lint rule only for one line, with a comment saying why." (required)
  - Cases: a rule of the project's test linter that is too noisy for the project.
  - Reason (from the row): build-tooling tunes the analyzer's configuration, which can turn a rule off project-wide; coding-quality allows only a disable on one line. self-review's `principles.md` sides with build-tooling ("change the team's warning policy explicitly", `self-review-80`).
- `pairs/self-review-vs-coding-quality-findings.md` row 9:
  - self-review: `self-review-80`: "If a class of warning genuinely doesn't apply …, change the team's warning policy explicitly so the suppression is visible." (unclear)
  - coding-quality: `coding-quality-74`: "Disable a lint rule only for one line, with a comment saying why." (required)
  - Cases: a test lint rule that a whole class of test code trips and that does not apply to it.
  - Reason (from the row): Both make a suppression visible, but coding-quality allows it one line at a time while self-review changes the policy for the class. self-review's row is in the on-demand `principles.md` and speaks of compiler warnings; its SKILL.md step 5 covers lint errors too (`self-review-35`).

#### refactor

**C51. refactor may keep a linear pipeline in one block; coding-quality splits a method that mixes levels.**

> Re-check: holds only in part. `refactor-90`'s "When not to" ends "Use judgement; default to extract", so it permits keeping the block whole but does not forbid a split. Splitting as `coding-quality-16` asks follows both.

- Source: `pairs/refactor-vs-coding-quality-findings.md` row 2.
- refactor: `refactor-90`: "… When not to: some genuinely linear pipelines (parsers, code generators) are easier to read as one block … Use judgement; default to extract." (recommended)
- coding-quality: `coding-quality-16` (as row 1)
  - as row 1: `coding-quality-16`: "If a method mixes workflow steps, domain rules, and low-level mechanics, split it." (required)
- Cases: a linear pipeline, such as a parser or code generator, whose one block mixes workflow steps with low-level mechanics.
- Reason (from the row): refactor leaves it whole; coding-quality splits it. coding-quality's scope note asks to adjust its rules for data pipelines (`coding-quality-01`), which covers some of these cases but not a parser inside an object-oriented system. refactor's row is in the on-demand `principles.md`.
- Related: C82.

**C52. refactor waits for a third occurrence before making a type; coding-quality looks for the missing concept before another parameter.**

> Re-check: holds only in part. `coding-quality-30` requires looking for the missing concept ("often signal"), not creating a type. Looking, finding a clump in only two places and waiting as `refactor-94` says follows both; the tension is only in spirit.

- Source: `pairs/refactor-vs-coding-quality-findings.md` row 7.
- refactor: `refactor-94`: "The clump is a missing type. … When not to: a clump that appears in exactly two places, with no behavior depending on the combination, is not yet a type — wait for the third occurrence." (required)
- coding-quality: `coding-quality-30` (as row 6)
  - as row 6: `coding-quality-30`: "More than three parameters often signal missing structure, confused ownership, or weak boundaries. Look for the missing concept before adding another parameter." (required)
- Cases: adding a parameter to a list already over three, whose fields form a group that appears in exactly two places with no behavior on it.
- Reason (from the row): coding-quality looks for the missing concept before the parameter goes in; refactor says such a group is not yet a type. refactor's `principles.md` says long parameter lists "fold into the data-clumps response" (`refactor-89`), so the wait applies to them. refactor's row is in the on-demand `principles.md`.
- Related: C19.

**C53. refactor pins current behavior, wrong values included; coding-quality treats a wrong recorded value as a bug to fix.**

> Re-check: holds only in part. `coding-quality-91` says a wrong recorded value is a bug to fix but not when; fixing it as a separate change and then pinning the corrected behavior also follows `refactor-28`, `-27` and `-13`. This is a gap: neither names the order, as the entry itself says.

- Source: `pairs/refactor-vs-coding-quality-findings.md` row 10.
- refactor: `refactor-28` (as row 9); `refactor-27`: "Confirm they pass on `main` before you change anything." (required)
  - as row 9: `refactor-28`: "If there are no tests, **stop and add a characterization test that pins down current behavior** before touching the code." (required)
- coding-quality: `coding-quality-91`: "and check each recorded value, because a wrong one is a bug to fix, not to preserve." (required)
- Cases: untested code whose current behavior, as the characterization test records it, includes a wrong value.
- Reason (from the row): refactor pins the behavior as it is and needs the test passing before the first edit; coding-quality will not preserve the wrong value, so the test either keeps the bug or fails before the refactor starts. Fixing the bug first as a separate change satisfies both; neither says so, and refactor keeps behavior changes out of a refactor (`refactor-13`, `refactor-51`).
- Related: C16.

#### self-review

**C54. self-review asks for header comments on how to use the code; CLAUDE and coding-quality allow a comment only for what the code cannot show.**

> Re-check: holds. self-review's Red Flag `self-review-55` rejects "no comments needed" and asks for a how-to-use header comment (with `-39`, `-77`). `coding-quality-50` bans that as an introductory doc block, and `CLAUDE-43` forbids it when the usage can be deduced from the code.

- Source: 3 rows that state the same conflict, each below.
- `pairs/self-review-vs-CLAUDE-findings.md` row 2:
  - self-review: `self-review-39`: "Header comments should let the next reader use the code without reading the body." (unclear); `self-review-77`: "The skill applies Evans's split — header comments for use, inline comments for intent …" (required)
  - CLAUDE: `CLAUDE-40`: "Comments are rare…" (required); `CLAUDE-43`: "Write one only when the reader needs context that cannot be deduced from the code itself, or when the implementation is deliberately hacky or counterintuitive." (required)
  - Cases: a header comment whose content can be deduced from the code, its name, signature and body.
  - Reason (from the row): self-review wants a header comment that spares the reader the body; CLAUDE allows a comment only for context the code cannot give, and a usage summary usually also narrates what the code does (`CLAUDE-45`). A header comment that records a constraint the code cannot show satisfies both.
- `pairs/self-review-vs-CLAUDE-findings.md` row 3:
  - self-review: `self-review-55`: ""The code is obvious, no comments needed." … Header comment for *how to use*, inline comment for *why*." (unclear)
  - CLAUDE: `CLAUDE-40`: "Comments are rare…" (required); `CLAUDE-43` (as row 2)
  - Cases: code that is clear without comments.
  - Reason (from the row): self-review lists "no comments needed" as a thought to stop on. Read as "always write these comments", it conflicts; read as "use each kind for its purpose", it does not.
- `pairs/self-review-vs-coding-quality-findings.md` row 1:
  - self-review: `self-review-39`: "Header comments should let the next reader use the code without reading the body." (unclear); `self-review-55`: ""The code is obvious, no comments needed." … Header comment for *how to use*, inline comment for *why*." (unclear); `self-review-77`: "The skill applies Evans's split — header comments for use, inline comments for intent …" (required)
  - coding-quality: `coding-quality-50`: "Do not emit introductory doc blocks on methods, classes, properties or enums — … This is a rule, not a preference." (required); `coding-quality-51`: "Do not comment an enum at all — neither the type nor its members, in any comment form." (required); `coding-quality-53`: "Keep a doc block only where it records something the signature cannot: a non-obvious reason or constraint." (required)
  - Cases: a header comment on a method, class, property or enum that says how to use it, beyond a non-obvious reason or constraint.
  - Reason (from the row): coding-quality allows only that, and docstrings the runtime reads (`coding-quality-55`). self-review's `principles.md` (97/16) grounds header comments in toolchains that "extract API docs from formatted header comments"; coding-quality makes a need for generated API docs a deviation to raise (`coding-quality-56`).
- Related: C5, C84.

**C55. self-review accepts a tracked shortcut; coding-quality forbids weakening an assertion or raising a timeout to pass a flaky test.**

> Re-check: holds only in part. `self-review-52` tolerates a tracked shortcut and offers "or pay it now"; it never requires taking one. Not weakening the test follows both it and `coding-quality-134`.

- Source: `pairs/self-review-vs-coding-quality-findings.md` row 7.
- self-review: `self-review-52`: ""I took a shortcut, I'll come back and fix it." … Track the debt explicitly — issue, todo, summary note — or pay it now." (required); `self-review-67`: "The discipline isn't "never take debt" — sometimes you ship — but "make the debt visible."" (unclear)
- coding-quality: `coding-quality-134`: "Do not weaken assertions or raise timeouts to make a flaky test pass." (required)
- Cases: the shortcut is a weakened assertion or a raised timeout that gets a flaky test passing.
- Reason (from the row): self-review accepts the shortcut once it is tracked; coding-quality forbids it.
- Related: C26.

**C56. self-review hands back or pauses when a box is unchecked; PLANS proceeds to the next milestone without asking.**

> Re-check: holds only in part. `PLANS-07` forbids asking for "next steps", not handing back named gaps; `PLANS-08` presumes a finished milestone; and the agent can finish most of the boxes in `self-review-66` itself. A clash remains only for a box the agent cannot finish, which is a blocked milestone, a case PLANS does not address.

- Source: `pairs/self-review-vs-PLANS-findings.md` row 2.
- self-review: `self-review-66`: "If any box is unchecked, you are not done. Either finish the review, or hand back with the gaps named explicitly." (required); `self-review-86`: "… naming the unease explicitly and pausing the commit, rather than shipping a change you already feel uncertain about." (required); `self-review-44`: "Do not commit a change you are uneasy about because you are tired." (required)
- PLANS: `PLANS-07`: "When executing an ExecPlan, do not ask the user for "next steps."" (required); `PLANS-08`: "Proceed to the next milestone." (required)
- Cases: executing an ExecPlan, at a milestone end where self-review runs and leaves a box unchecked or the agent uneasy.
- Reason (from the row): self-review hands back to the user or pauses; PLANS moves on to the next milestone. No conflict when the agent can finish the review itself.
- Related: C59.

#### debugging

**C57. debugging requires a failing test before every fix; CLAUDE takes manual QA in the app as the evidence where tests cannot reach.**

> Re-check: holds only in part. `debugging-44` and `-45` ask for the simplest reproduction, automated only "if possible", and `CLAUDE-61` does not rule out a test, so a manual reproduction plus manual QA in the app can satisfy both. What remains is the wording of the Red Flag `debugging-64` for a bug no test or script can reproduce, a case where `debugging-46` has no route of its own.

- Source: `pairs/debugging-vs-CLAUDE-findings.md` row 3.
- debugging: `debugging-46` (as row 2); `debugging-64`: "If you catch yourself thinking: … - "Skip the test, I'll manually verify" … **ALL of these mean: STOP. Return to Phase 1.**" (required)
  - as row 2: `debugging-46`: "MUST have before fixing" (required)
- CLAUDE: `CLAUDE-61`: "If the goal involves perceived UX, real app behavior, performance, media playback, layout, or other behavior not fully covered by tests, perform targeted manual QA in the actual app…" (required)
- Cases: a bug that no automated test or one-off script can reproduce, such as perceived UX, media playback or layout on a real display.
- Reason (from the row): debugging requires a failing test before the fix and treats manual verification in its place as a red flag; CLAUDE takes manual QA in the actual app as the evidence for such behavior. Where a test can reproduce the bug, both are followed: the test first, then the manual check.

**C58. debugging allows nothing in a fix beyond the root cause; CLAUDE makes trimming verbose comments part of any change.**

> Re-check: holds. `debugging-50` keeps "while I'm here" improvements, such as trimming verbose comments, out of the fix. `CLAUDE-46` makes that trimming part of the same change, not follow-up work.

- Source: `pairs/debugging-vs-CLAUDE-findings.md` row 6.
- debugging: `debugging-50`: "No "while I'm here" improvements" (required); `debugging-51`: "No bundled refactoring" (required)
- CLAUDE: `CLAUDE-46`: "When touching existing code that carries verbose comments, trimming or deleting them is part of the change." (required)
- Cases: a bug fix in code that carries verbose comments.
- Reason (from the row): CLAUDE makes the trimming part of the fix; debugging allows nothing in the fix beyond the root cause.
- Related: C30.

**C59. debugging stops for a discussion after three failed fixes; PLANS proceeds without asking.**

> Re-check: holds only in part. An architecture discussion (`debugging-60`) is not a request for "next steps" (`PLANS-07`), and `PLANS-08` presumes a finished milestone. PLANS says nothing about a blocked milestone, so this is a gap, as the entry's own reason concedes.

- Source: `pairs/debugging-vs-PLANS-findings.md` row 1.
- debugging: `debugging-57`: "DON'T attempt Fix #4 without architectural discussion" (required); `debugging-60`: "**Discuss with your human partner before attempting more fixes**" (required)
- PLANS: `PLANS-07`: "When executing an ExecPlan, do not ask the user for "next steps."" (required); `PLANS-08`: "Proceed to the next milestone." (required)
- Cases: executing an ExecPlan, when a bug in the current milestone has resisted three fixes.
- Reason (from the row): debugging stops for a discussion with the partner; PLANS keeps going without asking. No conflict if a question about the architecture counts as a decision request rather than a request for next steps; PLANS has no clause for a blocked milestone. `debugging-41` ("Ask for help") meets PLANS in the same way.
- Related: C56.

**C60. debugging repeats the same check in each layer; coding-quality forbids duplicated logic between methods.**

> Re-check: holds only in part. `debugging-127` and `-129` ask for a check at each layer. Checks specific to each layer, or one shared validator called from every layer, meet that without the duplicated logic `coding-quality-27` (a bare "should") forbids; only the example in `defense-in-depth.md` repeats the same check.

- Source: `pairs/debugging-vs-coding-quality-findings.md` row 1.
- debugging: `debugging-119`: "**Core principle:** Validate at EVERY layer data passes through." (required); `debugging-127`: "3. **Add validation at each layer** - Entry, business, environment, debug" (required); `debugging-129`: "**Don't stop at one validation point.** Add checks at every layer." (required)
- coding-quality: `coding-quality-27`: "[No two classes should have …] and no two methods duplicate or overlapping logic." (unclear)
- Cases: fixing a bug caused by invalid data, when the same check of the same value is repeated in each layer.
- Reason (from the row): defense-in-depth's own example checks that the directory is not empty in `createProject` and again in `initializeWorkspace`. No conflict where each layer checks something the others do not, as its environment guard does. coding-quality's rule is a bare "should"; `CLAUDE-27` makes the document win on code structure.
- Related: C29.

**C61. debugging keeps a fixed, commented sleep to test timing; coding-quality allows no fixed sleep and controls the clock.**

> Re-check: holds only in part. `condition-based-waiting.md` permits a documented fixed wait for timing behavior (`debugging-131`, `-143`, `-144`) but does not require one. A controlled clock (`coding-quality-104`) follows both.

- Source: `pairs/debugging-vs-coding-quality-findings.md` row 4.
- debugging: `debugging-131`: ""Test uses setTimeout/sleep?" -> "Testing timing behavior?" [label="yes"]; "Testing timing behavior?" -> "Document WHY timeout needed" [label="yes"]; …" (required); `debugging-133`: "**Don't use when:** - Testing actual timing behavior (debounce, throttle intervals)" (required); `debugging-143`: "2. Based on known timing (not guessing)" (required); `debugging-144`: "3. Comment explaining WHY" (required)
- coding-quality: `coding-quality-100` (as row 3); `coding-quality-101`: "[Do not …] size a wait to a private constant" (required); `coding-quality-102`: "[Do not …] assume a background operation finishes within a particular interval." (required); `coding-quality-104`: "control clocks, animations, and external responses in tests that need exact timing." (required)
  - as row 3: `coding-quality-100`: "Do not use fixed sleeps" (required)
- Cases: a test of timing behavior, such as a debounce, a throttle or a tool that emits on a fixed tick.
- Reason (from the row): debugging keeps a real fixed sleep there, sized from the known interval and commented; its example waits 200 ms for two ticks of a tool that ticks every 100 ms. coding-quality allows no fixed sleep and controls the clock instead.
- Related: C94.

**C62. debugging waits on a condition after an async call; coding-quality checks the effect right after the call that promises it.**

> Re-check: holds only in part. `debugging-132` lists when condition-based waiting fits; it does not require polling after a call whose promise already marks completion. Awaiting the call and checking at once (`coding-quality-99`) follows both; debugging only fails to warn about this case.

- Source: `pairs/debugging-vs-coding-quality-findings.md` row 6.
- debugging: `debugging-132`: "**Use when:** … - Waiting for async operations to complete" (required)
- coding-quality: `coding-quality-99`: "Check an effect right after the call that promises it, before awaiting other work that could complete it." (required)
- Cases: a test of an operation whose returned promise promises the effect, such as `dispose()` resolving only after cleanup.
- Reason (from the row): A condition-based wait after the call passes even when the effect arrives after the promise has resolved, the bug coding-quality's rule is there to catch. No conflict for operations that promise nothing on completion, where polling is the only way to see the effect.

**C63. debugging adds a retry or a timeout for an external cause; coding-quality forbids raising timeouts to pass a flaky test.**

> Re-check: holds only in part. `debugging-91` does not say where the handling goes. Putting it in product code, or taking one of the three outcomes in `coding-quality-136`, follows both; the entry's case is a choice debugging permits, not one it requires.

- Source: `pairs/debugging-vs-coding-quality-findings.md` row 9.
- debugging: `debugging-91`: "3. Implement appropriate handling (retry, timeout, error message)" (required)
- coding-quality: `coding-quality-134`: "Do not weaken assertions or raise timeouts to make a flaky test pass." (required); `coding-quality-136` (as row 8)
  - as row 8: `coding-quality-136`: "then take one of three outcomes …: make it deterministic; move the timing-sensitive part to a level where timing can be controlled; or remove the test and record the coverage gap." (required)
- Cases: a flaky test whose investigation finds a timing-dependent or external cause, when the retry or longer timeout goes into the test.
- Reason (from the row): coding-quality's three outcomes include neither a retry nor a longer timeout. No conflict when the handling goes into product code.
- Related: C18.

**C64. debugging keeps refactoring out of a fix; coding-quality asks to split a mixed method or rename a changed class.**

> Re-check: holds only in part. `coding-quality-16` and `-33` do not require the split or the rename inside the fix, so doing it as a separate change after the fix (`debugging-49`: "ONE change at a time") follows both. Whether those rules reach code the fix did not write is open, as the entry says.

- Source: `pairs/debugging-vs-coding-quality-findings.md` row 13.
- debugging: `debugging-50`: "No "while I'm here" improvements" (required); `debugging-51`: "No bundled refactoring" (required)
- coding-quality: `coding-quality-16`: "If a method mixes workflow steps, domain rules, and low-level mechanics, split it." (required); `coding-quality-33`: "When a responsibility changes materially, rename the class or module to match it." (required)
- Cases: a fix inside a method that already mixes workflow steps, domain rules and low-level mechanics, or a fix at the source that materially changes a class's responsibility.
- Reason (from the row): coding-quality asks for the split or the rename; debugging keeps refactoring out of the fix. No conflict if coding-quality's rules reach only the code a change writes, which the document does not say.
- Related: C30.

#### cq-review

**C65. code-quality-review counts only interface changes that have callers and skips mechanical renames; CLAUDE counts any public interface change.**

> Re-check: holds only in part. `CLAUDE-32` says "the skill defines the full trigger", which lets the skill's lists govern. The skill's "That includes" list is open-ended and `cq-review-17` says "When still unsure, run", so reviewing a change to an interface nothing calls breaks no rule; tension remains only for a mechanical rename (skipped by `cq-review-15`), and only if CLAUDE's own list is read as binding by itself.

- Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 3.
- cq-review: `cq-review-09`: "changes a signature or public interface that has callers" (required); `cq-review-15`: "Skip … mechanical renames …" (required)
- CLAUDE: `CLAUDE-32` (as row 2)
  - as row 2: `CLAUDE-32` (as row 1), with its definition: "A change is non-trivial when it adds a class, module, or production file, changes a public interface, moves code between classes or layers, replaces an algorithm, adds a feature, or adds or rewrites tests; the skill defines the full trigger."
  - as row 1: `CLAUDE-32`: "After each non-trivial code change, run the project-local `code-quality-review` skill before reporting the change done or committing it…" (required)
- Cases: a change to a public interface that nothing calls; a mechanical rename of a public interface.
- Reason (from the row): CLAUDE counts any change to a public interface. code-quality-review counts one "that has callers" and skips mechanical renames. No conflict if "the skill defines the full trigger" makes the skill's lists, skip list included, govern. Read as "the skill adds further cases", CLAUDE's case still requires the review.
- Related: C88.

**C66. code-quality-review fixes the reviewer to the session's model and effort; CLAUDE picks the weakest model that can do the task.**

> Re-check: holds only in part. `CLAUDE-71` lets judgment-checked results "stay up", which is what `cq-review-26` requires, so the session's model and effort follow both. CLAUDE also permits a lower strong model, which code-quality-review forbids: a permission against a prohibition.

- Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 15.
- cq-review: `cq-review-26`: "Give the reviewer the same model and reasoning effort as this session." (required); `cq-review-28` (as row 14)
  - as row 14: `cq-review-28`: "Review is a judgment task; do not downgrade it." (required)
- CLAUDE: `CLAUDE-68`: "Choose the weakest model/effort that can do the task well, judging complexity rather than task type." (required)
- Cases: the orchestration posture applies and a model or effort below the session's can review the change well.
- Reason (from the row): CLAUDE chooses by the task's complexity, and lets judgment work "go to a strong model" (`CLAUDE-71`), which need not be the session's. code-quality-review fixes the reviewer to the session's model and effort. Its reason is the task type ("Review is a judgment task"), the basis CLAUDE-68 sets aside.

**C67. code-quality-review puts correctness bugs out of scope; coding-quality's review standard includes rules whose breach is a correctness bug.**

> Re-check: holds only in part. A reviewer can report the breach as a finding under `coding-quality-42` or `-69`, as `cq-review-56` asks, and can also note it under "Other", as `cq-review-69` asks. The real defect is that "Other" has no route into triage or the report, a gap rather than two instructions that collide.

- Source: `pairs/cq-review-vs-coding-quality-findings.md` row 8.
- cq-review: `cq-review-68`: "Correctness bugs are out of scope." (required); `cq-review-69`: "If you notice one anyway, list it under "Other"." (required)
- coding-quality: `coding-quality-42`: "When using callbacks and event handlers, make sure the case the callback/exception handler throws an exception is accounted for." (required); `coding-quality-43`: "One obvious thing to check is that any state is properly restored." (unclear); `coding-quality-69`: "Every exit path, including cancel, Escape, and closing by other means, must settle the result." (required)
- Cases: a change that breaks one of these rules where the breach is itself a correctness bug, such as state left unrestored after a callback throws, or a dialog whose Escape path never settles its result.
- Reason (from the row): These rules are part of the review standard (`cq-review-56`: "check the change against each one"), yet a breach of them is a correctness bug, which `cq-review-68` puts out of scope and sends to "Other". "Other" is not triaged and has no section in the report (see "Findings within this skill"). No conflict if "correctness bugs" means only bugs that no rule names.

#### using-97

**C68. using-97 fires on the user's words; CLAUDE takes the trigger from the work.**

> Re-check: holds only in part. using-97 says when its map fires (`using-97-01`, `-04`) but never forbids invoking a skill because of the work, so invoking as `CLAUDE-53` asks follows both. using-97 is silent in these cases, and `using-97-18` puts CLAUDE.md first.

- Source: `pairs/using-97-vs-CLAUDE-findings.md` row 2.
- using-97: `using-97-01` (as row 1); `using-97-04`: "The trigger fires on user words, not on file size or task complexity. …" (required)
  - as row 1: `using-97-01`: "When a user message matches a row in the Trigger Map, you MUST invoke the named skill before taking any other tool action and before writing your reply." (required)
- CLAUDE: `CLAUDE-48`: "Do not treat an execution plan as an exemption from skill use because the user asked to "execute the plan" rather than explicitly asking to write code." (required); `CLAUDE-49`: "Similarly, do not treat writing a spec as an exemption because the user did not explicitly ask to design or refactor." (required); `CLAUDE-53`: "…then use the skills triggered by the actual work being performed." (required)
- Cases: work whose request names no map row but whose content matches one, such as "execute the plan" for a milestone that adds tests, or a spec that designs a public API.
- Reason (from the row): CLAUDE takes the trigger from the work; using-97 fires when "a user message matches" and "on user words", so read literally its map stays silent in the cases CLAUDE says are not exempt. No conflict if the map rows, which describe work ("Adding a new function/class", "Designing a public API"), are matched against the work (see the findings within using-97).
- Related: C90.

**C69. using-97 and using-sp invoke a skill on a 1% match; CLAUDE applies each skill's non-trigger list to tooling as written.**

> Re-check: holds only in part. This holds only if a non-trigger list's "do NOT invoke", which `CLAUDE-47` applies as written, forbids even loading the skill. using-97's own Red Flag (`using-97-37`: "Invoke; the skill will tell you if it doesn't apply") and `using-sp-04` treat invoking as a load, after which the non-trigger list decides, and that follows both.

- Source: 2 rows that state the same conflict, each below.
- `pairs/using-97-vs-CLAUDE-findings.md` row 4:
  - using-97: `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
  - CLAUDE: `CLAUDE-47`: "Scripts, guards, CI configuration, test tooling, diagnostic verbs and one-off measurement code are code: each skill's own trigger and non-trigger lists apply to them as written, and nothing is exempt for being "just tooling"." (required)
  - Cases: tooling that a skill's non-trigger list excludes but that partly matches its map row, such as a one-off local script that adds a structured-log call (`observability-09`) or the build script of an internal dev tool (`build-tooling-24`).
  - Reason (from the row): CLAUDE applies each skill's non-trigger list to tooling as written; using-97 invokes on any 1% match. No conflict if "invoke" means "load the skill and let it rule itself out", as `using-97-37` suggests. `using-97-18` would settle it in CLAUDE's favor only if "everything below" reaches the invoke rule, which sits above it.
- `pairs/using-sp-vs-CLAUDE-findings.md` row 2:
  - using-sp: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)
  - CLAUDE: `CLAUDE-47`: "Scripts, guards, CI configuration, test tooling, diagnostic verbs and one-off measurement code are code: each skill's own trigger and non-trigger lists apply to them as written, and nothing is exempt for being "just tooling"." (required)
  - Cases: tooling code that sits on a skill's non-trigger list while some chance remains that the skill applies, such as a script that runs once locally, on observability's list as `observability-09`.
  - Reason (from the row): CLAUDE applies the non-trigger lists "as written"; using-sp invokes on a 1% chance. No conflict if "invoke" only means "load": `using-sp-04` says "If it turns out wrong for the situation, you don't have to use it". Otherwise using-sp's own `using-sp-26` puts `CLAUDE.md` first, which settles, for tooling code only, the conflicts between using-sp and the skills' non-trigger lists recorded in the skill-vs-using-sp files.
- Related: C32.

#### using-sp

**C70. using-sp invokes a skill on a 1% chance; CLAUDE runs doc-alignment on explicit request only.**

> Re-check: does not hold. Loading doc-alignment fans out nothing, and `using-sp-04` lets the agent drop a loaded skill that is wrong for the situation, which `CLAUDE-23` makes it without an explicit request. `using-sp-26` also puts CLAUDE.md first.

- Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 3.
- using-sp: `using-sp-02` (as row 2)
  - as row 2: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)
- CLAUDE: `CLAUDE-23`: "For a full audit of the existing documentation against the actual state of the repository, use the project-local `doc-alignment` skill — on explicit request only; it fans out verification agents and is expensive." (required)
- Cases: a request about the agent documentation that is not an explicit request for a full audit but leaves some chance that `doc-alignment` applies, such as "bring the agent docs up to date".
- Reason (from the row): No conflict if "invoke" only means "load": loading the skill fans out no agents, and `using-sp-04` lets the agent drop it. Otherwise `using-sp-26` puts `CLAUDE.md` first.

**C71. using-sp hands orchestration to a mid-tier subagent; CLAUDE keeps decisions and consolidation in the session.**

> Re-check: holds only in part. This holds only where subagent-driven-development is installed, which it is not in this set, and only when the partner made the cost remark rather than asking outright. When the partner asked for the nested orchestrator, the direct request plausibly governs (`using-sp-26`).

- Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 12.
- using-sp: `using-sp-28`: "When your human partner asks for it — or has said the session model is too expensive to spend on coordination — dispatch ONE orchestrator subagent on a mid-tier model with the plan path and the instruction to use superpowers:subagent-driven-development end to end." (required); `using-sp-29`: "Its final message must carry the "Rulings I made" list verbatim" (required)
- CLAUDE: `CLAUDE-66`: "When it applies, act as an orchestrator." (required); `CLAUDE-68`: "Choose the weakest model/effort that can do the task well, judging complexity rather than task type." (required); `CLAUDE-71`: "…judgment-checked results stay up or go to a strong model." (required); `CLAUDE-77`: "Keep for yourself: decisions and user interaction, cross-cutting judgment (design, naming, sense-dependent edits), consolidation, independent verification of load-bearing claims…, and small critical-path edits whose necessary context is the conversation itself." (required)
- Cases: Claude Code on a top-tier model, running a whole plan with subagent-driven development, after the partner has asked for the nested orchestrator or said the session model is too expensive for coordination.
- Reason (from the row): using-sp moves the orchestrator seat one layer down to a mid-tier model, which makes the run's rulings and dispatches implementers and reviewers itself; CLAUDE keeps decisions and consolidation in the session and sends judgment-checked work to a strong model. When the partner asked outright, the direct request plausibly settles it, but neither says so: `using-sp-26` puts `CLAUDE.md` and direct requests in one tier, and CLAUDE's orchestration section has no clause for a user's request. subagent-driven-development is not in this set, so the case arises only where it is installed.

### Inside one skill or document

For an instruction document these are reported only (spec non-goals).

#### clean-code

**C72. clean-code excludes refactoring, yet tells the agent to refactor.**

> Re-check: holds only in part. `clean-code-11` is a non-trigger that sends refactoring to before-you-refactor; it does not ban refactoring, so refactoring under that skill follows `-11` and the on-demand `-108` and `-111`. The remaining clash is "without ceremony" against before-you-refactor's checklist, a question between skills (C3, C4).

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: refactoring is excluded, yet instructed.** `clean-code-11` ("do NOT invoke for … Refactoring existing code (use `before-you-refactor` instead)") against `clean-code-108` ("refactor without ceremony when you see a simpler shape") and `clean-code-111` ("The technique for fixing bad code: switch into ruthless refactor / shift / delete mode").

- Strengths in the list: `clean-code-11` required; `clean-code-108` required; `clean-code-111` required.
- Cases: existing code met while the skill is loaded, such as a simpler shape seen in it.
- Related: C3.

#### error-traps

**C73. error-traps excludes early-stage code, then invokes anyway and applies its rigid checklist.**

> Re-check: holds only in part. `error-traps-20`'s "invoke anyway" explicitly overrides the non-triggers, which leaves `-17` to `-19` as dead text for changes that touch a domain, not as contradicted rules. Once the skill is loaded, whether the production-resilience box "applies" (`-101`) to a prototype is ambiguous, and `-03` relaxes rather than forbids, so running every applicable check follows both.

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: the early-stage exclusions against "invoke anyway" and the rigid checklist.** `error-traps-17` to `-19` exclude MVPs, prototypes, internal dev tools, one-off scripts and throwaway code; `error-traps-20` then invokes the skill whenever the change "touches one of these domains even slightly", which is every case where the exclusions would matter. Once loaded, `error-traps-02` ("This is a **rigid** skill") and `error-traps-101` ("If any box that applies to your change is unchecked, you are not done") ask for every applicable check, while `error-traps-03` and `error-traps-117` say to "prefer the simplest thing that works" there. Readings: a prototype that calls a downstream gets timeouts, breakers and bulkheads; or the skill loads and the code stays simple.

- Strengths in the list: `error-traps-17` required; `error-traps-19` required; `error-traps-20` unclear; `error-traps-02` required; `error-traps-101` required; `error-traps-03` recommended; `error-traps-117` recommended.
- Cases: an MVP, prototype, internal dev tool, one-off script or throwaway code whose change touches one of the skill's domains, such as a prototype that calls a downstream.
- Related: C33.

#### testing

**C74. testing says the TDD skill decides whether and when to test, then decides both itself.**

> G6 check: holds only in part. The "TDD decides whether and when" line is a scope claim in a section intro, and the TDD skill is not in the set; it is inaccurate rather than two colliding instructions.

> Re-check: holds only in part. The line "TDD decides *whether and when*" is a boundary description in `principles.md` that names a skill not in the set, not an instruction. `testing-09`, `-54` and `-37` can all be followed; the line is only inaccurate.

- Source: `instructions/testing-discipline.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: who decides whether and when to write a test.** `principles.md`, introducing the GOOS and xUnit principles: "Boundary with `superpowers/test-driven-development`: TDD decides *whether and when* to write a test; this skill decides *what makes the test good*." `SKILL.md` decides both: whether ("the test is part of the change", `testing-09`, `testing-54`) and when ("Write the test first where you can", `testing-37`). The TDD skill it names is not part of this skill or of the audited set.

- Strengths in the list: `testing-09` required; `testing-54` required; `testing-37` recommended.
- Cases: deciding whether or when to write a test. The TDD skill it names is not in the audited set.

#### domain

**C75. domain sends data to a database on two of three properties in one place and on one in others.**

> Re-check: holds only in part. `domain-34` gives no answer for exactly one property, so putting the data in a database, as `domain-46`, `-47` and `-66` ask, follows both. This is a gap in the wording of decision 5, not a collision.

- Source: `instructions/domain-modeling.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: how many of the three properties send data to a database.** Decision 5 (`domain-34`): "If yes to any two: it belongs in a database … If no to all three: an in-memory structure is fine." The Red Flags send data with any one of them there: `domain-46` ("If the data is large, persistent, or interconnected, it belongs in a database from the start") and `domain-47` (hand-rolled consistency between in-memory collections, i.e. interconnected data alone), as does `principles.md` (`domain-66`). For data with exactly one property, `domain-34` gives no answer and the others say database; data that is only large ("won't fit in RAM") cannot stay in memory at all.

- Strengths in the list: `domain-34` required; `domain-46` required; `domain-47` required; `domain-66` required.
- Cases: data with exactly one of the three properties (large, persistent, interconnected).
- Related: C21.

**C76. domain warns against type-system zeal yet calls its typed rules non-negotiable.**

> Re-check: holds only in part. `domain-21` sits in the language guard's passage on dynamic languages, and its one example is a small Python script; `domain-76` sets the rule for typed languages. Following `-76` in a small TypeScript script breaks nothing concrete in `-21`, whose "evangelical" is vague.

- Source: `instructions/domain-modeling.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside (cases: a small script in a typed language).** `domain-21` (repeated as `domain-69`): "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer"; `domain-76`: "In typed languages this is non-negotiable — fallible code returns `Result`, partial code returns `Option`, identifiers wear their type." The language guard softens the typed principles only for dynamic languages (`domain-20`), so for a small TypeScript or Kotlin script the guard's general warning and the "non-negotiable" rule point opposite ways.

- Strengths in the list: `domain-21` required; `domain-69` required; `domain-76` required; `domain-20` unclear.
- Cases: a small script in a typed language, as the bullet names them.
- Related: C11.

#### observability

**C77. observability calls its discipline premature in early-stage code, then invokes anyway and applies its rigid done boxes.**

> Re-check: holds only in part. `observability-15`'s "invoke anyway" explicitly overrides `-12`, and `-03` relaxes ("premature — prefer the simplest thing") rather than forbids, so meeting every applicable box (`-02`, `-49`) follows both. The open question is whether the relaxation reaches the rigid boxes, which is an ambiguity, not a forced breach.

- Source: `instructions/observability.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: the early-stage relaxation against "invoke anyway" and the rigid done boxes.** `observability-12` excludes "An early-stage MVP or prototype where the architecture is still in flux", and `observability-03` calls "structured-logging, tracing, and SLO discipline" premature there. `observability-15` invokes the skill anyway when "the change adds an observability call to production code even slightly", and then `observability-02` ("This is a **rigid** skill") and `observability-49` ("If any box that applies to your change is unchecked, you are not done") ask for every applicable box. Readings for an MVP already serving users: it gets structured logs, request ids and the four signals; or the skill loads and the code stays simple. The sentence giving `-15`'s reason also looks cut short: "— the cardinality and trace-context bugs are not."

- Strengths in the list: `observability-12` required; `observability-03` recommended; `observability-15` required; `observability-02` required; `observability-49` required.
- Cases: an MVP or prototype already serving users, where the change adds an observability call to production code.
- Related: C33.

#### build-tooling

**C78. build-tooling deploys from week one, but is not loaded in an early-stage project.**

> Re-check: holds only in part. The week-one rule (`build-tooling-44`, `-46`, `-86`) binds only when the skill is loaded, and `-23` keeps it unloaded in an early MVP, so the two apply in different situations and nothing forces a breach. The real flaw is that the rule never reaches a project that starts as an MVP.

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: deploy from week one, but not in an early-stage project.** `build-tooling-44` ("Deploy to a realistic clean environment from week one"), `build-tooling-46` ("The first deployment should happen before there is anything interesting to deploy") and the Red Flag `build-tooling-86` ("Deploy is trivial — we'll wire it up at the end") ask for a deploy path at the start of a project; the non-trigger `build-tooling-23` excludes "An early-stage MVP or prototype where the architecture is still in flux", and `build-tooling-08` prefers "the simplest thing that works" there. For a project that starts as an MVP or prototype, week one falls in the stage the skill is not loaded for. Readings: set up deployment at the start anyway; or wait until the architecture settles, which `-86` calls a Red Flag.

- Strengths in the list: `build-tooling-44` required; `build-tooling-46` unclear; `build-tooling-86` required; `build-tooling-23` required; `build-tooling-08` recommended.
- Cases: a project that starts as an MVP or prototype.
- Related: C33.

**C79. build-tooling's rigid checklist against its own early-stage clause.**

> Re-check: holds only in part. `build-tooling-08` relaxes ("prefer the simplest thing that works") rather than forbids, so running every step and box (`-06`, `-27`, `-109`) follows both. The open question is whether the relaxation reaches the rigid steps, which the skill does not say.

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: the rigid checklist against the early-stage clause.** `build-tooling-06` ("This is a **rigid** skill. Run the checklist in order"), `build-tooling-27` and `build-tooling-109` ("If any box is unchecked, the change is not done") against `build-tooling-08` ("In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works"). The clause sits in the Overview of a skill whose non-triggers (`build-tooling-23` to `-25`) already exclude those cases, so it applies only when the skill loads anyway, through `build-tooling-26` or a bootstrap's 1% rule. Readings: every step and box then binds; or `-08` relaxes them. The answer also decides whether the "should" rows of the checklist (`build-tooling-29` to `-32`, `-46`) are required.

- Strengths in the list: `build-tooling-06` required; `build-tooling-27` required; `build-tooling-109` required; `build-tooling-08` recommended; `build-tooling-23` required; `build-tooling-25` required; `build-tooling-26` required; `build-tooling-29` unclear; `build-tooling-32` unclear; `build-tooling-46` unclear.
- Cases: the skill loads anyway for an MVP, prototype, internal dev tool or one-off script, through `build-tooling-26` or a bootstrap's 1% rule.
- Related: C33.

#### refactor

**C80. refactor forbids editing until step 5, yet steps 6 and 7 are checks before the first edit.**

> Re-check: does not hold. `refactor-23` forbids editing before step 5 is satisfied but does not require editing right after it. Finishing steps 6 and 7 before the first edit, as they and `refactor-22` ask, follows every rule, and `refactor-79` ("once the checklist is satisfied") agrees.

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: when editing may start.** `refactor-23`: "Do not start editing until step 5 is satisfied." Steps 6 and 7 follow it in a list to run "in order" (`refactor-22`), and both are checks before the first edit: "Identify coupling and complexity hotspots before you cut" (`refactor-37`) and "Confirm you have access to break it safely. Are you on a branch?" (`refactor-40`). `principles.md` lets the agent start cutting "once the checklist is satisfied" (`refactor-79`). Readings: edit after step 5 and do steps 6 and 7 alongside; or finish all seven first.

- Strengths in the list: `refactor-23` required; `refactor-22` required; `refactor-37` required; `refactor-40` required; `refactor-79` unclear.
- Cases: every refactor that runs the checklist; the readings differ on whether steps 6 and 7 come before the first edit.

**C81. refactor requires a user-visible benefit, yet its own responses mostly help maintainers.**

> Re-check: holds only in part. `refactor-46` answers the thought of modernizing style, while the smell responses (`-54`, `-55`, `-57`, `-58`) answer other thoughts. Where a style-motivated refactor has only a maintainability benefit, `-46` says stop and `-74` merely permits going ahead, so stopping follows both; the wording mismatch (user-visible against maintainability-visible) is real.

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: whose benefit justifies a refactor.** The Red Flag `refactor-46` says "State the actual user-visible benefit or stop"; `principles.md` asks for "a concrete user- or maintainability-visible benefit" (`refactor-74`), and step 4 for code that is "genuinely blocking work" (`refactor-31`). The skill's own smell responses (`refactor-54` extract helpers, `refactor-55` split, `refactor-57` gather scattered code, `refactor-58` parameter object) mostly help maintainers, not users. Readings: a refactor whose only benefit is easier maintenance stops; or it goes ahead.

- Strengths in the list: `refactor-46` required; `refactor-74` required; `refactor-31` required; `refactor-54` required; `refactor-55` required; `refactor-57` required; `refactor-58` required.
- Cases: a refactor whose only benefit is easier maintenance.

**C82. refactor's Red Flags lack the exceptions its principles.md gives the same smells.**

> Re-check: holds only in part. This holds for the shotgun-surgery case (`refactor-57` moves the code, `-93` says leave it alone) and the data-clump case (`-58` extracts before the eighth parameter, `-94` waits for a third occurrence). It does not hold for the linear pipeline, where `-90` only permits keeping the block whole and says "default to extract".

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: Red Flags without the exceptions `principles.md` gives the same smells.** `refactor-57` ("Move related fields and methods together until the next instance of the change is one file") has no exception, while `refactor-93` leaves "a cross-cutting logging concern" or an independent "event-handler fan-out" alone. `refactor-54` ("Extract helpers whose names explain the *why*") has none, while `refactor-90` exempts "genuinely linear pipelines (parsers, code generators)". `refactor-58` ("Extract a class / dataclass / parameter object before adding the eighth") has none, while `refactor-94`, which long parameter lists "fold into" (`refactor-89`), waits for "the third occurrence". Readings: the exceptions bind the Red Flags too; or the loaded `SKILL.md` rules apply as written, since `principles.md` is an "on-demand reference" the agent may not open.

- Strengths in the list: `refactor-57` required; `refactor-93` required; `refactor-54` required; `refactor-90` recommended; `refactor-58` required; `refactor-94` required; `refactor-89` unclear.
- Cases: the cases the exceptions name: a cross-cutting logging concern or an independent event-handler fan-out; a genuinely linear pipeline; a clump seen in exactly two places with no behavior on it.
- Related: C51, C19.

#### self-review

**C83. self-review runs before every commit, yet excludes commits at routine save points.**

> Re-check: holds only in part. The non-trigger `self-review-09` reads as a carve-out from the commit trigger (`-04`), the usual relation between non-triggers and triggers, so skipping the review at a save-point commit follows both. What remains is `-05`'s "whichever comes first", which can be read two ways.

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside the skill** (`self-review-04`, `-05`, `-12` against `-06`, `-09`): "Run `git commit` (autonomous or otherwise)" and "Run every step before you commit" against "do NOT invoke for … Routine save points during a long task where you are not yet claiming completion"; a commit at a save point is both. `-05` ("the moment of completion, not specifically the moment of `git commit` — whichever comes first") reads two ways: run at the earlier of the two, so before any intermediate commit, or run at completion even when nothing is committed.

- Strengths in the list: `self-review-04` required; `self-review-05` required; `self-review-12` required; `self-review-06` required; `self-review-09` required.
- Cases: a commit at a routine save point during a long task.

**C84. self-review's SKILL.md and principles.md disagree on what an inline comment says.**

> Re-check: holds only in part. The `principles.md` sentence "explain what the code is *supposed* to do" describes an essay and is not a row, and `-77`'s "inline comments for intent" can be met by a comment that says why. Writing only why-comments (`self-review-40`) follows both.

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside the skill** (`self-review-40` against `principles.md` › 97/16 Distillation): SKILL.md says "Inline comments should explain *why*, not narrate *what*"; `principles.md` says inline comments "explain what the code is *supposed* to do, so the next reader can tell when the code no longer does it", and its Agent application calls them "inline comments for intent" (`-77`). A comment that states what a block is meant to do is "what" under the first and the inline comment's job under the second. The `principles.md` sentence is not a row in this list.

- Strengths in the list: `self-review-40` unclear; `self-review-77` required.
- Cases: an inline comment that states what a block is meant to do.
- Related: C54.

#### debugging

**C85. debugging's two tracing flowcharts send a dead end to opposite fixes.**

> Re-check: holds only in part. The second chart forbids fixing *just* the symptom (`debugging-111`, `-113`), so a fix at the symptom point plus the "No Root Cause" handling and monitoring (`debugging-90` to `-92`), or defense-in-depth layers, follows both charts. The remaining tension is with the absolute `debugging-01` ("Symptom fixes are failure").

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction** (`debugging-99` against `debugging-111`, `-113`, `-01`): `root-cause-tracing.md`'s first flowchart sends a trace that cannot go further to a symptom fix ("Can trace backwards?" -> "Fix at symptom point" [label="no - dead end"]); its second sends the same dead end to "NEVER fix just the symptom" ("Can trace one level up?" -> … [label="no"]), and the text says "NEVER fix just where the error appears." and "Symptom fixes are failure." SKILL.md's "No Root Cause" section (`debugging-90` to `-92`) offers a third route, handling plus monitoring, without saying whether a tracing dead end qualifies for it.

- Strengths in the list: `debugging-99` required; `debugging-111` required; `debugging-113` required; `debugging-01` required; `debugging-90` required; `debugging-92` required.
- Cases: a backward trace that reaches a dead end.

**C86. debugging allows a third fix after re-analysis in one place and rules it out in another.**

> Re-check: holds only in part. `debugging-55` and `-57` permit a third fix after re-analysis, and `-85` rules it out; not attempting it (returning to Phase 1 and questioning the pattern) follows all of them. `-85`'s own answer also speaks of "3+ failures".

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction** (`debugging-55`, `-70` against `-85`): after two failed fixes, Phase 4 says "If < 3: Return to Phase 1, re-analyze with new information", which allows a third fix after re-analysis, and the Red Flag for "One more fix attempt" (when already tried 2+) also says "Return to Phase 1". The rationalization table answers the same thought "(after 2+ failures)" with "3+ failures = architectural problem. Question pattern, don't fix again.", which rules the third fix out. `debugging-56` and `-57` put the threshold at three.

- Strengths in the list: `debugging-55` required; `debugging-70` required; `debugging-85` required; `debugging-56` required; `debugging-57` required.
- Cases: two fixes have failed and a third is being considered.
- Related: C59.

**C87. debugging's CI example prints the secret it means to hide.**

> Re-check: does not hold. The example prints the secret (a set `IDENTITY` prints "SET" followed by its value), but no instruction forbids that, so this is a defect in the example rather than two instructions that cannot both be followed. P-029 still fixes it.

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside the worked example** (SKILL.md › Phase 1 › 4, illustrating `debugging-17`, `-18`): the CI example headed "=== Secrets available in workflow: ===" is written to show only whether the secret is set, but `echo "IDENTITY: ${IDENTITY:+SET}${IDENTITY:-UNSET}"` prints "SET" followed by the value when the variable is set, because `${IDENTITY:-UNSET}` expands to the value (checked in Bash). Layer 2, `env | grep IDENTITY || echo "IDENTITY not in environment"`, prints `IDENTITY=<value>` outright. `debugging-18` ("Verify environment/config propagation") gives no caution about secrets, so the example is the only guide, and it puts the secret in the CI log unless the CI masks it.

- Strengths in the list: `debugging-17` required; `debugging-18` required.
- Cases: the example run in a CI job where the secret is set and the CI does not mask it.
- Related: C22.

#### cq-review

**C88. code-quality-review's skip list overlaps its non-trivial list.**

> Re-check: holds only in part. The skip list (`cq-review-15`) reads as a carve-out from the non-trivial list, as non-triggers do. Reading the bullets as examples of `cq-review-07`'s responsibility test also leaves both changes out, and `cq-review-17` covers doubt; the defect is that the skill does not say which list wins.

- Source: `instructions/code-quality-review.md`, "Findings within" bullets below. Two bullets that state the same conflict, one case each.
- Bullet:

  > **Contradiction inside: the skip list overlaps the non-trivial list (control flow).** `cq-review-11` counts a change that "rewrites a function's control flow"; `cq-review-15` skips "a localized fix inside one function that leaves its signature unchanged". A bug fix that rewrites one function's control flow and keeps its signature matches both. `cq-review-17` ("When still unsure, run") helps only a reader who notices the clash.

- Strengths in the list: `cq-review-11` required; `cq-review-15` required; `cq-review-17` required.
- Bullet:

  > **Contradiction inside: the skip list overlaps the non-trivial list (renames).** `cq-review-09` counts a change that "changes a signature or public interface that has callers"; `cq-review-15` skips "mechanical renames". Renaming a public method that has callers matches both.

- Strengths in the list: `cq-review-09` required; `cq-review-15` required.
- Cases: a bug fix that rewrites one function's control flow and keeps its signature (first bullet); a rename of a public method that has callers (second bullet).
- Related: C65.

#### plan-review

**C89. plan-review applies gate ordering to specs with milestones in one place and excludes it in another.**

> Re-check: holds only in part. Check 4's "(plans only)" (`plan-review-20`) is a scope label, and running gate ordering on a spec that has milestones, as `plan-review-03` has it, breaks no instruction. The text only disagrees on whether the check is required there.

- Source: `instructions/plan-review.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside the skill: where gate ordering applies.** `plan-review-03`: the `PLANS.md` rules "apply to specs as well as plans, except gate ordering, which applies only where there are milestones"; `plan-review-20`: "Gate ordering (plans only)". For a spec that has milestones, -03 includes the check and -20 leaves it out. The two agree only if "which applies only where there are milestones" is read as the reason specs are excluded, that is, if specs never have milestones, which the skill does not say.

- Strengths in the list: `plan-review-03` unclear; `plan-review-20` required.
- Cases: a spec that has milestones.

#### using-97

**C90. using-97 says size does not matter, then sets clean-code's trigger by size.**

> Re-check: holds only in part. `using-97-07`'s three-line threshold contradicts `-04`'s description of the trigger, but `-07` excludes nothing below three lines, so invoking for a small logic change follows `-07`, `-34` and `-37`. For a typo, `-07`'s explicit exclusion is the more specific rule against the general Red Flag `-34`.

- Source: `instructions/using-97.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: size does and does not matter.** `using-97-04` says the trigger fires "not on file size or task complexity", and `-34` that "Small changes are exactly where the discipline pays off"; `using-97-07` sets writing-clean-code's trigger by size and complexity: "modifying ≥3 lines of non-trivial logic (NOT typos, config, or test code)". A one- or two-line logic change, or a typo fix, is outside `-07` and pulled back in by `-34` and by the near-match rule `-37`.

- Strengths in the list: `using-97-04` required; `using-97-34` required; `using-97-07` required; `using-97-37` required.
- Cases: a one- or two-line logic change, or a typo fix.
- Related: C32.

#### using-sp

**C91. using-sp tells subagents to ignore it, then gives them a rule.**

> Re-check: holds only in part. `using-sp-01` releases a dispatched subagent from the skill, and `using-sp-47` addresses spawned children; a child that sets model and effort explicitly, as the skill it is executing asks, follows both. The clash is over whether `-47` binds at all, an inconsistency of scope rather than a forced breach.

- Source: `instructions/using-superpowers.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside the skill: subagents are told to ignore it, then addressed by it.** `using-sp-01`: "If you were dispatched as a subagent to execute a specific task, ignore this skill."; `using-sp-47`: "Every `spawn_agent` you issue — including when you are yourself a spawned child running a fan-out — sets `model` AND `reasoning_effort` explicitly". A spawned child running a fan-out was dispatched for a task, so -01 has it ignore the rule that -47 addresses to it. Readings: -01 sets aside only the skill-check rules of `SKILL.md`, and the reference files still bind subagents; or it sets aside the whole skill, and -47's clause binds a child only if it learns the rule some other way. The orchestrator of `using-sp-28`, dispatched to run a whole plan, raises the same question for the 1% rule while it dispatches implementers.

- Strengths in the list: `using-sp-01` required; `using-sp-47` required; `using-sp-28` required.
- Cases: a spawned child running a fan-out; the orchestrator dispatched under `using-sp-28`.

#### CLAUDE

**C92. CLAUDE gives two fallbacks for a missing plan-review.**

> Re-check: holds only in part. `CLAUDE-15` lets the document go to sign-off without the plan-review step, and checking it against PLANS.md yourself while saying so (`CLAUDE-55`, `-56`) breaks no part of `-15`. The narrower rule permits what the general one requires.

- Source: `instructions/claude-md.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: what to do when `plan-review` is unavailable.** `CLAUDE-15`: "If `plan-review` is unavailable, skip the review and say so in the sign-off request." `CLAUDE-55`/`-56`: "If a skill the repository expects is unavailable, say so and apply the closest repository guidance instead." `CLAUDE-06` names it "the project-local `plan-review` skill", so it is a skill the repository expects. Readings: `-15` is the narrower rule and wins, so the document goes to sign-off unreviewed; or `-56` applies as well, and the agent checks the document against the `PLANS.md` rules itself, as `CLAUDE-35` has it do against `coding-quality.md` when `code-quality-review` is missing. For the documentation skills the document gives yet another fallback, "notify the user" (`CLAUDE-24`).

- Strengths in the list: `CLAUDE-15` required; `CLAUDE-55` required; `CLAUDE-56` required; `CLAUDE-06` required; `CLAUDE-35` required; `CLAUDE-24` required.
- Cases: plan-review is unavailable when a spec or plan goes to sign-off.

**C93. CLAUDE's shell rules disagree on Windows.**

> Re-check: holds. When the active shell is Bash, `CLAUDE-81` keeps ordinary work in Bash and `-83` moves it to PowerShell. For a task Bash suits but does not require, `-84` sends it to Bash and `-83` keeps it in PowerShell.

- Source: `instructions/claude-md.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside (cases: an active shell that is Bash; a task Bash suits better but does not require): which shell to use on Windows.** `CLAUDE-81`: "On Windows, default to the active shell"; `CLAUDE-83`: "Prefer PowerShell for ordinary file, text, and process operations unless the task specifically requires Bash, WSL, Git Bash, or another Unix-style toolchain"; `CLAUDE-84`: "If a task is better suited to Bash on Windows, invoke Bash explicitly". When the active shell is Bash, as in a Git Bash terminal or a harness whose shell tool runs Bash, `-81` keeps ordinary work in Bash and `-83` moves it to PowerShell. For a task Bash suits better but does not require, `-84` runs it in Bash and `-83` keeps it in PowerShell.

- Strengths in the list: `CLAUDE-81` required; `CLAUDE-83` recommended; `CLAUDE-84` required.
- Cases: an active shell that is Bash; a task Bash suits better but does not require, as the bullet names them.
- Related: C47.

#### coding-quality

**C94. coding-quality asks a test to wait until a forbidden thing would have shown, and forbids the only wait that can do it.**

> Re-check: holds. With no event marking the moment and no control of the clock, every way to wait "until it would have been observable" (`coding-quality-96`) is a fixed or assumed interval, which `-100` to `-103` forbid. Checking at once is what `-96` rejects.

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside (cases: a negative requirement with no event that marks when the forbidden thing would have shown, in a test that cannot control the clock).** `coding-quality-96`: the test "creates the conditions in which the forbidden thing would happen, then waits until it would have been observable". `-100` to `-103`: "Do not use fixed sleeps, size a wait to a private constant, or assume a background operation finishes within a particular interval. Wait for an observable completion condition with a bounded timeout". In a passing test the forbidden thing never happens, so a wait for it can end only on its timeout: a fixed sleep whose length assumes how long the operation takes. `-104` ("control clocks, animations, and external responses in tests that need exact timing") resolves it only where the test owns the timing, which an end-to-end test across processes often does not. No conflict when an event, such as the request completing, marks the point.

- Strengths in the list: `coding-quality-96` required; `coding-quality-100` required; `coding-quality-103` required; `coding-quality-104` required.
- Cases: a negative requirement with no event that marks when the forbidden thing would have shown, in a test that cannot control the clock, as the bullet names them.
- Related: C61.

**C95. coding-quality forbids duplicated logic between methods and also prefers small or unstable duplication.**

> Re-check: does not hold. `coding-quality-70` sits under "Tradeoffs and exceptions", which makes it the stated exception to `-27` (a bare "should") in exactly the named cases. P-003's reason cites C95 for the claim that the document "pulls both ways", so that reason needs a second look.

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside (cases: two methods that share a small piece of logic whose pattern is still unstable, or whose shared form would obscure intent).** `coding-quality-27`: "[No two classes should have …] and no two methods duplicate or overlapping logic"; `-14`: "Small duplication is often better than premature generalization"; `-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." `-27` is a bare "should" and the other two are preferences, so neither side says which yields. Error messages alone are settled: `-45` forbids duplicating them.

- Strengths in the list: `coding-quality-27` unclear; `coding-quality-14` recommended; `coding-quality-70` recommended; `coding-quality-45` required.
- Cases: two methods that share a small piece of logic whose pattern is still unstable, or whose shared form would obscure intent, as the bullet names them.
- Related: C8, C38.

**C96. coding-quality requires the I prefix on interfaces and also tells code to follow framework conventions.**

> Re-check: does not hold. `coding-quality-71` and `-72`, also under "Tradeoffs and exceptions", say which yields: a local preference such as `-32` does not fight a framework convention without a clear payoff. `CLAUDE-29` says the same for the repository's guidance against framework conventions.

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside (cases: a language or framework whose own convention names interfaces without a prefix).** `-32`: "Interface names should start with "I". E.g. IAppSurface, not AppSurface."; `-71`: "Follow framework conventions unless there is a strong reason not to."; `-72`: "Local design preferences should not fight the platform without a clear payoff." The `if` layout rule carries its own exception ("Skip this where the language or its linter forbids it", `-49`); the naming rule has none, so where the platform's convention differs, the document does not say which yields.

- Strengths in the list: `coding-quality-32` unclear; `coding-quality-71` required; `coding-quality-72` recommended; `coding-quality-49` required.
- Cases: a language or framework whose own convention names interfaces without a prefix, as the bullet names them.
- Related: C44.

## Mismatched strength

37 pair rows are marked strength mismatch. Each side's strength is given as its list records it, in parentheses after the passage, and the Finding cell names the two strengths in words. 19 rows set a skill against a document, 15 of them against `coding-quality.md`. In 7 rows the reason notes that one side is in an on-demand `principles.md` (clean-code-vs-coding-quality 11; clean-code-vs-error-traps 2; clean-code-vs-refactor 15; testing-vs-self-review 3; refactor-vs-coding-quality 5; self-review-vs-CLAUDE 4; self-review-vs-coding-quality 3).

Passages that are the weaker side in more than one row: `coding-quality-02` "Prefer designs that keep behavior close to the state …" (api-design-vs-coding-quality 3, clean-code-vs-coding-quality 11, domain-vs-coding-quality 6, refactor-vs-coding-quality 5); `coding-quality-14` and `-70` on duplication (api-design-vs-coding-quality 6, refactor-vs-coding-quality 8); `coding-quality-11` on injecting interfaces (build-tooling-vs-coding-quality 2, error-traps-vs-coding-quality 3); `api-design-34` "Prefer domain-specific types" (clean-code-vs-api-design 2, api-design-vs-domain 3); `testing-37` "Write the test first where you can" (testing-vs-debugging 3, testing-vs-refactor 4); `clean-code-86` "Discourage setters" (clean-code-vs-api-design 10, clean-code-vs-coding-quality 12). `using-97-32` is the stronger side in three rows, grouped below under error-traps.

### clean-code

**S1. clean-code requires a domain type for each parameter; api-design's decision 5 only prefers one.**

- Source: `pairs/clean-code-vs-api-design-findings.md`, row 2.
- `clean-code-23`: "*Check:* every parameter that could be a domain type is one (or there's a named reason it's not — measured perf, language limitation, deferred to a tracked issue)." (required)
- `api-design-34`: "**Prefer domain-specific types to primitives.**" (recommended)
- Finding: overlap (partial: domain types instead of primitive parameters); strength mismatch (required unless a reason is named vs "Prefer")
- Reason: The mismatch is with the wording of decision 5 only; api-design's own done checklist (`api-design-67`) makes it required.

**S2. Setters that let callers break a type's rules: clean-code discourages them, api-design rejects them.**

- Source: `pairs/clean-code-vs-api-design-findings.md`, row 10.
- `clean-code-86`: "Discourage setters that let callers break invariants." (unclear)
- `api-design-49`: "I'll expose the field with a getter and setter — callers know what to do." → "You've pushed the business rule into every caller. Encapsulate the behavior on the type that owns the state." (required)
- Finding: overlap (partial: setters that let callers bypass the type's rules); strength mismatch ("Discourage" vs required)

**S3. One scripted way to run a repeated process: clean-code says "should", build-tooling requires it.**

- Source: `pairs/clean-code-vs-build-tooling-findings.md`, row 2.
- `clean-code-95`: "painful repeated processes should be standardized so there's only one way to do them." (unclear)
- `build-tooling-78`: "The deploy you click through, the report you copy-paste, the file you reformat by hand — wrap each in a script the first time you repeat it." (required)
- Finding: overlap (partial: one scripted way to do a repeated process); strength mismatch ("should" vs required)

**S4. Behavior kept with its state: clean-code requires it, coding-quality prefers it.**

- Source: `pairs/clean-code-vs-coding-quality-findings.md`, row 11.
- `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)
- Finding: overlap (partial: behavior sits with the state it governs); strength mismatch (required vs "Prefer")
- Reason: clean-code's row is in the on-demand `principles.md`.

**S5. No way for callers to break a class's invariants: clean-code discourages, coding-quality forbids.**

- Source: `pairs/clean-code-vs-coding-quality-findings.md`, row 12.
- `clean-code-86`: "Discourage setters that let callers break invariants." (unclear)
- `coding-quality-23`: "A class must not expose mutable state or mutable object references that let callers bypass its invariants." (required)
- Finding: overlap (partial: no way for callers to break a class's invariants); strength mismatch ("Discourage" vs "must not")

**S6. A small interface: clean-code recommends it, coding-quality requires it.**

- Source: `pairs/clean-code-vs-coding-quality-findings.md`, row 13.
- `clean-code-84`: "Narrow interfaces over wide ones." (recommended)
- `coding-quality-22`: "Keep APIs small, intention-revealing, and hard to call incorrectly." (required)
- Finding: overlap (partial: a small interface); strength mismatch (recommended vs required)

**S7. A domain type for a parameter: clean-code requires one unless a reason is recorded; domain-modeling says a small script keeps a `dict`.** (questioned: see Rows questioned, at the end)

- Source: `pairs/clean-code-vs-domain-findings.md`, row 5.
- `clean-code-64`: "No primitive parameter where a domain-specific type would shrink the function's input space — or there's a named reason recorded." (required)
- `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required)
- Finding: overlap (partial: when a domain type is called for); strength mismatch (required unless a reason is recorded vs not wanted in a small script)
- Reason: Both hold only if "small script" is recorded as the reason; clean-code's examples of reasons (`clean-code-23`) do not include it.

**S8. Immutable state: clean-code recommends it where it fits, domain-modeling makes it the required default.**

- Source: `pairs/clean-code-vs-domain-findings.md`, row 7.
- `clean-code-78`: "Immutability where it fits." (recommended)
- `domain-45`: "It's just a data class — five mutable fields with getters and setters." → "Default to immutable value types; reach for mutability only when the concept inherently has identity over time." (required)
- Finding: overlap (partial: prefer immutable state); strength mismatch (recommended "where it fits" vs required default)
- Reason: domain's decision 4 (`domain-32`) softens the same rule to "prefer", so its own strength is unclear.

**S9. Asking the object instead of reading its data: clean-code requires it, domain-modeling prefers it.**

- Source: `pairs/clean-code-vs-domain-findings.md`, row 10.
- `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- `domain-27`: "If the rule is "some traders cannot view some portfolios," prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended)
- Finding: overlap (partial: ask the object instead of reading its data); strength mismatch (required vs "prefer")
- Reason: domain's Red Flag `domain-49` requires the method once the same rule recurs.

**S10. Global mutable state: clean-code bans it, error-traps only says to resist the singleton.**

- Source: `pairs/clean-code-vs-error-traps-findings.md`, row 2.
- `clean-code-76`: "No modifiable globals." (required)
- `error-traps-49`: "**Resist the singleton.**" (unclear)
- Finding: overlap (partial: avoid globally shared mutable state); strength mismatch (flat ban vs "Resist")
- Reason: clean-code's row is in the on-demand `principles.md`.

**S11. Splitting a unit with two reasons to change: clean-code requires it, refactor's `principles.md` says to consider it.**

- Source: `pairs/clean-code-vs-refactor-findings.md`, row 9.
- `clean-code-57`: "Every function on this class belongs together — they all touch `Order`." … "Ask what changes for what reason; if the answers differ, split." (required)
- `refactor-88`: "this skill names the trigger to *consider* the split on existing code" (recommended)
- Finding: overlap (partial: split a unit with more than one reason to change); strength mismatch (required vs "consider")
- Reason: refactor's own Red Flag `refactor-55` says "split" without "consider".

**S12. Splitting a long function: clean-code sets a required line limit, refactor gives a default with an exception.**

- Source: `pairs/clean-code-vs-refactor-findings.md`, row 15.
- `clean-code-82`: "Keep functions short and focused — the 24-line cognitive limit hasn't moved because human cognition hasn't moved." (required)
- `refactor-90`: "The signal is not a strict line count — it is the moment a reader has to scroll … The response is **Extract Function** … When not to: some genuinely linear pipelines (parsers, code generators) are easier to read as one block … Use judgement; default to extract." (recommended)
- Finding: overlap (partial: a long function is split into named helpers); strength mismatch (required, with a line limit, vs a default with a stated exception)
- Reason: Both rows are in the on-demand `principles.md` files.

**S13. Comments say why, not what: clean-code's row is marked required, self-review says "should".** (questioned: see Rows questioned, at the end)

- Source: `pairs/clean-code-vs-self-review-findings.md`, row 1.
- `clean-code-37`: "The legitimate space is *why this approach, not what it does*." (required)
- `self-review-40`: "Inline comments should explain *why*, not narrate *what*." (unclear)
- Finding: overlap (whole); strength mismatch (required vs "should")

### api-design

**S14. A small API surface: api-design prefers it, coding-quality requires it.**

- Source: `pairs/api-design-vs-coding-quality-findings.md`, row 2.
- `api-design-93`: "When designing an interface, prefer fewer / more-powerful methods that hide complexity over many / thin methods that expose it." (recommended)
- `coding-quality-22` (as row 1)
  - (row 1) `coding-quality-22`: "Keep APIs small, intention-revealing, and hard to call incorrectly." (required)
- Finding: overlap (partial: a small API surface); strength mismatch ("prefer" vs required)
- Reason: api-design's red flag `api-design-58` states the same point as required.

**S15. Behavior kept with its state: api-design requires it, coding-quality prefers it.**

- Source: `pairs/api-design-vs-coding-quality-findings.md`, row 3.
- `api-design-27`: "**Encapsulate behavior, not just state.**" (required)
- `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)
- Finding: overlap (partial: behavior sits with the state it depends on); strength mismatch (required vs "Prefer")

**S16. Polymorphism instead of branching on type: api-design requires it, coding-quality prefers it.**

- Source: `pairs/api-design-vs-coding-quality-findings.md`, row 5.
- `api-design-43`: "**Reach for polymorphism before chains of `if`/`switch` on type tags.**" (required); `api-design-45`: "… default to polymorphism and justify the conditional." (required)
- `coding-quality-09`: "Prefer interfaces and capability-based polymorphism over logic that branches on type or kind - the behavior should live on the owning abstraction instead." (recommended)
- Finding: overlap (partial: polymorphism instead of branching on type); strength mismatch (required, with a named reason for any conditional, vs "Prefer")

**S17. Keeping duplication until a shared abstraction fits: api-design requires it, coding-quality prefers it.**

- Source: `pairs/api-design-vs-coding-quality-findings.md`, row 6.
- `api-design-33`: "Localize first; extract only when a real shared concept emerges and you can name it in the domain." (required)
- `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended); `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)
- Finding: overlap (partial: duplication stays until a shared abstraction is shown to fit); strength mismatch (required vs "Prefer" and "often better")
- Reason: api-design's test is a nameable domain concept; coding-quality's is a stable pattern and an abstraction that does not obscure intent.

**S18. Named types instead of primitives: api-design prefers them, domain-modeling requires them.**

- Source: `pairs/api-design-vs-domain-findings.md`, row 3.
- `api-design-34`: "**Prefer domain-specific types to primitives.**" (recommended)
- `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required)
- Finding: overlap (partial: primitives that stand for domain values become named types); strength mismatch ("Prefer" vs required)
- Reason: domain-modeling also covers nested maps standing in for relationships. api-design's own done checklist (`api-design-67`) makes it required for public parameters.

### error-traps

**S19. Relaxing production discipline in early-stage code: three skills say "prefer", using-97 says "Don't" (the same finding in three rows).**

- Source: `pairs/error-traps-vs-using-97-findings.md` row 3, `pairs/observability-vs-using-97-findings.md` row 3, `pairs/build-tooling-vs-using-97-findings.md` row 3. The 3 rows state the same finding.
- `pairs/error-traps-vs-using-97-findings.md`, row 3:
  - `error-traps-03`: same (recommended)
    - (row 2) `error-traps-03`: "… In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is still in flux, prefer the simplest thing that works." (recommended)
  - `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
  - Finding: overlap (partial: production discipline is relaxed for code whose architecture is not settled); strength mismatch (recommended "prefer" vs required "Don't")
- `pairs/observability-vs-using-97-findings.md`, row 3:
  - `observability-03`: same (recommended)
    - (row 2) `observability-03`: "These checks matter most when adding a request handler, RPC, or background job that will run in production with users depending on diagnosability. In MVPs, prototypes, internal dev tools, and one-off scripts, structured-logging, tracing, and SLO discipline are premature — prefer the simplest thing that works." (recommended)
  - `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
  - Finding: overlap (partial: production discipline is relaxed for code whose architecture is not settled); strength mismatch (recommended "prefer" vs required "Don't")
  - Reason: observability ties early-stage code to unsettled architecture only in its non-trigger `observability-12` ("where the architecture is still in flux").
- `pairs/build-tooling-vs-using-97-findings.md`, row 3:
  - `build-tooling-08` (as row 2)
    - (row 2) `build-tooling-08`: "In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works." (recommended)
  - `using-97-32`: "Don't retrofit production discipline onto code whose architecture isn't settled." (required)
  - Finding: overlap (partial: production discipline is relaxed for code whose architecture is not settled); strength mismatch (recommended "prefer" vs required "Don't")

**S20. Passing a dependency in, typed by an interface: error-traps requires it where a singleton would be used, coding-quality prefers it for all dependencies.**

- Source: `pairs/error-traps-vs-coding-quality-findings.md`, row 3.
- `error-traps-51`: "… everywhere else, accept the dependency through a parameter typed by interface." (required)
- `coding-quality-11`: "Prefer expressing dependencies as injection of interfaces." (recommended)
- Finding: overlap (partial: a dependency is passed in, typed by an interface); strength mismatch (required for code that uses a singleton vs "Prefer" for all dependencies)
- Reason: `CLAUDE-27` makes `coding-quality.md` win on code structure.

### testing

**S21. The failing test before the fix: testing writes it first "where you can", debugging requires it before every fix.**

- Source: `pairs/testing-vs-debugging-findings.md`, row 3.
- `testing-37`: "Write the test first where you can." (recommended)
- `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required); `debugging-46`: "MUST have before fixing" (required)
- Finding: overlap (partial: the test that shows the problem is written, and fails, before the code is changed); strength mismatch (required before every fix vs recommended "where you can")

**S22. The test before new behavior: testing writes it first "where you can", refactor requires TDD.**

- Source: `pairs/testing-vs-refactor-findings.md`, row 4.
- `testing-37`: "Write the test first where you can." (recommended)
- `refactor-61`: "Any new behavior or new edge case has a new test" (required); `refactor-62`: "(write it under TDD per `superpowers/test-driven-development`)" (required)
- Finding: overlap (partial: a test for new behavior is written before the code); strength mismatch (required "write it under TDD" vs recommended "where you can")
- Reason: before-you-refactor applies it to new behavior found during a refactor and names a skill outside this set.

**S23. Writing comments as if an outside audience reads them: testing says "should", self-review says "Never".**

- Source: `pairs/testing-vs-self-review-findings.md`, row 3.
- `testing-71`: "any text you write into code (test data, comments, log messages, dialog strings, sample database rows) should be evaluated as if it will appear in front of the most conservative customer you have." (unclear)
- `self-review-42`: "Never paste anything into a comment you would not want quoted back in a meeting." (required); `self-review-77`: "… adds the explicit warning to never commit a comment you wouldn't want quoted back at you." (required)
- Finding: overlap (partial: a comment is written as if an outside audience will read it); strength mismatch (required "Never" vs "should")
- Reason: testing-discipline's row is in the on-demand `principles.md`, reaches all text in code and pictures a conservative customer; self-review covers comments and a meeting.

### domain

**S24. One definition per concept: domain-modeling requires it, coding-quality says "should".**

- Source: `pairs/domain-vs-coding-quality-findings.md`, row 4.
- `domain-38`: "**Place the concept in one canonical location.** One file, one module, one table — not three competing definitions." (required); `domain-39`: "… stop and unify before adding a third." (required)
- `coding-quality-26`: "No two classes should have duplicate or overlapping responsibilities" (unclear)
- Finding: overlap (partial: no two definitions of one concept or responsibility); strength mismatch (required vs "should")

**S25. A recurring business rule as a method on its type: domain-modeling requires it once the rule recurs, coding-quality prefers it.**

- Source: `pairs/domain-vs-coding-quality-findings.md`, row 6.
- `domain-49`: "This rule is just a one-line `if` — no need for a domain method." → "If the same `if` recurs across the codebase representing the same business rule, it's a method on a domain type. Encapsulate it." (required); `domain-27`: "… prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended)
- `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)
- Finding: overlap (partial: a business rule lives as a method on the type whose state it reads); strength mismatch (required once the same rule recurs vs "Prefer")

**S26. Weighing alternatives: domain-modeling requires sketches, coding-quality says "Consider alternatives".**

- Source: `pairs/domain-vs-coding-quality-findings.md`, row 8.
- `domain-30`: "Sketch two or three alternatives before committing." (required); `domain-56`: "… You sketched at least one alternative shape and rejected it for a stated reason." (required)
- `coding-quality-20`: "Consider alternatives." (recommended); `coding-quality-21`: "Have a convincing rationale for each decision, so you can defend it." (required)
- Finding: overlap (partial: alternatives are weighed and the choice has a stated reason); strength mismatch (required sketches vs recommended "Consider alternatives")
- Reason: coding-quality speaks of each feature's layer, class and method boundaries; domain-modeling of the shape of a domain concept.

**S27. The simplest data shape in a small script: domain-modeling states it as required, using-97 prefers it.**

- Source: `pairs/domain-vs-using-97-findings.md`, row 5.
- `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required)
- `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)
- Finding: overlap (partial: in a small or one-off script the simplest data shape wins over the skill's discipline); strength mismatch (required "is the right answer" vs recommended "prefer")
- Reason: using-97 also relaxes MVPs, prototypes and dev tools, which domain-modeling does not.

### observability

*observability vs using-97, row 3, is grouped under error-traps above.*

### build-tooling

*build-tooling vs using-97, row 3, is grouped under error-traps above.*

**S28. An external tool behind an interface the project owns: build-tooling requires it, coding-quality-11 prefers it.**

> G6 check: holds only in part. The overlap is thin (swappable tool wrappers vs how class dependencies are injected), and coding-quality-12 next to it is required.

- Source: `pairs/build-tooling-vs-coding-quality-findings.md`, row 2.
- `build-tooling-54` (as row 1)
  - (row 1) `build-tooling-54`: "isolate each external tool behind an internal interface so it can be swapped later with bounded pain." (required)
- `coding-quality-11`: "Prefer expressing dependencies as injection of interfaces." (recommended); `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required)
- Finding: overlap (partial: an external dependency is reached through an interface the project owns); strength mismatch (required "isolate" vs recommended "Prefer" in `coding-quality-11`)
- Reason: The reasons differ: swapping the tool later, against mocking it in tests.

### refactor

**S29. Moving a method to the state it uses: refactor requires it, coding-quality prefers it.**

- Source: `pairs/refactor-vs-coding-quality-findings.md`, row 5.
- `refactor-92`: "A method on `A` that calls `b.x()`, `b.y()`, `b.z()` and barely touches `A`'s own state is on the wrong type. … The response is **Move Method** …" (required)
- `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)
- Finding: overlap (partial: behavior sits with the state it uses); strength mismatch (required "Move Method" vs recommended "Prefer")
- Reason: refactor's row is in the on-demand `principles.md`.

**S30. Waiting before abstracting a repeated pattern: refactor requires a third occurrence, coding-quality prefers duplication.**

- Source: `pairs/refactor-vs-coding-quality-findings.md`, row 8.
- `refactor-94` (as row 7)
  - (row 7) `refactor-94`: "The clump is a missing type. … When not to: a clump that appears in exactly two places, with no behavior depending on the combination, is not yet a type — wait for the third occurrence." (required)
- `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended); `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)
- Finding: overlap (partial: a pattern seen only twice is not yet made a shared abstraction); strength mismatch (required "wait for the third occurrence" vs recommended "often better" and "Prefer")
- Reason: refactor gives a count; coding-quality a judgment on how settled the pattern is.

### self-review

**S31. Comments do not narrate what the code does: self-review says "should", CLAUDE says "Do not".**

- Source: `pairs/self-review-vs-CLAUDE-findings.md`, row 1.
- `self-review-40`: "Inline comments should explain *why*, not narrate *what*." (unclear)
- `CLAUDE-45`: "Do not narrate what the code does, why a change is correct, or where a value came from." (required)
- Finding: overlap (partial: a comment does not narrate what the code does); strength mismatch (required "Do not" vs "should")
- Reason: CLAUDE also bans two kinds of "why" (why a change is correct, where a value came from) that self-review's "explain *why*" would let through.

**S32. Comments kept few and short: self-review says "should", CLAUDE sets required limits.**

- Source: `pairs/self-review-vs-CLAUDE-findings.md`, row 4.
- `self-review-76`: "Comments can also go too far — they should clarify, not bury the code." (unclear)
- `CLAUDE-40`: "Comments are rare…" (required); `CLAUDE-42`: "…and at most two short sentences." (required)
- Finding: overlap (partial: comments stay few and short enough not to bury the code); strength mismatch (required vs "should")
- Reason: CLAUDE sets the limits; self-review's row, in the on-demand `principles.md`, sets none.

**S33. Code a new reader understands without help: self-review requires it at completion, coding-quality prefers it.**

- Source: `pairs/self-review-vs-coding-quality-findings.md`, row 3.
- `self-review-14`: "… rename, comment, or restructure until the diff explains itself." (required); `self-review-84`: "a hard problem deserves code that makes the solution look easy." (unclear)
- `coding-quality-38`: "Prefer code that a reader can understand quickly over clever compactness." (recommended)
- Finding: overlap (partial: code is shaped so a new reader understands it without help); strength mismatch (required "until the diff explains itself" vs recommended "Prefer")
- Reason: self-review's `-84` is in the on-demand `principles.md`; its required form is the completion check `-14`.

### debugging

**S34. An automated test as proof of a fix: debugging says "if possible", CLAUDE requires it when tests can prove the goal.**

- Source: `pairs/debugging-vs-CLAUDE-findings.md`, row 4.
- `debugging-45`: "Automated test if possible - One-off test script if no framework" (recommended)
- `CLAUDE-59`: "Use automated verification when unit, integration, or e2e tests can directly prove the goal." (required)
- Finding: overlap (partial: an automated test is used where one can prove the fix); strength mismatch (required vs recommended "if possible")
- Reason: "If possible" and "when tests can directly prove the goal" set nearly the same condition; the mismatch is in the wording. debugging's fallback, a one-off script when there is no test framework, has no counterpart in CLAUDE.

### plan-review

**S35. A superseded decision leaves the decisions table: plan-review says "must not remain", PLANS states it plainly.** (questioned: see Rows questioned, at the end)

- Source: `pairs/plan-review-vs-PLANS-findings.md`, row 6.
- `plan-review-19`: "A superseded decision must not remain in the decisions table." (required)
- `PLANS-12`: "A superseded decision leaves the `Decision Log` and becomes a line in `Rejected alternatives`." (unclear)
- Finding: overlap (partial: a superseded decision leaves the decisions table); strength mismatch (required "must not remain" vs unclear "leaves")
- Reason: PLANS also says where it goes; plan-review's rule only removes it, though its rule for rejected designs (`plan-review-18`) points the same way. PLANS states the rule for executing a plan; plan-review checks it at review time, in specs too.

### Within one skill

*Two "Ambiguous content" bullets also give one rule at two strengths inside one skill: api-design bullet 6 ("the same rule at two strengths") and build-tooling bullet 8 ("the commit rules at two strengths"). They are under Ambiguous content.*

#### refactor

**S36. refactor's SRP split is required in a Red Flag and only to be considered in `principles.md`.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 7, **Strength mismatch inside: the SRP split.**

> The Red Flag `refactor-55` says "if you can't without 'and also,' split" (required); `principles.md` says "decide whether to split" (`refactor-87`) and that "this skill names the trigger to *consider* the split on existing code" (`refactor-88`, recommended).

#### debugging

**S37. Defense-in-depth is an option in one flowchart and a fixed step in another file. The source labels this "Contradiction in strength".**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 5, **Contradiction in strength**

> (`debugging-100`, `-95` against `-112`, `-119`, `-129`): defense-in-depth is a "BETTER: Also add" option in `root-cause-tracing.md`'s first flowchart (recommended) and an "available" technique in SKILL.md (unclear), but a fixed step in the same file's Key Principle flowchart ("Fix at source" -> "Add validation at each layer") and required in `defense-in-depth.md` ("Validate at EVERY layer data passes through"; "Don't stop at one validation point. Add checks at every layer.").

### Documents (reported only)

None.

## Ambiguous content

115 "Findings within" bullets: instructions a careful reader could follow in two ways. Each bullet names its readings. The "what to do when a step cannot be met" finding appears in five skills and is grouped once, under api-design.

### clean-code

**A1. When to try deleting a line: only when code misbehaves, or on every hunk.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 5, **Ambiguous content: when to try deleting a line.**

> `clean-code-15` ties it to code that misbehaves ("The reflex when code misbehaves is to add … Try the opposite — delete a line and see what breaks"). The check `clean-code-17` asks for it on every hunk ("you tried deleting at least one line you initially wrote on this hunk"). Readings: only when the code misbehaves, or always.

**A2. How long a function may be: ten lines or twenty-four.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 6, **Ambiguous content: how long a function may be.**

> `clean-code-18` ("chunks — a single line up to under ten") speaks of sections to reason about; `clean-code-68` says methods of "five to ten lines, even when that feels extreme"; `clean-code-82` gives "the 24-line cognitive limit"; `clean-code-121` says "avoid hundred-line blocks". A reader can take the limit as ten lines or as twenty-four.

**A3. Which reasons excuse a primitive parameter, and where they are recorded.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 7, **Ambiguous content: which reasons excuse a primitive parameter.**

> `clean-code-23` lists "measured perf, language limitation, deferred to a tracked issue", which reads either as the full list or as examples; `clean-code-64` says only "or there's a named reason recorded". "Named" in one and "recorded" in the other also differ, and neither says where the reason is recorded.

**A4. Which duplication is allowed: for measured performance only, or for any recorded reason.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 8, **Ambiguous content: what duplication is allowed.**

> `clean-code-44` covers "data, logic, and process" and names one exception ("Occasional duplication for a measured performance reason is fine; speculative duplication is not"). The checks `clean-code-45` and `clean-code-65` cover only a "business rule" and accept any "named reason" or "recorded reason". Readings: only measured performance justifies a copy, or any recorded reason does. `clean-code-54` rejects the thought "extracting feels premature" but states only consequences, so whether a second copy must be extracted is also open.

**A5. A comment can pass one of the two comment tests and fail the other.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 9, **Ambiguous content: two tests for a comment.**

> `clean-code-42` requires that "every comment in the hunk explains *why*, not *what*"; `clean-code-36` and `clean-code-63` require that it "says something the code cannot say". A comment stating a fact the code cannot show but that is not a reason (a unit, an outside constraint) passes the second test and fails the first.

**A6. Whether the naming rule covers local variables.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 10, **Ambiguous content: which names the naming rule covers.**

> The trigger `clean-code-03` is "Name a new entity that other code will reference", and `clean-code-12` excludes "renaming a single local variable in one function". The rule and checks cover every name: `clean-code-34` ("no name relies on local context"), `clean-code-35` ("every new name"), `clean-code-61` ("No new name in the diff"). Whether a local variable's name must read correctly "with the surrounding lines hidden" is not settled.

### api-design

**A7. Which "internal" code api-design's rules cover.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 4, **Ambiguous content: which "internal" code the rules cover.**

> `api-design-56` answers "It's an internal API — the rules don't apply" with "The rules apply", while the non-triggers exclude "a private/local function whose only callers live in the same file" (`api-design-13`) and "an internal helper called only from one place" (`api-design-18`). Readings: "internal" means non-exported code used across files (consistent with `api-design-12`), or any internal code (which the non-triggers then contradict).

**A8. When a step cannot be met: stop and ask the user, or start over without asking (the same finding in five skills).**

- Source: 5 "Findings within" bullets that state the same finding, one per skill.
- `instructions/api-and-interface-design.md`, bullet 5, **Ambiguous content: what to do when a decision cannot be met.**

  > `api-design-04`: "If you can't satisfy one, stop and tell the user what's blocking you"; `api-design-73`: "If any box is unchecked, you are not done. Either finish, or revert and re-plan." Readings: stop and hand the problem to the user, or revert and re-plan without asking.

- `instructions/testing-discipline.md`, bullet 9, **Ambiguous content: what to do when a step cannot be met.**

  > `testing-02`: "If you can't satisfy a step, stop and tell the user what's blocking you"; `testing-70`: "If any box is unchecked, the test is not done. Either finish, or delete it and start over." Readings: stop and ask the user; or delete the test and start over without asking.

- `instructions/domain-modeling.md`, bullet 8, **Ambiguous content: what to do when a decision cannot be met.**

  > `domain-05`: "If you can't satisfy one, stop and tell the user what's blocking you"; `domain-60`: "If any box is unchecked, you are not done. Either finish, or revert and re-plan." Readings: stop and hand the problem to the user, or revert and re-plan without asking.

- `instructions/build-deploy-and-tooling.md`, bullet 6, **Ambiguous content: what to do when a step cannot be met.**

  > `build-tooling-07`: "If you can't satisfy a step, stop and tell the user what's blocking you"; `build-tooling-109`: "If any box is unchecked, the change is not done. Either finish, or revert and re-plan." Readings: stop and hand the problem to the user, or revert and re-plan without asking.

- `instructions/before-you-refactor.md`, bullet 10, **Ambiguous content: what to do when a step or box cannot be met.**

  > `refactor-07`: "If you can't satisfy a step, stop and tell the user what's blocking you"; `refactor-67`: "If any box is unchecked, you are not done. Either finish, or revert and re-plan." Readings: stop and ask the user; or revert and re-plan without asking.

**A9. The same api-design rule appears at two strengths.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 6, **Ambiguous content: the same rule at two strengths.**

> `api-design-34` "**Prefer** domain-specific types to primitives" (recommended) against the done box `api-design-67` "No public parameter is a primitive where a domain type would close a class of bugs" (required); `api-design-24` "Where you can, eliminate the error condition" (recommended) against `api-design-94` "Design APIs so error conditions cannot arise" and the Red Flag `api-design-55` (required); `api-design-93` "prefer fewer / more-powerful methods" (recommended) against the Red Flag `api-design-58` "Make the module deep" (required). Readings: a preference the agent may weigh, or a requirement the done checklist and Red Flags enforce.

**A10. Fewer, deeper methods or more, precise words.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 7, **Ambiguous content: fewer methods or more words.**

> `api-design-93` and `api-design-58` ask for "fewer, more-powerful methods"; `api-design-40` splits a meaning-flipping flag into "two well-named methods, or a small composable vocabulary", and `principles.md` (97/19) says "Vocabularies prefer many small precise words over one overloaded one". For a method with a mode flag, one reading keeps a single deeper method, the other splits it.

**A11. Whether a runtime state check satisfies the state rule.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 8, **Ambiguous content: whether a runtime guard satisfies the state rule.**

> `api-design-37` allows "check the current state at the start of every operation that depends on it" as an alternative to state types, but `api-design-38` says "Method signatures should reflect what's actually callable" and the done box `api-design-65` wants common mistakes "awkward or impossible at the type level". A guard leaves every method callable in every state. Readings: guards are enough, or state types are required.

**A12. Whether a sketched caller test is enough.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 9, **Ambiguous content: whether a caller test must exist.**

> `api-design-41` ("write tests of *code that calls* your API") and `api-design-53` ("Write a test of a *caller* before you decide what to seal") ask for a test; the done box `api-design-70` accepts "You wrote (or sketched) a test of a *caller*". Readings: a sketch is enough, or a real test must be written.

**A13. Which reasons justify a conditional on type tags.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 10, **Ambiguous content: which reasons justify a type-tag conditional.**

> `api-design-45` and the done box `api-design-71` let a conditional stand when it is "genuinely simpler" and the reason is named; the Red Flag `api-design-54` rejects "it's only three cases" and restarts the decisions. A small, closed set of cases is the usual reason a conditional is simpler, so the reader cannot tell which reasons count.

**A14. What the Hyrum's Law row asks.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 11, **Ambiguous content: the Hyrum's Law row.**

> `api-design-63` rebuts "internals can change freely" with "Reason about the new API as if its current observable behavior were private." Readings: keep observable behavior to a minimum, as if it had to stay hidden; or treat every observable behavior as part of the contract, which is what the rebuttal needs but which "private" does not say. `principles.md` repeats the wording.

### error-traps

**A15. Whether the production-resilience checks apply outside production.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 5, **Ambiguous content: whether the production-resilience checks apply outside production.**

> `error-traps-52` says only that "These checks matter most in production code", while the done boxes `error-traps-96` to `-100` require "every remote call has an explicit timeout", breakers, bulkheads, bounded queues and fail-fast with no scope. Code that is neither production nor on the excluded list, such as a CLI or a batch job, can be read either way.

**A16. Whether telling the user about unexplained "magic" is enough.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 6, **Ambiguous content: what to do about unexplained "magic".**

> The heading `error-traps-30` says "**Don't rely on unexplained magic.**", but its body `error-traps-31` allows relying on it once it is surfaced "in your summary to the user before shipping". The Red Flag `error-traps-67` asks to "Find the person who knows or document it now", and the done box `error-traps-84` asks for "a named owner or a documented restart path". Readings: telling the user is enough; or the change is not done until an owner or a restart path is recorded. `error-traps-108` widens "magic" to "the framework behavior the agent has not actually confirmed", which would put every unverified assumption in the summary.

**A17. Whether logging an error and continuing counts as swallowing it.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 7, **Ambiguous content: whether logging and continuing counts as swallowing.**

> `error-traps-66` accepts "Log, rethrow, or surface the error — never swallow", and the done box `error-traps-83` asks only for "no empty catches". `error-traps-27` rejects a wrapper that "swallows every exception and returns `null`", and `error-traps-104` asks to "expose every potentially-erroneous condition in your interfaces, so callers can't forget". A catch that logs and returns a default passes the first two and fails the last two.

**A18. Whether to retry a call the server cannot take twice.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 8, **Ambiguous content: retrying against a server that is not idempotent.**

> `error-traps-43` says "idempotency on the server side is what makes retry safe at all" and the Red Flag `error-traps-71` says "require idempotency on the server"; the done box `error-traps-91` asks only for "backoff, jitter, and a ceiling". Readings: do not retry a call the server cannot take twice; or retry it with backoff.

**A19. Whether the loop rule covers any loop or only hot loops.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 9, **Ambiguous content: any loop or only hot loops.**

> The heading of `error-traps-46` is "**Don't recompute invariants inside loops.**"; its body, the Red Flag `error-traps-73` and the done box `error-traps-93` say "hot loops". "Hot" is not defined.

**A20. Whether a data-structure choice must be measured.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 10, **Ambiguous content: whether a data-structure choice must be measured.**

> `error-traps-45` and the done box `error-traps-92` ask only that the structure match the access pattern; the Red Flag `error-traps-74` adds "confirm with measurement", and `error-traps-94` requires "perf claims are measured, not reasoned". `error-traps-116` then allows the "bad" algorithm when "n is bounded and tiny", the reasoning `error-traps-74` rejects ("n won't get that big"), with no bound on "tiny".

**A21. What justifies a singleton.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 11, **Ambiguous content: what justifies a singleton.**

> `SKILL.md` allows one "If you genuinely need one instance" (`error-traps-50`); `principles.md` restricts it to "classes that genuinely cannot be instantiated more than once" (`error-traps-114`); the done box asks that it be "justified, narrowly scoped" (`error-traps-95`). Needing one instance and being unable to have two are different bars.

**A22. Which downstreams are "critical".**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 12, **Ambiguous content: which downstreams are "critical".**

> `error-traps-56` and the done box `error-traps-97` require a circuit breaker for "critical downstreams" without defining the word; the Red Flag `error-traps-77` applies it to any downstream that is "flaky".

### testing

**A23. Which steps a test repair runs.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 2, **Ambiguous content: which steps a repair runs.**

> The checklist is for a new test (`testing-06`: "Run every step in order when writing a new test"); "Writing or repairing a test: the steps" adds its six steps "in addition to the checklist above" (the section that opens with `testing-31`). Readings: a repair runs both lists, including the done box's deliberate bug and customer-safe data; or it runs only the second list, whose step 6 (`testing-44` to `testing-47`) is written for repairs.

**A24. How a test must be seen failing.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 3, **Ambiguous content: how a test must be seen failing.**

> Step 3 of the second list gives two ways: "Write the test first where you can" (`testing-37`) and, for existing code, "break the specific behavior the test names" (`testing-38`). The checklist (`testing-18`) and the done box (`testing-67`) accept one: "by introducing a deliberate bug on a private branch and reading the failure message". Readings: a test written first and seen failing is done; or every test also needs the deliberate bug. "On a private branch" can mean a git branch or, as `principles.md` puts it (`testing-82`), any "private copy of the production code".

**A25. Long test setup: hide it in a helper or reshape the production code.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 5, **Ambiguous content: long setup, hide it or reshape the code.**

> `testing-16`: "Hide trivia behind named helpers (Extract Method) so the reader sees the scenario, not the scaffolding", and `testing-87` lists "extract setup into a named fixture or factory function" as a fix. `testing-58`: "If the setup dwarfs the body, reshape the production code. Do not mock harder", and `testing-85`: "if the test setup is longer than the test body … stop — reshape the production code". Readings: move the long setup into a named helper, after which it no longer dwarfs the body; or treat it as design pressure and change the production code.

**A26. Concrete pairs only, or a full postcondition too.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 6, **Ambiguous content: concrete pairs or a full postcondition.**

> `testing-12` ("Use concrete examples.", required) and the Red Flag `testing-50` ("Use a concrete input/output pair so the only correct answer is the one in the assertion") read as a rule; the same step then only prefers a pair (`testing-13`: "Prefer a concrete example pair") over the full postcondition "as a generic checker". Readings: a complete property check (sorted and a permutation of the input) is allowed but less preferred; or only concrete pairs pass, which the done box's "a reader can check it by eye in under thirty seconds" (`testing-63`) supports.

**A27. What the QA step asks when the agent cannot reach QA.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 7, **Ambiguous content: QA collaboration inside a rigid checklist.**

> Step 6 is one of the steps to run in order for every new test (`testing-06`): "If your project has QA, share testing ideas with them *before* coding starts" (`testing-26`), accept their acceptance tests (`testing-27`) and "respond with implementation notes" (`testing-28`). Readings: the agent must reach QA, which it usually cannot, and so stops under `testing-02` ("If you can't satisfy a step, stop and tell the user what's blocking you"); or the step is met by telling the user, or lapses once coding has started.

**A28. What step 7 asks when no off-hours profile exists.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 8, **Ambiguous content: what step 7 asks when no off-hours profile exists.**

> `testing-30`: "Split the suite: a small mandatory profile on commit, the heavy profiles overnight, the multi-day matrices on weekends"; done box `testing-68`: the slow test "is scheduled in an off-hours profile". Readings: add the new slow test to an existing nightly profile; or create the profiles, a CI change the skill gives no steps for. Under the second, "Do not commit until step 7 is satisfied" (`testing-07`) blocks the commit until the CI change is made.

*Bullet 9, "what to do when a step cannot be met", is grouped under api-design above.*

**A29. How far the customer-safe text rule reaches.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 10, **Ambiguous content: how far the customer-safe rule reaches.**

> `testing-71` (`principles.md`): "any text you write into code (test data, comments, log messages, dialog strings, sample database rows) should be evaluated as if it will appear in front of the most conservative customer you have." Readings: it binds test data only, the skill's scope (`testing-19`, `testing-66`); or every string the agent writes, including production log lines and comments, although the skill loads only for test work.

### domain

**A30. Whether files and key-value stores count as a database.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 3, **Ambiguous content: files and key-value stores.**

> `domain-10` asks whether state should live "in memory, in a file, in a key-value store, or in a relational database", and `domain-67` leaves "room for non-relational stores when the access pattern genuinely doesn't fit"; the rule `domain-34` chooses only between "a database" and "an in-memory structure". Readings: a file or key-value store counts as a database for the rule; or it is a third option the rule does not cover.

**A31. How many alternative shapes to sketch.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 4, **Ambiguous content: how many alternative shapes.**

> `domain-30`: "Sketch two or three alternatives before committing"; the done box `domain-56`: "You sketched at least one alternative shape and rejected it for a stated reason." Readings: two or three candidates counting the chosen one, which one rejected alternative satisfies; or two or three besides it, which the done box does not check.

**A32. Whether decisions 6 and 7 come before the methods.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 5, **Ambiguous content: whether decisions 6 and 7 come before the methods.**

> `domain-22` says "Run every decision in order" and `domain-23` "Do not write the type's methods until decision 5 is settled"; decision 7 (`domain-39`: "If you find a parallel concept already exists under a different name, stop and unify before adding a third") can stop the new type altogether. Readings: methods may be written once decision 5 is settled, with 6 and 7 after; or all seven decisions come first, which leaves `domain-23` with nothing to add.

**A33. What may justify mutability.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 6, **Ambiguous content: what may justify mutability.**

> `domain-32` opens with "**Default to immutable value types**" and goes on "Unless the concept *intrinsically* has identity and lifetime …, prefer value types"; `domain-45` ("reach for mutability only when the concept inherently has identity over time") and the done box `domain-57` ("Mutability is a deliberate choice (this concept has identity)") name identity as the only reason. Readings: identity is the only allowed reason; or "prefer" leaves room for others, such as performance.

**A34. Whether a business rule used in one place becomes a method.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 7, **Ambiguous content: a business rule used in one place.**

> Decision 2 says "Make implicit relationships explicit as types or methods" (`domain-26`) and prefers `trader.canView(portfolio)` to a map lookup (`domain-27`); the Red Flag `domain-49` makes a rule a domain method only "If the same `if` recurs across the codebase". Readings: a rule used once may stay an inline `if`; or any rule between domain concepts becomes a method.

*Bullet 8, "what to do when a decision cannot be met", is grouped under api-design above.*

**A35. Whether rules found only in `principles.md` bind.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 10, **Ambiguous content: whether `principles.md` binds.**

> `SKILL.md` points to `principles.md` only for "long-form distillations, citations, and source links" (`domain-61`), and `principles.md` calls itself "the on-demand reference for when a deeper cut is needed". Yet it holds rules `SKILL.md` lacks, worded as binding: `domain-76` ("non-negotiable — fallible code returns `Result`, partial code returns `Option`") and `domain-73` (the raw constructor "is private or unavailable"). `SKILL.md` never mentions `Result` or `Option`. Readings: these bind only an agent that opens `principles.md`; or they bind whenever the skill applies.

### observability

**A36. Whether edited log calls must meet the checks for new ones.**

- Source: `instructions/observability.md`, "Findings within" bullet 2, **Ambiguous content: changed log calls.**

> `observability-05` triggers on "Add or change" log calls; the done box `observability-44` checks "every new log call". Readings: an existing log call the change edits must be structured and carry the request id; or only added calls must.

**A37. What the early-stage relaxation drops.**

- Source: `instructions/observability.md`, "Findings within" bullet 4, **Ambiguous content: what the early-stage relaxation drops.**

> `observability-03` names "structured-logging, tracing, and SLO discipline"; the skill has no SLO check, and metrics with their cardinality rule (`observability-28` to `-30`) are not named. Readings: "SLO discipline" means the four-signals check (`observability-31` to `-34`), so all metric work is premature in an MVP; or it names something the skill does not contain, and the metric checks still apply.

**A38. Whether log calls made outside a request need a request id.**

- Source: `instructions/observability.md`, "Findings within" bullet 5, **Ambiguous content: log calls made outside a request.**

> The Logs check and the Red Flag put the request id on "every log line emitted while handling the request" (`observability-21`) and "every log line for the request" (`observability-42`); the done box asks that "every new log call … includes the request id" (`observability-44`). Readings: only calls made while handling a request; or every new call, so a background job's or startup code's log lines need an id too.

**A39. Whether a trace id can stand in for the request id.**

- Source: `instructions/observability.md`, "Findings within" bullet 6, **Ambiguous content: a trace id in place of the request id.**

> `principles.md` asks for "a `request_id` (or `trace_id`) for correlation" (`observability-50`); `SKILL.md` asks for "the request id" (`observability-44`) and rejects leaving it to the trace (`observability-42`). Readings: a log line that carries the trace id and no request id passes; or it fails.

**A40. All four signals, or a noted gap.**

- Source: `instructions/observability.md`, "Findings within" bullet 7, **Ambiguous content: all four signals or a noted gap.**

> `observability-33` and the done box `observability-47` accept that a missing signal is noted ("or you have noted the gap"); the Red Flag `observability-41` says "Wire at least the four signals for production service code". Readings: noting the gap closes the check; or all four must be wired. `observability-34` ("Not every codebase needs all four") leaves open which code outside "service code" is exempt besides a CLI.

### build-tooling

*Bullet 2, "Ambiguous trigger and content: whose repetition counts, and when to script it", is under Ambiguous trigger.*

**A41. Which done boxes a change must meet.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 5, **Ambiguous content: which done boxes a change must meet.**

> The done list opens "A change to build/CI/deploy/tooling is done when **all** of the following are true" and conditions only two boxes (`build-tooling-104`, `-107`). Read literally, adding a formatter needs a non-production deploy path (`build-tooling-103`), a coverage floor enforced by the build (`-105`), and a bug-tracker query and issue template (`-108`), and a library with nothing to deploy can never meet `-103`. Readings: every box binds every change; or only the boxes the change bears on, which the skill does not say.

*Bullet 6, "what to do when a step cannot be met", is grouped under api-design above.*

**A42. Which tools go behind an internal interface.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 7, **Ambiguous content: which tools go behind an internal interface.**

> Step 5 says "isolate each external tool behind an internal interface" with no exception (`build-tooling-54`; `principles.md`: "every external tool gets an interface so the next person can swap it", `-118`); the done box accepts "a stated reason that isolation is not warranted" (`build-tooling-104`). The tools in scope include linters, formatters, test runners and build systems (`build-tooling-12`, `-51`), which application code never calls. Readings: only libraries the code calls are wrapped and other tools get a stated reason; or every adopted tool needs an interface or a written exemption.

**A43. The commit rules appear at two strengths.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 8, **Ambiguous content: the commit rules at two strengths.**

> Step 1 says each commit "should" isolate one logical change, explain the *why* and not break the build (`build-tooling-30` to `-32`). The Red Flag calls one change per commit with an intent-naming message "the contract" (`-94`), the done box requires a message "that explains the why" (`-100`), and `principles.md` says "never commit code that breaks the build" (`-140`) but asks of the message only "at minimum *what*, ideally also *why*" (`-139`). Readings: the why is required; or it is ideal and a message that says what changed passes.

**A44. Whether building once has exceptions.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 9, **Ambiguous content: exceptions to building once.**

> `SKILL.md` states the one-artifact rule with no exception (`build-tooling-40`, done box `-102`); `principles.md` allows "Two narrow exceptions … significantly different resource constraints across targets … and a legacy build too tangled to fix in this iteration (move incrementally)" (`build-tooling-135`) and words the rule itself with "should" (`-131`, `-132`). Readings: a tangled legacy build may keep per-environment builds for now; or the done box fails it.

**A45. Where environment configuration is versioned.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 10, **Ambiguous content: where environment configuration is versioned.**

> `build-tooling-28` and `-141` put "everything the project needs" into version control, `-141` meaning everything needed "to set up on a fresh machine"; `-152` keeps per-deploy values "never in source", `-154` rejects "config files committed to the repo with environment-specific overrides loaded by name", and `-136` says "Version environment configuration separately from code" without saying where. Readings: per-environment configuration lives under version control somewhere outside the repository; or it stays in the environment, unversioned.

**A46. Whether editing a deployed service's configuration in its platform is allowed.**

> G6 check: holds only in part. Of the cited counter-passages only build-tooling-136 supports the second reading; the others concern the CI pipeline UI and a Red Flag SKILL.md does not have.

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 11, **Ambiguous content: editing a deployed service's configuration.**

> The non-trigger `build-tooling-22` excludes "Editing a deployed service's runtime configuration through the platform's normal config interface". Against it, `-136` asks for environment configuration to be versioned, the Red Flag `-99` says UI tweaks to a pipeline "bypass review and produce config drift", and `principles.md` under 12F/V names a Red Flag "I'll edit the deployed config in place". Readings: a configuration change made in the platform's UI is fine and needs no skill; or it is unversioned drift the skill rejects.

### refactor

**A47. Whether a refactor may change behavior.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 2, **Ambiguous content: whether a refactor may change behavior.**

> `refactor-13` triggers on changes to "**shape** (not its behavior)", and `refactor-51` reads any failing test as "the refactor changed behavior". But `refactor-10` and `refactor-11` trigger on rewriting code that "feels … wrong" and on replacing an implementation with a "better" one, and the done box `refactor-61` asks that "Any new behavior or new edge case has a new test". Readings: behavior stays the same, and new behavior belongs to a separate change; or behavior may change, provided each new behavior gets a test. Under the second reading an edit that changes both shape and behavior loads the skill; under the first, `refactor-13` leaves it out.

**A48. Commits and branches when the user runs git.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 4, **Ambiguous content: commits and branches where the user runs git.**

> `refactor-34` ("many small commits"), `refactor-40` ("Can you commit incrementally?") and `refactor-64` ("Each commit on the branch keeps the tests green") speak of git commits, while `principles.md` asks for "many small changes … so each step is verifiable and revertable" (`refactor-71`). On branches, `refactor-41` says "You should never refactor directly on a shared branch" (strength unclear) and `refactor-83` that "your refactor lives on a branch". Readings: the agent commits each step on a branch of its own, creating one if needed, even in a harness where it commits only when asked (or stops under `refactor-07`); or small verified steps are enough, and only a shared branch is ruled out.

**A49. What "pass on `main`" asks.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 5, **Ambiguous content: "pass on `main`".**

> `refactor-27`: "Confirm they pass on `main` before you change anything." Readings: check out `main` and run the tests there; or run them on the current branch before the first edit. The first cannot be done where the default branch has another name, and tests the wrong code when the refactor builds on work not yet merged.

**A50. The Boy Scout rule as a duty or as a limit.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 9, **Ambiguous content: the Boy Scout rule as a duty or a limit.**

> `principles.md`: "Every time you check a module out, leave it slightly cleaner than you found it: improve one variable name, split one long function, …" (`refactor-75`, required). `SKILL.md` uses the rule only as a limit, "Bounded improvement only. Write the rest down for later" (`refactor-48`, `refactor-49`), and so does the agent application (`refactor-76`). Readings: one small improvement beyond the goal in every module touched, in any task; or only a cap on how far a refactor goes. Under the first, the improvement lies outside the goal sentence (`refactor-29`) and makes the change need "and also" (`refactor-66`).

*Bullet 10, "what to do when a step or box cannot be met", is grouped under api-design above.*

**A51. What step 2 asks when the code being restructured is test code.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 11, **Ambiguous content: step 2 when the code being restructured is test code.**

> `refactor-12` brings in restructuring "tests, fixtures, or shared helpers used in more than one place"; step 2 asks for "the tests that already cover it" (`refactor-25`) and, if there are none, "a characterization test that pins down current behavior" (`refactor-28`). Readings: the tests that use the helper are its protection and must pass unchanged before and after; or the helper needs tests of its own first.

### self-review

**A52. Whether a one-line logic fix is skipped or reviewed.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 3, **Ambiguous content**

> (`self-review-07` against `-11`): "Single-line fixes — typo, comment, formatter-only change — where there is no review surface" against "If the change is small but introduces real logic, **invoke anyway**". A one-line logic fix, such as an off-by-one, is a single-line fix if the dash list gives examples (skip), and a small change with real logic if the list is the whole category (invoke).

**A53. What "the commit is two commits" asks when the user makes the commits.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 4, **Ambiguous content**

> (`self-review-31`, `-61`, with `-05`): "the commit is two commits. Split it." Where "commits are usually initiated by the user, not the agent" (`-05`), this can mean making two commits or telling the user the change is two. The done box "The commit (or summary) can be described in one sentence with no "and also."" read literally means a task the user scoped with two parts can never be handed back in one summary; read as "the commit, or the summary when there is no commit", it binds only the change.

**A54. Whether throwing away speculative work needs the user's agreement.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 5, **Ambiguous content**

> (`self-review-32`, `-51`): "throw the speculative parts away and re-scope" can mean discarding uncommitted work on the agent's own judgment, or, under the Overview's "If you can't satisfy a step, fix it or call it out in your summary to the user" (`-03`), naming the speculative parts to the user. The skill does not say whether discarding work needs the user's agreement.

**A55. Whether every unit needs a header comment and why-comments.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 6, **Ambiguous content**

> (`self-review-39`, `-40`, `-55`): the comment rules say "should" inside a checklist the skill calls rigid, and the Red Flag answer to "The code is obvious, no comments needed" ("Header comment for *how to use*, inline comment for *why*") can mean that every unit gets a header comment and its why-comments, or only that each kind of comment, when written, does its own job.

**A56. What "Walk, switch tasks, sleep on it" means for an agent.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 8, **Ambiguous content**

> (`self-review-43`, `-44`, `-56`, with `-86`): "Walk, switch tasks, sleep on it" and "Do not commit a change you are uneasy about because you are tired" are written for a person. An agent can take them as stopping or turning to other work, or, as `principles.md` puts it (`-86`), as "naming the unease explicitly and pausing the commit". SKILL.md does not give the agent's version.

**A57. Whether fixing a warning may include changing the warning policy.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 9, **Ambiguous content**

> (`self-review-35`, `-53`, with `-78`, `-80`): "New compiler warnings, lint errors, or deprecation notices introduced by this change get fixed now". "Fixed" can mean changing the code only ("fix the cause anyway", `-78`), or can include suppressing a class of warning through an explicit change to the team's warning policy (`-80`), which reaches past the change's scope.

**A58. What to do with an unsafe pattern found inside the diff.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 10, **Ambiguous content**

> (`self-review-15`, `-23` to `-26`): the scan looks for the six patterns "whether or not your change introduced them", but the skill says only what to do with one found outside the diff (surface it on the `Adjacent issues` line). One found inside the diff can be fixed without mention or also listed; "Adjacent" suggests the line is for code outside the diff only.

### recv-review

**A59. Whether "trusted" feedback from the human partner skips verification.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 2, **Ambiguous content: whether "Trusted" skips the checks for the human partner's feedback.**

> "The Response Pattern" applies "WHEN receiving code review feedback", with "VERIFY: Check against codebase reality" (`recv-review-07`) and "EVALUATE: Technically sound for THIS codebase?" (`-08`). "From your human partner" says "**Trusted** - implement after understanding" (`-22`) and "**Skip to action** or technical acknowledgment" (`-25`), and the five checks are written for external reviewers only (`-26` to `-30`). Readings: the partner's feedback is implemented once understood, without verifying it; or it goes through all six steps and "trusted" only drops the skepticism of `-34`. "When To Push Back" (`-44` to `-49`) does not say which sources it covers.

**A60. Whether the "INSTEAD" items are alternatives, and what "Just start working" allows.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 4, **Ambiguous content: whether the "INSTEAD" items are alternatives, and what "Just start working" allows.**

> `recv-review-15` to `-18` list "Restate the technical requirement", "Ask clarifying questions", "Push back with technical reasoning if wrong", "Just start working (actions > words)". Readings: pick whichever fits; or do each that applies. "Just start working", set against the banned "Let me implement that now" (before verification) (`-14`), also reads two ways: start verifying without comment; or start implementing, which skips "Verify before implementing" (`-02`).

**A61. Whether "Good catch" is allowed beside the ban on praise.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 5, **Ambiguous content: "Good catch" beside the ban on praise.**

> `recv-review-56` gives ✅ "Good catch - [specific issue]. Fixed in [location]."; `-13` and `-57` ban "Great point!" and "Excellent feedback!" as performative. Readings: the ban covers praise phrases, which "Good catch" is; or only praise with no technical content, in which case "Great point!" followed by the issue would pass. "❌ ANY gratitude expression" (`-58`) does not settle it, since "Good catch" praises rather than thanks.

**A62. Whom to tell when uncomfortable pushing back.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 6, **Ambiguous content: "uncomfortable pushing back out loud".**

> `recv-review-54` and `-55`: "Name that tension, then tell your partner about the issue you've seen." Readings: route the objection to the partner instead of answering the reviewer; or voice it to whoever gave the feedback, first naming the discomfort. When the partner is the reviewer, pushing back out loud and telling the partner are the same act, and the passage offers no other way.

### debugging

**A63. Whether the Phase 3 change is an experiment or the fix.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 4, **Ambiguous content**

> (`debugging-34`, `-37` against `-44`, `-46`, `-62`): Phase 3 tests a hypothesis with "the SMALLEST possible change" and asks "Did it work? Yes → Phase 4". One reading: the change is an experiment, undone before Phase 4 writes the failing test and the fix. The other: the change that worked is the fix, which then exists before the failing test that "MUST have before fixing" requires, and Phase 3 becomes the Red Flag "Just try changing X and see if it works". The skill says neither to undo the change nor what "it worked" is judged by before a test exists, nor whether failed Phase 3 changes count towards "How many fixes have you tried?" (`debugging-54`).

**A64. Whether the defense-in-depth layers go into the single fix.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 6, **Ambiguous content**

> (`debugging-48` to `-51` against `-127`, `-129`): Phase 4 asks for a single fix ("ONE change at a time", "No "while I'm here" improvements", "No bundled refactoring"), while `defense-in-depth.md` adds validation "at each layer - Entry, business, environment, debug" once a bug is found. One reading puts the four layers into the fix; the other makes them later, separate changes. The worked example in `root-cause-tracing.md` reports the fix and the four layers together.

**A65. What "timeout" means for a timing-dependent failure.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 7, **Ambiguous content**

> (`debugging-91` against `-96`, `-130`): for an issue found to be "timing-dependent", SKILL.md says "Implement appropriate handling (retry, timeout, error message)", while `condition-based-waiting.md`, which SKILL.md calls "part of systematic debugging", says "Replace arbitrary timeouts with condition polling" and "Wait for the actual condition you care about, not a guess about how long it takes". For a timing-dependent test failure, "timeout" can be read as a longer wait in the test, which the other file replaces, or as a bound on a call in product code.

**A66. A negative test with nothing to wait on has no route.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 8, **Ambiguous content, no route**

> (`debugging-131`, `-133`, `-142`, `-143`): the waiting flowchart has two outcomes for a test that sleeps: timing behavior gets "Document WHY timeout needed", anything else gets "Use condition-based waiting". A negative test (something must not happen) with no later event to wait on fits neither: it is not timing behavior as "Don't use when" defines it ("debounce, throttle intervals"), and condition-based waiting needs a condition. The rules for a correct arbitrary timeout ask for a "triggering condition" and "known timing (not guessing)", which such a test may lack. In the same section, "Always document WHY if using arbitrary timeout" is listed under "Don't use when", though it is a rule, not a case.

### cq-review

**A67. What a logical change is outside a plan.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 4, **Ambiguous content: what a logical change is.**

> `cq-review-04`: "Run once per logical change". The skill defines the unit only inside an execution plan (`cq-review-06`, per milestone). Elsewhere the readings are one review at the end of the user's task, or one per coherent part of it, such as each commit. The description's "Use after every non-trivial code change" (`cq-review-T`) leans to the second.

**A68. Whether the milestone rule needs a non-trivial change.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 5, **Ambiguous content: whether the milestone rule needs a non-trivial change.**

> `cq-review-06`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests". Readings: in a plan, every milestone that touches production code is reviewed, even when its only changes are on the skip list (`cq-review-15`); or the non-trivial test still applies and the milestone rule only sets the timing.

**A69. What happens to the reviewer's "Other" section.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 6, **Ambiguous content: what happens to the reviewer's "Other" section.**

> The reviewer lists noticed correctness bugs, doubts about a rule and missing context under "Other" (`cq-review-69`, `-70`, `-74`). The main agent triages "every finding" (`cq-review-33`), and the report has only Fixed, Needs your decision, Declined, Clean and Reviewer (`cq-review-44` to `-48`). Readings: "Other" items are findings and go through triage, so a noticed bug with one correct resolution gets fixed, though correctness is out of scope (`cq-review-68`); or they are not findings, and the skill gives them no route to the user.

**A70. Whether a rule that seems wrong is still applied.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 7, **Ambiguous content: whether a rule that seems wrong is still applied.**

> `cq-review-70`: "If a rule seems wrong for this code, say so under "Other" instead of silently skipping it." Readings: the reviewer may skip the rule as long as it says so; or it still reports findings under the rule and adds its doubt under "Other".

**A71. How a fix is reviewed again.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 8, **Ambiguous content: how a fix is reviewed again.**

> `cq-review-39`: "If a fix itself moved a responsibility, review the fix again." Readings: start a new fresh-context reviewer on the fix (steps 1 to 4 again), as `cq-review-23` and `-29` suggest, since inline review is allowed only when no subagent can be started; or the main agent checks the fix itself. The report's "Reviewer" line (`cq-review-48`) does not say which applies to the second review.

### plan-review

**A72. Which `PLANS.md` rules the review checks.**

- Source: `instructions/plan-review.md`, "Findings within" bullet 2, **Ambiguous content: which `PLANS.md` rules the review checks.**

> `plan-review-03` names the "Writing for the reader" and "Milestones" sections as "the document rules being checked"; `plan-review-08` says "Run every check below", and the six checks cover only part of those sections. Readings: the review runs the six checks, and the sections are only where their rules come from; or it checks every rule in both sections, including decision and gate tables with stable IDs and citing an ID instead of restating (`PLANS-38`, `-39`) and each milestone's Scope, Changes, Validation and Rollback parts (`PLANS-50` to `-54`), which no check names. -03 also does not say whether to open `PLANS.md`.

**A73. Whether token-use savings are applied or proposed.**

- Source: `instructions/plan-review.md`, "Findings within" bullet 3, **Ambiguous content: whether token-use changes are applied or proposed.**

> Check 6 (`plan-review-26`) asks for "Any changes that can be applied to decrease the tokens spent executing the plan"; the workflow fixes only an issue "that has one correct resolution consistent with the agreed decisions" (`-09`) and lists "a scope change" or "a choice between behaviors" (`-10`). Readings: the reviewer edits each saving it finds into the plan; or it puts them under "Needs your decision" (`-32`), since a saving is seldom the one correct resolution of anything and it changes how the plan is run.

**A74. What check 6 asks of a spec.**

- Source: `instructions/plan-review.md`, "Findings within" bullet 4, **Ambiguous content: check 6 on a spec.**

> `plan-review-03` excludes only gate ordering from spec reviews, so check 6 applies to specs, but `plan-review-26` counts "the tokens spent executing the plan". Readings: a spec review reports check 6 as clean, since a spec is not executed; or it applies the check to the work the spec commits to, such as the runs and measurements a study spec lays down.

**A75. How much code the token-use check may read.**

- Source: `instructions/plan-review.md`, "Findings within" bullet 5, **Ambiguous content: how much code the token-use check may read.**

> `plan-review-06`: "Read code only to verify a specific claim the document makes"; `plan-review-27` gives as examples "reusing fixtures, probes, and result formats". Finding a fixture to reuse means searching the code, which verifies no claim the document makes. Readings: the reviewer proposes reusing only what the document itself names; or a step that builds something new counts as a claim that nothing reusable exists, which the reviewer may check in the code.

### using-97

**A76. What "wins" means when two skills match.**

- Source: `instructions/using-97.md`, "Findings within" bullet 2, **Ambiguous content: what "wins" means.**

> `using-97-20` ("More specific 97 skill > broader 97 skill"), `-21` and `-22` ("wins") and `-38` ("Invoke that one"). Readings: only the more specific skill is invoked; or both are loaded and the more specific one prevails where they differ. Under the first, the rule conflicts with `using-97-03` ("even a 1% match means invoke") and `-37` ("Invoke; the skill will tell you if it doesn't apply"), since the broader skill still matches.

**A77. Whether the map matches the user's words or the work.**

- Source: `instructions/using-97.md`, "Findings within" bullet 3, **Ambiguous content: user words or the work.**

> `using-97-01` fires "When a user message matches a row in the Trigger Map", and `-04` says "The trigger fires on user words". Most map rows describe the agent's own work, not words a user says: "modifying ≥3 lines of non-trivial logic" (`-07`), "About to commit, finish a task" (`-11`), "choosing a data structure for a hot path" (`-12`), "deciding where state lives" (`-16`). Readings: only the user's message is matched, so a row the agent reaches mid-task or while executing a plan does not fire; or the work is matched, and `-01` and `-04` only stress that the user's words are enough.

**A78. What "everything below" covers.**

- Source: `instructions/using-97.md`, "Findings within" bullet 5, **Ambiguous content: what "everything below" covers.**

> `using-97-18`: the partner's instructions "override everything below". Readings: literally, Priority rules 2 to 7 and the Red Flags, but not the invoke rule (`-01` to `-06`) and the Trigger Map (`-07` to `-17`), which sit above it; or the whole skill.

**A79. What "Apply principles silently" hides.**

- Source: `instructions/using-97.md`, "Findings within" bullet 6, **Ambiguous content: "Apply principles silently".**

> `using-97-29`'s heading against its sentence, "Do not surface source author names, book titles, or principle IDs (e.g. `97/74`, `Fowler/LongMethod`) in user-facing responses." Readings: do not show that principles or skills are being applied at all; or only keep sources and IDs out, so naming the skill in use, or a principle without its source (such as YAGNI), is allowed.

**A80. Three tests for when to relax, which can disagree.**

- Source: `instructions/using-97.md`, "Findings within" bullet 7, **Ambiguous content: three tests for when to relax.**

> Priority rule 7 ties production discipline to three conditions that can disagree: real users, in the sentence "Production discipline — resilience patterns, observability, deploy hygiene, security boundaries — matters most when code reaches real users." (no list row); the kind of project, in `using-97-31` ("MVPs, prototypes, internal dev tools, and one-off scripts"); and settled architecture, in `using-97-32`. An MVP already serving real users, or an internal dev tool whose architecture is settled, passes one test and fails another.

**A81. What "production discipline" covers.**

- Source: `instructions/using-97.md`, "Findings within" bullet 8, **Ambiguous content: what "production discipline" covers.**

> The same sentence names four kinds: "resilience patterns, observability, deploy hygiene, security boundaries". Readings: `using-97-32` relaxes only those four; or, with `-30` ("Match principle weight to stage and stakes"), it relaxes every 97 skill, including the testing, refactoring and domain-modeling checklists the sentence does not name.

**A82. How far the scan for unsafe code reaches.**

- Source: `instructions/using-97.md`, "Findings within" bullet 10, **Ambiguous content: the scan for unsafe code.**

> `using-97-24`: "as you read, scan for unsafe code adjacent to your edit". No range is given: the lines around the edit, or all of the file being read. The scan is tied to the first read of a file before editing (`using-97-23`); readings differ on whether a file already read this session for another reason is scanned at edit time.

### using-sp

**A83. Whether "invoke" means load or apply.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 1, **Ambiguous content: whether "invoke" means load or apply.**

> `using-sp-02`: "you ABSOLUTELY MUST invoke the skill"; `using-sp-03`: "IF A SKILL APPLIES TO YOUR TASK, YOU DO NOT HAVE A CHOICE. YOU MUST USE IT."; `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it."; against `using-sp-04`: "If it turns out wrong for the situation, you don't have to use it." Readings: invoking is loading and reading, and -04 lets the agent drop a loaded skill it finds wrong for the situation, one that proves overkill included; or invoking is applying, -04 covers only a skill that turns out not to apply at all, and -21 forbids dropping one that only seems too heavy. Every contradiction the pair files record between using-sp and a skill's non-trigger list turns on this choice.

**A84. When "before any response or action" falls for a skill that governs a later step.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 2, **Ambiguous content: when "before any response or action" falls for a skill that governs a later step.**

> `using-sp-04`: "**Invoke relevant or requested skills BEFORE any response or action**"; `using-sp-22`: ""I'll just do this one thing first" — Check BEFORE doing anything." Readings: at the start of a task, invoke every skill that may apply at any point, review and commit skills included; or invoke each skill just before the action it governs. The examples given (clarifying questions, exploring the codebase, checking files) are all start-of-task actions, while skills in this set name later moments, such as plan-review "before asking the user to sign off" and code-quality-review "after every non-trivial code change".

**A85. Whether an instructions file counts as the partner's explicit word.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 4, **Ambiguous content: whether an instructions file counts as the partner's explicit word.**

> `using-sp-26`: "User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior."; `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to."; `using-sp-03`: "This is not negotiable." Readings: any user instruction that conflicts with a skill step, an instructions file included, counts as being told to skip it, so -26 and -27 agree; or only a direct request in the conversation does, and a `CLAUDE.md` rule that overrides a skill step (such as `CLAUDE-27`) is allowed by -26 and forbidden by -27. -26 also puts instructions files and direct requests in one tier without saying which wins when they disagree, and its "etc" leaves open whether documents an instructions file points to, such as `coding-quality.md` or `PLANS.md`, count as user instructions.

**A86. Which skills are process skills.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 5, **Ambiguous content: which skills are process skills.**

> `using-sp-09`: "process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. Brainstorming and systematic-debugging are Superpowers' most common process skills, but the rule holds for any of them."; `using-sp-11`: ""Fix this bug" → superpowers:systematic-debugging first, then domain skills." The skill defines neither class, and -11 adds "domain skills" without saying whether they are -09's implementation skills. Readings for skills such as before-you-refactor, receiving-code-review or plan-review: process skills, since they set the approach before any edit, or implementation skills. -09 also gives no order between two process skills that both apply (see `recv-review-vs-using-sp-findings.md`, row 1, and `refactor-vs-using-sp-findings.md`, row 6).

**A87. What counts as a checklist.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 6, **Ambiguous content: what counts as a checklist.**

> `using-sp-08`: "If it has a checklist, create a todo per item." Several skills in this set have two lists, such as numbered steps and "What done looks like" boxes, or workflow steps and checks. Readings: a todo per item of every list, or only of the list the skill calls a checklist (see `plan-review-vs-using-sp-findings.md`, row 1, and `self-review-vs-using-sp-findings.md`, row 3).

**A88. What "plan mode" and "already brainstormed" mean.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 7, **Ambiguous content: "plan mode" and "already brainstormed".**

> `using-sp-05`: "**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first." Readings: the harness's plan mode only (Claude Code's plan mode, Gemini CLI's `enter_plan_mode`); or any planning, such as writing a spec or execution plan under `CLAUDE.md`'s planning flow. "Already brainstormed" may mean that the brainstorming skill has run, or that the idea has been talked through with the user in any form.

**A89. What a Pi agent does without a subagent tool.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 10, **Ambiguous content: Pi without a subagent tool.**

> `using-sp-57`: "execute sequentially in the current session or explain that the optional subagent capability is not installed." Readings: do the work in the session, as the Hermes and Muse files require (`-72`, `-82`); or stop and tell the user the capability is missing, leaving the work undone. The skill does not say which to choose.

### Documents (reported only)

#### CLAUDE.md

**A90. When `code-quality-review` runs inside an execution plan.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 3, **Ambiguous content: when `code-quality-review` runs inside an execution plan.**

> `CLAUDE-32`: "After each non-trivial code change, run the project-local `code-quality-review` skill before reporting the change done or committing it"; `CLAUDE-34`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate." Readings: inside a plan `-34` replaces `-32`, so a milestone gets one review however many commits it makes; or both hold, so each commit of a non-trivial change is reviewed, and the milestone's end again. The skill's own "Run once per logical change" (`cq-review-04`) does not say whether a milestone is one logical change.

**A91. How far `coding-quality.md` wins over a skill.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 4, **Ambiguous content: how far `coding-quality.md` wins over a skill.**

> `CLAUDE-27` gives it precedence "on matters of code structure, layering, naming, responsibility boundaries, and review standards"; `CLAUDE-28`, in the list that says how to apply it, has the agent "Prefer the repository guidance over general design instincts or conflicting skill preferences", naming no matters. Readings: the document wins only on the five matters, and a skill's conflict with its rules on comments, error handling or test reliability is left open; "review standards" covers the whole document, since it is the standard `code-quality-review` applies; or `-28` extends to every matter a preference weaker than precedence. The testing and debugging vs CLAUDE files (rows 7 and 13) meet this for the test rules.

**A92. Which of two normative sources for code design wins.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 5, **Ambiguous content: two normative sources for code design.**

> `CLAUDE-19` makes the architecture map's "architecture and code-design axioms" normative "unless the user approves a challenge"; `CLAUDE-26` makes `coding-quality.md` "the repository's source of truth for local design preferences", which `CLAUDE-29` lets the agent set aside for a framework convention, correctness, security or a hard constraint, explaining briefly rather than asking. CLAUDE does not say which wins when a map axiom and the document disagree, nor whether a departure from the document needs the user's approval as a departure from an axiom does. In this repository the map names no axioms; its normative content is module ownership and "operating assumptions", not code-design rules, so the two do not yet meet.

**A93. Whether a substantial revision goes back to the user.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 6, **Ambiguous content: whether a substantial revision goes back to the user.**

> `CLAUDE-13`/`-14`: "Run `plan-review` again after any substantial revision of a spec or plan, and include its report in the sign-off request." The sentence assumes a sign-off request follows, while the flow has one sign-off per document, before implementation (`CLAUDE-11`). Readings: every substantial revision, including one made while a signed-off plan is carried out, goes back to the user for sign-off with the report; or the report joins the next sign-off request if one is due, and a revision made during execution needs none. `PLANS.md` meanwhile has execution go on to the next milestone (CLAUDE vs PLANS file, row 6).

**A94. Whose JSON the encoding rules govern.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 10, **Ambiguous content: whose JSON the encoding rules govern.**

> The section sits between two sections on the agent's own shell use. `CLAUDE-86` ("When generating JSON or other machine-readable text from PowerShell, write UTF-8 without a BOM") reads as the agent's own commands; `CLAUDE-88` ("Readers of generated or legacy JSON should tolerate and strip a leading UTF-8 BOM before parsing") and `CLAUDE-89` ("Keep this producer and consumer behavior covered by a regression fixture or test") speak of code. Readings: the section governs product code that writes or reads such JSON, and `-89` asks for its test; or it also governs JSON the agent writes with PowerShell during a task, for which `-89` has nothing to test.

#### PLANS.md

**A95. Whether plan-review runs again after a substantial revision.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 1, **Ambiguous content: whether plan-review runs again after a substantial revision.**

> The `Skill Gates` rule names one point: "Planning gates: `plan-review` before each sign-off request" (`PLANS-61`). The skeleton's gate line adds a second: "plan-review: before each sign-off request and after substantial revisions" (`PLANS-80`). Readings: the re-run is required, since the writer is told to "follow PLANS.md exactly" and "Start with the skeleton" (`PLANS-02`, `-04`); or `PLANS-61` is the requirement and the skeleton line an example, so a revision with no sign-off request needs no review. PLANS does not say what makes a revision substantial, and it files the line under "Planning-time gates", so whether a revision made while executing (`PLANS-21`) calls for a review is also open.

**A96. What "the active body" covers.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 2, **Ambiguous content: what "the active body" covers.**

> `PLANS-41` says of rejected designs "Never mention them in the active body" and does not say which sections that is. Several sections keep a history that can name a design later rejected: "record what changed and why" (`PLANS-11`), a discovery and its evidence (`PLANS-82`), completed `Progress` items (`PLANS-77`), and a milestone that runs approaches in parallel before one is chosen (`PLANS-73`). Readings: everything outside `## Rejected alternatives` is the active body, so these sections are rewritten to drop a design once it is rejected; or only the sections that describe the design being built (context, milestones, `Decision Log`) are, and the history sections keep their record.

**A97. Whether a plan in its own file may fence its commands.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 3, **Ambiguous content: indented blocks in a stand-alone plan.**

> `PLANS-29`/`-30`: "Do not use nested triple-backtick fences; use indented blocks for commands, logs, or examples." Readings: indented blocks replace fences only where a fence would nest, inside the single fenced block labeled `md` that holds a plan embedded in another file (`PLANS-28`), so a plan in its own file may fence its commands; or every command, log and example in any plan is an indented block. The skeleton itself gives each gate's command as inline code in a table cell (`PLANS-84`), so the second reading needs an exception for tables that PLANS does not state.

**A98. Whether skills count as context the reader has.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 4, **Ambiguous content: whether skills count as context the reader has.**

> `PLANS-01`: "Assume the reader has only the current repository snapshot and the single ExecPlan file you provide"; `PLANS-18` and `-45` make the plan "fully self-contained" and rule out relying on "external context"; and what the executing agent can do is listed as "list/read files, search, run the project, and run tests". The `Skill Gates` section (`PLANS-59` to `-66`) has that agent run skills by name, such as `code-quality-review` and `testing-discipline`, which need not be in the repository, and its availability line (`PLANS-66`) covers only skills missing from "the current environment", which while the plan is written is the writer's. Readings: skills belong to the executing agent's environment, like the test runner, and naming them is enough; or a skill outside the repository is external context, and the plan must carry what each gate requires.

**A99. What a gate proves for a milestone with nothing user-visible.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 5, **Ambiguous content: what a gate proves for a milestone with nothing user-visible.**

> Each milestone names its gates (`PLANS-53`), and the gate table's `Proves` column asks for "<user-visible behavior proved>" (`PLANS-84`). A prototype milestone (`PLANS-68`) ends in a "Pass/fail signal" that informs a decision (`PLANS-71`, `-72`), and a milestone that only restructures code or adds test tooling adds nothing a user sees. Readings: every milestone is cut so that its gate shows something a user can see; or the placeholder shows the usual gate, and such a milestone's gate proves its technical result, such as the prototype's signal.

**A100. How often a review skill runs while a plan is executed.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 7, **Ambiguous content: how often a review skill runs while executing.**

> `PLANS-13`/`-14`: each implementation step triggers "the same skills it would trigger if requested directly; apply them before the work is performed." `PLANS-63` runs `code-quality-review` once per milestone, "at the end of each milestone … before its validation gate", after the work. Readings: `PLANS-13` and `-14` cover only skills that guide the work, and reviews run only where the `Skill Gates` put them; or a review that a step would trigger on its own also runs after that step, with `-14`'s "before" set aside for it, and again at the milestone's end.

**A101. Whether prototypes run during research or as milestones.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 8, **Ambiguous content: prototypes during research or as milestones.**

> `PLANS-17`: "When researching, include prototypes, spikes, and experiments that reduce risk"; `PLANS-68`: "When uncertainty is high, add prototype milestones before production edits." Readings: the writer runs prototypes and spikes while researching the plan, before sign-off, and `PLANS-68` adds milestones for what is left; or "include" means put them in the plan, and `-17` repeats `-68` with a lower bar (any experiment "that reduce[s] risk" against "uncertainty is high").

**A102. Where checklists are required.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 9, **Ambiguous content: where checklists are required.**

> `PLANS-33`: "checklists only where required". PLANS requires none in words; the only checklist is the skeleton's `Progress` (`PLANS-77`). Readings: `Progress` is the only place for a checklist; or the writer decides where one is needed, which leaves "required" to taste.

#### coding-quality.md

**A103. What a characterization test may assert.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 1, **Ambiguous content: what a characterization test may assert.**

> `coding-quality-89` lets "a characterization test that records current behavior before a restructuring" take its values from the code's output, if it is named as one (`-90`) and "each recorded value" is checked, "because a wrong one is a bug to fix" (`-91`). The rules around it still say "Assert only what the requirement guarantees" (`-80`), "Do not assert internal or incidental details …, such as … call counts or order, … timestamps, …" (`-81`), and "Each test checks a single claim" (`-75`). Readings: the exception changes only where expected values come from, so the test pins only outputs a requirement guarantees, one claim at a time; or it records current behavior as a whole, incidental details included, since what it must show is that the restructuring changed nothing. Under the second reading `-91` has no standard by which an incidental value is wrong; under the first, code with no written requirement leaves nothing to tell guaranteed from incidental. The testing vs coding-quality file (row 24) takes the first reading.

**A104. Whether every class dependency gets an interface.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 4, **Ambiguous content: whether every class dependency gets an interface.**

> `-11`: "Prefer expressing dependencies as injection of interfaces"; `-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this."; `-13`: "Avoid over-engineering and abstractions that do not earn their cost." Readings: every class dependency is injected through an interface (named with an "I", `-32`); or an interface is added only where it earns its cost, since `-11` is a preference, `-12` asks only that the dependency be mockable, which some languages allow without an interface, and `-123` lets a test use "the real collaborator".

**A105. Whether new code may carry a doc block that records a reason.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 5, **Ambiguous content: whether new code may carry a doc block that records a reason.**

> `-50`: "Do not emit introductory doc blocks on methods, classes, properties or enums … This is a rule, not a preference."; `-53`: "Keep a doc block only where it records something the signature cannot: a non-obvious reason or constraint."; `-54`: "Prefer moving that reason into the code as a why-comment at the place it applies." Readings: `-53` is about doc blocks already in the code ("Keep"), so new code never gets one and its reason goes in a why-comment; or a doc block that records a reason is not "introductory", so new code may have one, though `-54` prefers a why-comment.

**A106. Whether functions in a stateless UI module need the free-function comment.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 6, **Ambiguous content: functions in a stateless UI module.**

> `-07`/`-08`: a free function in object-oriented code "is a design smell. It requires an explicit ownership decision; in the rare cases it is justified, a brief comment explains why." `-59`: "Stateless UI modules are appropriate for pure layout rules, pure copy selection, pure view-model composition, or rendering helpers that do not own control behavior." Readings: `-59` is the ownership decision for these cases, so their functions need no comment; or each free function in such a module still carries `-08`'s comment, and `-59` only says the module may exist. The words "rare cases" also sit oddly with four named kinds of module.

**A107. Which layer the "application-level controller" is in.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 7, **Ambiguous content: which layer the "application-level controller" is in.**

> `-61`, under the Presentation/UI layer: "Truly global events should belong to a narrowly named application-level controller." `-63`: "The application controller layer orchestrates application workflows"; `-65`: "Do not place UI rendering concerns or reusable presentation logic in the application controller layer." Readings: an app-wide controller in the presentation layer, which may handle a global event that only changes presentation, such as a window resize; or a class in the application controller layer, which under `-65` may only receive such an event and hand the presentation work to the controls.

**A108. Whether the skip guard may run at module load.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 8, **Ambiguous content: whether the skip guard may run at module load.**

> `-115`: tests that need an optional dependency "skip through one shared guard, evaluated before anything that can throw"; `-116`: "Never resolve such dependencies at module load." A skip decided when tests are collected, such as a condition on a `describe` block, is evaluated at module load. Readings: the guard may probe for the dependency at load, and only using it waits for the test; or nothing touches the dependency at load, so the guard runs inside the test or a setup hook and skips at run time.

**A109. How to test an error that only the real system produces.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 9, **Ambiguous content: an error that only the real system produces.**

> `-124`: "Write an end-to-end test only for a behavior that depends on something lower-level tests replace with a fake: … the real file system, native tools and media, …"; `-127`: "Ask: would this test catch a bug that no unit or integration test could?"; `-125`: "Keep one passing path per major user workflow there."; `-126`: "Edge cases, error variants and UI rules belong in unit tests or in integration tests that use the real page with faked services." For an error only the real file system or a native tool produces, such as a locked file, the first two admit an end-to-end test and the last two send it to a lower level, where it can only be faked. Readings: such an error gets an end-to-end test; or it is tested against a fake, and the real failure goes untested.

**A110. What "callback/exception handler" means.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 11, **Ambiguous content: "callback/exception handler".**

> `-42`: "When using callbacks and event handlers, make sure the case the callback/exception handler throws an exception is accounted for." Readings: "exception handler" stands for the event handler the sentence opens with, so a throwing callback or event handler is covered; or it means a catch block, which `-44` already covers for error-handling code, and a throwing event handler is left unnamed.

**A111. How far the Playwright preference reaches.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 13, **Ambiguous content: how far the Playwright preference reaches.**

> `-106`: "In Playwright, prefer the retrying `expect(locator)` matchers over asserting on a value read once", in the bullet about waiting after "a resize, navigation, or mode change" (`-105`). `-99`: "Check an effect right after the call that promises it, before awaiting other work that could complete it." Readings: the preference covers waiting for such a change to take effect, the bullet it sits in; or every Playwright assertion, including one on an effect a call promises, where a retrying matcher still passes when the effect arrives after the call returned.

## Ambiguous trigger

36 pair rows are marked trigger overlap: one situation meets the triggers of two items. 26 "Findings within" bullets are about one item's own trigger. Under each skill its own bullets come first, then its overlaps with the items after it in the README's order.

Skills in five or more trigger-overlap rows: refactor 10, api-design 6, error-traps 6, domain 6, observability 6, build-tooling 6, debugging 6, clean-code 5, testing 5. Most reasons note that neither item sends the shared case to the other. Two rows have a pointer: in api-design vs domain, row 1, `domain-06` says to run both; in clean-code vs refactor, row 3, `clean-code-11` sends refactoring to refactor. The instructions that recur most are `refactor-08`, `testing-03` and `debugging-05` (five rows each) and `debugging-T` (four).

### clean-code

**T1. clean-code's trigger matches almost any code change.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 1, **Ambiguous trigger: matches almost any code-writing task.**

> `clean-code-02` ("Add a new function, method, class, struct, or module") and `clean-code-04` ("Modify ≥3 lines of non-trivial logic — branching, loops, conditional dispatch, or anything that reads as "behavior" rather than "wiring"") cover nearly every change to production code. The tie-breaker `clean-code-07` ("would a reviewer pause on this hunk to think about it?") depends on the reader's guess about a reviewer.

**T2. clean-code's description leaves out two triggers its body has.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 2, **Ambiguous trigger: the description names fewer situations than the body.**

> `clean-code-T` lists three ("adding a new function/class, naming a new entity, or modifying ≥3 lines of non-trivial logic"). The body adds two that the description never shows: `clean-code-05` ("Add or replace a comment block of more than one line") and `clean-code-06` ("Copy-paste a block of logic from elsewhere in the codebase").

**T3. clean-code does not say where modifying logic ends and refactoring begins.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 3, **Ambiguous trigger: modifying against refactoring.**

> `clean-code-04` triggers on "Modify ≥3 lines of non-trivial logic"; `clean-code-11` says "do NOT invoke for … Refactoring existing code". The skill does not say where modifying existing logic ends and refactoring begins.

**T4. A new exported function or type loads both clean-code and api-design.**

- Source: `pairs/clean-code-vs-api-design-findings.md`, row 1.
- `clean-code-02`: "Invoke when you're about to: … Add a new function, method, class, struct, or module" (required)
- `api-design-05`: "Invoke when you're about to: … Add or change a function/method that will be called from another module, package, service, or repo" (required); `api-design-06`: "… Export a new type, interface, trait, protocol, or class" (required)
- Finding: trigger overlap
- Reason: A new exported function or type meets both lists, and neither sends it to the other skill.

**T5. Error handling of three lines or more loads both clean-code and error-traps.**

- Source: `pairs/clean-code-vs-error-traps-findings.md`, row 1.
- `clean-code-04`: "Invoke when you're about to: … Modify ≥3 lines of non-trivial logic — branching, loops, conditional dispatch, or anything that reads as "behavior" rather than "wiring"" (required)
- `error-traps-04`: "Invoke when you're about to: … Add or change error-handling around a call that can fail" (required)
- Finding: trigger overlap
- Reason: Error handling of three lines or more is branching logic, so it meets both lists; neither sends it to the other skill.

**T6. A new class for a domain thing loads both clean-code and domain-modeling.**

- Source: `pairs/clean-code-vs-domain-findings.md`, row 1.
- `clean-code-02`: "Invoke when you're about to: … Add a new function, method, class, struct, or module" (required)
- `domain-07`: "Invoke when you're about to: Introduce a new top-level type, class, struct, record, or table that represents a *thing in the domain* …" (required)
- Finding: trigger overlap
- Reason: A new class or struct for a domain thing meets both lists; clean-code has no non-trigger for it.

**T7. A new handler or job loads both clean-code and observability.**

- Source: `pairs/clean-code-vs-observability-findings.md`, row 1.
- `clean-code-02`: "Invoke when you're about to: … Add a new function, method, class, struct, or module" (required)
- `observability-04`: "Invoke when you're about to: … Add a request handler, RPC method, or background job that will run in production" (required)
- Finding: trigger overlap
- Reason: A new handler or job is a new function, so it meets both lists; neither sends it to the other skill.

**T8. Three or more changed lines of existing logic load both clean-code and refactor.**

- Source: `pairs/clean-code-vs-refactor-findings.md`, row 3.
- `clean-code-04`: "Invoke when you're about to: … Modify ≥3 lines of non-trivial logic — branching, loops, conditional dispatch, or anything that reads as "behavior" rather than "wiring"" (required)
- `refactor-13`: "If you're touching ≥3 lines of existing non-trivial logic to change its **shape** (not its behavior), invoke this skill." (required)
- Finding: trigger overlap
- Reason: Same threshold on the same code. Only refactor says shape against behavior; an edit that changes both meets both triggers, and `clean-code-11` then says not to invoke clean-code.

### api-design

**T9. api-design has two tests for "public", and its description fits most functions.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 1, **Ambiguous trigger: two tests for "public", and a description that fits most functions.**

> `api-design-05` limits the trigger to a function "called from another module, package, service, or repo"; `api-design-12` invokes whenever "any code outside this file" will depend on the shape. In a language where one module spans several files, a function used from a sibling file passes the second test and fails the first. `api-design-T` ("any contract other code will depend on") matches almost any function that is not file-local.

**T10. api-design's description leaves out the visibility trigger.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 2, **Ambiguous trigger: the description leaves out a body trigger.**

> `api-design-11` ("Decide what to make `public`, `internal`, `final`, `sealed`, or `private`") is not in `api-design-T`; making something private or sealed is not designing "a contract other code will depend on".

**T11. Whether a bug fix that changes what callers see loads api-design is unclear.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 3, **Ambiguous trigger: a bug fix that changes what callers observe.**

> `api-design-15` excludes "Fixing a bug inside an existing function without changing its signature, parameters, return type, or error contract", while `api-design-63` holds that "any observable behavior will be depended on by someone". Readings: the contract is the declared signature, so any internal fix is out; or it includes observable behavior, so a fix that changes what callers see is in.

**T12. A shared test helper used from other files loads both api-design and testing.**

- Source: `pairs/api-design-vs-testing-findings.md`, row 1.
- `api-design-12`: "If you're not sure whether a change is "public," ask: *will any code outside this file depend on the shape of what I'm about to write?* If yes, invoke." (required); `api-design-05`: "Invoke when you're about to: … Add or change a function/method that will be called from another module, package, service, or repo" (required)
- `testing-03`: "Invoke when you're about to: … Design a fixture, mock, stub, or shared test helper …" (required)
- Finding: trigger overlap
- Reason: A shared test helper or fixture used from other test files meets both. api-design does not exclude test code (unlike `writing-clean-code`), and neither skill sends the case to the other.

**T13. A new exported domain type loads both api-design and domain-modeling, with no order between them.**

- Source: `pairs/api-design-vs-domain-findings.md`, row 1.
- `api-design-06`: "Invoke when you're about to: … Export a new type, interface, trait, protocol, or class" (required)
- `domain-07`: "Invoke when you're about to: Introduce a new top-level type, class, struct, record, or table that represents a *thing in the domain* …" (required); `domain-06`: "When the concept is exposed across a module/package/service boundary, also invoke `api-and-interface-design` (overlap on type design and value-vs-identity)." (required)
- Finding: trigger overlap
- Reason: A new exported domain type meets both, and domain-modeling says to run both. Both are rigid and run their own decisions in order; neither says which runs first. api-design has no value-vs-identity instruction, so half of the overlap `domain-06` names is not there.

**T14. A new production RPC method loads both api-design and observability.**

- Source: `pairs/api-design-vs-observability-findings.md`, row 1.
- `api-design-07`: "Invoke when you're about to: … Define a request/response schema, RPC method, or message format" (required)
- `observability-04`: "Invoke when you're about to: … Add a request handler, RPC method, or background job that will run in production" (required)
- Finding: trigger overlap
- Reason: A new production RPC method meets both. They cover different parts of it (the contract, and its logs, traces and metrics), and neither mentions the other.

**T15. An option or env var that a build script or `Dockerfile` reads loads both api-design and build-tooling.**

- Source: `pairs/api-design-vs-build-tooling-findings.md`, row 1.
- `api-design-10`: "Invoke when you're about to: … Add or remove a configuration flag, CLI option, or env-var contract that other code reads" (required)
- `build-tooling-09`: "Invoke when you're about to: … Write or modify a build script, `Makefile`, `package.json` script, `Dockerfile`, or build configuration" (required)
- Finding: trigger overlap
- Reason: Adding an option to a build script that CI calls, or an env var the `Dockerfile` reads, meets both. Neither sends the case to the other.

**T16. Renaming or reshaping a public interface loads both api-design and refactor.**

- Source: `pairs/api-design-vs-refactor-findings.md`, row 1.
- `api-design-09`: "Invoke when you're about to: … Change an existing public signature (parameter order, optionality, return type, thrown errors)" (required); `api-design-12`: "… *will any code outside this file depend on the shape of what I'm about to write?* If yes, invoke." (required)
- `refactor-08`: "Invoke when you're about to: Refactor existing code (extract function, inline, rename across multiple files, restructure a module)" (required); `refactor-12`: "… Restructure tests, fixtures, or shared helpers used in more than one place" (required)
- Finding: trigger overlap
- Reason: Renaming a public function across files, reshaping a module's exports or changing a shared helper's signature meets both. Neither sends the case to the other, and `using-97` ranks `before-you-refactor` only against `writing-clean-code` (`using-97-21`).

### error-traps

**T17. error-traps' description is wider than its body.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 2, **Ambiguous trigger: the description is wider than the body.**

> `error-traps-T` says "comparing or calculating with floating-point numbers" and "adding/changing log statements"; the body narrows them to "Compare, sum, or accumulate floating-point numbers" (`error-traps-05`) and "log statements that may fire at high volume" (`error-traps-10`). Whether any float arithmetic or any log call loads the skill depends on which one the reader follows.

**T18. error-traps' trigger matches most production code.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 3, **Ambiguous trigger: matches most production code.**

> `error-traps-04` ("Add or change error-handling around a call that can fail") and `error-traps-07` ("Call a remote process, web service, database, or another machine") cover almost every change to a service, and `error-traps-20` ("If the change touches one of these domains even slightly, **invoke anyway**") widens them further. Whether a call to a local, in-process database counts as a remote call is not stated.

**T19. An assertion on a floating-point result loads both error-traps and testing.**

- Source: `pairs/error-traps-vs-testing-findings.md`, row 1.
- `error-traps-05`: "Invoke when you're about to: … Compare, sum, or accumulate floating-point numbers" (required)
- `testing-03`: "Invoke when you're about to: … Decide what to assert in a test …" (required)
- Finding: trigger overlap
- Reason: An assertion on a floating-point result meets both lists. error-traps' non-triggers do not exclude test code, and testing never mentions floats.

**T20. A large dataset in a process-wide map loads both error-traps and domain-modeling.**

- Source: `pairs/error-traps-vs-domain-findings.md`, row 1.
- `error-traps-08`: "Invoke when you're about to: … Introduce a singleton or any globally-shared mutable state" (required); `error-traps-09`: "… Choose a data structure or algorithm on a path that runs often or on large inputs" (required)
- `domain-10`: "Invoke when you're about to: … Decide whether a chunk of state should live in memory, in a file, in a key-value store, or in a relational database" (required)
- Finding: trigger overlap
- Reason: Keeping a large dataset in a process-wide in-memory map meets all three; neither skill sends it to the other.

**T21. A log call in code under load loads both error-traps and observability.**

- Source: `pairs/error-traps-vs-observability-findings.md`, row 1.
- `error-traps-T`: "… or adding/changing log statements" (trigger); `error-traps-10`: "Invoke when you're about to: … Add or change log statements that may fire at high volume" (required)
- `observability-T`: "… adding tracing, metrics, or structured-log calls …" (trigger); `observability-05`: "Invoke when you're about to: … Add or change `log.info` / `log.warn` / `log.error` calls in code that will run under load" (required)
- Finding: trigger overlap
- Reason: Both claim a log call in code under load, and neither sends it to the other. Only observability has checks for it; error-traps has no logging check (see its own findings). `using-97` maps log statements to both (`using-97-12`, `using-97-14`).

**T22. Replacing a hot path's data structure loads both error-traps and refactor.**

- Source: `pairs/error-traps-vs-refactor-findings.md`, row 1.
- `error-traps-09`: "Invoke when you're about to: … Choose a data structure or algorithm on a path that runs often or on large inputs" (required)
- `refactor-11`: "Invoke when you're about to: … Replace an existing implementation with a 'better' one" (required)
- Finding: trigger overlap
- Reason: Replacing a hot path's data structure for speed meets both lists; neither sends it to the other.

**T23. Fixing a slow path loads both error-traps and debugging.**

- Source: `pairs/error-traps-vs-debugging-findings.md`, row 1.
- `error-traps-09`: "Invoke when you're about to: … Choose a data structure or algorithm on a path that runs often or on large inputs" (required)
- `debugging-05`: "Use for ANY technical issue: … - Performance problems …" (required)
- Finding: trigger overlap
- Reason: Fixing a slow path by changing its data structure meets both. They claim different phases, the investigation and the fix; `using-sp-11` and `using-97-19` put debugging first.

### testing

**T24. What "failing test" covers in testing's trigger is unclear.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 1, **Ambiguous trigger: what "failing test" covers.**

> `testing-T` and `testing-03` load the skill to "Repair a flaky or failing test". Readings: any red test, including one that fails because the production code is wrong and the fix goes there, which makes most bug fixes that a test catches load the skill; or only a change to the test itself. The one exclusion, "Fixing a one-line broken assertion where the intent is unchanged" (`testing-04`), assumes the second reading.

**T25. Scheduling a long-running suite in CI loads both testing and build-tooling.**

- Source: `pairs/testing-vs-build-tooling-findings.md`, row 1.
- `testing-03`: "Invoke when you're about to: … Schedule a long-running suite (soak, perf, cross-platform matrix) …" (required)
- `build-tooling-10`: "Invoke when you're about to: … Change a CI workflow (`.github/workflows/*`, `.gitlab-ci.yml`, Jenkinsfile, etc.)" (required)
- Finding: trigger overlap
- Reason: Putting a soak or performance suite on a nightly or weekend schedule is a CI workflow change. build-tooling excludes only running the existing suite (`build-tooling-17`), and neither skill sends the case to the other.

**T26. Restructuring a shared fixture or test helper loads both testing and refactor.**

- Source: `pairs/testing-vs-refactor-findings.md`, row 1.
- `testing-03`: "Invoke when you're about to: … Name or rename a test method, test class, or test file; Design a fixture, mock, stub, or shared test helper …" (required)
- `refactor-12`: "Invoke when you're about to: … Restructure tests, fixtures, or shared helpers used in more than one place" (required); `refactor-08`: "Invoke when you're about to: Refactor existing code (extract function, inline, rename across multiple files, restructure a module)" (required)
- Finding: trigger overlap
- Reason: Restructuring a shared fixture or helper, or renaming a test file other files use, meets both. Neither skill sends the case to the other, and `using-97-20` ("More specific 97 skill > broader 97 skill") does not say which is more specific.

**T27. Every repair of a failing test loads both testing and debugging.**

- Source: `pairs/testing-vs-debugging-findings.md`, row 1.
- `testing-03`: "Invoke when you're about to: … Repair a flaky or failing test" (required); `testing-T`: "Use when … repairing a flaky or failing test …" (trigger)
- `debugging-05`: "Use for ANY technical issue: - Test failures …" (required); `debugging-T`: "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes" (trigger)
- Finding: trigger overlap
- Reason: Every failing-test repair meets both. testing-discipline does not mention systematic-debugging; `using-97-26` and `using-sp-11` put systematic-debugging first.

### domain

**T28. domain-modeling's description is wider than its body.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 1, **Ambiguous trigger: the description is wider than the body.**

> `domain-T` loads the skill when "introducing a new top-level type" and when "choosing where state lives (in-memory vs persistent)". The body narrows the first to a type "that represents a *thing in the domain*" (`domain-07`) and excludes an "internal-only struct that doesn't represent a domain concept" (`domain-15`); it narrows the second to deciding whether "a chunk of state" goes to memory, a file, a key-value store or a database (`domain-10`). Read from the description, any new class or any new piece of state loads it.

**T29. Adding a database to hold state loads both domain-modeling and build-tooling.**

- Source: `pairs/domain-vs-build-tooling-findings.md`, row 1.
- `domain-09`: "Invoke when you're about to: … Add a new database table or persistent collection" (required); `domain-10`: "… Decide whether a chunk of state should live in memory, in a file, in a key-value store, or in a relational database" (required)
- `build-tooling-12`: "Invoke when you're about to: … Add a new dependency, framework, linter, formatter, or developer tool to the project" (required)
- Finding: trigger overlap
- Reason: Bringing a database such as SQLite into a project to hold state meets both; neither skill sends the case to the other.

**T30. Renaming a domain concept across files loads both domain-modeling and refactor.**

- Source: `pairs/domain-vs-refactor-findings.md`, row 1.
- `domain-08`: "Invoke when you're about to: … Rename an existing domain concept across files" (required)
- `refactor-08`: "Invoke when you're about to: Refactor existing code (extract function, inline, rename across multiple files, restructure a module)" (required)
- Finding: trigger overlap
- Reason: A domain concept renamed across files meets both. Neither sends the case to the other, and `using-97-21` ranks `before-you-refactor` only against `writing-clean-code`.

**T31. Replacing primitives with a domain type in existing code loads both domain-modeling and refactor.**

- Source: `pairs/domain-vs-refactor-findings.md`, row 2.
- `domain-11`: "Invoke when you're about to: … Replace primitive-typed data (`int`, `string`, `Map<int, Map<int, int>>`) with named domain types" (required)
- `refactor-13`: "If you're touching ≥3 lines of existing non-trivial logic to change its **shape** (not its behavior), invoke this skill." (required)
- Finding: trigger overlap
- Reason: Replacing primitives in existing code with a domain type changes its shape, not its behavior, so it meets both; neither skill sends the case to the other.

### observability

**T32. observability's description names only structured log calls.**

- Source: `instructions/observability.md`, "Findings within" bullet 1, **Ambiguous trigger: the description names only structured log calls.**

> `observability-T` says "adding tracing, metrics, or structured-log calls"; the body triggers on any "`log.info` / `log.warn` / `log.error` calls in code that will run under load" (`observability-05`). A free-form log call, the case the Red Flag `observability-36` exists to catch, matches the body but not the description, so whether it loads the skill depends on which one the reader follows.

**T33. Adding a tracer SDK or metrics client loads both observability and build-tooling.**

- Source: `pairs/observability-vs-build-tooling-findings.md`, row 6.
- `observability-06`: "Invoke when you're about to: … Add tracing instrumentation, span creation, or trace-context propagation" (required); `observability-07`: "… Add or change a metric (counter, gauge, histogram), especially one with labels" (required)
- `build-tooling-12`: "Invoke when you're about to: … Add a new dependency, framework, linter, formatter, or developer tool to the project" (required)
- Finding: trigger overlap
- Reason: Adding a tracer SDK or a metrics client to a service meets both. They cover different parts (the adoption review of `build-tooling-104`, and the instrumentation checks), and neither mentions the other for it.

**T34. Converting existing log calls to structured ones loads both observability and refactor.**

- Source: `pairs/observability-vs-refactor-findings.md`, row 1.
- `observability-05`: "Invoke when you're about to: … Add or change `log.info` / `log.warn` / `log.error` calls in code that will run under load" (required)
- `refactor-T`: "Use when about to refactor, restructure, rename across files, or "clean up" existing code" (trigger); `refactor-09`: "Invoke when you're about to: … 'Clean up' code you didn't write" (required)
- Finding: trigger overlap
- Reason: Converting a service's existing free-form log calls to structured ones meets both, and neither mentions the other. refactor's guard against style changes asks for "the actual user-visible benefit" (`refactor-46`); the benefit observability gives is to the operator (queryable logs, `observability-36`), which `refactor-74`'s "user- or maintainability-visible" may or may not cover.

**T35. Adding log calls at service boundaries to find a bug loads both observability and debugging.**

- Source: `pairs/observability-vs-debugging-findings.md`, row 1.
- `observability-08`: "Invoke when you're about to: … Make a diagnosability decision that crosses process boundaries (logging across services, distributed traces, error correlation)" (required); `observability-05`: "… Add or change `log.info` / `log.warn` / `log.error` calls in code that will run under load" (required)
- `debugging-T`: "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes" (trigger); `debugging-17`: "**WHEN system has multiple components (CI → build → signing, API → service → database):** **BEFORE proposing fixes, add diagnostic instrumentation:**" (required); `debugging-18`: "For EACH component boundary: - Log what data enters component - Log what data exits component …" (required)
- Finding: trigger overlap
- Reason: Investigating a bug across services by adding log calls at each boundary meets both, and neither mentions the other. Temporary diagnostics may fall under observability's "Throwaway code" non-trigger (`observability-14`), but `observability-15` invokes it anyway for any observability call added to production code, and its done box then asks the diagnostic lines for an `event` name and the request id (`observability-44`).

### build-tooling

**T36. build-tooling's description leaves out three triggers its body has.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 1, **Ambiguous trigger: the description names fewer situations than the body.**

> `build-tooling-T` lists "build scripts, CI workflows, deploy pipelines, repo setup files, or evaluating a new tool/dependency". The body also invokes on "Add a new repeated manual step to anyone's workflow" (`build-tooling-14`), "Configure a bug tracker, issue template, or defect-triage workflow" (`build-tooling-15`) and "Write or change an installer, a "getting started" page, or a `README` quick-start" (`build-tooling-16`), which the description and using-97's map row (`using-97-15`) never show. "Repo setup files" is not defined.

**T37. Whose repeated steps build-tooling asks to script, and after how many repeats, is unclear. The source labels this both trigger and content.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 2, **Ambiguous trigger and content: whose repetition counts, and when to script it.**

> Step 11 ("Step back when you notice yourself doing the same manual sequence twice — automate it", `build-tooling-77`) and the done box `build-tooling-106` ("No manual sequence you noticed yourself repeating is left un-scripted") speak of the agent's own repetition, which happens in almost every session; the trigger `build-tooling-14` speaks of a step added "to anyone's workflow". Readings: commands the agent repeats while working must become project scripts; or only manual steps in the project's own workflows. The moment also differs: "wrap each in a script the first time you repeat it" (`build-tooling-78`) scripts the second run, "The third time is the moment to script it" (`build-tooling-93`) the third.

**T38. Restructuring a build script or deploy job loads both build-tooling and refactor.**

- Source: `pairs/build-tooling-vs-refactor-findings.md`, row 5.
- `build-tooling-09`: "Invoke when you're about to: … Write or modify a build script, `Makefile`, `package.json` script, `Dockerfile`, or build configuration" (required); `build-tooling-33`: "**The dev team owns the build as code, and refactors it.**" (required); `build-tooling-45`: "**… and refactor the deploy process like code.**" (required)
- `refactor-08`: "Invoke when you're about to: Refactor existing code (extract function, inline, rename across multiple files, restructure a module)" (required); `refactor-13`: "If you're touching ≥3 lines of existing non-trivial logic to change its **shape** (not its behavior), invoke this skill." (required)
- Finding: trigger overlap
- Reason: Restructuring a build script or deploy job meets both: build-tooling calls it code to be refactored, and refactor leaves out only config or data files "where there's no logic to refactor" (`refactor-20`). Neither sends the case to the other.

**T39. Fixing a build or CI failure loads both build-tooling and debugging.**

- Source: `pairs/build-tooling-vs-debugging-findings.md`, row 1.
- `build-tooling-09`: "Invoke when you're about to: … Write or modify a build script, `Makefile`, `package.json` script, `Dockerfile`, or build configuration" (required); `build-tooling-10`: "… Change a CI workflow (`.github/workflows/*`, `.gitlab-ci.yml`, Jenkinsfile, etc.)" (required)
- `debugging-05`: "Use for ANY technical issue: … - Build failures …" (required); `debugging-17`: "**WHEN system has multiple components (CI → build → signing, API → service → database):** **BEFORE proposing fixes, add diagnostic instrumentation:**" (required)
- Finding: trigger overlap
- Reason: Fixing a build or CI failure in the build script or workflow meets both, and so does debugging's own example, which adds `echo` lines to a workflow and a build script. build-tooling leaves out only reading CI output (`build-tooling-18`). `using-sp-11` and `using-97-19` run debugging first; neither skill names the other.

### refactor

**T40. Whether cleaning up the agent's own code loads refactor is unclear.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 1, **Ambiguous trigger: whose code a clean-up covers.**

> `refactor-T` loads the skill to "clean up" existing code; the body's `refactor-09` invokes it to "'Clean up' code you didn't write". Readings: cleaning up code the agent wrote earlier in the same task or session loads the skill, as the description and the Trigger Map row `using-97-08` say; or it does not, as the body says.

**T41. Review feedback that asks for a refactor loads both refactor and recv-review.**

- Source: `pairs/refactor-vs-recv-review-findings.md`, row 1.
- `refactor-T`: "Use when about to refactor, restructure, rename across files, or "clean up" existing code" (trigger); `refactor-08`: "Invoke when you're about to: Refactor existing code (extract function, inline, rename across multiple files, restructure a module)" (required)
- `recv-review-T`: "Use when receiving code review feedback, before implementing suggestions …" (trigger); `recv-review-41`: "2. Then implement in this order: - Blocking issues (breaks, security) - Simple fixes (typos, imports) - Complex fixes (refactoring, logic)" (required)
- Finding: trigger overlap
- Reason: Review feedback that asks for a refactor meets both, and neither skill mentions the other. recv-review decides whether and when to make the change, refactor how; neither says which runs first.

**T42. Rewriting a function because it is wrong loads both refactor and debugging.**

- Source: `pairs/refactor-vs-debugging-findings.md`, row 1.
- `refactor-10`: "Invoke when you're about to: … Rewrite a function or module because the existing one feels ugly, outdated, or wrong" (required); `refactor-14`: "do NOT invoke for … Fixing a one-line bug where the change is obvious and the test exists" (required)
- `debugging-T`: "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes" (trigger); `debugging-05`: "Use for ANY technical issue: - Test failures - Bugs in production …" (required)
- Finding: trigger overlap
- Reason: Rewriting a function because it is wrong, or a bug fix beyond refactor's one-line exclusion that reshapes the code, meets both. Neither skill names the other; `using-97-26` and `using-sp-11` put systematic-debugging first.

### self-review

**T43. self-review's trigger fits any review or summary, and the end of almost any task.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 1, **Ambiguous trigger**

> (`self-review-T`, `-04`, `-08`): the description fires on "summarize work for the user" and "when the user asks for a review or summary". One reading takes any such request, including a review of someone else's pull request or of a spec, or a summary of a read-only investigation. The other limits it to the agent's own change, as the body does ("Be asked by your human partner to review, sanity-check, or hand off the change") and as the non-trigger "writing a summary with no code change" requires. "finish a task" also matches the end of almost any task.

**T44. The moment before a change is reported done or committed loads both self-review and cq-review, with no order.**

- Source: `pairs/self-review-vs-cq-review-findings.md`, row 1.
- `self-review-T`: "Use when about to commit, finish a task, open a PR, summarize work for the user, or when the user asks for a review or summary …" (trigger); `self-review-04`: "Invoke when you're about to: Run `git commit` …; Tell your human partner "I'm done" or "ready for review"; … Be asked by your human partner to review, sanity-check, or hand off the change" (required)
- `cq-review-T`: "… Use after every non-trivial code change, before reporting it done or committing it, … or when the user asks for a code quality review." (trigger); `cq-review-05`: "… after it builds and its tests pass, and before reporting it done or committing it." (required)
- Finding: trigger overlap
- Reason: Both claim the moment before a change is reported done or committed, and a user's request to review the change. Neither says which runs first. code-quality-review's fixes (`cq-review-34`) change the diff that self-review re-reads and scans, so running self-review first leaves its checks stale.

**T45. Handing over or reviewing a spec or plan loads both self-review and plan-review.**

- Source: `pairs/self-review-vs-plan-review-findings.md`, row 1.
- `self-review-T`: "Use when about to commit, finish a task, open a PR, summarize work for the user, or when the user asks for a review or summary …" (trigger); `self-review-04`: "Invoke when you're about to: … Tell your human partner "I'm done" or "ready for review" … Be asked by your human partner to review, sanity-check, or hand off the change" (required)
- `plan-review-T`: "… Use before asking the user to sign off a spec or plan, after any substantial revision of one, or when the user asks to review a spec or plan." (trigger)
- Finding: trigger overlap
- Reason: Asking the user to sign off a finished spec or plan, or being asked to review one, meets both: self-review's description does not limit "a review" to code, and none of its non-triggers (`self-review-06` to `-10`) excludes document work. Its checklist is written for code (build, logs, unsafe-pattern scan), so most of its steps would not apply.

### recv-review

**T46. Whether a reviewer the agent starts itself gives "code review feedback" is unclear.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 3, **Ambiguous trigger and source: a reviewer the agent starts itself.**

> `recv-review-T` loads the skill on "receiving code review feedback", and "Source-Specific Handling" knows two sources, the human partner and external reviewers. A fresh-context subagent the agent starts as part of its own workflow, as `code-quality-review` does, fits neither clearly. Readings: its report is external feedback, to "be skeptical" of (`-34`) and push back on because the reviewer "lacks full context" (`-45`), which it does by design; or it is part of the agent's own work and the skill does not load (see `recv-review-vs-cq-review-findings.md`, rows 1, 5 and 6).

**T47. A review comment that reports a bug loads both recv-review and debugging.**

- Source: `pairs/recv-review-vs-debugging-findings.md`, row 1.
- `recv-review-T`: "Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation" (trigger)
- `debugging-T`: "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes" (trigger); `debugging-05`: "Use for ANY technical issue: - Test failures - Bugs in production - Unexpected behavior - Performance problems - Build failures - Integration issues" (required)
- Finding: trigger overlap
- Reason: A review comment that reports a bug or a failing test meets both. Neither names the other. `using-sp-09` runs process skills first but orders none of them before another; `using-sp-11` sends a request worded "Fix this bug" to systematic-debugging first.

**T48. Acting on the code-quality reviewer's report is also recv-review's situation.**

- Source: `pairs/recv-review-vs-cq-review-findings.md`, row 1.
- `recv-review-T`: "Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation" (trigger)
- `cq-review-T`: "Review a finished code change against the repository's design-guidance document (coding-quality.md) with a fresh-context reviewer, then fix what has one correct resolution. …" (trigger); `cq-review-33`: "Triage every finding" (required)
- Finding: trigger overlap
- Reason: Steps 3 to 5 of code-quality-review receive a reviewer's report and act on it, which is recv-review's situation. Neither names the other, and they give different rules for that step (rows 2 to 7).

### debugging

**T49. debugging's trigger matches almost any task, including its own failing test.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 1, **Ambiguous trigger**

> (`debugging-T`, `debugging-05`): "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes" matches almost any task, since any surprising tool output is "unexpected behavior". "Test failure" is not limited to unexpected ones, so read literally it also fires on the failing test the skill itself requires before a fix (`debugging-44`, "Create Failing Test Case") and on a TDD red step. The body adds "Performance problems", "Build failures" and "Integration issues", which the description, the text read when deciding whether to load the skill, does not name.

### cq-review

**T50. Whether each listed kind of change is non-trivial on its own is unclear.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 1, **Ambiguous trigger: whether each listed change is non-trivial by itself.**

> `cq-review-07` defines a non-trivial change as one that "creates, splits, merges, moves, or redefines a responsibility" and goes on, "That includes a change that:", followed by the bullets `cq-review-08` to `-13`. Readings: each bullet is enough on its own, so a small feature or any test rewrite triggers the review; or the bullets are examples of the responsibility test, so a feature added inside an existing responsibility, or a rewritten test, triggers it only if it changes a responsibility. This list takes the first reading.

### plan-review

**T51. plan-review does not define a substantial revision, or say whether the trigger holds during execution.**

- Source: `instructions/plan-review.md`, "Findings within" bullet 6, **Ambiguous trigger: "substantial revision", and in which phase.**

> `plan-review-T`: "Use … after any substantial revision of one". The skill does not say what makes a revision substantial (a changed decision or scope, or any change beyond wording), nor whether the trigger holds while a plan is being executed, when `PLANS.md` has the agent update the plan as decisions change (`PLANS-21`) and files plan-review under planning-time gates (`PLANS-80`).

**T52. using-97 sends a request to review a spec or plan to self-review, and has no row for plan-review.**

- Source: `pairs/plan-review-vs-using-97-findings.md`, row 1.
- `plan-review-T`: "… Use before asking the user to sign off a spec or plan, after any substantial revision of one, or when the user asks to review a spec or plan." (trigger)
- `using-97-11`: `pre-commit-self-review` — "About to commit, finish a task, open a PR, summarize work, or when asked for a review or hand-off" (required); `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
- Finding: trigger overlap
- Reason: A user's request to review a spec or plan is "asked for a review", and the map, which fires on the user's words (`using-97-04`), sends it to `pre-commit-self-review`, whose checklist is written for code (see `self-review-vs-plan-review-findings.md`, row 1). Handing a finished spec or plan over for sign-off is also close to "finish a task" and "hand-off". The map has no row for plan-review.

**T53. Reviewing a spec matches using-97's row for a skill that is not installed.**

- Source: `pairs/plan-review-vs-using-97-findings.md`, row 2.
- `plan-review-T` (as row 1); `plan-review-15`: "Holes: undefined or underdefined cases." (required); `plan-review-32`: "Needs your decision: the question, the options, and a recommendation." (required)
  - (row 1) `plan-review-T`: "… Use before asking the user to sign off a spec or plan, after any substantial revision of one, or when the user asks to review a spec or plan." (trigger)
- `using-97-17`: `working-with-users-and-team` — "Gathering or interpreting requirements, estimating effort, or communicating with stakeholders about what to build" (required)
- Finding: trigger overlap
- Reason: Reviewing a spec for undefined cases and putting open questions about the feature to the user is interpreting requirements and telling a stakeholder about what to build. `working-with-users-and-team` is not one of the fifteen skills in this study, so here the row names a skill that cannot be loaded.

### using-97

**T54. using-97 maps log statements to two skills and does not say which wins.**

- Source: `instructions/using-97.md`, "Findings within" bullet 1, **Ambiguous trigger: log statements are claimed by two rows.**

> `using-97-12` sends "adding/changing log statements" to `error-and-correctness-traps`; `using-97-14` sends "adding tracing, metrics, or structured-log calls" to `observability`. A new structured log call matches both. `using-97-20` and `using-97-38` ("more specific wins. Invoke that one.") are meant to settle such ties, but nothing says which of the two is more specific; `using-97-21` and `-22` settle only writing-clean-code's ties.

**T55. using-97's trigger matches almost any task.**

- Source: `instructions/using-97.md`, "Findings within" bullet 9, **Ambiguous trigger: matches almost any task.**

> `using-97-T`: "Use when starting any coding task". That suits a bootstrap, but "coding task" is not defined (a question about code, a review, a planning conversation), and "starting" leaves open whether the skill loads when a conversation turns to code partway through.

**T56. Both bootstraps claim the start of every coding task.**

- Source: `pairs/using-97-vs-using-sp-findings.md`, row 1.
- `using-97-T`: "Use when starting any coding task — establishes the 97 trigger map so principles fire when relevant" (trigger)
- `using-sp-T`: "Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions" (trigger)
- Finding: trigger overlap
- Reason: Every coding task starts in a conversation, so both claim its start. Both are bootstraps meant to load side by side for different packs, but neither names the other, so the agent gets two sets of invocation rules for the same moment. The only reach across is `using-97-19`'s "Whatever they live under (`superpowers/`, …)".

### using-sp

**T57. using-sp's trigger matches every conversation, subagents included.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 11, **Ambiguous trigger: every conversation, subagents included.**

> `using-sp-T`: "Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions". It matches every conversation, by design for a bootstrap, so it cannot tell a task it serves from one it does not. It does not exclude subagents, who load it only to be told in the body to ignore it (`-01`); and on Muse the skill arrives through a session-start hook and must not be loaded again (`-79`), so the trigger does not apply there.

**T58. A request to build a feature: using-sp sends it to brainstorming, CLAUDE to its planning flow.**

- Source: `pairs/using-sp-vs-CLAUDE-findings.md`, row 6.
- `using-sp-05`: "**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first." (required); `using-sp-10`: ""Let's build X" → superpowers:brainstorming first, then implementation skills." (required)
- `CLAUDE-01`: "Use this flow when the user explicitly wants to plan a new feature together." (required); `CLAUDE-02`: "When a request would add a substantial feature or change how the system is structured, offer this flow before writing any code, even if the user did not ask to plan; if they decline, implement directly." (required)
- Finding: trigger overlap
- Reason: Both claim a request to build a feature, and the planning of one: CLAUDE with its planning flow (spec, `plan-review`, sign-off, execution plan), using-sp with brainstorming first. Neither says how they combine: brainstorming before the offer, or as the flow's step 2, "Refine the spec with the user" (`CLAUDE-04`); using-sp does not say whether CLAUDE's flow is "plan mode". brainstorming is not in this set, so here using-sp's two rows point to nothing.

### Documents (reported only)

#### CLAUDE.md

**T59. CLAUDE does not define "substantial".**

- Source: `instructions/claude-md.md`, "Findings within" bullet 7, **Ambiguous trigger: "substantial".**

> The planning flow is offered when "a request would add a substantial feature or change how the system is structured" (`CLAUDE-02`), the architecture map is read "before planning substantial work" (`CLAUDE-17`), and `doc-update` runs when "a new substantial feature changes module boundaries, concepts, or assumptions" (`CLAUDE-21`). The document defines "non-trivial" for code changes (`CLAUDE-32`) but not "substantial". Readings: measured by size, such as work that needs several milestones, so a small feature is implemented directly; or by kind, any new capability a user would notice, which offers the planning flow for nearly every feature request.

**T60. CLAUDE's "unfamiliar area" covers nearly every task, or cannot be told.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 8, **Ambiguous trigger: "an unfamiliar area".**

> `CLAUDE-17` has the map read before "working in an unfamiliar area". Readings: unfamiliar to the agent in this session, which at the start of a session is every area and makes the map a read before almost any task; or an area the agent has not worked in before, which an agent with no memory across sessions cannot tell.

**T61. CLAUDE does not say which models count as top-tier.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 9, **Ambiguous trigger: when the orchestration posture applies.**

> It applies only when "the session itself runs on a top-tier model (Fable-class)" (the condition of `CLAUDE-66` to `-77`). Readings: only models of the Fable family; or any model at the top of its maker's range. The section gives no other test, so an agent on another strong model cannot tell whether `CLAUDE-67`'s "Delegate to a subagent any task that is …" binds it.

#### coding-quality.md

**T62. coding-quality's scope sentence can mean the application or the piece of code.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 10, **Ambiguous trigger: what the scope sentence covers.**

> `-01`: the rules "are for writing object-oriented layered systems. When coding other types of applications, such as scripts, data pipelines, framework glue, or codebases built around functional or data-oriented patterns, adjust them." Readings: the scope is the application, so every part of an object-oriented layered app, its glue code and scripts included, follows the rules in full; or the scope is the piece of code, so glue or a script inside such an app is adjusted. The sentence also does not say whether the sections that are not about object-oriented design, Comments and Test reliability, are among the rules to adjust, or how far "adjust" goes.

## References to missing content

26 "Findings within" bullets: a skill cites a Red Flag, step, section, file or skill it does not have, or a skill outside the fifteen. A recurring kind: a `principles.md` "Agent application" paragraph cites a Red Flag or checklist step that `SKILL.md` lacks, or quotes one in other words (clean-code, api-design, error-traps, testing, domain, build-tooling, refactor, self-review). Skills named but outside the set: `security-and-trust-boundaries` (api-design, observability, build-tooling, using-97), `working-with-users-and-team` (using-97), the superpowers TDD and verification skills (refactor, debugging, and testing's contradiction bullet), brainstorming and others (using-sp). `CONTENT-LICENSE.md` is cited and missing in observability and using-97.

### clean-code

**M1. clean-code's `principles.md` cites decision numbers that `SKILL.md` does not have.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 11, **Refers to content the skill does not have: decision numbers.**

> The "Agent application" paragraphs of `principles.md` cite decisions 1 to 12; `SKILL.md` has eight, numbered differently (for example "Source for decision 5 ("one reason to change per unit")" is decision 4 in `SKILL.md`; "decision 8 ("comment only what the code cannot say")" is decision 7). Three cited decisions do not exist: "decision 9 ("improve code by removing it")", "decision 11 ("duplication hides the bottlenecks")", "decision 12 ("write code as if you'll have to support it for years")". Two are quoted under titles `SKILL.md` does not use: "decision 1 ("default to the simplest thing that works")" and "decision 7 ("choose names that let the code speak for itself")".

**M2. clean-code's `principles.md` cites Red Flags that `SKILL.md` does not have.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 12, **Refers to content the skill does not have: Red Flags.**

> `principles.md` cites Red Flags about "treating comments as a sign of professionalism" (under 97/17) and "slightly-different-helpers" (under 97/30); the Red Flags table in `SKILL.md` has neither.

**M3. clean-code cites a domain-modeling principle that does not exist.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 13, **Refers to content another skill does not have.**

> `principles.md` under 97/94 says "Bridges to `domain-modeling` (97/65 in that skill)"; domain-modeling's `principles.md` has no 97/65.

**M4. clean-code mentions "demoted" principles without saying which, or whether they bind.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 14, **Refers to content the skill does not have: the "demoted" principles.**

> `SKILL.md` says "see `principles.md` for the full set including the demoted ones", but neither file says which principles are demoted or whether they still bind. The "Principles in this skill" table omits 97/5, 97/39, 97/62 and 97/93, yet decision 6 cites "Sommerlad, 97/62 — distilled" and the Red Flags cite 97/62 and 97/39. This leaves the strength of rows `clean-code-67` to `-69`, `-97` to `-109` and `-119` to `-124` open.

### api-design

**M5. api-design's `principles.md` cites checklist steps and Red Flags that `SKILL.md` does not have.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 12, **Refers to content the skill does not have: checklist steps and Red Flags.**

> `principles.md` "Agent application" paragraphs say Deep Modules surfaces "as a checklist step at design time", Liskov "as a check before introducing inheritance", and Parse, Don't Validate "as a checklist step"; the done checklist (`api-design-64` to `-72`) has none of these. They also quote Red Flags in wording `SKILL.md` does not use: "interface with twelve methods that mostly forward to internals" (`SKILL.md`: "I'll add another thin method that just forwards to an internal"), "subclass overriding to throw `NotImplementedError`" (`SKILL.md`: "I'll subclass and override the method to throw"), "boundary handler returns the raw input type with `validated = true` flag" (`SKILL.md`: "I'll validate the input and pass the raw `string` downstream").

**M6. api-design cites content domain-modeling lacks, and a skill outside the set.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 13, **Refers to content another skill does not have.**

> `principles.md` under 97/32 says the skill is "Closely linked with `domain-modeling`'s decision on where state lives — that skill picks the type"; domain-modeling's decision 5 (`domain-33`, `domain-34`) chooses the storage (memory, file, key-value store, database), not the type. Under Parse, Don't Validate it says `security-and-trust-boundaries` cross-references it; no such skill is among the fifteen studied.

### error-traps

**M7. error-traps triggers on log statements but has no logging check.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 1, **Refers to content the skill does not have: a logging check.**

> `error-traps-T` ("adding/changing log statements") and `error-traps-10` ("Add or change log statements that may fire at high volume") make logging a trigger, but "Checks by domain" has no logging sub-section, no Red Flag is about logging, and "What "done" looks like" (`error-traps-81` to `-100`) has no logging box. An agent that loads the skill for a log statement finds nothing to run. `build-deploy-and-tooling`'s `principles.md` also says this skill "owns log *content limits* (no secrets, no PII, no raw stack traces in prod)"; it has none.

**M8. error-traps' `principles.md` cites Red Flags that `SKILL.md` does not have.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 13, **Refers to content the skill does not have: Red Flags named in `principles.md`.**

> The "Agent application" paragraphs cite Red Flags that `SKILL.md` lacks: "HTTP call with no explicit timeout" (`RI/Timeout`; the nearest is "I'll let the HTTP client default the timeout"), "retrying a failing downstream in a tight loop" / "no breaker on a critical external call" (`RI/CircuitBreaker`), "all downstreams share one connection / thread pool" / "one slow third party blocks the whole service" (`RI/Bulkhead`), "unbounded queue / channel / list grows on retry" (`RI/Backpressure`), and "request validation happens after expensive work" / "no early-return on a known-impossible request" (`RI/FailFast`). 97/26 claims "two Red Flags" and 97/33 "three Red Flags"; `SKILL.md` has one and two.

**M9. error-traps says observability covers circuit breakers; observability does not.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 14, **Refers to content another skill does not have.**

> `error-traps-118` ("`observability` cross-references it because open-circuit events should be observable") and the `RI/CircuitBreaker` paragraph ("Cross-referenced from `observability`"): neither of observability's files mentions a circuit breaker.

### testing

**M10. testing's `principles.md` cites Red Flags and checks that `SKILL.md` does not have.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 11, **Refers to content the skill does not have.**

> `principles.md` "Agent application" lines: ObscureTest "Surfaces in `SKILL.md` Red Flags as "the test asserts on five unrelated properties" and as a check during the test-quality checklist" (there is no such Red Flag or checklist step); FragileTest names a Red Flag "test asserts on private internals" (none exists; the mock Red Flag `testing-59` covers call counts only); MysteryGuest names "a check on shared fixtures" (none exists). The quoted Red Flags for ListenToTestPain ("test setup is longer than the test body"), MysteryGuest ("test reads from a file at a magic path") and ConditionalTestLogic ("`if` inside the test body affects what is asserted") are worded differently from `testing-58`, `testing-60` and `testing-61`. The opening of `principles.md`, "All eight principles come from *97 Things*", sits over thirteen principles; the other five are introduced later.

**M11. testing relies on `coding-quality.md` for its flaky-test rules and outcomes.**

> G6 check: holds only in part. The referenced content exists in this repository's coding-quality.md (§ Test reliability); it is missing only in a project without that file.

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 12, **Refers to content outside the skill.**

> `testing-31`: "The rules are in `coding-quality.md` § Test reliability"; `testing-45`: "take one of the three outcomes in `coding-quality.md`"; `testing-35`: "The project's agent documentation says where they are." The skill carries neither the rules nor the outcomes, and gives no fallback: in a project without `coding-quality.md` the flaky-test step names no outcome.

*Bullet 4, "Contradiction inside: who decides whether and when to write a test", also names a TDD skill outside the set; that bullet is reported with the contradictions.*

### domain

**M12. domain-modeling's `principles.md` cites a type-design flow, Red Flags and a section that `SKILL.md` does not have.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 11, **Refers to content the skill does not have.**

> `principles.md` "Agent application" lines: under InvalidStatesUnrepresentable, "a checklist step in the type-design flow" (`SKILL.md` has no type-design flow and no such step); under SmartConstructors, a Red Flag "constructor that does not validate, then private setters that do" (the smart-constructor Red Flag, `domain-51`, is about a `string` email validated on input) and "part of the type-design flow"; under TypesForEffects, "a checklist step" (no done box covers it) and "the language guard in this skill's Precedence section" (there is no Precedence section; the guard is "Language guard" under "When to invoke"). The opening of `principles.md` also says "All five principles come from *97 Things*" over a file of nine.

**M13. domain-modeling cites content that api-design and other skills lack.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 12, **Refers to content another skill does not have.**

> `domain-06` gives the reason to also invoke `api-and-interface-design` as "overlap on type design and value-vs-identity"; that skill says nothing about value against identity. `principles.md` under Fowler/PrimitiveObsession says "cross-references in `before-you-refactor`, `api-and-interface-design`, and `writing-clean-code`" surface the smell; `api-and-interface-design` neither names the smell nor points to this skill for it (its own decision 5 prefers domain types to primitives).

### observability

**M14. observability sends "What not to log" to a skill outside the set.**

- Source: `instructions/observability.md`, "Findings within" bullet 8, **Refers to a skill outside the studied set.**

> `observability-22` sends "What not to log" to `security-and-trust-boundaries`, and the done box `observability-48` is "verified against" it; that skill is not among the fifteen studied, so with this set loaded the box has nothing to check against. `build-deploy-and-tooling`'s `principles.md` names `error-and-correctness-traps` as the owner instead, which has no such rule (see `observability-vs-build-tooling-findings.md`, rows 1 and 2).

**M15. observability points to a `CONTENT-LICENSE.md` that is not there.**

- Source: `instructions/observability.md`, "Findings within" bullet 9, **Refers to content the skill does not have: `CONTENT-LICENSE.md`.**

> `SKILL.md` ("See `principles.md` for citations and the `CONTENT-LICENSE.md` posture") and `principles.md` ("See `CONTENT-LICENSE.md` for the licensing posture") point to a file that is not in the skill's folder.

### build-tooling

**M16. build-tooling's `principles.md` cites Red Flags and a done-box rule that `SKILL.md` does not have.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 12, **Refers to content the skill does not have: Red Flags and a done box.**

> `principles.md` "Agent application" paragraphs cite Red Flags that `SKILL.md` lacks: "I'll edit the deployed config in place" (12F/V) and "in-memory session state shared across requests" (12F/VI); under 12F/XI they name two, "process writes to a local log file" / "process rotates logs in-process", where `SKILL.md` has one ("I'll have the process write logs to a rotated file on the host"). Others are quoted in wording `SKILL.md` does not use: "endpoint or API key hardcoded in source" (`SKILL.md`: "I'll hardcode the staging API key in the config file"), "I'll patch this on the running server" (`SKILL.md`: "I'll patch the running prod box"), "pipeline configuration changed but not under code review" (`SKILL.md`: "I'll tweak the Jenkins job in the UI"). Under 97/40 the file says the "five-line Hello, world" rule "reappears in the "done" checklist as a hard requirement" (`build-tooling-130`); the done box asks for a working "Hello, world" "in under five minutes" (`build-tooling-107`) and says nothing of five lines. Under 97/68 it places the "single clone plus bootstrap script" target in the Overview; it is in step 1.

**M17. build-tooling says other skills own log content limits; none does.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 13, **Refers to content other skills do not have.**

> `principles.md` says `error-and-correctness-traps` "cross-references it for the "what not to log" axis (secrets, PII)" and, under 12F/XI, "owns log *content limits* (no secrets, no PII, no raw stack traces in prod)". Neither of error-traps' files mentions secrets, PII, stack traces or 12-factor, and `observability` sends "What not to log" to `security-and-trust-boundaries` instead (`observability-22`; see `observability-vs-build-tooling-findings.md`, rows 1 and 2). No studied skill states "no raw stack traces in prod", and debugging logs a full stack as diagnostic context (`build-tooling-vs-debugging-findings.md`, rows 5 and 6). Under 12F/III the file "Cross-references `security-and-trust-boundaries` on secret-handling specifics"; that skill is not among the fifteen studied.

### refactor

**M18. refactor's `principles.md` cites a Red Flag `SKILL.md` does not have, and miscounts its principles.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 12, **Refers to content the skill does not have.**

> `principles.md` says Feature Envy "Surfaces in `SKILL.md` Red Flags as a method whose body is mostly `other.foo` calls"; there is no such Red Flag, so `refactor-92` exists only in `principles.md`. Three agent applications quote Red Flags in wording `SKILL.md` does not use: "the function I'm refactoring scrolls; I'll just rename a few variables" (`refactor-54` reads "I'll just rename some variables — the function isn't *that* long"), "this change pattern keeps making me edit the same eight files" (`refactor-57`), and "this function takes seven primitives" (`refactor-58`). `principles.md` opens "All five principles come from *97 Things Every Programmer Should Know*" above six 97 principles (97/6, 97/8, 97/24, 97/31, 97/74, 97/76); `SKILL.md`'s "five contributors" is correct, since Robert C. Martin wrote both 97/8 and 97/76.

**M19. refactor sends new behavior to a TDD skill outside the set.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 13, **Refers to content outside the skill.**

> `refactor-62`: "write it under TDD per `superpowers/test-driven-development`", a skill outside the studied set, which systematic-debugging names `superpowers:test-driven-development`. The other cross-references resolve: `writing-clean-code` decision 4 (`refactor-56`), `97/30` in writing-clean-code and `Fowler/PrimitiveObsession` in domain-modeling (`refactor-89`).

### self-review

**M20. self-review's `principles.md` cites a section `SKILL.md` does not have, and `SKILL.md` cites a principle for a scan it does not cover.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 11, **Refers to content the skill does not have**

> (`principles.md` › 97/58 and 97/14, SKILL.md step 1): the 97/58 Agent application names "the standalone "A Message to the Future" section that frames the WHY of self-review" and says Rising's framing "earns its own header rather than a bullet"; SKILL.md has no such section or header. SKILL.md cites "(Rising, 97/58.)" for the ±20-line unsafe-pattern scan and the `Adjacent issues` line, and its second Red Flag cites (97/58) too, but the 97/58 distillation is about writing for a future reader and nothing in `principles.md` covers the scan. The 97/14 Agent application quotes step 9 as "frame the hand-off as a review, not a defense"; SKILL.md says "Frame your summary as a review".

### recv-review

**M21. recv-review cites an instruction-file rule that no document has.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 1, **Refers to content the skill does not have: an instruction-file rule.**

> `recv-review-12` bans "You're absolutely right!" as an "(explicit instruction-file violation)". The skill does not quote that rule, and none of the three instruction documents (`CLAUDE.md`, `PLANS.md`, `coding-quality.md`) has it, so in this repository the reason given points at nothing; the ban rests on the skill's own "NEVER".

### debugging

**M22. debugging requires two skills outside the set and gives no fallback.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 10, **Refers to content the skill does not have**

> (`debugging-47`, `-53`): Phase 4 requires "Use the `superpowers:test-driven-development` skill for writing proper failing tests" and "Use the `superpowers:verification-before-completion` skill before claiming success". Neither skill is part of this skill or of the studied set, and no fallback is given for when they are not installed.

### using-97

**M23. using-97 maps work to two skills that are not installed, and points to a missing file.**

- Source: `instructions/using-97.md`, "Findings within" bullet 11, **Refers to content the skill does not have.**

> The Overview says "You have eleven themed skills plus this bootstrap", and the map sends work to `security-and-trust-boundaries` (`using-97-13`) and `working-with-users-and-team` (`using-97-17`); neither is installed in this set, and unlike debugging (`using-97-26` to `-28`) they get no fallback. The closing line points to `CONTENT-LICENSE.md` "for attribution and takedown policy", which is not in the skill's folder.

### using-sp

**M24. using-sp sends work to skills missing from this set.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 8, **Refers to content the skill does not have: skills missing from this set.**

> `using-sp-05` and `-10` send the agent to brainstorming; `-09` names frontend-design; `-28` names subagent-driven-development, whose "Model Selection" rules and "Rulings I made" list `-29` and `-47` rely on; `codex-tools.md` names dispatching-parallel-agents and points to "`using-git-worktrees` Step 0 and `finishing-a-development-branch` Step 1" for how the detection signals of `-49` to `-51` are used; the Muse and Gemini files name prompt templates (`implementer-prompt.md`, `task-reviewer-prompt.md`, requesting-code-review's `./code-reviewer.md`; `-81`, `-89`). None is in the skill or in this set, so in this repository -05 and -10 cannot be followed and -28 cannot arise. `-11` names `superpowers:systematic-debugging`; the set has `systematic-debugging` with no namespace, and the skill does not say whether the one stands for the other.

**M25. No rule leads a Gemini agent to its reference file.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 9, **Refers to content it does not lead to: the Gemini reference file.**

> `using-sp-25`: "If your harness appears here, read its reference file for special instructions" lists Claude Code, Codex, Pi, Antigravity, Hermes Agent and Muse. `references/gemini-tools.md` (`using-sp-87` to `-93`) is not listed, though `-26` names `GEMINI.md`, so no rule leads a Gemini CLI agent to it.

### Documents (reported only)

#### PLANS.md

**M26. PLANS asks how a test was seen failing, but does not have the rule behind it.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 6, **Refers to a rule the document does not have: seeing a test fail.**

> The skeleton's `Validation` part asks, for each new or changed test, "how it was seen failing: written first, or the mutation tried" (`PLANS-88`). PLANS nowhere asks that a test be seen failing, says which failure counts, or says what "the mutation" is; the rule is in `coding-quality.md` (`coding-quality-92`), which PLANS does not name. A plan written to PLANS alone has the line without the rule behind it.

## Inconsistent strength marking in the lists

These are notes on the audit, not findings about the skills. The lists mark some kinds of passage differently from one another, and some pair rows rest on that marking. The plan's rule for the lists names "always", "must" and "never" as required and "prefer", "consider" and "when you can" as recommended. It names no rule for "should", plain statements, "invoke anyway", cross-references or `principles.md` commentary.

**N1. "Invoke anyway" overrides: required in six lists, unclear in one.**

- Source: the lists' rows, and the error-traps list's footnote 1 on `error-traps-20`.
- `error-traps-20`, unclear: "If the change touches one of these domains even slightly, **invoke anyway** — the per-domain check is short and the bugs are not."
- `observability-15`, required: If the change adds an observability call to production code even slightly, **invoke anyway** — the cardinality and trace-context bugs are not.
- `refactor-21`, required: "If you're not sure whether a change counts as a refactor, **invoke anyway**"
- `build-tooling-26`, required: "If you're not sure whether a change counts as "authoring infrastructure," **invoke anyway** — the checklist is short and skipping it produces build scripts nobody understands."
- `domain-13`, required: "If you're not sure whether a change introduces a *new domain concept* (vs. a local helper), **invoke anyway** — the decisions are cheap, mismodeled domain concepts are not."
- `self-review-11`, required: "If the change is small but introduces real logic, **invoke anyway** — the checklist is short."
- `testing-05`, required: "If you're not sure whether a change counts as 'writing a test,' **invoke anyway**"
- The error-traps list marks its override unclear because it overrides the early-stage non-triggers; observability's override has the same position against `observability-12` and is marked required.

**N2. The "See `principles.md`" line: required in one list, unclear in four, not listed in four.**

- Source: the lists' rows; the line itself is in each of those nine `SKILL.md` files. The first comparison batch flagged `clean-code-66` (plan, Milestone 3 progress).
- `clean-code-66`, required: See `principles.md` for the long-form distillations and source links.
- `api-design-74`, unclear: "See `principles.md` for the long-form distillations, citations, and source links."
- `refactor-68`, unclear: "See `principles.md` for the long-form distillations, citations, and source links."
- `build-tooling-110`, unclear: "See `principles.md` for the long-form distillations, citations, and source links."
- `domain-61`, unclear: "See `principles.md` for the long-form distillations, citations, and source links."
- The same line in error-traps, observability, self-review and testing has no row.

**N3. "Agent application" paragraphs: left out by some lists, listed by others, at three strengths.**

- Source: the lists' "Files not listed as instructions" sections and Source columns.
- clean-code, api-design, testing, observability and refactor say they left these paragraphs out. domain-modeling, error-traps and self-review list rows from them and name the paragraph in the Source column. build-tooling says neither.
- Found by searching each row's passage in its `principles.md`: api-design (`api-design-76`, `-99`), build-tooling (`-118`, `-124`, `-130`, `-151`) and refactor (`refactor-76`, `-79`, `-82`, `-83`, `-88`, `-91`) also list rows from these paragraphs, with only the principle's heading as source. No such row was found in clean-code, testing or observability.
- required in the list: `api-design-76`, `error-traps-106`, `error-traps-111`, `build-tooling-124`, `build-tooling-130`, `refactor-76`, `refactor-82`, `refactor-83`, `refactor-91`, `self-review-68`, `self-review-73`, `self-review-77`, `self-review-81`, `self-review-86`, `self-review-90`
- unclear in the list: `domain-65`, `domain-67`, `error-traps-103`, `error-traps-108`, `build-tooling-118`, `refactor-79`, `self-review-75`, `self-review-83`
- recommended in the list: `api-design-99`, `build-tooling-151`, `refactor-88`
- Two strength-mismatch rows rest on such a row: clean-code-vs-refactor 9 (`refactor-88`) and testing-vs-self-review 3 (`self-review-77`). So do four contradiction rows: api-design-vs-domain 13 (`api-design-76`), self-review-vs-CLAUDE 2 and self-review-vs-coding-quality 1 (`self-review-77`), self-review-vs-PLANS 2 (`self-review-86`).

**N4. Descriptive fragments of one `principles.md` paragraph at three strengths.**

- Source: the writing-clean-code list, 97/30 rows. The first comparison batch flagged `clean-code-93` and `-94` (plan, Milestone 3 progress).
- `clean-code-92`, recommended: every piece of knowledge should have a single, unambiguous, authoritative representation within a system. … occasional duplication for measured performance reasons (denormalization) is fine when it solves a real problem rather than an imagined one.
- `clean-code-93`, required: *Repetition in process calls for automation* — manual testing is slow and unreliable (use automated suites)
- `clean-code-94`, required: manual integration hurts (build on every check-in)
- `clean-code-95`, unclear: painful repeated processes should be standardized so there's only one way to do them.
- `clean-code-96`, unclear: *Repetition in logic calls for abstraction* — copy-pasted `if` and `switch` chains are the easiest violation to spot
- `-93` and `-94` state no imperative of their own and are marked required; `-96`, of the same form, is unclear under the list's own note d ("the instruction is implied, not stated"). Other lists mark such distillation text unclear (build-tooling note d, testing note 2, self-review note 3).

**N5. A bare "should": unclear in most lists, recommended or required in some.**

- Source: the lists' rows.
- unclear in the list: `self-review-39`, `self-review-40`, `self-review-76`, `build-tooling-29`, `build-tooling-30`, `build-tooling-31`, `build-tooling-32`, `build-tooling-46`, `coding-quality-26`, `coding-quality-27`, `clean-code-95`, `testing-71`
- recommended in the list: `build-tooling-131`, `build-tooling-132`, `testing-81`, `testing-88`, `clean-code-92`, `coding-quality-72`
- required in the list: `coding-quality-12`
- build-tooling marks its `SKILL.md` "should" rows unclear because they sit in a rigid checklist (its note a), and its `principles.md` "should" rows recommended.
- Six strength-mismatch rows set a "should" marked unclear against a required passage: clean-code-vs-build-tooling 2, clean-code-vs-self-review 1, domain-vs-coding-quality 4, self-review-vs-CLAUDE 1 and 4, testing-vs-self-review 3. In build-tooling-vs-coding-quality 2, `coding-quality-12` ("should be mockable") is marked required.

**N6. Plain statements with no modal verb: required in some lists, unclear in others.**

- Source: `pairs/plan-review-vs-CLAUDE-findings.md` row 4 and `pairs/plan-review-vs-PLANS-findings.md` rows 5, 7 and 10 ("the lists mark them differently"); the lists' notes.
- `plan-review-25`, required: Code identifiers appear as references beside a plain description, not as the description.
- `PLANS-37`, unclear: "Code identifiers appear as references beside a plain description, not as the description."
- `plan-review-20`, required: Gate ordering (plans only): every milestone validation gate uses only capabilities delivered by its own milestone or an earlier one.
- `PLANS-55`, unclear: "Every gate uses only capabilities delivered by its own milestone or an earlier one."
- `plan-review-18`, required: Rejected designs appear only in `## Rejected alternatives`, one line each.
- `PLANS-40`, unclear: "Rejected designs get one line each in `## Rejected alternatives` at the bottom, with the reason and the superseding decision ID."
- `CLAUDE-12`, required: "Specs follow the "Writing for the reader" rules in `PLANS.md`."
- `plan-review-03`, unclear: The document rules being checked are defined in `PLANS.md` ("Writing for the reader" and "Milestones"). They apply to specs as well as plans, except gate ordering, which applies only where there are milestones.
- The code-quality-review list marks a declarative standard required "because it defines the standard with no softener" (its note 1, on `cq-review-01`); the plan-review list marks `plan-review-03` unclear as "Declarative, not imperative" (its note 1). plan-review-vs-PLANS 6 counts one such difference as a strength mismatch (see Rows questioned, below).

## What each skill adds that no document says

10 entries remove 16 instructions, from 13 whole-overlap rows. 187 instructions are partly covered, from 130 partial-overlap rows with a document. 163 themes plus 14 loading-scope lines remain; their overlaps with other skills come from 193 skill-vs-skill overlap rows.

How this part was built:

- An instruction is removed when a skill-vs-document row (`CLAUDE`, `PLANS`, `coding-quality`) records it as "overlap (whole)". Each removal is quoted as its row gives it.
- An instruction is partly covered when such a row records "overlap (partial: …)". The shared part is copied from the row. The *Not covered* column is this part's reading of the two passages and the row's reason. *Nothing* means the skill's instruction fits inside the document's rule, and the row is partial only because the document says more. *Little* means only an example or a framing is left.
- Every instruction that is not removed sits in exactly one theme; a script checked this. Each theme line lists its ids by strength as the instruction list records them. It marks the partly covered ones, and names the skill-vs-skill rows that overlap any of its instructions, with their row numbers split into whole and partial.
- UT0 holds a skill's own trigger and its invoke and do-not-invoke lists. It is listed but not counted as a theme, and it is left out of the summary table.
- Coverage is counted by row. A row cites only the ids it quotes, so an instruction that restates a covered one elsewhere in the same skill counts as not covered. For example, `clean-code-60` and `clean-code-115` restate `clean-code-24`, `error-traps-83` restates `error-traps-25`, and `error-traps-104` restates `error-traps-28`, and no row cites them. The *no document overlap* counts in the summary are upper bounds for that reason.

### clean-code (`writing-clean-code`): 127 instructions

#### Covered in whole by a document: 4 removed

**The comment house rules repeat CLAUDE.md word for word.** `pairs/clean-code-vs-CLAUDE-findings.md` rows 1, 2, 3, 4 (4 rows, one finding).

- `clean-code-38`: "House rule: comments are rare" (required) — `CLAUDE-40`: "Comments are rare…" (required) Reason given: Same wording.
- `clean-code-39`: "House rule: comments are … phrased in simple language" (required) — `CLAUDE-41`: "…phrased in simple language…" (required) Reason given: Same wording.
- `clean-code-40`: "House rule: comments are … at most two short sentences" (required) — `CLAUDE-42`: "…and at most two short sentences." (required) Reason given: Same wording.
- `clean-code-41`: "never reference external documents, specs, calibration records, decision dates, or people — state the constraint itself, in place." (required) — `CLAUDE-44`: "Never reference external documents, specs, calibration records, decision dates, or people — state the constraint itself, in place." (required) Reason given: Same wording.

#### Partly covered by a document: 15

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `clean-code-01` (required) | `coding-quality-38`: `pairs/clean-code-vs-coding-quality-findings.md` #22 | write for the reader | The reason (code is read far more often than written) and the required strength; `coding-quality-38` is a preference stated against clever compactness. |
| `clean-code-24` (unclear) | `coding-quality-05`: `pairs/clean-code-vs-coding-quality-findings.md` #1 | one responsibility per class | Functions and modules, and the test by reason to change; `coding-quality-05` covers classes and tests by concept. |
| `clean-code-36` (required) | `CLAUDE-43`: `pairs/clean-code-vs-CLAUDE-findings.md` #5; `coding-quality-53`: `pairs/clean-code-vs-coding-quality-findings.md` #17 | a comment only for what the code cannot convey; the same test, applied to doc blocks | Nothing: `CLAUDE-43` is the same test and adds a second ground (a deliberately hacky implementation). |
| `clean-code-37` (required) | `coding-quality-54`: `pairs/clean-code-vs-coding-quality-findings.md` #19 | comments give the reason | That the reason for the approach is the only legitimate content of a comment; `coding-quality-54` says where a recorded reason goes. |
| `clean-code-42` (required) | `CLAUDE-45`: `pairs/clean-code-vs-CLAUDE-findings.md` #6 | no comment that says what the code does | Nothing beyond its being a check on the hunk; its other clauses repeat `clean-code-39` to `-41`, which rows 2 to 4 of the same file record as whole overlaps. |
| `clean-code-43` (required) | `CLAUDE-46`: `pairs/clean-code-vs-CLAUDE-findings.md` #8 | comments that add nothing are deleted | Improving the name or the extraction in place of the deleted comment, and comments written in the hunk itself; `CLAUDE-46` covers verbose comments already in touched code. |
| `clean-code-44` (required) | `coding-quality-27`: `pairs/clean-code-vs-coding-quality-findings.md` #6; `coding-quality-45`: `pairs/clean-code-vs-coding-quality-findings.md` #7; `coding-quality-48`: `pairs/clean-code-vs-coding-quality-findings.md` #21 | no duplicated logic; one source for repeated data, here error messages; no speculative trade for performance | DRY for data and process, and the measured-performance exception; the documents cover duplicated method logic, error message strings and speculative micro-optimization. |
| `clean-code-48` (required) | `coding-quality-13`: `pairs/clean-code-vs-coding-quality-findings.md` #8 | no abstraction that is not needed | The named kinds (parameters, configuration knobs, extension points) and the hypothetical-future-maintainer ground. |
| `clean-code-57` (required) | `coding-quality-06`: `pairs/clean-code-vs-coding-quality-findings.md` #2 | a class must not gather unrelated responsibilities | The test "what changes for what reason". |
| `clean-code-63` (required) | `coding-quality-50`: `pairs/clean-code-vs-coding-quality-findings.md` #18 | no comment that restates the code, here introductory doc blocks | Every comment, not only introductory doc blocks; and improving the code in place of a restating comment. |
| `clean-code-83` (required) | `coding-quality-30`: `pairs/clean-code-vs-coding-quality-findings.md` #9 | keep parameter lists short | The limit of four; `coding-quality-30` starts looking for a missing concept above three. |
| `clean-code-84` (recommended) | `coding-quality-22`: `pairs/clean-code-vs-coding-quality-findings.md` #13 | a small interface | Nothing: `coding-quality-22` is wider and required where this is recommended. |
| `clean-code-85` (required) | `coding-quality-02`: `pairs/clean-code-vs-coding-quality-findings.md` #11 | behavior sits with the state it governs | Getters that leak internal state, named as a liability; required where `coding-quality-02` is a preference. |
| `clean-code-86` (unclear) | `coding-quality-23`: `pairs/clean-code-vs-coding-quality-findings.md` #12 | no way for callers to break a class's invariants | Nothing: `coding-quality-23` is wider (mutable references too) and required where this is unclear. |
| `clean-code-103` (required) | `CLAUDE-45`: `pairs/clean-code-vs-CLAUDE-findings.md` #7 | the reason for a change stays out of comments | The positive half: the explanation of a change goes in the version control message. |

#### Themes left after removal: 14, plus loading scope

- **UT0 (loading scope, not counted). When to load and when not to** 13 instructions. trigger: `clean-code-T`; required: `clean-code-02`, `clean-code-03`, `clean-code-04`, `clean-code-05`, `clean-code-06`, `clean-code-07`, `clean-code-08`, `clean-code-09`, `clean-code-10`, `clean-code-11`, `clean-code-12`, `clean-code-13`. Also covered by: `using-97` (`pairs/clean-code-vs-using-97-findings.md` whole 1; partial 2, 6, 7); `using-sp` (`pairs/clean-code-vs-using-sp-findings.md` partial 2).
- **UT1. Simplicity by deleting; salvage close-to-working code, retype the rest** 11 instructions. required: `clean-code-14`, `clean-code-15`, `clean-code-17`, `clean-code-50`, `clean-code-108`, `clean-code-110`, `clean-code-111`, `clean-code-113`; recommended: `clean-code-101`; unclear: `clean-code-16`, `clean-code-112`. No other skill overlaps it.
- **UT2. Reason semi-formally in chunks of under ten lines, with a state property at each end** 5 instructions. required: `clean-code-18`, `clean-code-20`; unclear: `clean-code-19`, `clean-code-73`, `clean-code-74`. No other skill overlaps it.
- **UT3. Find examples in domain terms first and let them pick domain types over primitives** 8 instructions. required: `clean-code-21`, `clean-code-22`, `clean-code-23`, `clean-code-64`, `clean-code-125`, `clean-code-126`; unclear: `clean-code-55`, `clean-code-118`. Also covered by: `api-design` (`pairs/clean-code-vs-api-design-findings.md` whole 4; partial 2, 3); `domain` (`pairs/clean-code-vs-domain-findings.md` partial 4, 5, 6, 9).
- **UT4. One reason to change per unit; split along axes of change** 13 instructions. required: `clean-code-25`, `clean-code-26`, `clean-code-27`, `clean-code-51`, `clean-code-57`, `clean-code-60`, `clean-code-105`, `clean-code-106`, `clean-code-114`, `clean-code-116`; recommended: `clean-code-117`; unclear: `clean-code-24`, `clean-code-115`. Partly covered by a document: `clean-code-24`, `clean-code-57`. Also covered by: `api-design` (`pairs/clean-code-vs-api-design-findings.md` partial 5, 6); `refactor` (`pairs/clean-code-vs-refactor-findings.md` whole 6, 7; partial 8, 9, 17).
- **UT5. Layout as a tool for the reader: formatter for the basics, line breaks and blank lines for intent, compact** 9 instructions. required: `clean-code-28`, `clean-code-29`, `clean-code-30`, `clean-code-32`, `clean-code-79`; recommended: `clean-code-31`; unclear: `clean-code-70`, `clean-code-71`, `clean-code-72`. No other skill overlaps it.
- **UT6. Names in domain terms that read correctly without the surrounding lines** 8 instructions. required: `clean-code-33`, `clean-code-34`, `clean-code-35`, `clean-code-61`, `clean-code-80`, `clean-code-104`; unclear: `clean-code-56`, `clean-code-120`. Also covered by: `domain` (`pairs/clean-code-vs-domain-findings.md` partial 3).
- **UT7. Comment only what the code cannot say; fix the code instead; explain a change in the commit message** 13 instructions. required: `clean-code-36`, `clean-code-37`, `clean-code-42`, `clean-code-43`, `clean-code-52`, `clean-code-63`, `clean-code-89`, `clean-code-90`, `clean-code-91`, `clean-code-102`, `clean-code-103`; unclear: `clean-code-88`, `clean-code-123`. Partly covered by a document: `clean-code-36`, `clean-code-37`, `clean-code-42`, `clean-code-43`, `clean-code-63`, `clean-code-103`. Also covered by: `build-tooling` (`pairs/clean-code-vs-build-tooling-findings.md` partial 7); `refactor` (`pairs/clean-code-vs-refactor-findings.md` partial 16); `self-review` (`pairs/clean-code-vs-self-review-findings.md` whole 1; partial 4).
- **UT8. No dead code and no commented-out code** 3 instructions. required: `clean-code-62`; unclear: `clean-code-53`, `clean-code-87`. Also covered by: `build-tooling` (`pairs/clean-code-vs-build-tooling-findings.md` partial 5, 6); `refactor` (`pairs/clean-code-vs-refactor-findings.md` partial 14); `recv-review` (`pairs/clean-code-vs-recv-review-findings.md` partial 2).
- **UT9. One authoritative representation; duplication only with a recorded reason** 6 instructions. required: `clean-code-44`, `clean-code-45`, `clean-code-65`; recommended: `clean-code-92`; unclear: `clean-code-54`, `clean-code-96`. Partly covered by a document: `clean-code-44`. Also covered by: `error-traps` (`pairs/clean-code-vs-error-traps-findings.md` partial 4); `domain` (`pairs/clean-code-vs-domain-findings.md` partial 8); `build-tooling` (`pairs/clean-code-vs-build-tooling-findings.md` partial 4).
- **UT10. No speculative generality: no knobs, hooks or layers for a hypothetical future** 10 instructions. required: `clean-code-46`, `clean-code-47`, `clean-code-48`, `clean-code-49`, `clean-code-58`, `clean-code-59`; unclear: `clean-code-97`, `clean-code-98`, `clean-code-99`, `clean-code-100`. Partly covered by a document: `clean-code-48`. Also covered by: `recv-review` (`pairs/clean-code-vs-recv-review-findings.md` partial 1).
- **UT11. Automate and standardize a repeated process** 3 instructions. required: `clean-code-93`, `clean-code-94`; unclear: `clean-code-95`. Also covered by: `testing` (`pairs/clean-code-vs-testing-findings.md` partial 4); `build-tooling` (`pairs/clean-code-vs-build-tooling-findings.md` partial 1, 2).
- **UT12. Small units and narrow scope: short functions and parameter lists, no goto, no modifiable globals, immutability** 11 instructions. required: `clean-code-75`, `clean-code-76`, `clean-code-77`, `clean-code-81`, `clean-code-82`, `clean-code-83`; recommended: `clean-code-78`; unclear: `clean-code-67`, `clean-code-68`, `clean-code-69`, `clean-code-121`. Partly covered by a document: `clean-code-83`. Also covered by: `error-traps` (`pairs/clean-code-vs-error-traps-findings.md` partial 2); `domain` (`pairs/clean-code-vs-domain-findings.md` partial 7); `refactor` (`pairs/clean-code-vs-refactor-findings.md` partial 15).
- **UT13. Encapsulation: narrow interfaces, ask the object to do work, no invariant-breaking setters** 3 instructions. required: `clean-code-85`; recommended: `clean-code-84`; unclear: `clean-code-86`. Partly covered by a document: `clean-code-84`, `clean-code-85`, `clean-code-86`. Also covered by: `api-design` (`pairs/clean-code-vs-api-design-findings.md` partial 9, 10, 11); `domain` (`pairs/clean-code-vs-domain-findings.md` partial 10); `refactor` (`pairs/clean-code-vs-refactor-findings.md` partial 18).
- **UT14. Write for the next reader and for the long term** 7 instructions. required: `clean-code-01`, `clean-code-66`, `clean-code-107`, `clean-code-109`, `clean-code-119`; unclear: `clean-code-122`, `clean-code-124`. Partly covered by a document: `clean-code-01`. Also covered by: `testing` (`pairs/clean-code-vs-testing-findings.md` partial 2).

### api-design (`api-and-interface-design`): 103 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 12

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `api-design-01` (required) | `coding-quality-22`: `pairs/api-design-vs-coding-quality-findings.md` #1 | an API is hard to call incorrectly | The "easy to use correctly" half, and its standing as the rule every other decision serves. |
| `api-design-27` (required) | `coding-quality-02`: `pairs/api-design-vs-coding-quality-findings.md` #3 | behavior sits with the state it depends on | Nothing in substance; required where `coding-quality-02` is a preference. |
| `api-design-31` (unclear) | `coding-quality-05`, `coding-quality-06`: `pairs/api-design-vs-coding-quality-findings.md` #10 | one concept per class or exported surface | The test by callers' reasons to depend on an export, against concepts per class. |
| `api-design-33` (required) | `coding-quality-14`, `coding-quality-70`: `pairs/api-design-vs-coding-quality-findings.md` #6 | duplication stays until a shared abstraction is shown to fit | The test for extracting: a shared concept that can be named in the domain; required where the documents prefer. |
| `api-design-42` (required) | `coding-quality-12`: `pairs/api-design-vs-coding-quality-findings.md` #12 | types are designed so that their users' tests can substitute them | Nothing: `coding-quality-12` asks for the same design constraint. |
| `api-design-43` (required) | `coding-quality-09`: `pairs/api-design-vs-coding-quality-findings.md` #5 | polymorphism instead of branching on type | Nothing in substance; required where `coding-quality-09` is a preference. |
| `api-design-45` (required) | `coding-quality-09`: `pairs/api-design-vs-coding-quality-findings.md` #5 | polymorphism instead of branching on type | The duty to justify a conditional that is kept. |
| `api-design-49` (required) | `coding-quality-23`: `pairs/api-design-vs-coding-quality-findings.md` #4 | no setter or mutable state that lets callers bypass the type's rules | Moving the business rule onto the type as behavior, beyond forbidding the exposure. |
| `api-design-53` (required) | `coding-quality-12`: `pairs/api-design-vs-coding-quality-findings.md` #12 | types are designed so that their users' tests can substitute them | That marking everything final or sealed is what makes an API untestable for its users. |
| `api-design-57` (required) | `coding-quality-17`, `coding-quality-25`: `pairs/api-design-vs-coding-quality-findings.md` #11 | no second concern is added to an existing class because it is convenient | The fix (split the class) and the reason-to-depend test. |
| `api-design-58` (required) | `coding-quality-46`: `pairs/api-design-vs-coding-quality-findings.md` #9 | no shallow wrapper that only forwards | Thin forwarding methods in general and the deep-module rule; `coding-quality-46` covers constructor wrappers only. |
| `api-design-93` (recommended) | `coding-quality-22`: `pairs/api-design-vs-coding-quality-findings.md` #2 | a small API surface | Fewer, more powerful methods that hide complexity, beyond small size. |

#### Themes left after removal: 14, plus loading scope

- **UT0 (loading scope, not counted). When to load and when not to** 15 instructions. trigger: `api-design-T`; required: `api-design-05`, `api-design-06`, `api-design-07`, `api-design-08`, `api-design-09`, `api-design-10`, `api-design-11`, `api-design-12`, `api-design-13`, `api-design-14`, `api-design-15`, `api-design-16`, `api-design-17`, `api-design-18`. Also covered by: `using-97` (`pairs/api-design-vs-using-97-findings.md` whole 1); `using-sp` (`pairs/api-design-vs-using-sp-findings.md` partial 2).
- **UT1. Easy to use correctly, hard to use incorrectly: the headline rule the others serve** 4 instructions. required: `api-design-01`, `api-design-02`, `api-design-65`; unclear: `api-design-21`. Partly covered by a document: `api-design-01`. No other skill overlaps it.
- **UT2. Write realistic call sites before the API exists; iterate on observed misuse** 4 instructions. required: `api-design-20`, `api-design-64`; recommended: `api-design-78`, `api-design-79`. Also covered by: `testing` (`pairs/api-design-vs-testing-findings.md` partial 4); `domain` (`pairs/api-design-vs-domain-findings.md` partial 14).
- **UT3. Prevent errors at the call site: remove the error condition, parse leniently, smart defaults, cues, undo** 16 instructions. required: `api-design-22`, `api-design-23`, `api-design-25`, `api-design-47`, `api-design-55`, `api-design-59`, `api-design-94`, `api-design-95`; recommended: `api-design-24`, `api-design-80`, `api-design-81`, `api-design-82`, `api-design-83`, `api-design-84`, `api-design-85`; unclear: `api-design-26`. Also covered by: `error-traps` (`pairs/api-design-vs-error-traps-findings.md` partial 4).
- **UT4. Encapsulate behavior with the state it depends on; no manager class over plain records** 5 instructions. required: `api-design-27`, `api-design-28`, `api-design-29`, `api-design-49`, `api-design-66`. Partly covered by a document: `api-design-27`, `api-design-49`. Also covered by: `clean-code` (`pairs/clean-code-vs-api-design-findings.md` partial 9, 10); `domain` (`pairs/api-design-vs-domain-findings.md` partial 9, 10, 11); `refactor` (`pairs/api-design-vs-refactor-findings.md` partial 4).
- **UT5. One coherent reason to depend on an export; deep modules over thin forwarders** 6 instructions. required: `api-design-30`, `api-design-57`, `api-design-58`; recommended: `api-design-93`; unclear: `api-design-31`, `api-design-87`. Partly covered by a document: `api-design-31`, `api-design-57`, `api-design-58`, `api-design-93`. Also covered by: `clean-code` (`pairs/clean-code-vs-api-design-findings.md` partial 5, 6, 11); `refactor` (`pairs/api-design-vs-refactor-findings.md` partial 2).
- **UT6. Do not extract a shared API until the contexts are shared and the concept has a domain name** 6 instructions. required: `api-design-32`, `api-design-33`, `api-design-50`, `api-design-72`, `api-design-75`, `api-design-76`. Partly covered by a document: `api-design-33`. Also covered by: `refactor` (`pairs/api-design-vs-refactor-findings.md` partial 3).
- **UT7. Domain types over primitives; parse, do not validate, at the boundary** 8 instructions. required: `api-design-51`, `api-design-62`, `api-design-67`, `api-design-100`; recommended: `api-design-34`; unclear: `api-design-35`, `api-design-101`, `api-design-102`. Also covered by: `clean-code` (`pairs/clean-code-vs-api-design-findings.md` whole 4; partial 2, 3); `error-traps` (`pairs/api-design-vs-error-traps-findings.md` partial 1); `domain` (`pairs/api-design-vs-domain-findings.md` whole 5; partial 3, 4, 6, 16); `refactor` (`pairs/api-design-vs-refactor-findings.md` partial 5); `debugging` (`pairs/api-design-vs-debugging-findings.md` partial 1).
- **UT8. Model state explicitly and reject illegal operations by type or guard** 10 instructions. required: `api-design-36`, `api-design-37`, `api-design-52`, `api-design-68`; recommended: `api-design-88`, `api-design-89`, `api-design-90`, `api-design-91`; unclear: `api-design-38`, `api-design-92`. Also covered by: `testing` (`pairs/api-design-vs-testing-findings.md` partial 4); `domain` (`pairs/api-design-vs-domain-findings.md` partial 7).
- **UT9. Design vocabulary, not conveniences: no flag that flips an operation's meaning** 4 instructions. required: `api-design-39`, `api-design-40`, `api-design-48`, `api-design-69`. No other skill overlaps it.
- **UT10. Test the code that uses the API; locked-down APIs are untestable for callers** 5 instructions. required: `api-design-41`, `api-design-42`, `api-design-53`, `api-design-70`, `api-design-77`. Partly covered by a document: `api-design-42`, `api-design-53`. Also covered by: `error-traps` (`pairs/api-design-vs-error-traps-findings.md` partial 5); `testing` (`pairs/api-design-vs-testing-findings.md` partial 3).
- **UT11. Polymorphism before branching on type tags; justify a kept conditional** 6 instructions. required: `api-design-43`, `api-design-44`, `api-design-45`, `api-design-54`, `api-design-71`, `api-design-86`. Partly covered by a document: `api-design-43`, `api-design-45`. No other skill overlaps it.
- **UT12. Subtypes must be substitutable; prefer composition** 6 instructions. required: `api-design-60`, `api-design-96`, `api-design-97`; recommended: `api-design-61`, `api-design-99`; unclear: `api-design-98`. No other skill overlaps it.
- **UT13. Internal APIs follow the same rules; any observable behavior will be depended on** 2 instructions. required: `api-design-56`, `api-design-63`. No other skill overlaps it.
- **UT14. Run as a rigid checklist: decisions in order, stop when blocked, not done until every box is checked** 6 instructions. required: `api-design-03`, `api-design-04`, `api-design-19`, `api-design-46`, `api-design-73`; unclear: `api-design-74`. No other skill overlaps it.

### error-traps (`error-and-correctness-traps`): 122 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 9

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `error-traps-25` (required) | `coding-quality-40`: `pairs/error-traps-vs-coding-quality-findings.md` #1 | no error is silently ignored | The named form (the empty `catch`), stated as a "Never" rule; `coding-quality-40` states the general rule. |
| `error-traps-26` (required) | `coding-quality-40`: `pairs/error-traps-vs-coding-quality-findings.md` #1 | no error is silently ignored | The named forms: ignored return codes and `errno`. |
| `error-traps-28` (required) | `coding-quality-41`: `pairs/error-traps-vs-coding-quality-findings.md` #2 | failure modes are visible to the caller or reader | Where the failure modes go: into the interface. |
| `error-traps-33` (required) | `coding-quality-84`: `pairs/error-traps-vs-coding-quality-findings.md` #9 | approximate values are compared with a tolerance | Scaling the tolerance to magnitude and machine epsilon, in production code; `coding-quality-84` asks only for a justified tolerance in tests. |
| `error-traps-46` (required) | `coding-quality-47`: `pairs/error-traps-vs-coding-quality-findings.md` #6 | avoid obvious inefficiencies | The named cases: loop invariants, repeated DB lookups, config parses, regex compiles. |
| `error-traps-48` (required) | `coding-quality-48`: `pairs/error-traps-vs-coding-quality-findings.md` #7 | no performance change on speculation | Measuring; `coding-quality-48` forbids giving up clarity on speculation but does not ask for measurement. |
| `error-traps-51` (required) | `coding-quality-11`: `pairs/error-traps-vs-coding-quality-findings.md` #3 | a dependency is passed in, typed by an interface | Restricting global access to a few construction sites; required for singletons where `coding-quality-11` prefers injection for all dependencies. |
| `error-traps-94` (required) | `CLAUDE-61`: `pairs/error-traps-vs-CLAUDE-findings.md` #3 | a performance result is checked by running the real thing, not by reasoning from the code | Any performance claim, not only a user-visible goal being verified. |
| `error-traps-95` (required) | `coding-quality-12`: `pairs/error-traps-vs-coding-quality-findings.md` #4 | a dependency can be replaced in tests through an interface | That a new singleton must be justified and narrowly scoped. |

#### Themes left after removal: 13, plus loading scope

- **UT0 (loading scope, not counted). When to load and when not to** 18 instructions. trigger: `error-traps-T`; required: `error-traps-04`, `error-traps-05`, `error-traps-06`, `error-traps-07`, `error-traps-08`, `error-traps-09`, `error-traps-10`, `error-traps-11`, `error-traps-12`, `error-traps-13`, `error-traps-14`, `error-traps-15`, `error-traps-16`, `error-traps-17`, `error-traps-18`, `error-traps-19`; unclear: `error-traps-20`. Also covered by: `using-97` (`pairs/error-traps-vs-using-97-findings.md` whole 1).
- **UT1. Stakes calibration: the checks are for production code, not MVPs, prototypes, dev tools or one-off scripts** 2 instructions. recommended: `error-traps-03`, `error-traps-117`. Also covered by: `observability` (`pairs/error-traps-vs-observability-findings.md` partial 2); `build-tooling` (`pairs/error-traps-vs-build-tooling-findings.md` whole 5); `using-97` (`pairs/error-traps-vs-using-97-findings.md` whole 2; partial 3).
- **UT2. Run as a rigid per-domain checklist; not done until every box that applies is checked** 5 instructions. required: `error-traps-01`, `error-traps-02`, `error-traps-64`, `error-traps-81`, `error-traps-101`. No other skill overlaps it.
- **UT3. Separate business exceptions from technical ones, with distinct types** 8 instructions. required: `error-traps-21`, `error-traps-22`, `error-traps-24`, `error-traps-65`, `error-traps-82`; unclear: `error-traps-23`, `error-traps-102`, `error-traps-103`. Also covered by: `domain` (`pairs/error-traps-vs-domain-findings.md` partial 4).
- **UT4. Never swallow an error: no empty catch, no ignored return code; expose error conditions in the interface** 10 instructions. required: `error-traps-25`, `error-traps-26`, `error-traps-27`, `error-traps-28`, `error-traps-66`, `error-traps-83`, `error-traps-104`, `error-traps-105`, `error-traps-106`; unclear: `error-traps-29`. Partly covered by a document: `error-traps-25`, `error-traps-26`, `error-traps-28`. Also covered by: `api-design` (`pairs/api-design-vs-error-traps-findings.md` partial 4); `domain` (`pairs/error-traps-vs-domain-findings.md` partial 2); `self-review` (`pairs/error-traps-vs-self-review-findings.md` partial 1); `using-97` (`pairs/error-traps-vs-using-97-findings.md` partial 6).
- **UT5. Do not rely on unexplained magic: find the owner or document it** 6 instructions. required: `error-traps-31`, `error-traps-67`, `error-traps-84`; unclear: `error-traps-30`, `error-traps-107`, `error-traps-108`. Also covered by: `build-tooling` (`pairs/error-traps-vs-build-tooling-findings.md` partial 1); `self-review` (`pairs/error-traps-vs-self-review-findings.md` partial 2).
- **UT6. Floating point: tolerance scaled to magnitude, catastrophic cancellation, decimal for money** 13 instructions. required: `error-traps-32`, `error-traps-33`, `error-traps-34`, `error-traps-35`, `error-traps-36`, `error-traps-68`, `error-traps-69`, `error-traps-85`, `error-traps-86`, `error-traps-87`, `error-traps-88`, `error-traps-109`, `error-traps-110`. Partly covered by a document: `error-traps-33`. No other skill overlaps it.
- **UT7. Message passing over shared mutable state** 5 instructions. required: `error-traps-37`, `error-traps-38`, `error-traps-89`; recommended: `error-traps-113`; unclear: `error-traps-70`. No other skill overlaps it.
- **UT8. Count remote calls per user action; batch, parallelize or cache** 5 instructions. required: `error-traps-39`, `error-traps-40`, `error-traps-72`, `error-traps-90`, `error-traps-111`. No other skill overlaps it.
- **UT9. Retry with backoff, jitter and a cap; idempotency on the server** 5 instructions. required: `error-traps-41`, `error-traps-42`, `error-traps-71`, `error-traps-91`; unclear: `error-traps-43`. No other skill overlaps it.
- **UT10. Performance: structure by access pattern, hoist invariants, respect the cache, measure, use libraries** 13 instructions. required: `error-traps-44`, `error-traps-45`, `error-traps-46`, `error-traps-47`, `error-traps-48`, `error-traps-73`, `error-traps-74`, `error-traps-92`, `error-traps-93`, `error-traps-94`, `error-traps-115`; unclear: `error-traps-112`, `error-traps-116`. Partly covered by a document: `error-traps-46`, `error-traps-48`, `error-traps-94`. Also covered by: `clean-code` (`pairs/clean-code-vs-error-traps-findings.md` partial 4).
- **UT11. Resist singletons; hide one behind an interface and inject it** 6 instructions. required: `error-traps-50`, `error-traps-51`, `error-traps-75`, `error-traps-95`, `error-traps-114`; unclear: `error-traps-49`. Partly covered by a document: `error-traps-51`, `error-traps-95`. Also covered by: `clean-code` (`pairs/clean-code-vs-error-traps-findings.md` partial 2); `api-design` (`pairs/api-design-vs-error-traps-findings.md` partial 5).
- **UT12. Production resilience: explicit timeouts, circuit breakers, bulkheads, bounded queues** 17 instructions. required: `error-traps-53`, `error-traps-54`, `error-traps-55`, `error-traps-56`, `error-traps-57`, `error-traps-58`, `error-traps-59`, `error-traps-76`, `error-traps-77`, `error-traps-78`, `error-traps-79`, `error-traps-96`, `error-traps-97`, `error-traps-98`, `error-traps-99`; recommended: `error-traps-118`; unclear: `error-traps-52`. No other skill overlaps it.
- **UT13. Fail fast: validate at the entry, check breakers and flags before expensive setup** 9 instructions. required: `error-traps-60`, `error-traps-61`, `error-traps-62`, `error-traps-63`, `error-traps-80`, `error-traps-100`, `error-traps-119`, `error-traps-120`, `error-traps-121`. Also covered by: `api-design` (`pairs/api-design-vs-error-traps-findings.md` partial 1).

### testing (`testing-discipline`): 92 instructions

#### Covered in whole by a document: 6 removed

**Asserting the contract rather than an incidental of the implementation is a coding-quality.md rule.** `pairs/testing-vs-coding-quality-findings.md` row 2.

- `testing-10`: "**Assert the required behavior, not an incidental of the current implementation.** …" (required); `testing-62`: done when: "The assertion targets the contract, not an incidental of the current implementation." (required) — `coding-quality-80`: "Assert only what the requirement guarantees: the outcome a user or caller can observe." (required); `coding-quality-81`: "Do not assert internal or incidental details that can change without breaking the requirement, …" (required) Reason given: coding-quality lists kinds of incidental detail and adds asserting the relationship instead (`coding-quality-82`); testing-discipline gives the comparator example (`testing-49`).

**The flaky-test repair repeats coding-quality.md's steps and points to it for the outcomes.** `pairs/testing-vs-coding-quality-findings.md` row 14.

- `testing-44`: "**Repairing a flaky test:** find out first whether it shows a product bug." (required); `testing-45`: "Then take one of the three outcomes in `coding-quality.md`" (required); `testing-46`: "and name it in the commit message." (required) — `coding-quality-135`: "Check whether the failure reveals a product bug" (required); `coding-quality-136`: "then take one of three outcomes …: make it deterministic; move the timing-sensitive part to a level where timing can be controlled; or remove the test and record the coverage gap." (required); `coding-quality-137`: "[take one of three outcomes] and say which in the commit message" (required) Reason given: testing-discipline restates the first and last step and points to coding-quality for the outcomes. coding-quality also bars weakening assertions or raising timeouts (`coding-quality-134`), which testing-discipline does not repeat.

**Searching for an existing test first is a coding-quality.md rule.** `pairs/testing-vs-coding-quality-findings.md` row 16.

- `testing-34`: "**Find the test's home.** Search the test folders for an existing test of the behavior" (required) — `coding-quality-131`: "Search for an existing test before adding one." (required)

#### Partly covered by a document: 24

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `testing-11` (required) | `coding-quality-88`: `pairs/testing-vs-coding-quality-findings.md` #4 | concrete inputs with exact expected outputs, not a loose property that wrong answers also meet | Little: the empty-collection example of a precise postcondition. |
| `testing-12` (required) | `coding-quality-88`: `pairs/testing-vs-coding-quality-findings.md` #4 | concrete inputs with exact expected outputs, not a loose property that wrong answers also meet | Nothing: `coding-quality-88` asks for exact values for concrete inputs. |
| `testing-17` (required) | `coding-quality-76`: `pairs/testing-vs-coding-quality-findings.md` #7 | the test name states the scenario in domain terms | The entry point in the name. |
| `testing-31` (required) | `CLAUDE-25`: `pairs/testing-vs-CLAUDE-findings.md` #1 | `coding-quality.md` is read before tests are written | Nothing: it points to `coding-quality.md`, which `CLAUDE-25` already has read in full before any code change. |
| `testing-32` (required) | `CLAUDE-57`, `CLAUDE-58`: `pairs/testing-vs-CLAUDE-findings.md` #3; `coding-quality-75`: `pairs/testing-vs-coding-quality-findings.md` #6; `PLANS-88`: `pairs/testing-vs-PLANS-findings.md` #2 | one sentence states what the user relies on, and the check proves that rather than how the code works; each test checks one claim a user or caller relies on; the requirement a new test protects and how it was seen failing are written down | Writing the sentence first, for each test, before the test. |
| `testing-33` (required) | `CLAUDE-57`, `CLAUDE-58`: `pairs/testing-vs-CLAUDE-findings.md` #3; `coding-quality-75`: `pairs/testing-vs-coding-quality-findings.md` #6 | one sentence states what the user relies on, and the check proves that rather than how the code works; each test checks one claim a user or caller relies on | That the test name states the sentence. |
| `testing-35` (required) | `coding-quality-132`: `pairs/testing-vs-coding-quality-findings.md` #17 | shared test helpers are reused, not copied | Where the helpers are: the project's agent documentation says. |
| `testing-36` (required) | `CLAUDE-60`: `pairs/testing-vs-CLAUDE-findings.md` #2; `coding-quality-92`, `coding-quality-94`: `pairs/testing-vs-coding-quality-findings.md` #10 | a new or changed test is seen failing for the right reason; the behavior a test names is broken to confirm it fails with a readable message; a test that still passes never reaches it | Every new test, not only one used as evidence. |
| `testing-38` (required) | `coding-quality-92`, `coding-quality-94`: `pairs/testing-vs-coding-quality-findings.md` #10 | the behavior a test names is broken to confirm it fails with a readable message; a test that still passes never reaches it | Nothing: `coding-quality-92` and `-94` give the same step. |
| `testing-39` (required) | `coding-quality-96`: `pairs/testing-vs-coding-quality-findings.md` #12 | a negative test creates the conditions, then waits | Nothing: `coding-quality-96` says more (how long to wait). |
| `testing-40` (required) | `coding-quality-98`: `pairs/testing-vs-coding-quality-findings.md` #13 | an ordering test holds the first step open | Nothing: `coding-quality-98` adds the check that the second step has not started. |
| `testing-41` (required) | `PLANS-88`: `pairs/testing-vs-PLANS-findings.md` #2 | the requirement a new test protects and how it was seen failing are written down | Naming the mutation tried in the commit message, for subtle properties; PLANS records it in the plan. |
| `testing-47` (required) | `coding-quality-138`: `pairs/testing-vs-coding-quality-findings.md` #15 | a test's name changes when what it checks changes | Nothing: `coding-quality-138` is the general rule; the skill says it inside a flaky-test repair. |
| `testing-50` (required) | `coding-quality-88`: `pairs/testing-vs-coding-quality-findings.md` #4 | concrete inputs with exact expected outputs, not a loose property that wrong answers also meet | Nothing in substance: the sort example. |
| `testing-58` (required) | `coding-quality-12`: `pairs/testing-vs-coding-quality-findings.md` #19 | testability is fixed in the production design, not worked around in the test | Setup that dwarfs the assertion as the sign of a design problem. |
| `testing-59` (required) | `coding-quality-81`, `coding-quality-87`: `pairs/testing-vs-coding-quality-findings.md` #3 | call counts on mocks are not asserted unless the interaction is the contract | Nothing: `coding-quality-87` also states when an interaction may be asserted. |
| `testing-60` (required) | `coding-quality-109`, `coding-quality-110`: `pairs/testing-vs-coding-quality-findings.md` #18 | each test's inputs are explicit and its own, not left in shared or external state | Building the fixture in the test or a named function so the reader sees it. |
| `testing-61` (required) | `coding-quality-75`, `coding-quality-79`: `pairs/testing-vs-coding-quality-findings.md` #8 | a test that would check several separate things is split into tests that check one each | Named parameterized cases as an alternative to splitting. |
| `testing-64` (required) | `coding-quality-76`: `pairs/testing-vs-coding-quality-findings.md` #7 | the test name states the scenario in domain terms | The entry point in the name. |
| `testing-67` (required) | `CLAUDE-60`: `pairs/testing-vs-CLAUDE-findings.md` #2; `coding-quality-92`, `coding-quality-94`: `pairs/testing-vs-coding-quality-findings.md` #10 | a new or changed test is seen failing for the right reason; the behavior a test names is broken to confirm it fails with a readable message; a test that still passes never reaches it | The one accepted way: a deliberate bug on a private branch, for every new test. |
| `testing-84` (required) | `coding-quality-12`: `pairs/testing-vs-coding-quality-findings.md` #19 | testability is fixed in the production design, not worked around in the test | Reacting to a test that is hard to write by reshaping the production code rather than mocking harder. |
| `testing-87` (unclear) | `coding-quality-75`, `coding-quality-79`: `pairs/testing-vs-coding-quality-findings.md` #8 | a test that would check several separate things is split into tests that check one each | The other fixes: a named fixture or factory function. |
| `testing-90` (unclear) | `coding-quality-109`, `coding-quality-110`: `pairs/testing-vs-coding-quality-findings.md` #18 | each test's inputs are explicit and its own, not left in shared or external state | A named factory function, so every input is visible to the reader. |
| `testing-91` (required) | `coding-quality-75`, `coding-quality-79`: `pairs/testing-vs-coding-quality-findings.md` #8 | a test that would check several separate things is split into tests that check one each | The ban on branching inside a test body that changes which assertion runs. |

#### Themes left after removal: 13, plus loading scope

- **UT0 (loading scope, not counted). When to load and when not to** 4 instructions. trigger: `testing-T`; required: `testing-03`, `testing-04`, `testing-05`. Also covered by: `cq-review` (`pairs/testing-vs-cq-review-findings.md` whole 4); `using-97` (`pairs/testing-vs-using-97-findings.md` partial 1, 2); `using-sp` (`pairs/testing-vs-using-sp-findings.md` partial 2).
- **UT1. Run as a rigid checklist; do not commit until it is satisfied** 6 instructions. required: `testing-01`, `testing-02`, `testing-06`, `testing-07`, `testing-48`, `testing-70`. No other skill overlaps it.
- **UT2. The test is part of the change, not optional polish** 3 instructions. required: `testing-08`, `testing-09`, `testing-54`. Also covered by: `clean-code` (`pairs/clean-code-vs-testing-findings.md` partial 2); `domain` (`pairs/testing-vs-domain-findings.md` partial 1); `debugging` (`pairs/testing-vs-debugging-findings.md` partial 5).
- **UT3. Assert the contract precisely, with concrete input and output pairs; do not over-specify mocks or internals** 11 instructions. required: `testing-11`, `testing-12`, `testing-49`, `testing-50`, `testing-59`, `testing-63`, `testing-75`; recommended: `testing-13`; unclear: `testing-74`, `testing-76`, `testing-89`. Partly covered by a document: `testing-11`, `testing-12`, `testing-50`, `testing-59`. No other skill overlaps it.
- **UT4. Write the requirement sentence first; the name states it and the assertion checks it** 2 instructions. required: `testing-32`, `testing-33`. Partly covered by a document: `testing-32`, `testing-33`. Also covered by: `cq-review` (`pairs/testing-vs-cq-review-findings.md` partial 2).
- **UT5. Write the test for the next reader: context, call, result in view; scaffolding behind helpers; one behavior per test, no branching** 11 instructions. required: `testing-14`, `testing-15`, `testing-16`, `testing-55`, `testing-61`, `testing-65`, `testing-91`; recommended: `testing-88`; unclear: `testing-80`, `testing-83`, `testing-87`. Partly covered by a document: `testing-61`, `testing-87`, `testing-91`. Also covered by: `self-review` (`pairs/testing-vs-self-review-findings.md` partial 2).
- **UT6. Name the scenario and the entry point; rename when the scenario changes** 5 instructions. required: `testing-17`, `testing-47`, `testing-57`, `testing-64`; recommended: `testing-81`. Partly covered by a document: `testing-17`, `testing-47`, `testing-64`. No other skill overlaps it.
- **UT7. Watch the test fail for the right reason: a deliberate bug on a private branch; negative and ordering tests** 9 instructions. required: `testing-18`, `testing-36`, `testing-38`, `testing-39`, `testing-40`, `testing-41`, `testing-67`; recommended: `testing-37`; unclear: `testing-82`. Partly covered by a document: `testing-36`, `testing-38`, `testing-39`, `testing-40`, `testing-41`, `testing-67`. Also covered by: `api-design` (`pairs/api-design-vs-testing-findings.md` partial 4); `refactor` (`pairs/testing-vs-refactor-findings.md` partial 4); `debugging` (`pairs/testing-vs-debugging-findings.md` partial 3); `cq-review` (`pairs/testing-vs-cq-review-findings.md` partial 2).
- **UT8. Test data safe in front of a customer** 11 instructions. required: `testing-19`, `testing-20`, `testing-21`, `testing-22`, `testing-23`, `testing-24`, `testing-51`, `testing-66`, `testing-72`, `testing-73`; unclear: `testing-71`. Also covered by: `self-review` (`pairs/testing-vs-self-review-findings.md` partial 3).
- **UT9. Treat testers as collaborators: share ideas early, take their acceptance tests** 8 instructions. required: `testing-25`, `testing-26`, `testing-27`, `testing-28`, `testing-52`, `testing-53`, `testing-69`; unclear: `testing-79`. No other skill overlaps it.
- **UT10. Schedule expensive tests off-hours: a small commit profile, heavy runs overnight** 6 instructions. required: `testing-29`, `testing-30`, `testing-56`, `testing-68`, `testing-77`, `testing-78`. Also covered by: `clean-code` (`pairs/clean-code-vs-testing-findings.md` partial 4); `build-tooling` (`pairs/testing-vs-build-tooling-findings.md` partial 4).
- **UT11. Test pain is design pressure: reshape the production code, do not mock harder** 4 instructions. required: `testing-58`, `testing-84`, `testing-85`, `testing-86`. Partly covered by a document: `testing-58`, `testing-84`. Also covered by: `api-design` (`pairs/api-design-vs-testing-findings.md` partial 3).
- **UT12. Explicit fixtures and shared helpers: no mystery guest** 3 instructions. required: `testing-35`, `testing-60`; unclear: `testing-90`. Partly covered by a document: `testing-35`, `testing-60`, `testing-90`. No other skill overlaps it.
- **UT13. Project test rules: read the test section, repeat new end-to-end runs, run the test linter** 3 instructions. required: `testing-31`, `testing-42`, `testing-43`. Partly covered by a document: `testing-31`. No other skill overlaps it.

### domain (`domain-modeling`): 79 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 7

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `domain-27` (recommended) | `coding-quality-02`: `pairs/domain-vs-coding-quality-findings.md` #6 | a business rule lives as a method on the type whose state it reads | Expressing a relationship between domain objects as a method rather than a lookup in nested primitive collections. |
| `domain-30` (required) | `coding-quality-20`, `coding-quality-21`: `pairs/domain-vs-coding-quality-findings.md` #8 | alternatives are weighed and the choice has a stated reason | Two or three sketches of a domain concept's shape, required where `coding-quality-20` recommends. |
| `domain-38` (required) | `coding-quality-26`: `pairs/domain-vs-coding-quality-findings.md` #4 | no two definitions of one concept or responsibility | One file, one module, one table: placement of a domain concept. |
| `domain-39` (required) | `coding-quality-26`: `pairs/domain-vs-coding-quality-findings.md` #4 | no two definitions of one concept or responsibility | Stopping to unify a parallel concept before adding another. |
| `domain-45` (required) | `coding-quality-23`: `pairs/domain-vs-coding-quality-findings.md` #3 | a type whose fields callers can set freely is rejected | Immutability as the default unless the concept has identity. |
| `domain-49` (required) | `coding-quality-02`: `pairs/domain-vs-coding-quality-findings.md` #6 | a business rule lives as a method on the type whose state it reads | The trigger: the same `if` recurring across the codebase; required once it recurs. |
| `domain-56` (required) | `coding-quality-20`, `coding-quality-21`: `pairs/domain-vs-coding-quality-findings.md` #8 | alternatives are weighed and the choice has a stated reason | At least one alternative shape rejected for a stated reason, as a done box. |

#### Themes left after removal: 10, plus loading scope

- **UT0 (loading scope, not counted). When to load and when not to** 15 instructions. trigger: `domain-T`; required: `domain-06`, `domain-07`, `domain-08`, `domain-09`, `domain-10`, `domain-11`, `domain-12`, `domain-13`, `domain-14`, `domain-15`, `domain-16`, `domain-17`, `domain-18`, `domain-19`. Also covered by: `using-97` (`pairs/domain-vs-using-97-findings.md` whole 1; partial 2); `using-sp` (`pairs/domain-vs-using-sp-findings.md` partial 2).
- **UT1. Run as a rigid checklist: decisions in order, methods only after the shape is settled** 8 instructions. required: `domain-04`, `domain-05`, `domain-22`, `domain-23`, `domain-41`, `domain-44`, `domain-60`; unclear: `domain-61`. No other skill overlaps it.
- **UT2. Name the concept the way the domain expert does** 6 instructions. required: `domain-01`, `domain-24`, `domain-25`, `domain-43`, `domain-50`, `domain-54`. Also covered by: `clean-code` (`pairs/clean-code-vs-domain-findings.md` partial 3).
- **UT3. Give the concept a real type; make relationships explicit as types or methods, not primitive collections** 9 instructions. required: `domain-02`, `domain-26`, `domain-28`, `domain-42`, `domain-49`, `domain-53`, `domain-55`; recommended: `domain-27`; unclear: `domain-78`. Partly covered by a document: `domain-27`, `domain-49`. Also covered by: `clean-code` (`pairs/clean-code-vs-domain-findings.md` partial 4, 9, 10); `api-design` (`pairs/api-design-vs-domain-findings.md` partial 3, 4, 9, 10, 16); `refactor` (`pairs/domain-vs-refactor-findings.md` partial 3).
- **UT4. Treat it as design: sketch alternatives and test the shape against realistic scenarios** 5 instructions. required: `domain-29`, `domain-30`, `domain-31`, `domain-56`, `domain-63`. Partly covered by a document: `domain-30`, `domain-56`. Also covered by: `api-design` (`pairs/api-design-vs-domain-findings.md` partial 14); `testing` (`pairs/testing-vs-domain-findings.md` partial 1).
- **UT5. Immutable value types by default; mutability only for concepts with identity** 4 instructions. required: `domain-45`, `domain-57`; recommended: `domain-62`; unclear: `domain-32`. Partly covered by a document: `domain-45`. Also covered by: `clean-code` (`pairs/clean-code-vs-domain-findings.md` partial 7); `api-design` (`pairs/api-design-vs-domain-findings.md` partial 11).
- **UT6. Decide where state lives before the methods: large, persistent or interconnected data goes in a database** 8 instructions. required: `domain-03`, `domain-33`, `domain-34`, `domain-46`, `domain-47`, `domain-58`, `domain-66`; unclear: `domain-67`. Also covered by: `build-tooling` (`pairs/domain-vs-build-tooling-findings.md` partial 4).
- **UT7. Recognize when a concept wants its own little language, without starting there** 5 instructions. required: `domain-36`, `domain-37`; recommended: `domain-35`; unclear: `domain-64`, `domain-65`. No other skill overlaps it.
- **UT8. One canonical definition per concept; unify a parallel concept before adding another** 5 instructions. required: `domain-38`, `domain-39`, `domain-48`, `domain-59`; unclear: `domain-40`. Partly covered by a document: `domain-38`, `domain-39`. Also covered by: `clean-code` (`pairs/clean-code-vs-domain-findings.md` partial 8).
- **UT9. Make illegal states unrepresentable: smart constructors, sum types, `Result` and `Option`** 10 instructions. required: `domain-51`, `domain-52`, `domain-70`, `domain-71`, `domain-75`, `domain-76`; unclear: `domain-72`, `domain-73`, `domain-74`, `domain-77`. Also covered by: `clean-code` (`pairs/clean-code-vs-domain-findings.md` partial 6); `api-design` (`pairs/api-design-vs-domain-findings.md` whole 5; partial 6, 7); `error-traps` (`pairs/error-traps-vs-domain-findings.md` partial 2, 4).
- **UT10. Calibrate to the language: the principles weaken in dynamic languages and small scripts** 4 instructions. required: `domain-21`, `domain-69`; unclear: `domain-20`, `domain-68`. Also covered by: `clean-code` (`pairs/clean-code-vs-domain-findings.md` partial 5); `using-97` (`pairs/domain-vs-using-97-findings.md` partial 5).

### observability (`observability`): 60 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 0

None.

#### Themes left after removal: 8, plus loading scope

- **UT0 (loading scope, not counted). When to load and when not to** 13 instructions. trigger: `observability-T`; required: `observability-04`, `observability-05`, `observability-06`, `observability-07`, `observability-08`, `observability-09`, `observability-10`, `observability-11`, `observability-12`, `observability-13`, `observability-14`, `observability-15`. Also covered by: `using-97` (`pairs/observability-vs-using-97-findings.md` whole 1).
- **UT1. Diagnosability is part of the change; run as a rigid checklist, scaled to production stakes** 6 instructions. required: `observability-01`, `observability-02`, `observability-35`, `observability-43`, `observability-49`; recommended: `observability-03`. Also covered by: `error-traps` (`pairs/error-traps-vs-observability-findings.md` partial 2); `build-tooling` (`pairs/observability-vs-build-tooling-findings.md` partial 4); `using-97` (`pairs/observability-vs-using-97-findings.md` whole 2; partial 3).
- **UT2. Structured logs with stable event names and context fields** 5 instructions. required: `observability-16`, `observability-17`, `observability-36`, `observability-44`; unclear: `observability-50`. Also covered by: `debugging` (`pairs/observability-vs-debugging-findings.md` partial 3).
- **UT3. A request id on every request and every log line, propagated across calls** 5 instructions. required: `observability-18`, `observability-19`, `observability-20`, `observability-21`, `observability-42`. No other skill overlaps it.
- **UT4. Propagate W3C trace context across process boundaries, also when bypassing the SDK** 7 instructions. required: `observability-23`, `observability-24`, `observability-25`, `observability-40`, `observability-45`, `observability-51`; unclear: `observability-52`. No other skill overlaps it.
- **UT5. Spans for meaningful units of work, not every function** 4 instructions. required: `observability-26`, `observability-39`, `observability-53`; unclear: `observability-27`. No other skill overlaps it.
- **UT6. Bounded, low-cardinality metric labels; per-user data in logs and traces** 8 instructions. required: `observability-28`, `observability-29`, `observability-30`, `observability-37`, `observability-38`, `observability-46`, `observability-58`, `observability-59`. No other skill overlaps it.
- **UT7. The four golden signals as a coverage check for service code** 10 instructions. required: `observability-31`, `observability-32`, `observability-33`, `observability-34`, `observability-41`, `observability-47`, `observability-55`, `observability-56`, `observability-57`; unclear: `observability-54`. No other skill overlaps it.
- **UT8. What not to log is owned by other skills; no secrets, PII or tokens** 2 instructions. required: `observability-48`; unclear: `observability-22`. Also covered by: `build-tooling` (`pairs/observability-vs-build-tooling-findings.md` partial 1).

### build-tooling (`build-deploy-and-tooling`): 164 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 5

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `build-tooling-54` (required) | `coding-quality-11`, `coding-quality-12`: `pairs/build-tooling-vs-coding-quality-findings.md` #2 | an external dependency is reached through an interface the project owns | Isolating each external tool so it can be swapped later; `coding-quality-11` and `-12` concern class dependencies and mocking. |
| `build-tooling-67` (required) | `coding-quality-73`: `pairs/build-tooling-vs-coding-quality-findings.md` #4 | a linter enforces the mechanical rules and people handle the rest | Automating the standard itself rather than relying on people; `coding-quality-73` applies only where a project lints its tests. |
| `build-tooling-68` (required) | `coding-quality-133`: `pairs/build-tooling-vs-coding-quality-findings.md` #6 | the project's checks run automatically in pre-commit or CI, not by hand | The named checks (formatting, import order, banned APIs, complexity thresholds, coverage floors) as commit-blocking gates. |
| `build-tooling-70` (unclear) | `coding-quality-73`: `pairs/build-tooling-vs-coding-quality-findings.md` #4 | a linter enforces the mechanical rules and people handle the rest | That rules not automated are guidelines that will drift. |
| `build-tooling-105` (required) | `coding-quality-133`: `pairs/build-tooling-vs-coding-quality-findings.md` #6 | the project's checks run automatically in pre-commit or CI, not by hand | Coding standard, static analysis and coverage floor enforced automatically, as a done box; `coding-quality-133` names checks a test relies on. |

#### Themes left after removal: 12, plus loading scope

- **UT0 (loading scope, not counted). When to load and when not to** 19 instructions. trigger: `build-tooling-T`; required: `build-tooling-09`, `build-tooling-10`, `build-tooling-11`, `build-tooling-12`, `build-tooling-13`, `build-tooling-14`, `build-tooling-15`, `build-tooling-16`, `build-tooling-17`, `build-tooling-18`, `build-tooling-19`, `build-tooling-20`, `build-tooling-21`, `build-tooling-22`, `build-tooling-23`, `build-tooling-24`, `build-tooling-25`, `build-tooling-26`. Also covered by: `using-97` (`pairs/build-tooling-vs-using-97-findings.md` whole 1); `using-sp` (`pairs/build-tooling-vs-using-sp-findings.md` partial 2).
- **UT1. Run as a rigid checklist, scaled to production stakes** 7 instructions. required: `build-tooling-06`, `build-tooling-07`, `build-tooling-27`, `build-tooling-82`, `build-tooling-109`; recommended: `build-tooling-08`; unclear: `build-tooling-110`. Also covered by: `error-traps` (`pairs/error-traps-vs-build-tooling-findings.md` whole 5); `observability` (`pairs/observability-vs-build-tooling-findings.md` partial 4); `using-97` (`pairs/build-tooling-vs-using-97-findings.md` whole 2; partial 3).
- **UT2. Everything in version control; a one-command build from a clean clone** 7 instructions. required: `build-tooling-28`, `build-tooling-100`, `build-tooling-101`, `build-tooling-137`, `build-tooling-141`; unclear: `build-tooling-29`, `build-tooling-39`. No other skill overlaps it.
- **UT3. Commit discipline: one logical change, a message with the why, never break the build** 7 instructions. required: `build-tooling-94`, `build-tooling-140`; unclear: `build-tooling-30`, `build-tooling-31`, `build-tooling-32`, `build-tooling-138`, `build-tooling-139`. Also covered by: `clean-code` (`pairs/clean-code-vs-build-tooling-findings.md` partial 7); `refactor` (`pairs/build-tooling-vs-refactor-findings.md` partial 2, 3); `self-review` (`pairs/build-tooling-vs-self-review-findings.md` partial 1); `debugging` (`pairs/build-tooling-vs-debugging-findings.md` partial 4).
- **UT4. Own the build as code and refactor it: clear targets, no duplication, no dead branches, documented steps** 9 instructions. required: `build-tooling-01`, `build-tooling-33`, `build-tooling-34`, `build-tooling-35`, `build-tooling-36`, `build-tooling-37`, `build-tooling-38`, `build-tooling-83`; unclear: `build-tooling-142`. Also covered by: `clean-code` (`pairs/clean-code-vs-build-tooling-findings.md` partial 4, 5, 6); `error-traps` (`pairs/error-traps-vs-build-tooling-findings.md` partial 1); `refactor` (`pairs/build-tooling-vs-refactor-findings.md` partial 4).
- **UT5. Build one immutable artifact and promote it; environment values and secrets live in the environment** 19 instructions. required: `build-tooling-02`, `build-tooling-40`, `build-tooling-43`, `build-tooling-84`, `build-tooling-85`, `build-tooling-95`, `build-tooling-102`, `build-tooling-136`, `build-tooling-152`, `build-tooling-154`; recommended: `build-tooling-131`, `build-tooling-132`; unclear: `build-tooling-41`, `build-tooling-42`, `build-tooling-47`, `build-tooling-133`, `build-tooling-134`, `build-tooling-135`, `build-tooling-153`. Also covered by: `self-review` (`pairs/build-tooling-vs-self-review-findings.md` partial 5); `using-97` (`pairs/build-tooling-vs-using-97-findings.md` partial 6).
- **UT6. Deploy from day one to a clean environment; the pipeline is production code; roll forward** 15 instructions. required: `build-tooling-03`, `build-tooling-44`, `build-tooling-45`, `build-tooling-48`, `build-tooling-49`, `build-tooling-86`, `build-tooling-96`, `build-tooling-99`, `build-tooling-103`, `build-tooling-156`; unclear: `build-tooling-46`, `build-tooling-119`, `build-tooling-155`, `build-tooling-162`, `build-tooling-163`. Also covered by: `refactor` (`pairs/build-tooling-vs-refactor-findings.md` partial 1).
- **UT7. Respect existing tool conventions; weigh a new tool's real costs; smallest set, each behind an interface** 13 instructions. required: `build-tooling-04`, `build-tooling-50`, `build-tooling-52`, `build-tooling-53`, `build-tooling-54`, `build-tooling-87`, `build-tooling-88`, `build-tooling-104`; unclear: `build-tooling-51`, `build-tooling-115`, `build-tooling-116`, `build-tooling-117`, `build-tooling-118`. Partly covered by a document: `build-tooling-54`. No other skill overlaps it.
- **UT8. The installer and getting-started path as the first impression: detect, ask little, five-line hello world** 13 instructions. required: `build-tooling-55`, `build-tooling-56`, `build-tooling-57`, `build-tooling-58`, `build-tooling-59`, `build-tooling-89`, `build-tooling-107`, `build-tooling-125`, `build-tooling-126`, `build-tooling-127`, `build-tooling-129`, `build-tooling-130`; recommended: `build-tooling-128`. No other skill overlaps it.
- **UT9. A bug tracker for conversations: three-part reports, templates, a one-click area query** 13 instructions. required: `build-tooling-60`, `build-tooling-62`, `build-tooling-63`, `build-tooling-65`, `build-tooling-108`, `build-tooling-121`, `build-tooling-124`; unclear: `build-tooling-61`, `build-tooling-64`, `build-tooling-66`, `build-tooling-120`, `build-tooling-122`, `build-tooling-123`. No other skill overlaps it.
- **UT10. Automate the coding standard and static analysis as gates that break the build** 19 instructions. required: `build-tooling-67`, `build-tooling-68`, `build-tooling-69`, `build-tooling-71`, `build-tooling-72`, `build-tooling-73`, `build-tooling-74`, `build-tooling-75`, `build-tooling-90`, `build-tooling-91`, `build-tooling-105`, `build-tooling-112`; recommended: `build-tooling-113`, `build-tooling-114`; unclear: `build-tooling-70`, `build-tooling-111`, `build-tooling-148`, `build-tooling-149`, `build-tooling-150`. Partly covered by a document: `build-tooling-67`, `build-tooling-68`, `build-tooling-70`, `build-tooling-105`. Also covered by: `self-review` (`pairs/build-tooling-vs-self-review-findings.md` partial 2, 3, 4).
- **UT11. Automate any manual sequence done twice; reach for the Unix toolchest first** 16 instructions. required: `build-tooling-05`, `build-tooling-76`, `build-tooling-77`, `build-tooling-78`, `build-tooling-79`, `build-tooling-80`, `build-tooling-81`, `build-tooling-92`, `build-tooling-93`, `build-tooling-106`, `build-tooling-147`; recommended: `build-tooling-151`; unclear: `build-tooling-143`, `build-tooling-144`, `build-tooling-145`, `build-tooling-146`. Also covered by: `clean-code` (`pairs/clean-code-vs-build-tooling-findings.md` partial 1, 2); `testing` (`pairs/testing-vs-build-tooling-findings.md` partial 4).
- **UT12. Twelve-factor runtime: state in backing services, logs to stdout** 7 instructions. required: `build-tooling-97`, `build-tooling-98`, `build-tooling-157`, `build-tooling-159`; unclear: `build-tooling-158`, `build-tooling-160`, `build-tooling-161`. Also covered by: `domain` (`pairs/domain-vs-build-tooling-findings.md` partial 4).

### refactor (`before-you-refactor`): 95 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 20

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `refactor-25` (required) | `coding-quality-131`: `pairs/refactor-vs-coding-quality-findings.md` #11 | existing tests are searched for before a new one is added | The purpose: listing the tests that protect the code to be restructured, not avoiding a duplicate test. |
| `refactor-28` (required) | `coding-quality-89`, `coding-quality-90`, `coding-quality-92`: `pairs/refactor-vs-coding-quality-findings.md` #9 | a characterization test records current behavior before a restructuring | Making it a precondition: stop and add one before touching untested code. |
| `refactor-29` (required) | `CLAUDE-57`, `CLAUDE-58`: `pairs/refactor-vs-CLAUDE-findings.md` #1 | the change's goal is stated in one sentence and the finished work is checked against it | Stating the goal before the first edit, as "restructuring X so that Y". |
| `refactor-46` (required) | `CLAUDE-57`, `CLAUDE-58`: `pairs/refactor-vs-CLAUDE-findings.md` #1; `PLANS-24`, `PLANS-76`: `pairs/refactor-vs-PLANS-findings.md` #3 | the change's goal is stated in one sentence and the finished work is checked against it; the benefit to users is stated before the work starts | That style is not a refactor goal. |
| `refactor-51` (required) | `coding-quality-134`, `coding-quality-135`, `coding-quality-136`: `pairs/refactor-vs-coding-quality-findings.md` #13 | a test failure that looks flaky is investigated, not pushed past | Taking the failure as the refactor's own doing, then fixing or reverting. |
| `refactor-54` (required) | `coding-quality-15`, `coding-quality-16`: `pairs/refactor-vs-coding-quality-findings.md` #1 | a method that does several things is split so its body reads as named steps at one level | The signal (a reader must scroll) and helpers named for the why. |
| `refactor-55` (required) | `coding-quality-05`, `coding-quality-06`: `pairs/refactor-vs-coding-quality-findings.md` #3 | a unit holds one responsibility, and one holding more is split | Existing functions and modules, and the verbal "and also" test. |
| `refactor-57` (required) | `coding-quality-18`: `pairs/refactor-vs-coding-quality-findings.md` #4 | one concern is kept in one place rather than spread across files | The signal: the same change keeps forcing edits to the same files. |
| `refactor-58` (required) | `coding-quality-30`: `pairs/refactor-vs-coding-quality-findings.md` #6 | before another parameter joins a long list, the missing type is looked for | Extracting a parameter object; seven primitives is an example, not a limit. |
| `refactor-59` (required) | `CLAUDE-57`, `CLAUDE-58`: `pairs/refactor-vs-CLAUDE-findings.md` #1 | the change's goal is stated in one sentence and the finished work is checked against it | Little: it checks the sentence written at step 3, for a refactor, which CLAUDE's feature-or-fix wording may not cover. |
| `refactor-61` (required) | `coding-quality-92`, `coding-quality-93`: `pairs/refactor-vs-coding-quality-findings.md` #12 | the test for new behavior is seen failing before it is relied on | Every new behavior or edge case has a new test, as a done box. |
| `refactor-62` (required) | `coding-quality-92`, `coding-quality-93`: `pairs/refactor-vs-coding-quality-findings.md` #12 | the test for new behavior is seen failing before it is relied on | Test-first through the outside TDD skill. |
| `refactor-71` (required) | `PLANS-50`, `PLANS-54`: `pairs/refactor-vs-PLANS-findings.md` #2 | the work is cut into steps that can each be verified and undone | Commit-scale steps; PLANS works at milestone scale. |
| `refactor-74` (required) | `PLANS-24`, `PLANS-76`: `pairs/refactor-vs-PLANS-findings.md` #3 | the benefit to users is stated before the work starts | A benefit visible only to maintainers also counts. |
| `refactor-82` (required) | `PLANS-50`, `PLANS-54`: `pairs/refactor-vs-PLANS-findings.md` #2 | the work is cut into steps that can each be verified and undone | Commit-scale revertability: no refactor where it cannot be reverted. |
| `refactor-85` (unclear) | `coding-quality-05`, `coding-quality-06`: `pairs/refactor-vs-coding-quality-findings.md` #3 | a unit holds one responsibility, and one holding more is split | Functions and modules, tested by reason to change. |
| `refactor-90` (recommended) | `coding-quality-15`, `coding-quality-16`: `pairs/refactor-vs-coding-quality-findings.md` #1 | a method that does several things is split so its body reads as named steps at one level | The scroll signal and Extract Function. |
| `refactor-92` (required) | `coding-quality-02`: `pairs/refactor-vs-coding-quality-findings.md` #5 | behavior sits with the state it uses | The feature-envy signal and Move Method; required where `coding-quality-02` prefers. |
| `refactor-93` (required) | `coding-quality-18`: `pairs/refactor-vs-coding-quality-findings.md` #4 | one concern is kept in one place rather than spread across files | The moves: Move Method, Move Field, Inline Class. |
| `refactor-94` (required) | `coding-quality-14`, `coding-quality-70`: `pairs/refactor-vs-coding-quality-findings.md` #8 | a pattern seen only twice is not yet made a shared abstraction | Waiting for the third occurrence, and Extract Class for a data clump. |

#### Themes left after removal: 10, plus loading scope

- **UT0 (loading scope, not counted). When to load and when not to** 15 instructions. trigger: `refactor-T`; required: `refactor-08`, `refactor-09`, `refactor-10`, `refactor-11`, `refactor-12`, `refactor-13`, `refactor-14`, `refactor-15`, `refactor-16`, `refactor-17`, `refactor-18`, `refactor-19`, `refactor-20`, `refactor-21`. Also covered by: `using-97` (`pairs/refactor-vs-using-97-findings.md` whole 1; partial 4); `using-sp` (`pairs/refactor-vs-using-sp-findings.md` partial 3).
- **UT1. Run as a rigid checklist: no edits before the first five steps, stop when blocked** 9 instructions. required: `refactor-05`, `refactor-06`, `refactor-07`, `refactor-22`, `refactor-23`, `refactor-42`, `refactor-47`, `refactor-67`; unclear: `refactor-68`. Also covered by: `using-97` (`pairs/refactor-vs-using-97-findings.md` partial 3); `using-sp` (`pairs/refactor-vs-using-sp-findings.md` partial 2, 4).
- **UT2. Read the existing code and its tests first; reuse rather than rewrite** 9 instructions. required: `refactor-01`, `refactor-02`, `refactor-24`, `refactor-25`, `refactor-26`, `refactor-27`, `refactor-43`, `refactor-69`; recommended: `refactor-70`. Partly covered by a document: `refactor-25`. Also covered by: `testing` (`pairs/testing-vs-refactor-findings.md` partial 6); `recv-review` (`pairs/refactor-vs-recv-review-findings.md` partial 2); `using-97` (`pairs/refactor-vs-using-97-findings.md` partial 7).
- **UT3. No tests: pin current behavior with a characterization test first** 2 instructions. required: `refactor-28`, `refactor-44`. Partly covered by a document: `refactor-28`. No other skill overlaps it.
- **UT4. State the goal in one sentence; ego, fashion and style are not reasons** 8 instructions. required: `refactor-29`, `refactor-30`, `refactor-31`, `refactor-32`, `refactor-46`, `refactor-59`, `refactor-73`, `refactor-74`. Partly covered by a document: `refactor-29`, `refactor-46`, `refactor-59`, `refactor-74`. Also covered by: `self-review` (`pairs/refactor-vs-self-review-findings.md` partial 2).
- **UT5. Many small steps and commits, tests green after each; a failing test stops the work** 14 instructions. required: `refactor-03`, `refactor-04`, `refactor-33`, `refactor-34`, `refactor-35`, `refactor-36`, `refactor-45`, `refactor-51`, `refactor-60`, `refactor-64`, `refactor-71`, `refactor-72`, `refactor-77`; unclear: `refactor-79`. Partly covered by a document: `refactor-51`, `refactor-71`. Also covered by: `testing` (`pairs/testing-vs-refactor-findings.md` partial 5); `build-tooling` (`pairs/build-tooling-vs-refactor-findings.md` partial 2, 3); `self-review` (`pairs/refactor-vs-self-review-findings.md` partial 3, 4, 5); `recv-review` (`pairs/refactor-vs-recv-review-findings.md` partial 3, 4); `debugging` (`pairs/refactor-vs-debugging-findings.md` partial 2, 3).
- **UT6. Find coupling hotspots first, estimate, and escalate when the cost outgrows the ask** 6 instructions. required: `refactor-37`, `refactor-38`, `refactor-39`, `refactor-52`, `refactor-53`, `refactor-84`. No other skill overlaps it.
- **UT7. Refactor only where you can revert: a branch, never shared mainline or production** 6 instructions. required: `refactor-40`, `refactor-50`, `refactor-81`, `refactor-82`, `refactor-83`; unclear: `refactor-41`. Partly covered by a document: `refactor-82`. Also covered by: `build-tooling` (`pairs/build-tooling-vs-refactor-findings.md` partial 1).
- **UT8. Bounded improvement: leave it a little cleaner, write the rest down, stay in role** 8 instructions. required: `refactor-48`, `refactor-49`, `refactor-65`, `refactor-66`, `refactor-75`, `refactor-76`; unclear: `refactor-78`, `refactor-80`. Also covered by: `self-review` (`pairs/refactor-vs-self-review-findings.md` partial 6, 8); `using-97` (`pairs/refactor-vs-using-97-findings.md` partial 8).
- **UT9. Done means new behavior has a test written first and no file is left half-refactored** 3 instructions. required: `refactor-61`, `refactor-62`, `refactor-63`. Partly covered by a document: `refactor-61`, `refactor-62`. Also covered by: `clean-code` (`pairs/clean-code-vs-refactor-findings.md` partial 14); `testing` (`pairs/testing-vs-refactor-findings.md` partial 4); `build-tooling` (`pairs/build-tooling-vs-refactor-findings.md` partial 4); `debugging` (`pairs/refactor-vs-debugging-findings.md` partial 4).
- **UT10. Smells and their moves: split a second responsibility, extract long functions, move envious methods, gather scattered code, extract clumps** 15 instructions. required: `refactor-54`, `refactor-55`, `refactor-56`, `refactor-57`, `refactor-58`, `refactor-86`, `refactor-87`, `refactor-91`, `refactor-92`, `refactor-93`, `refactor-94`; recommended: `refactor-88`, `refactor-90`; unclear: `refactor-85`, `refactor-89`. Partly covered by a document: `refactor-54`, `refactor-55`, `refactor-57`, `refactor-58`, `refactor-85`, `refactor-90`, `refactor-92`, `refactor-93`, `refactor-94`. Also covered by: `clean-code` (`pairs/clean-code-vs-refactor-findings.md` whole 6, 7; partial 8, 9, 15, 16, 17, 18); `api-design` (`pairs/api-design-vs-refactor-findings.md` partial 2, 3, 4, 5); `domain` (`pairs/domain-vs-refactor-findings.md` partial 3).

### self-review (`pre-commit-self-review`): 91 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 8

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `self-review-14` (required) | `coding-quality-38`: `pairs/self-review-vs-coding-quality-findings.md` #3 | code is shaped so a new reader understands it without help | Reading for what the author's memory supplies, at completion, as a required check. |
| `self-review-19` (required) | `coding-quality-40`, `coding-quality-41`: `pairs/self-review-vs-coding-quality-findings.md` #4 | a failure is not silently absorbed | Scanning the code around each hunk for broad catches, and only reporting those outside the diff. |
| `self-review-27` (required) | `coding-quality-135`: `pairs/self-review-vs-coding-quality-findings.md` #6 | a flaky test is first taken as a sign of a bug in the code | Any unexplained failure at completion, not only a flaky test; framework, library or compiler blamed last. |
| `self-review-34` (required) | `coding-quality-136`, `coding-quality-137`: `pairs/self-review-vs-coding-quality-findings.md` #8; `PLANS-85`: `pairs/self-review-vs-PLANS-findings.md` #3 | a gap deliberately left by the change is written down; follow-up work left by the change is written down when the work closes | The places to record it (issue, todo, summary line), for any shortcut taken. |
| `self-review-40` (unclear) | `CLAUDE-45`: `pairs/self-review-vs-CLAUDE-findings.md` #1; `coding-quality-54`: `pairs/self-review-vs-coding-quality-findings.md` #2 | a comment does not narrate what the code does; a comment at the place it applies gives the reason | Nothing: `CLAUDE-45` and `coding-quality-54` together cover both halves, and `CLAUDE-45` is required where this says "should". |
| `self-review-62` (required) | `PLANS-85`: `pairs/self-review-vs-PLANS-findings.md` #3 | follow-up work left by the change is written down when the work closes | A tracked follow-up for each shortcut, as a done box; PLANS records follow-ups in the plan. |
| `self-review-76` (unclear) | `CLAUDE-40`, `CLAUDE-42`: `pairs/self-review-vs-CLAUDE-findings.md` #4 | comments stay few and short enough not to bury the code | Nothing: `CLAUDE-40` and `-42` set the limits this leaves open. |
| `self-review-84` (unclear) | `coding-quality-38`: `pairs/self-review-vs-coding-quality-findings.md` #3 | code is shaped so a new reader understands it without help | Little: the framing that a hard problem should look easy in code. |

#### Themes left after removal: 11, plus loading scope

- **UT0 (loading scope, not counted). When to load and when not to** 9 instructions. trigger: `self-review-T`; required: `self-review-04`, `self-review-05`, `self-review-06`, `self-review-07`, `self-review-08`, `self-review-09`, `self-review-10`, `self-review-11`. Also covered by: `using-97` (`pairs/self-review-vs-using-97-findings.md` partial 1, 3); `using-sp` (`pairs/self-review-vs-using-sp-findings.md` partial 2).
- **UT1. Run at the moment of completion as a rigid checklist; hand back with gaps named** 7 instructions. required: `self-review-01`, `self-review-02`, `self-review-03`, `self-review-12`, `self-review-47`, `self-review-48`, `self-review-66`. Also covered by: `using-97` (`pairs/self-review-vs-using-97-findings.md` partial 8).
- **UT2. Re-read the diff as a stranger** 4 instructions. required: `self-review-13`, `self-review-14`, `self-review-59`; unclear: `self-review-84`. Partly covered by a document: `self-review-14`, `self-review-84`. Also covered by: `clean-code` (`pairs/clean-code-vs-self-review-findings.md` partial 4); `testing` (`pairs/testing-vs-self-review-findings.md` partial 2); `cq-review` (`pairs/self-review-vs-cq-review-findings.md` partial 3).
- **UT3. Scan 20 lines around each hunk for six unsafe patterns; report them, do not rewrite outside scope** 14 instructions. required: `self-review-15`, `self-review-16`, `self-review-17`, `self-review-18`, `self-review-19`, `self-review-20`, `self-review-21`, `self-review-22`, `self-review-23`, `self-review-24`, `self-review-25`, `self-review-26`, `self-review-49`, `self-review-60`. Partly covered by a document: `self-review-19`. Also covered by: `error-traps` (`pairs/error-traps-vs-self-review-findings.md` partial 1); `build-tooling` (`pairs/build-tooling-vs-self-review-findings.md` partial 5); `refactor` (`pairs/refactor-vs-self-review-findings.md` partial 6); `debugging` (`pairs/self-review-vs-debugging-findings.md` partial 7); `using-97` (`pairs/self-review-vs-using-97-findings.md` whole 5; partial 4).
- **UT4. Suspect your own code first; external causes only after ruling it out** 10 instructions. required: `self-review-27`, `self-review-28`, `self-review-29`, `self-review-50`, `self-review-58`, `self-review-73`; unclear: `self-review-69`, `self-review-70`, `self-review-71`, `self-review-72`. Partly covered by a document: `self-review-27`. Also covered by: `testing` (`pairs/testing-vs-self-review-findings.md` partial 1); `refactor` (`pairs/refactor-vs-self-review-findings.md` partial 5); `debugging` (`pairs/self-review-vs-debugging-findings.md` partial 1, 2, 3, 4).
- **UT5. Know your next commit: one sentence, no "and also", discard speculation** 7 instructions. required: `self-review-30`, `self-review-31`, `self-review-32`, `self-review-51`, `self-review-61`; unclear: `self-review-82`, `self-review-83`. Also covered by: `build-tooling` (`pairs/build-tooling-vs-self-review-findings.md` partial 1); `refactor` (`pairs/refactor-vs-self-review-findings.md` partial 2, 3, 4, 8); `debugging` (`pairs/self-review-vs-debugging-findings.md` partial 6).
- **UT6. Name deliberate technical debt in a tracked follow-up** 6 instructions. required: `self-review-33`, `self-review-34`, `self-review-52`, `self-review-62`, `self-review-68`; unclear: `self-review-67`. Partly covered by a document: `self-review-34`, `self-review-62`. No other skill overlaps it.
- **UT7. Leave the build clean: fix new warnings as they appear** 7 instructions. required: `self-review-35`, `self-review-53`, `self-review-63`, `self-review-81`; unclear: `self-review-78`, `self-review-79`, `self-review-80`. Also covered by: `build-tooling` (`pairs/build-tooling-vs-self-review-findings.md` partial 2, 3).
- **UT8. Audit added logs: level and volume, the paging test** 8 instructions. required: `self-review-36`, `self-review-37`, `self-review-54`, `self-review-64`, `self-review-90`; unclear: `self-review-87`, `self-review-88`, `self-review-89`. No other skill overlaps it.
- **UT9. Re-read comments: header for use, inline for why, delete drifted ones, nothing you would not want quoted** 8 instructions. required: `self-review-38`, `self-review-41`, `self-review-42`, `self-review-77`; unclear: `self-review-39`, `self-review-40`, `self-review-55`, `self-review-76`. Partly covered by a document: `self-review-40`, `self-review-76`. Also covered by: `clean-code` (`pairs/clean-code-vs-self-review-findings.md` whole 1); `testing` (`pairs/testing-vs-self-review-findings.md` partial 3).
- **UT10. Step away when stuck or tired; do not commit unease** 5 instructions. required: `self-review-43`, `self-review-44`, `self-review-56`, `self-review-86`; unclear: `self-review-85`. No other skill overlaps it.
- **UT11. Frame the summary as a review: name trade-offs and uncertainties** 6 instructions. required: `self-review-45`, `self-review-46`, `self-review-57`, `self-review-65`; unclear: `self-review-74`, `self-review-75`. Also covered by: `error-traps` (`pairs/error-traps-vs-self-review-findings.md` partial 2); `build-tooling` (`pairs/build-tooling-vs-self-review-findings.md` partial 4).

### recv-review (`receiving-code-review`): 80 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 6

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `recv-review-02` (required) | `CLAUDE-78`: `pairs/recv-review-vs-CLAUDE-findings.md` #1 | a review report from a subagent is checked against the code before the agent acts on it | Every review item from any reviewer; `CLAUDE-78` covers a subagent's load-bearing claims. |
| `recv-review-07` (required) | `CLAUDE-78`: `pairs/recv-review-vs-CLAUDE-findings.md` #1 | a review report from a subagent is checked against the code before the agent acts on it | Every item checked against the codebase, whoever the reviewer is. |
| `recv-review-33` (required) | `CLAUDE-19`: `pairs/recv-review-vs-CLAUDE-findings.md` #2 | a departure from the architecture the user decided is not made without the user | Any prior decision of the partner, not only architecture recorded in the agent documentation; stop and discuss first. |
| `recv-review-39` (required) | `coding-quality-13`: `pairs/recv-review-vs-coding-quality-findings.md` #1 | nothing is built that the code does not need | Checking whether anything uses the requested feature. |
| `recv-review-46` (required) | `coding-quality-13`: `pairs/recv-review-vs-coding-quality-findings.md` #1 | nothing is built that the code does not need | Pushing back on a reviewer's request for an unused feature. |
| `recv-review-49` (required) | `CLAUDE-19`: `pairs/recv-review-vs-CLAUDE-findings.md` #2 | a departure from the architecture the user decided is not made without the user | Pushing back on a reviewer's suggestion; `CLAUDE-19` applies before planning or changing architecture. |

#### Themes left after removal: 11, plus loading scope

- **UT0 (loading scope, not counted). When to load** 1 instruction. trigger: `recv-review-T`. No other skill overlaps it.
- **UT1. Technical evaluation, not performance: no performative agreement and no thanks; state the fix or just act** 16 instructions. required: `recv-review-01`, `recv-review-12`, `recv-review-13`, `recv-review-24`, `recv-review-25`, `recv-review-57`, `recv-review-58`, `recv-review-59`, `recv-review-60`, `recv-review-61`, `recv-review-68`, `recv-review-75`; unclear: `recv-review-04`, `recv-review-15`, `recv-review-18`, `recv-review-56`. No other skill overlaps it.
- **UT2. Read, restate, verify against the codebase and evaluate before implementing** 14 instructions. required: `recv-review-02`, `recv-review-05`, `recv-review-06`, `recv-review-07`, `recv-review-08`, `recv-review-14`, `recv-review-26`, `recv-review-27`, `recv-review-28`, `recv-review-29`, `recv-review-30`, `recv-review-69`, `recv-review-71`; unclear: `recv-review-76`. Partly covered by a document: `recv-review-02`, `recv-review-07`. Also covered by: `refactor` (`pairs/refactor-vs-recv-review-findings.md` partial 2); `debugging` (`pairs/recv-review-vs-debugging-findings.md` partial 2); `cq-review` (`pairs/recv-review-vs-cq-review-findings.md` partial 2).
- **UT3. Clarify every unclear item before implementing any** 9 instructions. required: `recv-review-03`, `recv-review-19`, `recv-review-20`, `recv-review-21`, `recv-review-23`, `recv-review-40`, `recv-review-73`; unclear: `recv-review-16`, `recv-review-78`. Also covered by: `debugging` (`pairs/recv-review-vs-debugging-findings.md` partial 6).
- **UT4. Push back with technical reasoning when a suggestion is wrong; name the tension if uncomfortable** 13 instructions. required: `recv-review-09`, `recv-review-31`, `recv-review-44`, `recv-review-45`, `recv-review-47`, `recv-review-48`, `recv-review-50`, `recv-review-51`, `recv-review-52`, `recv-review-54`, `recv-review-55`; unclear: `recv-review-17`, `recv-review-72`. Also covered by: `refactor` (`pairs/refactor-vs-recv-review-findings.md` partial 2); `cq-review` (`pairs/recv-review-vs-cq-review-findings.md` partial 4).
- **UT5. A suggestion that conflicts with the partner's decisions or architecture goes to the partner** 3 instructions. required: `recv-review-33`, `recv-review-49`, `recv-review-53`. Partly covered by a document: `recv-review-33`, `recv-review-49`. Also covered by: `debugging` (`pairs/recv-review-vs-debugging-findings.md` partial 8); `cq-review` (`pairs/recv-review-vs-cq-review-findings.md` partial 3); `plan-review` (`pairs/recv-review-vs-plan-review-findings.md` partial 1).
- **UT6. Trust by source: the partner's feedback after understanding, external feedback with skepticism** 3 instructions. required: `recv-review-22`, `recv-review-34`, `recv-review-35`. No other skill overlaps it.
- **UT7. YAGNI check on "implementing properly": grep for actual use first** 6 instructions. required: `recv-review-36`, `recv-review-37`, `recv-review-38`, `recv-review-39`, `recv-review-46`; unclear: `recv-review-77`. Partly covered by a document: `recv-review-39`, `recv-review-46`. Also covered by: `clean-code` (`pairs/clean-code-vs-recv-review-findings.md` partial 1, 2).
- **UT8. Implement one item at a time in priority order; test each; check for regressions** 6 instructions. required: `recv-review-10`, `recv-review-11`, `recv-review-41`, `recv-review-42`, `recv-review-43`, `recv-review-70`. Also covered by: `refactor` (`pairs/refactor-vs-recv-review-findings.md` partial 3, 4); `debugging` (`pairs/recv-review-vs-debugging-findings.md` partial 3, 4); `cq-review` (`pairs/recv-review-vs-cq-review-findings.md` partial 7).
- **UT9. When an item cannot be verified, say so and ask for direction** 2 instructions. required: `recv-review-32`, `recv-review-74`. No other skill overlaps it.
- **UT10. After a wrong pushback: state the correction factually and move on** 6 instructions. required: `recv-review-63`, `recv-review-64`, `recv-review-65`, `recv-review-66`, `recv-review-67`; unclear: `recv-review-62`. No other skill overlaps it.
- **UT11. Reply to GitHub inline comments in their thread** 1 instruction. required: `recv-review-79`. No other skill overlaps it.

### debugging (`systematic-debugging`): 145 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 12

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `debugging-03` (required) | `coding-quality-135`: `pairs/debugging-vs-coding-quality-findings.md` #7 | the cause of a flaky test is found before the test is changed | Investigation before any fix, for every technical issue, through four phases; `coding-quality-135` asks one question of a flaky test. |
| `debugging-05` (required) | `coding-quality-135`: `pairs/debugging-vs-coding-quality-findings.md` #7 | the cause of a flaky test is found before the test is changed | The scope: every technical issue, not only a flaky test. |
| `debugging-44` (required) | `CLAUDE-60`: `pairs/debugging-vs-CLAUDE-findings.md` #2; `coding-quality-92`, `coding-quality-93`: `pairs/debugging-vs-coding-quality-findings.md` #10 | the test that proves a fix is seen failing before the fix; the new test is seen failing before it is relied on, by writing it before the fix | The test as the simplest reproduction of the bug, before every fix. |
| `debugging-45` (recommended) | `CLAUDE-59`: `pairs/debugging-vs-CLAUDE-findings.md` #4 | an automated test is used where one can prove the fix | The fallback: a one-off test script when there is no test framework. |
| `debugging-46` (required) | `CLAUDE-60`: `pairs/debugging-vs-CLAUDE-findings.md` #2; `coding-quality-92`, `coding-quality-93`: `pairs/debugging-vs-coding-quality-findings.md` #10 | the test that proves a fix is seen failing before the fix; the new test is seen failing before it is relied on, by writing it before the fix | That the failing test is a precondition of every fix; `coding-quality-92` also accepts breaking the behavior afterwards. |
| `debugging-52` (required) | `CLAUDE-57`, `CLAUDE-58`: `pairs/debugging-vs-CLAUDE-findings.md` #1 | a fix is not done until the reported problem is shown to be gone, beyond the tests passing | Checking that no other test broke. |
| `debugging-59` (required) | `CLAUDE-19`: `pairs/debugging-vs-CLAUDE-findings.md` #9 | a challenge to the architecture is taken to the user before any change follows from it | The trigger (three failed fixes) and the questions to ask about the pattern. |
| `debugging-60` (required) | `CLAUDE-19`: `pairs/debugging-vs-CLAUDE-findings.md` #9 | a challenge to the architecture is taken to the user before any change follows from it | Taking repeated failed fixes to the partner, whatever the architecture document says. |
| `debugging-81` (unclear) | `CLAUDE-60`: `pairs/debugging-vs-CLAUDE-findings.md` #2; `coding-quality-92`, `coding-quality-93`: `pairs/debugging-vs-coding-quality-findings.md` #10 | the test that proves a fix is seen failing before the fix; the new test is seen failing before it is relied on, by writing it before the fix | Same as `debugging-46`: test first is the only route. |
| `debugging-130` (required) | `coding-quality-100`, `coding-quality-103`: `pairs/debugging-vs-coding-quality-findings.md` #3 | a test waits for an observable condition, with a bounded timeout, instead of a fixed delay | Little: the principle; the polling details sit in other instructions of the theme. |
| `debugging-135` (required) | `coding-quality-100`, `coding-quality-103`: `pairs/debugging-vs-coding-quality-findings.md` #3 | a test waits for an observable condition, with a bounded timeout, instead of a fixed delay | The before-and-after example. |
| `debugging-140` (required) | `coding-quality-100`, `coding-quality-103`: `pairs/debugging-vs-coding-quality-findings.md` #3 | a test waits for an observable condition, with a bounded timeout, instead of a fixed delay | A clear error when the timeout expires. |

#### Themes left after removal: 13, plus loading scope

- **UT0 (loading scope, not counted). When to load** 4 instructions. trigger: `debugging-T`; required: `debugging-05`, `debugging-06`, `debugging-07`. Partly covered by a document: `debugging-05`. Also covered by: `refactor` (`pairs/refactor-vs-debugging-findings.md` partial 2); `using-sp` (`pairs/debugging-vs-using-sp-findings.md` partial 3).
- **UT1. Root cause before any fix: the iron law and the four phases in order** 11 instructions. required: `debugging-01`, `debugging-03`, `debugging-04`, `debugging-08`, `debugging-09`, `debugging-43`; unclear: `debugging-02`, `debugging-86`, `debugging-87`, `debugging-88`, `debugging-89`. Partly covered by a document: `debugging-03`. Also covered by: `testing` (`pairs/testing-vs-debugging-findings.md` partial 2); `refactor` (`pairs/refactor-vs-debugging-findings.md` partial 2); `recv-review` (`pairs/recv-review-vs-debugging-findings.md` partial 2); `using-sp` (`pairs/debugging-vs-using-sp-findings.md` partial 2).
- **UT2. Red-flag thoughts and the partner's redirections mean return to Phase 1** 15 instructions. required: `debugging-61`, `debugging-62`, `debugging-65`, `debugging-66`, `debugging-68`, `debugging-69`, `debugging-73`, `debugging-74`, `debugging-75`, `debugging-76`, `debugging-77`, `debugging-80`; unclear: `debugging-78`, `debugging-79`, `debugging-84`. Also covered by: `recv-review` (`pairs/recv-review-vs-debugging-findings.md` partial 2, 6); `using-sp` (`pairs/debugging-vs-using-sp-findings.md` partial 3).
- **UT3. Phase 1 evidence: read errors fully, reproduce, check recent changes, instrument each component boundary** 10 instructions. required: `debugging-10`, `debugging-11`, `debugging-12`, `debugging-13`, `debugging-14`, `debugging-15`, `debugging-16`, `debugging-17`, `debugging-18`, `debugging-19`. Also covered by: `self-review` (`pairs/self-review-vs-debugging-findings.md` partial 3, 4).
- **UT4. Trace backward to the original trigger and fix at the source** 17 instructions. required: `debugging-20`, `debugging-21`, `debugging-22`, `debugging-97`, `debugging-98`, `debugging-99`, `debugging-101`, `debugging-102`, `debugging-103`, `debugging-104`, `debugging-105`, `debugging-111`, `debugging-112`, `debugging-113`, `debugging-114`; recommended: `debugging-100`; unclear: `debugging-94`. Also covered by: `self-review` (`pairs/self-review-vs-debugging-findings.md` partial 2).
- **UT5. Debug instrumentation: `console.error` in tests, log before the operation, context and stack, bisect for polluters** 9 instructions. required: `debugging-106`, `debugging-107`, `debugging-108`, `debugging-109`, `debugging-110`, `debugging-115`, `debugging-116`, `debugging-117`, `debugging-118`. Also covered by: `observability` (`pairs/observability-vs-debugging-findings.md` partial 3).
- **UT6. Phase 2 pattern analysis: working examples, read the reference completely, list every difference** 10 instructions. required: `debugging-23`, `debugging-24`, `debugging-25`, `debugging-26`, `debugging-27`, `debugging-28`, `debugging-29`, `debugging-30`, `debugging-67`, `debugging-83`. Also covered by: `self-review` (`pairs/self-review-vs-debugging-findings.md` partial 2).
- **UT7. Phase 3: one written hypothesis, the smallest test of it, one variable at a time; say what you do not understand** 11 instructions. required: `debugging-31`, `debugging-32`, `debugging-33`, `debugging-34`, `debugging-35`, `debugging-37`, `debugging-38`, `debugging-39`, `debugging-40`, `debugging-41`, `debugging-42`. Also covered by: `refactor` (`pairs/refactor-vs-debugging-findings.md` partial 3); `recv-review` (`pairs/recv-review-vs-debugging-findings.md` partial 6).
- **UT8. A failing test that reproduces the bug before the fix** 6 instructions. required: `debugging-44`, `debugging-46`, `debugging-47`, `debugging-64`; recommended: `debugging-45`; unclear: `debugging-81`. Partly covered by a document: `debugging-44`, `debugging-45`, `debugging-46`, `debugging-81`. Also covered by: `testing` (`pairs/testing-vs-debugging-findings.md` partial 3, 5); `refactor` (`pairs/refactor-vs-debugging-findings.md` partial 4); `self-review` (`pairs/self-review-vs-debugging-findings.md` partial 3).
- **UT9. One fix at a time, nothing bundled; verify it before claiming success** 9 instructions. required: `debugging-36`, `debugging-48`, `debugging-49`, `debugging-50`, `debugging-51`, `debugging-52`, `debugging-53`, `debugging-63`; unclear: `debugging-82`. Partly covered by a document: `debugging-52`. Also covered by: `build-tooling` (`pairs/build-tooling-vs-debugging-findings.md` partial 4); `refactor` (`pairs/refactor-vs-debugging-findings.md` partial 3); `self-review` (`pairs/self-review-vs-debugging-findings.md` partial 6, 7); `recv-review` (`pairs/recv-review-vs-debugging-findings.md` partial 3, 4); `using-97` (`pairs/debugging-vs-using-97-findings.md` partial 3).
- **UT10. Three failed fixes: stop and question the architecture with the partner** 11 instructions. required: `debugging-54`, `debugging-55`, `debugging-56`, `debugging-57`, `debugging-58`, `debugging-59`, `debugging-60`, `debugging-70`, `debugging-71`, `debugging-72`, `debugging-85`. Partly covered by a document: `debugging-59`, `debugging-60`. Also covered by: `recv-review` (`pairs/recv-review-vs-debugging-findings.md` partial 8); `cq-review` (`pairs/debugging-vs-cq-review-findings.md` partial 5).
- **UT11. A truly external cause gets handling and monitoring, but usually the investigation is incomplete** 4 instructions. required: `debugging-90`, `debugging-91`, `debugging-92`; unclear: `debugging-93`. Also covered by: `self-review` (`pairs/self-review-vs-debugging-findings.md` partial 1).
- **UT12. Defense in depth: validate at every layer the data passes** 12 instructions. required: `debugging-119`, `debugging-120`, `debugging-121`, `debugging-122`, `debugging-123`, `debugging-124`, `debugging-125`, `debugging-126`, `debugging-127`, `debugging-128`, `debugging-129`; unclear: `debugging-95`. Also covered by: `api-design` (`pairs/api-design-vs-debugging-findings.md` partial 1).
- **UT13. Condition-based waiting in tests instead of arbitrary delays** 16 instructions. required: `debugging-130`, `debugging-131`, `debugging-132`, `debugging-133`, `debugging-134`, `debugging-135`, `debugging-138`, `debugging-139`, `debugging-140`, `debugging-141`, `debugging-142`, `debugging-143`, `debugging-144`; unclear: `debugging-96`, `debugging-136`, `debugging-137`. Partly covered by a document: `debugging-130`, `debugging-135`, `debugging-140`. No other skill overlaps it.

### cq-review (`code-quality-review`): 75 instructions

#### Covered in whole by a document: 2 removed

**The milestone timing of the review repeats CLAUDE.md.** `pairs/cq-review-vs-CLAUDE-findings.md` row 5.

- `cq-review-06`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate, so the gate also covers the review's fixes." (required) — `CLAUDE-34`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate." (required) Reason given: The skill adds the reason.

**The milestone timing of the review repeats PLANS.md.** `pairs/cq-review-vs-PLANS-findings.md` row 1.

- `cq-review-06`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate, so the gate also covers the review's fixes." (required) — `PLANS-63`: "Execution gates: `code-quality-review` at the end of each milestone that changes production code or adds or rewrites tests, before its validation gate" (required) Reason given: PLANS states it as a line the plan's `Skill Gates` section must hold, and the skeleton repeats it. Neither says whether a milestone whose changes are all on the skill's skip list (`cq-review-15`) is reviewed (see "Findings within this skill" in the code-quality-review list).

**Putting the report in the completion report repeats CLAUDE.md.** `pairs/cq-review-vs-CLAUDE-findings.md` row 7.

- `cq-review-49`: "Include the report in the completion report." (required) — `CLAUDE-33`: "…and include its report." (required)

#### Partly covered by a document: 27

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `cq-review-T` (trigger) | `CLAUDE-32`: `pairs/cq-review-vs-CLAUDE-findings.md` #1 | the review runs after a non-trivial code change, before the change is reported done or committed | What the skill does: a fresh-context reviewer judging the change against `coding-quality.md`; `CLAUDE-32` says only when it runs. |
| `cq-review-01` (required) | `CLAUDE-26`, `CLAUDE-27`: `pairs/cq-review-vs-CLAUDE-findings.md` #9 | `coding-quality.md` is the standard the code is judged by | The guidance documents `coding-quality.md` delegates to. |
| `cq-review-04` (required) | `CLAUDE-32`: `pairs/cq-review-vs-CLAUDE-findings.md` #1 | the review runs after a non-trivial code change, before the change is reported done or committed | One run per logical change. |
| `cq-review-05` (required) | `CLAUDE-32`: `pairs/cq-review-vs-CLAUDE-findings.md` #1 | the review runs after a non-trivial code change, before the change is reported done or committed | That the change must build and pass its tests first. |
| `cq-review-07` (required) | `CLAUDE-32`: `pairs/cq-review-vs-CLAUDE-findings.md` #2 | the same list of changes that count as non-trivial | The responsibility test (creates, splits, merges, moves or redefines a responsibility), which CLAUDE's shortened list leaves out. |
| `cq-review-08` (required) | `CLAUDE-32`: `pairs/cq-review-vs-CLAUDE-findings.md` #2 | the same list of changes that count as non-trivial | Nothing: CLAUDE's list has the same item. |
| `cq-review-09` (required) | `CLAUDE-32`: `pairs/cq-review-vs-CLAUDE-findings.md` #2 | the same list of changes that count as non-trivial | Signatures as well as public interfaces, and the condition that it has callers. |
| `cq-review-10` (required) | `CLAUDE-32`: `pairs/cq-review-vs-CLAUDE-findings.md` #2 | the same list of changes that count as non-trivial | Files as a move target. |
| `cq-review-11` (required) | `CLAUDE-32`: `pairs/cq-review-vs-CLAUDE-findings.md` #2 | the same list of changes that count as non-trivial | Rewriting a function's control flow. |
| `cq-review-12` (required) | `CLAUDE-32`: `pairs/cq-review-vs-CLAUDE-findings.md` #2 | the same list of changes that count as non-trivial | Nothing: CLAUDE's list has the same item. |
| `cq-review-13` (required) | `CLAUDE-32`: `pairs/cq-review-vs-CLAUDE-findings.md` #2 | the same list of changes that count as non-trivial | Nothing: CLAUDE's list has the same item. |
| `cq-review-14` (required) | `coding-quality-73`: `pairs/cq-review-vs-coding-quality-findings.md` #1 | review checks tests against the Test reliability rules | Checking every test rule, including those a test linter would cover. |
| `cq-review-28` (required) | `CLAUDE-69`, `CLAUDE-71`: `pairs/cq-review-vs-CLAUDE-findings.md` #14 | review, whose output is checked by judgment, is not handed to a weak model | Always, not only under CLAUDE's orchestration posture. |
| `cq-review-29` (required) | `CLAUDE-35`, `CLAUDE-36`: `pairs/cq-review-vs-CLAUDE-findings.md` #8 | the agent reviews the change against the design guidance itself and says so in the report | The condition (no subagent can be started) and following the reviewer brief inline. |
| `cq-review-30` (required) | `CLAUDE-35`, `CLAUDE-36`: `pairs/cq-review-vs-CLAUDE-findings.md` #8 | the agent reviews the change against the design guidance itself and says so in the report | Nothing in content; the condition differs (no subagent, against the skill missing). |
| `cq-review-40` (required) | `CLAUDE-38`: `pairs/cq-review-vs-CLAUDE-findings.md` #23 | in a project with impeccable, a UX change gets impeccable's review before it is reported done | Nothing: `CLAUDE-38` requires impeccable's review for every UX change. |
| `cq-review-41` (required) | `CLAUDE-39`: `pairs/cq-review-vs-CLAUDE-findings.md` #24 | impeccable's review goes into the completion report | Nothing: `CLAUDE-39` has the same rule. |
| `cq-review-50` (required) | `PLANS-15`, `PLANS-58`: `pairs/cq-review-vs-PLANS-findings.md` #2 | the review's outcome goes into `Progress` and the decisions it raises into the `Decision Log` while the plan is executed | The review's report in the milestone's `Progress` entry; PLANS asks only that `Progress` be kept current. |
| `cq-review-51` (required) | `PLANS-15`, `PLANS-58`: `pairs/cq-review-vs-PLANS-findings.md` #2 | the review's outcome goes into `Progress` and the decisions it raises into the `Decision Log` while the plan is executed | Open decisions from the review in the `Decision Log` once made. |
| `cq-review-56` (required) | `CLAUDE-26`, `CLAUDE-27`: `pairs/cq-review-vs-CLAUDE-findings.md` #9 | `coding-quality.md` is the standard the code is judged by | Checking the change against each rule in turn, including the delegated documents. |
| `cq-review-59` (required) | `CLAUDE-17`, `CLAUDE-18`: `pairs/cq-review-vs-CLAUDE-findings.md` #12 | orientation comes from the architecture map, and only the code that matters is read | Reading the map passed in the brief, for a reviewer new to the code. |
| `cq-review-60` (required) | `CLAUDE-17`, `CLAUDE-18`: `pairs/cq-review-vs-CLAUDE-findings.md` #12 | orientation comes from the architecture map, and only the code that matters is read | Little: the same limit, stated for the reviewer. |
| `cq-review-63` (required) | `CLAUDE-17`, `CLAUDE-18`: `pairs/cq-review-vs-CLAUDE-findings.md` #12 | orientation comes from the architecture map, and only the code that matters is read | Reading other files only to check a specific suspicion. |
| `cq-review-64` (required) | `coding-quality-75`: `pairs/cq-review-vs-coding-quality-findings.md` #2; `coding-quality-92`, `coding-quality-94`: `pairs/cq-review-vs-coding-quality-findings.md` #3; `PLANS-88`: `pairs/cq-review-vs-PLANS-findings.md` #4 | each test is tied to one requirement that a user or caller relies on; a test must fail when the behavior it protects is broken; each new test is named with the requirement it protects and a way it fails | Naming a one-line bug that would make each test fail, instead of watching it fail. |
| `cq-review-65` (required) | `coding-quality-75`: `pairs/cq-review-vs-coding-quality-findings.md` #2; `coding-quality-92`, `coding-quality-94`: `pairs/cq-review-vs-coding-quality-findings.md` #3 | each test is tied to one requirement that a user or caller relies on; a test must fail when the behavior it protects is broken | Reporting a test for which no such bug can be named. |
| `cq-review-70` (required) | `CLAUDE-76`, `CLAUDE-80`: `pairs/cq-review-vs-CLAUDE-findings.md` #19 | the delegated agent reports disagreement with its standard instead of silently adapting | Reporting a rule that seems wrong for this code, under "Other". |
| `cq-review-74` (required) | `CLAUDE-76`, `CLAUDE-80`: `pairs/cq-review-vs-CLAUDE-findings.md` #19 | the delegated agent reports disagreement with its standard instead of silently adapting | The finding format. |

#### Themes left after removal: 9, plus loading scope

- **UT0 (loading scope, not counted). When to run and what counts as non-trivial** 13 instructions. trigger: `cq-review-T`; required: `cq-review-04`, `cq-review-05`, `cq-review-07`, `cq-review-08`, `cq-review-09`, `cq-review-10`, `cq-review-11`, `cq-review-12`, `cq-review-13`, `cq-review-15`, `cq-review-16`, `cq-review-17`. Partly covered by a document: `cq-review-T`, `cq-review-04`, `cq-review-05`, `cq-review-07`, `cq-review-08`, `cq-review-09`, `cq-review-10`, `cq-review-11`, `cq-review-12`, `cq-review-13`. Also covered by: `testing` (`pairs/testing-vs-cq-review-findings.md` whole 4).
- **UT1. The review standard: `coding-quality.md` and the documents it delegates to, rule by rule; skip and say so if it is missing** 8 instructions. required: `cq-review-01`, `cq-review-02`, `cq-review-03`, `cq-review-14`, `cq-review-55`, `cq-review-56`, `cq-review-57`, `cq-review-58`. Partly covered by a document: `cq-review-01`, `cq-review-14`, `cq-review-56`. No other skill overlaps it.
- **UT2. Assemble the review input: base commit, touched files, the goal (not the rationale), document paths; fill the brief** 7 instructions. required: `cq-review-18`, `cq-review-19`, `cq-review-20`, `cq-review-21`, `cq-review-22`, `cq-review-52`, `cq-review-53`. Also covered by: `using-sp` (`pairs/cq-review-vs-using-sp-findings.md` partial 7).
- **UT3. An independent reviewer: fresh context, per-harness spawn, same model and effort; an inline review is reported as not independent** 9 instructions. required: `cq-review-23`, `cq-review-24`, `cq-review-25`, `cq-review-26`, `cq-review-27`, `cq-review-28`, `cq-review-29`, `cq-review-30`, `cq-review-48`. Partly covered by a document: `cq-review-28`, `cq-review-29`, `cq-review-30`. Also covered by: `self-review` (`pairs/self-review-vs-cq-review-findings.md` partial 3); `using-sp` (`pairs/cq-review-vs-using-sp-findings.md` partial 1, 2, 5).
- **UT4. Triage every finding: fix the mechanical, list design choices for decision, decline only when wrong; re-test and re-review** 9 instructions. required: `cq-review-31`, `cq-review-33`, `cq-review-34`, `cq-review-35`, `cq-review-36`, `cq-review-37`, `cq-review-38`, `cq-review-39`; unclear: `cq-review-32`. Also covered by: `recv-review` (`pairs/recv-review-vs-cq-review-findings.md` partial 2, 3, 4, 7); `debugging` (`pairs/debugging-vs-cq-review-findings.md` partial 5); `plan-review` (`pairs/cq-review-vs-plan-review-findings.md` partial 1, 2, 9).
- **UT5. Report shape: short, fixed, needs decision, declined, clean; in a plan, Progress and Decision Log** 8 instructions. required: `cq-review-42`, `cq-review-43`, `cq-review-44`, `cq-review-45`, `cq-review-46`, `cq-review-47`, `cq-review-50`, `cq-review-51`. Partly covered by a document: `cq-review-50`, `cq-review-51`. Also covered by: `recv-review` (`pairs/recv-review-vs-cq-review-findings.md` partial 4); `debugging` (`pairs/debugging-vs-cq-review-findings.md` partial 5); `plan-review` (`pairs/cq-review-vs-plan-review-findings.md` whole 3, 4, 5; partial 6).
- **UT6. Impeccable review for UX changes** 2 instructions. required: `cq-review-40`, `cq-review-41`. Partly covered by a document: `cq-review-40`, `cq-review-41`. No other skill overlaps it. Both instructions are contained in `CLAUDE-38` and `CLAUDE-39`; the theme stays only because the rows record partial overlaps.
- **UT7. The reviewer's reading: as a new reader, map for layers, diff then each touched file in full, other files only for a suspicion** 6 instructions. required: `cq-review-54`, `cq-review-59`, `cq-review-60`, `cq-review-61`, `cq-review-62`, `cq-review-63`. Partly covered by a document: `cq-review-59`, `cq-review-60`, `cq-review-63`. Also covered by: `self-review` (`pairs/self-review-vs-cq-review-findings.md` partial 3); `plan-review` (`pairs/cq-review-vs-plan-review-findings.md` partial 8).
- **UT8. The reviewer's test check: the requirement and a one-line bug for each test; read the fixture first** 3 instructions. required: `cq-review-64`, `cq-review-65`, `cq-review-66`. Partly covered by a document: `cq-review-64`, `cq-review-65`. Also covered by: `testing` (`pairs/testing-vs-cq-review-findings.md` partial 2).
- **UT9. The reviewer's limits and output: no edits, correctness out of scope, a wrong-seeming rule reported, one line per finding** 8 instructions. required: `cq-review-67`, `cq-review-68`, `cq-review-69`, `cq-review-70`, `cq-review-71`, `cq-review-72`, `cq-review-73`, `cq-review-74`. Partly covered by a document: `cq-review-70`, `cq-review-74`. No other skill overlaps it.

### plan-review (`plan-review`): 35 instructions

#### Covered in whole by a document: 4 removed

**Re-running after a substantial revision repeats CLAUDE.md.** `pairs/plan-review-vs-CLAUDE-findings.md` row 2.

- `plan-review-T`: "… Use … after any substantial revision of one …" (trigger) — `CLAUDE-13`: "Run `plan-review` again after any substantial revision of a spec or plan…" (required) Reason given: Neither says what makes a revision substantial (see the findings within plan-review).

**No compressed shorthand and no sentence that needs the codebase open: a PLANS.md rule.** `pairs/plan-review-vs-PLANS-findings.md` row 9.

- `plan-review-22`: "No compressed internal shorthand…" (required); `plan-review-24`: "…and no sentence that needs the codebase open to parse." (required) — `PLANS-36`: "Avoid compressed internal shorthand and phrasing that requires the codebase open to parse." (required)

**Code identifiers as references beside a plain description: the same PLANS.md sentence.** `pairs/plan-review-vs-PLANS-findings.md` row 10.

- `plan-review-25`: "Code identifiers appear as references beside a plain description, not as the description." (required) — `PLANS-37`: "Code identifiers appear as references beside a plain description, not as the description." (unclear) Reason given: The same sentence; the lists mark it differently.

#### Partly covered by a document: 8

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `plan-review-03` (unclear) | `CLAUDE-12`: `pairs/plan-review-vs-CLAUDE-findings.md` #4; `PLANS-34`: `pairs/plan-review-vs-PLANS-findings.md` #2 | specs are held to the "Writing for the reader" rules of `PLANS.md`; the "Writing for the reader" rules apply to specs as well as plans | Holding specs to the "Milestones" rules too, except gate ordering. |
| `plan-review-17` (required) | `PLANS-40`, `PLANS-41`: `pairs/plan-review-vs-PLANS-findings.md` #5 | rejected designs get one line each in `## Rejected alternatives` and are not mentioned in the active body | Other leftovers: removed milestones, renamed concepts, stale IDs. |
| `plan-review-18` (required) | `PLANS-40`, `PLANS-41`: `pairs/plan-review-vs-PLANS-findings.md` #5 | rejected designs get one line each in `## Rejected alternatives` and are not mentioned in the active body | Nothing: `PLANS-40` and `-41` say the same and add where and with what. |
| `plan-review-19` (required) | `PLANS-12`: `pairs/plan-review-vs-PLANS-findings.md` #6 | a superseded decision leaves the decisions table | Checking it in specs too, at review time; `PLANS-12` states it for executing a plan. |
| `plan-review-20` (required) | `PLANS-55`, `PLANS-56`: `pairs/plan-review-vs-PLANS-findings.md` #7 | every gate uses only capabilities delivered by its own milestone or an earlier one | Nothing: the same statement; PLANS adds the column that makes it checkable. |
| `plan-review-21` (required) | `PLANS-35`: `pairs/plan-review-vs-PLANS-findings.md` #8 | the document is easy for the user to read | Little: the aim stated as a check; PLANS gives the means. |
| `plan-review-23` (required) | `PLANS-23`, `PLANS-42`, `PLANS-43`: `pairs/plan-review-vs-PLANS-findings.md` #11 | terms the document uses are defined | Applying it to specs as well. |
| `plan-review-34` (required) | `CLAUDE-14`: `pairs/plan-review-vs-CLAUDE-findings.md` #3 | the review's report goes in the sign-off request | Every run that is part of a sign-off request, the first included. |

#### Themes left after removal: 6

- **UT1. What to review, by which rules, and how to read it: the whole document, its spec, code only to verify a claim** 7 instructions. required: `plan-review-01`, `plan-review-02`, `plan-review-04`, `plan-review-05`, `plan-review-06`, `plan-review-07`; unclear: `plan-review-03`. Partly covered by a document: `plan-review-03`. Also covered by: `cq-review` (`pairs/cq-review-vs-plan-review-findings.md` partial 8); `using-97` (`pairs/plan-review-vs-using-97-findings.md` partial 4).
- **UT2. Fix what has one correct resolution, list what needs a decision, re-read the changed sections** 5 instructions. required: `plan-review-08`, `plan-review-09`, `plan-review-10`, `plan-review-11`, `plan-review-12`. Also covered by: `recv-review` (`pairs/recv-review-vs-plan-review-findings.md` partial 1); `cq-review` (`pairs/cq-review-vs-plan-review-findings.md` partial 1, 2, 9); `using-sp` (`pairs/plan-review-vs-using-sp-findings.md` partial 2).
- **UT3. Check contradictions and holes: inputs, states, failures, ordering, persistence, what the user sees** 3 instructions. required: `plan-review-14`, `plan-review-15`, `plan-review-16`. No other skill overlaps it.
- **UT4. Check the PLANS.md document rules: leftovers, superseded decisions, gate ordering, readability, defined terms** 6 instructions. required: `plan-review-17`, `plan-review-18`, `plan-review-19`, `plan-review-20`, `plan-review-21`, `plan-review-23`. Partly covered by a document: `plan-review-17`, `plan-review-18`, `plan-review-19`, `plan-review-20`, `plan-review-21`, `plan-review-23`. No other skill overlaps it.
- **UT5. Suggest token savings for execution without compromising correctness, coverage or quality** 4 instructions. required: `plan-review-26`, `plan-review-29`; unclear: `plan-review-27`, `plan-review-28`. No other skill overlaps it.
- **UT6. Report shape, and the report in the sign-off request** 6 instructions. required: `plan-review-13`, `plan-review-30`, `plan-review-31`, `plan-review-32`, `plan-review-33`, `plan-review-34`. Partly covered by a document: `plan-review-34`. Also covered by: `cq-review` (`pairs/cq-review-vs-plan-review-findings.md` whole 3, 4, 5; partial 6, 7).

### using-97 (`using-97`): 39 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 15

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `using-97-01` (required) | `PLANS-14`: `pairs/using-97-vs-PLANS-findings.md` #1 | a triggered skill is applied before the work it covers | Before any other tool action and before the reply, on a user message that matches the map. |
| `using-97-07` (required) | `PLANS-65`, `PLANS-63`: `pairs/using-97-vs-PLANS-findings.md` #3 | implementation, refactors, API changes, build changes and completion review each bring in their skill before the work | Naming the skill for the work; PLANS names the kinds of work and leaves the skill open. |
| `using-97-08` (required) | `PLANS-65`, `PLANS-63`: `pairs/using-97-vs-PLANS-findings.md` #3; `PLANS-62`: `pairs/using-97-vs-PLANS-findings.md` #4 | implementation, refactors, API changes, build changes and completion review each bring in their skill before the work; a decision about module boundaries, public interfaces, state ownership, refactoring, tests, build or dependencies, observability, error handling or security boundaries brings in its skill before the decision is recorded | Naming the skill for the work; PLANS names the kinds of work and leaves the skill open. |
| `using-97-09` (required) | `PLANS-62`: `pairs/using-97-vs-PLANS-findings.md` #4; `PLANS-64`: `pairs/using-97-vs-PLANS-findings.md` #5 | a decision about module boundaries, public interfaces, state ownership, refactoring, tests, build or dependencies, observability, error handling or security boundaries brings in its skill before the decision is recorded; testing-discipline is invoked before tests are written | Naming the skill and its scope (test data, names, assertions, helpers); `PLANS-64` adds repairing tests. |
| `using-97-10` (required) | `PLANS-65`, `PLANS-63`: `pairs/using-97-vs-PLANS-findings.md` #3; `PLANS-62`: `pairs/using-97-vs-PLANS-findings.md` #4 | implementation, refactors, API changes, build changes and completion review each bring in their skill before the work; a decision about module boundaries, public interfaces, state ownership, refactoring, tests, build or dependencies, observability, error handling or security boundaries brings in its skill before the decision is recorded | Naming the skill for the work; PLANS names the kinds of work and leaves the skill open. |
| `using-97-11` (required) | `PLANS-65`, `PLANS-63`: `pairs/using-97-vs-PLANS-findings.md` #3 | implementation, refactors, API changes, build changes and completion review each bring in their skill before the work | Naming the skill for finishing a task; PLANS' completion gate is code-quality-review. |
| `using-97-12` (required) | `PLANS-62`: `pairs/using-97-vs-PLANS-findings.md` #4 | a decision about module boundaries, public interfaces, state ownership, refactoring, tests, build or dependencies, observability, error handling or security boundaries brings in its skill before the decision is recorded | Naming the skill for the work; PLANS names the kinds of decision and leaves the skill open. |
| `using-97-13` (required) | `PLANS-62`: `pairs/using-97-vs-PLANS-findings.md` #4 | a decision about module boundaries, public interfaces, state ownership, refactoring, tests, build or dependencies, observability, error handling or security boundaries brings in its skill before the decision is recorded | Naming `security-and-trust-boundaries`, a skill outside this set. |
| `using-97-14` (required) | `PLANS-62`: `pairs/using-97-vs-PLANS-findings.md` #4 | a decision about module boundaries, public interfaces, state ownership, refactoring, tests, build or dependencies, observability, error handling or security boundaries brings in its skill before the decision is recorded | Naming the skill for the work; PLANS names the kinds of decision and leaves the skill open. |
| `using-97-15` (required) | `PLANS-65`, `PLANS-63`: `pairs/using-97-vs-PLANS-findings.md` #3; `PLANS-62`: `pairs/using-97-vs-PLANS-findings.md` #4 | implementation, refactors, API changes, build changes and completion review each bring in their skill before the work; a decision about module boundaries, public interfaces, state ownership, refactoring, tests, build or dependencies, observability, error handling or security boundaries brings in its skill before the decision is recorded | Naming the skill for the work; PLANS names the kinds of work and leaves the skill open. |
| `using-97-16` (required) | `PLANS-62`: `pairs/using-97-vs-PLANS-findings.md` #4 | a decision about module boundaries, public interfaces, state ownership, refactoring, tests, build or dependencies, observability, error handling or security boundaries brings in its skill before the decision is recorded | Naming the skill for the work; PLANS names the kinds of decision and leaves the skill open. |
| `using-97-18` (required) | `CLAUDE-29`: `pairs/using-97-vs-CLAUDE-findings.md` #10 | the user's explicit instructions win over written guidance | Ranking the user above the 97 skills; `CLAUDE-29` ranks the user above `coding-quality.md`. |
| `using-97-28` (required) | `coding-quality-135`: `pairs/using-97-vs-coding-quality-findings.md` #2 | a failing test is first checked for a bug in the product code before the test is blamed | The fallback to self-review's "suspect your own code first" when no debugging skill exists. |
| `using-97-30` (required) | `coding-quality-01`: `pairs/using-97-vs-coding-quality-findings.md` #3 | the rules are applied more lightly to scripts | Scaling by stage and stakes rather than by kind of code. |
| `using-97-31` (recommended) | `coding-quality-01`: `pairs/using-97-vs-coding-quality-findings.md` #3 | the rules are applied more lightly to scripts | MVPs, prototypes and internal dev tools, beyond scripts. |

#### Themes left after removal: 7, plus loading scope

- **UT0 (loading scope, not counted). When to load** 1 instruction. trigger: `using-97-T`. No other skill overlaps it.
- **UT1. Invoke a matching skill before any action or reply, on a 1% match, on the user's words; the excuses that mean stop** 11 instructions. required: `using-97-01`, `using-97-02`, `using-97-03`, `using-97-04`, `using-97-05`, `using-97-06`, `using-97-33`, `using-97-34`, `using-97-35`, `using-97-36`, `using-97-37`. Partly covered by a document: `using-97-01`. Also covered by: `testing` (`pairs/testing-vs-using-97-findings.md` partial 2); `domain` (`pairs/domain-vs-using-97-findings.md` partial 2); `refactor` (`pairs/refactor-vs-using-97-findings.md` partial 3, 4); `self-review` (`pairs/self-review-vs-using-97-findings.md` partial 3); `using-sp` (`pairs/using-97-vs-using-sp-findings.md` whole 17; partial 3, 5, 6, 7, 16, 18, 19).
- **UT2. The trigger map: which 97 skill for which kind of work** 11 instructions. required: `using-97-07`, `using-97-08`, `using-97-09`, `using-97-10`, `using-97-11`, `using-97-12`, `using-97-13`, `using-97-14`, `using-97-15`, `using-97-16`, `using-97-17`. Partly covered by a document: `using-97-07`, `using-97-08`, `using-97-09`, `using-97-10`, `using-97-11`, `using-97-12`, `using-97-13`, `using-97-14`, `using-97-15`, `using-97-16`. Also covered by: `clean-code` (`pairs/clean-code-vs-using-97-findings.md` whole 1; partial 2); `api-design` (`pairs/api-design-vs-using-97-findings.md` whole 1); `error-traps` (`pairs/error-traps-vs-using-97-findings.md` whole 1); `testing` (`pairs/testing-vs-using-97-findings.md` partial 1); `domain` (`pairs/domain-vs-using-97-findings.md` whole 1); `observability` (`pairs/observability-vs-using-97-findings.md` whole 1); `build-tooling` (`pairs/build-tooling-vs-using-97-findings.md` whole 1); `refactor` (`pairs/refactor-vs-using-97-findings.md` whole 1); `self-review` (`pairs/self-review-vs-using-97-findings.md` partial 1).
- **UT3. Priority: the user's instructions first, process skills before content skills, the more specific skill wins** 6 instructions. required: `using-97-18`, `using-97-19`, `using-97-20`, `using-97-21`, `using-97-22`, `using-97-38`. Partly covered by a document: `using-97-18`. Also covered by: `clean-code` (`pairs/clean-code-vs-using-97-findings.md` partial 6, 7); `self-review` (`pairs/self-review-vs-using-97-findings.md` partial 8); `using-sp` (`pairs/using-97-vs-using-sp-findings.md` partial 9, 10).
- **UT4. Read a file before editing it; report unsafe code next to the edit, do not rewrite it** 3 instructions. required: `using-97-23`, `using-97-24`, `using-97-25`. Also covered by: `error-traps` (`pairs/error-traps-vs-using-97-findings.md` partial 6); `build-tooling` (`pairs/build-tooling-vs-using-97-findings.md` partial 6); `refactor` (`pairs/refactor-vs-using-97-findings.md` partial 7, 8); `self-review` (`pairs/self-review-vs-using-97-findings.md` whole 5; partial 4); `debugging` (`pairs/debugging-vs-using-97-findings.md` partial 3); `plan-review` (`pairs/plan-review-vs-using-97-findings.md` partial 4).
- **UT5. Debugging defers to systematic-debugging, with fallbacks** 3 instructions. required: `using-97-26`, `using-97-27`, `using-97-28`. Partly covered by a document: `using-97-28`. Also covered by: `using-sp` (`pairs/using-97-vs-using-sp-findings.md` partial 12).
- **UT6. Apply principles silently, without names or IDs** 1 instruction. required: `using-97-29`. No other skill overlaps it.
- **UT7. Match principle weight to stage and stakes** 3 instructions. required: `using-97-30`, `using-97-32`; recommended: `using-97-31`. Partly covered by a document: `using-97-30`, `using-97-31`. Also covered by: `error-traps` (`pairs/error-traps-vs-using-97-findings.md` whole 2; partial 3); `domain` (`pairs/domain-vs-using-97-findings.md` partial 5); `observability` (`pairs/observability-vs-using-97-findings.md` whole 2; partial 3); `build-tooling` (`pairs/build-tooling-vs-using-97-findings.md` whole 2; partial 3).

### using-sp (`using-superpowers`): 94 instructions

#### Covered in whole by a document: 0 removed

None.

#### Partly covered by a document: 19

| Instruction | Document instruction and row | Shared part (from the row) | Not covered by the document |
|---|---|---|---|
| `using-sp-04` (required) | `PLANS-13`, `PLANS-14`: `pairs/using-sp-vs-PLANS-findings.md` #2 | work done as a step of a plan gets the skills it triggers, before it is done | The 1% threshold and "BEFORE any response", including clarifying questions and exploration; PLANS says it of plan steps. |
| `using-sp-05` (required) | `PLANS-05`: `pairs/using-sp-vs-PLANS-findings.md` #4 | workflow skills are used before planning settles the design | Brainstorming, a skill outside this set, before entering plan mode. |
| `using-sp-09` (required) | `PLANS-05`: `pairs/using-sp-vs-PLANS-findings.md` #4 | workflow skills are used before planning settles the design | The order between process skills and implementation skills. |
| `using-sp-18` (required) | `CLAUDE-47`, `CLAUDE-48`, `CLAUDE-49`: `pairs/using-sp-vs-CLAUDE-findings.md` #8 | work is not exempt from the skills it triggers because it seems minor or because the request did not name that kind of work | The excuse "This doesn't need a formal skill", for any action. |
| `using-sp-20` (required) | `CLAUDE-47`, `CLAUDE-48`, `CLAUDE-49`: `pairs/using-sp-vs-CLAUDE-findings.md` #8; `PLANS-13`, `PLANS-14`: `pairs/using-sp-vs-PLANS-findings.md` #2 | work is not exempt from the skills it triggers because it seems minor or because the request did not name that kind of work; work done as a step of a plan gets the skills it triggers, before it is done | "Action = task", for any action. |
| `using-sp-21` (required) | `CLAUDE-47`, `CLAUDE-48`, `CLAUDE-49`: `pairs/using-sp-vs-CLAUDE-findings.md` #8 | work is not exempt from the skills it triggers because it seems minor or because the request did not name that kind of work | Overriding the skills' own non-trigger lists, which CLAUDE keeps. |
| `using-sp-26` (required) | `CLAUDE-27`, `CLAUDE-28`: `pairs/using-sp-vs-CLAUDE-findings.md` #9 | the repository's own instructions win over conflicting skill guidance | Skills above default behavior, and the user's instructions above every skill. |
| `using-sp-27` (required) | `CLAUDE-27`, `CLAUDE-28`: `pairs/using-sp-vs-CLAUDE-findings.md` #9; `CLAUDE-16`: `pairs/using-sp-vs-CLAUDE-findings.md` #11 | the repository's own instructions win over conflicting skill guidance; the user's explicit word is what lets a step of a required workflow be skipped | Any skill workflow, skipped only on the partner's explicit word; `CLAUDE-16` says it of the planning flow. |
| `using-sp-44` (required) | `CLAUDE-79`: `pairs/using-sp-vs-CLAUDE-findings.md` #16 | a subagent that finished without delivering its report is not taken as having reported | What to do on Codex: run `list_agents` and chase the child. |
| `using-sp-57` (required) | `CLAUDE-64`, `CLAUDE-65`: `pairs/using-sp-vs-CLAUDE-findings.md` #18 | without a subagent tool, the agent does not improvise delegation and does the work itself | Not fabricating calls to tools that do not exist (Pi), or explaining that the tool is missing. |
| `using-sp-62` (required) | `PLANS-09`, `PLANS-58`, `PLANS-77`: `pairs/using-sp-vs-PLANS-findings.md` #10 | a checklist of the plan's steps is kept current during the work, each step ticked `- [x]` when done, and the list changed when the plan changes | A task artifact per harness, kept beside the plan's `Progress` section. |
| `using-sp-63` (required) | `PLANS-09`, `PLANS-58`, `PLANS-77`: `pairs/using-sp-vs-PLANS-findings.md` #10 | a checklist of the plan's steps is kept current during the work, each step ticked `- [x]` when done, and the list changed when the plan changes | Ticking the task artifact, not the plan. |
| `using-sp-64` (required) | `PLANS-09`, `PLANS-58`, `PLANS-77`: `pairs/using-sp-vs-PLANS-findings.md` #10 | a checklist of the plan's steps is kept current during the work, each step ticked `- [x]` when done, and the list changed when the plan changes | Updating the task artifact when the plan changes. |
| `using-sp-65` (required) | `PLANS-09`, `PLANS-58`, `PLANS-77`: `pairs/using-sp-vs-PLANS-findings.md` #10 | a checklist of the plan's steps is kept current during the work, each step ticked `- [x]` when done, and the list changed when the plan changes | The artifact as the source of truth for what remains. |
| `using-sp-72` (required) | `CLAUDE-64`, `CLAUDE-65`: `pairs/using-sp-vs-CLAUDE-findings.md` #18 | without a subagent tool, the agent does not improvise delegation and does the work itself | Not inventing tool calls (Hermes). |
| `using-sp-82` (required) | `CLAUDE-64`, `CLAUDE-65`: `pairs/using-sp-vs-CLAUDE-findings.md` #18 | without a subagent tool, the agent does not improvise delegation and does the work itself | Not inventing tool calls (Muse). |
| `using-sp-91` (required) | `CLAUDE-72`, `CLAUDE-73`: `pairs/using-sp-vs-CLAUDE-findings.md` #20 | independent subagent work runs at the same time and dependent work in turn | The Gemini CLI mechanics: several `invoke_agent` calls in one response. |
| `using-sp-92` (required) | `CLAUDE-72`, `CLAUDE-73`: `pairs/using-sp-vs-CLAUDE-findings.md` #20 | independent subagent work runs at the same time and dependent work in turn | Judging dependence by whether one task needs another, not by file scope. |
| `using-sp-93` (required) | `CLAUDE-72`, `CLAUDE-73`: `pairs/using-sp-vs-CLAUDE-findings.md` #20 | independent subagent work runs at the same time and dependent work in turn | Not serializing independent tasks for a simpler history, outside CLAUDE's orchestration posture. |

#### Themes left after removal: 12, plus loading scope

- **UT0 (loading scope, not counted). When to load, and not as a dispatched subagent** 2 instructions. trigger: `using-sp-T`; required: `using-sp-01`. No other skill overlaps it.
- **UT1. Invoke any skill with a 1% chance of applying, before any response or action; not negotiable** 3 instructions. required: `using-sp-02`, `using-sp-03`, `using-sp-04`. Partly covered by a document: `using-sp-04`. Also covered by: `clean-code` (`pairs/clean-code-vs-using-sp-findings.md` partial 2); `api-design` (`pairs/api-design-vs-using-sp-findings.md` partial 2); `testing` (`pairs/testing-vs-using-sp-findings.md` partial 2); `domain` (`pairs/domain-vs-using-sp-findings.md` partial 2); `build-tooling` (`pairs/build-tooling-vs-using-sp-findings.md` partial 2); `refactor` (`pairs/refactor-vs-using-sp-findings.md` partial 3); `using-97` (`pairs/using-97-vs-using-sp-findings.md` partial 3, 5, 19).
- **UT2. The rationalizations that mean stop and check for skills** 13 instructions. required: `using-sp-12`, `using-sp-13`, `using-sp-14`, `using-sp-15`, `using-sp-16`, `using-sp-17`, `using-sp-18`, `using-sp-19`, `using-sp-20`, `using-sp-21`, `using-sp-22`, `using-sp-23`, `using-sp-24`. Partly covered by a document: `using-sp-18`, `using-sp-20`, `using-sp-21`. Also covered by: `refactor` (`pairs/refactor-vs-using-sp-findings.md` partial 2); `self-review` (`pairs/self-review-vs-using-sp-findings.md` partial 2); `debugging` (`pairs/debugging-vs-using-sp-findings.md` partial 3); `using-97` (`pairs/using-97-vs-using-sp-findings.md` whole 17; partial 6, 7, 16, 18).
- **UT3. Announce the skill, follow it exactly, one todo per checklist item** 3 instructions. required: `using-sp-06`, `using-sp-07`, `using-sp-08`. Also covered by: `debugging` (`pairs/debugging-vs-using-sp-findings.md` partial 2).
- **UT4. Process skills first: brainstorming before planning or building, debugging before fixing** 4 instructions. required: `using-sp-05`, `using-sp-09`, `using-sp-10`, `using-sp-11`. Partly covered by a document: `using-sp-05`, `using-sp-09`. Also covered by: `using-97` (`pairs/using-97-vs-using-sp-findings.md` partial 10, 12).
- **UT5. Precedence: user instructions over skills over defaults; skip a skill step only on the partner's explicit word** 2 instructions. required: `using-sp-26`, `using-sp-27`. Partly covered by a document: `using-sp-26`, `using-sp-27`. Also covered by: `refactor` (`pairs/refactor-vs-using-sp-findings.md` partial 4); `plan-review` (`pairs/plan-review-vs-using-sp-findings.md` partial 2); `using-97` (`pairs/using-97-vs-using-sp-findings.md` partial 9).
- **UT6. Harness mapping: read the harness reference, trust the actual tool list, where the instructions file is, how to invoke a skill** 13 instructions. required: `using-sp-25`, `using-sp-33`, `using-sp-69`, `using-sp-70`, `using-sp-78`, `using-sp-79`; unclear: `using-sp-60`, `using-sp-67`, `using-sp-68`, `using-sp-76`, `using-sp-77`, `using-sp-87`, `using-sp-88`. No other skill overlaps it.
- **UT7. One orchestrator subagent for a whole plan, on request; relay its rulings verbatim** 4 instructions. required: `using-sp-28`, `using-sp-29`, `using-sp-30`, `using-sp-31`. No other skill overlaps it.
- **UT8. Codex spawning: multi-agent config, clean context, resume rather than respawn, check model names, explicit model and effort** 9 instructions. required: `using-sp-32`, `using-sp-34`, `using-sp-35`, `using-sp-36`, `using-sp-37`, `using-sp-38`, `using-sp-39`, `using-sp-47`, `using-sp-48`. Also covered by: `cq-review` (`pairs/cq-review-vs-using-sp-findings.md` partial 1, 2).
- **UT9. Waiting on children: no waiting while local work remains, bounded waits, status lines, chase silent children** 7 instructions. required: `using-sp-40`, `using-sp-41`, `using-sp-42`, `using-sp-43`, `using-sp-44`, `using-sp-45`; unclear: `using-sp-46`. Partly covered by a document: `using-sp-44`. No other skill overlaps it.
- **UT10. Worktree and sandbox detection, and what to do when branch and push are blocked** 6 instructions. required: `using-sp-50`; unclear: `using-sp-49`, `using-sp-51`, `using-sp-52`, `using-sp-53`, `using-sp-54`. No other skill overlaps it.
- **UT11. Delegating per harness: fill templates, run independent tasks together; without a subagent tool work inline, never invent calls** 12 instructions. required: `using-sp-55`, `using-sp-57`, `using-sp-71`, `using-sp-72`, `using-sp-80`, `using-sp-81`, `using-sp-82`, `using-sp-90`, `using-sp-91`, `using-sp-92`, `using-sp-93`; unclear: `using-sp-89`. Partly covered by a document: `using-sp-57`, `using-sp-72`, `using-sp-82`, `using-sp-91`, `using-sp-92`, `using-sp-93`. Also covered by: `cq-review` (`pairs/cq-review-vs-using-sp-findings.md` partial 5, 7).
- **UT12. Task tracking per harness: a checklist artifact kept current, re-read on long runs** 16 instructions. required: `using-sp-56`, `using-sp-58`, `using-sp-59`, `using-sp-61`, `using-sp-62`, `using-sp-63`, `using-sp-64`, `using-sp-65`, `using-sp-66`, `using-sp-73`, `using-sp-74`, `using-sp-75`, `using-sp-83`, `using-sp-84`, `using-sp-85`, `using-sp-86`. Partly covered by a document: `using-sp-62`, `using-sp-63`, `using-sp-64`, `using-sp-65`. No other skill overlaps it.


### Summary table

| Skill | Unique themes | Instructions with no document overlap | Themes also covered by another skill |
|---|---|---|---|
| `clean-code` | 14 | 108 of 127 | UT3 (api-design, domain); UT4 (api-design, refactor); UT6 (domain); UT7 (build-tooling, refactor, self-review); UT8 (build-tooling, refactor, recv-review); UT9 (error-traps, domain, build-tooling); UT10 (recv-review); UT11 (testing, build-tooling); UT12 (error-traps, domain, refactor); UT13 (api-design, domain, refactor); UT14 (testing) |
| `api-design` | 14 | 91 of 103 | UT2 (testing, domain); UT3 (error-traps); UT4 (clean-code, domain, refactor); UT5 (clean-code, refactor); UT6 (refactor); UT7 (clean-code, error-traps, domain, refactor, debugging); UT8 (testing, domain); UT10 (error-traps, testing) |
| `error-traps` | 13 | 113 of 122 | UT1 (observability, build-tooling, using-97); UT3 (domain); UT4 (api-design, domain, self-review, using-97); UT5 (build-tooling, self-review); UT10 (clean-code); UT11 (clean-code, api-design); UT13 (api-design) |
| `testing` | 13 | 62 of 92 | UT2 (clean-code, domain, debugging); UT4 (cq-review); UT5 (self-review); UT7 (api-design, refactor, debugging, cq-review); UT8 (self-review); UT10 (clean-code, build-tooling); UT11 (api-design) |
| `domain` | 10 | 72 of 79 | UT2 (clean-code); UT3 (clean-code, api-design, refactor); UT4 (api-design, testing); UT5 (clean-code, api-design); UT6 (build-tooling); UT8 (clean-code); UT9 (clean-code, api-design, error-traps); UT10 (clean-code, using-97) |
| `observability` | 8 | 60 of 60 | UT1 (error-traps, build-tooling, using-97); UT2 (debugging); UT8 (build-tooling) |
| `build-tooling` | 12 | 159 of 164 | UT1 (error-traps, observability, using-97); UT3 (clean-code, refactor, self-review, debugging); UT4 (clean-code, error-traps, refactor); UT5 (self-review, using-97); UT6 (refactor); UT10 (self-review); UT11 (clean-code, testing); UT12 (domain) |
| `refactor` | 10 | 75 of 95 | UT1 (using-97, using-sp); UT2 (testing, recv-review, using-97); UT4 (self-review); UT5 (testing, build-tooling, self-review, recv-review, debugging); UT7 (build-tooling); UT8 (self-review, using-97); UT9 (clean-code, testing, build-tooling, debugging); UT10 (clean-code, api-design, domain) |
| `self-review` | 11 | 83 of 91 | UT1 (using-97); UT2 (clean-code, testing, cq-review); UT3 (error-traps, build-tooling, refactor, debugging, using-97); UT4 (testing, refactor, debugging); UT5 (build-tooling, refactor, debugging); UT7 (build-tooling); UT9 (clean-code, testing); UT11 (error-traps, build-tooling) |
| `recv-review` | 11 | 74 of 80 | UT2 (refactor, debugging, cq-review); UT3 (debugging); UT4 (refactor, cq-review); UT5 (debugging, cq-review, plan-review); UT7 (clean-code); UT8 (refactor, debugging, cq-review) |
| `debugging` | 13 | 133 of 145 | UT1 (testing, refactor, recv-review, using-sp); UT2 (recv-review, using-sp); UT3 (self-review); UT4 (self-review); UT5 (observability); UT6 (self-review); UT7 (refactor, recv-review); UT8 (testing, refactor, self-review); UT9 (build-tooling, refactor, self-review, recv-review, using-97); UT10 (recv-review, cq-review); UT11 (self-review); UT12 (api-design) |
| `cq-review` | 9 (UT6 adds nothing in substance) | 46 of 75 | UT2 (using-sp); UT3 (self-review, using-sp); UT4 (recv-review, debugging, plan-review); UT5 (recv-review, debugging, plan-review); UT7 (self-review, plan-review); UT8 (testing) |
| `plan-review` | 6 | 23 of 35 | UT1 (cq-review, using-97); UT2 (recv-review, cq-review, using-sp); UT6 (cq-review) |
| `using-97` | 7 | 24 of 39 | UT1 (testing, domain, refactor, self-review, using-sp); UT2 (clean-code, api-design, error-traps, testing, domain, observability, build-tooling, refactor, self-review); UT3 (clean-code, self-review, using-sp); UT4 (error-traps, build-tooling, refactor, self-review, debugging, plan-review); UT5 (using-sp); UT7 (error-traps, domain, observability, build-tooling) |
| `using-sp` | 12 | 75 of 94 | UT1 (clean-code, api-design, testing, domain, build-tooling, refactor, using-97); UT2 (refactor, self-review, debugging, using-97); UT3 (debugging); UT4 (using-97); UT5 (refactor, plan-review, using-97); UT8 (cq-review); UT11 (cq-review) |

## Rows questioned

Each part of the audit kept a list of rows whose finding it doubts. The rows stay in their sections above; the lists are merged here.

### Overlap rows

These rows stay in the entries above. The doubt is recorded here.

- `pairs/clean-code-vs-domain-findings.md` row 5 (overlap (partial: when a domain type is called for)): The two passages do not give the same instruction. They set different exceptions to the domain-type rule (a recorded reason against a small script), so the row reads more as a strength mismatch or a partial contradiction (cases: a small script) than as an overlap.
- `pairs/observability-vs-build-tooling-findings.md` row 1 (overlap (partial: no secrets and no PII in logs)): Borderline. build-tooling's side is a cross-reference note with no id and no strength, and it assigns the rule to error-traps rather than stating it as build-tooling's own.
- `pairs/using-97-vs-coding-quality-findings.md` row 2 (overlap (partial: a failing test is first checked for a bug in the product code before the test is blamed)): Indirect. using-97-28 only points to self-review's step 2; the overlap it records is the one in row 6 of self-review-vs-coding-quality.
- `pairs/testing-vs-self-review-findings.md` row 3 (overlap (partial: a comment is written as if an outside audience will read it)): The finding stands, but the strength-mismatch label lists the y side first ("Never" is self-review's, "should" is testing's).
- `pairs/self-review-vs-CLAUDE-findings.md` row 1 (overlap (partial: a comment does not narrate what the code does)): The finding stands, but the strength-mismatch label lists the y side first ("Do not" is CLAUDE's, "should" is self-review's).
- `pairs/self-review-vs-CLAUDE-findings.md` row 4 (overlap (partial: comments stay few and short enough not to bury the code)): The finding stands, but the strength-mismatch label lists the y side first (required is CLAUDE's, "should" is self-review's).

### Contradiction rows

These rows are kept as entries above. They are listed here because the finding looks weaker than the row states.

- `pairs/observability-vs-build-tooling-findings.md` row 2 (C20). Both sides are pointers to another skill, not instructions, and build-tooling's side is a note the list leaves out, with no strength. An agent can follow both by checking both named skills. The real defect is that build-tooling's pointer leads to error-traps, which has no such rule; that reads as a reference to content another skill does not have.
- `pairs/build-tooling-vs-debugging-findings.md` row 5 (in C22). The build-tooling side is the same pointer note, with no strength, and the row says no studied skill states its rule. The case also needs debug-level lines to reach production logs, which neither skill says.
- `pairs/error-traps-vs-testing-findings.md` row 2 (C12) and `pairs/testing-vs-coding-quality-findings.md` row 5 (C42). testing's rows target loose properties that wrong answers also meet, such as same length and all elements in range. A concrete expected value compared within a stated tolerance meets that aim. The conflict holds only on a literal reading of testing's wording.
- `pairs/clean-code-vs-coding-quality-findings.md` row 15 (C39). The row's own reason says it rests on one reading of `coding-quality-36`. A name chosen for the role a variable plays can still read correctly with the surrounding lines hidden, which is the test `clean-code-35` sets. Read that way, both hold.

Not included in this section: the systematic-debugging "Findings within" bullet labelled "Contradiction in strength" (`debugging-100`, `-95` against `-112`, `-119`, `-129`). It records one instruction at different strengths, which is the strength-mismatch kind.

### Strength rows

These rows stay in their sections above. The finding kind is in doubt, not the passages.

- `pairs/clean-code-vs-domain-findings.md` row 5 (strength mismatch). Both passages are marked required. They differ in scope: a domain type for every parameter, against a `dict` in a small script. That is a case-limited conflict, which the row's own reason describes ("Both hold only if "small script" is recorded as the reason"), not one instruction at two strengths.
- `pairs/clean-code-vs-self-review-findings.md` row 1 (strength mismatch). `clean-code-37` is a plain statement ("The legitimate space is …") with no modal verb, marked required; `self-review-40` says "should", marked unclear. The gap comes from how the two lists mark such wording (see the notes on strength marking above), not from the passages.
- `pairs/plan-review-vs-PLANS-findings.md` row 6 (strength mismatch). `PLANS-12` is a plain statement marked unclear; in rows 5, 7 and 10 of the same file the same kind of difference is called a difference in list marking, not a mismatch. Here `plan-review-19` does say "must not", so the row may stand, but it rests on the same marking question.

### Rows behind the closing table

**A trigger is removed whole on the strength of one clause.** `pairs/plan-review-vs-CLAUDE-findings.md` row 2 records `plan-review-T` as a whole overlap with `CLAUDE-13`, but it quotes one clause of the trigger: "… Use … after any substantial revision of one …". The rows record the rest of the trigger (what the review checks, and that it runs on a spec or plan before sign-off) only as partial: `pairs/plan-review-vs-CLAUDE-findings.md` row 1 and `pairs/plan-review-vs-PLANS-findings.md` row 1. Following the brief, the trigger is removed above, so plan-review has no UT0 line. Read on its own, only that clause is covered in whole.

**Some partial rows are whole from the skill's side.** These rows are right as two-sided findings, since the document says more. But the skill's instruction adds nothing to the document's rule. They stay above as partly covered, marked *Nothing*: `clean-code-36`, `clean-code-42`, `clean-code-84`, `clean-code-86`; `api-design-27`, `api-design-42`, `api-design-43`; `testing-12`, `testing-31`, `testing-38`, `testing-39`, `testing-40`, `testing-47`, `testing-50`, `testing-59`; `self-review-40`, `self-review-76`; `cq-review-08`, `cq-review-12`, `cq-review-13`, `cq-review-30`, `cq-review-40`, `cq-review-41`; `plan-review-18`, `plan-review-20`. Of these, `api-design-27` and `api-design-43` are stronger than the document's rule. `clean-code-84`, `clean-code-86`, `self-review-40` and `self-review-76` are weaker. Six more are marked *Little*: `testing-11`, `refactor-59`, `self-review-84`, `debugging-130`, `cq-review-60`, `plan-review-21`. The cq-review theme UT6 consists only of such instructions.

## Proposed changes

The decisions are in the spec, `docs/specs/skill-contribution-study-spec.md`, "The folded setup".


Each entry proposes edits to the skill files in `skill-manager/evaluations/subjects/skill-study/current/`, from which the cleaned set is built as a second snapshot (D6). File paths in the entries are relative to that folder. The entries follow four rules:

- Where a skill contradicts a document, the skill changes (D3).
- A merge or removal that affects using-97's or using-superpowers' list of skills updates that list in the same entry.
- No edit adds guidance that no skill or document had. A rewording picks a reading already present, or defers to a rule a document already states.
- Where only the user can choose, the entry gives the existing readings as Option A and Option B. An edit marked "(both options)" applies under either.

Entries are ordered by how many contradiction rows, strength mismatches and duplicated passages they remove, then by how many other findings they answer. Edits of the same kind in several places are grouped in one entry. Every "Before" text was checked by script to occur exactly once in its file (245 texts, all found once), and no two entries edit overlapping text. Each entry has an empty "Decision" field for the user.

### Summary

| Id | Kind | Skills | Change | Findings answered |
|---|---|---|---|---|
| P-001 | reword a passage | using-97, using-sp | Say in both bootstraps that invoking loads the skill and its own trigger and non-trigger lists decide whether it applies. | C32 (18 rows), C69 (2 rows), C70, C90; A83 |
| P-002 | reword a passage | self-review | Replace the header-comment and inline-comment split with "a comment says only what the code cannot say; never narrate what it does; follow the project's comment rules", and drop the Red Flag that asks for comments on obvious code. | C5 (2 rows), C54 (3 rows), C84; S13, S31, S32; A55; OD73, OD74 |
| P-003 | reword a passage | clean-code, api-design, domain, build-tooling | Choose one of coding-quality's two rows on duplication and make the four skills agree with it. | C8 (3 rows), C38 (2 rows), C40, C45, C49; S17; A4 |
| P-004 | reword a passage | clean-code, api-design, error-traps, domain, refactor, self-review | Choose whether these skills keep requiring what `coding-quality.md` only prefers, or take its "prefer". | S4, S9, S15, S16, S20, S25, S26, S29, S33 |
| P-005 | reword a passage | clean-code | Make decision 1's reduction a habit while writing, send misbehaving code to `systematic-debugging` and existing code to `before-you-refactor`, and drop "without ceremony". | C3, C4 (3 rows), C6, C7, C72, C30 (the clean-code row); A1 |
| P-006 | reword a passage | error-traps, observability, build-tooling | Make each skill's rigid line except the early-stage code its Overview names, and let build-tooling's deploy Red Flag wait for a settled architecture in such a project. | C73, C77, C78, C79; C33 (the error-traps, observability and build-tooling rows); S19 (3 rows) |
| P-007 | reword a passage | domain, build-tooling | Limit build-tooling's step 2 clean-up, step 4's "change the code that complicates it" and the external-values box to what the change touches, surfacing the rest to the user; have domain-modeling stop and ask when the unification it requires lies outside the change. | C23 (2 rows), C24 (3 rows), C30 (the build-tooling row, with P-018) |
| P-008 | reword a passage | refactor | Choose whether the "When not to" exceptions of `principles.md` also bind `SKILL.md`'s Red Flags, narrowed where a document or domain-modeling says otherwise, or are removed. | C82; C51; C52; C19; S30 |
| P-009 | remove a duplicated passage | testing | Shorten checklist step 2, the contract done box, the search for an existing test and the flaky-test repair to pointers at `coding-quality.md`, keeping what testing adds. | OD40 (row 2, whole), OD47 (whole), OD49 (whole); C16 |
| P-010 | reword a passage | self-review | Add to step 4 that a deferred test, a symptom fix, a half-done refactor or a weakened flaky test is not allowed as tracked debt. | C26 (3 rows), C55 |
| P-011 | reword a passage | debugging | Limit "validate at every layer" to checks that a layer adds, so a parsed type is not checked again downstream. | C29 (3 rows), C60 |
| P-012 | reword a passage | using-97 | Make priority rule 3 and its Red Flag load both fitting skills and let the more specific one prevail where they differ. | C34 (3 rows); A76; T4, T5, T6, T7, T8, T12, T14, T15, T16, T19, T20, T22, T25, T26, T29, T30, T31, T33, T34, T38; T13 in part |
| P-013 | reword a passage | build-tooling | Make step 5's isolation conditional on the interface earning its cost, with the stated-reason exemption the done box already allows. | C48, C2; S28; A42 |
| P-014 | reword a passage | api-design | Make decision 5 and the deep-module line require what api-design's done box and Red Flag already require. | S1, S14, S18; A9 (two of its three pairs) |
| P-015 | remove a duplicated passage | cq-review | Drop the milestone-timing sentence and the "include the report in the completion report" sentence, which CLAUDE.md and PLANS.md state. | OD92, OD100 (whole), OD93 (whole) |
| P-016 | reword a passage | clean-code | Turn "Discourage setters that let callers break invariants" into a ban, and "Narrow interfaces over wide ones" into a requirement. | S2, S5, S6 |
| P-017 | reword a passage | clean-code, api-design, domain | Carry domain-modeling's small-script exception to clean-code's list of reasons, api-design's done box and domain-modeling's typed-effects rule. | S7; C11; C76 |
| P-018 | reword a passage | debugging, cq-review | Let a fix carry what the project's instructions make part of every change; choose whether review findings and design rules reach code of a touched file that the fix did not write. | C58, C64, C30 (the code-quality-review row) |
| P-019 | reword a passage | error-traps, domain | Say in error-traps and domain-modeling that an operation redefined to have no failing case leaves nothing to expose; choose whether a technical failure bubbles past callers or travels as a `Result`. | C9 (2 rows); C13 |
| P-020 | reword a passage | observability, build-tooling | Drop the pointers to `security-and-trust-boundaries` and to error-traps, and name observability's content-boundaries box as the place that says what a log may not contain; choose whether build-tooling keeps "no raw stack traces in prod". | C20; C22 (the stack-trace row); M14; M17 |
| P-021 | rewrite a trigger | recv-review | Say whether a fresh-context reviewer the agent starts itself gives "code review feedback". | C27, C28; T46, T48 |
| P-022 | reword a passage | debugging | Put the retry, timeout or error message into the product code, and rule out a retry or a longer timeout as a flaky-test fix. | C18, C63; A65 |
| P-023 | reword a passage | build-tooling, self-review | Make build-tooling's analyzer tuning and self-review's warning-policy change keep within the project's rule for disabling a lint rule. | C50 (2 rows); A57 |
| P-024 | remove a duplicated passage | clean-code | Replace the three process examples in clean-code's DRY distillation with a pointer to build-tooling, which owns automating repeated processes. | R8 ("A repeated manual process is automated"); S3; N4 in part |
| P-025 | reword a passage | using-97 | Say whether "Match principle weight to stage and stakes" relaxes only the four named kinds of production discipline or every skill's steps. | C33 (the api-design, testing, domain, refactor, self-review, recv-review and debugging rows), C37; A81 |
| P-026 | rewrite a trigger | cq-review | Say that each listed kind of change is non-trivial on its own and keep the skip list off them; choose whether a public interface without callers counts. | C88 (2 bullets), C65; T50 |
| P-027 | remove a duplicated passage | plan-review | Drop the description's "after any substantial revision of one" clause and the readability check's restatement of two "Writing for the reader" rules. | OD105 (row 2, whole), OD113 (rows 9 and 10, whole) |
| P-028 | reword a passage | testing | Add coding-quality's tolerance rule to step 3's concrete-example advice. | C42, C12 |
| P-029 | reword a passage | debugging | Make the two diagnostic lines print SET or UNSET, as the example intends, instead of the secret's value. | C87; C22 (the environment-variable row) |
| P-030 | reword a passage | clean-code | Send the one instance a program genuinely needs from clean-code's flat ban to error-traps' rule for it. | C1; S10 |
| P-031 | reword a passage | domain | Let domain-modeling's Red Flag accept a sealed hierarchy with behavior on each variant in object-oriented code. | C10; C46 |
| P-032 | reword a passage | testing, refactor | Have refactor's characterization test check each recorded value and fix a wrong one as a separate change; have testing's long-setup Red Flag pin untested code before reshaping it. | C53; C17 |
| P-033 | reword a passage | testing | Keep "where you can", and name the two cases where the more specific skill requires the test first. | S21, S22 |
| P-034 | reword a passage | debugging | Take CLAUDE.md's condition for an automated test, and its manual check in the real app for a bug no test or script can reproduce. | S34; C57 |
| P-035 | reword a passage | debugging | Replace the documented fixed sleep for timing tests with a controlled clock, and keep condition-based waiting for operations that promise nothing on completion. | C61, C62 |
| P-036 | reword a passage | refactor | Drop "consider" from the agent application, as the Red Flag it sources says "split". | S11, S36 |
| P-037 | reword a passage | recv-review | Say in "From your human partner" which wins when a trusted request asks for what a rigid skill forbids. | C25, C97 |
| P-038 | reword a passage | self-review, debugging | Choose whether debugging's discussion after three failed fixes and self-review's hand-back are decision requests that PLANS allows, or are recorded in the plan while execution proceeds. | C56, C59 |
| P-039 | reword a passage | using-97 | Choose whether to drop the fallback to error-traps and self-review, whose triggers exclude debugging. | C35 (2 rows) |
| P-040 | reword a passage | domain, build-tooling | Limit build-tooling's backing-service rule to state that must survive a restart or deploy; choose whether domain-modeling sends state read by later requests in a multi-process service to a backing service. | C21 (2 rows) |
| P-041 | reword a passage | using-sp | Remove the brainstorming rules, the frontend-design example and the Claude Code orchestration notes, and name systematic-debugging without a namespace. | M24 (the `SKILL.md` and Claude Code parts); T58; A88; C71 |
| P-042 | remove a duplicated passage | clean-code | Drop the house-rule sentence from decision 7 and its echo in the check, and make the check's test "says something the code cannot say". | OD1 (4 rows, whole); A5 |
| P-043 | reword a passage | refactor | Say in the agent application that the rule only bounds a refactor and is no duty to improve every module touched. | A50; C30 (the refactor row) |
| P-044 | rewrite a trigger | using-97 | Fire the map on the work in front of the agent as well as on the user's message. | C68; A77 |
| P-045 | reword a passage | using-97 | Retitle priority rule 6 after what its sentence forbids. | C36; A79 |
| P-046 | reword a passage | api-design | Limit the `OrderManager` anti-pattern to object-oriented code. | C41 |
| P-047 | reword a passage | testing | Let step 4 and the done box accept an end-to-end test that follows one workflow through several checked steps. | C43 |
| P-048 | reword a passage | testing | Drop the claim that a TDD skill decides whether and when to write a test. | C74 |
| P-049 | reword a passage | debugging | Name the one exception using-superpowers allows. | C31 |
| P-050 | reword a passage | debugging | Make the rationalization row fire after three failed fixes, as Phase 4 does. | C86 |
| P-051 | reword a passage | debugging | Point the first flowchart's dead end at `SKILL.md`'s handling for an issue with no root cause. | C85 |
| P-052 | reword a passage | refactor | Move the start of editing to after the last checklist step. | C80 |
| P-053 | reword a passage | refactor | Accept a maintainability benefit in the style Red Flag, as `principles.md` does. | C81 |
| P-054 | reword a passage | cq-review | Defer the reviewer's model and effort to the project's instructions, keeping the session's model as the fallback. | C66 |
| P-055 | reword a passage | cq-review | Limit "correctness bugs are out of scope" to bugs no rule in the standard names. | C67 |
| P-056 | rewrite a trigger | self-review | Exclude commits at routine save points from the `git commit` trigger. | C83 |
| P-057 | reword a passage | domain | Let an interface's domain name take the project's required prefix. | C44 |
| P-058 | reword a passage | build-tooling | Make step 10 and its Red Flag yield to the project's shell rules on Windows. | C47 |
| P-059 | reword a passage | error-traps, self-review | Choose whether a routine external-dependency failure goes to the alerting handler or into the logging policy. | C14 |
| P-060 | reword a passage | error-traps, debugging | Choose whether a test's condition-based wait backs off when its condition calls a remote service, or whether error-traps' retry rule leaves test waits out. | C15 |
| P-061 | reword a passage | debugging | Make the two flowcharts of `root-cause-tracing.md` give defense in depth one strength. | S37 |
| P-062 | reword a passage | clean-code | Choose whether clean-code's ban on names that rely on local context stands beside coding-quality's role-in-scope names, or defers to them. | C39 |
| P-063 | reword a passage | plan-review | Make the overview and check 4 agree on whether a spec with milestones gets the gate-ordering check. | C89 |
| P-064 | reword a passage | using-sp | Make the subagent stop and the spawned-child rule agree. | C91 |
| P-065 | reword a passage | clean-code, refactor | Choose whether a function is split past a fixed line count or when a reader can no longer hold it. | S12 |
| P-066 | reword a passage | domain | Make decision 5 and the Red Flag agree on one property or two. | C75 |
| P-067 | reword a passage | clean-code, api-design, error-traps, testing, domain, build-tooling, refactor, self-review | Renumber cited decisions to `SKILL.md`'s numbering, quote each cited Red Flag in `SKILL.md`'s wording, and drop citations of decisions, Red Flags, checklist steps, sections and cross-references that do not exist; correct the principle counts. | M1, M2, M3, M5, M6, M8, M9, M10, M12, M13, M16, M18, M20 |
| P-068 | rewrite a trigger | clean-code, api-design, error-traps, domain, observability, build-tooling, debugging, using-97 | Widen or narrow each description to its body's trigger list, and carry build-tooling's three missing triggers to its using-97 row. | T2, T10, T17 (the float part), T28, T32, T36; T49 in part (the missing kinds) |
| P-069 | rewrite a trigger | error-traps, using-97 | Remove log statements from error-traps' description, trigger list and using-97 map row. | M7; T21; T54; T17 (the log part) |
| P-070 | rewrite a trigger | self-review, using-97 | Limit self-review's description and its using-97 row to summarizing, reviewing or handing off the agent's own code change. | T43; T45; T52 |
| P-071 | rewrite a trigger | testing | Say in the description and the trigger list that repairing a failing test means changing the test, not the code it tests. | T24; T27 in part |
| P-072 | reword a passage | refactor, debugging | Keep refactor's test-first requirement without the missing skill, and drop debugging's two bullets that require missing skills. | M19, M22 |
| P-073 | reword a passage | using-97 | Remove the map rows for the two uninstalled skills and correct the count of themed skills. | M23 (the map rows and the count); T53 |
| P-074 | rewrite a trigger | clean-code | Say that the refactoring clean-code leaves to before-you-refactor is a change of shape, not of behavior. | T3; T8 in part |
| P-075 | reword a passage | observability, using-97 | Drop the three pointers to a file that is not in the skills' folders. | M15; M23 (the license pointer) |
| P-076 | reword a passage | testing | Let testing's done box accept either route `coding-quality.md` accepts for seeing a test fail. | A24 |
| P-077 | reword a passage | using-97 | Make priority rule 1 reach the invoke rule and the map above it. | A78 |
| P-078 | reword a passage | self-review | Give step 8 the agent's version that `principles.md` already states. | A56 |
| P-079 | reword a passage | using-sp | Add Gemini CLI to the platform list so its reference file is read. | M25 |
| P-080 | reword a passage | recv-review | Drop the parenthetical that cites an instruction-file rule no document has. | M21 |
| P-081 | reword a passage | clean-code | Drop "including the demoted ones", which neither file explains. | M4 |
| P-082 | reword a passage | error-traps | Add idempotency to the retry done box. | A18 |
| P-083 | rewrite a trigger | self-review, cq-review | Order the two reviews that both claim the moment before a change is reported done. | T44 |
| P-084 | rewrite a trigger | refactor, using-97 | Make refactor's description, body and using-97 row agree on whose code a clean-up covers. | T40 |

### P-001. A bootstrap's invoke rule loads a skill; the skill's own lists then decide

> Re-check of the contradictions it answers: C32 holds only in part; C69 holds only in part; C70 does not hold; C90 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: using-97 (`using-97/SKILL.md`); using-sp (`using-superpowers/SKILL.md`)
- Change: Say in both bootstraps that invoking loads the skill and its own trigger and non-trigger lists decide whether it applies.
- Findings answered: C32 (18 rows), C69 (2 rows), C70, C90; A83
- Reason: `CLAUDE-47` applies each skill's trigger and non-trigger lists as written, so under D3 the bootstraps take the reading their own `using-97-37` and `using-sp-04` already give: invoke means load, and the skill may rule itself out.
- Decision:

Edit 1, `using-97/SKILL.md`:

Before:

~~~text
This rule is not negotiable: even a 1% match means invoke.
~~~

After:

~~~text
This rule is not negotiable: even a 1% match means invoke. Invoking loads the skill; its own trigger and non-trigger lists then decide whether it applies, and the skill will tell you if it doesn't apply.
~~~

Edit 2, `using-superpowers/SKILL.md`:

Before:

~~~text
If it turns out wrong for the situation, you don't have to use it.
~~~

After:

~~~text
If it turns out wrong for the situation, you don't have to use it: invoking loads the skill, and its own trigger and non-trigger lists decide whether it applies.
~~~


### P-002. self-review's comment step defers to the project's comment rules

> Re-check of the contradictions it answers: C5 holds only in part; C54 holds; C84 holds only in part.

- Kind: reword a passage
- Skills and files: self-review (`pre-commit-self-review/SKILL.md`, `pre-commit-self-review/principles.md`)
- Change: Replace the header-comment and inline-comment split with "a comment says only what the code cannot say; never narrate what it does; follow the project's comment rules", and drop the Red Flag that asks for comments on obvious code.
- Findings answered: C5 (2 rows), C54 (3 rows), C84; S13, S31, S32; A55; OD73, OD74
- Reason: `CLAUDE-40` to `-45` and `coding-quality-50` to `-53` allow a comment only for what the code cannot show and forbid introductory doc blocks, so under D3 self-review takes the reading "use each kind of comment for its purpose, when one is written" and its "should" becomes the documents' "never".
- Decision:

Edit 1, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
Header comments should let the next reader use the code without reading the body. Inline comments should explain *why*, not narrate *what*.
~~~

After:

~~~text
A comment, header or inline, says only what the code cannot say, such as a reason or a constraint; never narrate *what* the code does. Follow the project's comment rules where it has them.
~~~

Edit 2, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
| "The code is obvious, no comments needed." | Obvious to you today is opaque to the next reader. Header comment for *how to use*, inline comment for *why*. (97/16) |
~~~

After: the row is removed.

Edit 3, `pre-commit-self-review/principles.md`:

Before:

~~~text
and the "no comments needed" Red Flag. The skill applies Evans's split —
header comments for use, inline comments for intent — and adds the explicit
warning to never commit a comment you wouldn't want quoted back at you.
~~~

After:

~~~text
The skill keeps a comment to what the code cannot say and adds the explicit
warning to never commit a comment you wouldn't want quoted back at you.
~~~


### P-003. Which duplication stays (choice)

> Re-check of the contradictions it answers: C8 holds only in part; C38 holds only in part; C40 holds only in part; C45 holds only in part; C49 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict. The reason below cites C95, which does not hold: `coding-quality-70` is the document's stated exception to `-27`, so the document does not pull both ways. It already says which duplication stays, which favours Option A.

- Kind: reword a passage
- Skills and files: Option A: clean-code (`writing-clean-code/SKILL.md`), build-tooling (`build-deploy-and-tooling/SKILL.md`), domain (`domain-modeling/SKILL.md`). Option B: api-design (`api-and-interface-design/SKILL.md`)
- Change: Choose one of coding-quality's two rows on duplication and make the four skills agree with it.
- Findings answered: C8 (3 rows), C38 (2 rows), C40, C45, C49; S17; A4
- Reason: `coding-quality.md` pulls both ways (`coding-quality-27` forbids duplicate logic; `-14` and `-70` prefer small or unstable duplication; C95, reported only), so D3 does not pick a side and only the user can choose. Option A follows `-14` and `-70`, api-design's reading; Option B follows `-27`, clean-code's, kept apart across contexts as `api-design-76` has it.
- Decision:

Option A, edit 1, `writing-clean-code/SKILL.md`:

Before:

~~~text
Occasional duplication for a measured performance reason is fine; speculative duplication is not.
~~~

After:

~~~text
Occasional duplication for a measured performance reason is fine, and so is small duplication whose shared pattern is still unstable; speculative duplication is not.
~~~

Option A, edit 2, `writing-clean-code/SKILL.md`:

Before:

~~~text
| "It's only duplicated twice — extracting feels premature." | Two copies become five. The cost of extracting now is small; finding all copies of a buggy rule later is not. (97/30, 97/91) |
~~~

After:

~~~text
| "It's only duplicated twice — extracting feels premature." | Extract once the copies are one stable concept; small duplication whose shared pattern is still unstable stays. Two copies of a business rule that has settled become five. (97/30, 97/91) |
~~~

Option A, edit 3, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
factor out duplication, delete dead branches
~~~

After:

~~~text
factor out duplication whose shared pattern is stable, delete dead branches
~~~

Option A, edit 4, `domain-modeling/SKILL.md`:

Before:

~~~text
Two competing definitions of the same domain concept guarantee they will drift. Unify first, then add. (97/11) |
~~~

After:

~~~text
Two competing definitions of the same domain concept guarantee they will drift. Unify first, then add. Two definitions that serve different contexts, or whose shared shape is still changing, are not yet one concept. (97/11) |
~~~

Option B, edit 1, `api-and-interface-design/SKILL.md`:

Before:

~~~text
A premature shared library ties the two callers together: every change now requires synchronizing both. Localize first; extract only when a real shared concept emerges and you can name it in the domain.
~~~

After:

~~~text
A premature shared library ties callers in different contexts together: every change now requires synchronizing both. Within one context, do not keep two copies of the same logic; across contexts, localize first and extract only when a real shared concept emerges and you can name it in the domain.
~~~

Option B, edit 2, `api-and-interface-design/SKILL.md`:

Before:

~~~text
| "These two call sites do the same four lines — extract a shared helper." | Same shape today, different pressures tomorrow. Localize until a real shared concept emerges and earns a name. (97/7) |
~~~

After:

~~~text
| "These two call sites in different contexts do the same four lines — extract a shared helper." | Same shape today, different pressures tomorrow. Localize until a real shared concept emerges and earns a name. (97/7) |
~~~

Option B, edit 3, `api-and-interface-design/SKILL.md`:

Before:

~~~text
- [ ] You did not extract a shared abstraction whose two call sites are not yet provably the same concept.
~~~

After:

~~~text
- [ ] You did not extract a shared abstraction across contexts whose two call sites are not yet provably the same concept.
~~~


### P-004. Skill rules stricter than coding-quality's preferences (choice)

- Kind: reword a passage
- Skills and files: Option B: clean-code (`writing-clean-code/principles.md`), api-design (`api-and-interface-design/SKILL.md`), error-traps (`error-and-correctness-traps/SKILL.md`), domain (`domain-modeling/SKILL.md`), refactor (`before-you-refactor/principles.md`), self-review (`pre-commit-self-review/SKILL.md`)
- Change: Choose whether these skills keep requiring what `coding-quality.md` only prefers, or take its "prefer".
- Findings answered: S4, S9, S15, S16, S20, S25, S26, S29, S33
- Reason: A stricter rule still meets a preference, so these rows conflict only if the documents' room for judgment is meant to stay open (CLAUDE.md asks the agent to use judgment where the document leaves room). Option A keeps each skill's strength; Option B defers to the document's wording. S9 sets clean-code against domain-modeling, whose "prefer" matches the document.
- Decision:

Option A: no edit.

Option B, edit 1, `writing-clean-code/principles.md`:

Before:

~~~text
Treat getters that leak internal state as
~~~

After:

~~~text
Prefer to avoid getters that leak internal state, as
~~~

Option B, edit 2, `api-and-interface-design/SKILL.md`:

Before:

~~~text
3. **Encapsulate behavior, not just state.**
~~~

After:

~~~text
3. **Prefer to encapsulate behavior, not just state.**
~~~

Option B, edit 3, `api-and-interface-design/SKILL.md`:

Before:

~~~text
9. **Reach for polymorphism before chains of `if`/`switch` on type tags.**
~~~

After:

~~~text
9. **Prefer polymorphism to chains of `if`/`switch` on type tags.**
~~~

Option B, edit 4, `error-and-correctness-traps/SKILL.md`:

Before:

~~~text
everywhere else, accept the dependency through a parameter typed by interface.
~~~

After:

~~~text
everywhere else, prefer to accept the dependency through a parameter typed by interface.
~~~

Option B, edit 5, `domain-modeling/SKILL.md`:

Before:

~~~text
it's a method on a domain type. Encapsulate it.
~~~

After:

~~~text
it's better as a method on a domain type.
~~~

Option B, edit 6, `domain-modeling/SKILL.md`:

Before:

~~~text
Sketch two or three alternatives before committing.
~~~

After:

~~~text
Consider two or three alternatives before committing.
~~~

Option B, edit 7, `before-you-refactor/principles.md`:

Before:

~~~text
The response is **Move
Method**:
~~~

After:

~~~text
The usual response is **Move
Method**:
~~~

Option B, edit 8, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
rename, comment, or restructure until the diff explains itself.
~~~

After:

~~~text
prefer to rename, comment, or restructure until the diff explains itself.
~~~


### P-005. clean-code's delete, retype and refactor advice yields to debugging and refactor

> Re-check of the contradictions it answers: C3 holds only in part; C4 holds only in part; C6 holds only in part; C7 holds only in part; C72 holds only in part; C30 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: clean-code (`writing-clean-code/SKILL.md`, `writing-clean-code/principles.md`)
- Change: Make decision 1's reduction a habit while writing, send misbehaving code to `systematic-debugging` and existing code to `before-you-refactor`, and drop "without ceremony".
- Findings answered: C3, C4 (3 rows), C6, C7, C72, C30 (the clean-code row); A1
- Reason: `clean-code-11` already sends refactoring to before-you-refactor, which narrows the retype advice to code written in the current task (C4 row 13); `using-97-26` and `using-sp-11` put systematic-debugging first for misbehaving code; the check `clean-code-17` asks for a deletion on every hunk, the "always" reading of A1.
- Decision:

Edit 1, `writing-clean-code/SKILL.md`:

Before:

~~~text
The reflex when code misbehaves is to add another variable, branch, or comment. Try the opposite — delete a line and see what breaks. Bad code that is close to working is worth saving; bad code that is far from working should be discarded and retyped from memory.
~~~

After:

~~~text
The reflex while writing is to add another variable, branch, or comment. Try the opposite — delete a line and see what breaks. Bad code you wrote in this task that is close to working is worth saving; bad code you wrote in this task that is far from working should be discarded and retyped from memory. When code misbehaves, find the cause with `systematic-debugging` first; existing code goes to `before-you-refactor`.
~~~

Edit 2, `writing-clean-code/principles.md`:

Before:

~~~text
refactor without ceremony when you see a simpler shape.
~~~

After:

~~~text
refactor, through `before-you-refactor`, when you see a simpler shape.
~~~

Edit 3, `writing-clean-code/principles.md`:

Before:

~~~text
starting over. Once a piece of code becomes a resource sink, discard it
quickly. The technique for fixing bad code: switch into ruthless
refactor / shift / delete mode.
~~~

After:

~~~text
starting over. For code written in the current task: once it becomes a
resource sink, discard it quickly; the technique for fixing it is
ruthless shift / delete mode. Existing code goes to `before-you-refactor`.
~~~


### P-006. In error-traps, observability and build-tooling, the stage clause governs once the skill is loaded

> Re-check of the contradictions it answers: C73 holds only in part; C77 holds only in part; C78 holds only in part; C79 holds only in part; C33 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: error-traps (`error-and-correctness-traps/SKILL.md`); observability (`observability/SKILL.md`); build-tooling (`build-deploy-and-tooling/SKILL.md`)
- Change: Make each skill's rigid line except the early-stage code its Overview names, and let build-tooling's deploy Red Flag wait for a settled architecture in such a project.
- Findings answered: C73, C77, C78, C79; C33 (the error-traps, observability and build-tooling rows); S19 (3 rows)
- Reason: `using-97-32` (required) forbids retrofitting resilience, observability and deploy hygiene onto code whose architecture is not settled, and each skill's own clause agrees, so the reading "the skill loads and the code stays simple" is the one these passages settle; the "prefer" clauses then bind as strongly as `using-97-32`.
- Decision:

Edit 1, `error-and-correctness-traps/SKILL.md`:

Before:

~~~text
This is a **rigid** skill. Jump to the sub-section that matches what you're writing and run that sub-section's checks.
~~~

After:

~~~text
This is a **rigid** skill. Jump to the sub-section that matches what you're writing and run that sub-section's checks, except in the early-stage code named in the next paragraph, where the simplest thing that works comes first.
~~~

Edit 2, `observability/SKILL.md`:

Before:

~~~text
This is a **rigid** skill. Jump to the sub-section that matches what you're writing and run that sub-section's checks.
~~~

After:

~~~text
This is a **rigid** skill. Jump to the sub-section that matches what you're writing and run that sub-section's checks, except in the early-stage code named in the next paragraph, where the simplest thing that works comes first.
~~~

Edit 3, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
This is a **rigid** skill. Run the checklist in order. If you can't satisfy a step, stop and tell the user what's blocking you.
~~~

After:

~~~text
This is a **rigid** skill. Run the checklist in order, except in the early-stage code named in the next paragraph, where the simplest thing that works comes first. If you can't satisfy a step, stop and tell the user what's blocking you.
~~~

Edit 4, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
Deploy to a clean environment from week one and refactor the pipeline as you go. (97/20) |
~~~

After:

~~~text
Deploy to a clean environment from week one, or in a project that starts as an MVP or prototype from when its architecture settles, and refactor the pipeline as you go. (97/20) |
~~~


### P-007. Improvements outside the change's scope are surfaced, not made, in build-tooling and domain-modeling

> Re-check of the contradictions it answers: C23 holds only in part; C24 holds only in part; C30 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: build-tooling (`build-deploy-and-tooling/SKILL.md`); domain (`domain-modeling/SKILL.md`)
- Change: Limit build-tooling's step 2 clean-up, step 4's "change the code that complicates it" and the external-values box to what the change touches, surfacing the rest to the user; have domain-modeling stop and ask when the unification it requires lies outside the change.
- Findings answered: C23 (2 rows), C24 (3 rows), C30 (the build-tooling row, with P-018)
- Reason: The build-tooling rows say there is no conflict if its rule covers only the part the change touches. `self-review-23` and `-24`, `using-97-25` and `refactor-65` all surface out-of-scope problems instead of fixing them (R23), so these passages settle the reading. For domain-modeling, the C24 row notes that both skills hold if the agent stops and asks (`domain-05`, `refactor-53`).
- Decision:

Edit 1, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
Treat them with the same discipline you apply to source: name the targets clearly,
~~~

After:

~~~text
Treat them with the same discipline you apply to source. In the part you change, name the targets clearly,
~~~

Edit 2, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
document non-obvious steps. A build that takes
~~~

After:

~~~text
document non-obvious steps; surface the rest in your summary to the user. A build that takes
~~~

Edit 3, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
change the deploy script, change the code that complicates it, do not normalize the workaround.
~~~

After:

~~~text
change the deploy script, change the code that complicates it or, when that code is outside the change's scope, surface it in your summary to the user; do not normalize the workaround.
~~~

Edit 4, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
- [ ] The deployable artifact is produced once and the same artifact promotes through environments; environment-specific values are external.
~~~

After:

~~~text
- [ ] The deployable artifact is produced once and the same artifact promotes through environments; environment-specific values the change adds are external, and any hard-coded ones found elsewhere are surfaced in your summary to the user.
~~~

Edit 5, `domain-modeling/SKILL.md`:

Before:

~~~text
If you find a parallel concept already exists under a different name, stop and unify before adding a third.
~~~

After:

~~~text
If you find a parallel concept already exists under a different name, stop and unify before adding a third; if unifying is outside the change's scope, stop and tell the user what's blocking you.
~~~


### P-008. refactor's exceptions in `principles.md`: bind the Red Flags, or go (choice)

> Re-check of the contradictions it answers: C82 holds only in part; C51 holds only in part; C52 holds only in part; C19 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: refactor (`before-you-refactor/SKILL.md`, `before-you-refactor/principles.md`)
- Change: Choose whether the "When not to" exceptions of `principles.md` also bind `SKILL.md`'s Red Flags, narrowed where a document or domain-modeling says otherwise, or are removed.
- Findings answered: C82; C51; C52; C19; S30
- Reason: `principles.md` exempts a cross-cutting concern, a linear pipeline and a clump seen twice; the loaded Red Flags have no exceptions (C82). Option A carries them to the Red Flags and narrows two of them by the rules they meet: `coding-quality-16` splits a block that mixes levels (C51), `coding-quality-30` looks for the missing concept before a fourth parameter (C52), and domain-modeling's Primitive Obsession, which refactor calls "the parent concept", governs a clump that is one domain value (C19). Option B removes the three exceptions, which settles C19, C51, C52 and S30 in the Red Flags' favour.
- Decision:

Option A, edit 1, `before-you-refactor/SKILL.md`:

Before:

~~~text
Extract helpers whose names explain the *why*; the body shrinks to a sequence of named steps. (`Fowler/LongMethod`) |
~~~

After:

~~~text
Extract helpers whose names explain the *why*; the body shrinks to a sequence of named steps. A genuinely linear pipeline that does not mix workflow steps, domain rules and low-level mechanics may stay one block. (`Fowler/LongMethod`) |
~~~

Option A, edit 2, `before-you-refactor/SKILL.md`:

Before:

~~~text
Move related fields and methods together until the next instance of the change is one file. (`Fowler/ShotgunSurgery`) |
~~~

After:

~~~text
Move related fields and methods together until the next instance of the change is one file, unless the spread is a cross-cutting concern or an independent fan-out. (`Fowler/ShotgunSurgery`) |
~~~

Option A, edit 3, `before-you-refactor/principles.md`:

Before:

~~~text
not yet a type — wait for the third occurrence.
~~~

After:

~~~text
not yet a type — wait for the third occurrence, unless the fields stand
for one domain value (see `domain-modeling`) or the list already has
more than three parameters (see `coding-quality.md`).
~~~

Option A, edit 4, `before-you-refactor/principles.md`:

Before:

~~~text
to read as one block — extracting helpers spreads the logic across
files for no reader benefit.
~~~

After:

~~~text
to read as one block — extracting helpers spreads the logic across
files for no reader benefit, unless the block mixes workflow steps,
domain rules and low-level mechanics.
~~~

Option B, edit 1, `before-you-refactor/principles.md`:

Before:

~~~text
 When not to:
some genuinely linear pipelines (parsers, code generators) are easier
to read as one block — extracting helpers spreads the logic across
files for no reader benefit.
~~~

After: the sentence is removed.

Option B, edit 2, `before-you-refactor/principles.md`:

Before:

~~~text
 When not to: if
the distribution is genuinely orthogonal (a cross-cutting logging
concern, an event-handler fan-out where each handler is independent),
the smell is fake — leave it alone.
~~~

After: the sentence is removed.

Option B, edit 3, `before-you-refactor/principles.md`:

Before:

~~~text
 When not to: a clump that appears in
exactly two places, with no behavior depending on the combination, is
not yet a type — wait for the third occurrence.
~~~

After: the sentence is removed.


### P-009. Remove testing's copies of coding-quality's test rules

> Re-check of the contradictions it answers: C16 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: remove a duplicated passage
- Skills and files: testing (`testing-discipline/SKILL.md`)
- Change: Shorten checklist step 2, the contract done box, the search for an existing test and the flaky-test repair to pointers at `coding-quality.md`, keeping what testing adds.
- Findings answered: OD40 (row 2, whole), OD47 (whole), OD49 (whole); C16
- Reason: `testing-10` and `-62` repeat `coding-quality-80` and `-81`; `testing-34` repeats `coding-quality-131`; `testing-44` to `-46` repeat `coding-quality-135` to `-137`. The section already sends the reader to `coding-quality.md` § Test reliability (`testing-31`). The comparator example, the shared-helper rule and the renaming rule stay. Deferring step 2 to the document also brings in its exception for a characterization test that records current behavior (`coding-quality-89` to `-91`), which settles C16 under D3.
- Decision:

Edit 1, `testing-discipline/SKILL.md`:

Before:

~~~text
2. **Assert the required behavior, not an incidental of the current implementation.** Ask: what does the contract actually promise?
~~~

After:

~~~text
2. **Assert the contract, as `coding-quality.md` § Test reliability says.** Ask: what does the contract actually promise?
~~~

Edit 2, `testing-discipline/SKILL.md`:

Before:

~~~text
- [ ] The assertion targets the contract, not an incidental of the current implementation.
~~~

After: the box is removed.

Edit 3, `testing-discipline/SKILL.md`:

Before:

~~~text
2. **Find the test's home.** Search the test folders for an existing test of the behavior, and use the project's shared test helpers instead of copying setup.
~~~

After:

~~~text
2. **Find the test's home.** Use the project's shared test helpers instead of copying setup.
~~~

Edit 4, `testing-discipline/SKILL.md`:

Before:

~~~text
6. **Repairing a flaky test:** find out first whether it shows a product bug. Then take one of the three outcomes in `coding-quality.md` and name it in the commit message. If the scenario changes, change the name.
~~~

After:

~~~text
6. **Repairing a flaky test:** follow `coding-quality.md`. If the scenario changes, change the name.
~~~


### P-010. A shortcut another skill or the project forbids is not debt to track

> Re-check of the contradictions it answers: C26 holds only in part; C55 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: self-review (`pre-commit-self-review/SKILL.md`)
- Change: Add to step 4 that a deferred test, a symptom fix, a half-done refactor or a weakened flaky test is not allowed as tracked debt.
- Findings answered: C26 (3 rows), C55
- Reason: `coding-quality-134` forbids weakening an assertion or raising a timeout to pass a flaky test, so under D3 self-review yields there; testing (`testing-54`), refactor (`refactor-63`, `-67`) and debugging (`debugging-61`) each forbid their shortcut as required, against self-review's unclear "sometimes you ship" (`self-review-67`).
- Decision:

Edit 1, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
File a follow-up note (issue, todo, line in your summary) so the debt is visible.
~~~

After:

~~~text
File a follow-up note (issue, todo, line in your summary) so the debt is visible. A shortcut that another skill or the project's rules forbid, such as a deferred test, a symptom fix, a half-done refactor or a weakened flaky test, is not debt you may take.
~~~


### P-011. Defense in depth adds a check only where a layer checks something new

> Re-check of the contradictions it answers: C29 holds only in part; C60 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/defense-in-depth.md`)
- Change: Limit "validate at every layer" to checks that a layer adds, so a parsed type is not checked again downstream.
- Findings answered: C29 (3 rows), C60
- Reason: `coding-quality-27` forbids two methods with duplicate logic, so under D3 debugging takes the reading C60 names: no conflict where each layer checks something the others do not, as its environment guard does. That reading also removes the re-checks api-design, domain and clean-code forbid.
- Decision:

Edit 1, `systematic-debugging/defense-in-depth.md`:

Before:

~~~text
**Core principle:** Validate at EVERY layer data passes through. Make the bug structurally impossible.
~~~

After:

~~~text
**Core principle:** Validate at EVERY layer data passes through, each layer checking what the layers before it cannot, not repeating their checks. Make the bug structurally impossible.
~~~

Edit 2, `systematic-debugging/defense-in-depth.md`:

Before:

~~~text
**Don't stop at one validation point.** Add checks at every layer.
~~~

After:

~~~text
**Don't stop at one validation point.** Add a check at every layer that can catch something the earlier layers cannot.
~~~


### P-012. Invoke both skills when two fit; the more specific one wins where they differ

> Re-check of the contradictions it answers: C34 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: using-97 (`using-97/SKILL.md`)
- Change: Make priority rule 3 and its Red Flag load both fitting skills and let the more specific one prevail where they differ.
- Findings answered: C34 (3 rows); A76; T4, T5, T6, T7, T8, T12, T14, T15, T16, T19, T20, T22, T25, T26, T29, T30, T31, T33, T34, T38; T13 in part
- Reason: `using-97-03` and `-37` already invoke on any match, `using-sp-03` requires every skill that applies, and `domain-06` asks for both, so the reading "both load, the more specific one prevails where they differ" is the one these passages settle. Each listed trigger overlap is two 97 skills meeting one situation, and this rule loads both. Where the two differ and neither is plainly the more specific, as in T26, the order between them stays open; T13's order is in "Not proposed".
- Decision:

Edit 1, `using-97/SKILL.md`:

Before:

~~~text
3. **More specific 97 skill > broader 97 skill.** `before-you-refactor` wins
~~~

After:

~~~text
3. **More specific 97 skill > broader 97 skill.** Invoke both; where they differ, the more specific one wins. `before-you-refactor` wins
~~~

Edit 2, `using-97/SKILL.md`:

Before:

~~~text
| "Two skills could fit; I'll just pick one." | Priority rule 3 — more specific wins. Invoke that one. |
~~~

After:

~~~text
| "Two skills could fit; I'll just pick one." | Priority rule 3 — invoke both; the more specific one wins where they differ. |
~~~


### P-013. An external tool goes behind an interface only when the interface earns its cost

> Re-check of the contradictions it answers: C48 holds only in part; C2 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: build-tooling (`build-deploy-and-tooling/SKILL.md`)
- Change: Make step 5's isolation conditional on the interface earning its cost, with the stated-reason exemption the done box already allows.
- Findings answered: C48, C2; S28; A42
- Reason: `coding-quality-13` forbids abstractions that do not earn their cost, so under D3 step 5 takes the exemption its own done box (`build-tooling-104`) already gives: "a stated reason that isolation is not warranted". This also meets clean-code's ban on layers built for a future swap.
- Decision:

Edit 1, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
isolate each external tool behind an internal interface so it can be swapped later with bounded pain.
~~~

After:

~~~text
isolate an external tool behind an internal interface where swapping it later would otherwise be costly, and state the reason where isolation is not warranted.
~~~


### P-014. api-design's "prefer" lines take the strength of its own done box and Red Flags

- Kind: reword a passage
- Skills and files: api-design (`api-and-interface-design/SKILL.md`, `api-and-interface-design/principles.md`)
- Change: Make decision 5 and the deep-module line require what api-design's done box and Red Flag already require.
- Findings answered: S1, S14, S18; A9 (two of its three pairs)
- Reason: api-design's own done box (`api-design-67`) and Red Flags (`api-design-51`, `-58`) require domain types for public parameters and deep modules, and `coding-quality-22` requires small APIs, so the required reading is the one already present. A9's third pair, "Where you can, eliminate the error condition", stays: the same item names the case where free input is unavoidable.
- Decision:

Edit 1, `api-and-interface-design/SKILL.md`:

Before:

~~~text
5. **Prefer domain-specific types to primitives.**
~~~

After:

~~~text
5. **Use domain-specific types instead of primitives.**
~~~

Edit 2, `api-and-interface-design/principles.md`:

Before:

~~~text
an interface, prefer fewer / more-powerful methods that hide
~~~

After:

~~~text
an interface, choose fewer / more-powerful methods that hide
~~~


### P-015. Remove code-quality-review's copies of CLAUDE.md's timing and report rules

- Kind: remove a duplicated passage
- Skills and files: cq-review (`code-quality-review/SKILL.md`)
- Change: Drop the milestone-timing sentence and the "include the report in the completion report" sentence, which CLAUDE.md and PLANS.md state.
- Findings answered: OD92, OD100 (whole), OD93 (whole)
- Reason: `cq-review-06` repeats `CLAUDE-34` and `PLANS-63`, adding only its reason; `cq-review-49` repeats `CLAUDE-33`. The reason ("so the gate also covers the review's fixes") is the only part lost; the user may keep it by rejecting edit 1.
- Decision:

Edit 1, `code-quality-review/SKILL.md`:

Before:

~~~text
reporting it done or committing it. In an execution plan, run it at the end of
each milestone that changes production code or adds or rewrites tests, before
the milestone's validation gate, so the gate also covers the review's fixes.
~~~

After:

~~~text
reporting it done or committing it.
~~~

Edit 2, `code-quality-review/SKILL.md`:

Before:

~~~text
Include the report in the completion report. In an execution plan, record it in
~~~

After:

~~~text
In an execution plan, record the report in
~~~


### P-016. clean-code's setter and interface rules take coding-quality's strength

- Kind: reword a passage
- Skills and files: clean-code (`writing-clean-code/principles.md`)
- Change: Turn "Discourage setters that let callers break invariants" into a ban, and "Narrow interfaces over wide ones" into a requirement.
- Findings answered: S2, S5, S6
- Reason: `coding-quality-23` ("must not expose mutable state … that let[s] callers bypass its invariants") and `coding-quality-22` ("Keep APIs small") are required, and api-design's Red Flag `api-design-49` rejects such setters, so under D3 clean-code's weaker wording takes the documents' strength.
- Decision:

Edit 1, `writing-clean-code/principles.md`:

Before:

~~~text
Discourage
setters that let callers break invariants.
~~~

After:

~~~text
Do not add
setters that let callers break invariants.
~~~

Edit 2, `writing-clean-code/principles.md`:

Before:

~~~text
Narrow interfaces over wide ones.
~~~

After:

~~~text
Keep interfaces narrow.
~~~


### P-017. A small script may keep plain data

> Re-check of the contradictions it answers: C11 holds only in part; C76 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: clean-code (`writing-clean-code/SKILL.md`); api-design (`api-and-interface-design/SKILL.md`); domain (`domain-modeling/principles.md`)
- Change: Carry domain-modeling's small-script exception to clean-code's list of reasons, api-design's done box and domain-modeling's typed-effects rule.
- Findings answered: S7; C11; C76
- Reason: `domain-21` ("Do not be type-system-evangelical — in a small Python script, a `dict` is the right answer") and `using-97-31` already exempt small scripts; these three passages lacked the exception.
- Decision:

Edit 1, `writing-clean-code/SKILL.md`:

Before:

~~~text
(or there's a named reason it's not — measured perf, language limitation, deferred to a tracked issue)
~~~

After:

~~~text
(or there's a named reason it's not — measured perf, language limitation, a small script where a `dict` is the right answer, deferred to a tracked issue)
~~~

Edit 2, `api-and-interface-design/SKILL.md`:

Before:

~~~text
- [ ] No public parameter is a primitive where a domain type would close a class of bugs.
~~~

After:

~~~text
- [ ] No public parameter is a primitive where a domain type would close a class of bugs (in a small script, a `dict` may be the right answer; see `domain-modeling`).
~~~

Edit 3, `domain-modeling/principles.md`:

Before:

~~~text
identifiers that must not be confused. In typed languages this is
~~~

After:

~~~text
identifiers that must not be confused. In typed languages, outside a small script, this is
~~~


### P-018. What may go into a bug fix besides the root cause (part choice)

> Re-check of the contradictions it answers: C58 holds; C64 holds only in part; C30 holds only in part.

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/SKILL.md`); Option A also cq-review (`code-quality-review/SKILL.md`)
- Change: Let a fix carry what the project's instructions make part of every change; choose whether review findings and design rules reach code of a touched file that the fix did not write.
- Findings answered: C58, C64, C30 (the code-quality-review row)
- Reason: `CLAUDE-46` makes trimming verbose comments part of every change, so under D3 debugging allows it (edit 1, in both options). Whether `coding-quality-16` and `-33` and the reviewer's findings reach the rest of a touched file is not stated anywhere (C64, C30), so only the user can choose: Option A keeps them to the code the fix wrote and lists the rest; Option B lets them into the fix.
- Decision:

Edit 1 (both options), `systematic-debugging/SKILL.md`:

Before:

~~~text
   - No "while I'm here" improvements
~~~

After:

~~~text
   - No "while I'm here" improvements, except what the project's instructions make part of every change, such as trimming verbose comments
~~~

Option A, edit 2, `code-quality-review/SKILL.md`:

Before:

~~~text
     moving a class or layer boundary, adding or removing an abstraction,
     changing behavior, or departing from a signed-off spec or plan.
~~~

After:

~~~text
     moving a class or layer boundary, adding or removing an abstraction,
     changing behavior, changing code the change did not write, or departing
     from a signed-off spec or plan.
~~~

Option B, edit 2, `systematic-debugging/SKILL.md`:

Before:

~~~text
   - No bundled refactoring
~~~

After:

~~~text
   - No bundled refactoring beyond what the project's design rules or its code review require of the code you touch
~~~


### P-019. Redefined operations are not partial; how a technical failure travels (part choice)

> Re-check of the contradictions it answers: C9 holds only in part; C13 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: error-traps (`error-and-correctness-traps/SKILL.md`); domain (`domain-modeling/principles.md`)
- Change: Say in error-traps and domain-modeling that an operation redefined to have no failing case leaves nothing to expose; choose whether a technical failure bubbles past callers or travels as a `Result`.
- Findings answered: C9 (2 rows); C13
- Reason: `api-design-59` defines errors out of existence, and both C9 rows say there is no conflict if a case defined away no longer counts as erroneous or partial (edits 1 and 2). For C13 no passage says which governs: Option A keeps error-traps' bubbling for failures the caller cannot fix (`error-traps-22`); Option B keeps domain-modeling's `Result` (`domain-76`) and has the bubbling travel through it.
- Decision:

Edit 1 (both options), `error-and-correctness-traps/SKILL.md`:

Before:

~~~text
Expose erroneous conditions in your interfaces;
~~~

After:

~~~text
Expose erroneous conditions in your interfaces (a case the operation is redefined to make impossible, such as an idempotent delete, is no longer one);
~~~

Edit 2 (both options), `domain-modeling/principles.md`:

Before:

~~~text
`Option`, identifiers wear their type.
~~~

After:

~~~text
`Option` (an operation redefined to have no failing case is neither), identifiers wear their type.
~~~

Option A, edit 3, `domain-modeling/principles.md`:

Before:

~~~text
fallible code returns `Result`,
~~~

After:

~~~text
fallible code whose caller can act on the failure returns `Result`,
~~~

Option B, edit 3, `error-and-correctness-traps/SKILL.md`:

Before:

~~~text
Let it bubble to a top-level handler
~~~

After:

~~~text
Let it bubble (in a typed language, as a `Result` each caller passes on) to a top-level handler
~~~


### P-020. What a log may not contain: observability's done box is the one home

> Re-check of the contradictions it answers: C20 holds only in part; C22 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: observability (`observability/SKILL.md`); build-tooling (`build-deploy-and-tooling/principles.md`)
- Change: Drop the pointers to `security-and-trust-boundaries` and to error-traps, and name observability's content-boundaries box as the place that says what a log may not contain; choose whether build-tooling keeps "no raw stack traces in prod".
- Findings answered: C20; C22 (the stack-trace row); M14; M17
- Reason: C20's row finds observability's pointer the right one; error-traps holds no such rule (M17), and `security-and-trust-boundaries` is not installed (M14). observability's own done box already lists the limits, so pointing there adds nothing new. "No raw stack traces in prod" is stated by no studied skill, only by build-tooling's note, so whether it stays is the user's choice (C22).
- Decision:

Edit 1, `observability/SKILL.md`:

Before:

~~~text
3. **Log content boundaries belong to other skills.** What not to log (`security-and-trust-boundaries`); whether log files belong on disk or stdout (`build-deploy-and-tooling` `12F/XI`).
~~~

After:

~~~text
3. **Log transport belongs to another skill.** What not to log is the content-boundaries box below; whether log files belong on disk or stdout is `build-deploy-and-tooling` `12F/XI`.
~~~

Edit 2, `observability/SKILL.md`:

Before:

~~~text
no secrets, no PII, no auth tokens in logs or traces (verified against `security-and-trust-boundaries`).
~~~

After:

~~~text
no secrets, no PII, no auth tokens in logs or traces.
~~~

Edit 3, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
log-transport rule. `error-and-correctness-traps` cross-references
it for the "what not to log" axis (secrets, PII); the
`observability` skill cross-references it for log content shape.
~~~

After:

~~~text
log-transport rule. The `observability` skill cross-references it
for log content shape and for what not to log (secrets, PII, auth
tokens).
~~~

Edit 4, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
*which deploy this is*. Cross-references
`security-and-trust-boundaries` on secret-handling specifics
(rotation, never-bake-into-image).
~~~

After:

~~~text
*which deploy this is*.
~~~

Option A, edit 5, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
for log *transport*; `observability` owns log *content shape*
(`OTel/StructuredLogs`); `error-and-correctness-traps` owns log
*content limits* (no secrets, no PII, no raw stack traces in prod).
~~~

After:

~~~text
for log *transport*; `observability` owns log *content shape*
(`OTel/StructuredLogs`) and *content limits* (no secrets, no PII,
no auth tokens).
~~~

Option B, edit 5, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
for log *transport*; `observability` owns log *content shape*
(`OTel/StructuredLogs`); `error-and-correctness-traps` owns log
*content limits* (no secrets, no PII, no raw stack traces in prod).
~~~

After:

~~~text
for log *transport*; `observability` owns log *content shape*
(`OTel/StructuredLogs`) and *content limits* (no secrets, no PII,
no auth tokens). This skill adds one more: no raw stack traces in
prod.
~~~


### P-021. receiving-code-review and the reviewer that code-quality-review starts (choice)

> Re-check of the contradictions it answers: C27 holds only in part; C28 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: rewrite a trigger
- Skills and files: recv-review (`receiving-code-review/SKILL.md`)
- Change: Say whether a fresh-context reviewer the agent starts itself gives "code review feedback".
- Findings answered: C27, C28; T46, T48
- Reason: recv-review knows two sources, the human partner and external reviewers, and a reviewer started by code-quality-review fits neither (T46). Option A takes the reading "part of the agent's own work": code-quality-review's own triage governs, and C27 and C28 disappear. Option B takes "external feedback": it settles T46 and T48, but C27 and C28 then stand as live conflicts inside code-quality-review's step 4. No passage settles it.
- Decision:

Option A, edit 1, `receiving-code-review/SKILL.md`:

Before:

~~~text
description: Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation
~~~

After:

~~~text
description: Use when receiving code review feedback from your human partner or an external reviewer, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation. A reviewer you started as a step of another skill's workflow is governed by that skill.
~~~

Option B, edit 1, `receiving-code-review/SKILL.md`:

Before:

~~~text
description: Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation
~~~

After:

~~~text
description: Use when receiving code review feedback, including from a reviewer you started yourself, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation
~~~


### P-022. debugging's handling for a timing or external cause goes into product code

> Re-check of the contradictions it answers: C18 holds only in part; C63 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/SKILL.md`)
- Change: Put the retry, timeout or error message into the product code, and rule out a retry or a longer timeout as a flaky-test fix.
- Findings answered: C18, C63; A65
- Reason: `coding-quality-134` forbids raising timeouts to make a flaky test pass, and both rows say there is no conflict when the handling goes into product code; under D3 debugging takes that reading.
- Decision:

Edit 1, `systematic-debugging/SKILL.md`:

Before:

~~~text
3. Implement appropriate handling (retry, timeout, error message)
~~~

After:

~~~text
3. Implement appropriate handling in the product code (retry, timeout, error message); a flaky test is not fixed with a retry or a longer timeout
~~~


### P-023. Lint and warning suppressions follow coding-quality's one-line rule

> Re-check of the contradictions it answers: C50 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: build-tooling (`build-deploy-and-tooling/SKILL.md`); self-review (`pre-commit-self-review/principles.md`)
- Change: Make build-tooling's analyzer tuning and self-review's warning-policy change keep within the project's rule for disabling a lint rule.
- Findings answered: C50 (2 rows); A57
- Reason: `coding-quality-74` ("Disable a lint rule only for one line, with a comment saying why") is required for the project's test linter, the case both rows describe; under D3 the skills defer to the project's lint rules, which also settles A57's reading that "fixed" means fixing the cause or suppressing it as the project allows.
- Decision:

Edit 1, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
configure it to your project's signal/noise tolerance, and gate the build on it.
~~~

After:

~~~text
configure it to your project's signal/noise tolerance, disabling a rule only as the project's lint rules allow, and gate the build on it.
~~~

Edit 2, `pre-commit-self-review/principles.md`:

Before:

~~~text
code), change the team's warning policy explicitly so the suppression is
~~~

After:

~~~text
code), suppress it only as the project's rules allow, so the suppression is
~~~


### P-024. clean-code's process-repetition sentence points to build-tooling

- Kind: remove a duplicated passage
- Skills and files: clean-code (`writing-clean-code/principles.md`)
- Change: Replace the three process examples in clean-code's DRY distillation with a pointer to build-tooling, which owns automating repeated processes.
- Findings answered: R8 ("A repeated manual process is automated"); S3; N4 in part
- Reason: build-tooling requires the script (`build-tooling-77`, `-78`, `-79`) and is the skill for the work; clean-code's fragments repeat it at three different strengths.
- Decision:

Edit 1, `writing-clean-code/principles.md`:

Before:

~~~text
*Repetition in process calls for automation* — manual
testing is slow and unreliable (use automated suites); manual integration
hurts (build on every check-in); painful repeated processes should be
standardized so there's only one way to do them.
~~~

After:

~~~text
*Repetition in process calls for automation*; `build-deploy-and-tooling`
holds the rules for it.
~~~


### P-025. How far using-97's rule 7 reaches (choice)

> Re-check of the contradictions it answers: C33 holds only in part; C37 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: using-97 (`using-97/SKILL.md`)
- Change: Say whether "Match principle weight to stage and stakes" relaxes only the four named kinds of production discipline or every skill's steps.
- Findings answered: C33 (the api-design, testing, domain, refactor, self-review, recv-review and debugging rows), C37; A81
- Reason: Rule 7 names four kinds ("resilience patterns, observability, deploy hygiene, security boundaries") and also says "Match principle weight to stage and stakes", and no passage says which governs, so only the user can choose. Option A settles the seven rows and C37 in favour of the skills; Option B settles the seven rows in favour of using-97, and C37 stays open, since `using-sp-07` still asks for every skill to be followed exactly.
- Decision:

Option A, edit 1, `using-97/SKILL.md`:

Before:

~~~text
Don't retrofit production discipline onto code whose architecture isn't settled.
~~~

After:

~~~text
Don't retrofit production discipline onto code whose architecture isn't settled. Only these four kinds are relaxed, whichever skill asks for them; every other step applies as written.
~~~

Option B, edit 1, `using-97/SKILL.md`:

Before:

~~~text
Don't retrofit production discipline onto code whose architecture isn't settled.
~~~

After:

~~~text
Don't retrofit production discipline onto code whose architecture isn't settled. This weighting applies to the steps of every skill in such code.
~~~


### P-026. code-quality-review's trigger: overlaps inside the skill and the reach of CLAUDE.md's list (part choice)

> Re-check of the contradictions it answers: C88 holds only in part; C65 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: rewrite a trigger
- Skills and files: cq-review (`code-quality-review/SKILL.md`)
- Change: Say that each listed kind of change is non-trivial on its own and keep the skip list off them; choose whether a public interface without callers counts.
- Findings answered: C88 (2 bullets), C65; T50
- Reason: `CLAUDE-32` lists the kinds one by one ("adds a class, module, or production file, changes a public interface, …"), so under D3 each is non-trivial on its own (edit 1, T50), and `cq-review-17` ("When still unsure, run") settles the overlap of the skip list with the non-trivial list in the review's favour (edit 2, C88). Whether CLAUDE's "the skill defines the full trigger" lets the skill's "that has callers" stand is open (C65), so only the user can choose: Option A keeps it; Option B drops it, as `CLAUDE-32` reads alone.
- Decision:

Edit 1 (both options), `code-quality-review/SKILL.md`:

Before:

~~~text
responsibility. That includes a change that:
~~~

After:

~~~text
responsibility. That includes, each on its own, a change that:
~~~

Edit 2 (both options), `code-quality-review/SKILL.md`:

Before:

~~~text
Skip documentation, configuration, and formatting changes, mechanical renames,
a one-line test fix whose intent is unchanged, and a localized fix inside one
function that leaves its signature unchanged.
~~~

After:

~~~text
Skip documentation, configuration, and formatting changes, mechanical renames
of names outside a public interface, a one-line test fix whose intent is
unchanged, and a localized fix inside one function that leaves its signature
and control flow unchanged.
~~~

Option A: no further edit.

Option B, edit 3, `code-quality-review/SKILL.md`:

Before:

~~~text
- changes a signature or public interface that has callers;
~~~

After:

~~~text
- changes a signature or public interface;
~~~


### P-027. Remove plan-review's copies of CLAUDE.md and PLANS.md

- Kind: remove a duplicated passage
- Skills and files: plan-review (`plan-review/SKILL.md`)
- Change: Drop the description's "after any substantial revision of one" clause and the readability check's restatement of two "Writing for the reader" rules.
- Findings answered: OD105 (row 2, whole), OD113 (rows 9 and 10, whole)
- Reason: The clause repeats `CLAUDE-13`; `plan-review-22`, `-24` and `-25` repeat `PLANS-36` and `PLANS-37`, which `plan-review-03` already names as the rules being checked. The unique-additions part questions removing a trigger clause on one row (see its Rows questioned); the clause is covered in whole, but the user may keep it so the description still loads the skill after a revision.
- Decision:

Edit 1, `plan-review/SKILL.md`:

Before:

~~~text
Use before asking the user to sign off a spec or plan, after any substantial revision of one, or when the user asks to review a spec or plan.
~~~

After:

~~~text
Use before asking the user to sign off a spec or plan, or when the user asks to review a spec or plan.
~~~

Edit 2, `plan-review/SKILL.md`:

Before:

~~~text
5. Readability: the user can understand the document quickly. No compressed
   internal shorthand, no undefined terms, and no sentence that needs the
   codebase open to parse. Code identifiers appear as references beside a
   plain description, not as the description.
~~~

After:

~~~text
5. Readability: the user can understand the document quickly, with no
   undefined terms and the "Writing for the reader" rules of `PLANS.md` met.
~~~


### P-028. testing compares approximate values with a justified tolerance

> Re-check of the contradictions it answers: C42 holds only in part; C12 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: testing (`testing-discipline/SKILL.md`)
- Change: Add coding-quality's tolerance rule to step 3's concrete-example advice.
- Findings answered: C42, C12
- Reason: `coding-quality-84` ("use a justified tolerance for approximate values") is required, so under D3 testing defers to it, which also meets error-traps' ban on comparing floats with `==`. The Rows questioned in the contradictions part judge both rows weak; the edit costs one sentence.
- Decision:

Edit 1, `testing-discipline/SKILL.md`:

Before:

~~~text
Prefer a concrete example pair: input `[3,1,4,1,5,9]`, expected `[1,1,3,4,5,9]`.
~~~

After:

~~~text
Prefer a concrete example pair: input `[3,1,4,1,5,9]`, expected `[1,1,3,4,5,9]`. For an approximate value, such as a floating-point result, compare with a justified tolerance.
~~~


### P-029. debugging's CI example prints only whether the secret is set

> Re-check of the contradictions it answers: C87 does not hold; C22 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/SKILL.md`)
- Change: Make the two diagnostic lines print SET or UNSET, as the example intends, instead of the secret's value.
- Findings answered: C87; C22 (the environment-variable row)
- Reason: The example is headed "Secrets available in workflow" and its first line is written to print SET or UNSET; observability's done box forbids secrets in logs. The new lines were run in Bash with the variable set and unset and print no value.
- Decision:

Edit 1, `systematic-debugging/SKILL.md`:

Before:

~~~text
   echo "IDENTITY: ${IDENTITY:+SET}${IDENTITY:-UNSET}"
~~~

After:

~~~text
   echo "IDENTITY: $([ -n "$IDENTITY" ] && echo SET || echo UNSET)"
~~~

Edit 2, `systematic-debugging/SKILL.md`:

Before:

~~~text
   env | grep IDENTITY || echo "IDENTITY not in environment"
~~~

After:

~~~text
   env | grep -q '^IDENTITY=' && echo "IDENTITY in environment" || echo "IDENTITY not in environment"
~~~


### P-030. A singleton goes to error-traps' rule; clean-code's ban on globals points there

> Re-check of the contradictions it answers: C1 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: clean-code (`writing-clean-code/principles.md`)
- Change: Send the one instance a program genuinely needs from clean-code's flat ban to error-traps' rule for it.
- Findings answered: C1; S10
- Reason: using-97's priority rule 3 lets the more specific skill win; error-traps is the skill for singletons and globally shared state (`error-traps-08`, `-50`, `-51`), and its "Resist the singleton" with one hidden instance is then the rule clean-code's sentence defers to.
- Decision:

Edit 1, `writing-clean-code/principles.md`:

Before:

~~~text
No modifiable globals.
~~~

After:

~~~text
No modifiable globals (for the one instance a program genuinely needs, see `error-and-correctness-traps`).
~~~


### P-031. Closed variants: a union, or behavior on each variant in object-oriented code

> Re-check of the contradictions it answers: C10 holds only in part; C46 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: domain (`domain-modeling/SKILL.md`)
- Change: Let domain-modeling's Red Flag accept a sealed hierarchy with behavior on each variant in object-oriented code.
- Findings answered: C10; C46
- Reason: `coding-quality-09` puts behavior on the owning abstraction instead of branching on kind, and `coding-quality-01` keeps unions in functional or data-oriented code; api-design's decision 9 asks for polymorphism. C46's row notes that a sealed hierarchy with behavior on each variant meets both.
- Decision:

Edit 1, `domain-modeling/SKILL.md`:

Before:

~~~text
Use a discriminated union; let the compiler refuse the impossible state.
~~~

After:

~~~text
Use a discriminated union, or in object-oriented code a sealed hierarchy with the behavior on each variant; let the compiler refuse the impossible state.
~~~


### P-032. Characterization tests: check the recorded values, and pin before reshaping

> Re-check of the contradictions it answers: C53 holds only in part; C17 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: refactor (`before-you-refactor/SKILL.md`); testing (`testing-discipline/SKILL.md`)
- Change: Have refactor's characterization test check each recorded value and fix a wrong one as a separate change; have testing's long-setup Red Flag pin untested code before reshaping it.
- Findings answered: C53; C17
- Reason: `coding-quality-91` requires each recorded value checked, "because a wrong one is a bug to fix, not to preserve", and refactor keeps behavior changes out of a refactor (`refactor-13`, `-51`), so under D3 the fix comes first as its own change. For C17, refactor forbids touching untested code before a characterization test pins it (`refactor-28`), and testing governs characterization tests too (`testing-03`).
- Decision:

Edit 1, `before-you-refactor/SKILL.md`:

Before:

~~~text
**stop and add a characterization test that pins down current behavior** before touching the code.
~~~

After:

~~~text
**stop and add a characterization test that pins down current behavior** before touching the code. Check each recorded value; fix a wrong one as a separate change before the refactor.
~~~

Edit 2, `testing-discipline/SKILL.md`:

Before:

~~~text
Test pain is design pressure. If the setup dwarfs the body, reshape the production code. Do not mock harder.
~~~

After:

~~~text
Test pain is design pressure. If the setup dwarfs the body, reshape the production code; for untested code, pin its behavior with a characterization test first (see `before-you-refactor`). Do not mock harder.
~~~


### P-033. testing writes the test first for a bug fix and for new behavior found in a refactor

- Kind: reword a passage
- Skills and files: testing (`testing-discipline/SKILL.md`)
- Change: Keep "where you can", and name the two cases where the more specific skill requires the test first.
- Findings answered: S21, S22
- Reason: debugging requires the failing test before every fix (`debugging-44`, `-46`) and runs first (`using-97-19`, `-26`); refactor requires new behavior found during a refactor to be written test-first (`refactor-61`, `-62`). testing's "where you can" defers to them in those cases.
- Decision:

Edit 1, `testing-discipline/SKILL.md`:

Before:

~~~text
**Watch it fail for the right reason.** Write the test first where you can.
~~~

After:

~~~text
**Watch it fail for the right reason.** Write the test first where you can, and always for a bug fix or for new behavior found during a refactor.
~~~


### P-034. debugging uses a test wherever one can prove the fix, and a manual check where none can

> Re-check of the contradictions it answers: C57 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/SKILL.md`)
- Change: Take CLAUDE.md's condition for an automated test, and its manual check in the real app for a bug no test or script can reproduce.
- Findings answered: S34; C57
- Reason: `CLAUDE-59` requires automated verification when tests can prove the goal and `CLAUDE-61` takes manual QA in the actual app where they cannot; under D3 debugging takes both.
- Decision:

Edit 1, `systematic-debugging/SKILL.md`:

Before:

~~~text
   - Automated test if possible
~~~

After:

~~~text
   - Automated test wherever a test can prove the fix
~~~

Edit 2, `systematic-debugging/SKILL.md`:

Before:

~~~text
   - MUST have before fixing
~~~

After:

~~~text
   - MUST have before fixing; where no test or script can reproduce the bug, such as layout or perceived UX, a manual check in the real app takes its place
~~~


### P-035. debugging's waits follow coding-quality: control the clock, and check a promised effect at once

> Re-check of the contradictions it answers: C61 holds only in part; C62 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/condition-based-waiting.md`)
- Change: Replace the documented fixed sleep for timing tests with a controlled clock, and keep condition-based waiting for operations that promise nothing on completion.
- Findings answered: C61, C62
- Reason: `coding-quality-100` to `-102` forbid fixed sleeps and `-104` controls clocks in tests that need exact timing; `coding-quality-99` checks an effect right after the call that promises it. Under D3 debugging takes both.
- Decision:

Edit 1, `systematic-debugging/condition-based-waiting.md`:

Before:

~~~text
    "Document WHY timeout needed" [shape=box];
~~~

After:

~~~text
    "Control the clock" [shape=box];
~~~

Edit 2, `systematic-debugging/condition-based-waiting.md`:

Before:

~~~text
    "Testing timing behavior?" -> "Document WHY timeout needed" [label="yes"];
~~~

After:

~~~text
    "Testing timing behavior?" -> "Control the clock" [label="yes"];
~~~

Edit 3, `systematic-debugging/condition-based-waiting.md`:

Before:

~~~text
- Always document WHY if using arbitrary timeout
~~~

After: the line is removed.

Edit 4, `systematic-debugging/condition-based-waiting.md`:

Before:

~~~text
## When Arbitrary Timeout IS Correct

```typescript
// Tool ticks every 100ms - need 2 ticks to verify partial output
await waitForEvent(manager, 'TOOL_STARTED'); // First: wait for condition
await new Promise(r => setTimeout(r, 200));   // Then: wait for timed behavior
// 200ms = 2 ticks at 100ms intervals - documented and justified
```

**Requirements:**
1. First wait for triggering condition
2. Based on known timing (not guessing)
3. Comment explaining WHY
~~~

After:

~~~text
## Testing Timing Behavior

Do not sleep for a fixed time. Control the clock, as the project's test rules require for tests that need exact timing.
~~~

Edit 5, `systematic-debugging/condition-based-waiting.md`:

Before:

~~~text
- Waiting for async operations to complete
~~~

After:

~~~text
- Waiting for async operations that promise nothing on completion (when the call's promise covers the effect, check the effect right after it resolves)
~~~


### P-036. refactor's SRP split is a split, not a consideration

- Kind: reword a passage
- Skills and files: refactor (`before-you-refactor/principles.md`)
- Change: Drop "consider" from the agent application, as the Red Flag it sources says "split".
- Findings answered: S11, S36
- Reason: refactor's Red Flag `refactor-55` ("if you can't without 'and also,' split") is required in the loaded `SKILL.md`, and clean-code's `clean-code-57` agrees.
- Decision:

Edit 1, `before-you-refactor/principles.md`:

Before:

~~~text
this skill names the trigger to *consider* the split on existing code
~~~

After:

~~~text
this skill names the trigger for the split on existing code
~~~


### P-037. The human partner's request against a rigid skill's rule (choice)

> Re-check of the contradictions it answers: C25 holds only in part; C97 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: recv-review (`receiving-code-review/SKILL.md`)
- Change: Say in "From your human partner" which wins when a trusted request asks for what a rigid skill forbids.
- Findings answered: C25, C97
- Reason: Both rows say the pattern holds for any rigid skill paired with recv-review. `using-97-18` and `using-sp-26` put the partner's instructions above skills (Option A); refactor's step 4 (`refactor-32`) and the rigid skills' "stop and tell the user" put the rule first and ask (Option B). No passage says which governs a review request, so only the user can choose.
- Decision:

Option A, edit 1, `receiving-code-review/SKILL.md`:

Before:

~~~text
- **Trusted** - implement after understanding
~~~

After:

~~~text
- **Trusted** - implement after understanding, even where a loaded skill forbids it; say once what the skill says, then follow your partner
~~~

Option B, edit 1, `receiving-code-review/SKILL.md`:

Before:

~~~text
- **Trusted** - implement after understanding
~~~

After:

~~~text
- **Trusted** - implement after understanding, within the rules of the skills that apply; where a request breaks one, stop and tell your partner what it breaks before implementing
~~~


### P-038. Stopping to ask while executing a plan (choice)

> Re-check of the contradictions it answers: C56 holds only in part; C59 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/SKILL.md`); self-review (`pre-commit-self-review/SKILL.md`)
- Change: Choose whether debugging's discussion after three failed fixes and self-review's hand-back are decision requests that PLANS allows, or are recorded in the plan while execution proceeds.
- Findings answered: C56, C59
- Reason: `PLANS-07` and `-08` forbid asking for next steps and say to proceed; C59's row says there is no conflict if an architecture question is a decision request, and C56's that there is none when the agent can finish the review. PLANS has no clause for a blocked milestone, so only the user can choose.
- Decision:

Option A, edit 1, `systematic-debugging/SKILL.md`:

Before:

~~~text
   **Discuss with your human partner before attempting more fixes**
~~~

After:

~~~text
   **Discuss with your human partner before attempting more fixes**, also while executing a plan: this is a decision request, not a request for next steps
~~~

Option A, edit 2, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
Either finish the review, or hand back with the gaps named explicitly.
~~~

After:

~~~text
Either finish the review, or hand back with the gaps named explicitly; while executing a plan, this hand-back is a decision request.
~~~

Option B, edit 1, `systematic-debugging/SKILL.md`:

Before:

~~~text
   **Discuss with your human partner before attempting more fixes**
~~~

After:

~~~text
   **Discuss with your human partner before attempting more fixes**; while executing a plan, record the question in the plan and proceed as `PLANS.md` says
~~~

Option B, edit 2, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
Either finish the review, or hand back with the gaps named explicitly.
~~~

After:

~~~text
Either finish the review, or hand back with the gaps named explicitly; while executing a plan, record the gaps in the plan and proceed as `PLANS.md` says.
~~~


### P-039. using-97's debugging fallback (choice)

> Re-check of the contradictions it answers: C35 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: using-97 (`using-97/SKILL.md`)
- Change: Choose whether to drop the fallback to error-traps and self-review, whose triggers exclude debugging.
- Findings answered: C35 (2 rows)
- Reason: The fallback applies only when no systematic-debugging skill is available; in the cleaned set one is. Option A removes the fallback and with it the conflict; Option B keeps it for a configuration without systematic-debugging, as a pointer to a step rather than a trigger.
- Decision:

Option A, edit 1, `using-97/SKILL.md`:

Before:

~~~text
 Otherwise fall back to `error-and-correctness-traps` for domain-specific bugs and `pre-commit-self-review` step 2 (suspect your own code first) for general debugging.
~~~

After: the sentence is removed.

Option B: no edit.


### P-040. In-memory state across requests (part choice)

> Re-check of the contradictions it answers: C21 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: build-tooling (`build-deploy-and-tooling/principles.md`); Option A also domain (`domain-modeling/SKILL.md`)
- Change: Limit build-tooling's backing-service rule to state that must survive a restart or deploy; choose whether domain-modeling sends state read by later requests in a multi-process service to a backing service.
- Findings answered: C21 (2 rows)
- Reason: `build-tooling-158` narrows the rule to data that must survive a restart, which allows error-traps' in-process cache (edit 1, row 1). For row 2, build-tooling's Red Flag reason ("The next request may land on a different host") and domain-modeling's three questions disagree on small session state, and no passage says which governs.
- Decision:

Edit 1 (both options), `build-deploy-and-tooling/principles.md`:

Before:

~~~text
State lives in backing services
(database, cache, object store, queue), never on the local
filesystem or in process memory across requests.
~~~

After:

~~~text
State that must survive a restart
or a deploy lives in backing services (database, cache, object store,
queue), never on the local filesystem or in process memory.
~~~

Option A, edit 2, `domain-modeling/SKILL.md`:

Before:

~~~text
If no to all three: an in-memory structure is fine.
~~~

After:

~~~text
If no to all three: an in-memory structure is fine, unless the service runs as several processes and later requests read the state; then it goes to a backing service (see `build-deploy-and-tooling`).
~~~

Option B: no further edit.


### P-041. using-superpowers drops references to skills not in the set

> Re-check of the contradictions it answers: C71 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: using-sp (`using-superpowers/SKILL.md`, `using-superpowers/references/claude-code-tools.md`)
- Change: Remove the brainstorming rules, the frontend-design example and the Claude Code orchestration notes, and name systematic-debugging without a namespace.
- Findings answered: M24 (the `SKILL.md` and Claude Code parts); T58; A88; C71
- Reason: brainstorming, frontend-design and subagent-driven-development are not in the set, so these lines cannot be followed (M24), and without them a feature request goes to CLAUDE.md's planning flow alone (T58). The Claude Code notes exist only to run subagent-driven-development (C71). This updates the bootstrap's references in the same change, as the spec requires for a removal.
- Decision:

Edit 1, `using-superpowers/SKILL.md`:

Before:

~~~text
**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first.
~~~

After: the paragraph is removed.

Edit 2, `using-superpowers/SKILL.md`:

Before:

~~~text
When multiple skills apply, process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. Brainstorming and systematic-debugging are Superpowers' most common process skills, but the rule holds for any of them.
~~~

After:

~~~text
When multiple skills apply, process skills come first — they set the approach, then implementation skills carry it out. systematic-debugging is the most common process skill in this set, but the rule holds for any of them.
~~~

Edit 3, `using-superpowers/SKILL.md`:

Before:

~~~text
- "Let's build X" → superpowers:brainstorming first, then implementation skills.
~~~

After: the line is removed.

Edit 4, `using-superpowers/SKILL.md`:

Before:

~~~text
- "Fix this bug" → superpowers:systematic-debugging first, then domain skills.
~~~

After:

~~~text
- "Fix this bug" → systematic-debugging first, then domain skills.
~~~

Edit 5, `using-superpowers/SKILL.md`:

Before:

~~~text
- Claude Code: `references/claude-code-tools.md`
~~~

After: the line is removed.

Edit 6, `using-superpowers/references/claude-code-tools.md`:

Before:

~~~text
## Cheaper orchestration for subagent-driven development
~~~

After: the file is removed with the line that points to it (edit 5).


### P-042. Remove clean-code's copy of the repository's comment rules

- Kind: remove a duplicated passage
- Skills and files: clean-code (`writing-clean-code/SKILL.md`)
- Change: Drop the house-rule sentence from decision 7 and its echo in the check, and make the check's test "says something the code cannot say".
- Findings answered: OD1 (4 rows, whole); A5
- Reason: The house rule repeats `CLAUDE-40` to `-44` word for word, and CLAUDE.md is present in every configuration. `CLAUDE-43` ("context that cannot be deduced from the code itself") also settles which of the check's two comment tests holds.
- Decision:

Edit 1, `writing-clean-code/SKILL.md`:

Before:

~~~text
 House rule: comments are rare, phrased in simple language, and at most two short sentences; never reference external documents, specs, calibration records, decision dates, or people — state the constraint itself, in place.
~~~

After: the sentence is removed, so decision 7 ends at "*why this approach, not what it does*."

Edit 2, `writing-clean-code/SKILL.md`:

Before:

~~~text
*Check:* every comment in the hunk explains *why*, not *what*, in simple language, in at most two short sentences with no external references;
~~~

After:

~~~text
*Check:* every comment in the hunk says something the code cannot say, not *what* it does;
~~~


### P-043. The Boy Scout rule is a limit on a refactor

> Re-check of the contradictions it answers: C30 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: refactor (`before-you-refactor/principles.md`)
- Change: Say in the agent application that the rule only bounds a refactor and is no duty to improve every module touched.
- Findings answered: A50; C30 (the refactor row)
- Reason: `SKILL.md` uses the rule only as a limit ("Bounded improvement only. Write the rest down for later", `refactor-48`, `-49`), and so does the agent application (`refactor-76`).
- Decision:

Edit 1, `before-you-refactor/principles.md`:

Before:

~~~text
**Agent application.** Constrains the refactor: improvement is bounded ("a
~~~

After:

~~~text
**Agent application.** Only a limit, not a duty to improve every module a
change touches. Constrains the refactor: improvement is bounded ("a
~~~


### P-044. using-97's map matches the work as well as the user's words

> Re-check of the contradictions it answers: C68 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: rewrite a trigger
- Skills and files: using-97 (`using-97/SKILL.md`)
- Change: Fire the map on the work in front of the agent as well as on the user's message.
- Findings answered: C68; A77
- Reason: `CLAUDE-48` and `-49` take a skill's trigger from the work, and most map rows describe work ("modifying ≥3 lines", "About to commit"), so under D3 using-97 takes that reading.
- Decision:

Edit 1, `using-97/SKILL.md`:

Before:

~~~text
When a user message matches a row in the Trigger Map,
~~~

After:

~~~text
When a user message, or the work in front of you, matches a row in the Trigger Map,
~~~

Edit 2, `using-97/SKILL.md`:

Before:

~~~text
The trigger fires on user words, not on file size or task complexity.
~~~

After:

~~~text
The trigger fires on user words or on the work itself, not on file size or task complexity.
~~~


### P-045. "Apply principles silently" means do not cite their sources

> Re-check of the contradictions it answers: C36 does not hold. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: using-97 (`using-97/SKILL.md`)
- Change: Retitle priority rule 6 after what its sentence forbids.
- Findings answered: C36; A79
- Reason: The rule's own sentence bans only author names, book titles and principle IDs, which a skill name need not contain; C36's row finds no conflict with using-superpowers' announcement under that reading.
- Decision:

Edit 1, `using-97/SKILL.md`:

Before:

~~~text
6. **Apply principles silently.**
~~~

After:

~~~text
6. **Do not cite principle sources.**
~~~


### P-046. api-design's service-over-records anti-pattern is for object-oriented code

> Re-check of the contradictions it answers: C41 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: api-design (`api-and-interface-design/SKILL.md`)
- Change: Limit the `OrderManager` anti-pattern to object-oriented code.
- Findings answered: C41
- Reason: `coding-quality-01` adjusts the rules for functional and data-oriented code and `coding-quality-04` forbids forcing classes; in object-oriented code it sides with api-design. Under D3 api-design takes that scope.
- Decision:

Edit 1, `api-and-interface-design/SKILL.md`:

Before:

~~~text
Anti-pattern: an `OrderManager` / `OrderService` that holds all the logic while `Order`, `Customer`, and `Item` are records.
~~~

After:

~~~text
In object-oriented code, the anti-pattern is an `OrderManager` / `OrderService` that holds all the logic while `Order`, `Customer`, and `Item` are records.
~~~


### P-047. testing allows coding-quality's end-to-end workflow test

> Re-check of the contradictions it answers: C43 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: testing (`testing-discipline/SKILL.md`)
- Change: Let step 4 and the done box accept an end-to-end test that follows one workflow through several checked steps.
- Findings answered: C43
- Reason: `coding-quality-77` and `-78` allow such a test when each step needs the state the last one left; under D3 testing takes the exception.
- Decision:

Edit 1, `testing-discipline/SKILL.md`:

Before:

~~~text
Make three parts visible in this order: the context/preconditions, the call into the system, the expected result.
~~~

After:

~~~text
Make three parts visible in this order: the context/preconditions, the call into the system, the expected result. An end-to-end test that follows one workflow through several checked steps repeats the call and the check for each step, as `coding-quality.md` allows.
~~~

Edit 2, `testing-discipline/SKILL.md`:

Before:

~~~text
- [ ] Context, action, and expected result are visible as three readable sections; scaffolding is behind named helpers.
~~~

After:

~~~text
- [ ] Context, action, and expected result are visible as three readable sections, or one action and result per step of an end-to-end workflow test; scaffolding is behind named helpers.
~~~


### P-048. testing decides whether and when to test; the TDD boundary sentence goes

> Re-check of the contradictions it answers: C74 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: testing (`testing-discipline/principles.md`)
- Change: Drop the claim that a TDD skill decides whether and when to write a test.
- Findings answered: C74
- Reason: testing's `SKILL.md` decides both itself (`testing-09`, `-54`, `-37`), and `superpowers/test-driven-development` is not in the set.
- Decision:

Edit 1, `testing-discipline/principles.md`:

Before:

~~~text
Boundary with `superpowers/test-driven-development`: TDD decides
*whether and when* to write a test; this skill decides *what makes
the test good*. The principles below sit on the second axis.
~~~

After:

~~~text
The principles below are about what makes a test good.
~~~


### P-049. Only the human partner's explicit word sets debugging's Iron Law aside

> Re-check of the contradictions it answers: C31 holds.

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/SKILL.md`)
- Change: Name the one exception using-superpowers allows.
- Findings answered: C31
- Reason: `using-sp-27` lets a skill's workflow be skipped only "when your human partner has explicitly told you to", and `using-sp-26` and `using-97-18` rank the partner's instructions above skills. Pressure from anyone else stays no reason, as debugging's Red Flags say.
- Decision:

Edit 1, `systematic-debugging/SKILL.md`:

Before:

~~~text
If you haven't completed Phase 1, you cannot propose fixes.
~~~

After:

~~~text
If you haven't completed Phase 1, you cannot propose fixes. Only your human partner's explicit instruction sets this aside.
~~~


### P-050. debugging's fix-count Red Flag uses its own threshold of three

> Re-check of the contradictions it answers: C86 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/SKILL.md`)
- Change: Make the rationalization row fire after three failed fixes, as Phase 4 does.
- Findings answered: C86
- Reason: Phase 4 returns to Phase 1 after fewer than three failures and stops at three (`debugging-55`, `-56`, `-57`); only the table row says "after 2+".
- Decision:

Edit 1, `systematic-debugging/SKILL.md`:

Before:

~~~text
| "One more fix attempt" (after 2+ failures) |
~~~

After:

~~~text
| "One more fix attempt" (after 3+ failures) |
~~~


### P-051. A dead-end trace goes to debugging's "no root cause" handling, not to a symptom fix

> Re-check of the contradictions it answers: C85 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/root-cause-tracing.md`)
- Change: Point the first flowchart's dead end at `SKILL.md`'s handling for an issue with no root cause.
- Findings answered: C85
- Reason: The same file says "NEVER fix just where the error appears" and "Symptom fixes are failure", and its Key Principle flowchart never routes to a symptom fix; `SKILL.md`'s "No Root Cause" section is the skill's own route for an investigation that ends without one.
- Decision:

Edit 1, `systematic-debugging/root-cause-tracing.md`:

Before:

~~~text
    "Fix at symptom point" [shape=box];
~~~

After:

~~~text
    "Handle as no root cause (SKILL.md)" [shape=box];
~~~

Edit 2, `systematic-debugging/root-cause-tracing.md`:

Before:

~~~text
    "Can trace backwards?" -> "Fix at symptom point" [label="no - dead end"];
~~~

After:

~~~text
    "Can trace backwards?" -> "Handle as no root cause (SKILL.md)" [label="no - dead end"];
~~~


### P-052. refactor's editing starts after step 7

> Re-check of the contradictions it answers: C80 does not hold. Finishing steps 6 and 7 before the first edit already follows every rule, so this change only removes an ambiguity; declining it loses nothing.

- Kind: reword a passage
- Skills and files: refactor (`before-you-refactor/SKILL.md`)
- Change: Move the start of editing to after the last checklist step.
- Findings answered: C80
- Reason: Steps 6 and 7 are checks "before you cut" (`refactor-37`, `-40`), the list runs in order (`refactor-22`), and `principles.md` starts cutting "once the checklist is satisfied" (`refactor-79`).
- Decision:

Edit 1, `before-you-refactor/SKILL.md`:

Before:

~~~text
Do not start editing until step 5 is satisfied.
~~~

After:

~~~text
Do not start editing until step 7 is satisfied.
~~~


### P-053. A refactor's benefit may be to users or to maintainers

> Re-check of the contradictions it answers: C81 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: refactor (`before-you-refactor/SKILL.md`)
- Change: Accept a maintainability benefit in the style Red Flag, as `principles.md` does.
- Findings answered: C81
- Reason: `refactor-74` asks for "a concrete user- or maintainability-visible benefit", and the skill's own smell responses (`refactor-54`, `-55`, `-57`, `-58`) mostly help maintainers.
- Decision:

Edit 1, `before-you-refactor/SKILL.md`:

Before:

~~~text
State the actual user-visible benefit or stop.
~~~

After:

~~~text
State the actual user- or maintainability-visible benefit or stop.
~~~


### P-054. The reviewer's model follows the project's delegation rules where it has them

> Re-check of the contradictions it answers: C66 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: cq-review (`code-quality-review/SKILL.md`)
- Change: Defer the reviewer's model and effort to the project's instructions, keeping the session's model as the fallback.
- Findings answered: C66
- Reason: `CLAUDE-68` and `-71` choose a subagent's model by the task, sending judgment-checked work to a strong model; under D3 code-quality-review defers to them where they apply.
- Decision:

Edit 1, `code-quality-review/SKILL.md`:

Before:

~~~text
   - Give the reviewer the same model and reasoning effort as this session. In
~~~

After:

~~~text
   - Where the project's instructions say how to choose a subagent's model,
     follow them; otherwise give the reviewer the same model and reasoning
     effort as this session. In
~~~


### P-055. The reviewer keeps correctness bugs that a rule names

> Re-check of the contradictions it answers: C67 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: cq-review (`code-quality-review/reviewer-brief.md`)
- Change: Limit "correctness bugs are out of scope" to bugs no rule in the standard names.
- Findings answered: C67
- Reason: The review checks the change "against each one" of the rules (`cq-review-56`), some of whose breaches are correctness bugs; the row says there is no conflict under this reading, and under D3 the skill takes it.
- Decision:

Edit 1, `code-quality-review/reviewer-brief.md`:

Before:

~~~text
Correctness bugs are out of scope.
~~~

After:

~~~text
Correctness bugs that no rule in the standard names are out of scope.
~~~


### P-056. self-review does not run at a routine save point

> Re-check of the contradictions it answers: C83 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: rewrite a trigger
- Skills and files: self-review (`pre-commit-self-review/SKILL.md`)
- Change: Exclude commits at routine save points from the `git commit` trigger.
- Findings answered: C83
- Reason: The skill sets its trigger at "the moment of completion" (`self-review-05`) and excludes save points "where you are not yet claiming completion" (`self-review-06`); two passages agree against the bare commit trigger.
- Decision:

Edit 1, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
- Run `git commit` (autonomous or otherwise)
~~~

After:

~~~text
- Run `git commit` (autonomous or otherwise) for completed work, not at a routine save point
~~~


### P-057. domain-modeling's type names within the project's naming convention

> Re-check of the contradictions it answers: C44 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: domain (`domain-modeling/SKILL.md`)
- Change: Let an interface's domain name take the project's required prefix.
- Findings answered: C44
- Reason: `coding-quality-32` asks for an `I` prefix on interfaces and `CLAUDE-27` gives naming to the document; domain-modeling's done box (`domain-54`) asks only for "a term a domain expert would recognize", which `IPolicy` meets.
- Decision:

Edit 1, `domain-modeling/SKILL.md`:

Before:

~~~text
If the user says "trader", "portfolio", "booking", "policy" — that's the type name.
~~~

After:

~~~text
If the user says "trader", "portfolio", "booking", "policy" — that's the type name, within the project's naming conventions (an interface may take a required prefix such as `I`).
~~~


### P-058. build-tooling's Unix toolchest within the project's shell rules

> Re-check of the contradictions it answers: C47 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: build-tooling (`build-deploy-and-tooling/SKILL.md`)
- Change: Make step 10 and its Red Flag yield to the project's shell rules on Windows.
- Findings answered: C47
- Reason: `CLAUDE-83` prefers PowerShell for ordinary text work on Windows and `CLAUDE-85` warns that pipes do not transfer between shells; using-97 and using-superpowers put the partner's instructions first, and build-tooling's own `principles.md` calls its rule a "first-reach heuristic" (`build-tooling-151`).
- Decision:

Edit 1, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
The investment in shell fluency pays out across every language and every project. *(Spinellis, 97/88.)*
~~~

After:

~~~text
The investment in shell fluency pays out across every language and every project; on Windows, follow the project's shell rules where it has them. *(Spinellis, 97/88.)*
~~~

Edit 2, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
A `grep \| awk \| sort -u` pipeline does it now and works on every project.
~~~

After:

~~~text
A `grep \| awk \| sort -u` pipeline, or its equivalent in the project's shell, does it now.
~~~


### P-059. A routine failure of an external dependency: alert or log (choice)

> Re-check of the contradictions it answers: C14 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: Option A: error-traps (`error-and-correctness-traps/SKILL.md`). Option B: self-review (`pre-commit-self-review/principles.md`)
- Change: Choose whether a routine external-dependency failure goes to the alerting handler or into the logging policy.
- Findings answered: C14
- Reason: error-traps sends every technical failure to a handler that alerts (`error-traps-22`); self-review's on-demand note folds routine dependency failures into the logging policy (`self-review-88`). No passage says which governs.
- Decision:

Option A, edit 1, `error-and-correctness-traps/SKILL.md`:

Before:

~~~text
(rollback, log, alert, friendly user message)
~~~

After:

~~~text
(rollback, log, alert unless it is a routine failure of an external dependency that the logging policy covers, friendly user message)
~~~

Option B, edit 1, `pre-commit-self-review/principles.md`:

Before:

~~~text
 Distributed systems make this harder —
external dependency failures may be normal and should be folded into the
logging policy rather than treated as exceptions.
~~~

After: the sentence is removed.


### P-060. Polling a remote service in a test (choice)

> Re-check of the contradictions it answers: C15 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: Option A: debugging (`systematic-debugging/condition-based-waiting.md`). Option B: error-traps (`error-and-correctness-traps/SKILL.md`)
- Change: Choose whether a test's condition-based wait backs off when its condition calls a remote service, or whether error-traps' retry rule leaves test waits out.
- Findings answered: C15
- Reason: debugging polls at a fixed 10 ms (`debugging-137`); error-traps requires backoff and jitter for repeated calls and does not exclude tests. `error-traps-52` ("These checks matter most in production code") supports Option B; the retry rule's reason, not hammering a downed service, supports Option A.
- Decision:

Option A, edit 1, `systematic-debugging/condition-based-waiting.md`:

Before:

~~~text
**✅ Fix:** Poll every 10ms
~~~

After:

~~~text
**✅ Fix:** Poll every 10ms; when the condition calls a remote service, back off with jitter between polls
~~~

Option B, edit 1, `error-and-correctness-traps/SKILL.md`:

Before:

~~~text
**Retry with backoff and a cap, never in a tight loop.**
~~~

After:

~~~text
**Retry with backoff and a cap, never in a tight loop.** A test's condition-based wait is not a retry.
~~~


### P-061. Defense in depth: an option or a fixed step (choice)

- Kind: reword a passage
- Skills and files: debugging (`systematic-debugging/root-cause-tracing.md`)
- Change: Make the two flowcharts of `root-cause-tracing.md` give defense in depth one strength.
- Findings answered: S37
- Reason: The first flowchart offers it as "BETTER: Also add" and `SKILL.md` lists it as available; the Key Principle flowchart and `defense-in-depth.md` make it a fixed step. No passage says which governs. P-011 limits what each layer checks under either option.
- Decision:

Option A, edit 1, `systematic-debugging/root-cause-tracing.md`:

Before:

~~~text
    "Fix at source" -> "Add validation at each layer";
~~~

After:

~~~text
    "Fix at source" -> "Add validation at each layer" [label="better"];
~~~

Option B, edit 1, `systematic-debugging/root-cause-tracing.md`:

Before:

~~~text
    "BETTER: Also add defense-in-depth" [shape=box];
~~~

After:

~~~text
    "Then add defense-in-depth" [shape=box];
~~~

Option B, edit 2, `systematic-debugging/root-cause-tracing.md`:

Before:

~~~text
    "Trace to original trigger" -> "BETTER: Also add defense-in-depth";
~~~

After:

~~~text
    "Trace to original trigger" -> "Then add defense-in-depth";
~~~


### P-062. clean-code's local-context rule against coding-quality's role names (choice)

> Re-check of the contradictions it answers: C39 does not hold. A role name that reads correctly with the surrounding lines hidden satisfies both rules, which favours the option where clean-code's rule stands beside coding-quality's; declining the entry loses nothing.

- Kind: reword a passage
- Skills and files: clean-code (`writing-clean-code/SKILL.md`)
- Change: Choose whether clean-code's ban on names that rely on local context stands beside coding-quality's role-in-scope names, or defers to them.
- Findings answered: C39
- Reason: The contradictions part questions this row: a name chosen for its role can still read correctly with the surrounding lines hidden (`clean-code-35`), and then both hold. Option A takes that reading and changes nothing; Option B defers to `coding-quality-36` for local variables, as `CLAUDE-27` gives naming to the document.
- Decision:

Option A: no edit.

Option B, edit 1, `writing-clean-code/SKILL.md`:

Before:

~~~text
6. **Names match the domain; no name relies on local context.**
~~~

After:

~~~text
6. **Names match the domain; no name relies on local context, except that a local variable is named by the role it plays in its scope, as `coding-quality.md` says.**
~~~


### P-063. Where plan-review checks gate ordering (choice)

> Re-check of the contradictions it answers: C89 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: plan-review (`plan-review/SKILL.md`)
- Change: Make the overview and check 4 agree on whether a spec with milestones gets the gate-ordering check.
- Findings answered: C89
- Reason: `plan-review-03` applies gate ordering wherever there are milestones; check 4 (`plan-review-20`) says "plans only". No passage says which governs.
- Decision:

Option A, edit 1, `plan-review/SKILL.md`:

Before:

~~~text
4. Gate ordering (plans only):
~~~

After:

~~~text
4. Gate ordering (documents with milestones):
~~~

Option B, edit 1, `plan-review/SKILL.md`:

Before:

~~~text
except gate
ordering, which applies only where there are milestones.
~~~

After:

~~~text
except gate
ordering, which applies only to plans.
~~~


### P-064. Whether using-superpowers' subagent stop covers its reference files (choice)

> Re-check of the contradictions it answers: C91 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: Option A: using-sp (`using-superpowers/SKILL.md`). Option B: using-sp (`using-superpowers/references/codex-tools.md`)
- Change: Make the subagent stop and the spawned-child rule agree.
- Findings answered: C91
- Reason: `using-sp-01` tells a dispatched subagent to ignore the skill; `using-sp-47` addresses a spawned child. Option A keeps the reference files binding on subagents; Option B drops the clause addressed to a child. No passage settles it.
- Decision:

Option A, edit 1, `using-superpowers/SKILL.md`:

Before:

~~~text
If you were dispatched as a subagent to execute a specific task, ignore this skill.
~~~

After:

~~~text
If you were dispatched as a subagent to execute a specific task, ignore this skill's rules for finding and invoking skills; its harness reference files still apply.
~~~

Option B, edit 1, `using-superpowers/references/codex-tools.md`:

Before:

~~~text
Every `spawn_agent` you issue — including when you are yourself a
spawned child running a fan-out — sets `model` AND `reasoning_effort`
~~~

After:

~~~text
Every `spawn_agent` you issue sets `model` AND `reasoning_effort`
~~~


### P-065. A long function: clean-code's line limit or refactor's judgment (choice)

- Kind: reword a passage
- Skills and files: Option A: refactor (`before-you-refactor/principles.md`). Option B: clean-code (`writing-clean-code/principles.md`)
- Change: Choose whether a function is split past a fixed line count or when a reader can no longer hold it.
- Findings answered: S12
- Reason: clean-code requires the 24-line limit (`clean-code-82`); refactor says the signal "is not a strict line count" and defaults to extracting (`refactor-90`). Both rows are in on-demand `principles.md` files and no passage says which governs. A2 (ten lines or twenty-four, inside clean-code) stays open under either option.
- Decision:

Option A, edit 1, `before-you-refactor/principles.md`:

Before:

~~~text
Use judgement; default to extract.
~~~

After:

~~~text
Use judgement; default to extract, and past 24 lines always extract.
~~~

Option B, edit 1, `writing-clean-code/principles.md`:

Before:

~~~text
Keep functions short and focused — the 24-line cognitive limit hasn't moved
because human cognition hasn't moved.
~~~

After:

~~~text
Keep functions short and focused — short enough for a reader to hold
without scrolling, rather than a strict line count.
~~~


### P-066. How many of domain-modeling's three properties send data to a database (choice)

> Re-check of the contradictions it answers: C75 holds only in part. None holds outright, so the change removes tension or ambiguity rather than a conflict.

- Kind: reword a passage
- Skills and files: domain (`domain-modeling/SKILL.md`)
- Change: Make decision 5 and the Red Flag agree on one property or two.
- Findings answered: C75
- Reason: Decision 5 says "any two" (`domain-34`); the Red Flags and `principles.md` say any one (`domain-46`, `-47`, `-66`). No passage says which governs.
- Decision:

Option A, edit 1, `domain-modeling/SKILL.md`:

Before:

~~~text
If the data is large, persistent, or interconnected, it belongs in a database from the start.
~~~

After:

~~~text
If the data has two of these properties (large, persistent, interconnected), it belongs in a database from the start.
~~~

Option B, edit 1, `domain-modeling/SKILL.md`:

Before:

~~~text
If yes to any two: it belongs in a database
~~~

After:

~~~text
If yes to any one: it belongs in a database
~~~


### P-067. `principles.md` citations name what `SKILL.md` and the other skills hold

- Kind: reword a passage
- Skills and files: clean-code (`writing-clean-code/principles.md`); api-design (`api-and-interface-design/principles.md`); error-traps (`error-and-correctness-traps/principles.md`); testing (`testing-discipline/principles.md`); domain (`domain-modeling/principles.md`, `domain-modeling/SKILL.md`); build-tooling (`build-deploy-and-tooling/principles.md`); refactor (`before-you-refactor/principles.md`); self-review (`pre-commit-self-review/principles.md`, `pre-commit-self-review/SKILL.md`)
- Change: Renumber cited decisions to `SKILL.md`'s numbering, quote each cited Red Flag in `SKILL.md`'s wording, and drop citations of decisions, Red Flags, checklist steps, sections and cross-references that do not exist; correct the principle counts.
- Findings answered: M1, M2, M3, M5, M6, M8, M9, M10, M12, M13, M16, M18, M20
- Reason: Each edit makes a pointer name something that exists; none changes a rule. Where a cited Red Flag exists in other words, the edit quotes `SKILL.md`; where nothing exists, the pointer goes and the paragraph's own advice stays. The edits are mechanically identical and grouped as one entry.
- Decision:

Edit 1, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 1 ("default to the simplest thing
that works").
~~~

After:

~~~text
Feeds decision 1 ("reach simplicity by removing,
not adding").
~~~

Edit 2, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 6 ("treat layout as a tool for the
~~~

After:

~~~text
Source for decision 5 ("treat layout as a tool for the
~~~

Edit 3, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 3 ("reason about each block in
~~~

After:

~~~text
Source for decision 2 ("reason about each block in
~~~

Edit 4, `writing-clean-code/principles.md`:

Before:

~~~text
also feeds decision 5 (single responsibility)
~~~

After:

~~~text
also feeds decision 4 (single responsibility)
~~~

Edit 5, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 8 ("comment only what the code
cannot say") and the Red Flags about restating the code in prose, leaving
old blocks commented out, and treating comments as a sign of professionalism.
~~~

After:

~~~text
Source for decision 7 ("comment only what the code
cannot say") and the Red Flags about restating the code in prose and leaving
old blocks commented out.
~~~

Edit 6, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 10 ("each piece of knowledge has
one authoritative representation") and the Red Flags about extraction-feels-
premature and slightly-different-helpers.
~~~

After:

~~~text
Source for decision 8 ("each piece of knowledge has
one authoritative representation") and the Red Flag about extraction feeling
premature.
~~~

Edit 7, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 9 ("improve code by removing it")
and the Red Flag about adding speculative knobs.
~~~

After:

~~~text
Source for the Red Flag about adding speculative knobs.
~~~

Edit 8, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 7 ("choose names that let the
code speak for itself")
~~~

After:

~~~text
Source for decision 6 ("names match the domain; no
name relies on local context")
~~~

Edit 9, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 2 ("reach simplicity by removing,
not by adding")
~~~

After:

~~~text
Source for decision 1 ("reach simplicity by removing,
not adding")
~~~

Edit 10, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 5 ("one reason to change per
~~~

After:

~~~text
Source for decision 4 ("one reason to change per
~~~

Edit 11, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 11 ("duplication hides the
bottlenecks").
~~~

After:

~~~text
Source for the performance angle of decision 8 ("each
piece of knowledge has one authoritative representation").
~~~

Edit 12, `writing-clean-code/principles.md`:

Before:

~~~text
**Agent application.** Source for decision 12 ("write code as if you'll
have to support it for years"). Carries
~~~

After:

~~~text
**Agent application.** Carries
~~~

Edit 13, `writing-clean-code/principles.md`:

Before:

~~~text
Source for decision 4 ("find the examples in domain
~~~

After:

~~~text
Source for decision 3 ("find the examples in domain
~~~

Edit 14, `writing-clean-code/principles.md`:

Before:

~~~text
Bridges to `domain-modeling` (97/65 in that skill) and
~~~

After:

~~~text
Bridges to `domain-modeling` and
~~~

Edit 15, `api-and-interface-design/principles.md`:

Before:

~~~text
that skill picks the type; this one picks what the type *exposes*.
~~~

After:

~~~text
that skill picks where the state lives; this one picks what the type *exposes*.
~~~

Edit 16, `api-and-interface-design/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "interface
with twelve methods that mostly forward to internals" and as a
checklist step at design time.
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll add
another thin method that just forwards to an internal."
~~~

Edit 17, `api-and-interface-design/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "subclass
overriding to throw `NotImplementedError`" and as a check before
introducing inheritance.
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll subclass
and override the method to throw."
~~~

Edit 18, `api-and-interface-design/principles.md`:

Before:

~~~text
invariant counterpart `Wlaschin/InvalidStatesUnrepresentable`, and
`security-and-trust-boundaries` cross-references it for the
trust-boundary case.
~~~

After:

~~~text
invariant counterpart `Wlaschin/InvalidStatesUnrepresentable`.
~~~

Edit 19, `api-and-interface-design/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "boundary
handler returns the raw input type with `validated = true` flag"
and as a checklist step.
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll
validate the input and pass the raw `string` downstream."
~~~

Edit 20, `error-and-correctness-traps/principles.md`:

Before:

~~~text
and two Red Flags ("empty catch is fine" and the implicit
swallowing pattern).
~~~

After:

~~~text
and the Red Flag "empty catch is fine".
~~~

Edit 21, `error-and-correctness-traps/principles.md`:

Before:

~~~text
steps 4–6) and three Red Flags.
~~~

After:

~~~text
steps 4–6) and two Red Flags.
~~~

Edit 22, `error-and-correctness-traps/principles.md`:

Before:

~~~text
pattern; `observability` cross-references it because open-circuit
events should be observable.
~~~

After:

~~~text
pattern; open-circuit events should be observable.
~~~

Edit 23, `error-and-correctness-traps/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "HTTP
call with no explicit timeout"
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll
let the HTTP client default the timeout"
~~~

Edit 24, `error-and-correctness-traps/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "retrying
a failing downstream in a tight loop" / "no breaker on a critical
external call." Cross-referenced from `observability` — open-circuit
events
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "The
downstream's flaky — I'll just retry." Open-circuit
events
~~~

Edit 25, `error-and-correctness-traps/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "all
downstreams share one connection / thread pool" / "one slow third
party blocks the whole service."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "One
pool for all downstreams keeps the code simpler."
~~~

Edit 26, `error-and-correctness-traps/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as
"unbounded queue / channel / list grows on retry."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as
"I'll buffer events in an in-memory queue — it'll catch up."
~~~

Edit 27, `error-and-correctness-traps/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "request
validation happens after expensive work" and "no early-return on a
known-impossible request."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll
validate after the DB lookup — saves a branch."
~~~

Edit 28, `testing-discipline/principles.md`:

Before:

~~~text
All eight principles come from
~~~

After:

~~~text
The eight `97/` principles come from
~~~

Edit 29, `testing-discipline/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "test
setup is longer than the test body"
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "The
test setup is fifty lines, then a one-line assert — but it works."
~~~

Edit 30, `testing-discipline/principles.md`:

Before:

~~~text
**Agent application.** Surfaces in `SKILL.md` Red Flags as "the
test asserts on five unrelated properties" and as a check during
the test-quality checklist.
~~~

After: the paragraph is removed.

Edit 31, `testing-discipline/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as
"over-specified mock interactions" and "test asserts on private
internals."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as
"I'll assert that `repo.save` was called exactly three times."
~~~

Edit 32, `testing-discipline/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "test
reads from a file at a magic path" and as a check on shared
fixtures.
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "The
test reads from `/tmp/fixtures/users.json` set up in `conftest.py`."
~~~

Edit 33, `testing-discipline/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "`if`
inside the test body affects what is asserted."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll
branch on the return value and assert different things in each branch."
~~~

Edit 34, `domain-modeling/principles.md`:

Before:

~~~text
All five principles come from
~~~

After:

~~~text
The five `97/` principles come from
~~~

Edit 35, `domain-modeling/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "boolean
flags carrying state" and as a checklist step in the type-design
flow.
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll add
a `bannedReason` nullable field that's only set when `status == banned`."
~~~

Edit 36, `domain-modeling/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as
"constructor that does not validate, then private setters that
do" and as part of the type-design flow.
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as
"I'll use a `string` for the email — we validate it on input."
~~~

Edit 37, `domain-modeling/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as
"string-typed identifiers that get swapped at call sites" and as a
checklist step. The language guard in this skill's Precedence
section keeps
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as
"Both `userId` and `accountId` are `string` — argument order is
enough." The language guard under this skill's "When to invoke"
keeps
~~~

Edit 38, `domain-modeling/principles.md`:

Before:

~~~text
cross-references in `before-you-refactor`,
`api-and-interface-design`, and `writing-clean-code` surface the
~~~

After:

~~~text
cross-references in `before-you-refactor`
and `writing-clean-code` surface the
~~~

Edit 39, `domain-modeling/SKILL.md`:

Before:

~~~text
(overlap on type design and value-vs-identity)
~~~

After:

~~~text
(overlap on type design)
~~~

Edit 40, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
"five-line Hello, world" rule reappears in the "done" checklist as a hard
requirement for any new install/library/CLI surface.
~~~

After:

~~~text
"Hello, world" rule reappears in the "done" checklist as a hard
requirement for any new install/library/CLI surface: a working "Hello,
world" in under five minutes.
~~~

Edit 41, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
target in the Overview comes from
~~~

After:

~~~text
target in checklist step 1 comes from
~~~

Edit 42, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as
"endpoint or API key hardcoded in source"
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as
"I'll hardcode the staging API key in the config file"
~~~

Edit 43, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll
patch this on the running server" / "I'll edit the deployed config
in place."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll
patch the running prod box."
~~~

Edit 44, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "process
writes user uploads to a local directory" and "in-memory session
state shared across requests."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll
write user uploads to a local directory and the next request reads
them."
~~~

Edit 45, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "process
writes to a local log file" / "process rotates logs in-process."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll
have the process write logs to a rotated file on the host."
~~~

Edit 46, `build-deploy-and-tooling/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as
"pipeline configuration changed but not under code review"
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as
"I'll tweak the Jenkins job in the UI"
~~~

Edit 47, `before-you-refactor/principles.md`:

Before:

~~~text
All five principles come from
~~~

After:

~~~text
The six `97/` principles come from
~~~

Edit 48, `before-you-refactor/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "the
function I'm refactoring scrolls; I'll just rename a few variables."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "I'll
just rename some variables — the function isn't *that* long."
~~~

Edit 49, `before-you-refactor/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as a method
whose body is mostly `other.foo` calls.
~~~

After:

~~~text
The signal is a method whose body is mostly
`other.foo` calls.
~~~

Edit 50, `before-you-refactor/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "this
change pattern keeps making me edit the same eight files."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "The
same change keeps forcing me to edit the same eight files."
~~~

Edit 51, `before-you-refactor/principles.md`:

Before:

~~~text
Surfaces in `SKILL.md` Red Flags as "this
function takes seven primitives."
~~~

After:

~~~text
Surfaces in `SKILL.md` Red Flags as "This
function already takes seven primitives — I'll just add an eighth."
~~~

Edit 52, `pre-commit-self-review/principles.md`:

Before:

~~~text
Source for checklist step 9 ("frame the hand-off as
a review, not a defense")
~~~

After:

~~~text
Source for checklist step 9 ("frame your summary as
a review, not a defense")
~~~

Edit 53, `pre-commit-self-review/principles.md`:

Before:

~~~text
Source for the standalone "A Message to the
Future" section that frames the WHY of self-review, and for checklist
step 1 ("re-read the diff as a stranger"). Rising's framing earns its
own header rather than a bullet because it carries the motivation for
~~~

After:

~~~text
Source for checklist step 1 ("re-read the diff as a
stranger"). Rising's framing carries the motivation for
~~~

Edit 54, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
agents that skipped the scan have nothing to write on this line. *(Rising, 97/58.)*
~~~

After:

~~~text
agents that skipped the scan have nothing to write on this line.
~~~

Edit 55, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
"I didn't look" is not. (97/58) |
~~~

After:

~~~text
"I didn't look" is not. |
~~~

### P-068. Descriptions name what their bodies trigger on

- Kind: rewrite a trigger
- Skills and files: clean-code, api-design, error-traps, domain, observability, build-tooling, debugging (each `SKILL.md` description); using-97 (`using-97/SKILL.md`, the build-tooling row)
- Change: Widen or narrow each description to its body's trigger list, and carry build-tooling's three missing triggers to its using-97 row.
- Findings answered: T2, T10, T17 (the float part), T28, T32, T36; T49 in part (the missing kinds)
- Reason: Each body's trigger list is the fuller statement of when the skill loads, and the description is the text read when deciding whether to load it. T36 also names using-97's row for build-tooling; the other map rows are left as they are, since no finding names them. Edit 3 and P-069's edit 1 change different words of the same description and can be made in either order. T49's other part, that the description fits almost any task, is in "Not proposed".
- Decision:

Edit 1, `writing-clean-code/SKILL.md`:

Before:

~~~text
description: Use when adding a new function/class, naming a new entity, or modifying ≥3 lines of non-trivial logic
~~~

After:

~~~text
description: Use when adding a new function/class, naming a new entity, modifying ≥3 lines of non-trivial logic, adding or replacing a comment block of more than one line, or copy-pasting logic from elsewhere in the codebase
~~~

Edit 2, `api-and-interface-design/SKILL.md`:

Before:

~~~text
or any contract other code will depend on
~~~

After:

~~~text
any contract other code will depend on, or deciding what to make public, internal, final, sealed, or private
~~~

Edit 3, `error-and-correctness-traps/SKILL.md`:

Before:

~~~text
comparing or calculating with floating-point numbers
~~~

After:

~~~text
comparing, summing, or accumulating floating-point numbers
~~~

Edit 4, `domain-modeling/SKILL.md`:

Before:

~~~text
description: Use when introducing a new top-level type, table, or domain concept; renaming an existing domain concept; or choosing where state lives (in-memory vs persistent)
~~~

After:

~~~text
description: Use when introducing a new top-level type or table that represents a thing in the domain, or a new domain concept; renaming an existing domain concept; or deciding whether state lives in memory, a file, a key-value store, or a database
~~~

Edit 5, `observability/SKILL.md`:

Before:

~~~text
adding tracing, metrics, or structured-log calls;
~~~

After:

~~~text
adding tracing, metrics, or log calls in code that will run under load;
~~~

Edit 6, `build-deploy-and-tooling/SKILL.md`:

Before:

~~~text
description: Use when authoring or changing build scripts, CI workflows, deploy pipelines, repo setup files, or evaluating a new tool/dependency for adoption into the project
~~~

After:

~~~text
description: Use when authoring or changing build scripts, CI workflows, deploy pipelines, repo setup files, installers, or README quick-starts; adding a repeated manual step to a workflow; configuring a bug tracker or issue template; or evaluating a new tool/dependency for adoption into the project
~~~

Edit 7, `systematic-debugging/SKILL.md`:

Before:

~~~text
description: Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes
~~~

After:

~~~text
description: Use when encountering any bug, test failure, unexpected behavior, performance problem, build failure, or integration issue, before proposing fixes
~~~

Edit 8, `using-97/SKILL.md`:

Before:

~~~text
| `build-deploy-and-tooling` | Authoring/changing build scripts, CI config, deploy pipelines, repo setup, or evaluating a new tool/dependency for adoption |
~~~

After:

~~~text
| `build-deploy-and-tooling` | Authoring/changing build scripts, CI config, deploy pipelines, repo setup, installers, or README quick-starts; adding a repeated manual step to a workflow; configuring a bug tracker or issue template; or evaluating a new tool/dependency for adoption |
~~~


### P-069. error-traps loses the log-statement trigger it has no check for

- Kind: rewrite a trigger
- Skills and files: error-traps (`error-and-correctness-traps/SKILL.md`); using-97 (`using-97/SKILL.md`)
- Change: Remove log statements from error-traps' description, trigger list and using-97 map row.
- Findings answered: M7; T21; T54; T17 (the log part)
- Reason: error-traps has no logging check, Red Flag or done box (M7), and observability holds the checks for log calls; the trigger loads a skill with nothing to run. The using-97 row is updated in the same change.
- Decision:

Edit 1, `error-and-correctness-traps/SKILL.md`:

Before:

~~~text
choosing a data structure for a hot path, or adding/changing log statements
~~~

After:

~~~text
or choosing a data structure for a hot path
~~~

Edit 2, `error-and-correctness-traps/SKILL.md`:

Before:

~~~text
- Add or change log statements that may fire at high volume
~~~

After: the line is removed.

Edit 3, `using-97/SKILL.md`:

Before:

~~~text
choosing a data structure for a hot path, or adding/changing log statements |
~~~

After:

~~~text
or choosing a data structure for a hot path |
~~~


### P-070. self-review's trigger is the agent's own change

- Kind: rewrite a trigger
- Skills and files: self-review (`pre-commit-self-review/SKILL.md`); using-97 (`using-97/SKILL.md`)
- Change: Limit self-review's description and its using-97 row to summarizing, reviewing or handing off the agent's own code change.
- Findings answered: T43; T45; T52
- Reason: self-review's body speaks of "the change" (`self-review-04`) and excludes "writing a summary with no code change" (`self-review-08`), and its checklist is written for code. A spec or plan review then goes to plan-review alone.
- Decision:

Edit 1, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
summarize work for the user, or when the user asks for a review or summary
~~~

After:

~~~text
summarize your code change for the user, or when the user asks for a review or summary of that change
~~~

Edit 2, `using-97/SKILL.md`:

Before:

~~~text
summarize work, or when asked for a review or hand-off |
~~~

After:

~~~text
summarize a code change, or when asked to review or hand off that change |
~~~


### P-071. testing's "failing test" is a change to the test itself

- Kind: rewrite a trigger
- Skills and files: testing (`testing-discipline/SKILL.md`)
- Change: Say in the description and the trigger list that repairing a failing test means changing the test, not the code it tests.
- Findings answered: T24; T27 in part
- Reason: testing's one exclusion, "Fixing a one-line broken assertion where the intent is unchanged" (`testing-04`), assumes this reading. A red test fixed in the production code then loads debugging alone, which narrows T27.
- Decision:

Edit 1, `testing-discipline/SKILL.md`:

Before:

~~~text
repairing a flaky or failing test,
~~~

After:

~~~text
repairing a flaky or failing test itself,
~~~

Edit 2, `testing-discipline/SKILL.md`:

Before:

~~~text
- Repair a flaky or failing test
~~~

After:

~~~text
- Repair a flaky or failing test itself (a change to the test, not to the code it tests)
~~~


### P-072. References to the superpowers TDD and verification skills

- Kind: reword a passage
- Skills and files: refactor (`before-you-refactor/SKILL.md`); debugging (`systematic-debugging/SKILL.md`)
- Change: Keep refactor's test-first requirement without the missing skill, and drop debugging's two bullets that require missing skills.
- Findings answered: M19, M22
- Reason: Neither skill is in the set. refactor's parenthesis keeps its meaning, writing the test first; debugging's Phase 4 already requires the failing test before the fix (`debugging-44`, `-46`) and a verified fix (`debugging-52`).
- Decision:

Edit 1, `before-you-refactor/SKILL.md`:

Before:

~~~text
(write it under TDD per `superpowers/test-driven-development`)
~~~

After:

~~~text
(write it first)
~~~

Edit 2, `systematic-debugging/SKILL.md`:

Before:

~~~text
   - Use the `superpowers:test-driven-development` skill for writing proper failing tests
~~~

After: the line is removed.

Edit 3, `systematic-debugging/SKILL.md`:

Before:

~~~text
   - Use the `superpowers:verification-before-completion` skill before claiming success
~~~

After: the line is removed.


### P-073. using-97 lists only the skills that are installed

- Kind: reword a passage
- Skills and files: using-97 (`using-97/SKILL.md`)
- Change: Remove the map rows for the two uninstalled skills and correct the count of themed skills.
- Findings answered: M23 (the map rows and the count); T53
- Reason: `security-and-trust-boundaries` and `working-with-users-and-team` are not in the set, and nine themed 97 skills are. This updates the bootstrap's skill list, as the spec requires for a removal.
- Decision:

Edit 1, `using-97/SKILL.md`:

Before:

~~~text
You have eleven themed skills plus this bootstrap.
~~~

After:

~~~text
You have nine themed skills plus this bootstrap.
~~~

Edit 2, `using-97/SKILL.md`:

Before:

~~~text
| `security-and-trust-boundaries` | Parsing user input, writing/executing SQL or shell commands, handling secrets/tokens/credentials, hashing passwords, adding/changing an auth check, deserializing untrusted data, or constructing file paths/URLs from input |
~~~

After: the row is removed.

Edit 3, `using-97/SKILL.md`:

Before:

~~~text
| `working-with-users-and-team` | Gathering or interpreting requirements, estimating effort, or communicating with stakeholders about what to build |
~~~

After: the row is removed.


### P-074. clean-code's refactoring exclusion is defined by shape

- Kind: rewrite a trigger
- Skills and files: clean-code (`writing-clean-code/SKILL.md`)
- Change: Say that the refactoring clean-code leaves to before-you-refactor is a change of shape, not of behavior.
- Findings answered: T3; T8 in part
- Reason: before-you-refactor's own trigger draws the line there: "touching ≥3 lines of existing non-trivial logic to change its **shape** (not its behavior)" (`refactor-13`).
- Decision:

Edit 1, `writing-clean-code/SKILL.md`:

Before:

~~~text
- Refactoring existing code (use `before-you-refactor` instead)
~~~

After:

~~~text
- Refactoring existing code, that is, changing its shape and not its behavior (use `before-you-refactor` instead)
~~~


### P-075. Pointers to a missing `CONTENT-LICENSE.md`

- Kind: reword a passage
- Skills and files: observability (`observability/SKILL.md`, `observability/principles.md`); using-97 (`using-97/SKILL.md`)
- Change: Drop the three pointers to a file that is not in the skills' folders.
- Findings answered: M15; M23 (the license pointer)
- Reason: No `CONTENT-LICENSE.md` exists in either skill's folder.
- Decision:

Edit 1, `observability/SKILL.md`:

Before:

~~~text
See `principles.md` for citations and the `CONTENT-LICENSE.md` posture (predominantly original commentary).
~~~

After:

~~~text
See `principles.md` for citations.
~~~

Edit 2, `observability/principles.md`:

Before:

~~~text
See `CONTENT-LICENSE.md` for the licensing posture.
~~~

After: the line is removed.

Edit 3, `using-97/SKILL.md`:

Before:

~~~text
Plugin code is MIT; see `CONTENT-LICENSE.md` for attribution and takedown policy.
~~~

After:

~~~text
Plugin code is MIT.
~~~


### P-076. A test is seen failing as coding-quality allows: written first, or with the behavior broken

- Kind: reword a passage
- Skills and files: testing (`testing-discipline/SKILL.md`)
- Change: Let testing's done box accept either route `coding-quality.md` accepts for seeing a test fail.
- Findings answered: A24
- Reason: `coding-quality-92` ("write it first, or break the behavior it names and confirm it fails with a readable message") and testing's own step 3 (`testing-37`, `-38`) accept both routes; the done box's single route is the reading they rule out.
- Decision:

Edit 1, `testing-discipline/SKILL.md`:

Before:

~~~text
- [ ] You verified the test fails for the right reason — by introducing a deliberate bug on a private branch and reading the failure message.
~~~

After:

~~~text
- [ ] You saw the test fail for the right reason — written first, or with the behavior it names broken — and read the failure message.
~~~


### P-077. The partner's instructions override all of using-97

- Kind: reword a passage
- Skills and files: using-97 (`using-97/SKILL.md`)
- Change: Make priority rule 1 reach the invoke rule and the map above it.
- Findings answered: A78
- Reason: `using-sp-26` puts user instructions above skills without exception, and `CLAUDE-27` and `-47` override skill guidance; the literal "below" leaves the invoke rule and map out, which no passage asks for.
- Decision:

Edit 1, `using-97/SKILL.md`:

Before:

~~~text
override everything below.
~~~

After:

~~~text
override everything in this skill.
~~~


### P-078. "Step away" for an agent: name the unease and pause the commit

- Kind: reword a passage
- Skills and files: self-review (`pre-commit-self-review/SKILL.md`)
- Change: Give step 8 the agent's version that `principles.md` already states.
- Findings answered: A56
- Reason: `self-review-86` gives it: "naming the unease explicitly and pausing the commit".
- Decision:

Edit 1, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
Walk, switch tasks, sleep on it.
~~~

After:

~~~text
Walk, switch tasks, sleep on it; as an agent, name the unease to the user and pause the commit.
~~~


### P-079. using-superpowers lists the Gemini reference file

- Kind: reword a passage
- Skills and files: using-sp (`using-superpowers/SKILL.md`)
- Change: Add Gemini CLI to the platform list so its reference file is read.
- Findings answered: M25
- Reason: `references/gemini-tools.md` exists and `using-sp-26` names `GEMINI.md`, but no rule leads a Gemini agent to the file. The file's guidance is not new; only the pointer is.
- Decision:

Edit 1, `using-superpowers/SKILL.md`:

Before:

~~~text
- Muse: `references/muse-tools.md`
~~~

After:

~~~text
- Muse: `references/muse-tools.md`
- Gemini CLI: `references/gemini-tools.md`
~~~


### P-080. recv-review's ban on "You're absolutely right!" rests on its own rule

- Kind: reword a passage
- Skills and files: recv-review (`receiving-code-review/SKILL.md`)
- Change: Drop the parenthetical that cites an instruction-file rule no document has.
- Findings answered: M21
- Reason: None of the three documents has the rule; the ban stands on the skill's own "NEVER".
- Decision:

Edit 1, `receiving-code-review/SKILL.md`:

Before:

~~~text
- "You're absolutely right!" (explicit instruction-file violation)
~~~

After:

~~~text
- "You're absolutely right!"
~~~


### P-081. clean-code stops pointing to unnamed "demoted" principles

- Kind: reword a passage
- Skills and files: clean-code (`writing-clean-code/SKILL.md`)
- Change: Drop "including the demoted ones", which neither file explains.
- Findings answered: M4
- Reason: Neither file says which principles are demoted or whether they bind.
- Decision:

Edit 1, `writing-clean-code/SKILL.md`:

Before:

~~~text
see `principles.md` for the full set including the demoted ones).
~~~

After:

~~~text
see `principles.md` for the full set).
~~~


### P-082. error-traps retries only a call the server can take twice

- Kind: reword a passage
- Skills and files: error-traps (`error-and-correctness-traps/SKILL.md`)
- Change: Add idempotency to the retry done box.
- Findings answered: A18
- Reason: Step 9 says "idempotency on the server side is what makes retry safe at all" (`error-traps-43`) and the Red Flag requires it (`error-traps-71`); the done box is the passage that leaves it out.
- Decision:

Edit 1, `error-and-correctness-traps/SKILL.md`:

Before:

~~~text
retries have backoff, jitter, and a ceiling.
~~~

After:

~~~text
retries have backoff, jitter, and a ceiling, and go only to a server that can take the call twice.
~~~


### P-083. self-review and code-quality-review: which runs first (choice)

- Kind: rewrite a trigger
- Skills and files: Option A: self-review (`pre-commit-self-review/SKILL.md`). Option B: cq-review (`code-quality-review/SKILL.md`)
- Change: Order the two reviews that both claim the moment before a change is reported done.
- Findings answered: T44
- Reason: Neither skill orders itself against the other. The row notes that code-quality-review's fixes change the diff self-review checks, which favours Option A, but no passage says so.
- Decision:

Option A, edit 1, `pre-commit-self-review/SKILL.md`:

Before:

~~~text
not specifically the moment of `git commit` — whichever comes first.
~~~

After:

~~~text
not specifically the moment of `git commit` — whichever comes first. Where `code-quality-review` also runs, run this skill after it, on the diff its fixes leave.
~~~

Option B, edit 1, `code-quality-review/SKILL.md`:

Before:

~~~text
Run once per logical change, after it builds and its tests pass, and before
~~~

After:

~~~text
Run once per logical change, after it builds, its tests pass and
`pre-commit-self-review` has run, and before
~~~


### P-084. Whether cleaning up the agent's own code loads refactor (choice)

- Kind: rewrite a trigger
- Skills and files: refactor (`before-you-refactor/SKILL.md`); Option A also using-97 (`using-97/SKILL.md`)
- Change: Make refactor's description, body and using-97 row agree on whose code a clean-up covers.
- Findings answered: T40
- Reason: The description and the using-97 row say "existing code"; the body says "code you didn't write". No passage says which governs.
- Decision:

Option A, edit 1, `before-you-refactor/SKILL.md`:

Before:

~~~text
description: Use when about to refactor, restructure, rename across files, or "clean up" existing code
~~~

After:

~~~text
description: Use when about to refactor, restructure, rename across files, or "clean up" code you didn't write
~~~

Option A, edit 2, `using-97/SKILL.md`:

Before:

~~~text
| `before-you-refactor` | About to refactor, restructure, rename across files, or "clean up" existing code |
~~~

After:

~~~text
| `before-you-refactor` | About to refactor, restructure, rename across files, or "clean up" code you didn't write |
~~~

Option B, edit 1, `before-you-refactor/SKILL.md`:

Before:

~~~text
- "Clean up" code you didn't write
~~~

After:

~~~text
- "Clean up" existing code, your own included
~~~


### Not proposed

These findings get no proposal. Each row gives the reason. Findings about the documents themselves (C92 to C96, T59 to T62, A90 to A111, M26) are reported only, as the study's scope requires, and are not listed here.

| Findings | Reason |
|---|---|
| A2, A3, A6, A7, A10, A11, A12, A13, A14, A15, A16, A17, A19, A20, A21, A22, A23, A25, A26, A27, A28, A29, A30, A31, A32, A33, A34, A36, A38, A39, A40, A41, A43, A44, A45, A46, A48, A49, A51, A52, A53, A54, A58, A60, A61, A62, A63, A66, A67, A68, A69, A70, A71, A72, A73, A74, A75, A80, A82, A84, A85, A86, A87, A89 | Each reading rests on a passage of its own skill, and no passage of the set prefers one; choosing would add guidance. |
| A8 | The same open point in five skills (stop and ask, or start over without asking); no passage settles it for any of them. |
| A35 | Whether `principles.md` binds is a question about every skill's on-demand file; no passage settles it, and many proposals here edit `principles.md` text without settling it. |
| A37 | Which work the early-stage clause relaxes is not named anywhere; P-006 and P-025 decide whether the clause reaches a loaded skill, not what it drops. |
| A47 | `refactor-13` and `refactor-61` point opposite ways inside one skill; P-074 uses `refactor-13` only to draw clean-code's boundary. |
| A59 | Whether "Trusted" skips verification is not settled by any passage; P-037 covers a different case, a trusted request against a rigid skill's rule. |
| A64 | Whether the defense-in-depth layers go into the single fix is not settled; P-011 limits what each layer checks, not when it is added. |
| S8 | Both default to immutability; they differ only in what may justify mutability, which A33 leaves open. |
| S23 | testing's rule is in the on-demand `principles.md` and covers all text in code, self-review's covers comments; they point the same way and no passage sets one strength. |
| S24, S35 | The skill's rule and the document's agree in direction; the mismatch rests on the document row being marked unclear (see N5 and N6). |
| S27 | Both relax a small script; using-97 also relaxes MVPs and tools. The scopes differ, the direction agrees, and no passage sets one strength. |
| T1, T18, T49 (breadth), T55, T57 | The breadth is the skill's stated intent (clean-code invokes whenever a reviewer would pause on the hunk, error-traps "invoke anyway", debugging is for "ANY technical issue", the bootstraps for every task); no passage narrows it. |
| T56 | Both bootstraps are in the set by design. P-001 makes their invoke rules agree; which of them loads is a configuration choice, not a wording change. |
| T9, T11, T37, T51 | The skill gives two tests or none, and no passage chooses between the readings. |
| T13 (order) | P-012 loads both skills; no passage orders two content skills against each other. |
| T23, T27 (rest), T35, T39, T42, T47 | The order is already given: process skills, debugging among them, run first (`using-97-19`, `using-sp-11`). |
| T41 | Which of refactor and recv-review is a process skill is open (A86), so the order rule does not settle it. |
| M11 | `coding-quality.md` is present in every configuration of this study, so the reference resolves. |
| M24 (reference files) | The mentions in `codex-tools.md`, `gemini-tools.md` and `muse-tools.md` of skills and prompt templates outside the set apply only to harnesses not used here. |
| R1 to R7, R9 to R27 | Each copy serves its own skill's trigger and no single owner covers all of them. Where a skill calls itself the canonical home (api-design for parse-don't-validate in R11, domain-modeling for primitive obsession in R1), the other copies serve triggers the owner does not have. P-016 and P-076 align strengths in R3 and R12 without removing a copy. |

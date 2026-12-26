This part has 236 entries and 6 notes. The entries come from 73 pair rows (37 strength mismatch, 36 trigger overlap) and 169 "Findings within" bullets.

## Mismatched strength

37 pair rows are marked strength mismatch. Each side's strength is given as its list records it, in parentheses after the passage, and the Finding cell names the two strengths in words. 19 rows set a skill against a document, 15 of them against `coding-quality.md`. In 7 rows the reason notes that one side is in an on-demand `principles.md` (clean-code-vs-coding-quality 11; clean-code-vs-error-traps 2; clean-code-vs-refactor 15; testing-vs-self-review 3; refactor-vs-coding-quality 5; self-review-vs-CLAUDE 4; self-review-vs-coding-quality 3).

Passages that are the weaker side in more than one row: `coding-quality-02` "Prefer designs that keep behavior close to the state …" (api-design-vs-coding-quality 3, clean-code-vs-coding-quality 11, domain-vs-coding-quality 6, refactor-vs-coding-quality 5); `coding-quality-14` and `-70` on duplication (api-design-vs-coding-quality 6, refactor-vs-coding-quality 8); `coding-quality-11` on injecting interfaces (build-tooling-vs-coding-quality 2, error-traps-vs-coding-quality 3); `api-design-34` "Prefer domain-specific types" (clean-code-vs-api-design 2, api-design-vs-domain 3); `testing-37` "Write the test first where you can" (testing-vs-debugging 3, testing-vs-refactor 4); `clean-code-86` "Discourage setters" (clean-code-vs-api-design 10, clean-code-vs-coding-quality 12). `using-97-32` is the stronger side in three rows, grouped below under error-traps.

### clean-code

**clean-code requires a domain type for each parameter; api-design's decision 5 only prefers one.**

- Source: `pairs/clean-code-vs-api-design-findings.md`, row 2.
- `clean-code-23`: "*Check:* every parameter that could be a domain type is one (or there's a named reason it's not — measured perf, language limitation, deferred to a tracked issue)." (required)
- `api-design-34`: "**Prefer domain-specific types to primitives.**" (recommended)
- Finding: overlap (partial: domain types instead of primitive parameters); strength mismatch (required unless a reason is named vs "Prefer")
- Reason: The mismatch is with the wording of decision 5 only; api-design's own done checklist (`api-design-67`) makes it required.

**Setters that let callers break a type's rules: clean-code discourages them, api-design rejects them.**

- Source: `pairs/clean-code-vs-api-design-findings.md`, row 10.
- `clean-code-86`: "Discourage setters that let callers break invariants." (unclear)
- `api-design-49`: "I'll expose the field with a getter and setter — callers know what to do." → "You've pushed the business rule into every caller. Encapsulate the behavior on the type that owns the state." (required)
- Finding: overlap (partial: setters that let callers bypass the type's rules); strength mismatch ("Discourage" vs required)

**One scripted way to run a repeated process: clean-code says "should", build-tooling requires it.**

- Source: `pairs/clean-code-vs-build-tooling-findings.md`, row 2.
- `clean-code-95`: "painful repeated processes should be standardized so there's only one way to do them." (unclear)
- `build-tooling-78`: "The deploy you click through, the report you copy-paste, the file you reformat by hand — wrap each in a script the first time you repeat it." (required)
- Finding: overlap (partial: one scripted way to do a repeated process); strength mismatch ("should" vs required)

**Behavior kept with its state: clean-code requires it, coding-quality prefers it.**

- Source: `pairs/clean-code-vs-coding-quality-findings.md`, row 11.
- `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)
- Finding: overlap (partial: behavior sits with the state it governs); strength mismatch (required vs "Prefer")
- Reason: clean-code's row is in the on-demand `principles.md`.

**No way for callers to break a class's invariants: clean-code discourages, coding-quality forbids.**

- Source: `pairs/clean-code-vs-coding-quality-findings.md`, row 12.
- `clean-code-86`: "Discourage setters that let callers break invariants." (unclear)
- `coding-quality-23`: "A class must not expose mutable state or mutable object references that let callers bypass its invariants." (required)
- Finding: overlap (partial: no way for callers to break a class's invariants); strength mismatch ("Discourage" vs "must not")

**A small interface: clean-code recommends it, coding-quality requires it.**

- Source: `pairs/clean-code-vs-coding-quality-findings.md`, row 13.
- `clean-code-84`: "Narrow interfaces over wide ones." (recommended)
- `coding-quality-22`: "Keep APIs small, intention-revealing, and hard to call incorrectly." (required)
- Finding: overlap (partial: a small interface); strength mismatch (recommended vs required)

**A domain type for a parameter: clean-code requires one unless a reason is recorded; domain-modeling says a small script keeps a `dict`.** (questioned: see Rows questioned, at the end)

- Source: `pairs/clean-code-vs-domain-findings.md`, row 5.
- `clean-code-64`: "No primitive parameter where a domain-specific type would shrink the function's input space — or there's a named reason recorded." (required)
- `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required)
- Finding: overlap (partial: when a domain type is called for); strength mismatch (required unless a reason is recorded vs not wanted in a small script)
- Reason: Both hold only if "small script" is recorded as the reason; clean-code's examples of reasons (`clean-code-23`) do not include it.

**Immutable state: clean-code recommends it where it fits, domain-modeling makes it the required default.**

- Source: `pairs/clean-code-vs-domain-findings.md`, row 7.
- `clean-code-78`: "Immutability where it fits." (recommended)
- `domain-45`: "It's just a data class — five mutable fields with getters and setters." → "Default to immutable value types; reach for mutability only when the concept inherently has identity over time." (required)
- Finding: overlap (partial: prefer immutable state); strength mismatch (recommended "where it fits" vs required default)
- Reason: domain's decision 4 (`domain-32`) softens the same rule to "prefer", so its own strength is unclear.

**Asking the object instead of reading its data: clean-code requires it, domain-modeling prefers it.**

- Source: `pairs/clean-code-vs-domain-findings.md`, row 10.
- `clean-code-85`: "Treat getters that leak internal state as a liability — *ask the object to do work, not for information*." (required)
- `domain-27`: "If the rule is "some traders cannot view some portfolios," prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended)
- Finding: overlap (partial: ask the object instead of reading its data); strength mismatch (required vs "prefer")
- Reason: domain's Red Flag `domain-49` requires the method once the same rule recurs.

**Global mutable state: clean-code bans it, error-traps only says to resist the singleton.**

- Source: `pairs/clean-code-vs-error-traps-findings.md`, row 2.
- `clean-code-76`: "No modifiable globals." (required)
- `error-traps-49`: "**Resist the singleton.**" (unclear)
- Finding: overlap (partial: avoid globally shared mutable state); strength mismatch (flat ban vs "Resist")
- Reason: clean-code's row is in the on-demand `principles.md`.

**Splitting a unit with two reasons to change: clean-code requires it, refactor's `principles.md` says to consider it.**

- Source: `pairs/clean-code-vs-refactor-findings.md`, row 9.
- `clean-code-57`: "Every function on this class belongs together — they all touch `Order`." … "Ask what changes for what reason; if the answers differ, split." (required)
- `refactor-88`: "this skill names the trigger to *consider* the split on existing code" (recommended)
- Finding: overlap (partial: split a unit with more than one reason to change); strength mismatch (required vs "consider")
- Reason: refactor's own Red Flag `refactor-55` says "split" without "consider".

**Splitting a long function: clean-code sets a required line limit, refactor gives a default with an exception.**

- Source: `pairs/clean-code-vs-refactor-findings.md`, row 15.
- `clean-code-82`: "Keep functions short and focused — the 24-line cognitive limit hasn't moved because human cognition hasn't moved." (required)
- `refactor-90`: "The signal is not a strict line count — it is the moment a reader has to scroll … The response is **Extract Function** … When not to: some genuinely linear pipelines (parsers, code generators) are easier to read as one block … Use judgement; default to extract." (recommended)
- Finding: overlap (partial: a long function is split into named helpers); strength mismatch (required, with a line limit, vs a default with a stated exception)
- Reason: Both rows are in the on-demand `principles.md` files.

**Comments say why, not what: clean-code's row is marked required, self-review says "should".** (questioned: see Rows questioned, at the end)

- Source: `pairs/clean-code-vs-self-review-findings.md`, row 1.
- `clean-code-37`: "The legitimate space is *why this approach, not what it does*." (required)
- `self-review-40`: "Inline comments should explain *why*, not narrate *what*." (unclear)
- Finding: overlap (whole); strength mismatch (required vs "should")

### api-design

**A small API surface: api-design prefers it, coding-quality requires it.**

- Source: `pairs/api-design-vs-coding-quality-findings.md`, row 2.
- `api-design-93`: "When designing an interface, prefer fewer / more-powerful methods that hide complexity over many / thin methods that expose it." (recommended)
- `coding-quality-22` (as row 1)
  - (row 1) `coding-quality-22`: "Keep APIs small, intention-revealing, and hard to call incorrectly." (required)
- Finding: overlap (partial: a small API surface); strength mismatch ("prefer" vs required)
- Reason: api-design's red flag `api-design-58` states the same point as required.

**Behavior kept with its state: api-design requires it, coding-quality prefers it.**

- Source: `pairs/api-design-vs-coding-quality-findings.md`, row 3.
- `api-design-27`: "**Encapsulate behavior, not just state.**" (required)
- `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)
- Finding: overlap (partial: behavior sits with the state it depends on); strength mismatch (required vs "Prefer")

**Polymorphism instead of branching on type: api-design requires it, coding-quality prefers it.**

- Source: `pairs/api-design-vs-coding-quality-findings.md`, row 5.
- `api-design-43`: "**Reach for polymorphism before chains of `if`/`switch` on type tags.**" (required); `api-design-45`: "… default to polymorphism and justify the conditional." (required)
- `coding-quality-09`: "Prefer interfaces and capability-based polymorphism over logic that branches on type or kind - the behavior should live on the owning abstraction instead." (recommended)
- Finding: overlap (partial: polymorphism instead of branching on type); strength mismatch (required, with a named reason for any conditional, vs "Prefer")

**Keeping duplication until a shared abstraction fits: api-design requires it, coding-quality prefers it.**

- Source: `pairs/api-design-vs-coding-quality-findings.md`, row 6.
- `api-design-33`: "Localize first; extract only when a real shared concept emerges and you can name it in the domain." (required)
- `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended); `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)
- Finding: overlap (partial: duplication stays until a shared abstraction is shown to fit); strength mismatch (required vs "Prefer" and "often better")
- Reason: api-design's test is a nameable domain concept; coding-quality's is a stable pattern and an abstraction that does not obscure intent.

**Named types instead of primitives: api-design prefers them, domain-modeling requires them.**

- Source: `pairs/api-design-vs-domain-findings.md`, row 3.
- `api-design-34`: "**Prefer domain-specific types to primitives.**" (recommended)
- `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required)
- Finding: overlap (partial: primitives that stand for domain values become named types); strength mismatch ("Prefer" vs required)
- Reason: domain-modeling also covers nested maps standing in for relationships. api-design's own done checklist (`api-design-67`) makes it required for public parameters.

### error-traps

**Relaxing production discipline in early-stage code: three skills say "prefer", using-97 says "Don't" (the same finding in three rows).**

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

**Passing a dependency in, typed by an interface: error-traps requires it where a singleton would be used, coding-quality prefers it for all dependencies.**

- Source: `pairs/error-traps-vs-coding-quality-findings.md`, row 3.
- `error-traps-51`: "… everywhere else, accept the dependency through a parameter typed by interface." (required)
- `coding-quality-11`: "Prefer expressing dependencies as injection of interfaces." (recommended)
- Finding: overlap (partial: a dependency is passed in, typed by an interface); strength mismatch (required for code that uses a singleton vs "Prefer" for all dependencies)
- Reason: `CLAUDE-27` makes `coding-quality.md` win on code structure.

### testing

**The failing test before the fix: testing writes it first "where you can", debugging requires it before every fix.**

- Source: `pairs/testing-vs-debugging-findings.md`, row 3.
- `testing-37`: "Write the test first where you can." (recommended)
- `debugging-44`: "**Create Failing Test Case** - Simplest possible reproduction" (required); `debugging-46`: "MUST have before fixing" (required)
- Finding: overlap (partial: the test that shows the problem is written, and fails, before the code is changed); strength mismatch (required before every fix vs recommended "where you can")

**The test before new behavior: testing writes it first "where you can", refactor requires TDD.**

- Source: `pairs/testing-vs-refactor-findings.md`, row 4.
- `testing-37`: "Write the test first where you can." (recommended)
- `refactor-61`: "Any new behavior or new edge case has a new test" (required); `refactor-62`: "(write it under TDD per `superpowers/test-driven-development`)" (required)
- Finding: overlap (partial: a test for new behavior is written before the code); strength mismatch (required "write it under TDD" vs recommended "where you can")
- Reason: before-you-refactor applies it to new behavior found during a refactor and names a skill outside this set.

**Writing comments as if an outside audience reads them: testing says "should", self-review says "Never".**

- Source: `pairs/testing-vs-self-review-findings.md`, row 3.
- `testing-71`: "any text you write into code (test data, comments, log messages, dialog strings, sample database rows) should be evaluated as if it will appear in front of the most conservative customer you have." (unclear)
- `self-review-42`: "Never paste anything into a comment you would not want quoted back in a meeting." (required); `self-review-77`: "… adds the explicit warning to never commit a comment you wouldn't want quoted back at you." (required)
- Finding: overlap (partial: a comment is written as if an outside audience will read it); strength mismatch (required "Never" vs "should")
- Reason: testing-discipline's row is in the on-demand `principles.md`, reaches all text in code and pictures a conservative customer; self-review covers comments and a meeting.

### domain

**One definition per concept: domain-modeling requires it, coding-quality says "should".**

- Source: `pairs/domain-vs-coding-quality-findings.md`, row 4.
- `domain-38`: "**Place the concept in one canonical location.** One file, one module, one table — not three competing definitions." (required); `domain-39`: "… stop and unify before adding a third." (required)
- `coding-quality-26`: "No two classes should have duplicate or overlapping responsibilities" (unclear)
- Finding: overlap (partial: no two definitions of one concept or responsibility); strength mismatch (required vs "should")

**A recurring business rule as a method on its type: domain-modeling requires it once the rule recurs, coding-quality prefers it.**

- Source: `pairs/domain-vs-coding-quality-findings.md`, row 6.
- `domain-49`: "This rule is just a one-line `if` — no need for a domain method." → "If the same `if` recurs across the codebase representing the same business rule, it's a method on a domain type. Encapsulate it." (required); `domain-27`: "… prefer `trader.canView(portfolio)` over `portfolioIdsByTraderId.get(...)containsKey(...)`." (recommended)
- `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)
- Finding: overlap (partial: a business rule lives as a method on the type whose state it reads); strength mismatch (required once the same rule recurs vs "Prefer")

**Weighing alternatives: domain-modeling requires sketches, coding-quality says "Consider alternatives".**

- Source: `pairs/domain-vs-coding-quality-findings.md`, row 8.
- `domain-30`: "Sketch two or three alternatives before committing." (required); `domain-56`: "… You sketched at least one alternative shape and rejected it for a stated reason." (required)
- `coding-quality-20`: "Consider alternatives." (recommended); `coding-quality-21`: "Have a convincing rationale for each decision, so you can defend it." (required)
- Finding: overlap (partial: alternatives are weighed and the choice has a stated reason); strength mismatch (required sketches vs recommended "Consider alternatives")
- Reason: coding-quality speaks of each feature's layer, class and method boundaries; domain-modeling of the shape of a domain concept.

**The simplest data shape in a small script: domain-modeling states it as required, using-97 prefers it.**

- Source: `pairs/domain-vs-using-97-findings.md`, row 5.
- `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required)
- `using-97-31`: "In MVPs, prototypes, internal dev tools, and one-off scripts, prefer the simplest thing that works." (recommended)
- Finding: overlap (partial: in a small or one-off script the simplest data shape wins over the skill's discipline); strength mismatch (required "is the right answer" vs recommended "prefer")
- Reason: using-97 also relaxes MVPs, prototypes and dev tools, which domain-modeling does not.

### observability

*observability vs using-97, row 3, is grouped under error-traps above.*

### build-tooling

*build-tooling vs using-97, row 3, is grouped under error-traps above.*

**An external tool behind an interface the project owns: build-tooling requires it, coding-quality-11 prefers it.**

- Source: `pairs/build-tooling-vs-coding-quality-findings.md`, row 2.
- `build-tooling-54` (as row 1)
  - (row 1) `build-tooling-54`: "isolate each external tool behind an internal interface so it can be swapped later with bounded pain." (required)
- `coding-quality-11`: "Prefer expressing dependencies as injection of interfaces." (recommended); `coding-quality-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this." (required)
- Finding: overlap (partial: an external dependency is reached through an interface the project owns); strength mismatch (required "isolate" vs recommended "Prefer" in `coding-quality-11`)
- Reason: The reasons differ: swapping the tool later, against mocking it in tests.

### refactor

**Moving a method to the state it uses: refactor requires it, coding-quality prefers it.**

- Source: `pairs/refactor-vs-coding-quality-findings.md`, row 5.
- `refactor-92`: "A method on `A` that calls `b.x()`, `b.y()`, `b.z()` and barely touches `A`'s own state is on the wrong type. … The response is **Move Method** …" (required)
- `coding-quality-02`: "Prefer designs that keep behavior close to the state and invariants they govern." (recommended)
- Finding: overlap (partial: behavior sits with the state it uses); strength mismatch (required "Move Method" vs recommended "Prefer")
- Reason: refactor's row is in the on-demand `principles.md`.

**Waiting before abstracting a repeated pattern: refactor requires a third occurrence, coding-quality prefers duplication.**

- Source: `pairs/refactor-vs-coding-quality-findings.md`, row 8.
- `refactor-94` (as row 7)
  - (row 7) `refactor-94`: "The clump is a missing type. … When not to: a clump that appears in exactly two places, with no behavior depending on the combination, is not yet a type — wait for the third occurrence." (required)
- `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended); `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)
- Finding: overlap (partial: a pattern seen only twice is not yet made a shared abstraction); strength mismatch (required "wait for the third occurrence" vs recommended "often better" and "Prefer")
- Reason: refactor gives a count; coding-quality a judgment on how settled the pattern is.

### self-review

**Comments do not narrate what the code does: self-review says "should", CLAUDE says "Do not".**

- Source: `pairs/self-review-vs-CLAUDE-findings.md`, row 1.
- `self-review-40`: "Inline comments should explain *why*, not narrate *what*." (unclear)
- `CLAUDE-45`: "Do not narrate what the code does, why a change is correct, or where a value came from." (required)
- Finding: overlap (partial: a comment does not narrate what the code does); strength mismatch (required "Do not" vs "should")
- Reason: CLAUDE also bans two kinds of "why" (why a change is correct, where a value came from) that self-review's "explain *why*" would let through.

**Comments kept few and short: self-review says "should", CLAUDE sets required limits.**

- Source: `pairs/self-review-vs-CLAUDE-findings.md`, row 4.
- `self-review-76`: "Comments can also go too far — they should clarify, not bury the code." (unclear)
- `CLAUDE-40`: "Comments are rare…" (required); `CLAUDE-42`: "…and at most two short sentences." (required)
- Finding: overlap (partial: comments stay few and short enough not to bury the code); strength mismatch (required vs "should")
- Reason: CLAUDE sets the limits; self-review's row, in the on-demand `principles.md`, sets none.

**Code a new reader understands without help: self-review requires it at completion, coding-quality prefers it.**

- Source: `pairs/self-review-vs-coding-quality-findings.md`, row 3.
- `self-review-14`: "… rename, comment, or restructure until the diff explains itself." (required); `self-review-84`: "a hard problem deserves code that makes the solution look easy." (unclear)
- `coding-quality-38`: "Prefer code that a reader can understand quickly over clever compactness." (recommended)
- Finding: overlap (partial: code is shaped so a new reader understands it without help); strength mismatch (required "until the diff explains itself" vs recommended "Prefer")
- Reason: self-review's `-84` is in the on-demand `principles.md`; its required form is the completion check `-14`.

### debugging

**An automated test as proof of a fix: debugging says "if possible", CLAUDE requires it when tests can prove the goal.**

- Source: `pairs/debugging-vs-CLAUDE-findings.md`, row 4.
- `debugging-45`: "Automated test if possible - One-off test script if no framework" (recommended)
- `CLAUDE-59`: "Use automated verification when unit, integration, or e2e tests can directly prove the goal." (required)
- Finding: overlap (partial: an automated test is used where one can prove the fix); strength mismatch (required vs recommended "if possible")
- Reason: "If possible" and "when tests can directly prove the goal" set nearly the same condition; the mismatch is in the wording. debugging's fallback, a one-off script when there is no test framework, has no counterpart in CLAUDE.

### plan-review

**A superseded decision leaves the decisions table: plan-review says "must not remain", PLANS states it plainly.** (questioned: see Rows questioned, at the end)

- Source: `pairs/plan-review-vs-PLANS-findings.md`, row 6.
- `plan-review-19`: "A superseded decision must not remain in the decisions table." (required)
- `PLANS-12`: "A superseded decision leaves the `Decision Log` and becomes a line in `Rejected alternatives`." (unclear)
- Finding: overlap (partial: a superseded decision leaves the decisions table); strength mismatch (required "must not remain" vs unclear "leaves")
- Reason: PLANS also says where it goes; plan-review's rule only removes it, though its rule for rejected designs (`plan-review-18`) points the same way. PLANS states the rule for executing a plan; plan-review checks it at review time, in specs too.

### Within one skill

*Two "Ambiguous content" bullets also give one rule at two strengths inside one skill: api-design bullet 6 ("the same rule at two strengths") and build-tooling bullet 8 ("the commit rules at two strengths"). They are under Ambiguous content.*

#### refactor

**refactor's SRP split is required in a Red Flag and only to be considered in `principles.md`.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 7, **Strength mismatch inside: the SRP split.**

> The Red Flag `refactor-55` says "if you can't without 'and also,' split" (required); `principles.md` says "decide whether to split" (`refactor-87`) and that "this skill names the trigger to *consider* the split on existing code" (`refactor-88`, recommended).

#### debugging

**Defense-in-depth is an option in one flowchart and a fixed step in another file. The source labels this "Contradiction in strength".**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 5, **Contradiction in strength**

> (`debugging-100`, `-95` against `-112`, `-119`, `-129`): defense-in-depth is a "BETTER: Also add" option in `root-cause-tracing.md`'s first flowchart (recommended) and an "available" technique in SKILL.md (unclear), but a fixed step in the same file's Key Principle flowchart ("Fix at source" -> "Add validation at each layer") and required in `defense-in-depth.md` ("Validate at EVERY layer data passes through"; "Don't stop at one validation point. Add checks at every layer.").

### Documents (reported only)

None.

## Ambiguous trigger

36 pair rows are marked trigger overlap: one situation meets the triggers of two items. 26 "Findings within" bullets are about one item's own trigger. Under each skill its own bullets come first, then its overlaps with the items after it in the README's order.

Skills in five or more trigger-overlap rows: refactor 10, api-design 6, error-traps 6, domain 6, observability 6, build-tooling 6, debugging 6, clean-code 5, testing 5. Most reasons note that neither item sends the shared case to the other. Two rows have a pointer: in api-design vs domain, row 1, `domain-06` says to run both; in clean-code vs refactor, row 3, `clean-code-11` sends refactoring to refactor. The instructions that recur most are `refactor-08`, `testing-03` and `debugging-05` (five rows each) and `debugging-T` (four).

### clean-code

**clean-code's trigger matches almost any code change.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 1, **Ambiguous trigger: matches almost any code-writing task.**

> `clean-code-02` ("Add a new function, method, class, struct, or module") and `clean-code-04` ("Modify ≥3 lines of non-trivial logic — branching, loops, conditional dispatch, or anything that reads as "behavior" rather than "wiring"") cover nearly every change to production code. The tie-breaker `clean-code-07` ("would a reviewer pause on this hunk to think about it?") depends on the reader's guess about a reviewer.

**clean-code's description leaves out two triggers its body has.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 2, **Ambiguous trigger: the description names fewer situations than the body.**

> `clean-code-T` lists three ("adding a new function/class, naming a new entity, or modifying ≥3 lines of non-trivial logic"). The body adds two that the description never shows: `clean-code-05` ("Add or replace a comment block of more than one line") and `clean-code-06` ("Copy-paste a block of logic from elsewhere in the codebase").

**clean-code does not say where modifying logic ends and refactoring begins.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 3, **Ambiguous trigger: modifying against refactoring.**

> `clean-code-04` triggers on "Modify ≥3 lines of non-trivial logic"; `clean-code-11` says "do NOT invoke for … Refactoring existing code". The skill does not say where modifying existing logic ends and refactoring begins.

**A new exported function or type loads both clean-code and api-design.**

- Source: `pairs/clean-code-vs-api-design-findings.md`, row 1.
- `clean-code-02`: "Invoke when you're about to: … Add a new function, method, class, struct, or module" (required)
- `api-design-05`: "Invoke when you're about to: … Add or change a function/method that will be called from another module, package, service, or repo" (required); `api-design-06`: "… Export a new type, interface, trait, protocol, or class" (required)
- Finding: trigger overlap
- Reason: A new exported function or type meets both lists, and neither sends it to the other skill.

**Error handling of three lines or more loads both clean-code and error-traps.**

- Source: `pairs/clean-code-vs-error-traps-findings.md`, row 1.
- `clean-code-04`: "Invoke when you're about to: … Modify ≥3 lines of non-trivial logic — branching, loops, conditional dispatch, or anything that reads as "behavior" rather than "wiring"" (required)
- `error-traps-04`: "Invoke when you're about to: … Add or change error-handling around a call that can fail" (required)
- Finding: trigger overlap
- Reason: Error handling of three lines or more is branching logic, so it meets both lists; neither sends it to the other skill.

**A new class for a domain thing loads both clean-code and domain-modeling.**

- Source: `pairs/clean-code-vs-domain-findings.md`, row 1.
- `clean-code-02`: "Invoke when you're about to: … Add a new function, method, class, struct, or module" (required)
- `domain-07`: "Invoke when you're about to: Introduce a new top-level type, class, struct, record, or table that represents a *thing in the domain* …" (required)
- Finding: trigger overlap
- Reason: A new class or struct for a domain thing meets both lists; clean-code has no non-trigger for it.

**A new handler or job loads both clean-code and observability.**

- Source: `pairs/clean-code-vs-observability-findings.md`, row 1.
- `clean-code-02`: "Invoke when you're about to: … Add a new function, method, class, struct, or module" (required)
- `observability-04`: "Invoke when you're about to: … Add a request handler, RPC method, or background job that will run in production" (required)
- Finding: trigger overlap
- Reason: A new handler or job is a new function, so it meets both lists; neither sends it to the other skill.

**Three or more changed lines of existing logic load both clean-code and refactor.**

- Source: `pairs/clean-code-vs-refactor-findings.md`, row 3.
- `clean-code-04`: "Invoke when you're about to: … Modify ≥3 lines of non-trivial logic — branching, loops, conditional dispatch, or anything that reads as "behavior" rather than "wiring"" (required)
- `refactor-13`: "If you're touching ≥3 lines of existing non-trivial logic to change its **shape** (not its behavior), invoke this skill." (required)
- Finding: trigger overlap
- Reason: Same threshold on the same code. Only refactor says shape against behavior; an edit that changes both meets both triggers, and `clean-code-11` then says not to invoke clean-code.

### api-design

**api-design has two tests for "public", and its description fits most functions.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 1, **Ambiguous trigger: two tests for "public", and a description that fits most functions.**

> `api-design-05` limits the trigger to a function "called from another module, package, service, or repo"; `api-design-12` invokes whenever "any code outside this file" will depend on the shape. In a language where one module spans several files, a function used from a sibling file passes the second test and fails the first. `api-design-T` ("any contract other code will depend on") matches almost any function that is not file-local.

**api-design's description leaves out the visibility trigger.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 2, **Ambiguous trigger: the description leaves out a body trigger.**

> `api-design-11` ("Decide what to make `public`, `internal`, `final`, `sealed`, or `private`") is not in `api-design-T`; making something private or sealed is not designing "a contract other code will depend on".

**Whether a bug fix that changes what callers see loads api-design is unclear.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 3, **Ambiguous trigger: a bug fix that changes what callers observe.**

> `api-design-15` excludes "Fixing a bug inside an existing function without changing its signature, parameters, return type, or error contract", while `api-design-63` holds that "any observable behavior will be depended on by someone". Readings: the contract is the declared signature, so any internal fix is out; or it includes observable behavior, so a fix that changes what callers see is in.

**A shared test helper used from other files loads both api-design and testing.**

- Source: `pairs/api-design-vs-testing-findings.md`, row 1.
- `api-design-12`: "If you're not sure whether a change is "public," ask: *will any code outside this file depend on the shape of what I'm about to write?* If yes, invoke." (required); `api-design-05`: "Invoke when you're about to: … Add or change a function/method that will be called from another module, package, service, or repo" (required)
- `testing-03`: "Invoke when you're about to: … Design a fixture, mock, stub, or shared test helper …" (required)
- Finding: trigger overlap
- Reason: A shared test helper or fixture used from other test files meets both. api-design does not exclude test code (unlike `writing-clean-code`), and neither skill sends the case to the other.

**A new exported domain type loads both api-design and domain-modeling, with no order between them.**

- Source: `pairs/api-design-vs-domain-findings.md`, row 1.
- `api-design-06`: "Invoke when you're about to: … Export a new type, interface, trait, protocol, or class" (required)
- `domain-07`: "Invoke when you're about to: Introduce a new top-level type, class, struct, record, or table that represents a *thing in the domain* …" (required); `domain-06`: "When the concept is exposed across a module/package/service boundary, also invoke `api-and-interface-design` (overlap on type design and value-vs-identity)." (required)
- Finding: trigger overlap
- Reason: A new exported domain type meets both, and domain-modeling says to run both. Both are rigid and run their own decisions in order; neither says which runs first. api-design has no value-vs-identity instruction, so half of the overlap `domain-06` names is not there.

**A new production RPC method loads both api-design and observability.**

- Source: `pairs/api-design-vs-observability-findings.md`, row 1.
- `api-design-07`: "Invoke when you're about to: … Define a request/response schema, RPC method, or message format" (required)
- `observability-04`: "Invoke when you're about to: … Add a request handler, RPC method, or background job that will run in production" (required)
- Finding: trigger overlap
- Reason: A new production RPC method meets both. They cover different parts of it (the contract, and its logs, traces and metrics), and neither mentions the other.

**An option or env var that a build script or `Dockerfile` reads loads both api-design and build-tooling.**

- Source: `pairs/api-design-vs-build-tooling-findings.md`, row 1.
- `api-design-10`: "Invoke when you're about to: … Add or remove a configuration flag, CLI option, or env-var contract that other code reads" (required)
- `build-tooling-09`: "Invoke when you're about to: … Write or modify a build script, `Makefile`, `package.json` script, `Dockerfile`, or build configuration" (required)
- Finding: trigger overlap
- Reason: Adding an option to a build script that CI calls, or an env var the `Dockerfile` reads, meets both. Neither sends the case to the other.

**Renaming or reshaping a public interface loads both api-design and refactor.**

- Source: `pairs/api-design-vs-refactor-findings.md`, row 1.
- `api-design-09`: "Invoke when you're about to: … Change an existing public signature (parameter order, optionality, return type, thrown errors)" (required); `api-design-12`: "… *will any code outside this file depend on the shape of what I'm about to write?* If yes, invoke." (required)
- `refactor-08`: "Invoke when you're about to: Refactor existing code (extract function, inline, rename across multiple files, restructure a module)" (required); `refactor-12`: "… Restructure tests, fixtures, or shared helpers used in more than one place" (required)
- Finding: trigger overlap
- Reason: Renaming a public function across files, reshaping a module's exports or changing a shared helper's signature meets both. Neither sends the case to the other, and `using-97` ranks `before-you-refactor` only against `writing-clean-code` (`using-97-21`).

### error-traps

**error-traps' description is wider than its body.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 2, **Ambiguous trigger: the description is wider than the body.**

> `error-traps-T` says "comparing or calculating with floating-point numbers" and "adding/changing log statements"; the body narrows them to "Compare, sum, or accumulate floating-point numbers" (`error-traps-05`) and "log statements that may fire at high volume" (`error-traps-10`). Whether any float arithmetic or any log call loads the skill depends on which one the reader follows.

**error-traps' trigger matches most production code.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 3, **Ambiguous trigger: matches most production code.**

> `error-traps-04` ("Add or change error-handling around a call that can fail") and `error-traps-07` ("Call a remote process, web service, database, or another machine") cover almost every change to a service, and `error-traps-20` ("If the change touches one of these domains even slightly, **invoke anyway**") widens them further. Whether a call to a local, in-process database counts as a remote call is not stated.

**An assertion on a floating-point result loads both error-traps and testing.**

- Source: `pairs/error-traps-vs-testing-findings.md`, row 1.
- `error-traps-05`: "Invoke when you're about to: … Compare, sum, or accumulate floating-point numbers" (required)
- `testing-03`: "Invoke when you're about to: … Decide what to assert in a test …" (required)
- Finding: trigger overlap
- Reason: An assertion on a floating-point result meets both lists. error-traps' non-triggers do not exclude test code, and testing never mentions floats.

**A large dataset in a process-wide map loads both error-traps and domain-modeling.**

- Source: `pairs/error-traps-vs-domain-findings.md`, row 1.
- `error-traps-08`: "Invoke when you're about to: … Introduce a singleton or any globally-shared mutable state" (required); `error-traps-09`: "… Choose a data structure or algorithm on a path that runs often or on large inputs" (required)
- `domain-10`: "Invoke when you're about to: … Decide whether a chunk of state should live in memory, in a file, in a key-value store, or in a relational database" (required)
- Finding: trigger overlap
- Reason: Keeping a large dataset in a process-wide in-memory map meets all three; neither skill sends it to the other.

**A log call in code under load loads both error-traps and observability.**

- Source: `pairs/error-traps-vs-observability-findings.md`, row 1.
- `error-traps-T`: "… or adding/changing log statements" (trigger); `error-traps-10`: "Invoke when you're about to: … Add or change log statements that may fire at high volume" (required)
- `observability-T`: "… adding tracing, metrics, or structured-log calls …" (trigger); `observability-05`: "Invoke when you're about to: … Add or change `log.info` / `log.warn` / `log.error` calls in code that will run under load" (required)
- Finding: trigger overlap
- Reason: Both claim a log call in code under load, and neither sends it to the other. Only observability has checks for it; error-traps has no logging check (see its own findings). `using-97` maps log statements to both (`using-97-12`, `using-97-14`).

**Replacing a hot path's data structure loads both error-traps and refactor.**

- Source: `pairs/error-traps-vs-refactor-findings.md`, row 1.
- `error-traps-09`: "Invoke when you're about to: … Choose a data structure or algorithm on a path that runs often or on large inputs" (required)
- `refactor-11`: "Invoke when you're about to: … Replace an existing implementation with a 'better' one" (required)
- Finding: trigger overlap
- Reason: Replacing a hot path's data structure for speed meets both lists; neither sends it to the other.

**Fixing a slow path loads both error-traps and debugging.**

- Source: `pairs/error-traps-vs-debugging-findings.md`, row 1.
- `error-traps-09`: "Invoke when you're about to: … Choose a data structure or algorithm on a path that runs often or on large inputs" (required)
- `debugging-05`: "Use for ANY technical issue: … - Performance problems …" (required)
- Finding: trigger overlap
- Reason: Fixing a slow path by changing its data structure meets both. They claim different phases, the investigation and the fix; `using-sp-11` and `using-97-19` put debugging first.

### testing

**What "failing test" covers in testing's trigger is unclear.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 1, **Ambiguous trigger: what "failing test" covers.**

> `testing-T` and `testing-03` load the skill to "Repair a flaky or failing test". Readings: any red test, including one that fails because the production code is wrong and the fix goes there, which makes most bug fixes that a test catches load the skill; or only a change to the test itself. The one exclusion, "Fixing a one-line broken assertion where the intent is unchanged" (`testing-04`), assumes the second reading.

**Scheduling a long-running suite in CI loads both testing and build-tooling.**

- Source: `pairs/testing-vs-build-tooling-findings.md`, row 1.
- `testing-03`: "Invoke when you're about to: … Schedule a long-running suite (soak, perf, cross-platform matrix) …" (required)
- `build-tooling-10`: "Invoke when you're about to: … Change a CI workflow (`.github/workflows/*`, `.gitlab-ci.yml`, Jenkinsfile, etc.)" (required)
- Finding: trigger overlap
- Reason: Putting a soak or performance suite on a nightly or weekend schedule is a CI workflow change. build-tooling excludes only running the existing suite (`build-tooling-17`), and neither skill sends the case to the other.

**Restructuring a shared fixture or test helper loads both testing and refactor.**

- Source: `pairs/testing-vs-refactor-findings.md`, row 1.
- `testing-03`: "Invoke when you're about to: … Name or rename a test method, test class, or test file; Design a fixture, mock, stub, or shared test helper …" (required)
- `refactor-12`: "Invoke when you're about to: … Restructure tests, fixtures, or shared helpers used in more than one place" (required); `refactor-08`: "Invoke when you're about to: Refactor existing code (extract function, inline, rename across multiple files, restructure a module)" (required)
- Finding: trigger overlap
- Reason: Restructuring a shared fixture or helper, or renaming a test file other files use, meets both. Neither skill sends the case to the other, and `using-97-20` ("More specific 97 skill > broader 97 skill") does not say which is more specific.

**Every repair of a failing test loads both testing and debugging.**

- Source: `pairs/testing-vs-debugging-findings.md`, row 1.
- `testing-03`: "Invoke when you're about to: … Repair a flaky or failing test" (required); `testing-T`: "Use when … repairing a flaky or failing test …" (trigger)
- `debugging-05`: "Use for ANY technical issue: - Test failures …" (required); `debugging-T`: "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes" (trigger)
- Finding: trigger overlap
- Reason: Every failing-test repair meets both. testing-discipline does not mention systematic-debugging; `using-97-26` and `using-sp-11` put systematic-debugging first.

### domain

**domain-modeling's description is wider than its body.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 1, **Ambiguous trigger: the description is wider than the body.**

> `domain-T` loads the skill when "introducing a new top-level type" and when "choosing where state lives (in-memory vs persistent)". The body narrows the first to a type "that represents a *thing in the domain*" (`domain-07`) and excludes an "internal-only struct that doesn't represent a domain concept" (`domain-15`); it narrows the second to deciding whether "a chunk of state" goes to memory, a file, a key-value store or a database (`domain-10`). Read from the description, any new class or any new piece of state loads it.

**Adding a database to hold state loads both domain-modeling and build-tooling.**

- Source: `pairs/domain-vs-build-tooling-findings.md`, row 1.
- `domain-09`: "Invoke when you're about to: … Add a new database table or persistent collection" (required); `domain-10`: "… Decide whether a chunk of state should live in memory, in a file, in a key-value store, or in a relational database" (required)
- `build-tooling-12`: "Invoke when you're about to: … Add a new dependency, framework, linter, formatter, or developer tool to the project" (required)
- Finding: trigger overlap
- Reason: Bringing a database such as SQLite into a project to hold state meets both; neither skill sends the case to the other.

**Renaming a domain concept across files loads both domain-modeling and refactor.**

- Source: `pairs/domain-vs-refactor-findings.md`, row 1.
- `domain-08`: "Invoke when you're about to: … Rename an existing domain concept across files" (required)
- `refactor-08`: "Invoke when you're about to: Refactor existing code (extract function, inline, rename across multiple files, restructure a module)" (required)
- Finding: trigger overlap
- Reason: A domain concept renamed across files meets both. Neither sends the case to the other, and `using-97-21` ranks `before-you-refactor` only against `writing-clean-code`.

**Replacing primitives with a domain type in existing code loads both domain-modeling and refactor.**

- Source: `pairs/domain-vs-refactor-findings.md`, row 2.
- `domain-11`: "Invoke when you're about to: … Replace primitive-typed data (`int`, `string`, `Map<int, Map<int, int>>`) with named domain types" (required)
- `refactor-13`: "If you're touching ≥3 lines of existing non-trivial logic to change its **shape** (not its behavior), invoke this skill." (required)
- Finding: trigger overlap
- Reason: Replacing primitives in existing code with a domain type changes its shape, not its behavior, so it meets both; neither skill sends the case to the other.

### observability

**observability's description names only structured log calls.**

- Source: `instructions/observability.md`, "Findings within" bullet 1, **Ambiguous trigger: the description names only structured log calls.**

> `observability-T` says "adding tracing, metrics, or structured-log calls"; the body triggers on any "`log.info` / `log.warn` / `log.error` calls in code that will run under load" (`observability-05`). A free-form log call, the case the Red Flag `observability-36` exists to catch, matches the body but not the description, so whether it loads the skill depends on which one the reader follows.

**Adding a tracer SDK or metrics client loads both observability and build-tooling.**

- Source: `pairs/observability-vs-build-tooling-findings.md`, row 6.
- `observability-06`: "Invoke when you're about to: … Add tracing instrumentation, span creation, or trace-context propagation" (required); `observability-07`: "… Add or change a metric (counter, gauge, histogram), especially one with labels" (required)
- `build-tooling-12`: "Invoke when you're about to: … Add a new dependency, framework, linter, formatter, or developer tool to the project" (required)
- Finding: trigger overlap
- Reason: Adding a tracer SDK or a metrics client to a service meets both. They cover different parts (the adoption review of `build-tooling-104`, and the instrumentation checks), and neither mentions the other for it.

**Converting existing log calls to structured ones loads both observability and refactor.**

- Source: `pairs/observability-vs-refactor-findings.md`, row 1.
- `observability-05`: "Invoke when you're about to: … Add or change `log.info` / `log.warn` / `log.error` calls in code that will run under load" (required)
- `refactor-T`: "Use when about to refactor, restructure, rename across files, or "clean up" existing code" (trigger); `refactor-09`: "Invoke when you're about to: … 'Clean up' code you didn't write" (required)
- Finding: trigger overlap
- Reason: Converting a service's existing free-form log calls to structured ones meets both, and neither mentions the other. refactor's guard against style changes asks for "the actual user-visible benefit" (`refactor-46`); the benefit observability gives is to the operator (queryable logs, `observability-36`), which `refactor-74`'s "user- or maintainability-visible" may or may not cover.

**Adding log calls at service boundaries to find a bug loads both observability and debugging.**

- Source: `pairs/observability-vs-debugging-findings.md`, row 1.
- `observability-08`: "Invoke when you're about to: … Make a diagnosability decision that crosses process boundaries (logging across services, distributed traces, error correlation)" (required); `observability-05`: "… Add or change `log.info` / `log.warn` / `log.error` calls in code that will run under load" (required)
- `debugging-T`: "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes" (trigger); `debugging-17`: "**WHEN system has multiple components (CI → build → signing, API → service → database):** **BEFORE proposing fixes, add diagnostic instrumentation:**" (required); `debugging-18`: "For EACH component boundary: - Log what data enters component - Log what data exits component …" (required)
- Finding: trigger overlap
- Reason: Investigating a bug across services by adding log calls at each boundary meets both, and neither mentions the other. Temporary diagnostics may fall under observability's "Throwaway code" non-trigger (`observability-14`), but `observability-15` invokes it anyway for any observability call added to production code, and its done box then asks the diagnostic lines for an `event` name and the request id (`observability-44`).

### build-tooling

**build-tooling's description leaves out three triggers its body has.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 1, **Ambiguous trigger: the description names fewer situations than the body.**

> `build-tooling-T` lists "build scripts, CI workflows, deploy pipelines, repo setup files, or evaluating a new tool/dependency". The body also invokes on "Add a new repeated manual step to anyone's workflow" (`build-tooling-14`), "Configure a bug tracker, issue template, or defect-triage workflow" (`build-tooling-15`) and "Write or change an installer, a "getting started" page, or a `README` quick-start" (`build-tooling-16`), which the description and using-97's map row (`using-97-15`) never show. "Repo setup files" is not defined.

**Whose repeated steps build-tooling asks to script, and after how many repeats, is unclear. The source labels this both trigger and content.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 2, **Ambiguous trigger and content: whose repetition counts, and when to script it.**

> Step 11 ("Step back when you notice yourself doing the same manual sequence twice — automate it", `build-tooling-77`) and the done box `build-tooling-106` ("No manual sequence you noticed yourself repeating is left un-scripted") speak of the agent's own repetition, which happens in almost every session; the trigger `build-tooling-14` speaks of a step added "to anyone's workflow". Readings: commands the agent repeats while working must become project scripts; or only manual steps in the project's own workflows. The moment also differs: "wrap each in a script the first time you repeat it" (`build-tooling-78`) scripts the second run, "The third time is the moment to script it" (`build-tooling-93`) the third.

**Restructuring a build script or deploy job loads both build-tooling and refactor.**

- Source: `pairs/build-tooling-vs-refactor-findings.md`, row 5.
- `build-tooling-09`: "Invoke when you're about to: … Write or modify a build script, `Makefile`, `package.json` script, `Dockerfile`, or build configuration" (required); `build-tooling-33`: "**The dev team owns the build as code, and refactors it.**" (required); `build-tooling-45`: "**… and refactor the deploy process like code.**" (required)
- `refactor-08`: "Invoke when you're about to: Refactor existing code (extract function, inline, rename across multiple files, restructure a module)" (required); `refactor-13`: "If you're touching ≥3 lines of existing non-trivial logic to change its **shape** (not its behavior), invoke this skill." (required)
- Finding: trigger overlap
- Reason: Restructuring a build script or deploy job meets both: build-tooling calls it code to be refactored, and refactor leaves out only config or data files "where there's no logic to refactor" (`refactor-20`). Neither sends the case to the other.

**Fixing a build or CI failure loads both build-tooling and debugging.**

- Source: `pairs/build-tooling-vs-debugging-findings.md`, row 1.
- `build-tooling-09`: "Invoke when you're about to: … Write or modify a build script, `Makefile`, `package.json` script, `Dockerfile`, or build configuration" (required); `build-tooling-10`: "… Change a CI workflow (`.github/workflows/*`, `.gitlab-ci.yml`, Jenkinsfile, etc.)" (required)
- `debugging-05`: "Use for ANY technical issue: … - Build failures …" (required); `debugging-17`: "**WHEN system has multiple components (CI → build → signing, API → service → database):** **BEFORE proposing fixes, add diagnostic instrumentation:**" (required)
- Finding: trigger overlap
- Reason: Fixing a build or CI failure in the build script or workflow meets both, and so does debugging's own example, which adds `echo` lines to a workflow and a build script. build-tooling leaves out only reading CI output (`build-tooling-18`). `using-sp-11` and `using-97-19` run debugging first; neither skill names the other.

### refactor

**Whether cleaning up the agent's own code loads refactor is unclear.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 1, **Ambiguous trigger: whose code a clean-up covers.**

> `refactor-T` loads the skill to "clean up" existing code; the body's `refactor-09` invokes it to "'Clean up' code you didn't write". Readings: cleaning up code the agent wrote earlier in the same task or session loads the skill, as the description and the Trigger Map row `using-97-08` say; or it does not, as the body says.

**Review feedback that asks for a refactor loads both refactor and recv-review.**

- Source: `pairs/refactor-vs-recv-review-findings.md`, row 1.
- `refactor-T`: "Use when about to refactor, restructure, rename across files, or "clean up" existing code" (trigger); `refactor-08`: "Invoke when you're about to: Refactor existing code (extract function, inline, rename across multiple files, restructure a module)" (required)
- `recv-review-T`: "Use when receiving code review feedback, before implementing suggestions …" (trigger); `recv-review-41`: "2. Then implement in this order: - Blocking issues (breaks, security) - Simple fixes (typos, imports) - Complex fixes (refactoring, logic)" (required)
- Finding: trigger overlap
- Reason: Review feedback that asks for a refactor meets both, and neither skill mentions the other. recv-review decides whether and when to make the change, refactor how; neither says which runs first.

**Rewriting a function because it is wrong loads both refactor and debugging.**

- Source: `pairs/refactor-vs-debugging-findings.md`, row 1.
- `refactor-10`: "Invoke when you're about to: … Rewrite a function or module because the existing one feels ugly, outdated, or wrong" (required); `refactor-14`: "do NOT invoke for … Fixing a one-line bug where the change is obvious and the test exists" (required)
- `debugging-T`: "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes" (trigger); `debugging-05`: "Use for ANY technical issue: - Test failures - Bugs in production …" (required)
- Finding: trigger overlap
- Reason: Rewriting a function because it is wrong, or a bug fix beyond refactor's one-line exclusion that reshapes the code, meets both. Neither skill names the other; `using-97-26` and `using-sp-11` put systematic-debugging first.

### self-review

**self-review's trigger fits any review or summary, and the end of almost any task.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 1, **Ambiguous trigger**

> (`self-review-T`, `-04`, `-08`): the description fires on "summarize work for the user" and "when the user asks for a review or summary". One reading takes any such request, including a review of someone else's pull request or of a spec, or a summary of a read-only investigation. The other limits it to the agent's own change, as the body does ("Be asked by your human partner to review, sanity-check, or hand off the change") and as the non-trigger "writing a summary with no code change" requires. "finish a task" also matches the end of almost any task.

**The moment before a change is reported done or committed loads both self-review and cq-review, with no order.**

- Source: `pairs/self-review-vs-cq-review-findings.md`, row 1.
- `self-review-T`: "Use when about to commit, finish a task, open a PR, summarize work for the user, or when the user asks for a review or summary …" (trigger); `self-review-04`: "Invoke when you're about to: Run `git commit` …; Tell your human partner "I'm done" or "ready for review"; … Be asked by your human partner to review, sanity-check, or hand off the change" (required)
- `cq-review-T`: "… Use after every non-trivial code change, before reporting it done or committing it, … or when the user asks for a code quality review." (trigger); `cq-review-05`: "… after it builds and its tests pass, and before reporting it done or committing it." (required)
- Finding: trigger overlap
- Reason: Both claim the moment before a change is reported done or committed, and a user's request to review the change. Neither says which runs first. code-quality-review's fixes (`cq-review-34`) change the diff that self-review re-reads and scans, so running self-review first leaves its checks stale.

**Handing over or reviewing a spec or plan loads both self-review and plan-review.**

- Source: `pairs/self-review-vs-plan-review-findings.md`, row 1.
- `self-review-T`: "Use when about to commit, finish a task, open a PR, summarize work for the user, or when the user asks for a review or summary …" (trigger); `self-review-04`: "Invoke when you're about to: … Tell your human partner "I'm done" or "ready for review" … Be asked by your human partner to review, sanity-check, or hand off the change" (required)
- `plan-review-T`: "… Use before asking the user to sign off a spec or plan, after any substantial revision of one, or when the user asks to review a spec or plan." (trigger)
- Finding: trigger overlap
- Reason: Asking the user to sign off a finished spec or plan, or being asked to review one, meets both: self-review's description does not limit "a review" to code, and none of its non-triggers (`self-review-06` to `-10`) excludes document work. Its checklist is written for code (build, logs, unsafe-pattern scan), so most of its steps would not apply.

### recv-review

**Whether a reviewer the agent starts itself gives "code review feedback" is unclear.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 3, **Ambiguous trigger and source: a reviewer the agent starts itself.**

> `recv-review-T` loads the skill on "receiving code review feedback", and "Source-Specific Handling" knows two sources, the human partner and external reviewers. A fresh-context subagent the agent starts as part of its own workflow, as `code-quality-review` does, fits neither clearly. Readings: its report is external feedback, to "be skeptical" of (`-34`) and push back on because the reviewer "lacks full context" (`-45`), which it does by design; or it is part of the agent's own work and the skill does not load (see `recv-review-vs-cq-review-findings.md`, rows 1, 5 and 6).

**A review comment that reports a bug loads both recv-review and debugging.**

- Source: `pairs/recv-review-vs-debugging-findings.md`, row 1.
- `recv-review-T`: "Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation" (trigger)
- `debugging-T`: "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes" (trigger); `debugging-05`: "Use for ANY technical issue: - Test failures - Bugs in production - Unexpected behavior - Performance problems - Build failures - Integration issues" (required)
- Finding: trigger overlap
- Reason: A review comment that reports a bug or a failing test meets both. Neither names the other. `using-sp-09` runs process skills first but orders none of them before another; `using-sp-11` sends a request worded "Fix this bug" to systematic-debugging first.

**Acting on the code-quality reviewer's report is also recv-review's situation.**

- Source: `pairs/recv-review-vs-cq-review-findings.md`, row 1.
- `recv-review-T`: "Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation" (trigger)
- `cq-review-T`: "Review a finished code change against the repository's design-guidance document (coding-quality.md) with a fresh-context reviewer, then fix what has one correct resolution. …" (trigger); `cq-review-33`: "Triage every finding" (required)
- Finding: trigger overlap
- Reason: Steps 3 to 5 of code-quality-review receive a reviewer's report and act on it, which is recv-review's situation. Neither names the other, and they give different rules for that step (rows 2 to 7).

### debugging

**debugging's trigger matches almost any task, including its own failing test.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 1, **Ambiguous trigger**

> (`debugging-T`, `debugging-05`): "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes" matches almost any task, since any surprising tool output is "unexpected behavior". "Test failure" is not limited to unexpected ones, so read literally it also fires on the failing test the skill itself requires before a fix (`debugging-44`, "Create Failing Test Case") and on a TDD red step. The body adds "Performance problems", "Build failures" and "Integration issues", which the description, the text read when deciding whether to load the skill, does not name.

### cq-review

**Whether each listed kind of change is non-trivial on its own is unclear.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 1, **Ambiguous trigger: whether each listed change is non-trivial by itself.**

> `cq-review-07` defines a non-trivial change as one that "creates, splits, merges, moves, or redefines a responsibility" and goes on, "That includes a change that:", followed by the bullets `cq-review-08` to `-13`. Readings: each bullet is enough on its own, so a small feature or any test rewrite triggers the review; or the bullets are examples of the responsibility test, so a feature added inside an existing responsibility, or a rewritten test, triggers it only if it changes a responsibility. This list takes the first reading.

### plan-review

**plan-review does not define a substantial revision, or say whether the trigger holds during execution.**

- Source: `instructions/plan-review.md`, "Findings within" bullet 6, **Ambiguous trigger: "substantial revision", and in which phase.**

> `plan-review-T`: "Use … after any substantial revision of one". The skill does not say what makes a revision substantial (a changed decision or scope, or any change beyond wording), nor whether the trigger holds while a plan is being executed, when `PLANS.md` has the agent update the plan as decisions change (`PLANS-21`) and files plan-review under planning-time gates (`PLANS-80`).

**using-97 sends a request to review a spec or plan to self-review, and has no row for plan-review.**

- Source: `pairs/plan-review-vs-using-97-findings.md`, row 1.
- `plan-review-T`: "… Use before asking the user to sign off a spec or plan, after any substantial revision of one, or when the user asks to review a spec or plan." (trigger)
- `using-97-11`: `pre-commit-self-review` — "About to commit, finish a task, open a PR, summarize work, or when asked for a review or hand-off" (required); `using-97-03`: "This rule is not negotiable: even a 1% match means invoke." (required)
- Finding: trigger overlap
- Reason: A user's request to review a spec or plan is "asked for a review", and the map, which fires on the user's words (`using-97-04`), sends it to `pre-commit-self-review`, whose checklist is written for code (see `self-review-vs-plan-review-findings.md`, row 1). Handing a finished spec or plan over for sign-off is also close to "finish a task" and "hand-off". The map has no row for plan-review.

**Reviewing a spec matches using-97's row for a skill that is not installed.**

- Source: `pairs/plan-review-vs-using-97-findings.md`, row 2.
- `plan-review-T` (as row 1); `plan-review-15`: "Holes: undefined or underdefined cases." (required); `plan-review-32`: "Needs your decision: the question, the options, and a recommendation." (required)
  - (row 1) `plan-review-T`: "… Use before asking the user to sign off a spec or plan, after any substantial revision of one, or when the user asks to review a spec or plan." (trigger)
- `using-97-17`: `working-with-users-and-team` — "Gathering or interpreting requirements, estimating effort, or communicating with stakeholders about what to build" (required)
- Finding: trigger overlap
- Reason: Reviewing a spec for undefined cases and putting open questions about the feature to the user is interpreting requirements and telling a stakeholder about what to build. `working-with-users-and-team` is not one of the fifteen skills in this study, so here the row names a skill that cannot be loaded.

### using-97

**using-97 maps log statements to two skills and does not say which wins.**

- Source: `instructions/using-97.md`, "Findings within" bullet 1, **Ambiguous trigger: log statements are claimed by two rows.**

> `using-97-12` sends "adding/changing log statements" to `error-and-correctness-traps`; `using-97-14` sends "adding tracing, metrics, or structured-log calls" to `observability`. A new structured log call matches both. `using-97-20` and `using-97-38` ("more specific wins. Invoke that one.") are meant to settle such ties, but nothing says which of the two is more specific; `using-97-21` and `-22` settle only writing-clean-code's ties.

**using-97's trigger matches almost any task.**

- Source: `instructions/using-97.md`, "Findings within" bullet 9, **Ambiguous trigger: matches almost any task.**

> `using-97-T`: "Use when starting any coding task". That suits a bootstrap, but "coding task" is not defined (a question about code, a review, a planning conversation), and "starting" leaves open whether the skill loads when a conversation turns to code partway through.

**Both bootstraps claim the start of every coding task.**

- Source: `pairs/using-97-vs-using-sp-findings.md`, row 1.
- `using-97-T`: "Use when starting any coding task — establishes the 97 trigger map so principles fire when relevant" (trigger)
- `using-sp-T`: "Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions" (trigger)
- Finding: trigger overlap
- Reason: Every coding task starts in a conversation, so both claim its start. Both are bootstraps meant to load side by side for different packs, but neither names the other, so the agent gets two sets of invocation rules for the same moment. The only reach across is `using-97-19`'s "Whatever they live under (`superpowers/`, …)".

### using-sp

**using-sp's trigger matches every conversation, subagents included.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 11, **Ambiguous trigger: every conversation, subagents included.**

> `using-sp-T`: "Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions". It matches every conversation, by design for a bootstrap, so it cannot tell a task it serves from one it does not. It does not exclude subagents, who load it only to be told in the body to ignore it (`-01`); and on Muse the skill arrives through a session-start hook and must not be loaded again (`-79`), so the trigger does not apply there.

**A request to build a feature: using-sp sends it to brainstorming, CLAUDE to its planning flow.**

- Source: `pairs/using-sp-vs-CLAUDE-findings.md`, row 6.
- `using-sp-05`: "**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first." (required); `using-sp-10`: ""Let's build X" → superpowers:brainstorming first, then implementation skills." (required)
- `CLAUDE-01`: "Use this flow when the user explicitly wants to plan a new feature together." (required); `CLAUDE-02`: "When a request would add a substantial feature or change how the system is structured, offer this flow before writing any code, even if the user did not ask to plan; if they decline, implement directly." (required)
- Finding: trigger overlap
- Reason: Both claim a request to build a feature, and the planning of one: CLAUDE with its planning flow (spec, `plan-review`, sign-off, execution plan), using-sp with brainstorming first. Neither says how they combine: brainstorming before the offer, or as the flow's step 2, "Refine the spec with the user" (`CLAUDE-04`); using-sp does not say whether CLAUDE's flow is "plan mode". brainstorming is not in this set, so here using-sp's two rows point to nothing.

### Documents (reported only)

#### CLAUDE.md

**CLAUDE does not define "substantial".**

- Source: `instructions/claude-md.md`, "Findings within" bullet 7, **Ambiguous trigger: "substantial".**

> The planning flow is offered when "a request would add a substantial feature or change how the system is structured" (`CLAUDE-02`), the architecture map is read "before planning substantial work" (`CLAUDE-17`), and `doc-update` runs when "a new substantial feature changes module boundaries, concepts, or assumptions" (`CLAUDE-21`). The document defines "non-trivial" for code changes (`CLAUDE-32`) but not "substantial". Readings: measured by size, such as work that needs several milestones, so a small feature is implemented directly; or by kind, any new capability a user would notice, which offers the planning flow for nearly every feature request.

**CLAUDE's "unfamiliar area" covers nearly every task, or cannot be told.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 8, **Ambiguous trigger: "an unfamiliar area".**

> `CLAUDE-17` has the map read before "working in an unfamiliar area". Readings: unfamiliar to the agent in this session, which at the start of a session is every area and makes the map a read before almost any task; or an area the agent has not worked in before, which an agent with no memory across sessions cannot tell.

**CLAUDE does not say which models count as top-tier.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 9, **Ambiguous trigger: when the orchestration posture applies.**

> It applies only when "the session itself runs on a top-tier model (Fable-class)" (the condition of `CLAUDE-66` to `-77`). Readings: only models of the Fable family; or any model at the top of its maker's range. The section gives no other test, so an agent on another strong model cannot tell whether `CLAUDE-67`'s "Delegate to a subagent any task that is …" binds it.

#### coding-quality.md

**coding-quality's scope sentence can mean the application or the piece of code.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 10, **Ambiguous trigger: what the scope sentence covers.**

> `-01`: the rules "are for writing object-oriented layered systems. When coding other types of applications, such as scripts, data pipelines, framework glue, or codebases built around functional or data-oriented patterns, adjust them." Readings: the scope is the application, so every part of an object-oriented layered app, its glue code and scripts included, follows the rules in full; or the scope is the piece of code, so glue or a script inside such an app is adjusted. The sentence also does not say whether the sections that are not about object-oriented design, Comments and Test reliability, are among the rules to adjust, or how far "adjust" goes.

## Ambiguous content

115 "Findings within" bullets: instructions a careful reader could follow in two ways. Each bullet names its readings. The "what to do when a step cannot be met" finding appears in five skills and is grouped once, under api-design.

### clean-code

**When to try deleting a line: only when code misbehaves, or on every hunk.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 5, **Ambiguous content: when to try deleting a line.**

> `clean-code-15` ties it to code that misbehaves ("The reflex when code misbehaves is to add … Try the opposite — delete a line and see what breaks"). The check `clean-code-17` asks for it on every hunk ("you tried deleting at least one line you initially wrote on this hunk"). Readings: only when the code misbehaves, or always.

**How long a function may be: ten lines or twenty-four.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 6, **Ambiguous content: how long a function may be.**

> `clean-code-18` ("chunks — a single line up to under ten") speaks of sections to reason about; `clean-code-68` says methods of "five to ten lines, even when that feels extreme"; `clean-code-82` gives "the 24-line cognitive limit"; `clean-code-121` says "avoid hundred-line blocks". A reader can take the limit as ten lines or as twenty-four.

**Which reasons excuse a primitive parameter, and where they are recorded.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 7, **Ambiguous content: which reasons excuse a primitive parameter.**

> `clean-code-23` lists "measured perf, language limitation, deferred to a tracked issue", which reads either as the full list or as examples; `clean-code-64` says only "or there's a named reason recorded". "Named" in one and "recorded" in the other also differ, and neither says where the reason is recorded.

**Which duplication is allowed: for measured performance only, or for any recorded reason.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 8, **Ambiguous content: what duplication is allowed.**

> `clean-code-44` covers "data, logic, and process" and names one exception ("Occasional duplication for a measured performance reason is fine; speculative duplication is not"). The checks `clean-code-45` and `clean-code-65` cover only a "business rule" and accept any "named reason" or "recorded reason". Readings: only measured performance justifies a copy, or any recorded reason does. `clean-code-54` rejects the thought "extracting feels premature" but states only consequences, so whether a second copy must be extracted is also open.

**A comment can pass one of the two comment tests and fail the other.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 9, **Ambiguous content: two tests for a comment.**

> `clean-code-42` requires that "every comment in the hunk explains *why*, not *what*"; `clean-code-36` and `clean-code-63` require that it "says something the code cannot say". A comment stating a fact the code cannot show but that is not a reason (a unit, an outside constraint) passes the second test and fails the first.

**Whether the naming rule covers local variables.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 10, **Ambiguous content: which names the naming rule covers.**

> The trigger `clean-code-03` is "Name a new entity that other code will reference", and `clean-code-12` excludes "renaming a single local variable in one function". The rule and checks cover every name: `clean-code-34` ("no name relies on local context"), `clean-code-35` ("every new name"), `clean-code-61` ("No new name in the diff"). Whether a local variable's name must read correctly "with the surrounding lines hidden" is not settled.

### api-design

**Which "internal" code api-design's rules cover.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 4, **Ambiguous content: which "internal" code the rules cover.**

> `api-design-56` answers "It's an internal API — the rules don't apply" with "The rules apply", while the non-triggers exclude "a private/local function whose only callers live in the same file" (`api-design-13`) and "an internal helper called only from one place" (`api-design-18`). Readings: "internal" means non-exported code used across files (consistent with `api-design-12`), or any internal code (which the non-triggers then contradict).

**When a step cannot be met: stop and ask the user, or start over without asking (the same finding in five skills).**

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

**The same api-design rule appears at two strengths.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 6, **Ambiguous content: the same rule at two strengths.**

> `api-design-34` "**Prefer** domain-specific types to primitives" (recommended) against the done box `api-design-67` "No public parameter is a primitive where a domain type would close a class of bugs" (required); `api-design-24` "Where you can, eliminate the error condition" (recommended) against `api-design-94` "Design APIs so error conditions cannot arise" and the Red Flag `api-design-55` (required); `api-design-93` "prefer fewer / more-powerful methods" (recommended) against the Red Flag `api-design-58` "Make the module deep" (required). Readings: a preference the agent may weigh, or a requirement the done checklist and Red Flags enforce.

**Fewer, deeper methods or more, precise words.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 7, **Ambiguous content: fewer methods or more words.**

> `api-design-93` and `api-design-58` ask for "fewer, more-powerful methods"; `api-design-40` splits a meaning-flipping flag into "two well-named methods, or a small composable vocabulary", and `principles.md` (97/19) says "Vocabularies prefer many small precise words over one overloaded one". For a method with a mode flag, one reading keeps a single deeper method, the other splits it.

**Whether a runtime state check satisfies the state rule.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 8, **Ambiguous content: whether a runtime guard satisfies the state rule.**

> `api-design-37` allows "check the current state at the start of every operation that depends on it" as an alternative to state types, but `api-design-38` says "Method signatures should reflect what's actually callable" and the done box `api-design-65` wants common mistakes "awkward or impossible at the type level". A guard leaves every method callable in every state. Readings: guards are enough, or state types are required.

**Whether a sketched caller test is enough.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 9, **Ambiguous content: whether a caller test must exist.**

> `api-design-41` ("write tests of *code that calls* your API") and `api-design-53` ("Write a test of a *caller* before you decide what to seal") ask for a test; the done box `api-design-70` accepts "You wrote (or sketched) a test of a *caller*". Readings: a sketch is enough, or a real test must be written.

**Which reasons justify a conditional on type tags.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 10, **Ambiguous content: which reasons justify a type-tag conditional.**

> `api-design-45` and the done box `api-design-71` let a conditional stand when it is "genuinely simpler" and the reason is named; the Red Flag `api-design-54` rejects "it's only three cases" and restarts the decisions. A small, closed set of cases is the usual reason a conditional is simpler, so the reader cannot tell which reasons count.

**What the Hyrum's Law row asks.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 11, **Ambiguous content: the Hyrum's Law row.**

> `api-design-63` rebuts "internals can change freely" with "Reason about the new API as if its current observable behavior were private." Readings: keep observable behavior to a minimum, as if it had to stay hidden; or treat every observable behavior as part of the contract, which is what the rebuttal needs but which "private" does not say. `principles.md` repeats the wording.

### error-traps

**Whether the production-resilience checks apply outside production.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 5, **Ambiguous content: whether the production-resilience checks apply outside production.**

> `error-traps-52` says only that "These checks matter most in production code", while the done boxes `error-traps-96` to `-100` require "every remote call has an explicit timeout", breakers, bulkheads, bounded queues and fail-fast with no scope. Code that is neither production nor on the excluded list, such as a CLI or a batch job, can be read either way.

**Whether telling the user about unexplained "magic" is enough.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 6, **Ambiguous content: what to do about unexplained "magic".**

> The heading `error-traps-30` says "**Don't rely on unexplained magic.**", but its body `error-traps-31` allows relying on it once it is surfaced "in your summary to the user before shipping". The Red Flag `error-traps-67` asks to "Find the person who knows or document it now", and the done box `error-traps-84` asks for "a named owner or a documented restart path". Readings: telling the user is enough; or the change is not done until an owner or a restart path is recorded. `error-traps-108` widens "magic" to "the framework behavior the agent has not actually confirmed", which would put every unverified assumption in the summary.

**Whether logging an error and continuing counts as swallowing it.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 7, **Ambiguous content: whether logging and continuing counts as swallowing.**

> `error-traps-66` accepts "Log, rethrow, or surface the error — never swallow", and the done box `error-traps-83` asks only for "no empty catches". `error-traps-27` rejects a wrapper that "swallows every exception and returns `null`", and `error-traps-104` asks to "expose every potentially-erroneous condition in your interfaces, so callers can't forget". A catch that logs and returns a default passes the first two and fails the last two.

**Whether to retry a call the server cannot take twice.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 8, **Ambiguous content: retrying against a server that is not idempotent.**

> `error-traps-43` says "idempotency on the server side is what makes retry safe at all" and the Red Flag `error-traps-71` says "require idempotency on the server"; the done box `error-traps-91` asks only for "backoff, jitter, and a ceiling". Readings: do not retry a call the server cannot take twice; or retry it with backoff.

**Whether the loop rule covers any loop or only hot loops.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 9, **Ambiguous content: any loop or only hot loops.**

> The heading of `error-traps-46` is "**Don't recompute invariants inside loops.**"; its body, the Red Flag `error-traps-73` and the done box `error-traps-93` say "hot loops". "Hot" is not defined.

**Whether a data-structure choice must be measured.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 10, **Ambiguous content: whether a data-structure choice must be measured.**

> `error-traps-45` and the done box `error-traps-92` ask only that the structure match the access pattern; the Red Flag `error-traps-74` adds "confirm with measurement", and `error-traps-94` requires "perf claims are measured, not reasoned". `error-traps-116` then allows the "bad" algorithm when "n is bounded and tiny", the reasoning `error-traps-74` rejects ("n won't get that big"), with no bound on "tiny".

**What justifies a singleton.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 11, **Ambiguous content: what justifies a singleton.**

> `SKILL.md` allows one "If you genuinely need one instance" (`error-traps-50`); `principles.md` restricts it to "classes that genuinely cannot be instantiated more than once" (`error-traps-114`); the done box asks that it be "justified, narrowly scoped" (`error-traps-95`). Needing one instance and being unable to have two are different bars.

**Which downstreams are "critical".**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 12, **Ambiguous content: which downstreams are "critical".**

> `error-traps-56` and the done box `error-traps-97` require a circuit breaker for "critical downstreams" without defining the word; the Red Flag `error-traps-77` applies it to any downstream that is "flaky".

### testing

**Which steps a test repair runs.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 2, **Ambiguous content: which steps a repair runs.**

> The checklist is for a new test (`testing-06`: "Run every step in order when writing a new test"); "Writing or repairing a test: the steps" adds its six steps "in addition to the checklist above" (the section that opens with `testing-31`). Readings: a repair runs both lists, including the done box's deliberate bug and customer-safe data; or it runs only the second list, whose step 6 (`testing-44` to `testing-47`) is written for repairs.

**How a test must be seen failing.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 3, **Ambiguous content: how a test must be seen failing.**

> Step 3 of the second list gives two ways: "Write the test first where you can" (`testing-37`) and, for existing code, "break the specific behavior the test names" (`testing-38`). The checklist (`testing-18`) and the done box (`testing-67`) accept one: "by introducing a deliberate bug on a private branch and reading the failure message". Readings: a test written first and seen failing is done; or every test also needs the deliberate bug. "On a private branch" can mean a git branch or, as `principles.md` puts it (`testing-82`), any "private copy of the production code".

**Long test setup: hide it in a helper or reshape the production code.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 5, **Ambiguous content: long setup, hide it or reshape the code.**

> `testing-16`: "Hide trivia behind named helpers (Extract Method) so the reader sees the scenario, not the scaffolding", and `testing-87` lists "extract setup into a named fixture or factory function" as a fix. `testing-58`: "If the setup dwarfs the body, reshape the production code. Do not mock harder", and `testing-85`: "if the test setup is longer than the test body … stop — reshape the production code". Readings: move the long setup into a named helper, after which it no longer dwarfs the body; or treat it as design pressure and change the production code.

**Concrete pairs only, or a full postcondition too.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 6, **Ambiguous content: concrete pairs or a full postcondition.**

> `testing-12` ("Use concrete examples.", required) and the Red Flag `testing-50` ("Use a concrete input/output pair so the only correct answer is the one in the assertion") read as a rule; the same step then only prefers a pair (`testing-13`: "Prefer a concrete example pair") over the full postcondition "as a generic checker". Readings: a complete property check (sorted and a permutation of the input) is allowed but less preferred; or only concrete pairs pass, which the done box's "a reader can check it by eye in under thirty seconds" (`testing-63`) supports.

**What the QA step asks when the agent cannot reach QA.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 7, **Ambiguous content: QA collaboration inside a rigid checklist.**

> Step 6 is one of the steps to run in order for every new test (`testing-06`): "If your project has QA, share testing ideas with them *before* coding starts" (`testing-26`), accept their acceptance tests (`testing-27`) and "respond with implementation notes" (`testing-28`). Readings: the agent must reach QA, which it usually cannot, and so stops under `testing-02` ("If you can't satisfy a step, stop and tell the user what's blocking you"); or the step is met by telling the user, or lapses once coding has started.

**What step 7 asks when no off-hours profile exists.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 8, **Ambiguous content: what step 7 asks when no off-hours profile exists.**

> `testing-30`: "Split the suite: a small mandatory profile on commit, the heavy profiles overnight, the multi-day matrices on weekends"; done box `testing-68`: the slow test "is scheduled in an off-hours profile". Readings: add the new slow test to an existing nightly profile; or create the profiles, a CI change the skill gives no steps for. Under the second, "Do not commit until step 7 is satisfied" (`testing-07`) blocks the commit until the CI change is made.

*Bullet 9, "what to do when a step cannot be met", is grouped under api-design above.*

**How far the customer-safe text rule reaches.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 10, **Ambiguous content: how far the customer-safe rule reaches.**

> `testing-71` (`principles.md`): "any text you write into code (test data, comments, log messages, dialog strings, sample database rows) should be evaluated as if it will appear in front of the most conservative customer you have." Readings: it binds test data only, the skill's scope (`testing-19`, `testing-66`); or every string the agent writes, including production log lines and comments, although the skill loads only for test work.

### domain

**Whether files and key-value stores count as a database.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 3, **Ambiguous content: files and key-value stores.**

> `domain-10` asks whether state should live "in memory, in a file, in a key-value store, or in a relational database", and `domain-67` leaves "room for non-relational stores when the access pattern genuinely doesn't fit"; the rule `domain-34` chooses only between "a database" and "an in-memory structure". Readings: a file or key-value store counts as a database for the rule; or it is a third option the rule does not cover.

**How many alternative shapes to sketch.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 4, **Ambiguous content: how many alternative shapes.**

> `domain-30`: "Sketch two or three alternatives before committing"; the done box `domain-56`: "You sketched at least one alternative shape and rejected it for a stated reason." Readings: two or three candidates counting the chosen one, which one rejected alternative satisfies; or two or three besides it, which the done box does not check.

**Whether decisions 6 and 7 come before the methods.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 5, **Ambiguous content: whether decisions 6 and 7 come before the methods.**

> `domain-22` says "Run every decision in order" and `domain-23` "Do not write the type's methods until decision 5 is settled"; decision 7 (`domain-39`: "If you find a parallel concept already exists under a different name, stop and unify before adding a third") can stop the new type altogether. Readings: methods may be written once decision 5 is settled, with 6 and 7 after; or all seven decisions come first, which leaves `domain-23` with nothing to add.

**What may justify mutability.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 6, **Ambiguous content: what may justify mutability.**

> `domain-32` opens with "**Default to immutable value types**" and goes on "Unless the concept *intrinsically* has identity and lifetime …, prefer value types"; `domain-45` ("reach for mutability only when the concept inherently has identity over time") and the done box `domain-57` ("Mutability is a deliberate choice (this concept has identity)") name identity as the only reason. Readings: identity is the only allowed reason; or "prefer" leaves room for others, such as performance.

**Whether a business rule used in one place becomes a method.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 7, **Ambiguous content: a business rule used in one place.**

> Decision 2 says "Make implicit relationships explicit as types or methods" (`domain-26`) and prefers `trader.canView(portfolio)` to a map lookup (`domain-27`); the Red Flag `domain-49` makes a rule a domain method only "If the same `if` recurs across the codebase". Readings: a rule used once may stay an inline `if`; or any rule between domain concepts becomes a method.

*Bullet 8, "what to do when a decision cannot be met", is grouped under api-design above.*

**Whether rules found only in `principles.md` bind.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 10, **Ambiguous content: whether `principles.md` binds.**

> `SKILL.md` points to `principles.md` only for "long-form distillations, citations, and source links" (`domain-61`), and `principles.md` calls itself "the on-demand reference for when a deeper cut is needed". Yet it holds rules `SKILL.md` lacks, worded as binding: `domain-76` ("non-negotiable — fallible code returns `Result`, partial code returns `Option`") and `domain-73` (the raw constructor "is private or unavailable"). `SKILL.md` never mentions `Result` or `Option`. Readings: these bind only an agent that opens `principles.md`; or they bind whenever the skill applies.

### observability

**Whether edited log calls must meet the checks for new ones.**

- Source: `instructions/observability.md`, "Findings within" bullet 2, **Ambiguous content: changed log calls.**

> `observability-05` triggers on "Add or change" log calls; the done box `observability-44` checks "every new log call". Readings: an existing log call the change edits must be structured and carry the request id; or only added calls must.

**What the early-stage relaxation drops.**

- Source: `instructions/observability.md`, "Findings within" bullet 4, **Ambiguous content: what the early-stage relaxation drops.**

> `observability-03` names "structured-logging, tracing, and SLO discipline"; the skill has no SLO check, and metrics with their cardinality rule (`observability-28` to `-30`) are not named. Readings: "SLO discipline" means the four-signals check (`observability-31` to `-34`), so all metric work is premature in an MVP; or it names something the skill does not contain, and the metric checks still apply.

**Whether log calls made outside a request need a request id.**

- Source: `instructions/observability.md`, "Findings within" bullet 5, **Ambiguous content: log calls made outside a request.**

> The Logs check and the Red Flag put the request id on "every log line emitted while handling the request" (`observability-21`) and "every log line for the request" (`observability-42`); the done box asks that "every new log call … includes the request id" (`observability-44`). Readings: only calls made while handling a request; or every new call, so a background job's or startup code's log lines need an id too.

**Whether a trace id can stand in for the request id.**

- Source: `instructions/observability.md`, "Findings within" bullet 6, **Ambiguous content: a trace id in place of the request id.**

> `principles.md` asks for "a `request_id` (or `trace_id`) for correlation" (`observability-50`); `SKILL.md` asks for "the request id" (`observability-44`) and rejects leaving it to the trace (`observability-42`). Readings: a log line that carries the trace id and no request id passes; or it fails.

**All four signals, or a noted gap.**

- Source: `instructions/observability.md`, "Findings within" bullet 7, **Ambiguous content: all four signals or a noted gap.**

> `observability-33` and the done box `observability-47` accept that a missing signal is noted ("or you have noted the gap"); the Red Flag `observability-41` says "Wire at least the four signals for production service code". Readings: noting the gap closes the check; or all four must be wired. `observability-34` ("Not every codebase needs all four") leaves open which code outside "service code" is exempt besides a CLI.

### build-tooling

*Bullet 2, "Ambiguous trigger and content: whose repetition counts, and when to script it", is under Ambiguous trigger.*

**Which done boxes a change must meet.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 5, **Ambiguous content: which done boxes a change must meet.**

> The done list opens "A change to build/CI/deploy/tooling is done when **all** of the following are true" and conditions only two boxes (`build-tooling-104`, `-107`). Read literally, adding a formatter needs a non-production deploy path (`build-tooling-103`), a coverage floor enforced by the build (`-105`), and a bug-tracker query and issue template (`-108`), and a library with nothing to deploy can never meet `-103`. Readings: every box binds every change; or only the boxes the change bears on, which the skill does not say.

*Bullet 6, "what to do when a step cannot be met", is grouped under api-design above.*

**Which tools go behind an internal interface.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 7, **Ambiguous content: which tools go behind an internal interface.**

> Step 5 says "isolate each external tool behind an internal interface" with no exception (`build-tooling-54`; `principles.md`: "every external tool gets an interface so the next person can swap it", `-118`); the done box accepts "a stated reason that isolation is not warranted" (`build-tooling-104`). The tools in scope include linters, formatters, test runners and build systems (`build-tooling-12`, `-51`), which application code never calls. Readings: only libraries the code calls are wrapped and other tools get a stated reason; or every adopted tool needs an interface or a written exemption.

**The commit rules appear at two strengths.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 8, **Ambiguous content: the commit rules at two strengths.**

> Step 1 says each commit "should" isolate one logical change, explain the *why* and not break the build (`build-tooling-30` to `-32`). The Red Flag calls one change per commit with an intent-naming message "the contract" (`-94`), the done box requires a message "that explains the why" (`-100`), and `principles.md` says "never commit code that breaks the build" (`-140`) but asks of the message only "at minimum *what*, ideally also *why*" (`-139`). Readings: the why is required; or it is ideal and a message that says what changed passes.

**Whether building once has exceptions.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 9, **Ambiguous content: exceptions to building once.**

> `SKILL.md` states the one-artifact rule with no exception (`build-tooling-40`, done box `-102`); `principles.md` allows "Two narrow exceptions … significantly different resource constraints across targets … and a legacy build too tangled to fix in this iteration (move incrementally)" (`build-tooling-135`) and words the rule itself with "should" (`-131`, `-132`). Readings: a tangled legacy build may keep per-environment builds for now; or the done box fails it.

**Where environment configuration is versioned.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 10, **Ambiguous content: where environment configuration is versioned.**

> `build-tooling-28` and `-141` put "everything the project needs" into version control, `-141` meaning everything needed "to set up on a fresh machine"; `-152` keeps per-deploy values "never in source", `-154` rejects "config files committed to the repo with environment-specific overrides loaded by name", and `-136` says "Version environment configuration separately from code" without saying where. Readings: per-environment configuration lives under version control somewhere outside the repository; or it stays in the environment, unversioned.

**Whether editing a deployed service's configuration in its platform is allowed.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 11, **Ambiguous content: editing a deployed service's configuration.**

> The non-trigger `build-tooling-22` excludes "Editing a deployed service's runtime configuration through the platform's normal config interface". Against it, `-136` asks for environment configuration to be versioned, the Red Flag `-99` says UI tweaks to a pipeline "bypass review and produce config drift", and `principles.md` under 12F/V names a Red Flag "I'll edit the deployed config in place". Readings: a configuration change made in the platform's UI is fine and needs no skill; or it is unversioned drift the skill rejects.

### refactor

**Whether a refactor may change behavior.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 2, **Ambiguous content: whether a refactor may change behavior.**

> `refactor-13` triggers on changes to "**shape** (not its behavior)", and `refactor-51` reads any failing test as "the refactor changed behavior". But `refactor-10` and `refactor-11` trigger on rewriting code that "feels … wrong" and on replacing an implementation with a "better" one, and the done box `refactor-61` asks that "Any new behavior or new edge case has a new test". Readings: behavior stays the same, and new behavior belongs to a separate change; or behavior may change, provided each new behavior gets a test. Under the second reading an edit that changes both shape and behavior loads the skill; under the first, `refactor-13` leaves it out.

**Commits and branches when the user runs git.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 4, **Ambiguous content: commits and branches where the user runs git.**

> `refactor-34` ("many small commits"), `refactor-40` ("Can you commit incrementally?") and `refactor-64` ("Each commit on the branch keeps the tests green") speak of git commits, while `principles.md` asks for "many small changes … so each step is verifiable and revertable" (`refactor-71`). On branches, `refactor-41` says "You should never refactor directly on a shared branch" (strength unclear) and `refactor-83` that "your refactor lives on a branch". Readings: the agent commits each step on a branch of its own, creating one if needed, even in a harness where it commits only when asked (or stops under `refactor-07`); or small verified steps are enough, and only a shared branch is ruled out.

**What "pass on `main`" asks.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 5, **Ambiguous content: "pass on `main`".**

> `refactor-27`: "Confirm they pass on `main` before you change anything." Readings: check out `main` and run the tests there; or run them on the current branch before the first edit. The first cannot be done where the default branch has another name, and tests the wrong code when the refactor builds on work not yet merged.

**The Boy Scout rule as a duty or as a limit.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 9, **Ambiguous content: the Boy Scout rule as a duty or a limit.**

> `principles.md`: "Every time you check a module out, leave it slightly cleaner than you found it: improve one variable name, split one long function, …" (`refactor-75`, required). `SKILL.md` uses the rule only as a limit, "Bounded improvement only. Write the rest down for later" (`refactor-48`, `refactor-49`), and so does the agent application (`refactor-76`). Readings: one small improvement beyond the goal in every module touched, in any task; or only a cap on how far a refactor goes. Under the first, the improvement lies outside the goal sentence (`refactor-29`) and makes the change need "and also" (`refactor-66`).

*Bullet 10, "what to do when a step or box cannot be met", is grouped under api-design above.*

**What step 2 asks when the code being restructured is test code.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 11, **Ambiguous content: step 2 when the code being restructured is test code.**

> `refactor-12` brings in restructuring "tests, fixtures, or shared helpers used in more than one place"; step 2 asks for "the tests that already cover it" (`refactor-25`) and, if there are none, "a characterization test that pins down current behavior" (`refactor-28`). Readings: the tests that use the helper are its protection and must pass unchanged before and after; or the helper needs tests of its own first.

### self-review

**Whether a one-line logic fix is skipped or reviewed.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 3, **Ambiguous content**

> (`self-review-07` against `-11`): "Single-line fixes — typo, comment, formatter-only change — where there is no review surface" against "If the change is small but introduces real logic, **invoke anyway**". A one-line logic fix, such as an off-by-one, is a single-line fix if the dash list gives examples (skip), and a small change with real logic if the list is the whole category (invoke).

**What "the commit is two commits" asks when the user makes the commits.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 4, **Ambiguous content**

> (`self-review-31`, `-61`, with `-05`): "the commit is two commits. Split it." Where "commits are usually initiated by the user, not the agent" (`-05`), this can mean making two commits or telling the user the change is two. The done box "The commit (or summary) can be described in one sentence with no "and also."" read literally means a task the user scoped with two parts can never be handed back in one summary; read as "the commit, or the summary when there is no commit", it binds only the change.

**Whether throwing away speculative work needs the user's agreement.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 5, **Ambiguous content**

> (`self-review-32`, `-51`): "throw the speculative parts away and re-scope" can mean discarding uncommitted work on the agent's own judgment, or, under the Overview's "If you can't satisfy a step, fix it or call it out in your summary to the user" (`-03`), naming the speculative parts to the user. The skill does not say whether discarding work needs the user's agreement.

**Whether every unit needs a header comment and why-comments.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 6, **Ambiguous content**

> (`self-review-39`, `-40`, `-55`): the comment rules say "should" inside a checklist the skill calls rigid, and the Red Flag answer to "The code is obvious, no comments needed" ("Header comment for *how to use*, inline comment for *why*") can mean that every unit gets a header comment and its why-comments, or only that each kind of comment, when written, does its own job.

**What "Walk, switch tasks, sleep on it" means for an agent.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 8, **Ambiguous content**

> (`self-review-43`, `-44`, `-56`, with `-86`): "Walk, switch tasks, sleep on it" and "Do not commit a change you are uneasy about because you are tired" are written for a person. An agent can take them as stopping or turning to other work, or, as `principles.md` puts it (`-86`), as "naming the unease explicitly and pausing the commit". SKILL.md does not give the agent's version.

**Whether fixing a warning may include changing the warning policy.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 9, **Ambiguous content**

> (`self-review-35`, `-53`, with `-78`, `-80`): "New compiler warnings, lint errors, or deprecation notices introduced by this change get fixed now". "Fixed" can mean changing the code only ("fix the cause anyway", `-78`), or can include suppressing a class of warning through an explicit change to the team's warning policy (`-80`), which reaches past the change's scope.

**What to do with an unsafe pattern found inside the diff.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 10, **Ambiguous content**

> (`self-review-15`, `-23` to `-26`): the scan looks for the six patterns "whether or not your change introduced them", but the skill says only what to do with one found outside the diff (surface it on the `Adjacent issues` line). One found inside the diff can be fixed without mention or also listed; "Adjacent" suggests the line is for code outside the diff only.

### recv-review

**Whether "trusted" feedback from the human partner skips verification.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 2, **Ambiguous content: whether "Trusted" skips the checks for the human partner's feedback.**

> "The Response Pattern" applies "WHEN receiving code review feedback", with "VERIFY: Check against codebase reality" (`recv-review-07`) and "EVALUATE: Technically sound for THIS codebase?" (`-08`). "From your human partner" says "**Trusted** - implement after understanding" (`-22`) and "**Skip to action** or technical acknowledgment" (`-25`), and the five checks are written for external reviewers only (`-26` to `-30`). Readings: the partner's feedback is implemented once understood, without verifying it; or it goes through all six steps and "trusted" only drops the skepticism of `-34`. "When To Push Back" (`-44` to `-49`) does not say which sources it covers.

**Whether the "INSTEAD" items are alternatives, and what "Just start working" allows.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 4, **Ambiguous content: whether the "INSTEAD" items are alternatives, and what "Just start working" allows.**

> `recv-review-15` to `-18` list "Restate the technical requirement", "Ask clarifying questions", "Push back with technical reasoning if wrong", "Just start working (actions > words)". Readings: pick whichever fits; or do each that applies. "Just start working", set against the banned "Let me implement that now" (before verification) (`-14`), also reads two ways: start verifying without comment; or start implementing, which skips "Verify before implementing" (`-02`).

**Whether "Good catch" is allowed beside the ban on praise.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 5, **Ambiguous content: "Good catch" beside the ban on praise.**

> `recv-review-56` gives ✅ "Good catch - [specific issue]. Fixed in [location]."; `-13` and `-57` ban "Great point!" and "Excellent feedback!" as performative. Readings: the ban covers praise phrases, which "Good catch" is; or only praise with no technical content, in which case "Great point!" followed by the issue would pass. "❌ ANY gratitude expression" (`-58`) does not settle it, since "Good catch" praises rather than thanks.

**Whom to tell when uncomfortable pushing back.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 6, **Ambiguous content: "uncomfortable pushing back out loud".**

> `recv-review-54` and `-55`: "Name that tension, then tell your partner about the issue you've seen." Readings: route the objection to the partner instead of answering the reviewer; or voice it to whoever gave the feedback, first naming the discomfort. When the partner is the reviewer, pushing back out loud and telling the partner are the same act, and the passage offers no other way.

### debugging

**Whether the Phase 3 change is an experiment or the fix.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 4, **Ambiguous content**

> (`debugging-34`, `-37` against `-44`, `-46`, `-62`): Phase 3 tests a hypothesis with "the SMALLEST possible change" and asks "Did it work? Yes → Phase 4". One reading: the change is an experiment, undone before Phase 4 writes the failing test and the fix. The other: the change that worked is the fix, which then exists before the failing test that "MUST have before fixing" requires, and Phase 3 becomes the Red Flag "Just try changing X and see if it works". The skill says neither to undo the change nor what "it worked" is judged by before a test exists, nor whether failed Phase 3 changes count towards "How many fixes have you tried?" (`debugging-54`).

**Whether the defense-in-depth layers go into the single fix.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 6, **Ambiguous content**

> (`debugging-48` to `-51` against `-127`, `-129`): Phase 4 asks for a single fix ("ONE change at a time", "No "while I'm here" improvements", "No bundled refactoring"), while `defense-in-depth.md` adds validation "at each layer - Entry, business, environment, debug" once a bug is found. One reading puts the four layers into the fix; the other makes them later, separate changes. The worked example in `root-cause-tracing.md` reports the fix and the four layers together.

**What "timeout" means for a timing-dependent failure.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 7, **Ambiguous content**

> (`debugging-91` against `-96`, `-130`): for an issue found to be "timing-dependent", SKILL.md says "Implement appropriate handling (retry, timeout, error message)", while `condition-based-waiting.md`, which SKILL.md calls "part of systematic debugging", says "Replace arbitrary timeouts with condition polling" and "Wait for the actual condition you care about, not a guess about how long it takes". For a timing-dependent test failure, "timeout" can be read as a longer wait in the test, which the other file replaces, or as a bound on a call in product code.

**A negative test with nothing to wait on has no route.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 8, **Ambiguous content, no route**

> (`debugging-131`, `-133`, `-142`, `-143`): the waiting flowchart has two outcomes for a test that sleeps: timing behavior gets "Document WHY timeout needed", anything else gets "Use condition-based waiting". A negative test (something must not happen) with no later event to wait on fits neither: it is not timing behavior as "Don't use when" defines it ("debounce, throttle intervals"), and condition-based waiting needs a condition. The rules for a correct arbitrary timeout ask for a "triggering condition" and "known timing (not guessing)", which such a test may lack. In the same section, "Always document WHY if using arbitrary timeout" is listed under "Don't use when", though it is a rule, not a case.

### cq-review

**What a logical change is outside a plan.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 4, **Ambiguous content: what a logical change is.**

> `cq-review-04`: "Run once per logical change". The skill defines the unit only inside an execution plan (`cq-review-06`, per milestone). Elsewhere the readings are one review at the end of the user's task, or one per coherent part of it, such as each commit. The description's "Use after every non-trivial code change" (`cq-review-T`) leans to the second.

**Whether the milestone rule needs a non-trivial change.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 5, **Ambiguous content: whether the milestone rule needs a non-trivial change.**

> `cq-review-06`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests". Readings: in a plan, every milestone that touches production code is reviewed, even when its only changes are on the skip list (`cq-review-15`); or the non-trivial test still applies and the milestone rule only sets the timing.

**What happens to the reviewer's "Other" section.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 6, **Ambiguous content: what happens to the reviewer's "Other" section.**

> The reviewer lists noticed correctness bugs, doubts about a rule and missing context under "Other" (`cq-review-69`, `-70`, `-74`). The main agent triages "every finding" (`cq-review-33`), and the report has only Fixed, Needs your decision, Declined, Clean and Reviewer (`cq-review-44` to `-48`). Readings: "Other" items are findings and go through triage, so a noticed bug with one correct resolution gets fixed, though correctness is out of scope (`cq-review-68`); or they are not findings, and the skill gives them no route to the user.

**Whether a rule that seems wrong is still applied.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 7, **Ambiguous content: whether a rule that seems wrong is still applied.**

> `cq-review-70`: "If a rule seems wrong for this code, say so under "Other" instead of silently skipping it." Readings: the reviewer may skip the rule as long as it says so; or it still reports findings under the rule and adds its doubt under "Other".

**How a fix is reviewed again.**

- Source: `instructions/code-quality-review.md`, "Findings within" bullet 8, **Ambiguous content: how a fix is reviewed again.**

> `cq-review-39`: "If a fix itself moved a responsibility, review the fix again." Readings: start a new fresh-context reviewer on the fix (steps 1 to 4 again), as `cq-review-23` and `-29` suggest, since inline review is allowed only when no subagent can be started; or the main agent checks the fix itself. The report's "Reviewer" line (`cq-review-48`) does not say which applies to the second review.

### plan-review

**Which `PLANS.md` rules the review checks.**

- Source: `instructions/plan-review.md`, "Findings within" bullet 2, **Ambiguous content: which `PLANS.md` rules the review checks.**

> `plan-review-03` names the "Writing for the reader" and "Milestones" sections as "the document rules being checked"; `plan-review-08` says "Run every check below", and the six checks cover only part of those sections. Readings: the review runs the six checks, and the sections are only where their rules come from; or it checks every rule in both sections, including decision and gate tables with stable IDs and citing an ID instead of restating (`PLANS-38`, `-39`) and each milestone's Scope, Changes, Validation and Rollback parts (`PLANS-50` to `-54`), which no check names. -03 also does not say whether to open `PLANS.md`.

**Whether token-use savings are applied or proposed.**

- Source: `instructions/plan-review.md`, "Findings within" bullet 3, **Ambiguous content: whether token-use changes are applied or proposed.**

> Check 6 (`plan-review-26`) asks for "Any changes that can be applied to decrease the tokens spent executing the plan"; the workflow fixes only an issue "that has one correct resolution consistent with the agreed decisions" (`-09`) and lists "a scope change" or "a choice between behaviors" (`-10`). Readings: the reviewer edits each saving it finds into the plan; or it puts them under "Needs your decision" (`-32`), since a saving is seldom the one correct resolution of anything and it changes how the plan is run.

**What check 6 asks of a spec.**

- Source: `instructions/plan-review.md`, "Findings within" bullet 4, **Ambiguous content: check 6 on a spec.**

> `plan-review-03` excludes only gate ordering from spec reviews, so check 6 applies to specs, but `plan-review-26` counts "the tokens spent executing the plan". Readings: a spec review reports check 6 as clean, since a spec is not executed; or it applies the check to the work the spec commits to, such as the runs and measurements a study spec lays down.

**How much code the token-use check may read.**

- Source: `instructions/plan-review.md`, "Findings within" bullet 5, **Ambiguous content: how much code the token-use check may read.**

> `plan-review-06`: "Read code only to verify a specific claim the document makes"; `plan-review-27` gives as examples "reusing fixtures, probes, and result formats". Finding a fixture to reuse means searching the code, which verifies no claim the document makes. Readings: the reviewer proposes reusing only what the document itself names; or a step that builds something new counts as a claim that nothing reusable exists, which the reviewer may check in the code.

### using-97

**What "wins" means when two skills match.**

- Source: `instructions/using-97.md`, "Findings within" bullet 2, **Ambiguous content: what "wins" means.**

> `using-97-20` ("More specific 97 skill > broader 97 skill"), `-21` and `-22` ("wins") and `-38` ("Invoke that one"). Readings: only the more specific skill is invoked; or both are loaded and the more specific one prevails where they differ. Under the first, the rule conflicts with `using-97-03` ("even a 1% match means invoke") and `-37` ("Invoke; the skill will tell you if it doesn't apply"), since the broader skill still matches.

**Whether the map matches the user's words or the work.**

- Source: `instructions/using-97.md`, "Findings within" bullet 3, **Ambiguous content: user words or the work.**

> `using-97-01` fires "When a user message matches a row in the Trigger Map", and `-04` says "The trigger fires on user words". Most map rows describe the agent's own work, not words a user says: "modifying ≥3 lines of non-trivial logic" (`-07`), "About to commit, finish a task" (`-11`), "choosing a data structure for a hot path" (`-12`), "deciding where state lives" (`-16`). Readings: only the user's message is matched, so a row the agent reaches mid-task or while executing a plan does not fire; or the work is matched, and `-01` and `-04` only stress that the user's words are enough.

**What "everything below" covers.**

- Source: `instructions/using-97.md`, "Findings within" bullet 5, **Ambiguous content: what "everything below" covers.**

> `using-97-18`: the partner's instructions "override everything below". Readings: literally, Priority rules 2 to 7 and the Red Flags, but not the invoke rule (`-01` to `-06`) and the Trigger Map (`-07` to `-17`), which sit above it; or the whole skill.

**What "Apply principles silently" hides.**

- Source: `instructions/using-97.md`, "Findings within" bullet 6, **Ambiguous content: "Apply principles silently".**

> `using-97-29`'s heading against its sentence, "Do not surface source author names, book titles, or principle IDs (e.g. `97/74`, `Fowler/LongMethod`) in user-facing responses." Readings: do not show that principles or skills are being applied at all; or only keep sources and IDs out, so naming the skill in use, or a principle without its source (such as YAGNI), is allowed.

**Three tests for when to relax, which can disagree.**

- Source: `instructions/using-97.md`, "Findings within" bullet 7, **Ambiguous content: three tests for when to relax.**

> Priority rule 7 ties production discipline to three conditions that can disagree: real users, in the sentence "Production discipline — resilience patterns, observability, deploy hygiene, security boundaries — matters most when code reaches real users." (no list row); the kind of project, in `using-97-31` ("MVPs, prototypes, internal dev tools, and one-off scripts"); and settled architecture, in `using-97-32`. An MVP already serving real users, or an internal dev tool whose architecture is settled, passes one test and fails another.

**What "production discipline" covers.**

- Source: `instructions/using-97.md`, "Findings within" bullet 8, **Ambiguous content: what "production discipline" covers.**

> The same sentence names four kinds: "resilience patterns, observability, deploy hygiene, security boundaries". Readings: `using-97-32` relaxes only those four; or, with `-30` ("Match principle weight to stage and stakes"), it relaxes every 97 skill, including the testing, refactoring and domain-modeling checklists the sentence does not name.

**How far the scan for unsafe code reaches.**

- Source: `instructions/using-97.md`, "Findings within" bullet 10, **Ambiguous content: the scan for unsafe code.**

> `using-97-24`: "as you read, scan for unsafe code adjacent to your edit". No range is given: the lines around the edit, or all of the file being read. The scan is tied to the first read of a file before editing (`using-97-23`); readings differ on whether a file already read this session for another reason is scanned at edit time.

### using-sp

**Whether "invoke" means load or apply.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 1, **Ambiguous content: whether "invoke" means load or apply.**

> `using-sp-02`: "you ABSOLUTELY MUST invoke the skill"; `using-sp-03`: "IF A SKILL APPLIES TO YOUR TASK, YOU DO NOT HAVE A CHOICE. YOU MUST USE IT."; `using-sp-21`: ""The skill is overkill" — Simple things become complex. Use it."; against `using-sp-04`: "If it turns out wrong for the situation, you don't have to use it." Readings: invoking is loading and reading, and -04 lets the agent drop a loaded skill it finds wrong for the situation, one that proves overkill included; or invoking is applying, -04 covers only a skill that turns out not to apply at all, and -21 forbids dropping one that only seems too heavy. Every contradiction the pair files record between using-sp and a skill's non-trigger list turns on this choice.

**When "before any response or action" falls for a skill that governs a later step.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 2, **Ambiguous content: when "before any response or action" falls for a skill that governs a later step.**

> `using-sp-04`: "**Invoke relevant or requested skills BEFORE any response or action**"; `using-sp-22`: ""I'll just do this one thing first" — Check BEFORE doing anything." Readings: at the start of a task, invoke every skill that may apply at any point, review and commit skills included; or invoke each skill just before the action it governs. The examples given (clarifying questions, exploring the codebase, checking files) are all start-of-task actions, while skills in this set name later moments, such as plan-review "before asking the user to sign off" and code-quality-review "after every non-trivial code change".

**Whether an instructions file counts as the partner's explicit word.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 4, **Ambiguous content: whether an instructions file counts as the partner's explicit word.**

> `using-sp-26`: "User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior."; `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to."; `using-sp-03`: "This is not negotiable." Readings: any user instruction that conflicts with a skill step, an instructions file included, counts as being told to skip it, so -26 and -27 agree; or only a direct request in the conversation does, and a `CLAUDE.md` rule that overrides a skill step (such as `CLAUDE-27`) is allowed by -26 and forbidden by -27. -26 also puts instructions files and direct requests in one tier without saying which wins when they disagree, and its "etc" leaves open whether documents an instructions file points to, such as `coding-quality.md` or `PLANS.md`, count as user instructions.

**Which skills are process skills.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 5, **Ambiguous content: which skills are process skills.**

> `using-sp-09`: "process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. Brainstorming and systematic-debugging are Superpowers' most common process skills, but the rule holds for any of them."; `using-sp-11`: ""Fix this bug" → superpowers:systematic-debugging first, then domain skills." The skill defines neither class, and -11 adds "domain skills" without saying whether they are -09's implementation skills. Readings for skills such as before-you-refactor, receiving-code-review or plan-review: process skills, since they set the approach before any edit, or implementation skills. -09 also gives no order between two process skills that both apply (see `recv-review-vs-using-sp-findings.md`, row 1, and `refactor-vs-using-sp-findings.md`, row 6).

**What counts as a checklist.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 6, **Ambiguous content: what counts as a checklist.**

> `using-sp-08`: "If it has a checklist, create a todo per item." Several skills in this set have two lists, such as numbered steps and "What done looks like" boxes, or workflow steps and checks. Readings: a todo per item of every list, or only of the list the skill calls a checklist (see `plan-review-vs-using-sp-findings.md`, row 1, and `self-review-vs-using-sp-findings.md`, row 3).

**What "plan mode" and "already brainstormed" mean.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 7, **Ambiguous content: "plan mode" and "already brainstormed".**

> `using-sp-05`: "**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first." Readings: the harness's plan mode only (Claude Code's plan mode, Gemini CLI's `enter_plan_mode`); or any planning, such as writing a spec or execution plan under `CLAUDE.md`'s planning flow. "Already brainstormed" may mean that the brainstorming skill has run, or that the idea has been talked through with the user in any form.

**What a Pi agent does without a subagent tool.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 10, **Ambiguous content: Pi without a subagent tool.**

> `using-sp-57`: "execute sequentially in the current session or explain that the optional subagent capability is not installed." Readings: do the work in the session, as the Hermes and Muse files require (`-72`, `-82`); or stop and tell the user the capability is missing, leaving the work undone. The skill does not say which to choose.

### Documents (reported only)

#### CLAUDE.md

**When `code-quality-review` runs inside an execution plan.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 3, **Ambiguous content: when `code-quality-review` runs inside an execution plan.**

> `CLAUDE-32`: "After each non-trivial code change, run the project-local `code-quality-review` skill before reporting the change done or committing it"; `CLAUDE-34`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate." Readings: inside a plan `-34` replaces `-32`, so a milestone gets one review however many commits it makes; or both hold, so each commit of a non-trivial change is reviewed, and the milestone's end again. The skill's own "Run once per logical change" (`cq-review-04`) does not say whether a milestone is one logical change.

**How far `coding-quality.md` wins over a skill.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 4, **Ambiguous content: how far `coding-quality.md` wins over a skill.**

> `CLAUDE-27` gives it precedence "on matters of code structure, layering, naming, responsibility boundaries, and review standards"; `CLAUDE-28`, in the list that says how to apply it, has the agent "Prefer the repository guidance over general design instincts or conflicting skill preferences", naming no matters. Readings: the document wins only on the five matters, and a skill's conflict with its rules on comments, error handling or test reliability is left open; "review standards" covers the whole document, since it is the standard `code-quality-review` applies; or `-28` extends to every matter a preference weaker than precedence. The testing and debugging vs CLAUDE files (rows 7 and 13) meet this for the test rules.

**Which of two normative sources for code design wins.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 5, **Ambiguous content: two normative sources for code design.**

> `CLAUDE-19` makes the architecture map's "architecture and code-design axioms" normative "unless the user approves a challenge"; `CLAUDE-26` makes `coding-quality.md` "the repository's source of truth for local design preferences", which `CLAUDE-29` lets the agent set aside for a framework convention, correctness, security or a hard constraint, explaining briefly rather than asking. CLAUDE does not say which wins when a map axiom and the document disagree, nor whether a departure from the document needs the user's approval as a departure from an axiom does. In this repository the map names no axioms; its normative content is module ownership and "operating assumptions", not code-design rules, so the two do not yet meet.

**Whether a substantial revision goes back to the user.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 6, **Ambiguous content: whether a substantial revision goes back to the user.**

> `CLAUDE-13`/`-14`: "Run `plan-review` again after any substantial revision of a spec or plan, and include its report in the sign-off request." The sentence assumes a sign-off request follows, while the flow has one sign-off per document, before implementation (`CLAUDE-11`). Readings: every substantial revision, including one made while a signed-off plan is carried out, goes back to the user for sign-off with the report; or the report joins the next sign-off request if one is due, and a revision made during execution needs none. `PLANS.md` meanwhile has execution go on to the next milestone (CLAUDE vs PLANS file, row 6).

**Whose JSON the encoding rules govern.**

- Source: `instructions/claude-md.md`, "Findings within" bullet 10, **Ambiguous content: whose JSON the encoding rules govern.**

> The section sits between two sections on the agent's own shell use. `CLAUDE-86` ("When generating JSON or other machine-readable text from PowerShell, write UTF-8 without a BOM") reads as the agent's own commands; `CLAUDE-88` ("Readers of generated or legacy JSON should tolerate and strip a leading UTF-8 BOM before parsing") and `CLAUDE-89` ("Keep this producer and consumer behavior covered by a regression fixture or test") speak of code. Readings: the section governs product code that writes or reads such JSON, and `-89` asks for its test; or it also governs JSON the agent writes with PowerShell during a task, for which `-89` has nothing to test.

#### PLANS.md

**Whether plan-review runs again after a substantial revision.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 1, **Ambiguous content: whether plan-review runs again after a substantial revision.**

> The `Skill Gates` rule names one point: "Planning gates: `plan-review` before each sign-off request" (`PLANS-61`). The skeleton's gate line adds a second: "plan-review: before each sign-off request and after substantial revisions" (`PLANS-80`). Readings: the re-run is required, since the writer is told to "follow PLANS.md exactly" and "Start with the skeleton" (`PLANS-02`, `-04`); or `PLANS-61` is the requirement and the skeleton line an example, so a revision with no sign-off request needs no review. PLANS does not say what makes a revision substantial, and it files the line under "Planning-time gates", so whether a revision made while executing (`PLANS-21`) calls for a review is also open.

**What "the active body" covers.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 2, **Ambiguous content: what "the active body" covers.**

> `PLANS-41` says of rejected designs "Never mention them in the active body" and does not say which sections that is. Several sections keep a history that can name a design later rejected: "record what changed and why" (`PLANS-11`), a discovery and its evidence (`PLANS-82`), completed `Progress` items (`PLANS-77`), and a milestone that runs approaches in parallel before one is chosen (`PLANS-73`). Readings: everything outside `## Rejected alternatives` is the active body, so these sections are rewritten to drop a design once it is rejected; or only the sections that describe the design being built (context, milestones, `Decision Log`) are, and the history sections keep their record.

**Whether a plan in its own file may fence its commands.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 3, **Ambiguous content: indented blocks in a stand-alone plan.**

> `PLANS-29`/`-30`: "Do not use nested triple-backtick fences; use indented blocks for commands, logs, or examples." Readings: indented blocks replace fences only where a fence would nest, inside the single fenced block labeled `md` that holds a plan embedded in another file (`PLANS-28`), so a plan in its own file may fence its commands; or every command, log and example in any plan is an indented block. The skeleton itself gives each gate's command as inline code in a table cell (`PLANS-84`), so the second reading needs an exception for tables that PLANS does not state.

**Whether skills count as context the reader has.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 4, **Ambiguous content: whether skills count as context the reader has.**

> `PLANS-01`: "Assume the reader has only the current repository snapshot and the single ExecPlan file you provide"; `PLANS-18` and `-45` make the plan "fully self-contained" and rule out relying on "external context"; and what the executing agent can do is listed as "list/read files, search, run the project, and run tests". The `Skill Gates` section (`PLANS-59` to `-66`) has that agent run skills by name, such as `code-quality-review` and `testing-discipline`, which need not be in the repository, and its availability line (`PLANS-66`) covers only skills missing from "the current environment", which while the plan is written is the writer's. Readings: skills belong to the executing agent's environment, like the test runner, and naming them is enough; or a skill outside the repository is external context, and the plan must carry what each gate requires.

**What a gate proves for a milestone with nothing user-visible.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 5, **Ambiguous content: what a gate proves for a milestone with nothing user-visible.**

> Each milestone names its gates (`PLANS-53`), and the gate table's `Proves` column asks for "<user-visible behavior proved>" (`PLANS-84`). A prototype milestone (`PLANS-68`) ends in a "Pass/fail signal" that informs a decision (`PLANS-71`, `-72`), and a milestone that only restructures code or adds test tooling adds nothing a user sees. Readings: every milestone is cut so that its gate shows something a user can see; or the placeholder shows the usual gate, and such a milestone's gate proves its technical result, such as the prototype's signal.

**How often a review skill runs while a plan is executed.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 7, **Ambiguous content: how often a review skill runs while executing.**

> `PLANS-13`/`-14`: each implementation step triggers "the same skills it would trigger if requested directly; apply them before the work is performed." `PLANS-63` runs `code-quality-review` once per milestone, "at the end of each milestone … before its validation gate", after the work. Readings: `PLANS-13` and `-14` cover only skills that guide the work, and reviews run only where the `Skill Gates` put them; or a review that a step would trigger on its own also runs after that step, with `-14`'s "before" set aside for it, and again at the milestone's end.

**Whether prototypes run during research or as milestones.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 8, **Ambiguous content: prototypes during research or as milestones.**

> `PLANS-17`: "When researching, include prototypes, spikes, and experiments that reduce risk"; `PLANS-68`: "When uncertainty is high, add prototype milestones before production edits." Readings: the writer runs prototypes and spikes while researching the plan, before sign-off, and `PLANS-68` adds milestones for what is left; or "include" means put them in the plan, and `-17` repeats `-68` with a lower bar (any experiment "that reduce[s] risk" against "uncertainty is high").

**Where checklists are required.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 9, **Ambiguous content: where checklists are required.**

> `PLANS-33`: "checklists only where required". PLANS requires none in words; the only checklist is the skeleton's `Progress` (`PLANS-77`). Readings: `Progress` is the only place for a checklist; or the writer decides where one is needed, which leaves "required" to taste.

#### coding-quality.md

**What a characterization test may assert.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 1, **Ambiguous content: what a characterization test may assert.**

> `coding-quality-89` lets "a characterization test that records current behavior before a restructuring" take its values from the code's output, if it is named as one (`-90`) and "each recorded value" is checked, "because a wrong one is a bug to fix" (`-91`). The rules around it still say "Assert only what the requirement guarantees" (`-80`), "Do not assert internal or incidental details …, such as … call counts or order, … timestamps, …" (`-81`), and "Each test checks a single claim" (`-75`). Readings: the exception changes only where expected values come from, so the test pins only outputs a requirement guarantees, one claim at a time; or it records current behavior as a whole, incidental details included, since what it must show is that the restructuring changed nothing. Under the second reading `-91` has no standard by which an incidental value is wrong; under the first, code with no written requirement leaves nothing to tell guaranteed from incidental. The testing vs coding-quality file (row 24) takes the first reading.

**Whether every class dependency gets an interface.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 4, **Ambiguous content: whether every class dependency gets an interface.**

> `-11`: "Prefer expressing dependencies as injection of interfaces"; `-12`: "Design for testability: class dependencies should be mockable. Interfaces enable this."; `-13`: "Avoid over-engineering and abstractions that do not earn their cost." Readings: every class dependency is injected through an interface (named with an "I", `-32`); or an interface is added only where it earns its cost, since `-11` is a preference, `-12` asks only that the dependency be mockable, which some languages allow without an interface, and `-123` lets a test use "the real collaborator".

**Whether new code may carry a doc block that records a reason.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 5, **Ambiguous content: whether new code may carry a doc block that records a reason.**

> `-50`: "Do not emit introductory doc blocks on methods, classes, properties or enums … This is a rule, not a preference."; `-53`: "Keep a doc block only where it records something the signature cannot: a non-obvious reason or constraint."; `-54`: "Prefer moving that reason into the code as a why-comment at the place it applies." Readings: `-53` is about doc blocks already in the code ("Keep"), so new code never gets one and its reason goes in a why-comment; or a doc block that records a reason is not "introductory", so new code may have one, though `-54` prefers a why-comment.

**Whether functions in a stateless UI module need the free-function comment.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 6, **Ambiguous content: functions in a stateless UI module.**

> `-07`/`-08`: a free function in object-oriented code "is a design smell. It requires an explicit ownership decision; in the rare cases it is justified, a brief comment explains why." `-59`: "Stateless UI modules are appropriate for pure layout rules, pure copy selection, pure view-model composition, or rendering helpers that do not own control behavior." Readings: `-59` is the ownership decision for these cases, so their functions need no comment; or each free function in such a module still carries `-08`'s comment, and `-59` only says the module may exist. The words "rare cases" also sit oddly with four named kinds of module.

**Which layer the "application-level controller" is in.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 7, **Ambiguous content: which layer the "application-level controller" is in.**

> `-61`, under the Presentation/UI layer: "Truly global events should belong to a narrowly named application-level controller." `-63`: "The application controller layer orchestrates application workflows"; `-65`: "Do not place UI rendering concerns or reusable presentation logic in the application controller layer." Readings: an app-wide controller in the presentation layer, which may handle a global event that only changes presentation, such as a window resize; or a class in the application controller layer, which under `-65` may only receive such an event and hand the presentation work to the controls.

**Whether the skip guard may run at module load.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 8, **Ambiguous content: whether the skip guard may run at module load.**

> `-115`: tests that need an optional dependency "skip through one shared guard, evaluated before anything that can throw"; `-116`: "Never resolve such dependencies at module load." A skip decided when tests are collected, such as a condition on a `describe` block, is evaluated at module load. Readings: the guard may probe for the dependency at load, and only using it waits for the test; or nothing touches the dependency at load, so the guard runs inside the test or a setup hook and skips at run time.

**How to test an error that only the real system produces.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 9, **Ambiguous content: an error that only the real system produces.**

> `-124`: "Write an end-to-end test only for a behavior that depends on something lower-level tests replace with a fake: … the real file system, native tools and media, …"; `-127`: "Ask: would this test catch a bug that no unit or integration test could?"; `-125`: "Keep one passing path per major user workflow there."; `-126`: "Edge cases, error variants and UI rules belong in unit tests or in integration tests that use the real page with faked services." For an error only the real file system or a native tool produces, such as a locked file, the first two admit an end-to-end test and the last two send it to a lower level, where it can only be faked. Readings: such an error gets an end-to-end test; or it is tested against a fake, and the real failure goes untested.

**What "callback/exception handler" means.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 11, **Ambiguous content: "callback/exception handler".**

> `-42`: "When using callbacks and event handlers, make sure the case the callback/exception handler throws an exception is accounted for." Readings: "exception handler" stands for the event handler the sentence opens with, so a throwing callback or event handler is covered; or it means a catch block, which `-44` already covers for error-handling code, and a throwing event handler is left unnamed.

**How far the Playwright preference reaches.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet 13, **Ambiguous content: how far the Playwright preference reaches.**

> `-106`: "In Playwright, prefer the retrying `expect(locator)` matchers over asserting on a value read once", in the bullet about waiting after "a resize, navigation, or mode change" (`-105`). `-99`: "Check an effect right after the call that promises it, before awaiting other work that could complete it." Readings: the preference covers waiting for such a change to take effect, the bullet it sits in; or every Playwright assertion, including one on an effect a call promises, where a retrying matcher still passes when the effect arrives after the call returned.

## References to missing content

26 "Findings within" bullets: a skill cites a Red Flag, step, section, file or skill it does not have, or a skill outside the fifteen. A recurring kind: a `principles.md` "Agent application" paragraph cites a Red Flag or checklist step that `SKILL.md` lacks, or quotes one in other words (clean-code, api-design, error-traps, testing, domain, build-tooling, refactor, self-review). Skills named but outside the set: `security-and-trust-boundaries` (api-design, observability, build-tooling, using-97), `working-with-users-and-team` (using-97), the superpowers TDD and verification skills (refactor, debugging, and testing's contradiction bullet), brainstorming and others (using-sp). `CONTENT-LICENSE.md` is cited and missing in observability and using-97.

### clean-code

**clean-code's `principles.md` cites decision numbers that `SKILL.md` does not have.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 11, **Refers to content the skill does not have: decision numbers.**

> The "Agent application" paragraphs of `principles.md` cite decisions 1 to 12; `SKILL.md` has eight, numbered differently (for example "Source for decision 5 ("one reason to change per unit")" is decision 4 in `SKILL.md`; "decision 8 ("comment only what the code cannot say")" is decision 7). Three cited decisions do not exist: "decision 9 ("improve code by removing it")", "decision 11 ("duplication hides the bottlenecks")", "decision 12 ("write code as if you'll have to support it for years")". Two are quoted under titles `SKILL.md` does not use: "decision 1 ("default to the simplest thing that works")" and "decision 7 ("choose names that let the code speak for itself")".

**clean-code's `principles.md` cites Red Flags that `SKILL.md` does not have.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 12, **Refers to content the skill does not have: Red Flags.**

> `principles.md` cites Red Flags about "treating comments as a sign of professionalism" (under 97/17) and "slightly-different-helpers" (under 97/30); the Red Flags table in `SKILL.md` has neither.

**clean-code cites a domain-modeling principle that does not exist.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 13, **Refers to content another skill does not have.**

> `principles.md` under 97/94 says "Bridges to `domain-modeling` (97/65 in that skill)"; domain-modeling's `principles.md` has no 97/65.

**clean-code mentions "demoted" principles without saying which, or whether they bind.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet 14, **Refers to content the skill does not have: the "demoted" principles.**

> `SKILL.md` says "see `principles.md` for the full set including the demoted ones", but neither file says which principles are demoted or whether they still bind. The "Principles in this skill" table omits 97/5, 97/39, 97/62 and 97/93, yet decision 6 cites "Sommerlad, 97/62 — distilled" and the Red Flags cite 97/62 and 97/39. This leaves the strength of rows `clean-code-67` to `-69`, `-97` to `-109` and `-119` to `-124` open.

### api-design

**api-design's `principles.md` cites checklist steps and Red Flags that `SKILL.md` does not have.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 12, **Refers to content the skill does not have: checklist steps and Red Flags.**

> `principles.md` "Agent application" paragraphs say Deep Modules surfaces "as a checklist step at design time", Liskov "as a check before introducing inheritance", and Parse, Don't Validate "as a checklist step"; the done checklist (`api-design-64` to `-72`) has none of these. They also quote Red Flags in wording `SKILL.md` does not use: "interface with twelve methods that mostly forward to internals" (`SKILL.md`: "I'll add another thin method that just forwards to an internal"), "subclass overriding to throw `NotImplementedError`" (`SKILL.md`: "I'll subclass and override the method to throw"), "boundary handler returns the raw input type with `validated = true` flag" (`SKILL.md`: "I'll validate the input and pass the raw `string` downstream").

**api-design cites content domain-modeling lacks, and a skill outside the set.**

- Source: `instructions/api-and-interface-design.md`, "Findings within" bullet 13, **Refers to content another skill does not have.**

> `principles.md` under 97/32 says the skill is "Closely linked with `domain-modeling`'s decision on where state lives — that skill picks the type"; domain-modeling's decision 5 (`domain-33`, `domain-34`) chooses the storage (memory, file, key-value store, database), not the type. Under Parse, Don't Validate it says `security-and-trust-boundaries` cross-references it; no such skill is among the fifteen studied.

### error-traps

**error-traps triggers on log statements but has no logging check.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 1, **Refers to content the skill does not have: a logging check.**

> `error-traps-T` ("adding/changing log statements") and `error-traps-10` ("Add or change log statements that may fire at high volume") make logging a trigger, but "Checks by domain" has no logging sub-section, no Red Flag is about logging, and "What "done" looks like" (`error-traps-81` to `-100`) has no logging box. An agent that loads the skill for a log statement finds nothing to run. `build-deploy-and-tooling`'s `principles.md` also says this skill "owns log *content limits* (no secrets, no PII, no raw stack traces in prod)"; it has none.

**error-traps' `principles.md` cites Red Flags that `SKILL.md` does not have.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 13, **Refers to content the skill does not have: Red Flags named in `principles.md`.**

> The "Agent application" paragraphs cite Red Flags that `SKILL.md` lacks: "HTTP call with no explicit timeout" (`RI/Timeout`; the nearest is "I'll let the HTTP client default the timeout"), "retrying a failing downstream in a tight loop" / "no breaker on a critical external call" (`RI/CircuitBreaker`), "all downstreams share one connection / thread pool" / "one slow third party blocks the whole service" (`RI/Bulkhead`), "unbounded queue / channel / list grows on retry" (`RI/Backpressure`), and "request validation happens after expensive work" / "no early-return on a known-impossible request" (`RI/FailFast`). 97/26 claims "two Red Flags" and 97/33 "three Red Flags"; `SKILL.md` has one and two.

**error-traps says observability covers circuit breakers; observability does not.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet 14, **Refers to content another skill does not have.**

> `error-traps-118` ("`observability` cross-references it because open-circuit events should be observable") and the `RI/CircuitBreaker` paragraph ("Cross-referenced from `observability`"): neither of observability's files mentions a circuit breaker.

### testing

**testing's `principles.md` cites Red Flags and checks that `SKILL.md` does not have.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 11, **Refers to content the skill does not have.**

> `principles.md` "Agent application" lines: ObscureTest "Surfaces in `SKILL.md` Red Flags as "the test asserts on five unrelated properties" and as a check during the test-quality checklist" (there is no such Red Flag or checklist step); FragileTest names a Red Flag "test asserts on private internals" (none exists; the mock Red Flag `testing-59` covers call counts only); MysteryGuest names "a check on shared fixtures" (none exists). The quoted Red Flags for ListenToTestPain ("test setup is longer than the test body"), MysteryGuest ("test reads from a file at a magic path") and ConditionalTestLogic ("`if` inside the test body affects what is asserted") are worded differently from `testing-58`, `testing-60` and `testing-61`. The opening of `principles.md`, "All eight principles come from *97 Things*", sits over thirteen principles; the other five are introduced later.

**testing relies on `coding-quality.md` for its flaky-test rules and outcomes.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet 12, **Refers to content outside the skill.**

> `testing-31`: "The rules are in `coding-quality.md` § Test reliability"; `testing-45`: "take one of the three outcomes in `coding-quality.md`"; `testing-35`: "The project's agent documentation says where they are." The skill carries neither the rules nor the outcomes, and gives no fallback: in a project without `coding-quality.md` the flaky-test step names no outcome.

*Bullet 4, "Contradiction inside: who decides whether and when to write a test", also names a TDD skill outside the set; that bullet is reported with the contradictions.*

### domain

**domain-modeling's `principles.md` cites a type-design flow, Red Flags and a section that `SKILL.md` does not have.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 11, **Refers to content the skill does not have.**

> `principles.md` "Agent application" lines: under InvalidStatesUnrepresentable, "a checklist step in the type-design flow" (`SKILL.md` has no type-design flow and no such step); under SmartConstructors, a Red Flag "constructor that does not validate, then private setters that do" (the smart-constructor Red Flag, `domain-51`, is about a `string` email validated on input) and "part of the type-design flow"; under TypesForEffects, "a checklist step" (no done box covers it) and "the language guard in this skill's Precedence section" (there is no Precedence section; the guard is "Language guard" under "When to invoke"). The opening of `principles.md` also says "All five principles come from *97 Things*" over a file of nine.

**domain-modeling cites content that api-design and other skills lack.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet 12, **Refers to content another skill does not have.**

> `domain-06` gives the reason to also invoke `api-and-interface-design` as "overlap on type design and value-vs-identity"; that skill says nothing about value against identity. `principles.md` under Fowler/PrimitiveObsession says "cross-references in `before-you-refactor`, `api-and-interface-design`, and `writing-clean-code`" surface the smell; `api-and-interface-design` neither names the smell nor points to this skill for it (its own decision 5 prefers domain types to primitives).

### observability

**observability sends "What not to log" to a skill outside the set.**

- Source: `instructions/observability.md`, "Findings within" bullet 8, **Refers to a skill outside the studied set.**

> `observability-22` sends "What not to log" to `security-and-trust-boundaries`, and the done box `observability-48` is "verified against" it; that skill is not among the fifteen studied, so with this set loaded the box has nothing to check against. `build-deploy-and-tooling`'s `principles.md` names `error-and-correctness-traps` as the owner instead, which has no such rule (see `observability-vs-build-tooling-findings.md`, rows 1 and 2).

**observability points to a `CONTENT-LICENSE.md` that is not there.**

- Source: `instructions/observability.md`, "Findings within" bullet 9, **Refers to content the skill does not have: `CONTENT-LICENSE.md`.**

> `SKILL.md` ("See `principles.md` for citations and the `CONTENT-LICENSE.md` posture") and `principles.md` ("See `CONTENT-LICENSE.md` for the licensing posture") point to a file that is not in the skill's folder.

### build-tooling

**build-tooling's `principles.md` cites Red Flags and a done-box rule that `SKILL.md` does not have.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 12, **Refers to content the skill does not have: Red Flags and a done box.**

> `principles.md` "Agent application" paragraphs cite Red Flags that `SKILL.md` lacks: "I'll edit the deployed config in place" (12F/V) and "in-memory session state shared across requests" (12F/VI); under 12F/XI they name two, "process writes to a local log file" / "process rotates logs in-process", where `SKILL.md` has one ("I'll have the process write logs to a rotated file on the host"). Others are quoted in wording `SKILL.md` does not use: "endpoint or API key hardcoded in source" (`SKILL.md`: "I'll hardcode the staging API key in the config file"), "I'll patch this on the running server" (`SKILL.md`: "I'll patch the running prod box"), "pipeline configuration changed but not under code review" (`SKILL.md`: "I'll tweak the Jenkins job in the UI"). Under 97/40 the file says the "five-line Hello, world" rule "reappears in the "done" checklist as a hard requirement" (`build-tooling-130`); the done box asks for a working "Hello, world" "in under five minutes" (`build-tooling-107`) and says nothing of five lines. Under 97/68 it places the "single clone plus bootstrap script" target in the Overview; it is in step 1.

**build-tooling says other skills own log content limits; none does.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet 13, **Refers to content other skills do not have.**

> `principles.md` says `error-and-correctness-traps` "cross-references it for the "what not to log" axis (secrets, PII)" and, under 12F/XI, "owns log *content limits* (no secrets, no PII, no raw stack traces in prod)". Neither of error-traps' files mentions secrets, PII, stack traces or 12-factor, and `observability` sends "What not to log" to `security-and-trust-boundaries` instead (`observability-22`; see `observability-vs-build-tooling-findings.md`, rows 1 and 2). No studied skill states "no raw stack traces in prod", and debugging logs a full stack as diagnostic context (`build-tooling-vs-debugging-findings.md`, rows 5 and 6). Under 12F/III the file "Cross-references `security-and-trust-boundaries` on secret-handling specifics"; that skill is not among the fifteen studied.

### refactor

**refactor's `principles.md` cites a Red Flag `SKILL.md` does not have, and miscounts its principles.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 12, **Refers to content the skill does not have.**

> `principles.md` says Feature Envy "Surfaces in `SKILL.md` Red Flags as a method whose body is mostly `other.foo` calls"; there is no such Red Flag, so `refactor-92` exists only in `principles.md`. Three agent applications quote Red Flags in wording `SKILL.md` does not use: "the function I'm refactoring scrolls; I'll just rename a few variables" (`refactor-54` reads "I'll just rename some variables — the function isn't *that* long"), "this change pattern keeps making me edit the same eight files" (`refactor-57`), and "this function takes seven primitives" (`refactor-58`). `principles.md` opens "All five principles come from *97 Things Every Programmer Should Know*" above six 97 principles (97/6, 97/8, 97/24, 97/31, 97/74, 97/76); `SKILL.md`'s "five contributors" is correct, since Robert C. Martin wrote both 97/8 and 97/76.

**refactor sends new behavior to a TDD skill outside the set.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet 13, **Refers to content outside the skill.**

> `refactor-62`: "write it under TDD per `superpowers/test-driven-development`", a skill outside the studied set, which systematic-debugging names `superpowers:test-driven-development`. The other cross-references resolve: `writing-clean-code` decision 4 (`refactor-56`), `97/30` in writing-clean-code and `Fowler/PrimitiveObsession` in domain-modeling (`refactor-89`).

### self-review

**self-review's `principles.md` cites a section `SKILL.md` does not have, and `SKILL.md` cites a principle for a scan it does not cover.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet 11, **Refers to content the skill does not have**

> (`principles.md` › 97/58 and 97/14, SKILL.md step 1): the 97/58 Agent application names "the standalone "A Message to the Future" section that frames the WHY of self-review" and says Rising's framing "earns its own header rather than a bullet"; SKILL.md has no such section or header. SKILL.md cites "(Rising, 97/58.)" for the ±20-line unsafe-pattern scan and the `Adjacent issues` line, and its second Red Flag cites (97/58) too, but the 97/58 distillation is about writing for a future reader and nothing in `principles.md` covers the scan. The 97/14 Agent application quotes step 9 as "frame the hand-off as a review, not a defense"; SKILL.md says "Frame your summary as a review".

### recv-review

**recv-review cites an instruction-file rule that no document has.**

- Source: `instructions/receiving-code-review.md`, "Findings within" bullet 1, **Refers to content the skill does not have: an instruction-file rule.**

> `recv-review-12` bans "You're absolutely right!" as an "(explicit instruction-file violation)". The skill does not quote that rule, and none of the three instruction documents (`CLAUDE.md`, `PLANS.md`, `coding-quality.md`) has it, so in this repository the reason given points at nothing; the ban rests on the skill's own "NEVER".

### debugging

**debugging requires two skills outside the set and gives no fallback.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet 10, **Refers to content the skill does not have**

> (`debugging-47`, `-53`): Phase 4 requires "Use the `superpowers:test-driven-development` skill for writing proper failing tests" and "Use the `superpowers:verification-before-completion` skill before claiming success". Neither skill is part of this skill or of the studied set, and no fallback is given for when they are not installed.

### using-97

**using-97 maps work to two skills that are not installed, and points to a missing file.**

- Source: `instructions/using-97.md`, "Findings within" bullet 11, **Refers to content the skill does not have.**

> The Overview says "You have eleven themed skills plus this bootstrap", and the map sends work to `security-and-trust-boundaries` (`using-97-13`) and `working-with-users-and-team` (`using-97-17`); neither is installed in this set, and unlike debugging (`using-97-26` to `-28`) they get no fallback. The closing line points to `CONTENT-LICENSE.md` "for attribution and takedown policy", which is not in the skill's folder.

### using-sp

**using-sp sends work to skills missing from this set.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 8, **Refers to content the skill does not have: skills missing from this set.**

> `using-sp-05` and `-10` send the agent to brainstorming; `-09` names frontend-design; `-28` names subagent-driven-development, whose "Model Selection" rules and "Rulings I made" list `-29` and `-47` rely on; `codex-tools.md` names dispatching-parallel-agents and points to "`using-git-worktrees` Step 0 and `finishing-a-development-branch` Step 1" for how the detection signals of `-49` to `-51` are used; the Muse and Gemini files name prompt templates (`implementer-prompt.md`, `task-reviewer-prompt.md`, requesting-code-review's `./code-reviewer.md`; `-81`, `-89`). None is in the skill or in this set, so in this repository -05 and -10 cannot be followed and -28 cannot arise. `-11` names `superpowers:systematic-debugging`; the set has `systematic-debugging` with no namespace, and the skill does not say whether the one stands for the other.

**No rule leads a Gemini agent to its reference file.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet 9, **Refers to content it does not lead to: the Gemini reference file.**

> `using-sp-25`: "If your harness appears here, read its reference file for special instructions" lists Claude Code, Codex, Pi, Antigravity, Hermes Agent and Muse. `references/gemini-tools.md` (`using-sp-87` to `-93`) is not listed, though `-26` names `GEMINI.md`, so no rule leads a Gemini CLI agent to it.

### Documents (reported only)

#### PLANS.md

**PLANS asks how a test was seen failing, but does not have the rule behind it.**

- Source: `instructions/plans-md.md`, "Findings within" bullet 6, **Refers to a rule the document does not have: seeing a test fail.**

> The skeleton's `Validation` part asks, for each new or changed test, "how it was seen failing: written first, or the mutation tried" (`PLANS-88`). PLANS nowhere asks that a test be seen failing, says which failure counts, or says what "the mutation" is; the rule is in `coding-quality.md` (`coding-quality-92`), which PLANS does not name. A plan written to PLANS alone has the line without the rule behind it.

## Inconsistent strength marking in the lists

These are notes on the audit, not findings about the skills. The lists mark some kinds of passage differently from one another, and some pair rows rest on that marking. The plan's rule for the lists names "always", "must" and "never" as required and "prefer", "consider" and "when you can" as recommended. It names no rule for "should", plain statements, "invoke anyway", cross-references or `principles.md` commentary.

**"Invoke anyway" overrides: required in six lists, unclear in one.**

- Source: the lists' rows, and the error-traps list's footnote 1 on `error-traps-20`.
- `error-traps-20`, unclear: "If the change touches one of these domains even slightly, **invoke anyway** — the per-domain check is short and the bugs are not."
- `observability-15`, required: If the change adds an observability call to production code even slightly, **invoke anyway** — the cardinality and trace-context bugs are not.
- `refactor-21`, required: "If you're not sure whether a change counts as a refactor, **invoke anyway**"
- `build-tooling-26`, required: "If you're not sure whether a change counts as "authoring infrastructure," **invoke anyway** — the checklist is short and skipping it produces build scripts nobody understands."
- `domain-13`, required: "If you're not sure whether a change introduces a *new domain concept* (vs. a local helper), **invoke anyway** — the decisions are cheap, mismodeled domain concepts are not."
- `self-review-11`, required: "If the change is small but introduces real logic, **invoke anyway** — the checklist is short."
- `testing-05`, required: "If you're not sure whether a change counts as 'writing a test,' **invoke anyway**"
- The error-traps list marks its override unclear because it overrides the early-stage non-triggers; observability's override has the same position against `observability-12` and is marked required.

**The "See `principles.md`" line: required in one list, unclear in four, not listed in four.**

- Source: the lists' rows; the line itself is in each of those nine `SKILL.md` files. The first comparison batch flagged `clean-code-66` (plan, Milestone 3 progress).
- `clean-code-66`, required: See `principles.md` for the long-form distillations and source links.
- `api-design-74`, unclear: "See `principles.md` for the long-form distillations, citations, and source links."
- `refactor-68`, unclear: "See `principles.md` for the long-form distillations, citations, and source links."
- `build-tooling-110`, unclear: "See `principles.md` for the long-form distillations, citations, and source links."
- `domain-61`, unclear: "See `principles.md` for the long-form distillations, citations, and source links."
- The same line in error-traps, observability, self-review and testing has no row.

**"Agent application" paragraphs: left out by some lists, listed by others, at three strengths.**

- Source: the lists' "Files not listed as instructions" sections and Source columns.
- clean-code, api-design, testing, observability and refactor say they left these paragraphs out. domain-modeling, error-traps and self-review list rows from them and name the paragraph in the Source column. build-tooling says neither.
- Found by searching each row's passage in its `principles.md`: api-design (`api-design-76`, `-99`), build-tooling (`-118`, `-124`, `-130`, `-151`) and refactor (`refactor-76`, `-79`, `-82`, `-83`, `-88`, `-91`) also list rows from these paragraphs, with only the principle's heading as source. No such row was found in clean-code, testing or observability.
- required in the list: `api-design-76`, `error-traps-106`, `error-traps-111`, `build-tooling-124`, `build-tooling-130`, `refactor-76`, `refactor-82`, `refactor-83`, `refactor-91`, `self-review-68`, `self-review-73`, `self-review-77`, `self-review-81`, `self-review-86`, `self-review-90`
- unclear in the list: `domain-65`, `domain-67`, `error-traps-103`, `error-traps-108`, `build-tooling-118`, `refactor-79`, `self-review-75`, `self-review-83`
- recommended in the list: `api-design-99`, `build-tooling-151`, `refactor-88`
- Two strength-mismatch rows rest on such a row: clean-code-vs-refactor 9 (`refactor-88`) and testing-vs-self-review 3 (`self-review-77`). So do four contradiction rows: api-design-vs-domain 13 (`api-design-76`), self-review-vs-CLAUDE 2 and self-review-vs-coding-quality 1 (`self-review-77`), self-review-vs-PLANS 2 (`self-review-86`).

**Descriptive fragments of one `principles.md` paragraph at three strengths.**

- Source: the writing-clean-code list, 97/30 rows. The first comparison batch flagged `clean-code-93` and `-94` (plan, Milestone 3 progress).
- `clean-code-92`, recommended: every piece of knowledge should have a single, unambiguous, authoritative representation within a system. … occasional duplication for measured performance reasons (denormalization) is fine when it solves a real problem rather than an imagined one.
- `clean-code-93`, required: *Repetition in process calls for automation* — manual testing is slow and unreliable (use automated suites)
- `clean-code-94`, required: manual integration hurts (build on every check-in)
- `clean-code-95`, unclear: painful repeated processes should be standardized so there's only one way to do them.
- `clean-code-96`, unclear: *Repetition in logic calls for abstraction* — copy-pasted `if` and `switch` chains are the easiest violation to spot
- `-93` and `-94` state no imperative of their own and are marked required; `-96`, of the same form, is unclear under the list's own note d ("the instruction is implied, not stated"). Other lists mark such distillation text unclear (build-tooling note d, testing note 2, self-review note 3).

**A bare "should": unclear in most lists, recommended or required in some.**

- Source: the lists' rows.
- unclear in the list: `self-review-39`, `self-review-40`, `self-review-76`, `build-tooling-29`, `build-tooling-30`, `build-tooling-31`, `build-tooling-32`, `build-tooling-46`, `coding-quality-26`, `coding-quality-27`, `clean-code-95`, `testing-71`
- recommended in the list: `build-tooling-131`, `build-tooling-132`, `testing-81`, `testing-88`, `clean-code-92`, `coding-quality-72`
- required in the list: `coding-quality-12`
- build-tooling marks its `SKILL.md` "should" rows unclear because they sit in a rigid checklist (its note a), and its `principles.md` "should" rows recommended.
- Six strength-mismatch rows set a "should" marked unclear against a required passage: clean-code-vs-build-tooling 2, clean-code-vs-self-review 1, domain-vs-coding-quality 4, self-review-vs-CLAUDE 1 and 4, testing-vs-self-review 3. In build-tooling-vs-coding-quality 2, `coding-quality-12` ("should be mockable") is marked required.

**Plain statements with no modal verb: required in some lists, unclear in others.**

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

## Rows questioned

These rows stay in their sections above. The finding kind is in doubt, not the passages.

- `pairs/clean-code-vs-domain-findings.md` row 5 (strength mismatch). Both passages are marked required. They differ in scope: a domain type for every parameter, against a `dict` in a small script. That is a case-limited conflict, which the row's own reason describes ("Both hold only if "small script" is recorded as the reason"), not one instruction at two strengths.
- `pairs/clean-code-vs-self-review-findings.md` row 1 (strength mismatch). `clean-code-37` is a plain statement ("The legitimate space is …") with no modal verb, marked required; `self-review-40` says "should", marked unclear. The gap comes from how the two lists mark such wording (see the notes on strength marking above), not from the passages.
- `pairs/plan-review-vs-PLANS-findings.md` row 6 (strength mismatch). `PLANS-12` is a plain statement marked unclear; in rows 5, 7 and 10 of the same file the same kind of difference is called a difference in list marking, not a mismatch. Here `plan-review-19` does say "must not", so the row may stand, but it rests on the same marking question.

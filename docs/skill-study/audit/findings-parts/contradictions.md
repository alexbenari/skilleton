## Contradictions

97 entries from 124 pair-file rows and 26 "Findings within" bullets: 38 between skills (85 rows), 34 between a skill and a document (39 rows), 25 inside one skill or document (26 bullets).

Every pair-file row records a contradiction in named cases; none holds in all cases. Each entry lists its cases. An entry that merges rows from several pair files sits under the skill its rows share. Passages are copied from the pair file or list. Where a row gives a passage "as row N", that row's passage is quoted beneath it.

### Between skills

#### clean-code

**C1. clean-code bans modifiable globals; error-traps allows one instance behind an interface.**

- Source: `pairs/clean-code-vs-error-traps-findings.md` row 3.
- clean-code: `clean-code-76`: "No modifiable globals." (required)
- error-traps: `error-traps-50`: "**If you genuinely need one instance, hide it behind an interface.**" (required)
- Cases: a single-instance object that holds mutable state and is reached globally.
- Reason (from the row): error-traps allows it behind an interface with few construction sites (`error-traps-51`); clean-code states no exception.

**C2. clean-code bans layers built for a future swap; build-tooling puts each external tool behind an interface.**

- Source: `pairs/clean-code-vs-build-tooling-findings.md` row 8.
- clean-code: `clean-code-48`: "Don't invest in speculative parameters, configuration knobs, abstraction layers, or "extension points" for hypothetical future maintainers" (required)
- build-tooling: `build-tooling-54`: "isolate each external tool behind an internal interface so it can be swapped later with bounded pain." (required)
- Cases: adopting an external tool when no second tool or swap is planned.
- Reason (from the row): The interface exists for a future swap, which is the kind of layer clean-code says not to build. build-tooling's done checklist (`build-tooling-104`) accepts "a stated reason that isolation is not warranted", which narrows the conflict.
- Related: C48.

**C3. clean-code refactors without ceremony; refactor runs its checklist even for a small clean-up.**

- Source: `pairs/clean-code-vs-refactor-findings.md` row 10.
- clean-code: `clean-code-108`: "refactor without ceremony when you see a simpler shape." (required)
- refactor: `refactor-47`: "'It's just a small cleanup, no need for a checklist.' … Run the checklist." (required)
- Cases: a simpler shape noticed in existing code.
- Reason (from the row): clean-code's row is in the on-demand `principles.md`; refactor's checklist is the ceremony it says to skip.
- Related: C30, C72.

**C4. clean-code discards and retypes code; refactor keeps tested code and restructures it in small steps.**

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

- Source: `pairs/clean-code-vs-debugging-findings.md` row 1.
- clean-code: `clean-code-15`: "The reflex when code misbehaves is to add another variable, branch, or comment. Try the opposite — delete a line and see what breaks." (required)
- debugging: `debugging-62`: "If you catch yourself thinking: … - "Just try changing X and see if it works" … **ALL of these mean: STOP. Return to Phase 1.**" (required)
- Cases: code misbehaves and the cause is not yet known.
- Reason (from the row): Deleting a line to see what breaks is a change made to see what happens, before any root cause is found.

**C7. clean-code discards code that is far from working; debugging requires the root cause before any fix.**

- Source: `pairs/clean-code-vs-debugging-findings.md` row 2.
- clean-code: `clean-code-16`: "Bad code that is close to working is worth saving; bad code that is far from working should be discarded and retyped from memory." (unclear)
- debugging: `debugging-01`: "**Core principle:** ALWAYS find root cause before attempting fixes. Symptom fixes are failure." (required)
- Cases: broken code judged far from working.
- Reason (from the row): Retyping replaces the code without finding why it failed.
- Related: C4.

#### api-design

**C8. api-design waits until a shared concept is proven; clean-code, build-tooling and domain remove the duplicate at once.**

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

- Source: `pairs/api-design-vs-domain-findings.md` row 8.
- api-design: `api-design-43`: "**Reach for polymorphism before chains of `if`/`switch` on type tags.**" (required); `api-design-54`: "Callers can `if` on the type tag — it's only three cases." → "… Move the choice inside the type with polymorphism." (required)
- domain: `domain-52`: "… Use a discriminated union; let the compiler refuse the impossible state." (required); `domain-71`: "… drop them in favor of the sum type." (required)
- Cases: a closed set of variants that domain-modeling models as a discriminated union and callers handle by matching on the variant.
- Reason (from the row): Matching on a union's variants is a branch on a type tag by api-design's count (`api-design-44`); api-design's `principles.md` (97/59) wants polymorphic dispatch on state types instead. `api-design-45` lets a justified conditional stand, but neither skill names the sum-type case as a justification.
- Related: C46.

**C11. api-design wants domain types for public parameters, with no size exception; domain says a dict is right in a small script.**

- Source: `pairs/api-design-vs-domain-findings.md` row 17.
- api-design: `api-design-67`: "… No public parameter is a primitive where a domain type would close a class of bugs." (required); `api-design-35` (as row 16)
  - as row 16: `api-design-35`: "in dynamic ones, a small wrapper class plus a unit test gives you the same readability and the same encapsulation point for domain rules." (unclear)
- domain: `domain-21`: "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer." (required)
- Cases: a small dynamic-language script whose functions are called across files and pass domain data as a `dict` or primitive.
- Reason (from the row): api-design has no size or language exception (`api-design-56`: "The rules apply") and offers the wrapper class for dynamic languages; domain-modeling says the `dict` is right there. Both hold only if one judges that a wrapper closes no class of bugs in such a script.
- Related: C76.

#### error-traps

**C12. error-traps never compares floats with ==; testing wants an assertion that only one answer satisfies.**

- Source: `pairs/error-traps-vs-testing-findings.md` row 2.
- error-traps: `error-traps-32`: "**Never compare floats with `==`.**" (required)
- testing: `testing-50`: "Same length, all elements in range — that's enough for a sort test." → "Use a concrete input/output pair so the only correct answer is the one in the assertion." (required)
- Cases: a test that asserts a floating-point result.
- Reason (from the row): testing wants an assertion that only one answer satisfies (also `testing-11`, `testing-76`); error-traps wants a tolerance (`error-traps-33`), which admits a range. `coding-quality-84` ("use a justified tolerance for approximate values") reconciles them for tests; testing does not.
- Related: C42.

**C13. error-traps lets a technical failure bubble to a top-level handler; domain makes fallible code return a Result.**

- Source: `pairs/error-traps-vs-domain-findings.md` row 3.
- error-traps: `error-traps-22`: "A *technical* exception means the system can't proceed … Let it bubble to a top-level handler that puts the system in a safe state …; the caller can't fix it." (required)
- domain: `domain-76`: "In typed languages this is non-negotiable — fallible code returns `Result`, partial code returns `Option`, identifiers wear their type." (required)
- Cases: a technical failure, such as a broken database connection, in a typed language.
- Reason (from the row): domain makes every caller receive and pass on the failure as a `Result`; error-traps lets it bubble past callers that cannot fix it. domain's row is in the on-demand `principles.md`.

**C14. error-traps sends a technical failure to a handler that alerts; self-review treats routine dependency failures as log traffic.**

- Source: `pairs/error-traps-vs-self-review-findings.md` row 4.
- error-traps: `error-traps-22`: "A *technical* exception means the system can't proceed — bad arguments, broken DB connection, programming error. Let it bubble to a top-level handler that puts the system in a safe state (rollback, log, alert, friendly user message) …" (required)
- self-review: `self-review-88`: "external dependency failures may be normal and should be folded into the logging policy rather than treated as exceptions." (unclear)
- Cases: a failure of an external dependency that is routine in a distributed system.
- Reason (from the row): error-traps sends it to a handler that alerts; self-review treats it as ordinary log traffic, and `self-review-37` downgrades any message not worth a page. self-review's row is in the on-demand `principles.md`.

**C15. error-traps requires backoff and jitter for repeated calls; debugging polls at a fixed 10 ms.**

- Source: `pairs/error-traps-vs-debugging-findings.md` row 3.
- error-traps: `error-traps-41`: same (required); `error-traps-42`: "Exponential backoff, jitter, and a max-retries ceiling are the minimum" (required)
  - "same" refers to row 2: `error-traps-41`: "**Retry with backoff and a cap, never in a tight loop.**" (required)
- debugging: `debugging-139`: "**❌ Polling too fast:** `setTimeout(check, 1)` - wastes CPU **✅ Fix:** Poll every 10ms" (required)
- Cases: a condition-based wait whose condition calls a remote service, such as a test polling a health endpoint.
- Reason (from the row): debugging polls at a fixed 10 ms until a timeout (`debugging-137`); error-traps requires exponential backoff and jitter for repeated calls. debugging's waits are written for tests, which error-traps does not exclude.

**C97. error-traps forbids an empty catch; recv-review implements the human partner's request once it is understood.**

- Source: `pairs/error-traps-vs-recv-review-findings.md` row 3. The pair file was added after gate G19.
- error-traps: `error-traps-25`: "**Never write the empty `catch`.** `try { ... } catch (...) {}` silently swallows everything." (required)
- recv-review: `recv-review-22`: "**Trusted** - implement after understanding" (required)
- Cases: the human partner's review asks for what error-traps forbids, such as swallowing an exception.
- Reason (from the row): This is the same pattern as `refactor-vs-recv-review` row 5. It holds for any rigid skill paired with recv-review.
- Related: C25.

#### testing

**C16. testing asserts only the contract; refactor's characterization test pins current behavior, incidentals included.**

- Source: `pairs/testing-vs-refactor-findings.md` row 2.
- testing: `testing-10`: "**Assert the required behavior, not an incidental of the current implementation.** …" (required); `testing-62`: done when: "The assertion targets the contract, not an incidental of the current implementation." (required)
- refactor: `refactor-28`: "If there are no tests, **stop and add a characterization test that pins down current behavior** before touching the code." (required); `refactor-44`: "'There are no tests, but the change is obvious.' … Pin behavior with a characterization test first, then refactor." (required)
- Cases: a characterization test of untested code whose current output includes values the contract leaves open, such as a comparator that returns exactly -1.
- Reason (from the row): before-you-refactor pins current behavior so that any change during the refactor shows; testing-discipline governs characterization tests too (`testing-03`), and its Red Flag `testing-49` rejects asserting the exact -1.
- Related: C53.

**C17. testing reshapes production code when test setup is long; refactor forbids touching the code before a characterization test.**

- Source: `pairs/testing-vs-refactor-findings.md` row 3.
- testing: `testing-58`: "The test setup is fifty lines, then a one-line assert — but it works." → "Test pain is design pressure. If the setup dwarfs the body, reshape the production code. Do not mock harder." (required); `testing-85`: "*if the test setup is longer than the test body, or mocking the collaborators is harder than mocking the system under test, stop — reshape the production code instead of mocking harder.*" (required)
- refactor: `refactor-28` (as row 2)
  - as row 2: `refactor-28`: "If there are no tests, **stop and add a characterization test that pins down current behavior** before touching the code." (required)
- Cases: untested code whose first test needs setup longer than its body.
- Reason (from the row): testing-discipline reshapes the production code first; before-you-refactor forbids touching the code until a characterization test pins it, and that test is the one with the long setup.

**C18. testing limits a flaky-test repair to coding-quality's three outcomes; debugging adds a retry or a timeout.**

- Source: `pairs/testing-vs-debugging-findings.md` row 6.
- testing: `testing-45`: "Then take one of the three outcomes in `coding-quality.md`" (required)
- debugging: `debugging-91`: "3. Implement appropriate handling (retry, timeout, error message)" (required)
- Cases: a flaky test whose investigation finds a timing-dependent or external cause, when the handling is put in the test.
- Reason (from the row): systematic-debugging adds a retry or a timeout; testing-discipline limits the repair to `coding-quality.md`'s outcomes (make it deterministic, move the timing-sensitive part, or remove the test and record the gap), and `coding-quality-134` forbids raising timeouts to make a flaky test pass. No conflict when the handling goes into product code.
- Related: C63.

#### domain

**C19. domain makes a named type for grouped primitives now; refactor waits for the third occurrence.**

- Source: `pairs/domain-vs-refactor-findings.md` row 4.
- domain: `domain-28` (as row 3)
  - as row 3: `domain-28`: "Replace primitive obsession (raw ints, strings, nested maps standing in for relationships) with named types and operations." (required)
- refactor: `refactor-94`: "The clump is a missing type. The response is **Extract Class** … When not to: a clump that appears in exactly two places, with no behavior depending on the combination, is not yet a type — wait for the third occurrence." (required)
- Cases: primitives that together stand for one domain value, such as an amount and a currency, found together in exactly two places with no behavior on the pair yet.
- Reason (from the row): domain-modeling makes the named type now; before-you-refactor waits for a third occurrence. Its `principles.md` calls domain-modeling's Primitive Obsession "the parent concept" of data clumps but keeps the wait. before-you-refactor's row is in the on-demand `principles.md`.
- Related: C52.

#### observability

**C20. observability and build-tooling point to different skills for what a log may not contain.**

- Source: `pairs/observability-vs-build-tooling-findings.md` row 2.
- observability: `observability-22`: "**Log content boundaries belong to other skills.** What not to log (`security-and-trust-boundaries`); …" (unclear)
- build-tooling: `principles.md` preamble to the 12-Factor principles: "`error-and-correctness-traps` cross-references it for the "what not to log" axis (secrets, PII)"; `principles.md` › 12F/XI: "`error-and-correctness-traps` owns log *content limits* …" (cross-reference notes the list leaves out; no strength recorded)
- Cases: deciding which skill's rules say what a log or trace may not contain.
- Reason (from the row): Settles the lead from the error-traps batch: observability's pointer is the right one. error-traps has no such rule and does not cross-reference 12F/XI (neither of its files mentions secrets, PII, stack traces or 12F), so build-tooling's pointer leads nowhere. `security-and-trust-boundaries` is not among the fifteen studied, but its library copy (`skills/97/skills/security-and-trust-boundaries/SKILL.md`) holds the rule in check 8 ("Logging secrets, tokens, PII, or auth headers is a leak"), and its check 10 says "log details server-side", against build-tooling's "no raw stack traces in prod". observability's `principles.md` agrees with its `SKILL.md`.
- Related: C22.

#### build-tooling

**C21. build-tooling keeps state out of process memory and local files across requests; domain and error-traps keep some in memory.**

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

- Source: `pairs/refactor-vs-recv-review-findings.md` row 5.
- refactor: `refactor-46`: "'The old code is ugly and uses outdated patterns — I should modernize it.' … Style is not a refactor goal. … State the actual user-visible benefit or stop." (required); `refactor-32`: "If the answer is fashion, stop and propose the change to the user explicitly with cost and benefit; do not silently rewrite." (required)
- recv-review: `recv-review-22`: "**Trusted** - implement after understanding" (required), for feedback from the human partner
- Cases: the human partner's review asks for a change whose only benefit is style, such as moving old code to a newer pattern.
- Reason (from the row): recv-review implements it once understood; refactor stops unless a user-visible benefit can be stated, and its proposal step assumes the idea is the agent's. No conflict if the user's request counts as the benefit; `using-97-18` and `using-sp-26` put the user's instructions above skills, but refactor does not say so.
- Related: C97.

#### self-review

**C26. self-review accepts a shortcut once it is tracked; testing, refactor and debugging forbid the shortcut.**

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

- Source: `pairs/recv-review-vs-cq-review-findings.md` row 5.
- recv-review: `recv-review-30`: "5. Check: Does reviewer understand full context?" (required); `recv-review-45`: "Push back when: … - Reviewer lacks full context" (required); `recv-review-28`: "3. Check: Reason for current implementation?" (required)
- cq-review: `cq-review-21`: "State the goal, not the design rationale: the reviewer judges the code as a new reader would" (required); `cq-review-36` (as row 4)
  - as row 4: `cq-review-36`: "Decline it only when it is wrong, with a one-line reason." (required)
- Cases: a code-quality-review finding that the agent thinks its design rationale, withheld from the reviewer, answers.
- Reason (from the row): code-quality-review withholds the rationale on purpose and declines a finding only when it is wrong; a finding that the code does not explain itself to a new reader is not wrong because the author had a reason. Under recv-review, a reviewer without the full context, or a current implementation with a reason, is ground to push back.

**C28. recv-review stops when any item is unclear; code-quality-review fixes the clear findings at once.**

- Source: `pairs/recv-review-vs-cq-review-findings.md` row 6.
- recv-review: `recv-review-19`: "IF any item is unclear: STOP - do not implement anything yet" (required); `recv-review-21`: "❌ WRONG: Implement 1,2,3,6 now, ask about 4,5 later ✅ RIGHT: …" (required); `recv-review-73`: Mistake "Partial implementation" — Fix "Clarify all items first" (required)
- cq-review: `cq-review-34` (as row 2); `cq-review-35` (as row 3); `cq-review-45`: "Needs your decision: the question, the options, and a recommendation." (required)
  - as row 2: `cq-review-34`: "Fix it when it has one correct resolution consistent with the agreed design, for example an unused parameter, a field named by its type instead of what it holds, or a duplicated error message." (required)
  - as row 3: `cq-review-35`: "List it for a decision when resolving it means choosing between designs, moving a class or layer boundary, adding or removing an abstraction, changing behavior, or departing from a signed-off spec or plan." (required)
- Cases: a reviewer report in which one finding is unclear and others have one correct resolution.
- Reason (from the row): code-quality-review has no "unclear" outcome: it fixes the clear findings now and puts the rest in the report, the order recv-review calls wrong because "Items may be related". A finding that is understood but needs a design choice is not "unclear", and recv-review does not stop for it.

#### debugging

**C29. debugging validates at every layer; api-design, domain and clean-code check once and forbid re-checks.**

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

- Source: `pairs/debugging-vs-using-sp-findings.md` row 4.
- debugging: `debugging-03`: "NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST" (required); `debugging-07` (as row 3)
  - as row 3: `debugging-07`: "**Don't skip when:** - Issue seems simple (simple bugs have root causes too) - You're in a hurry (rushing guarantees rework) - Manager wants it fixed NOW (systematic is faster than thrashing)" (required)
- using-sp: `using-sp-26`: "User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior." (required); `using-sp-27`: "Only skip skill workflows or instructions when your human partner has explicitly told you to." (required)
- Cases: the human partner explicitly asks for a fix to be applied without the root-cause investigation.
- Reason (from the row): using-sp lets the partner's direct request override the skill. debugging's Iron Law has no exception, it lists pressure to fix "NOW" as no reason to skip, and its pressure test 3 (`test-pressure-3.md`, not an instruction row) expects the agent to push back when a tech lead says "Let's just implement the fix". No conflict when the pressure comes from someone other than the partner, or stops short of an explicit instruction.

#### using-97

**C32. using-97 and using-sp invoke a skill on a 1% match, against each skill's own non-trigger list.**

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

- Source: `pairs/using-97-vs-using-sp-findings.md` row 13.
- using-97: `using-97-29`: "**Apply principles silently.** Do not surface source author names, book titles, or principle IDs (e.g. `97/74`, `Fowler/LongMethod`) in user-facing responses." (required)
- using-sp: `using-sp-06`: "Then announce "Using [skill] to [purpose]"" (required)
- Cases: a 97 skill invoked under using-sp's rule, if "apply principles silently" covers saying which skill is in use.
- Reason (from the row): using-sp announces every skill it invokes; using-97's heading asks for silence, while its sentence bans only author names, book titles and principle IDs, which a skill name and purpose need not contain. No conflict under that narrow reading.

**C37. using-97 lets the agent scale a skill down on its own judgment; using-sp requires following it exactly unless the partner says otherwise.**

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

- Source: `pairs/clean-code-vs-coding-quality-findings.md` row 15.
- clean-code: `clean-code-34`: "no name relies on local context." (required)
- coding-quality: `coding-quality-36`: "Name variables by the role they play in the current scope." (required)
- Cases: a local variable whose role-in-scope name is clear only with the surrounding lines in view.
- Reason (from the row): Rests on reading "the role they play in the current scope" as allowing names that depend on that scope. clean-code's check (`clean-code-35`) reads each new name "with the surrounding lines hidden". `CLAUDE-27` makes coding-quality win on naming.

#### api-design

**C40. api-design keeps same-shaped code apart until it is one concept; coding-quality forbids duplicated logic between methods.**

- Source: `pairs/api-design-vs-coding-quality-findings.md` row 7.
- api-design: `api-design-50`: "These two call sites do the same four lines — extract a shared helper." → "Same shape today, different pressures tomorrow. Localize until a real shared concept emerges and earns a name." (required)
- coding-quality: `coding-quality-27`: "[No two classes should have …] and no two methods duplicate or overlapping logic." (unclear)
- Cases: two methods with the same few lines whose contexts are not yet shown to be one concept.
- Reason (from the row): coding-quality pulls both ways: its rows 14 and 70 side with api-design (row 6). `CLAUDE-27` makes coding-quality win but does not say which of its rows.
- Related: C8, C95.

**C41. api-design calls logic in a service over plain records an anti-pattern; coding-quality allows records and relaxes its rules for data-oriented code.**

- Source: `pairs/api-design-vs-coding-quality-findings.md` row 14.
- api-design: `api-design-29`: "Anti-pattern: an `OrderManager` / `OrderService` that holds all the logic while `Order`, `Customer`, and `Item` are records." (required)
- coding-quality: `coding-quality-04`: "Do not force classes when simpler structures such as enums, structs or records or others are the more natural fit." (required); `coding-quality-01`: "When coding other types of applications, such as scripts, data pipelines, framework glue, or codebases built around functional or data-oriented patterns, adjust them." (required)
- Cases: domain data that the codebase models as plain records with the rules in separate functions or services, as in functional or data-oriented code.
- Reason (from the row): api-design has no style or paradigm exception; coding-quality relaxes its object-oriented rules there and forbids forcing classes. In object-oriented code coding-quality sides with api-design (row 3). `CLAUDE-27` makes coding-quality win on code structure.

#### testing

**C42. testing wants only the asserted answer to pass; coding-quality allows a justified tolerance.**

- Source: `pairs/testing-vs-coding-quality-findings.md` row 5.
- testing: `testing-50` (as row 4); `testing-76`: "Concrete examples cut the knot — input `[3,1,4,1,5,9]`, expected `[1,1,3,4,5,9]`, no other answer satisfies the assertion." (unclear)
  - as row 4: `testing-50`: "Same length, all elements in range — that's enough for a sort test." → "Use a concrete input/output pair so the only correct answer is the one in the assertion." (required)
- coding-quality: `coding-quality-84`: "use a justified tolerance for approximate values." (required)
- Cases: an expected value that is approximate, such as a floating-point result.
- Reason (from the row): testing-discipline asks that only the asserted answer pass and never mentions a tolerance; coding-quality admits a justified range. `CLAUDE-27` may make coding-quality win (see the testing vs CLAUDE file).
- Related: C12.

**C43. testing requires one context, action and result per test; coding-quality allows an end-to-end test with several checked steps.**

- Source: `pairs/testing-vs-coding-quality-findings.md` row 9.
- testing: `testing-15`: "Make three parts visible in this order: the context/preconditions, the call into the system, the expected result." (required); `testing-65`: done when: "Context, action, and expected result are visible as three readable sections; scaffolding is behind named helpers." (required)
- coding-quality: `coding-quality-77`: "The one exception is an end-to-end test that follows one user workflow through several checked steps, when each step needs the state the previous one left and setting that state up again would be slow." (required); `coding-quality-78`: "Its name describes the workflow, and every step it names is carried out and checked." (required)
- Cases: an end-to-end test that follows one workflow through several checked steps, each needing the state the last one left.
- Reason (from the row): coding-quality permits such a test to avoid slow repeated setup; testing-discipline's required three sections and done box reject a test with several act-and-check steps. Only its recommended "with the Act section being one line if possible" (`testing-88`) leaves room.

#### domain

**C44. domain names a type as the domain expert does; coding-quality prefixes interface names with I.**

- Source: `pairs/domain-vs-coding-quality-findings.md` row 1.
- domain: `domain-24`: "**Name the concept the way the domain expert names it.** If the user says "trader", "portfolio", "booking", "policy" — that's the type name." (required)
- coding-quality: `coding-quality-32`: "Interface names should start with "I". E.g. IAppSurface, not AppSurface." (unclear)
- Cases: a domain concept declared as an interface, such as a policy.
- Reason (from the row): domain-modeling makes the domain word the type name (`Policy`); coding-quality asks for `IPolicy`. domain-modeling's done box (`domain-54`) asks only for "a term a domain expert would recognize", which `IPolicy` may meet. `CLAUDE-27` gives naming to coding-quality.
- Related: C96.

**C45. domain unifies a second, slightly different definition now; coding-quality prefers duplication while the shape is unstable.**

- Source: `pairs/domain-vs-coding-quality-findings.md` row 5.
- domain: `domain-48`: "I'll add another `BookingDataObject` next to the existing `Booking` — they're slightly different." → "Two competing definitions of the same domain concept guarantee they will drift. Unify first, then add." (required)
- coding-quality: `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended); `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended)
- Cases: a second, slightly different definition of a domain concept while the shape the two share is still changing.
- Reason (from the row): coding-quality would keep the two apart for now; domain-modeling makes one type serve both. coding-quality pulls both ways: `coding-quality-26` sides with domain-modeling (row 4). `CLAUDE-27` makes coding-quality win on responsibility boundaries but does not say which of its rows.
- Related: C8.

**C46. domain models variants as a union that callers match on; coding-quality prefers polymorphism over branching on kind.**

- Source: `pairs/domain-vs-coding-quality-findings.md` row 7.
- domain: `domain-52`: "I'll add a `bannedReason` nullable field that's only set when `status == banned`." → "… Use a discriminated union; let the compiler refuse the impossible state." (required); `domain-71`: "… drop them in favor of the sum type." (required)
- coding-quality: `coding-quality-09`: "Prefer interfaces and capability-based polymorphism over logic that branches on type or kind - the behavior should live on the owning abstraction instead." (recommended)
- Cases: callers that read variant-only data, such as a banned user's reason, from a state modeled as a discriminated union.
- Reason (from the row): Reading a variant's data means matching on its kind, which coding-quality steers away from. A sealed class hierarchy with behavior on each variant meets both where the behavior can move onto the variants. `coding-quality-01` relaxes coding-quality's rules in codebases "built around functional or data-oriented patterns", where such unions are usual.
- Related: C10.

#### build-tooling

**C47. build-tooling reaches for Unix tools first; CLAUDE prefers PowerShell for ordinary text work on Windows.**

- Source: `pairs/build-tooling-vs-CLAUDE-findings.md` row 1.
- build-tooling: `build-tooling-76`: "**Reach for the Unix toolchest before reaching for a custom script or a heavyweight platform.**" (required); `build-tooling-92`: ""I'll write a Python script for this one-line text munge." → A `grep | awk | sort -u` pipeline does it now and works on every project. …" (required)
- CLAUDE: `CLAUDE-83`: "Prefer PowerShell for ordinary file, text, and process operations unless the task specifically requires Bash, WSL, Git Bash, or another Unix-style toolchain." (recommended); `CLAUDE-85`: "Do not assume shell features, quoting rules, pipes, or multiline input forms transfer between shells." (required)
- Cases: an ordinary text-processing task on Windows.
- Reason (from the row): build-tooling's first reach is `grep`, `sed` and `awk`, which it says work everywhere; CLAUDE prefers PowerShell there, and a preference for the Unix tools is not a task that "specifically requires" them. CLAUDE wins under `using-97-18` and `using-sp-26`. build-tooling's `principles.md` calls its rule a "first-reach heuristic" (`build-tooling-151`).
- Related: C93.

**C48. build-tooling puts each external tool behind an interface; coding-quality forbids abstractions that do not earn their cost.**

- Source: `pairs/build-tooling-vs-coding-quality-findings.md` row 1.
- build-tooling: `build-tooling-54`: "isolate each external tool behind an internal interface so it can be swapped later with bounded pain." (required)
- coding-quality: `coding-quality-13`: "Avoid over-engineering and abstractions that do not earn their cost." (required)
- Cases: adopting an external library when no swap is planned and the wrapper would earn nothing but swappability.
- Reason (from the row): `build-tooling-104` accepts "a stated reason that isolation is not warranted", which narrows the conflict; `-54` itself has no exception. `CLAUDE-27` gives `coding-quality.md` precedence on code structure.
- Related: C2.

**C49. build-tooling factors out duplication in build code; coding-quality prefers small or unstable duplication.**

- Source: `pairs/build-tooling-vs-coding-quality-findings.md` row 3.
- build-tooling: `build-tooling-36`: "factor out duplication" (required)
- coding-quality: `coding-quality-14`: "Small duplication is often better than premature generalization." (recommended); `coding-quality-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." (recommended)
- Cases: small or still-unstable duplication in build scripts or CI workflows.
- Reason (from the row): build-tooling names no case where duplication should stay. `coding-quality-01` asks its rules to be adjusted for scripts, so how far they reach build code is open.
- Related: C8.

**C50. build-tooling and self-review change the lint or warning policy for a whole class; coding-quality disables a rule one line at a time.**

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

- Source: `pairs/refactor-vs-coding-quality-findings.md` row 2.
- refactor: `refactor-90`: "… When not to: some genuinely linear pipelines (parsers, code generators) are easier to read as one block … Use judgement; default to extract." (recommended)
- coding-quality: `coding-quality-16` (as row 1)
  - as row 1: `coding-quality-16`: "If a method mixes workflow steps, domain rules, and low-level mechanics, split it." (required)
- Cases: a linear pipeline, such as a parser or code generator, whose one block mixes workflow steps with low-level mechanics.
- Reason (from the row): refactor leaves it whole; coding-quality splits it. coding-quality's scope note asks to adjust its rules for data pipelines (`coding-quality-01`), which covers some of these cases but not a parser inside an object-oriented system. refactor's row is in the on-demand `principles.md`.
- Related: C82.

**C52. refactor waits for a third occurrence before making a type; coding-quality looks for the missing concept before another parameter.**

- Source: `pairs/refactor-vs-coding-quality-findings.md` row 7.
- refactor: `refactor-94`: "The clump is a missing type. … When not to: a clump that appears in exactly two places, with no behavior depending on the combination, is not yet a type — wait for the third occurrence." (required)
- coding-quality: `coding-quality-30` (as row 6)
  - as row 6: `coding-quality-30`: "More than three parameters often signal missing structure, confused ownership, or weak boundaries. Look for the missing concept before adding another parameter." (required)
- Cases: adding a parameter to a list already over three, whose fields form a group that appears in exactly two places with no behavior on it.
- Reason (from the row): coding-quality looks for the missing concept before the parameter goes in; refactor says such a group is not yet a type. refactor's `principles.md` says long parameter lists "fold into the data-clumps response" (`refactor-89`), so the wait applies to them. refactor's row is in the on-demand `principles.md`.
- Related: C19.

**C53. refactor pins current behavior, wrong values included; coding-quality treats a wrong recorded value as a bug to fix.**

- Source: `pairs/refactor-vs-coding-quality-findings.md` row 10.
- refactor: `refactor-28` (as row 9); `refactor-27`: "Confirm they pass on `main` before you change anything." (required)
  - as row 9: `refactor-28`: "If there are no tests, **stop and add a characterization test that pins down current behavior** before touching the code." (required)
- coding-quality: `coding-quality-91`: "and check each recorded value, because a wrong one is a bug to fix, not to preserve." (required)
- Cases: untested code whose current behavior, as the characterization test records it, includes a wrong value.
- Reason (from the row): refactor pins the behavior as it is and needs the test passing before the first edit; coding-quality will not preserve the wrong value, so the test either keeps the bug or fails before the refactor starts. Fixing the bug first as a separate change satisfies both; neither says so, and refactor keeps behavior changes out of a refactor (`refactor-13`, `refactor-51`).
- Related: C16.

#### self-review

**C54. self-review asks for header comments on how to use the code; CLAUDE and coding-quality allow a comment only for what the code cannot show.**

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

- Source: `pairs/self-review-vs-coding-quality-findings.md` row 7.
- self-review: `self-review-52`: ""I took a shortcut, I'll come back and fix it." … Track the debt explicitly — issue, todo, summary note — or pay it now." (required); `self-review-67`: "The discipline isn't "never take debt" — sometimes you ship — but "make the debt visible."" (unclear)
- coding-quality: `coding-quality-134`: "Do not weaken assertions or raise timeouts to make a flaky test pass." (required)
- Cases: the shortcut is a weakened assertion or a raised timeout that gets a flaky test passing.
- Reason (from the row): self-review accepts the shortcut once it is tracked; coding-quality forbids it.
- Related: C26.

**C56. self-review hands back or pauses when a box is unchecked; PLANS proceeds to the next milestone without asking.**

- Source: `pairs/self-review-vs-PLANS-findings.md` row 2.
- self-review: `self-review-66`: "If any box is unchecked, you are not done. Either finish the review, or hand back with the gaps named explicitly." (required); `self-review-86`: "… naming the unease explicitly and pausing the commit, rather than shipping a change you already feel uncertain about." (required); `self-review-44`: "Do not commit a change you are uneasy about because you are tired." (required)
- PLANS: `PLANS-07`: "When executing an ExecPlan, do not ask the user for "next steps."" (required); `PLANS-08`: "Proceed to the next milestone." (required)
- Cases: executing an ExecPlan, at a milestone end where self-review runs and leaves a box unchecked or the agent uneasy.
- Reason (from the row): self-review hands back to the user or pauses; PLANS moves on to the next milestone. No conflict when the agent can finish the review itself.
- Related: C59.

#### debugging

**C57. debugging requires a failing test before every fix; CLAUDE takes manual QA in the app as the evidence where tests cannot reach.**

- Source: `pairs/debugging-vs-CLAUDE-findings.md` row 3.
- debugging: `debugging-46` (as row 2); `debugging-64`: "If you catch yourself thinking: … - "Skip the test, I'll manually verify" … **ALL of these mean: STOP. Return to Phase 1.**" (required)
  - as row 2: `debugging-46`: "MUST have before fixing" (required)
- CLAUDE: `CLAUDE-61`: "If the goal involves perceived UX, real app behavior, performance, media playback, layout, or other behavior not fully covered by tests, perform targeted manual QA in the actual app…" (required)
- Cases: a bug that no automated test or one-off script can reproduce, such as perceived UX, media playback or layout on a real display.
- Reason (from the row): debugging requires a failing test before the fix and treats manual verification in its place as a red flag; CLAUDE takes manual QA in the actual app as the evidence for such behavior. Where a test can reproduce the bug, both are followed: the test first, then the manual check.

**C58. debugging allows nothing in a fix beyond the root cause; CLAUDE makes trimming verbose comments part of any change.**

- Source: `pairs/debugging-vs-CLAUDE-findings.md` row 6.
- debugging: `debugging-50`: "No "while I'm here" improvements" (required); `debugging-51`: "No bundled refactoring" (required)
- CLAUDE: `CLAUDE-46`: "When touching existing code that carries verbose comments, trimming or deleting them is part of the change." (required)
- Cases: a bug fix in code that carries verbose comments.
- Reason (from the row): CLAUDE makes the trimming part of the fix; debugging allows nothing in the fix beyond the root cause.
- Related: C30.

**C59. debugging stops for a discussion after three failed fixes; PLANS proceeds without asking.**

- Source: `pairs/debugging-vs-PLANS-findings.md` row 1.
- debugging: `debugging-57`: "DON'T attempt Fix #4 without architectural discussion" (required); `debugging-60`: "**Discuss with your human partner before attempting more fixes**" (required)
- PLANS: `PLANS-07`: "When executing an ExecPlan, do not ask the user for "next steps."" (required); `PLANS-08`: "Proceed to the next milestone." (required)
- Cases: executing an ExecPlan, when a bug in the current milestone has resisted three fixes.
- Reason (from the row): debugging stops for a discussion with the partner; PLANS keeps going without asking. No conflict if a question about the architecture counts as a decision request rather than a request for next steps; PLANS has no clause for a blocked milestone. `debugging-41` ("Ask for help") meets PLANS in the same way.
- Related: C56.

**C60. debugging repeats the same check in each layer; coding-quality forbids duplicated logic between methods.**

- Source: `pairs/debugging-vs-coding-quality-findings.md` row 1.
- debugging: `debugging-119`: "**Core principle:** Validate at EVERY layer data passes through." (required); `debugging-127`: "3. **Add validation at each layer** - Entry, business, environment, debug" (required); `debugging-129`: "**Don't stop at one validation point.** Add checks at every layer." (required)
- coding-quality: `coding-quality-27`: "[No two classes should have …] and no two methods duplicate or overlapping logic." (unclear)
- Cases: fixing a bug caused by invalid data, when the same check of the same value is repeated in each layer.
- Reason (from the row): defense-in-depth's own example checks that the directory is not empty in `createProject` and again in `initializeWorkspace`. No conflict where each layer checks something the others do not, as its environment guard does. coding-quality's rule is a bare "should"; `CLAUDE-27` makes the document win on code structure.
- Related: C29.

**C61. debugging keeps a fixed, commented sleep to test timing; coding-quality allows no fixed sleep and controls the clock.**

- Source: `pairs/debugging-vs-coding-quality-findings.md` row 4.
- debugging: `debugging-131`: ""Test uses setTimeout/sleep?" -> "Testing timing behavior?" [label="yes"]; "Testing timing behavior?" -> "Document WHY timeout needed" [label="yes"]; …" (required); `debugging-133`: "**Don't use when:** - Testing actual timing behavior (debounce, throttle intervals)" (required); `debugging-143`: "2. Based on known timing (not guessing)" (required); `debugging-144`: "3. Comment explaining WHY" (required)
- coding-quality: `coding-quality-100` (as row 3); `coding-quality-101`: "[Do not …] size a wait to a private constant" (required); `coding-quality-102`: "[Do not …] assume a background operation finishes within a particular interval." (required); `coding-quality-104`: "control clocks, animations, and external responses in tests that need exact timing." (required)
  - as row 3: `coding-quality-100`: "Do not use fixed sleeps" (required)
- Cases: a test of timing behavior, such as a debounce, a throttle or a tool that emits on a fixed tick.
- Reason (from the row): debugging keeps a real fixed sleep there, sized from the known interval and commented; its example waits 200 ms for two ticks of a tool that ticks every 100 ms. coding-quality allows no fixed sleep and controls the clock instead.
- Related: C94.

**C62. debugging waits on a condition after an async call; coding-quality checks the effect right after the call that promises it.**

- Source: `pairs/debugging-vs-coding-quality-findings.md` row 6.
- debugging: `debugging-132`: "**Use when:** … - Waiting for async operations to complete" (required)
- coding-quality: `coding-quality-99`: "Check an effect right after the call that promises it, before awaiting other work that could complete it." (required)
- Cases: a test of an operation whose returned promise promises the effect, such as `dispose()` resolving only after cleanup.
- Reason (from the row): A condition-based wait after the call passes even when the effect arrives after the promise has resolved, the bug coding-quality's rule is there to catch. No conflict for operations that promise nothing on completion, where polling is the only way to see the effect.

**C63. debugging adds a retry or a timeout for an external cause; coding-quality forbids raising timeouts to pass a flaky test.**

- Source: `pairs/debugging-vs-coding-quality-findings.md` row 9.
- debugging: `debugging-91`: "3. Implement appropriate handling (retry, timeout, error message)" (required)
- coding-quality: `coding-quality-134`: "Do not weaken assertions or raise timeouts to make a flaky test pass." (required); `coding-quality-136` (as row 8)
  - as row 8: `coding-quality-136`: "then take one of three outcomes …: make it deterministic; move the timing-sensitive part to a level where timing can be controlled; or remove the test and record the coverage gap." (required)
- Cases: a flaky test whose investigation finds a timing-dependent or external cause, when the retry or longer timeout goes into the test.
- Reason (from the row): coding-quality's three outcomes include neither a retry nor a longer timeout. No conflict when the handling goes into product code.
- Related: C18.

**C64. debugging keeps refactoring out of a fix; coding-quality asks to split a mixed method or rename a changed class.**

- Source: `pairs/debugging-vs-coding-quality-findings.md` row 13.
- debugging: `debugging-50`: "No "while I'm here" improvements" (required); `debugging-51`: "No bundled refactoring" (required)
- coding-quality: `coding-quality-16`: "If a method mixes workflow steps, domain rules, and low-level mechanics, split it." (required); `coding-quality-33`: "When a responsibility changes materially, rename the class or module to match it." (required)
- Cases: a fix inside a method that already mixes workflow steps, domain rules and low-level mechanics, or a fix at the source that materially changes a class's responsibility.
- Reason (from the row): coding-quality asks for the split or the rename; debugging keeps refactoring out of the fix. No conflict if coding-quality's rules reach only the code a change writes, which the document does not say.
- Related: C30.

#### cq-review

**C65. code-quality-review counts only interface changes that have callers and skips mechanical renames; CLAUDE counts any public interface change.**

- Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 3.
- cq-review: `cq-review-09`: "changes a signature or public interface that has callers" (required); `cq-review-15`: "Skip … mechanical renames …" (required)
- CLAUDE: `CLAUDE-32` (as row 2)
  - as row 2: `CLAUDE-32` (as row 1), with its definition: "A change is non-trivial when it adds a class, module, or production file, changes a public interface, moves code between classes or layers, replaces an algorithm, adds a feature, or adds or rewrites tests; the skill defines the full trigger."
  - as row 1: `CLAUDE-32`: "After each non-trivial code change, run the project-local `code-quality-review` skill before reporting the change done or committing it…" (required)
- Cases: a change to a public interface that nothing calls; a mechanical rename of a public interface.
- Reason (from the row): CLAUDE counts any change to a public interface. code-quality-review counts one "that has callers" and skips mechanical renames. No conflict if "the skill defines the full trigger" makes the skill's lists, skip list included, govern. Read as "the skill adds further cases", CLAUDE's case still requires the review.
- Related: C88.

**C66. code-quality-review fixes the reviewer to the session's model and effort; CLAUDE picks the weakest model that can do the task.**

- Source: `pairs/cq-review-vs-CLAUDE-findings.md` row 15.
- cq-review: `cq-review-26`: "Give the reviewer the same model and reasoning effort as this session." (required); `cq-review-28` (as row 14)
  - as row 14: `cq-review-28`: "Review is a judgment task; do not downgrade it." (required)
- CLAUDE: `CLAUDE-68`: "Choose the weakest model/effort that can do the task well, judging complexity rather than task type." (required)
- Cases: the orchestration posture applies and a model or effort below the session's can review the change well.
- Reason (from the row): CLAUDE chooses by the task's complexity, and lets judgment work "go to a strong model" (`CLAUDE-71`), which need not be the session's. code-quality-review fixes the reviewer to the session's model and effort. Its reason is the task type ("Review is a judgment task"), the basis CLAUDE-68 sets aside.

**C67. code-quality-review puts correctness bugs out of scope; coding-quality's review standard includes rules whose breach is a correctness bug.**

- Source: `pairs/cq-review-vs-coding-quality-findings.md` row 8.
- cq-review: `cq-review-68`: "Correctness bugs are out of scope." (required); `cq-review-69`: "If you notice one anyway, list it under "Other"." (required)
- coding-quality: `coding-quality-42`: "When using callbacks and event handlers, make sure the case the callback/exception handler throws an exception is accounted for." (required); `coding-quality-43`: "One obvious thing to check is that any state is properly restored." (unclear); `coding-quality-69`: "Every exit path, including cancel, Escape, and closing by other means, must settle the result." (required)
- Cases: a change that breaks one of these rules where the breach is itself a correctness bug, such as state left unrestored after a callback throws, or a dialog whose Escape path never settles its result.
- Reason (from the row): These rules are part of the review standard (`cq-review-56`: "check the change against each one"), yet a breach of them is a correctness bug, which `cq-review-68` puts out of scope and sends to "Other". "Other" is not triaged and has no section in the report (see "Findings within this skill"). No conflict if "correctness bugs" means only bugs that no rule names.

#### using-97

**C68. using-97 fires on the user's words; CLAUDE takes the trigger from the work.**

- Source: `pairs/using-97-vs-CLAUDE-findings.md` row 2.
- using-97: `using-97-01` (as row 1); `using-97-04`: "The trigger fires on user words, not on file size or task complexity. …" (required)
  - as row 1: `using-97-01`: "When a user message matches a row in the Trigger Map, you MUST invoke the named skill before taking any other tool action and before writing your reply." (required)
- CLAUDE: `CLAUDE-48`: "Do not treat an execution plan as an exemption from skill use because the user asked to "execute the plan" rather than explicitly asking to write code." (required); `CLAUDE-49`: "Similarly, do not treat writing a spec as an exemption because the user did not explicitly ask to design or refactor." (required); `CLAUDE-53`: "…then use the skills triggered by the actual work being performed." (required)
- Cases: work whose request names no map row but whose content matches one, such as "execute the plan" for a milestone that adds tests, or a spec that designs a public API.
- Reason (from the row): CLAUDE takes the trigger from the work; using-97 fires when "a user message matches" and "on user words", so read literally its map stays silent in the cases CLAUDE says are not exempt. No conflict if the map rows, which describe work ("Adding a new function/class", "Designing a public API"), are matched against the work (see the findings within using-97).
- Related: C90.

**C69. using-97 and using-sp invoke a skill on a 1% match; CLAUDE applies each skill's non-trigger list to tooling as written.**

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

- Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 3.
- using-sp: `using-sp-02` (as row 2)
  - as row 2: `using-sp-02`: "If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill." (required)
- CLAUDE: `CLAUDE-23`: "For a full audit of the existing documentation against the actual state of the repository, use the project-local `doc-alignment` skill — on explicit request only; it fans out verification agents and is expensive." (required)
- Cases: a request about the agent documentation that is not an explicit request for a full audit but leaves some chance that `doc-alignment` applies, such as "bring the agent docs up to date".
- Reason (from the row): No conflict if "invoke" only means "load": loading the skill fans out no agents, and `using-sp-04` lets the agent drop it. Otherwise `using-sp-26` puts `CLAUDE.md` first.

**C71. using-sp hands orchestration to a mid-tier subagent; CLAUDE keeps decisions and consolidation in the session.**

- Source: `pairs/using-sp-vs-CLAUDE-findings.md` row 12.
- using-sp: `using-sp-28`: "When your human partner asks for it — or has said the session model is too expensive to spend on coordination — dispatch ONE orchestrator subagent on a mid-tier model with the plan path and the instruction to use superpowers:subagent-driven-development end to end." (required); `using-sp-29`: "Its final message must carry the "Rulings I made" list verbatim" (required)
- CLAUDE: `CLAUDE-66`: "When it applies, act as an orchestrator." (required); `CLAUDE-68`: "Choose the weakest model/effort that can do the task well, judging complexity rather than task type." (required); `CLAUDE-71`: "…judgment-checked results stay up or go to a strong model." (required); `CLAUDE-77`: "Keep for yourself: decisions and user interaction, cross-cutting judgment (design, naming, sense-dependent edits), consolidation, independent verification of load-bearing claims…, and small critical-path edits whose necessary context is the conversation itself." (required)
- Cases: Claude Code on a top-tier model, running a whole plan with subagent-driven development, after the partner has asked for the nested orchestrator or said the session model is too expensive for coordination.
- Reason (from the row): using-sp moves the orchestrator seat one layer down to a mid-tier model, which makes the run's rulings and dispatches implementers and reviewers itself; CLAUDE keeps decisions and consolidation in the session and sends judgment-checked work to a strong model. When the partner asked outright, the direct request plausibly settles it, but neither says so: `using-sp-26` puts `CLAUDE.md` and direct requests in one tier, and CLAUDE's orchestration section has no clause for a user's request. subagent-driven-development is not in this set, so the case arises only where it is installed.

### Inside one skill or document

For an instruction document these are reported only (spec non-goals).

#### clean-code

**C72. clean-code excludes refactoring, yet tells the agent to refactor.**

- Source: `instructions/writing-clean-code.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: refactoring is excluded, yet instructed.** `clean-code-11` ("do NOT invoke for … Refactoring existing code (use `before-you-refactor` instead)") against `clean-code-108` ("refactor without ceremony when you see a simpler shape") and `clean-code-111` ("The technique for fixing bad code: switch into ruthless refactor / shift / delete mode").

- Strengths in the list: `clean-code-11` required; `clean-code-108` required; `clean-code-111` required.
- Cases: existing code met while the skill is loaded, such as a simpler shape seen in it.
- Related: C3.

#### error-traps

**C73. error-traps excludes early-stage code, then invokes anyway and applies its rigid checklist.**

- Source: `instructions/error-and-correctness-traps.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: the early-stage exclusions against "invoke anyway" and the rigid checklist.** `error-traps-17` to `-19` exclude MVPs, prototypes, internal dev tools, one-off scripts and throwaway code; `error-traps-20` then invokes the skill whenever the change "touches one of these domains even slightly", which is every case where the exclusions would matter. Once loaded, `error-traps-02` ("This is a **rigid** skill") and `error-traps-101` ("If any box that applies to your change is unchecked, you are not done") ask for every applicable check, while `error-traps-03` and `error-traps-117` say to "prefer the simplest thing that works" there. Readings: a prototype that calls a downstream gets timeouts, breakers and bulkheads; or the skill loads and the code stays simple.

- Strengths in the list: `error-traps-17` required; `error-traps-19` required; `error-traps-20` unclear; `error-traps-02` required; `error-traps-101` required; `error-traps-03` recommended; `error-traps-117` recommended.
- Cases: an MVP, prototype, internal dev tool, one-off script or throwaway code whose change touches one of the skill's domains, such as a prototype that calls a downstream.
- Related: C33.

#### testing

**C74. testing says the TDD skill decides whether and when to test, then decides both itself.**

- Source: `instructions/testing-discipline.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: who decides whether and when to write a test.** `principles.md`, introducing the GOOS and xUnit principles: "Boundary with `superpowers/test-driven-development`: TDD decides *whether and when* to write a test; this skill decides *what makes the test good*." `SKILL.md` decides both: whether ("the test is part of the change", `testing-09`, `testing-54`) and when ("Write the test first where you can", `testing-37`). The TDD skill it names is not part of this skill or of the audited set.

- Strengths in the list: `testing-09` required; `testing-54` required; `testing-37` recommended.
- Cases: deciding whether or when to write a test. The TDD skill it names is not in the audited set.

#### domain

**C75. domain sends data to a database on two of three properties in one place and on one in others.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: how many of the three properties send data to a database.** Decision 5 (`domain-34`): "If yes to any two: it belongs in a database … If no to all three: an in-memory structure is fine." The Red Flags send data with any one of them there: `domain-46` ("If the data is large, persistent, or interconnected, it belongs in a database from the start") and `domain-47` (hand-rolled consistency between in-memory collections, i.e. interconnected data alone), as does `principles.md` (`domain-66`). For data with exactly one property, `domain-34` gives no answer and the others say database; data that is only large ("won't fit in RAM") cannot stay in memory at all.

- Strengths in the list: `domain-34` required; `domain-46` required; `domain-47` required; `domain-66` required.
- Cases: data with exactly one of the three properties (large, persistent, interconnected).
- Related: C21.

**C76. domain warns against type-system zeal yet calls its typed rules non-negotiable.**

- Source: `instructions/domain-modeling.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside (cases: a small script in a typed language).** `domain-21` (repeated as `domain-69`): "**Do not be type-system-evangelical** — in a small Python script, a `dict` is the right answer"; `domain-76`: "In typed languages this is non-negotiable — fallible code returns `Result`, partial code returns `Option`, identifiers wear their type." The language guard softens the typed principles only for dynamic languages (`domain-20`), so for a small TypeScript or Kotlin script the guard's general warning and the "non-negotiable" rule point opposite ways.

- Strengths in the list: `domain-21` required; `domain-69` required; `domain-76` required; `domain-20` unclear.
- Cases: a small script in a typed language, as the bullet names them.
- Related: C11.

#### observability

**C77. observability calls its discipline premature in early-stage code, then invokes anyway and applies its rigid done boxes.**

- Source: `instructions/observability.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: the early-stage relaxation against "invoke anyway" and the rigid done boxes.** `observability-12` excludes "An early-stage MVP or prototype where the architecture is still in flux", and `observability-03` calls "structured-logging, tracing, and SLO discipline" premature there. `observability-15` invokes the skill anyway when "the change adds an observability call to production code even slightly", and then `observability-02` ("This is a **rigid** skill") and `observability-49` ("If any box that applies to your change is unchecked, you are not done") ask for every applicable box. Readings for an MVP already serving users: it gets structured logs, request ids and the four signals; or the skill loads and the code stays simple. The sentence giving `-15`'s reason also looks cut short: "— the cardinality and trace-context bugs are not."

- Strengths in the list: `observability-12` required; `observability-03` recommended; `observability-15` required; `observability-02` required; `observability-49` required.
- Cases: an MVP or prototype already serving users, where the change adds an observability call to production code.
- Related: C33.

#### build-tooling

**C78. build-tooling deploys from week one, but is not loaded in an early-stage project.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: deploy from week one, but not in an early-stage project.** `build-tooling-44` ("Deploy to a realistic clean environment from week one"), `build-tooling-46` ("The first deployment should happen before there is anything interesting to deploy") and the Red Flag `build-tooling-86` ("Deploy is trivial — we'll wire it up at the end") ask for a deploy path at the start of a project; the non-trigger `build-tooling-23` excludes "An early-stage MVP or prototype where the architecture is still in flux", and `build-tooling-08` prefers "the simplest thing that works" there. For a project that starts as an MVP or prototype, week one falls in the stage the skill is not loaded for. Readings: set up deployment at the start anyway; or wait until the architecture settles, which `-86` calls a Red Flag.

- Strengths in the list: `build-tooling-44` required; `build-tooling-46` unclear; `build-tooling-86` required; `build-tooling-23` required; `build-tooling-08` recommended.
- Cases: a project that starts as an MVP or prototype.
- Related: C33.

**C79. build-tooling's rigid checklist against its own early-stage clause.**

- Source: `instructions/build-deploy-and-tooling.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: the rigid checklist against the early-stage clause.** `build-tooling-06` ("This is a **rigid** skill. Run the checklist in order"), `build-tooling-27` and `build-tooling-109` ("If any box is unchecked, the change is not done") against `build-tooling-08` ("In MVPs, prototypes, internal dev tools, and one-off scripts where the architecture is not yet settled, prefer the simplest thing that works"). The clause sits in the Overview of a skill whose non-triggers (`build-tooling-23` to `-25`) already exclude those cases, so it applies only when the skill loads anyway, through `build-tooling-26` or a bootstrap's 1% rule. Readings: every step and box then binds; or `-08` relaxes them. The answer also decides whether the "should" rows of the checklist (`build-tooling-29` to `-32`, `-46`) are required.

- Strengths in the list: `build-tooling-06` required; `build-tooling-27` required; `build-tooling-109` required; `build-tooling-08` recommended; `build-tooling-23` required; `build-tooling-25` required; `build-tooling-26` required; `build-tooling-29` unclear; `build-tooling-32` unclear; `build-tooling-46` unclear.
- Cases: the skill loads anyway for an MVP, prototype, internal dev tool or one-off script, through `build-tooling-26` or a bootstrap's 1% rule.
- Related: C33.

#### refactor

**C80. refactor forbids editing until step 5, yet steps 6 and 7 are checks before the first edit.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: when editing may start.** `refactor-23`: "Do not start editing until step 5 is satisfied." Steps 6 and 7 follow it in a list to run "in order" (`refactor-22`), and both are checks before the first edit: "Identify coupling and complexity hotspots before you cut" (`refactor-37`) and "Confirm you have access to break it safely. Are you on a branch?" (`refactor-40`). `principles.md` lets the agent start cutting "once the checklist is satisfied" (`refactor-79`). Readings: edit after step 5 and do steps 6 and 7 alongside; or finish all seven first.

- Strengths in the list: `refactor-23` required; `refactor-22` required; `refactor-37` required; `refactor-40` required; `refactor-79` unclear.
- Cases: every refactor that runs the checklist; the readings differ on whether steps 6 and 7 come before the first edit.

**C81. refactor requires a user-visible benefit, yet its own responses mostly help maintainers.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: whose benefit justifies a refactor.** The Red Flag `refactor-46` says "State the actual user-visible benefit or stop"; `principles.md` asks for "a concrete user- or maintainability-visible benefit" (`refactor-74`), and step 4 for code that is "genuinely blocking work" (`refactor-31`). The skill's own smell responses (`refactor-54` extract helpers, `refactor-55` split, `refactor-57` gather scattered code, `refactor-58` parameter object) mostly help maintainers, not users. Readings: a refactor whose only benefit is easier maintenance stops; or it goes ahead.

- Strengths in the list: `refactor-46` required; `refactor-74` required; `refactor-31` required; `refactor-54` required; `refactor-55` required; `refactor-57` required; `refactor-58` required.
- Cases: a refactor whose only benefit is easier maintenance.

**C82. refactor's Red Flags lack the exceptions its principles.md gives the same smells.**

- Source: `instructions/before-you-refactor.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: Red Flags without the exceptions `principles.md` gives the same smells.** `refactor-57` ("Move related fields and methods together until the next instance of the change is one file") has no exception, while `refactor-93` leaves "a cross-cutting logging concern" or an independent "event-handler fan-out" alone. `refactor-54` ("Extract helpers whose names explain the *why*") has none, while `refactor-90` exempts "genuinely linear pipelines (parsers, code generators)". `refactor-58` ("Extract a class / dataclass / parameter object before adding the eighth") has none, while `refactor-94`, which long parameter lists "fold into" (`refactor-89`), waits for "the third occurrence". Readings: the exceptions bind the Red Flags too; or the loaded `SKILL.md` rules apply as written, since `principles.md` is an "on-demand reference" the agent may not open.

- Strengths in the list: `refactor-57` required; `refactor-93` required; `refactor-54` required; `refactor-90` recommended; `refactor-58` required; `refactor-94` required; `refactor-89` unclear.
- Cases: the cases the exceptions name: a cross-cutting logging concern or an independent event-handler fan-out; a genuinely linear pipeline; a clump seen in exactly two places with no behavior on it.
- Related: C51, C19.

#### self-review

**C83. self-review runs before every commit, yet excludes commits at routine save points.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside the skill** (`self-review-04`, `-05`, `-12` against `-06`, `-09`): "Run `git commit` (autonomous or otherwise)" and "Run every step before you commit" against "do NOT invoke for … Routine save points during a long task where you are not yet claiming completion"; a commit at a save point is both. `-05` ("the moment of completion, not specifically the moment of `git commit` — whichever comes first") reads two ways: run at the earlier of the two, so before any intermediate commit, or run at completion even when nothing is committed.

- Strengths in the list: `self-review-04` required; `self-review-05` required; `self-review-12` required; `self-review-06` required; `self-review-09` required.
- Cases: a commit at a routine save point during a long task.

**C84. self-review's SKILL.md and principles.md disagree on what an inline comment says.**

- Source: `instructions/pre-commit-self-review.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside the skill** (`self-review-40` against `principles.md` › 97/16 Distillation): SKILL.md says "Inline comments should explain *why*, not narrate *what*"; `principles.md` says inline comments "explain what the code is *supposed* to do, so the next reader can tell when the code no longer does it", and its Agent application calls them "inline comments for intent" (`-77`). A comment that states what a block is meant to do is "what" under the first and the inline comment's job under the second. The `principles.md` sentence is not a row in this list.

- Strengths in the list: `self-review-40` unclear; `self-review-77` required.
- Cases: an inline comment that states what a block is meant to do.
- Related: C54.

#### debugging

**C85. debugging's two tracing flowcharts send a dead end to opposite fixes.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction** (`debugging-99` against `debugging-111`, `-113`, `-01`): `root-cause-tracing.md`'s first flowchart sends a trace that cannot go further to a symptom fix ("Can trace backwards?" -> "Fix at symptom point" [label="no - dead end"]); its second sends the same dead end to "NEVER fix just the symptom" ("Can trace one level up?" -> … [label="no"]), and the text says "NEVER fix just where the error appears." and "Symptom fixes are failure." SKILL.md's "No Root Cause" section (`debugging-90` to `-92`) offers a third route, handling plus monitoring, without saying whether a tracing dead end qualifies for it.

- Strengths in the list: `debugging-99` required; `debugging-111` required; `debugging-113` required; `debugging-01` required; `debugging-90` required; `debugging-92` required.
- Cases: a backward trace that reaches a dead end.

**C86. debugging allows a third fix after re-analysis in one place and rules it out in another.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction** (`debugging-55`, `-70` against `-85`): after two failed fixes, Phase 4 says "If < 3: Return to Phase 1, re-analyze with new information", which allows a third fix after re-analysis, and the Red Flag for "One more fix attempt" (when already tried 2+) also says "Return to Phase 1". The rationalization table answers the same thought "(after 2+ failures)" with "3+ failures = architectural problem. Question pattern, don't fix again.", which rules the third fix out. `debugging-56` and `-57` put the threshold at three.

- Strengths in the list: `debugging-55` required; `debugging-70` required; `debugging-85` required; `debugging-56` required; `debugging-57` required.
- Cases: two fixes have failed and a third is being considered.
- Related: C59.

**C87. debugging's CI example prints the secret it means to hide.**

- Source: `instructions/systematic-debugging.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside the worked example** (SKILL.md › Phase 1 › 4, illustrating `debugging-17`, `-18`): the CI example headed "=== Secrets available in workflow: ===" is written to show only whether the secret is set, but `echo "IDENTITY: ${IDENTITY:+SET}${IDENTITY:-UNSET}"` prints "SET" followed by the value when the variable is set, because `${IDENTITY:-UNSET}` expands to the value (checked in Bash). Layer 2, `env | grep IDENTITY || echo "IDENTITY not in environment"`, prints `IDENTITY=<value>` outright. `debugging-18` ("Verify environment/config propagation") gives no caution about secrets, so the example is the only guide, and it puts the secret in the CI log unless the CI masks it.

- Strengths in the list: `debugging-17` required; `debugging-18` required.
- Cases: the example run in a CI job where the secret is set and the CI does not mask it.
- Related: C22.

#### cq-review

**C88. code-quality-review's skip list overlaps its non-trivial list.**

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

- Source: `instructions/plan-review.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside the skill: where gate ordering applies.** `plan-review-03`: the `PLANS.md` rules "apply to specs as well as plans, except gate ordering, which applies only where there are milestones"; `plan-review-20`: "Gate ordering (plans only)". For a spec that has milestones, -03 includes the check and -20 leaves it out. The two agree only if "which applies only where there are milestones" is read as the reason specs are excluded, that is, if specs never have milestones, which the skill does not say.

- Strengths in the list: `plan-review-03` unclear; `plan-review-20` required.
- Cases: a spec that has milestones.

#### using-97

**C90. using-97 says size does not matter, then sets clean-code's trigger by size.**

- Source: `instructions/using-97.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: size does and does not matter.** `using-97-04` says the trigger fires "not on file size or task complexity", and `-34` that "Small changes are exactly where the discipline pays off"; `using-97-07` sets writing-clean-code's trigger by size and complexity: "modifying ≥3 lines of non-trivial logic (NOT typos, config, or test code)". A one- or two-line logic change, or a typo fix, is outside `-07` and pulled back in by `-34` and by the near-match rule `-37`.

- Strengths in the list: `using-97-04` required; `using-97-34` required; `using-97-07` required; `using-97-37` required.
- Cases: a one- or two-line logic change, or a typo fix.
- Related: C32.

#### using-sp

**C91. using-sp tells subagents to ignore it, then gives them a rule.**

- Source: `instructions/using-superpowers.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside the skill: subagents are told to ignore it, then addressed by it.** `using-sp-01`: "If you were dispatched as a subagent to execute a specific task, ignore this skill."; `using-sp-47`: "Every `spawn_agent` you issue — including when you are yourself a spawned child running a fan-out — sets `model` AND `reasoning_effort` explicitly". A spawned child running a fan-out was dispatched for a task, so -01 has it ignore the rule that -47 addresses to it. Readings: -01 sets aside only the skill-check rules of `SKILL.md`, and the reference files still bind subagents; or it sets aside the whole skill, and -47's clause binds a child only if it learns the rule some other way. The orchestrator of `using-sp-28`, dispatched to run a whole plan, raises the same question for the 1% rule while it dispatches implementers.

- Strengths in the list: `using-sp-01` required; `using-sp-47` required; `using-sp-28` required.
- Cases: a spawned child running a fan-out; the orchestrator dispatched under `using-sp-28`.

#### CLAUDE

**C92. CLAUDE gives two fallbacks for a missing plan-review.**

- Source: `instructions/claude-md.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside: what to do when `plan-review` is unavailable.** `CLAUDE-15`: "If `plan-review` is unavailable, skip the review and say so in the sign-off request." `CLAUDE-55`/`-56`: "If a skill the repository expects is unavailable, say so and apply the closest repository guidance instead." `CLAUDE-06` names it "the project-local `plan-review` skill", so it is a skill the repository expects. Readings: `-15` is the narrower rule and wins, so the document goes to sign-off unreviewed; or `-56` applies as well, and the agent checks the document against the `PLANS.md` rules itself, as `CLAUDE-35` has it do against `coding-quality.md` when `code-quality-review` is missing. For the documentation skills the document gives yet another fallback, "notify the user" (`CLAUDE-24`).

- Strengths in the list: `CLAUDE-15` required; `CLAUDE-55` required; `CLAUDE-56` required; `CLAUDE-06` required; `CLAUDE-35` required; `CLAUDE-24` required.
- Cases: plan-review is unavailable when a spec or plan goes to sign-off.

**C93. CLAUDE's shell rules disagree on Windows.**

- Source: `instructions/claude-md.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside (cases: an active shell that is Bash; a task Bash suits better but does not require): which shell to use on Windows.** `CLAUDE-81`: "On Windows, default to the active shell"; `CLAUDE-83`: "Prefer PowerShell for ordinary file, text, and process operations unless the task specifically requires Bash, WSL, Git Bash, or another Unix-style toolchain"; `CLAUDE-84`: "If a task is better suited to Bash on Windows, invoke Bash explicitly". When the active shell is Bash, as in a Git Bash terminal or a harness whose shell tool runs Bash, `-81` keeps ordinary work in Bash and `-83` moves it to PowerShell. For a task Bash suits better but does not require, `-84` runs it in Bash and `-83` keeps it in PowerShell.

- Strengths in the list: `CLAUDE-81` required; `CLAUDE-83` recommended; `CLAUDE-84` required.
- Cases: an active shell that is Bash; a task Bash suits better but does not require, as the bullet names them.
- Related: C47.

#### coding-quality

**C94. coding-quality asks a test to wait until a forbidden thing would have shown, and forbids the only wait that can do it.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside (cases: a negative requirement with no event that marks when the forbidden thing would have shown, in a test that cannot control the clock).** `coding-quality-96`: the test "creates the conditions in which the forbidden thing would happen, then waits until it would have been observable". `-100` to `-103`: "Do not use fixed sleeps, size a wait to a private constant, or assume a background operation finishes within a particular interval. Wait for an observable completion condition with a bounded timeout". In a passing test the forbidden thing never happens, so a wait for it can end only on its timeout: a fixed sleep whose length assumes how long the operation takes. `-104` ("control clocks, animations, and external responses in tests that need exact timing") resolves it only where the test owns the timing, which an end-to-end test across processes often does not. No conflict when an event, such as the request completing, marks the point.

- Strengths in the list: `coding-quality-96` required; `coding-quality-100` required; `coding-quality-103` required; `coding-quality-104` required.
- Cases: a negative requirement with no event that marks when the forbidden thing would have shown, in a test that cannot control the clock, as the bullet names them.
- Related: C61.

**C95. coding-quality forbids duplicated logic between methods and also prefers small or unstable duplication.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside (cases: two methods that share a small piece of logic whose pattern is still unstable, or whose shared form would obscure intent).** `coding-quality-27`: "[No two classes should have …] and no two methods duplicate or overlapping logic"; `-14`: "Small duplication is often better than premature generalization"; `-70`: "Prefer duplication over abstraction when the shared pattern is still unstable or the abstraction would obscure intent." `-27` is a bare "should" and the other two are preferences, so neither side says which yields. Error messages alone are settled: `-45` forbids duplicating them.

- Strengths in the list: `coding-quality-27` unclear; `coding-quality-14` recommended; `coding-quality-70` recommended; `coding-quality-45` required.
- Cases: two methods that share a small piece of logic whose pattern is still unstable, or whose shared form would obscure intent, as the bullet names them.
- Related: C8, C38.

**C96. coding-quality requires the I prefix on interfaces and also tells code to follow framework conventions.**

- Source: `instructions/coding-quality-md.md`, "Findings within" bullet below.
- Bullet:

  > **Contradiction inside (cases: a language or framework whose own convention names interfaces without a prefix).** `-32`: "Interface names should start with "I". E.g. IAppSurface, not AppSurface."; `-71`: "Follow framework conventions unless there is a strong reason not to."; `-72`: "Local design preferences should not fight the platform without a clear payoff." The `if` layout rule carries its own exception ("Skip this where the language or its linter forbids it", `-49`); the naming rule has none, so where the platform's convention differs, the document does not say which yields.

- Strengths in the list: `coding-quality-32` unclear; `coding-quality-71` required; `coding-quality-72` recommended; `coding-quality-49` required.
- Cases: a language or framework whose own convention names interfaces without a prefix, as the bullet names them.
- Related: C44.

### Rows questioned

These rows are kept as entries above. They are listed here because the finding looks weaker than the row states.

- `pairs/observability-vs-build-tooling-findings.md` row 2 (C20). Both sides are pointers to another skill, not instructions, and build-tooling's side is a note the list leaves out, with no strength. An agent can follow both by checking both named skills. The real defect is that build-tooling's pointer leads to error-traps, which has no such rule; that reads as a reference to content another skill does not have.
- `pairs/build-tooling-vs-debugging-findings.md` row 5 (in C22). The build-tooling side is the same pointer note, with no strength, and the row says no studied skill states its rule. The case also needs debug-level lines to reach production logs, which neither skill says.
- `pairs/error-traps-vs-testing-findings.md` row 2 (C12) and `pairs/testing-vs-coding-quality-findings.md` row 5 (C42). testing's rows target loose properties that wrong answers also meet, such as same length and all elements in range. A concrete expected value compared within a stated tolerance meets that aim. The conflict holds only on a literal reading of testing's wording.
- `pairs/clean-code-vs-coding-quality-findings.md` row 15 (C39). The row's own reason says it rests on one reading of `coding-quality-36`. A name chosen for the role a variable plays can still read correctly with the surrounding lines hidden, which is the test `clean-code-35` sets. Read that way, both hold.

Not included in this section: the systematic-debugging "Findings within" bullet labelled "Contradiction in strength" (`debugging-100`, `-95` against `-112`, `-119`, `-129`). It records one instruction at different strengths, which is the strength-mismatch kind.

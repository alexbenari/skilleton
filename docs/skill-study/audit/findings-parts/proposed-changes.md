## Proposed changes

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

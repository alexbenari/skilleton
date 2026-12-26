# Skills to remove

Skills whose useful rules now live in `coding-quality.md`, or are kept below as text for `CLAUDE.md`. A skill is listed here only after the
user has decided that it can go. This repository was switched on 2026-12-26: its thirteen folders are gone from
`.agents/skills/`, and `master`'s newer naming rules and `code-quality-review` were merged in the same day. clip-sandbox was
switched on 2026-12-26 too, without the "Production services" section, because it is a desktop app.

| Skill folder | Pack | Decided | What was folded |
|---|---|---|---|
| `writing-clean-code` | 97 | 2026-12-24 | No parameters, options, hooks or extension points without a real caller; no dead or commented-out code; no modifiable globals, smallest scope, immutability where it fits |
| `api-and-interface-design` | 97 | 2026-12-24 | No flag parameter that switches a method between two behaviors |
| `domain-modeling` | 97 | 2026-12-24 | Name a domain concept with the users' term; one term everywhere is now covered by the newer naming rules |
| `error-and-correctness-traps` | 97 | 2026-12-24 | Never swallow an error; separate failures the caller can act on from bugs and ones it can do nothing about; for production services only, timeouts, safe retries and isolating a failing dependency |
| `before-you-refactor` | 97 | 2026-12-24 | Tests before restructuring, small steps; restructure rather than rewrite; stay within the task; keep code that changes together in one place |
| `testing-discipline` | 97 | 2026-12-24 | Tests in the same change as the behavior; a test readable on its own; simplify the design when a test is hard to set up |
| `pre-commit-self-review` | 97 | 2026-12-24 | No secrets in code, parameters instead of built strings, no unsafe deserialization; no new warnings |
| `observability` | 97 | 2026-12-24 | Log once per significant event, at the right level, without secrets or personal data; for production services only, request IDs, structured log fields, tracing, metric labels and the four service signals |
| `build-deploy-and-tooling` | 97 | 2026-12-24 | Use the tools and libraries the project already has; for production services only, one build for every environment, no local state that must survive a restart, logs to standard output |
| `using-97` | 97 | 2026-12-24 | Nothing: it only loads the other skills of the pack |
| `receiving-code-review` | superpowers | 2026-12-24 | Check a review comment before acting on it; goes into `CLAUDE.md`, see below |
| `systematic-debugging` | superpowers | 2026-12-24 | Reproduce a bug and fix it at its source; one change at a time; stop after three failed fixes; goes into `CLAUDE.md`, see below |
| `using-superpowers` | superpowers | 2026-12-25 | Nothing: it only tells the agent to load skills |

## Removing them from a project

1. Give the project this repository's `coding-quality.md` first. Merge it if the project has its own version.
2. Add the text under "Text to add to `CLAUDE.md`" to the project's `CLAUDE.md`, and to its `AGENTS.md` if it has one.
3. Delete each skill folder listed above wherever the project keeps skills, such as `.agents/skills/` or
   `.claude/skills/`.
4. Fix the mentions left in other files, listed below. Search the project for the folder name to catch any others.
5. If the project installed the whole 97 or Superpowers pack, remove its session-start hook too. The hook loads
   `using-97` or `using-superpowers` at the start of every session.
6. Apply the edits under "Changes to skills we keep" to the skills the project has.

Two more skills of the 97 pack are not installed in this repository:

- `security-and-trust-boundaries` has not been reviewed. A project that has it needs a separate decision. If it keeps the
  skill, check that it still loads without `using-97`.
- `working-with-users-and-team` can go, decided 2026-12-26. Delete its folder and its row in `using-97/SKILL.md`, and add
  this to `CLAUDE.md` and `AGENTS.md`, under the planning flow step "Refine the spec with the user":

  ```markdown
   - Restate the request in different words, and ask about any point that could be read in two ways.
   - Say whether a number is an estimate, a target or a commitment. Give an estimate as a range, and say what it is based on.
  ```

In this repository, `skill-manager/.agents/skills/` holds twelve more Superpowers skills, such as `brainstorming` and
`test-driven-development`. They were not part of the study and have not been reviewed.

## Text to add to `CLAUDE.md`

From `receiving-code-review`, after the "Code design guidance" section:

```markdown
## Review feedback

Check each review comment against the code before acting on it. If it is wrong or would break something, give the reason instead of making the change. If it is unclear, or conflicts with a decision the user has made, ask first.
```

From `systematic-debugging`, after "Review feedback":

```markdown
## Fixing bugs

- Reproduce a bug before fixing it, and fix it where the bad value or state starts, not where the error appears.
- Try one change at a time, and undo a change that did not help before trying the next.
- After three failed fixes, stop and discuss the design with the user. If you did not find the cause, say so instead of presenting a workaround as the fix.
```

## Changes to skills we keep

### `code-quality-review`

Decided 2026-12-25. Edits 1 and 4 are P-055 and P-015 in `audit/findings.md`; edit 3 is based on P-018,
and edit 5 is the skip list part of P-026.

1. `reviewer-brief.md`: the reviewer reports bugs that a rule names.

   ```diff
   -Correctness bugs are out of scope. If you notice one anyway, list it under
   +Correctness bugs that no rule names are out of scope. If you notice one anyway, list it under
   ```

2. `reviewer-brief.md`, "Input", after "Purpose": the reviewer knows which kind of application it is.

   ```diff
   +- Application: [for example desktop app, command-line tool or production service]
   ```

3. `SKILL.md`, the findings to list for a decision: old code is reported, not fixed.

   ```diff
   -     changing behavior, or departing from a signed-off spec or plan.
   +     changing behavior, changing code this change did not touch, or departing
   +     from a signed-off spec or plan.
   ```

4. `SKILL.md`: drop a passage that `CLAUDE.md` already states. Keep the milestone rule under "When to run", because
   `PLANS.md` now points to that section for it.

   ```diff
   -Include the report in the completion report. In an execution plan, record it in
   +In an execution plan, record the report in
   ```

5. `SKILL.md`, the skip list: renames in a public interface and changes to control flow are reviewed.

   ```diff
   -Skip documentation, configuration, and formatting changes, mechanical renames,
   -a one-line test fix whose intent is unchanged, and a localized fix inside one
   -function that leaves its signature unchanged. If unsure, about 50 or more changed production lines across
   +Skip documentation, configuration, and formatting changes, mechanical renames
   +of names outside a public interface, a one-line test fix whose intent is
   +unchanged, and a localized fix inside one function that leaves its signature
   +and control flow unchanged. If unsure, about 50 or more changed production lines across
   ```

### `plan-review`

Decided 2026-12-25. Edit 2 is the second edit of P-027 in `audit/findings.md`.

1. `SKILL.md`, after check 6: planned design is checked against the guidelines.

   ```diff
   +7. Design: the classes, boundaries, interfaces and names the document decides
   +   follow `coding-quality.md`, if the project has one.
   ```

2. `SKILL.md`, check 5: drop the rules that `PLANS.md` already states.

   ```diff
   -5. Readability: the user can understand the document quickly. No compressed
   -   internal shorthand, no undefined terms, and no sentence that needs the
   -   codebase open to parse. Code identifiers appear as references beside a
   -   plain description, not as the description.
   +5. Readability: the user can understand the document quickly, with no
   +   undefined terms and the "Writing for the reader" rules of `PLANS.md` met.
   ```

## Mentions to fix

Paths are relative to the project's skills folder, except `PLANS.md`, which is in the project root. A mention inside a skill that is also being removed needs no fix.

### `writing-clean-code`

| File | Mention | Fix |
|---|---|---|
| `using-97/SKILL.md` | Its row in the skill table | Delete the row |
| `using-97/SKILL.md` | Priority rule 3, two examples | Drop both examples, or use skills that remain |
| `before-you-refactor/SKILL.md` | Non-trigger for a new function in a new file; the "does X and also Y" Red Flag | Drop the pointer |
| `before-you-refactor/principles.md` | Three pointers | Drop the pointers |
| `domain-modeling/SKILL.md` | Non-trigger for adding a method to an existing type | Drop the pointer |
| `domain-modeling/principles.md` | One pointer | Drop the pointer |
| `api-and-interface-design/principles.md` | Two pointers | Drop the pointers |

### `api-and-interface-design`

| File | Mention | Fix |
|---|---|---|
| `using-97/SKILL.md` | Its row in the skill table | Delete the row |
| `domain-modeling/SKILL.md` | "also invoke" pointer in the Overview; non-trigger for a DTO that mirrors a domain type | Drop the pointers |
| `domain-modeling/principles.md` | Two pointers | Drop the pointers |

### `domain-modeling`

| File | Mention | Fix |
|---|---|---|
| `using-97/SKILL.md` | Its row in the skill table | Delete the row |
| `before-you-refactor/principles.md` | Two pointers | Drop the pointers |

### `error-and-correctness-traps`

| File | Mention | Fix |
|---|---|---|
| `using-97/SKILL.md` | Its row in the skill table | Delete the row |
| `using-97/SKILL.md` | Priority rule 5, the fallback when no debugging skill is available | Drop it from the fallback |
| `build-deploy-and-tooling/principles.md` | Two pointers | Drop the pointers |

### `before-you-refactor`

| File | Mention | Fix |
|---|---|---|
| `using-97/SKILL.md` | Its row in the skill table | Delete the row |
| `using-97/SKILL.md` | The opening rule, as the example of a bare skill name | Use a skill that remains |
| `using-97/SKILL.md` | The rule that the word "refactor" always loads it, and "clean" its matching skill | Drop both words from the rule |
| `using-97/SKILL.md` | Priority rule 3, its first example | Drop the example |

### `testing-discipline`

| File | Mention | Fix |
|---|---|---|
| `PLANS.md` | Execution gates: the skill is required before writing or repairing tests | Require reading `coding-quality.md` § Test reliability instead |
| `PLANS.md` | The same gate in the plan template | The same change |
| `using-97/SKILL.md` | Its row in the skill table | Delete the row |
| `using-97/SKILL.md` | The rule that the word "test" loads the matching skill | Drop the word from the rule |
| `using-97/SKILL.md` | Priority rule 2, the example about a TDD skill | Drop the example |
| `using-97/SKILL.md` | Priority rule 3, its second example | Drop the example |

### `pre-commit-self-review`

| File | Mention | Fix |
|---|---|---|
| `using-97/SKILL.md` | Its row in the skill table | Delete the row |
| `using-97/SKILL.md` | The rule that the word "commit" loads the matching skill | Drop the word from the rule |
| `using-97/SKILL.md` | Priority rule 2, the example about a verification skill | Drop the example |
| `using-97/SKILL.md` | Priority rule 5, the fallback when no debugging skill is available | Drop it from the fallback |

### `observability`

| File | Mention | Fix |
|---|---|---|
| `using-97/SKILL.md` | Its row in the skill table | Delete the row |
| `build-deploy-and-tooling/principles.md` | Three pointers | Drop the pointers |

### `build-deploy-and-tooling`

| File | Mention | Fix |
|---|---|---|
| `using-97/SKILL.md` | Its row in the skill table | Delete the row |
| `observability/SKILL.md` | Check 3, on where log files belong | Drop the pointer |
| `observability/principles.md` | One pointer | Drop the pointer |

### `using-97`

No other skill mentions it. Only the pack's session-start hook does; see step 5 above.

### `receiving-code-review`

No other skill or document mentions it.

### `systematic-debugging`

| File | Mention | Fix |
|---|---|---|
| `using-97/SKILL.md` | Priority rule 5, which defers to it when debugging | Delete the rule |
| `using-superpowers/SKILL.md` | The rule that process skills come first, as an example | Drop the example |
| `using-superpowers/SKILL.md` | The "Fix this bug" example | Drop the example |
| `skill-manager/.agents/skills/writing-skills/SKILL.md` | An example of a required skill | Use another skill as the example |

### `using-superpowers`

| File | Mention | Fix |
|---|---|---|
| `skill-manager/.agents/skills/executing-plans/SKILL.md` | Pointer to its tool notes | Drop the pointer |
| `skill-manager/.agents/skills/writing-skills/SKILL.md` | Two pointers to its tool notes | Drop the pointers |

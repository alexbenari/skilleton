# code-quality-review — instruction list

Source: `skill-manager/evaluations/subjects/skill-study/current/code-quality-review` (files read: `SKILL.md`, `reviewer-brief.md`, `agents/openai.yaml`)

| ID | Instruction (own words of the source) | Source (file › heading) | Strength | Applies when |
|---|---|---|---|---|
| cq-review-T | Review a finished code change against the repository's design-guidance document (coding-quality.md) with a fresh-context reviewer, then fix what has one correct resolution. Checks design and code quality, not correctness bugs. Use after every non-trivial code change, before reporting it done or committing it, at the end of each execution-plan milestone that changes production code or adds or rewrites tests, or when the user asks for a code quality review. | SKILL.md › front matter | trigger | after a non-trivial code change, before reporting done or committing; end of an execution-plan milestone that changes production code or tests; user asks for a code quality review |
| cq-review-01 | "The review standard is the repository's design-guidance document, `coding-quality.md`, together with any guidance document it delegates a kind of code to, such as UI guidelines." | SKILL.md › Code Quality Review (intro) | required[^1] | any code quality review |
| cq-review-02 | "If `coding-quality.md` does not exist, skip the review …" | SKILL.md › Code Quality Review (intro) | required | `coding-quality.md` is absent |
| cq-review-03 | "… and say so." | SKILL.md › Code Quality Review (intro) | required | review skipped because `coding-quality.md` is absent |
| cq-review-04 | "Run once per logical change …" | SKILL.md › When to run | required | deciding how often to run the review |
| cq-review-05 | "… after it builds and its tests pass, and before reporting it done or committing it." | SKILL.md › When to run | required | timing of the review for a non-trivial change |
| cq-review-06 | "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate, so the gate also covers the review's fixes." | SKILL.md › When to run | required | executing an execution-plan milestone that changes production code or tests |
| cq-review-07 | "A change is non-trivial when it creates, splits, merges, moves, or redefines a responsibility." | SKILL.md › When to run | required | deciding whether a change needs review |
| cq-review-08 | "adds a class, module, or production source file" (counts as non-trivial) | SKILL.md › When to run | required | deciding whether a change needs review |
| cq-review-09 | "changes a signature or public interface that has callers" (counts as non-trivial) | SKILL.md › When to run | required | deciding whether a change needs review |
| cq-review-10 | "moves code between classes, files, or layers" (counts as non-trivial) | SKILL.md › When to run | required | deciding whether a change needs review |
| cq-review-11 | "replaces an algorithm or rewrites a function's control flow" (counts as non-trivial) | SKILL.md › When to run | required | deciding whether a change needs review |
| cq-review-12 | "adds a feature" (counts as non-trivial) | SKILL.md › When to run | required | deciding whether a change needs review |
| cq-review-13 | "adds or rewrites tests, including test-only changes" (counts as non-trivial) | SKILL.md › When to run | required | deciding whether a change needs review; any added or rewritten test |
| cq-review-14 | "The reviewer checks them against `coding-quality.md` § Test reliability." | SKILL.md › When to run | required | reviewing added or rewritten tests |
| cq-review-15 | "Skip documentation, configuration, and formatting changes, mechanical renames, a one-line test fix whose intent is unchanged, and a localized fix inside one function that leaves its signature unchanged." | SKILL.md › When to run | required | deciding whether a change needs review |
| cq-review-16 | "If unsure, about 50 or more changed production lines across two or more files means run." | SKILL.md › When to run | required | unsure whether a change is non-trivial |
| cq-review-17 | "When still unsure, run." | SKILL.md › When to run | required | still unsure after the line-count heuristic |
| cq-review-18 | "Collect the review input: … the change: the base commit it started from, so the reviewer can read `git diff <base>` (uncommitted work plus the change's commits)" | SKILL.md › Workflow (step 1) | required | preparing a review |
| cq-review-19 | "the touched production and test files" (review input) | SKILL.md › Workflow (step 1) | required | preparing a review |
| cq-review-20 | "one paragraph on what the change is for." (review input) | SKILL.md › Workflow (step 1) | required | preparing a review |
| cq-review-21 | "State the goal, not the design rationale: the reviewer judges the code as a new reader would" | SKILL.md › Workflow (step 1) | required | writing the purpose paragraph for the reviewer |
| cq-review-22 | "the path of `coding-quality.md`, of each guidance document it delegates touched code to, and of `docs/agent-docs/agent-architecture-map.md` if it exists." (review input) | SKILL.md › Workflow (step 1) | required | preparing a review |
| cq-review-23 | "Start a reviewer with a fresh context and give it reviewer-brief.md filled in with that input. A fresh context means the reviewer receives only the brief, not this conversation" | SKILL.md › Workflow (step 2) | required | starting the review |
| cq-review-24 | "Claude Code: the `Agent` tool with a general-purpose subagent, not a fork." | SKILL.md › Workflow (step 2) | required | starting the reviewer in Claude Code |
| cq-review-25 | "Codex: `spawn_agent` with `fork_turns` set to `"none"`." | SKILL.md › Workflow (step 2) | required | starting the reviewer in Codex |
| cq-review-26 | "Give the reviewer the same model and reasoning effort as this session." | SKILL.md › Workflow (step 2) | required | starting the reviewer |
| cq-review-27 | "In Codex, pass `model` and `reasoning_effort` explicitly, because an isolated spawn otherwise falls back to the configured subagent default." | SKILL.md › Workflow (step 2) | required | starting the reviewer in Codex |
| cq-review-28 | "Review is a judgment task; do not downgrade it." | SKILL.md › Workflow (step 2) | required | choosing the reviewer's model and effort |
| cq-review-29 | "If no subagent can be started, follow the brief yourself …" | SKILL.md › Workflow (step 2) | required | no subagent can be started |
| cq-review-30 | "… and say in the report that the review was not independent." | SKILL.md › Workflow (step 2) | required | review done inline because no subagent could be started |
| cq-review-31 | "Wait for the reviewer's report." | SKILL.md › Workflow (step 3) | required | after starting the reviewer |
| cq-review-32 | "It does not edit files." | SKILL.md › Workflow (step 3) | unclear[^2] | the reviewer's run |
| cq-review-33 | "Triage every finding" | SKILL.md › Workflow (step 4) | required | after receiving the reviewer's report |
| cq-review-34 | "Fix it when it has one correct resolution consistent with the agreed design, for example an unused parameter, a field named by its type instead of what it holds, or a duplicated error message." | SKILL.md › Workflow (step 4) | required | triaging a finding |
| cq-review-35 | "List it for a decision when resolving it means choosing between designs, moving a class or layer boundary, adding or removing an abstraction, changing behavior, or departing from a signed-off spec or plan." | SKILL.md › Workflow (step 4) | required | triaging a finding |
| cq-review-36 | "Decline it only when it is wrong, with a one-line reason." | SKILL.md › Workflow (step 4) | required | triaging a finding |
| cq-review-37 | "Inconvenience is not a reason." | SKILL.md › Workflow (step 4) | required | declining a finding |
| cq-review-38 | "Re-run the builds and tests that cover the fixed code." | SKILL.md › Workflow (step 5) | required | after applying review fixes |
| cq-review-39 | "If a fix itself moved a responsibility, review the fix again." | SKILL.md › Workflow (step 5) | required | a review fix moved a responsibility |
| cq-review-40 | "If the project has impeccable installed and the change is a UX change, also have impeccable review it …" | SKILL.md › Workflow (step 6) | required | UX change in a project with impeccable installed |
| cq-review-41 | "… and include both reports." | SKILL.md › Workflow (step 6) | required | UX change reviewed by both this skill and impeccable |
| cq-review-42 | "Report." | SKILL.md › Workflow (step 7) | required | end of the review |
| cq-review-43 | "Keep the report short" | SKILL.md › Report | required | writing the review report |
| cq-review-44 | "Fixed: one line per fix." | SKILL.md › Report | required | writing the review report |
| cq-review-45 | "Needs your decision: the question, the options, and a recommendation." | SKILL.md › Report | required | writing the review report |
| cq-review-46 | "Declined: the finding and why it is wrong." | SKILL.md › Report | required | writing the review report |
| cq-review-47 | "Clean: the areas the reviewer found nothing in." | SKILL.md › Report | required | writing the review report |
| cq-review-48 | "Reviewer: fresh context, or inline with the reason." | SKILL.md › Report | required | writing the review report |
| cq-review-49 | "Include the report in the completion report." | SKILL.md › Report | required | reporting the change done |
| cq-review-50 | "In an execution plan, record it in the milestone's `Progress` entry …" | SKILL.md › Report | required | review run inside an execution plan |
| cq-review-51 | "… and put open decisions in the `Decision Log` once they are made." | SKILL.md › Report | required | review run inside an execution plan with open decisions |
| cq-review-52 | "Fill in the bracketed input …" | reviewer-brief.md › Code Quality Reviewer Brief (preamble) | required | preparing the reviewer brief |
| cq-review-53 | "… and pass everything below the line to the reviewer." | reviewer-brief.md › Code Quality Reviewer Brief (preamble) | required | starting the reviewer |
| cq-review-54 | "Judge the code as a new reader would." | reviewer-brief.md › (brief body, before Input) | required | reviewer: whole review |
| cq-review-55 | "Read the design-guidance documents in full." | reviewer-brief.md › Steps (1) | required | reviewer: start of review |
| cq-review-56 | "Their rules are the review standard: check the change against each one." | reviewer-brief.md › Steps (1) | required | reviewer: whole review |
| cq-review-57 | "Where a delegated document covers a kind of code, it takes precedence as the documents say." | reviewer-brief.md › Steps (1) | required | reviewer: code covered by a delegated guidance document |
| cq-review-58 | "Where a scope section says a rule does not fit this kind of code, skip the rule." | reviewer-brief.md › Steps (1) | required | reviewer: a scope section excludes a rule for this kind of code |
| cq-review-59 | "If an architecture map is given, read it for the layers and their responsibilities." | reviewer-brief.md › Steps (2) | required | reviewer: an architecture map is given |
| cq-review-60 | "Do not map the whole application yourself." | reviewer-brief.md › Steps (2) | required | reviewer: whole review |
| cq-review-61 | "Read the diff …" | reviewer-brief.md › Steps (3) | required | reviewer: whole review |
| cq-review-62 | "… then read each touched file in full. Class-level problems, such as a class that has gathered several responsibilities or overlaps a neighbor, do not show in the diff alone." | reviewer-brief.md › Steps (3) | required | reviewer: whole review |
| cq-review-63 | "Read other files only to check a specific suspicion, for example that an existing class already owns a responsibility the change adds again." | reviewer-brief.md › Steps (3) | required | reviewer: considering reading files outside the change |
| cq-review-64 | "For each added or rewritten test, name the requirement it protects and a one-line bug in the code under test that would make it fail." | reviewer-brief.md › Steps (4) | required | reviewer: change adds or rewrites tests |
| cq-review-65 | "Report a test for which you cannot name one." | reviewer-brief.md › Steps (4) | required | reviewer: a test with no nameable requirement or failing bug |
| cq-review-66 | "Before calling an assertion vacuous or a value incidental, read the test's fixture and the spec it cites." | reviewer-brief.md › Steps (4) | required | reviewer: about to flag an assertion as vacuous or a value as incidental |
| cq-review-67 | "Do not edit files or run commands that change the workspace." | reviewer-brief.md › Steps (5) | required | reviewer: whole review |
| cq-review-68 | "Correctness bugs are out of scope." | reviewer-brief.md › Steps (after list) | required | reviewer: whole review |
| cq-review-69 | "If you notice one anyway, list it under "Other"." | reviewer-brief.md › Steps (after list) | required | reviewer: a correctness bug is noticed |
| cq-review-70 | "If a rule seems wrong for this code, say so under "Other" instead of silently skipping it." | reviewer-brief.md › Steps (after list) | required | reviewer: a rule seems wrong for the code |
| cq-review-71 | "Report every finding, one line each." | reviewer-brief.md › Return | required | reviewer: writing the report |
| cq-review-72 | "Keep Clean to one line per area and Other to a few lines." | reviewer-brief.md › Return | required | reviewer: writing the report |
| cq-review-73 | "Do not summarize the change, restate the diff, or explain rules back." | reviewer-brief.md › Return | required | reviewer: writing the report |
| cq-review-74 | "## Findings - [rule, quoted briefly] path:line — what is wrong — suggested fix — mechanical \| needs decision … ## Clean … ## Other - [noticed bugs, disagreements with a rule, missing context; or "none"]" (report template) | reviewer-brief.md › Return | required[^3] | reviewer: writing the report |

[^1]: Declarative ("The review standard is …") rather than imperative; recorded as `required` because it defines the standard with no softener.
[^2]: A statement of fact about the reviewer, not an imperative to the orchestrating agent. It can be read as a constraint (the reviewer must not edit; enforced in reviewer-brief.md step 5) or as mere description of what to expect.
[^3]: A fenced template with no modal verb; recorded as `required` because it is the only format given under "Return" and is not softened.

## Files not listed as instructions

- `agents/openai.yaml`: tool metadata for Codex (display name, short description, and a default user prompt); it gives the agent no instruction beyond what SKILL.md states.
- `reviewer-brief.md` › Input: a fill-in template of fields (change, purpose, touched files, design guidance, architecture map); the fields mirror SKILL.md step 1 (cq-review-18 to cq-review-22) and are not separate instructions.

## Findings within this skill

- **Ambiguous trigger: whether each listed change is non-trivial by itself.** `cq-review-07` defines a non-trivial change as one that "creates, splits, merges, moves, or redefines a responsibility" and goes on, "That includes a change that:", followed by the bullets `cq-review-08` to `-13`. Readings: each bullet is enough on its own, so a small feature or any test rewrite triggers the review; or the bullets are examples of the responsibility test, so a feature added inside an existing responsibility, or a rewritten test, triggers it only if it changes a responsibility. This list takes the first reading.
- **Contradiction inside: the skip list overlaps the non-trivial list (control flow).** `cq-review-11` counts a change that "rewrites a function's control flow"; `cq-review-15` skips "a localized fix inside one function that leaves its signature unchanged". A bug fix that rewrites one function's control flow and keeps its signature matches both. `cq-review-17` ("When still unsure, run") helps only a reader who notices the clash.
- **Contradiction inside: the skip list overlaps the non-trivial list (renames).** `cq-review-09` counts a change that "changes a signature or public interface that has callers"; `cq-review-15` skips "mechanical renames". Renaming a public method that has callers matches both.
- **Ambiguous content: what a logical change is.** `cq-review-04`: "Run once per logical change". The skill defines the unit only inside an execution plan (`cq-review-06`, per milestone). Elsewhere the readings are one review at the end of the user's task, or one per coherent part of it, such as each commit. The description's "Use after every non-trivial code change" (`cq-review-T`) leans to the second.
- **Ambiguous content: whether the milestone rule needs a non-trivial change.** `cq-review-06`: "In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests". Readings: in a plan, every milestone that touches production code is reviewed, even when its only changes are on the skip list (`cq-review-15`); or the non-trivial test still applies and the milestone rule only sets the timing.
- **Ambiguous content: what happens to the reviewer's "Other" section.** The reviewer lists noticed correctness bugs, doubts about a rule and missing context under "Other" (`cq-review-69`, `-70`, `-74`). The main agent triages "every finding" (`cq-review-33`), and the report has only Fixed, Needs your decision, Declined, Clean and Reviewer (`cq-review-44` to `-48`). Readings: "Other" items are findings and go through triage, so a noticed bug with one correct resolution gets fixed, though correctness is out of scope (`cq-review-68`); or they are not findings, and the skill gives them no route to the user.
- **Ambiguous content: whether a rule that seems wrong is still applied.** `cq-review-70`: "If a rule seems wrong for this code, say so under "Other" instead of silently skipping it." Readings: the reviewer may skip the rule as long as it says so; or it still reports findings under the rule and adds its doubt under "Other".
- **Ambiguous content: how a fix is reviewed again.** `cq-review-39`: "If a fix itself moved a responsibility, review the fix again." Readings: start a new fresh-context reviewer on the fix (steps 1 to 4 again), as `cq-review-23` and `-29` suggest, since inline review is allowed only when no subagent can be started; or the main agent checks the fix itself. The report's "Reviewer" line (`cq-review-48`) does not say which applies to the second review.

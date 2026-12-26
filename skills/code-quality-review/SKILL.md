---
name: code-quality-review
description: Review a finished code change against the repository's design-guidance document (coding-quality.md) with a fresh-context reviewer, then fix what has one correct resolution. Checks design and code quality, not correctness bugs. Use after every non-trivial code change, before reporting it done or committing it, at the end of each execution-plan milestone that changes production code or adds or rewrites tests, once over the whole branch at the end of an execution plan, or when the user asks for a code quality review.
---

# Code Quality Review

The review standard is the repository's design-guidance document,
`coding-quality.md`, together with any guidance document it delegates a kind of
code to, such as UI guidelines. This skill defines how to review against them;
it adds no rules of its own. If `coding-quality.md` does not exist, skip the
review and say so.

## When to run

Run once per logical change, after it builds and its tests pass, and before
reporting it done or committing it. In an execution plan, run it at the end of
each milestone that changes production code or adds or rewrites tests, before
the milestone's validation gate, so the gate also covers the review's fixes.

At the end of an execution plan, run it once more over the whole branch, before
the closing milestone's validation gate: its change is the branch's full diff
against the default branch, in every repository the branch spans, given to one
reviewer. Some problems show only there, such as one responsibility spread over
code added in different milestones, or an interface that no caller ends up
substituting.

A change is non-trivial when it creates, splits, merges, moves, or redefines a
responsibility. That includes a change that:

- adds a class, module, or production source file;
- changes a signature or public interface that has callers;
- moves code between classes, files, or layers;
- replaces an algorithm or rewrites a function's control flow;
- adds a feature;
- adds or rewrites tests, including test-only changes. The reviewer checks
  them against `coding-quality.md` § Test reliability.

Skip documentation, configuration, and formatting changes, mechanical renames
of names outside a public interface, a one-line test fix whose intent is
unchanged, and a localized fix inside one function that leaves its signature
and control flow unchanged. If unsure, about 50 or more changed production lines across
two or more files means run. When still unsure, run.

## Delegated work

When a subagent wrote the change, the session that delegated it runs this
skill: it starts the reviewer, triages the findings, and records the report. The
executor's brief does not ask it to review its own work, because its author
would then decide which findings to fix, decline, or treat as settled. Fixes go
back to the executor or are made by the delegating session.

## Workflow

1. Collect the review input:
   - the scope: one change, or the whole branch;
   - the change: the base commit it started from, so the reviewer can read
     `git diff <base>` (uncommitted work plus the change's commits); for the
     whole branch, the merge base with the default branch in each repository;
   - the touched production and test files;
   - one paragraph on what the change is for. State the goal, not the design
     rationale: the reviewer judges the code as a new reader would;
   - the names: for each repository, the output of
     `python <this skill's folder>/names_list.py --repo <repository>
     --base <base commit>` (add `--head <ref>` to list a ref instead of the
     working tree). It lists every type, method, property, field, constant and
     enum member whose declaration the change added or altered, each with its
     declaration and one call site, without bodies, and leaves out locals,
     constructors and test methods; in Python also every function named
     `test_...` and names the language or test framework chose. It reads C#, Python, TypeScript, JavaScript and
     Vue components (functions, classes, top-level constants, and a component's
     props, data, computed values and methods): for a file it reports as not
     covered, add the names by hand in the same shape. It needs the Python
     packages in the skill's `requirements.txt`, and says so when they are
     missing. The reviewer reads this list before the code, so it says what
     each name tells a reader who has only the name;
   - the path of `coding-quality.md`, of each guidance document it delegates
     touched code to, and of `docs/agent-docs/agent-architecture-map.md` if it
     exists.
2. Start a reviewer with a fresh context and give it
   [reviewer-brief.md](reviewer-brief.md) filled in with that input. A fresh
   context means the reviewer receives only the brief, not this conversation:
   - Claude Code: the `Agent` tool with a general-purpose subagent, not a fork.
   - Codex: `spawn_agent` with `fork_turns` set to `"none"`.
   - Give the reviewer the same model and reasoning effort as this session. In
     Codex, pass `model` and `reasoning_effort` explicitly, because an isolated
     spawn otherwise falls back to the configured subagent default. Review is a
     judgment task; do not downgrade it.
   - If no subagent can be started, follow the brief yourself and say in the
     report that the review was not independent.
3. Wait for the reviewer's report. It does not edit files.
4. Triage every finding:
   - Fix it when it has one correct resolution consistent with the agreed
     design, for example an unused parameter, a field named by its type instead
     of what it holds, or a duplicated error message.
   - List it for a decision when resolving it means choosing between designs,
     moving a class or layer boundary, adding or removing an abstraction,
     changing behavior, changing code this change did not touch, or departing
     from a signed-off spec or plan.
   - Decline it only when it is wrong, with a one-line reason. Inconvenience is
     not a reason.
   - A naming finding is never fixed just because it was reported. The reviewer
     does not know the domain or the terms the rest of the codebase uses, and
     the author tends to agree. Answer each one: check in the code whether what
     the finding says about the name is true, then either rename, or decline
     with the reason the name is right, for example that it is the domain's
     term, that it names a different concept from the one the reviewer took it
     for, or that the enclosing class already says the rest. When the finding
     asks whether two names mean the same concept, answer the question first.
     List every naming finding in the report with its answer, declined ones
     included, so the user can overrule either way.
5. Re-run the builds and tests that cover the fixed code. If a fix itself moved
   a responsibility, review the fix again.
6. If the project has impeccable installed and the change is a UX change, also have
   impeccable review it, and include both reports.
7. Report.

## Report

Keep the report short:

- Fixed: one line per fix.
- Needs your decision: the question, the options, and a recommendation.
- Declined: the finding and why it is wrong.
- Names: one line per naming finding: the name, renamed to what or kept, and
  the reason.
- Clean: the sections the reviewer found nothing in.
- Reviewer: fresh context, or inline with the reason.

In an execution plan, record the report in
the milestone's `Progress` entry and put open decisions in the `Decision Log`
once they are made.

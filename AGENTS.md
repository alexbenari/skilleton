# Repository Instructions

## Planning Flow

Use this flow when the user explicitly wants to plan a new feature together. When a request would add a substantial feature or change how the system is structured, offer this flow before writing any code, even if the user did not ask to plan; if they decline, implement directly.

1. Get up to speed on the user's feature description by reading the agent documentation in the Agent Documentation section first, then inspecting only the relevant code paths it points to.
2. Refine the spec with the user.
   - Restate the request in different words, and ask about any point that could be read in two ways.
   - Say whether a number is an estimate, a target or a commitment. Give an estimate as a range, and say what it is based on.
3. Once the spec is agreed, create `docs/specs/[feature-name]-spec.md`. If the spec has new code written, run the project-local `existing-code-for-planned-functionality` skill on it. Then run the project-local `plan-review` skill on it, and ask the user to sign it off.
4. After spec sign-off, create `docs/plans/[feature-name]-exec-plan.md` using `PLANS.md` as the source of truth, run `plan-review` on it, then ask the user to sign it off.
5. Implement the feature after the execution plan is signed off.

Specs follow the "Writing for the reader" rules in `PLANS.md`. Run `plan-review` again after any substantial revision of a spec or plan, and include its report in the sign-off request. If `plan-review` is unavailable, skip the review and say so in the sign-off request.

If the user explicitly waives part of this flow for the current task, follow the user's instruction.

## Agent Documentation

`docs/agent-docs/` is the canonical agent-facing architecture knowledge base for this repo.

Before planning substantial work, changing architecture, or working in an unfamiliar area:

1. read `docs/agent-docs/agent-architecture-map.md` first,
2. follow its cross-references to only the relevant code and deeper docs,
3. treat its architecture and code-design axioms as normative unless the user approves a challenge.

Historical documents under `docs/specs/` and `docs/plans/` are not the primary source of truth for current architecture orientation. Use them only as historical context when needed.

## Documentation Maintenance

Use the project-local `doc-update` skill when:

1. architecture or code-design changes would make `docs/agent-docs/` stale,
2. infrastructure changes affect how an agent should orient itself,
3. a new substantial feature changes module boundaries, concepts, or assumptions,
4. the user asks to update or maintain the agent knowledge base.

Treat architecture documentation as part of the change, not as optional follow-up work, when the change affects durable structure or assumptions.

For a full audit of the existing documentation against the actual state of the repository, use
the project-local `doc-alignment` skill — on explicit request only; it fans out verification
agents and is expensive.

If either skill does not exist, notify the user.

## Code design guidance

When writing or modifying code — implementation, design, refactoring, architecture, or review — first read the repository's design-guidance document `coding-quality.md`, if it exists. Treat that document as the repository's source of truth for local design preferences.

The repository design-guidance document takes precedence over conflicting skill guidance on matters of code structure, layering, naming, responsibility boundaries, and review standards.

Apply that guidance as follows:
- Prefer the repository guidance over general design instincts or conflicting skill preferences.
- If the repository guidance conflicts with framework conventions, correctness, security, explicit user instructions, or hard technical constraints, follow the constraint and explain the deviation briefly.
- Do not apply the repository guidance mechanically; use judgment where the document leaves room for interpretation.

After each non-trivial code change, run the project-local `code-quality-review` skill before reporting the change done or committing it, and include its report. A change is non-trivial when it adds a class, module, or production file, changes a public interface, moves code between classes or layers, replaces an algorithm, adds a feature, or adds or rewrites tests; the skill defines the full trigger. In an execution plan, run it at the end of each milestone that changes production code or adds or rewrites tests, before the milestone's validation gate, and once over the whole branch at the end of the plan. If `code-quality-review` is unavailable, review the change against the design-guidance document yourself and say so in the report.

## Review feedback

Check each review comment against the code before acting on it. If it is wrong or would break something, give the reason instead of making the change. If it is unclear, or conflicts with a decision the user has made, ask first.

## Fixing bugs

- Reproduce a bug before fixing it, and fix it where the bad value or state starts, not where the error appears.
- Try one change at a time, and undo a change that did not help before trying the next.
- After three failed fixes, stop and discuss the design with the user. If you did not find the cause, say so instead of presenting a workaround as the fix.

## UX design review

This section applies only to projects with the impeccable skill installed.

For a UX change, meaning anything a user can see or operate, including user-visible
wording, use impeccable while designing the change and again to review it before
reporting it done or committing it. Include its review in the completion report.

## Code comments

Comments are rare, phrased in simple language, and at most two short sentences. Write one only
when the reader needs context that cannot be deduced from the code itself, or when the
implementation is deliberately hacky or counterintuitive. Never reference external documents,
specs, calibration records, decision dates, or people — state the constraint itself, in place.
Do not narrate what the code does, why a change is correct, or where a value came from. When
touching existing code that carries verbose comments, trimming or deleting them is part of the
change.

## Skill use during planning and execution

Scripts, guards, CI configuration, test tooling, diagnostic verbs and one-off measurement code are code: each skill's own trigger and non-trigger lists apply to them as written, and nothing is exempt for being "just tooling". Do not treat an execution plan as an exemption from skill use because the user asked to "execute the plan" rather than explicitly asking to write code. Similarly, do not treat writing a spec as an exemption because the user did not explicitly ask to design or refactor.

Writing a spec or execution plan requires applicable design skills when the document makes or records design decisions.

Executing an execution plan requires applicable implementation skills when the plan calls for code, tests, refactors, API changes, build changes, documentation changes, or architecture changes. Re-evaluate the plan against the current repository state before editing, then use the skills triggered by the actual work being performed.

Record in the execution plan which skills (or equivalent repository guidance) governed the work. If a skill the repository expects is unavailable, say so and apply the closest repository guidance instead.

## Goal-based verification

Before claiming a feature or fix is complete, identify the user-visible goal or acceptance behavior in one sentence.

Verification must prove that goal, not just prove that code changed or tests pass.

Use automated verification when unit, integration, or e2e tests can directly prove the goal. A new or changed test counts as evidence only after it has been seen failing for the right reason (`coding-quality.md` § Test reliability). If the goal involves perceived UX, real app behavior, performance, media playback, layout, or other behavior not fully covered by tests, perform targeted manual QA in the actual app and report what was verified.

Do not claim completion from implementation-level evidence when the requested goal is user-visible behavior.

## Claims of fact

Never state git or PR status (committed, pushed, merged, branch exists) from docs, handoffs,
memory or earlier conversation output. Run `git` or `gh` in the same turn, or say the status is
unverified.

State the cause of a problem as fact only after a check in the same turn has confirmed it.
Otherwise call it a hypothesis and say what would confirm it.

## Token-efficient execution

Reduce token use by reusing evidence and limiting exploratory work, never by
weakening the agreed behavior, code quality, or verification.

- Reuse fixtures, probes, and result formats across milestones when they still
  exercise the production path. Verify fixture identity, state what change would
  invalidate reused evidence, and rerun only if that change has happened since
  the last run's results.
- Do not repeat an expensive measurement when later work has not changed the
  behavior it measures.
- Preserve complete evidence and exit codes in log files, and record their
  location in the plan's `Progress` section. Report concise pass counts,
  decisions, and failure excerpts during work.
- Store evidence where no test runner or build step cleans it; for example,
  Playwright deletes `test-results/` at the start of every run. Default to a
  version-control-ignored `test-evidence/<feature-name>/` folder.
- Reject an optimization that trades away confidence, coverage, correctness, or
  a user-visible requirement.

## Cost-aware subagent delegation

Use the project-local `cost-aware-delegation` skill whenever considering or
performing subagent delegation. The primary purpose of delegation is to replace
work by the strong root model with a less expensive model that is expected to be
comparably reliable for the bounded task. Do not delegate for parallelism alone.

Delegate only when the cheaper model is suitable, the task is large enough to
amortize briefing and verification, the brief can bound the work precisely, and
the result can be independently checked for materially less effort than doing the
task directly. Otherwise keep the task with the root. Keep architecture,
ambiguous or cross-cutting coding, research synthesis and decisions, user
interaction, and final acceptance with the root.

The cost gate does not apply to a fresh-context reviewer that a skill requires,
such as the one `code-quality-review` starts. That reviewer exists for
independence, not savings, and runs at the root's model and effort.

Do not fetch current token rates for routine decisions. Use known relative model
costs and delegate only when the conservative upper estimate of briefing,
subagent work, verification, and recovery remains clearly below direct root work;
the skill defines a practical default margin and when current rates merit review.

Before relying on a subagent result, perform the predefined focused check. A
completion notification without the requested deliverable and evidence is a
stalled result, not proof of completion. Delegation briefs must require agents to
report specification or oracle disagreements rather than tune to match them.

When delegation occurs, keep the skill's lightweight in-session diagnostics and
include a short outcome assessment at task completion. Do not persist the log
unless the user or repository policy requests it, and do not change policy from
a single result.

## Shell Choice On Windows

On Windows, default to the active shell and use native syntax for that shell.
Prefer PowerShell for ordinary file, text, and process operations unless the
task specifically requires Bash, WSL, Git Bash, or another Unix-style toolchain.

If a task is better suited to Bash on Windows, invoke Bash explicitly rather
than mixing Bash syntax into a PowerShell command. Do not assume shell features,
quoting rules, pipes, or multiline input forms transfer between shells.

## Cross-Platform Text and JSON Encoding

When generating JSON or other machine-readable text from PowerShell, write
UTF-8 without a BOM. Windows PowerShell 5's `-Encoding UTF8` emits a BOM, so
use an explicit BOM-free UTF-8 encoding when the output will be consumed by
Node or another strict parser. Readers of generated or legacy JSON should
tolerate and strip a leading UTF-8 BOM before parsing. Keep this producer and
consumer behavior covered by a regression fixture or test.

## Shell/Text Extraction

When extracting or matching prose from external sources in shell commands, avoid
embedding long exact strings with smart punctuation, non-ASCII typography, or
copied whitespace directly into shell string literals. Prefer stable ASCII
anchors, structural selectors, wildcard fragments, regexes, or source-loaded
comparison strings that match the minimum needed text.

Match multiline input syntax to the active shell. Do not use Bash heredocs in
PowerShell; use PowerShell here-strings instead. More generally, verify that
shell features and quoting syntax are valid for the current shell before
running extraction or text-processing commands.

## File edits

Edit files with the harness's edit tool (`apply_patch` in Codex, `Edit` in
Claude Code), which fails when the expected text is not found. If an edit must
be scripted, assert the expected number of matches and fail on mismatch; never
use a replacement that succeeds silently when nothing matched.

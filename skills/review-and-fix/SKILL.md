---
name: review-and-fix
description: Pre-PR code review of a feature branch and the parallel fixing of what it finds. EXPLICIT INVOCATION ONLY — use when the user asks for /review-and-fix, or to "review the branch and fix the findings" before a PR. Spawns reviewer subagents running the built-in code-review skill, triages every finding with the user, writes an execution plan, then runs the fixes in parallel worktrees with subagent executors, verifies and measures each, and merges them into the branch. Expensive; never self-trigger.
---

# Review and fix

A feature branch heading for a PR gets an independent review, every finding is settled with the
user, and the agreed fixes are made in parallel and merged back into the same branch. The main
session is the **integrator** throughout: it never hands its judgment to a subagent, and it verifies
every claim a subagent makes before relaying or building on it.

Roles:

- **User** — chooses what is reviewed and how, decides each finding, signs off the plan (including
  whether it ends by pushing the shared branch and opening the PR), merges PRs.
- **Integrator** (this session) — triage, plan, verification, measurement, commits, merges, docs.
- **Reviewer** — a subagent per repository running the built-in `code-review` skill; reports, never edits.
- **Executors** — a subagent per fix task, model chosen per task; edit only their worktree, never commit.

The branch may span several repositories (one feature branch of the same name in each). Everything
below that says "per repository" applies to each of them; with one repository, read it as that one.

## Phase 0 — Ask what is reviewed, against what, and how

Gather the facts first, live — never from memory, handoff notes or earlier output. For each repository
that has the branch: `git -C <repo> fetch origin`, the current branch, whether it is pushed and how far
it is ahead/behind its upstream, the default branch (`git -C <repo> symbolic-ref
refs/remotes/origin/HEAD`), commits ahead of it, and the newest earlier review-findings note for this
branch with the commit its review ran at.

Then ask the user with `AskUserQuestion`, one question each, each with a recommended first option:

1. **What is reviewed against what.** Recommend, for a pre-PR review, `origin/<branch>` against
   `origin/<default branch>` in every repository the branch spans — the diff the PR will show. Offer the
   incremental alternative when an earlier review exists: `<commit that review ran at>..origin/<branch>`
   (cheaper, but blind to interactions with code it does not show). If the local branch is ahead of
   origin, say so: the review reads the pushed ref, so unpushed commits are not reviewed until pushed.
2. **Reviewer model.** Recommend Opus for decision or algorithm code and large diffs; Sonnet for small or
   mechanical diffs; the strongest available model when the user wants it regardless of cost.
3. **Review effort** — the `code-review` skill's level. Recommend `xhigh` before a PR (recall-oriented: it
   may report uncertain findings, which triage filters); `high` for a routine pass; `max` only on request.
   Lower levels report fewer, high-confidence findings.
4. **Extra focus** for the reviewers. Recommend none. An answer goes into the reviewer brief beside the two
   standing passes (correctness through `code-review`, then the project's design guidance); where it
   narrows the review, for example to correctness only, it overrides them.

Repeat the answers back in one line before spawning anything.

## Phase 1 — Review

- A reviewer needs the target ref checked out. If a repository's main checkout is on the branch and level
  with the reviewed ref, the reviewer reads it there; otherwise create a review worktree at the ref in a
  folder beside the checkout (for example `<checkout>-worktrees\<repo>-review-<branch>`), and remove it
  after triage.
- Spawn **one reviewer per repository, in parallel**, with the chosen `model`. A subagent has no memory of
  this session, so its brief stands alone; fill the angle-bracket fields:

    You are a code reviewer. Review <repo> at <head ref> (<head sha>) against <base ref> (<base sha>),
    in the checkout <path> (already at the head ref). Do not edit, commit, push or switch branches.

    Read <the project's agent instructions (CLAUDE.md or AGENTS.md)>, <its design guidance, e.g.
    coding-quality.md> and <its architecture docs for this repository> first: they are the standards
    and the architecture the code must follow.

    Run the built-in code review: invoke the Skill tool with skill "code-review" and args
    "<effort level> --max-findings all --include-nits --include-pre-existing <path>, range
    <base sha>...<head sha>". Without the path it runs in the session's own folder, which may be another
    repository. If it still covers another repository or range, say so and restrict your findings to
    `git -C <path> diff <base sha>...<head sha>`.

    Then make a second pass over the same diff against <its design guidance, e.g. coding-quality.md>:
    follow steps 1, 2 and 4 to 6 of the code-quality-review skill's reviewer brief (<path to its
    reviewer-brief.md>) with the whole branch as the scope. Skip its step 3 and the comparison with it
    in step 4: they need the names read before the code, and you have already read the diff; a separate
    reviewer does them. <Without that skill: go through the design guidance section by section.> Report
    its findings with the skill's, in the format below, marked (quality), and after them one line per
    section of the guidance: clean, its findings, or n/a.

    <Only if the user gave an extra focus: "Extra focus from the user: <their words>. Where it narrows the
    review, it overrides the two passes above.">

    Whatever the skill's own reporting step does, your final message is the deliverable. Start it with the
    scope you actually reviewed (base sha, head sha, the files), then every finding, most severe first:

      - location: file and symbol (method, type, field) — not a line number
      - category (correctness, algorithm, efficiency, error handling, reuse, simplification,
        conventions, ...) and severity
      - the problem, in two or three sentences
      - a concrete example or failure scenario (inputs or state -> wrong result, crash or cost)
      - the consequence for users, results or maintainers
      - a proposed fix
      - your verdict: confirmed (you traced it) or plausible (you could not rule it out)

    End with what you considered and dropped, one line each with the reason.
- Verify each report's scope before reading its findings: base and head shas, files covered.
- Spawn **one names reviewer per repository**, in parallel with the reviewers above and on the same
  `model`. It is a separate agent because it must read the names before the code, and the reviewer above
  reads the whole diff first. Build its names list with the code-quality-review skill's script,
  `python <that skill's folder>/names_list.py --repo <path> --base <base sha> --head <head sha>`: every
  declaration the branch adds or alters, each with one call site, without bodies. It reads C#, Python,
  TypeScript, JavaScript and Vue components; for a file it reports as not covered, add the names by hand.
  Its brief:

    You are reviewing the names a branch adds to <repository>, at <head ref> (<head sha>) against
    <base ref> (<base sha>), in the checkout <path> (already at the head ref). Do not edit, commit, push
    or switch branches.

    Read the naming rules of <its design guidance, e.g. coding-quality.md, section "Naming and code
    shape">: they are your standard.

    Then follow steps 3 and 4 of <path to the code-quality-review skill's reviewer-brief.md>. The Names
    input is the list below, and the change is `git -C <path> diff <base sha>...<head sha>`. Write your
    line for each name before you open the diff or any file. Report naming findings only.

    <the names list>

    Your final message is the deliverable. Start it with the scope you reviewed (base sha, head sha, the
    files), then every finding:

      - location: file and symbol
      - what you took the name to mean before reading the code, or "could not say"
      - what the code does, or which rule of the section the name breaks
      - a proposed name, or the question to the author when two names may or may not be one concept
      - your verdict: confirmed (you read the code it names) or plausible

- Write the merged findings to a dated note, `<handoff folder>/<date>-<branch>-review-findings.md` (the
  project's handoff or notes folder; `docs/handoffs/` if it has none): each finding with its location
  (symbol, not line), category, severity, problem, a concrete example or failure scenario, the
  consequence, a proposed fix, and the reviewer's verdict (confirmed / plausible). Keep the reviewers'
  "considered and dropped" lists and their section lists. Put the names reviewers' findings in a section
  of their own, since they have no severity to order them by; where another reviewer flagged the same
  symbol, merge the two under that symbol. Commit it.

## Phase 2 — Triage with the user, finding by finding

- **Re-check each finding against the current code** before presenting it; read the code it names.
  Findings rot as commits land, and reviewers are wrong sometimes.
- **Measure before arguing**: where the project's existing runs or artifacts can show how often a problem
  occurs or what a fix would change, simulate it before recommending.
- Present each finding as **problem and consequence, proposed fix and alternatives, recommendation**.
  The user decides: fix, accept, drop, or split off. Pre-existing bugs and unrelated issues leave the
  branch: their own branch from the default branch and PR, or a task of their own.
- **Naming findings are triaged together, as one table, after every other finding is decided**: the name,
  the complaint, the proposed name, and your own answer. First take out each name on code that an approved
  fix will remove, move or reshape: list it under the table with that fix's number, and name what replaces
  it in that fix's task. For the answer, check in the code whether what the finding says about the name is
  true, then agree or push back with a reason (the domain's term, a different concept from the one the
  reviewer took it for, the enclosing class already says the rest). If an earlier `code-quality-review`
  on this branch already questioned the name and it was kept, say so with that reason (the plan's
  `Progress` entries hold those reports). Write your answers into the
  findings file before asking: a column beside the reviewer's proposal, marked where the two differ (a keep,
  or another name). The user reads that file, and an approval of "the rest" covers what it shows. The user
  decides each: rename, keep, or another name. Nothing is renamed because a reviewer asked, and nothing is
  kept or named otherwise because you answered so.
- Settle design questions here, not in the plan: type sketches, dependency direction, version moves.
- Record each decision as it is made (it goes into the plan's Decision Log).

## Phase 3 — Plan

Write `docs/plans/<repo>-<branch>-review-fixes-exec-plan.md` per `PLANS.md`, and get it signed off.
Beyond `PLANS.md`'s sections it must hold:

- **One milestone per task**, grouping findings that touch the same code. Each milestone is an
  executor's brief on its own: files, change, the red test or the expected measurement, and "report
  disagreements, do not adapt".
- **A dependency table**: files touched, whether the task is meant to change output, depends-on. Order by
  it. A task that changes the measurement baseline (a dependency bump, say) lands first, measured alone.
- **Executor model per task**, by how hard the result is to check: mechanical and test-checked → Haiku or
  Sonnet; design-heavy, cross-repository or public-API → Opus.
- **The approved renames as one task per repository**, apart from the behaviour fixes, with "no output change"
  as its expected outcome and a mechanical-tier executor. It depends on every task that touches the same
  files, so it runs after them: a rename spreads over many files and would conflict with a parallel fix.
  A renamed public member that another repository uses puts both repositories in one task.
- **Expected outcome per task**: "no output change", or the exact change expected and how it is checked.
- The worktree layout, the measurement protocol, the merge procedure (below), and the pushes the plan
  makes (`PLANS.md`: only pushes a milestone names happen): typically task branches for remote builds,
  and, if the user wants them, the shared branch and its PR in the closing milestone.

## Phase 4 — Execute in parallel

**Worktrees.** One folder per task holding every repository the task touches side by side, so builds
that reference sibling repositories resolve inside it: `<checkout>-worktrees\<branch>-<task>\<repo>`,
each on `review/<task>` cut from the shared branch's head. Copy the gitignored local files the builds
need (user-specific project settings, local config). Never link a large data folder into a worktree with
a junction or symlink — `git worktree remove` follows them and deletes the target; pass its path instead.

**Executors.** An executor's brief is its milestone text plus these rules, stated in full (it has no memory
of this session), and the plan's path to read first. Executors work only in their worktree; never commit,
push, or edit docs, plans or notes; write the failing test first for any bug; run only the tests that
need no heavy resources (models, GPUs, external services); end with the diff, the test commands and
output tails, and every disagreement with the plan.

**Integrator verification**, per task, before anything is committed:

1. Read the diff against the project's design guidance and the milestone text.
2. Rerun the full suites, resource-gated tests included.
3. For a bug fix, rerun red/green: remove the fix, see the test fail for the stated reason, restore.
4. Measure (next section) and compare with the plan's expected outcome; investigate any unexpected
   difference instead of explaining it away.

**Measurement** — for projects whose outputs a change can alter (models, rankings, data pipelines,
generated files); skip it where the tests are the whole story.

- Like with like: both sides built and run on the same machine; the baseline is the head the task was
  cut from. Compare with the project's comparison tool, or pair the two runs' outputs item by item and
  diff the fields the task could change.
- When the machine fits only one heavy process at a time (a small GPU, say), run measurements and
  resource-gated tests one at a time.
- A remote machine can measure pushed task branches in parallel with local work. Compare remote runs only
  with remote runs: two machines can differ on borderline results.
- Tasks meant to change no output may be measured together on the integrated head, requiring every
  output file to be byte-identical to the baseline run; any difference means measuring each task alone.
- One experiment-log entry per measurement, written by the integrator.

**Merging.** Commit on the task branch; rebase it onto the shared branch's current head; rerun the
suites, and the measurement if the rebase touched output-affecting code; then
`git merge --ff-only review/<task>` in the main checkout. A task spanning repositories merges in all of
them in the same step. Resolve changelog conflicts by keeping both entries. Architecture-doc updates go
with the merge (`doc-update`, if the project uses it). When a shared file carries someone else's
uncommitted edits, stage only your own change (commit-ready blob from `HEAD` plus your edit via
`git update-index --cacheinfo`; apply the same edit to the working copy), never theirs.

## Phase 5 — Close

Fill the plan's Progress and Outcomes; write `<handoff folder>/<date>-<branch>-review-fixes-done.md` with
branch heads checked live; record what was split off in the project's task list; remove the task
worktrees (check for junctions first) and delete the `review/*` branches locally and on origin; stop any
remote machine started for measurement. Push the shared branch and open the PR only if the plan's
closing milestone names them; otherwise they wait for the user.

## Never

- Let a reviewer or executor commit, push, or edit docs.
- Relay a subagent's claim without checking it.
- Compare a remote run with a local run, or measure while resource-gated tests compete for the same
  hardware.
- Fold a pre-existing or unrelated bug into the branch under review.

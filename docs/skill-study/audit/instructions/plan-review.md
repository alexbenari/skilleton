# plan-review — instruction list

Source: `skill-manager/evaluations/subjects/skill-study/current/plan-review` (files read: `SKILL.md`, `agents/openai.yaml`)

| ID | Instruction (own words of the source) | Source (file › heading) | Strength | Applies when |
|---|---|---|---|---|
| plan-review-T | Review a feature spec or execution plan for contradictions, holes, leftovers from earlier versions, gate ordering, readability, and execution token savings, then fix what has one correct resolution. Use before asking the user to sign off a spec or plan, after any substantial revision of one, or when the user asks to review a spec or plan. | SKILL.md › front matter | trigger | before asking the user to sign off a spec or plan; after a substantial revision of one; when the user asks for a spec or plan review |
| plan-review-01 | Review one spec (`docs/specs/*-spec.md`) or execution plan (`docs/plans/*-exec-plan.md`). | SKILL.md › Plan Review | required | every run of the skill |
| plan-review-02 | If no path is given, review the spec or plan currently being drafted. | SKILL.md › Plan Review | required | the skill is run without a document path |
| plan-review-03 | The document rules being checked are defined in `PLANS.md` ("Writing for the reader" and "Milestones"). They apply to specs as well as plans, except gate ordering, which applies only where there are milestones. | SKILL.md › Plan Review | unclear [^1] | every run of the skill; gate ordering only for documents with milestones |
| plan-review-04 | Read the whole document. | SKILL.md › Workflow | required | every run of the skill |
| plan-review-05 | When reviewing a plan, also read its signed-off spec if one exists. | SKILL.md › Workflow | required | reviewing an execution plan that has a signed-off spec |
| plan-review-06 | Read code only to verify a specific claim the document makes. | SKILL.md › Workflow | required | during the review, whenever code would be read |
| plan-review-07 | Do not re-derive the design. | SKILL.md › Workflow | required | during the review |
| plan-review-08 | Run every check below. | SKILL.md › Workflow | required | every run of the skill |
| plan-review-09 | Fix each issue that has one correct resolution consistent with the agreed decisions. | SKILL.md › Workflow | required | an issue found has one correct resolution consistent with agreed decisions |
| plan-review-10 | Do not resolve issues that need a decision: a choice between behaviors, a scope change, a conflict between two agreed decisions, or a plan that diverges from its signed-off spec. | SKILL.md › Workflow | required | an issue found needs a decision |
| plan-review-11 | List them instead. | SKILL.md › Workflow | required | an issue found needs a decision |
| plan-review-12 | Re-read the sections you changed to confirm the fixes did not introduce new contradictions or leftovers. | SKILL.md › Workflow | required | after applying fixes to the document |
| plan-review-13 | Report. | SKILL.md › Workflow | required | end of every run |
| plan-review-14 | Contradictions: decisions that conflict with each other, with milestone content, with validation gates, or with the signed-off spec. | SKILL.md › Checks | required | every review (check 1) |
| plan-review-15 | Holes: undefined or underdefined cases. | SKILL.md › Checks | required | every review (check 2) |
| plan-review-16 | Look at inputs and boundaries, states and transitions, failures and recovery, ordering and concurrency, persistence and restart, and what the user sees in each case. | SKILL.md › Checks | required | checking for holes |
| plan-review-17 | Leftovers from previous design decisions or document versions: references to rejected designs, removed milestones, renamed concepts, or stale IDs. | SKILL.md › Checks | required | every review (check 3) |
| plan-review-18 | Rejected designs appear only in `## Rejected alternatives`, one line each. | SKILL.md › Checks | required | checking for leftovers; any document that records rejected designs |
| plan-review-19 | A superseded decision must not remain in the decisions table. | SKILL.md › Checks | required | checking for leftovers; any document with a decisions table |
| plan-review-20 | Gate ordering (plans only): every milestone validation gate uses only capabilities delivered by its own milestone or an earlier one. | SKILL.md › Checks | required | reviewing a plan with milestones (check 4) |
| plan-review-21 | Readability: the user can understand the document quickly. | SKILL.md › Checks | required | every review (check 5) |
| plan-review-22 | No compressed internal shorthand… | SKILL.md › Checks | required | checking readability |
| plan-review-23 | …no undefined terms… | SKILL.md › Checks | required | checking readability |
| plan-review-24 | …and no sentence that needs the codebase open to parse. | SKILL.md › Checks | required | checking readability |
| plan-review-25 | Code identifiers appear as references beside a plain description, not as the description. | SKILL.md › Checks | required | checking readability; any document that names code identifiers |
| plan-review-26 | Token-use optimizations: Any changes that can be applied to decrease the tokens spent executing the plan while achieving the same goal. | SKILL.md › Checks | required | every review (check 6) |
| plan-review-27 | Examples: reusing fixtures, probes, and result formats, not repeating measurements unnecessarily, narrower commands during iteration while keeping the full run at the gate. | SKILL.md › Checks | unclear [^2] | checking token-use optimizations |
| plan-review-28 | Longer execution time is acceptable as a tradeoff. | SKILL.md › Checks | unclear [^3] | checking token-use optimizations |
| plan-review-29 | Never compromise correctness, test coverage, or code quality. | SKILL.md › Checks | required | applying token-use optimizations |
| plan-review-30 | Keep the report short | SKILL.md › Report | required | writing the report |
| plan-review-31 | Fixed: one line per fix. | SKILL.md › Report | required | writing the report |
| plan-review-32 | Needs your decision: the question, the options, and a recommendation. | SKILL.md › Report | required | writing the report, for issues needing a decision |
| plan-review-33 | Clean: the checks that found nothing. | SKILL.md › Report | required | writing the report |
| plan-review-34 | When the review runs as part of a sign-off request, include the report in that request. | SKILL.md › Report | required | the review is part of a sign-off request |

[^1]: Declarative, not imperative. It makes the `PLANS.md` sections the standard being checked, but does not say whether the agent must read `PLANS.md`, and the gate-ordering scope ("where there are milestones") is worded differently from check 4's "(plans only)".
[^2]: Given as examples of what a token-use change can be, not as rules the agent must apply in every review.
[^3]: A permission that bounds the token-use check, not an instruction to do or avoid something.

## Files not listed as instructions

- `agents/openai.yaml`: tool metadata (display name, short description, and a default prompt for invoking the skill); its default prompt restates the description and workflow steps 4–5 of `SKILL.md` and adds no instruction of its own.

## Findings within this skill

- **Contradiction inside the skill: where gate ordering applies.** `plan-review-03`: the `PLANS.md` rules "apply to specs as well as plans, except gate ordering, which applies only where there are milestones"; `plan-review-20`: "Gate ordering (plans only)". For a spec that has milestones, -03 includes the check and -20 leaves it out. The two agree only if "which applies only where there are milestones" is read as the reason specs are excluded, that is, if specs never have milestones, which the skill does not say.
- **Ambiguous content: which `PLANS.md` rules the review checks.** `plan-review-03` names the "Writing for the reader" and "Milestones" sections as "the document rules being checked"; `plan-review-08` says "Run every check below", and the six checks cover only part of those sections. Readings: the review runs the six checks, and the sections are only where their rules come from; or it checks every rule in both sections, including decision and gate tables with stable IDs and citing an ID instead of restating (`PLANS-38`, `-39`) and each milestone's Scope, Changes, Validation and Rollback parts (`PLANS-50` to `-54`), which no check names. -03 also does not say whether to open `PLANS.md`.
- **Ambiguous content: whether token-use changes are applied or proposed.** Check 6 (`plan-review-26`) asks for "Any changes that can be applied to decrease the tokens spent executing the plan"; the workflow fixes only an issue "that has one correct resolution consistent with the agreed decisions" (`-09`) and lists "a scope change" or "a choice between behaviors" (`-10`). Readings: the reviewer edits each saving it finds into the plan; or it puts them under "Needs your decision" (`-32`), since a saving is seldom the one correct resolution of anything and it changes how the plan is run.
- **Ambiguous content: check 6 on a spec.** `plan-review-03` excludes only gate ordering from spec reviews, so check 6 applies to specs, but `plan-review-26` counts "the tokens spent executing the plan". Readings: a spec review reports check 6 as clean, since a spec is not executed; or it applies the check to the work the spec commits to, such as the runs and measurements a study spec lays down.
- **Ambiguous content: how much code the token-use check may read.** `plan-review-06`: "Read code only to verify a specific claim the document makes"; `plan-review-27` gives as examples "reusing fixtures, probes, and result formats". Finding a fixture to reuse means searching the code, which verifies no claim the document makes. Readings: the reviewer proposes reusing only what the document itself names; or a step that builds something new counts as a claim that nothing reusable exists, which the reviewer may check in the code.
- **Ambiguous trigger: "substantial revision", and in which phase.** `plan-review-T`: "Use … after any substantial revision of one". The skill does not say what makes a revision substantial (a changed decision or scope, or any change beyond wording), nor whether the trigger holds while a plan is being executed, when `PLANS.md` has the agent update the plan as decisions change (`PLANS-21`) and files plan-review under planning-time gates (`PLANS-80`).

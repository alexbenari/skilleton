# PLANS.md — instruction list

Source: `skill-manager/evaluations/subjects/anchor-word/plans.md` (files read: `plans.md`)

| ID | Instruction (own words of the source) | Source (file › heading) | Strength | Applies when |
|---|---|---|---|---|
| PLANS-01 | "Assume the reader has only the current repository snapshot and the single ExecPlan file you provide." | plans.md › Execution Plans (ExecPlans) | required | writing an ExecPlan |
| PLANS-02 | "When writing an ExecPlan, follow PLANS.md exactly." | plans.md › How to use ExecPlans and PLANS.md | required | writing an ExecPlan |
| PLANS-03 | "If you do not know it by heart, read the entire file before drafting your plan." | plans.md › How to use ExecPlans and PLANS.md | required | before drafting an ExecPlan, when PLANS.md is not known by heart |
| PLANS-04 | "Start with the skeleton and expand it as you research." | plans.md › How to use ExecPlans and PLANS.md | required | writing an ExecPlan |
| PLANS-05 | "When writing an ExecPlan, use applicable workflow and design skills before the plan records design decisions." | plans.md › How to use ExecPlans and PLANS.md | required | writing an ExecPlan, before it records design decisions |
| PLANS-06 | "Record the relevant skills or equivalent guidance in the plan's `Skill Gates` section." | plans.md › How to use ExecPlans and PLANS.md | required | writing an ExecPlan |
| PLANS-07 | "When executing an ExecPlan, do not ask the user for \"next steps.\"" | plans.md › How to use ExecPlans and PLANS.md | required | executing an ExecPlan |
| PLANS-08 | "Proceed to the next milestone." | plans.md › How to use ExecPlans and PLANS.md | required | executing an ExecPlan, after a milestone |
| PLANS-09 | "Keep all sections current" | plans.md › How to use ExecPlans and PLANS.md | required | executing an ExecPlan |
| PLANS-10 | "split or add steps at each stopping point" | plans.md › How to use ExecPlans and PLANS.md | required | executing an ExecPlan, at each stopping point |
| PLANS-11 | "record what changed and why" | plans.md › How to use ExecPlans and PLANS.md | required | executing an ExecPlan |
| PLANS-12 | "A superseded decision leaves the `Decision Log` and becomes a line in `Rejected alternatives`." | plans.md › How to use ExecPlans and PLANS.md | unclear [a] | executing an ExecPlan, when a decision is superseded |
| PLANS-13 | "When executing an ExecPlan, treat each implementation step as triggering the same skills it would trigger if requested directly" | plans.md › How to use ExecPlans and PLANS.md | required | executing an ExecPlan, each implementation step |
| PLANS-14 | "apply them before the work is performed." | plans.md › How to use ExecPlans and PLANS.md | required | executing an ExecPlan, before each implementation step |
| PLANS-15 | "Keep the `Skill Gates`, `Progress`, and `Decision Log` sections current as skills are used and decisions change." | plans.md › How to use ExecPlans and PLANS.md | required | executing an ExecPlan |
| PLANS-16 | "When discussing an ExecPlan, keep decisions in the plan so someone can restart from the document alone." | plans.md › How to use ExecPlans and PLANS.md | required | discussing an ExecPlan |
| PLANS-17 | "When researching, include prototypes, spikes, and experiments that reduce risk." | plans.md › How to use ExecPlans and PLANS.md | required | researching for an ExecPlan |
| PLANS-18 | "Every ExecPlan MUST be fully self-contained." | plans.md › Requirements | required | always (every ExecPlan) |
| PLANS-19 | "It MUST include all context and instructions needed for a novice to succeed." | plans.md › Requirements | required | always (every ExecPlan) |
| PLANS-20 | "Every ExecPlan MUST be a living document." | plans.md › Requirements | required | always (every ExecPlan) |
| PLANS-21 | "Update it as progress happens, as discoveries are made, and as decisions change." | plans.md › Requirements | required | executing an ExecPlan |
| PLANS-22 | "Every ExecPlan MUST enable observable outcomes, not just code edits." | plans.md › Requirements | required | always (every ExecPlan) |
| PLANS-23 | "Every ExecPlan MUST define any specialized term in plain language or avoid it." | plans.md › Requirements | required | always (every ExecPlan) |
| PLANS-24 | "Start with a short explanation of why the work matters to users" | plans.md › Requirements | required | writing an ExecPlan |
| PLANS-25 | "then specify exact edits, commands, and expected outcomes." | plans.md › Requirements | required | writing an ExecPlan |
| PLANS-26 | "Do not assume prior context." | plans.md › Requirements | required | writing an ExecPlan |
| PLANS-27 | "Repeat assumptions explicitly." | plans.md › Requirements | required | writing an ExecPlan |
| PLANS-28 | "An ExecPlan should be one Markdown file. If the plan is inside another Markdown file, use a single fenced code block labeled `md`." | plans.md › Formatting | unclear [b] | formatting an ExecPlan |
| PLANS-29 | "Do not use nested triple-backtick fences" | plans.md › Formatting | required | formatting an ExecPlan |
| PLANS-30 | "use indented blocks for commands, logs, or examples." | plans.md › Formatting | required | formatting commands, logs or examples in an ExecPlan |
| PLANS-31 | "Use clear headings" | plans.md › Formatting | required | formatting an ExecPlan |
| PLANS-32 | "…short paragraphs" | plans.md › Formatting | required | formatting an ExecPlan |
| PLANS-33 | "…and checklists only where required." | plans.md › Formatting | required | formatting an ExecPlan |
| PLANS-34 | "These rules also apply to feature specs." | plans.md › Writing for the reader | unclear [a] | writing a feature spec |
| PLANS-35 | "Use plain language." | plans.md › Writing for the reader | required | writing an ExecPlan or feature spec |
| PLANS-36 | "Avoid compressed internal shorthand and phrasing that requires the codebase open to parse." | plans.md › Writing for the reader | required | writing an ExecPlan or feature spec |
| PLANS-37 | "Code identifiers appear as references beside a plain description, not as the description." | plans.md › Writing for the reader | unclear [a] | writing an ExecPlan or feature spec that names code identifiers |
| PLANS-38 | "Put decisions and milestone validation gates in tables with stable IDs (`D1`, `G1`)." | plans.md › Writing for the reader | required | writing an ExecPlan or feature spec |
| PLANS-39 | "Other sections cite an ID instead of restating the decision or gate." | plans.md › Writing for the reader | unclear [a] | referring to a decision or gate elsewhere in the document |
| PLANS-40 | "Rejected designs get one line each in `## Rejected alternatives` at the bottom, with the reason and the superseding decision ID." | plans.md › Writing for the reader | unclear [a] | a design is rejected |
| PLANS-41 | "Never mention them in the active body." | plans.md › Writing for the reader | required | writing an ExecPlan or feature spec with rejected designs |
| PLANS-42 | "Define any non-obvious term immediately" | plans.md › Guidelines | required | writing an ExecPlan, a non-obvious term appears |
| PLANS-43 | "…and point to where it appears in this repo." | plans.md › Guidelines | required | writing an ExecPlan, a non-obvious term appears |
| PLANS-44 | "Do not say \"as discussed above\"" | plans.md › Guidelines | required | writing an ExecPlan |
| PLANS-45 | "Do not … rely on external context." | plans.md › Guidelines | required | writing an ExecPlan |
| PLANS-46 | "Include concrete file paths (for example, `src/server/api.ts`)." | plans.md › Guidelines | required | writing an ExecPlan |
| PLANS-47 | "Describe exact functions/modules to change and how behavior changes." | plans.md › Guidelines | required | writing an ExecPlan |
| PLANS-48 | "Include commands to run and what success looks like." | plans.md › Guidelines | required | writing an ExecPlan |
| PLANS-49 | "Add negative-case checks where relevant." | plans.md › Guidelines | required | writing an ExecPlan, where a negative case is relevant |
| PLANS-50 | "Milestones must be concrete and independently verifiable." | plans.md › Milestones | required | defining milestones |
| PLANS-51 | "For each milestone, include: … Scope: what capability is added in this step." | plans.md › Milestones | required | each milestone |
| PLANS-52 | "For each milestone, include: … Changes: exact files to modify/create and the code-level description of each change." | plans.md › Milestones | required | each milestone |
| PLANS-53 | "For each milestone, include: … Validation: the IDs of its gates in the `Validation gates` table, plus any detail that does not fit a table cell." | plans.md › Milestones | required | each milestone |
| PLANS-54 | "For each milestone, include: … Rollback/Containment: how to recover if the step fails." | plans.md › Milestones | required | each milestone |
| PLANS-55 | "Every gate uses only capabilities delivered by its own milestone or an earlier one." | plans.md › Milestones | unclear [a] | defining validation gates |
| PLANS-56 | "The table's `Needs milestones` column makes this checkable: each value must be at most the gate's own milestone number." | plans.md › Milestones | required | filling the `Validation gates` table |
| PLANS-57 | "Every ExecPlan must maintain these sections: 1. `Progress` 2. `Skill Gates` 3. `Surprises & Discoveries` 4. `Decision Log` 5. `Validation gates` 6. `Outcomes & Retrospective` 7. `Rejected alternatives`" | plans.md › Living plan sections (mandatory) | required | always (every ExecPlan) |
| PLANS-58 | "Update these sections during execution, not after." | plans.md › Living plan sections (mandatory) | required | executing an ExecPlan |
| PLANS-59 | "Every ExecPlan must include a `Skill Gates` section that lists which skills or equivalent guidance apply while writing and executing the plan." | plans.md › Skill Gates | required | always (every ExecPlan) |
| PLANS-60 | "The section must cover both planning-time and execution-time work" | plans.md › Skill Gates | required | writing the `Skill Gates` section |
| PLANS-61 | "Planning gates: `plan-review` before each sign-off request" | plans.md › Skill Gates | required | before each sign-off request for a plan |
| PLANS-62 | "…plus skills or guidance used before the plan records design decisions such as architecture, module boundaries, public interfaces, state ownership, refactoring strategy, test strategy, build or dependency changes, observability, error handling, security boundaries, frontend behavior, or documentation updates." | plans.md › Skill Gates | required | writing the `Skill Gates` section; plan records a design decision |
| PLANS-63 | "Execution gates: `code-quality-review` at the end of each milestone that changes production code or adds or rewrites tests, before its validation gate" | plans.md › Skill Gates | required | end of a milestone that changes production code or adds or rewrites tests |
| PLANS-64 | "…`testing-discipline` before writing or repairing tests" | plans.md › Skill Gates | required | before writing or repairing tests during execution |
| PLANS-65 | "…plus skills or guidance required before implementation, tests, refactors, API changes, build changes, documentation updates, architecture changes, or completion review." | plans.md › Skill Gates | required | writing the `Skill Gates` section; execution-time work of those kinds |
| PLANS-66 | "Availability: any expected skill that is unavailable in the current environment, plus the fallback guidance used instead." | plans.md › Skill Gates | required | writing the `Skill Gates` section; an expected skill is unavailable |
| PLANS-67 | "Update this section when the plan changes scope or discovers new work that triggers additional skills." | plans.md › Skill Gates | required | plan scope changes or new work triggers more skills |
| PLANS-68 | "When uncertainty is high, add prototype milestones before production edits." | plans.md › Prototypes and parallel implementations | required | uncertainty is high |
| PLANS-69 | "For each prototype: … Hypothesis being tested." | plans.md › Prototypes and parallel implementations | unclear [c] | each prototype milestone |
| PLANS-70 | "For each prototype: … How to run it." | plans.md › Prototypes and parallel implementations | unclear [c] | each prototype milestone |
| PLANS-71 | "For each prototype: … Pass/fail signal." | plans.md › Prototypes and parallel implementations | unclear [c] | each prototype milestone |
| PLANS-72 | "For each prototype: … What decision it informs." | plans.md › Prototypes and parallel implementations | unclear [c] | each prototype milestone |
| PLANS-73 | "If running multiple approaches in parallel, define selection criteria" | plans.md › Prototypes and parallel implementations | required | running multiple approaches in parallel |
| PLANS-74 | "…and record the final choice in `Decision Log`." | plans.md › Prototypes and parallel implementations | required | running multiple approaches in parallel |
| PLANS-75 | "`# <Brief, action-oriented title>`" | plans.md › Skeleton of a good ExecPlan | unclear [d] | titling an ExecPlan |
| PLANS-76 | "Describe the user-visible capability and why it is needed." | plans.md › Skeleton of a good ExecPlan (`## Why this matters`) | required | writing the plan's `Why this matters` section |
| PLANS-77 | "`- [ ] (YYYY-MM-DD HH:MMZ) <Concrete deliverable>` … `- [x] (YYYY-MM-DD HH:MMZ) <Completed item>`" | plans.md › Skeleton of a good ExecPlan (`## Progress`) | unclear [d] | writing `Progress` entries |
| PLANS-78 | "Evidence logs: <location of full logs and reusable evidence; default `test-evidence/<feature-name>/`…>" | plans.md › Skeleton of a good ExecPlan (`## Progress`) | unclear [d] | recording where evidence logs are kept |
| PLANS-79 | "…never a folder a test runner or build cleans, such as Playwright's `test-results/`" | plans.md › Skeleton of a good ExecPlan (`## Progress`) | required | choosing the evidence-log location |
| PLANS-80 | "plan-review: before each sign-off request and after substantial revisions" | plans.md › Skeleton of a good ExecPlan (`## Skill Gates`) | unclear [d] | before each sign-off request; after a substantial plan revision |
| PLANS-81 | "Unavailable skills or fallbacks: … <Skill or guidance>: <fallback, or \"none\">" | plans.md › Skeleton of a good ExecPlan (`## Skill Gates`) | unclear [d] | writing the `Skill Gates` section |
| PLANS-82 | "Discovery: <fact> Evidence: <command output, test result, or file reference>" | plans.md › Skeleton of a good ExecPlan (`## Surprises & Discoveries`) | unclear [d] | recording a discovery |
| PLANS-83 | "`ID \| Decision \| Rationale \| Date` … `<why, one line>`" | plans.md › Skeleton of a good ExecPlan (`## Decision Log`) | unclear [d] | recording a decision |
| PLANS-84 | "`ID \| Milestone \| Proves \| Needs milestones \| How to check \| Expected` … `<user-visible behavior proved>` … `<exact command or manual check>` … `<observable result>`" | plans.md › Skeleton of a good ExecPlan (`## Validation gates`) | unclear [d] | defining a validation gate |
| PLANS-85 | "Summarize shipped behavior, evidence, and follow-up work." | plans.md › Skeleton of a good ExecPlan (`## Outcomes & Retrospective`) | required | writing `Outcomes & Retrospective` |
| PLANS-86 | "Describe the existing system for a newcomer." | plans.md › Skeleton of a good ExecPlan (`## Context and orientation`) | required | writing `Context and orientation` |
| PLANS-87 | "Name key files and data flow." | plans.md › Skeleton of a good ExecPlan (`## Context and orientation`) | required | writing `Context and orientation` |
| PLANS-88 | "New or changed tests: <for each, the requirement it protects and how it was seen failing: written first, or the mutation tried>" | plans.md › Skeleton of a good ExecPlan (`### Validation`) | unclear [d] | a milestone adds or changes tests |
| PLANS-89 | "R1: <rejected design> - rejected because <reason>; superseded by D<n>" | plans.md › Skeleton of a good ExecPlan (`## Rejected alternatives`) | unclear [d] | recording a rejected design |

[a] Stated as a present-tense description of how the plan is ("leaves", "apply", "appear", "cite", "get", "uses") with no modal verb or imperative; it can be read as a mandate or as a description of the convention.

[b] The first sentence uses "should" (recommended), while the embedded-plan case is an unsoftened imperative ("use a single fenced code block"); the row's strength depends on which case applies.

[c] The list follows "For each prototype:" with no verb ("include", "state"), so whether each item is required is implied by analogy with the Milestones list, not written.

[d] Shown only as a placeholder or format in the skeleton, not stated as a rule; its force comes from PLANS-02 ("follow PLANS.md exactly") and PLANS-04 ("Start with the skeleton"), not from wording in place.

## Files not listed as instructions

- None; the source is a single file and every part of it was considered. Descriptive sentences that tell the agent nothing to do (the opening definition of an ExecPlan, "There is no memory of previous plans or external context.", "The executing agent can list/read files, search, run the project, and run tests.") are not rows. Skeleton placeholders that only repeat a rule already listed (the milestone `Scope`/`Changes`/`Validation`/`Rollback/Containment` headings, `Gates: G1.`, the `code-quality-review` and `testing-discipline` gate lines) are not repeated as rows.

## Findings within this document

- **Ambiguous content: whether plan-review runs again after a substantial revision.** The `Skill Gates` rule names one point: "Planning gates: `plan-review` before each sign-off request" (`PLANS-61`). The skeleton's gate line adds a second: "plan-review: before each sign-off request and after substantial revisions" (`PLANS-80`). Readings: the re-run is required, since the writer is told to "follow PLANS.md exactly" and "Start with the skeleton" (`PLANS-02`, `-04`); or `PLANS-61` is the requirement and the skeleton line an example, so a revision with no sign-off request needs no review. PLANS does not say what makes a revision substantial, and it files the line under "Planning-time gates", so whether a revision made while executing (`PLANS-21`) calls for a review is also open.
- **Ambiguous content: what "the active body" covers.** `PLANS-41` says of rejected designs "Never mention them in the active body" and does not say which sections that is. Several sections keep a history that can name a design later rejected: "record what changed and why" (`PLANS-11`), a discovery and its evidence (`PLANS-82`), completed `Progress` items (`PLANS-77`), and a milestone that runs approaches in parallel before one is chosen (`PLANS-73`). Readings: everything outside `## Rejected alternatives` is the active body, so these sections are rewritten to drop a design once it is rejected; or only the sections that describe the design being built (context, milestones, `Decision Log`) are, and the history sections keep their record.
- **Ambiguous content: indented blocks in a stand-alone plan.** `PLANS-29`/`-30`: "Do not use nested triple-backtick fences; use indented blocks for commands, logs, or examples." Readings: indented blocks replace fences only where a fence would nest, inside the single fenced block labeled `md` that holds a plan embedded in another file (`PLANS-28`), so a plan in its own file may fence its commands; or every command, log and example in any plan is an indented block. The skeleton itself gives each gate's command as inline code in a table cell (`PLANS-84`), so the second reading needs an exception for tables that PLANS does not state.
- **Ambiguous content: whether skills count as context the reader has.** `PLANS-01`: "Assume the reader has only the current repository snapshot and the single ExecPlan file you provide"; `PLANS-18` and `-45` make the plan "fully self-contained" and rule out relying on "external context"; and what the executing agent can do is listed as "list/read files, search, run the project, and run tests". The `Skill Gates` section (`PLANS-59` to `-66`) has that agent run skills by name, such as `code-quality-review` and `testing-discipline`, which need not be in the repository, and its availability line (`PLANS-66`) covers only skills missing from "the current environment", which while the plan is written is the writer's. Readings: skills belong to the executing agent's environment, like the test runner, and naming them is enough; or a skill outside the repository is external context, and the plan must carry what each gate requires.
- **Ambiguous content: what a gate proves for a milestone with nothing user-visible.** Each milestone names its gates (`PLANS-53`), and the gate table's `Proves` column asks for "<user-visible behavior proved>" (`PLANS-84`). A prototype milestone (`PLANS-68`) ends in a "Pass/fail signal" that informs a decision (`PLANS-71`, `-72`), and a milestone that only restructures code or adds test tooling adds nothing a user sees. Readings: every milestone is cut so that its gate shows something a user can see; or the placeholder shows the usual gate, and such a milestone's gate proves its technical result, such as the prototype's signal.
- **Refers to a rule the document does not have: seeing a test fail.** The skeleton's `Validation` part asks, for each new or changed test, "how it was seen failing: written first, or the mutation tried" (`PLANS-88`). PLANS nowhere asks that a test be seen failing, says which failure counts, or says what "the mutation" is; the rule is in `coding-quality.md` (`coding-quality-92`), which PLANS does not name. A plan written to PLANS alone has the line without the rule behind it.
- **Ambiguous content: how often a review skill runs while executing.** `PLANS-13`/`-14`: each implementation step triggers "the same skills it would trigger if requested directly; apply them before the work is performed." `PLANS-63` runs `code-quality-review` once per milestone, "at the end of each milestone … before its validation gate", after the work. Readings: `PLANS-13` and `-14` cover only skills that guide the work, and reviews run only where the `Skill Gates` put them; or a review that a step would trigger on its own also runs after that step, with `-14`'s "before" set aside for it, and again at the milestone's end.
- **Ambiguous content: prototypes during research or as milestones.** `PLANS-17`: "When researching, include prototypes, spikes, and experiments that reduce risk"; `PLANS-68`: "When uncertainty is high, add prototype milestones before production edits." Readings: the writer runs prototypes and spikes while researching the plan, before sign-off, and `PLANS-68` adds milestones for what is left; or "include" means put them in the plan, and `-17` repeats `-68` with a lower bar (any experiment "that reduce[s] risk" against "uncertainty is high").
- **Ambiguous content: where checklists are required.** `PLANS-33`: "checklists only where required". PLANS requires none in words; the only checklist is the skeleton's `Progress` (`PLANS-77`). Readings: `Progress` is the only place for a checklist; or the writer decides where one is needed, which leaves "required" to taste.

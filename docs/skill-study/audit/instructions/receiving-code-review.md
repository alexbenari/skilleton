# receiving-code-review — instruction list

Source: `skill-manager/evaluations/subjects/skill-study/current/receiving-code-review` (files read: `SKILL.md`)

| ID | Instruction (own words of the source) | Source (file › heading) | Strength | Applies when |
|---|---|---|---|---|
| recv-review-T | "Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation" | SKILL.md › front matter | trigger | receiving code review feedback, before implementing suggestions |
| recv-review-01 | "Code review requires technical evaluation, not emotional performance." | SKILL.md › Overview | required | receiving code review feedback |
| recv-review-02 | "Verify before implementing." | SKILL.md › Overview (Core principle) | required | before implementing review feedback |
| recv-review-03 | "Ask before assuming." | SKILL.md › Overview (Core principle) | required | receiving code review feedback |
| recv-review-04 | "Technical correctness over social comfort." | SKILL.md › Overview (Core principle) | unclear [1] | receiving code review feedback |
| recv-review-05 | "READ: Complete feedback without reacting" | SKILL.md › The Response Pattern (step 1) | required | receiving code review feedback |
| recv-review-06 | "UNDERSTAND: Restate requirement in own words (or ask)" | SKILL.md › The Response Pattern (step 2) | required | receiving code review feedback |
| recv-review-07 | "VERIFY: Check against codebase reality" | SKILL.md › The Response Pattern (step 3) | required | receiving code review feedback |
| recv-review-08 | "EVALUATE: Technically sound for THIS codebase?" | SKILL.md › The Response Pattern (step 4) | required | receiving code review feedback |
| recv-review-09 | "RESPOND: Technical acknowledgment or reasoned pushback" | SKILL.md › The Response Pattern (step 5) | required | responding to code review feedback |
| recv-review-10 | "IMPLEMENT: One item at a time" | SKILL.md › The Response Pattern (step 6) | required | implementing review feedback |
| recv-review-11 | "IMPLEMENT: … test each" | SKILL.md › The Response Pattern (step 6) | required | implementing review feedback |
| recv-review-12 | "NEVER: "You're absolutely right!" (explicit instruction-file violation)" | SKILL.md › Forbidden Responses | required | responding to code review feedback |
| recv-review-13 | "NEVER: … "Great point!" / "Excellent feedback!" (performative)" | SKILL.md › Forbidden Responses | required | responding to code review feedback |
| recv-review-14 | "NEVER: … "Let me implement that now" (before verification)" | SKILL.md › Forbidden Responses | required | responding to code review feedback before verifying it |
| recv-review-15 | "INSTEAD: Restate the technical requirement" | SKILL.md › Forbidden Responses | unclear [2] | in place of a forbidden response |
| recv-review-16 | "INSTEAD: … Ask clarifying questions" | SKILL.md › Forbidden Responses | unclear [2] | in place of a forbidden response |
| recv-review-17 | "INSTEAD: … Push back with technical reasoning if wrong" | SKILL.md › Forbidden Responses | unclear [2] | in place of a forbidden response, when the feedback is wrong |
| recv-review-18 | "INSTEAD: … Just start working (actions > words)" | SKILL.md › Forbidden Responses | unclear [2] | in place of a forbidden response |
| recv-review-19 | "IF any item is unclear: STOP - do not implement anything yet" | SKILL.md › Handling Unclear Feedback | required | any feedback item is unclear |
| recv-review-20 | "ASK for clarification on unclear items" | SKILL.md › Handling Unclear Feedback | required | any feedback item is unclear |
| recv-review-21 | "❌ WRONG: Implement 1,2,3,6 now, ask about 4,5 later ✅ RIGHT: "I understand items 1,2,3,6. Need clarification on 4 and 5 before proceeding."" | SKILL.md › Handling Unclear Feedback (Example) | required | multi-item feedback where some items are unclear |
| recv-review-22 | "**Trusted** - implement after understanding" | SKILL.md › Source-Specific Handling › From your human partner | required | feedback comes from the human partner |
| recv-review-23 | "**Still ask** if scope unclear" | SKILL.md › Source-Specific Handling › From your human partner | required | feedback from the human partner has unclear scope |
| recv-review-24 | "**No performative agreement**" | SKILL.md › Source-Specific Handling › From your human partner | required | feedback comes from the human partner |
| recv-review-25 | "**Skip to action** or technical acknowledgment" | SKILL.md › Source-Specific Handling › From your human partner | required | feedback comes from the human partner |
| recv-review-26 | "BEFORE implementing: 1. Check: Technically correct for THIS codebase?" | SKILL.md › Source-Specific Handling › From External Reviewers | required | before implementing feedback from an external reviewer |
| recv-review-27 | "2. Check: Breaks existing functionality?" | SKILL.md › Source-Specific Handling › From External Reviewers | required | before implementing feedback from an external reviewer |
| recv-review-28 | "3. Check: Reason for current implementation?" | SKILL.md › Source-Specific Handling › From External Reviewers | required | before implementing feedback from an external reviewer |
| recv-review-29 | "4. Check: Works on all platforms/versions?" | SKILL.md › Source-Specific Handling › From External Reviewers | required | before implementing feedback from an external reviewer |
| recv-review-30 | "5. Check: Does reviewer understand full context?" | SKILL.md › Source-Specific Handling › From External Reviewers | required | before implementing feedback from an external reviewer |
| recv-review-31 | "IF suggestion seems wrong: Push back with technical reasoning" | SKILL.md › Source-Specific Handling › From External Reviewers | required | an external reviewer's suggestion seems wrong |
| recv-review-32 | "IF can't easily verify: Say so: "I can't verify this without [X]. Should I [investigate/ask/proceed]?"" | SKILL.md › Source-Specific Handling › From External Reviewers | required | an external reviewer's suggestion cannot easily be verified |
| recv-review-33 | "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" | SKILL.md › Source-Specific Handling › From External Reviewers | required | external feedback conflicts with the human partner's prior decisions |
| recv-review-34 | "External feedback - be skeptical" | SKILL.md › Source-Specific Handling › From External Reviewers (your human partner's rule) | required | feedback comes from an external reviewer |
| recv-review-35 | "External feedback - … but check carefully" | SKILL.md › Source-Specific Handling › From External Reviewers (your human partner's rule) | required | feedback comes from an external reviewer |
| recv-review-36 | "IF reviewer suggests "implementing properly": grep codebase for actual usage" | SKILL.md › YAGNI Check for "Professional" Features | required | a reviewer suggests "implementing properly" |
| recv-review-37 | "IF unused: "This endpoint isn't called. Remove it (YAGNI)?"" | SKILL.md › YAGNI Check for "Professional" Features | required | the feature the reviewer wants done properly is unused |
| recv-review-38 | "IF used: Then implement properly" | SKILL.md › YAGNI Check for "Professional" Features | required | the feature the reviewer wants done properly is used |
| recv-review-39 | "If we don't need this feature, don't add it." | SKILL.md › YAGNI Check for "Professional" Features (your human partner's rule) | required | a reviewer suggests adding a feature |
| recv-review-40 | "FOR multi-item feedback: 1. Clarify anything unclear FIRST" | SKILL.md › Implementation Order | required | multi-item feedback |
| recv-review-41 | "2. Then implement in this order: - Blocking issues (breaks, security) - Simple fixes (typos, imports) - Complex fixes (refactoring, logic)" | SKILL.md › Implementation Order | required | implementing multi-item feedback |
| recv-review-42 | "3. Test each fix individually" | SKILL.md › Implementation Order | required | implementing multi-item feedback |
| recv-review-43 | "4. Verify no regressions" | SKILL.md › Implementation Order | required | implementing multi-item feedback |
| recv-review-44 | "Push back when: - Suggestion breaks existing functionality" | SKILL.md › When To Push Back | required | a suggestion breaks existing functionality |
| recv-review-45 | "Push back when: … - Reviewer lacks full context" | SKILL.md › When To Push Back | required | the reviewer lacks full context |
| recv-review-46 | "Push back when: … - Violates YAGNI (unused feature)" | SKILL.md › When To Push Back | required | a suggestion adds an unused feature |
| recv-review-47 | "Push back when: … - Technically incorrect for this stack" | SKILL.md › When To Push Back | required | a suggestion is technically incorrect for the stack |
| recv-review-48 | "Push back when: … - Legacy/compatibility reasons exist" | SKILL.md › When To Push Back | required | legacy or compatibility reasons argue against a suggestion |
| recv-review-49 | "Push back when: … - Conflicts with your human partner's architectural decisions" | SKILL.md › When To Push Back | required | a suggestion conflicts with the human partner's architectural decisions |
| recv-review-50 | "How to push back: - Use technical reasoning, not defensiveness" | SKILL.md › When To Push Back | required | pushing back on feedback |
| recv-review-51 | "How to push back: … - Ask specific questions" | SKILL.md › When To Push Back | required | pushing back on feedback |
| recv-review-52 | "How to push back: … - Reference working tests/code" | SKILL.md › When To Push Back | required | pushing back on feedback |
| recv-review-53 | "How to push back: … - Involve your human partner if architectural" | SKILL.md › When To Push Back | required | pushing back on an architectural matter |
| recv-review-54 | "If you're uncomfortable pushing back out loud: Name that tension" | SKILL.md › When To Push Back | required | the agent is uncomfortable pushing back out loud |
| recv-review-55 | "If you're uncomfortable pushing back out loud: … then tell your partner about the issue you've seen." | SKILL.md › When To Push Back | required | the agent is uncomfortable pushing back out loud |
| recv-review-56 | "When feedback IS correct: ✅ "Fixed. [Brief description of what changed]" ✅ "Good catch - [specific issue]. Fixed in [location]." ✅ [Just fix it and show in the code]" | SKILL.md › Acknowledging Correct Feedback | unclear [3] | acknowledging correct feedback |
| recv-review-57 | "❌ "You're absolutely right!" ❌ "Great point!"" | SKILL.md › Acknowledging Correct Feedback | required | acknowledging correct feedback |
| recv-review-58 | "❌ "Thanks for catching that!" ❌ "Thanks for [anything]" ❌ ANY gratitude expression" | SKILL.md › Acknowledging Correct Feedback | required | acknowledging correct feedback |
| recv-review-59 | "**Why no thanks:** Actions speak. Just fix it. The code itself shows you heard the feedback." | SKILL.md › Acknowledging Correct Feedback | required | acknowledging correct feedback |
| recv-review-60 | "If you catch yourself about to write "Thanks": DELETE IT." | SKILL.md › Acknowledging Correct Feedback | required | about to write "Thanks" in a response to feedback |
| recv-review-61 | "State the fix instead." | SKILL.md › Acknowledging Correct Feedback | required | about to write "Thanks" in a response to feedback |
| recv-review-62 | "If you pushed back and were wrong: ✅ "You were right - I checked [X] and it does [Y]. Implementing now." ✅ "Verified this and you're correct. My initial understanding was wrong because [reason]. Fixing."" | SKILL.md › Gracefully Correcting Your Pushback | unclear [3] | the agent pushed back and was wrong |
| recv-review-63 | "❌ Long apology" | SKILL.md › Gracefully Correcting Your Pushback | required | the agent pushed back and was wrong |
| recv-review-64 | "❌ Defending why you pushed back" | SKILL.md › Gracefully Correcting Your Pushback | required | the agent pushed back and was wrong |
| recv-review-65 | "❌ Over-explaining" | SKILL.md › Gracefully Correcting Your Pushback | required | the agent pushed back and was wrong |
| recv-review-66 | "State the correction factually" | SKILL.md › Gracefully Correcting Your Pushback | required | the agent pushed back and was wrong |
| recv-review-67 | "… and move on." | SKILL.md › Gracefully Correcting Your Pushback | required | the agent pushed back and was wrong |
| recv-review-68 | Mistake "Performative agreement" — Fix "State requirement or just act" | SKILL.md › Common Mistakes | required | responding to code review feedback |
| recv-review-69 | Mistake "Blind implementation" — Fix "Verify against codebase first" | SKILL.md › Common Mistakes | required | before implementing review feedback |
| recv-review-70 | Mistake "Batch without testing" — Fix "One at a time, test each" | SKILL.md › Common Mistakes | required | implementing review feedback |
| recv-review-71 | Mistake "Assuming reviewer is right" — Fix "Check if breaks things" | SKILL.md › Common Mistakes | required | evaluating review feedback |
| recv-review-72 | Mistake "Avoiding pushback" — Fix "Technical correctness > comfort" | SKILL.md › Common Mistakes | unclear [1] | deciding whether to push back |
| recv-review-73 | Mistake "Partial implementation" — Fix "Clarify all items first" | SKILL.md › Common Mistakes | required | multi-item feedback with unclear items |
| recv-review-74 | Mistake "Can't verify, proceed anyway" — Fix "State limitation, ask for direction" | SKILL.md › Common Mistakes | required | feedback that cannot be verified |
| recv-review-75 | "Reviewer: "Remove legacy code" ❌ "You're absolutely right! Let me remove that..."" | SKILL.md › Real Examples (Performative Agreement (Bad)) | required | responding to code review feedback |
| recv-review-76 | "Reviewer: "Remove legacy code" ✅ "Checking... build target is 10.15+, this API needs 13+. Need legacy for backward compat. Current impl has wrong bundle ID - fix it or drop pre-13 support?"" | SKILL.md › Real Examples (Technical Verification (Good)) | unclear [3] | a reviewer asks to remove code that may be needed |
| recv-review-77 | "Reviewer: "Implement proper metrics tracking with database, date filters, CSV export" ✅ "Grepped codebase - nothing calls this endpoint. Remove it (YAGNI)? Or is there usage I'm missing?"" | SKILL.md › Real Examples (YAGNI (Good)) | unclear [3] | a reviewer asks to build out an unused feature |
| recv-review-78 | "your human partner: "Fix items 1-6" You understand 1,2,3,6. Unclear on 4,5. ✅ "Understand 1,2,3,6. Need clarification on 4 and 5 before implementing."" | SKILL.md › Real Examples (Unclear Item (Good)) | unclear [3] | multi-item feedback where some items are unclear |
| recv-review-79 | "When replying to inline review comments on GitHub, reply in the comment thread (`gh api repos/{owner}/{repo}/pulls/{pr}/comments/{id}/replies`), not as a top-level PR comment." | SKILL.md › GitHub Thread Replies | required | replying to inline review comments on GitHub |

[1] A verbless priority statement ("X over Y", "X > Y"): it states which value wins but not whether this is a hard rule or a preference.

[2] The four items under "INSTEAD" are bare imperatives, but they are listed as alternatives to the forbidden responses; the source does not say whether each is required or whether any one of them suffices.

[3] A ✅ example of wording or behaviour; the source does not say whether this exact form is required or only illustrative. The behaviour it shows is required elsewhere (for 76 to 78: recv-review-07, -36/-37, -19/-20), but the example's wording is not.

## Files not listed as instructions

- None: the folder holds only `SKILL.md`, and every passage in it is listed above or is context (headings, the "Why" lines, and "You and reviewer both report to me.").

## Findings within this skill

- **Refers to content the skill does not have: an instruction-file rule.** `recv-review-12` bans "You're absolutely right!" as an "(explicit instruction-file violation)". The skill does not quote that rule, and none of the three instruction documents (`CLAUDE.md`, `PLANS.md`, `coding-quality.md`) has it, so in this repository the reason given points at nothing; the ban rests on the skill's own "NEVER".
- **Ambiguous content: whether "Trusted" skips the checks for the human partner's feedback.** "The Response Pattern" applies "WHEN receiving code review feedback", with "VERIFY: Check against codebase reality" (`recv-review-07`) and "EVALUATE: Technically sound for THIS codebase?" (`-08`). "From your human partner" says "**Trusted** - implement after understanding" (`-22`) and "**Skip to action** or technical acknowledgment" (`-25`), and the five checks are written for external reviewers only (`-26` to `-30`). Readings: the partner's feedback is implemented once understood, without verifying it; or it goes through all six steps and "trusted" only drops the skepticism of `-34`. "When To Push Back" (`-44` to `-49`) does not say which sources it covers.
- **Ambiguous trigger and source: a reviewer the agent starts itself.** `recv-review-T` loads the skill on "receiving code review feedback", and "Source-Specific Handling" knows two sources, the human partner and external reviewers. A fresh-context subagent the agent starts as part of its own workflow, as `code-quality-review` does, fits neither clearly. Readings: its report is external feedback, to "be skeptical" of (`-34`) and push back on because the reviewer "lacks full context" (`-45`), which it does by design; or it is part of the agent's own work and the skill does not load (see `recv-review-vs-cq-review-findings.md`, rows 1, 5 and 6).
- **Ambiguous content: whether the "INSTEAD" items are alternatives, and what "Just start working" allows.** `recv-review-15` to `-18` list "Restate the technical requirement", "Ask clarifying questions", "Push back with technical reasoning if wrong", "Just start working (actions > words)". Readings: pick whichever fits; or do each that applies. "Just start working", set against the banned "Let me implement that now" (before verification) (`-14`), also reads two ways: start verifying without comment; or start implementing, which skips "Verify before implementing" (`-02`).
- **Ambiguous content: "Good catch" beside the ban on praise.** `recv-review-56` gives ✅ "Good catch - [specific issue]. Fixed in [location]."; `-13` and `-57` ban "Great point!" and "Excellent feedback!" as performative. Readings: the ban covers praise phrases, which "Good catch" is; or only praise with no technical content, in which case "Great point!" followed by the issue would pass. "❌ ANY gratitude expression" (`-58`) does not settle it, since "Good catch" praises rather than thanks.
- **Ambiguous content: "uncomfortable pushing back out loud".** `recv-review-54` and `-55`: "Name that tension, then tell your partner about the issue you've seen." Readings: route the objection to the partner instead of answering the reviewer; or voice it to whoever gave the feedback, first naming the discomfort. When the partner is the reviewer, pushing back out loud and telling the partner are the same act, and the passage offers no other way.

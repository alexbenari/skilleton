# testing vs recv-review

| # | testing instruction | recv-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `testing-52`: "QA is too picky — those bugs aren't real." → "The picky tester is the reason users do not see those bugs." (required); `testing-25`: "**Treat testers as collaborators, not adversaries.**" (required) | `recv-review-34`: "External feedback - be skeptical" (required); `recv-review-35`: "External feedback - … but check carefully" (required); `recv-review-31`: "IF suggestion seems wrong: Push back with technical reasoning" (required) | related, no issue | Both answer criticism of one's work by checking it: testing-discipline warns against dismissing a tester's findings, recv-review against acting on a reviewer's without verifying them. recv-review's trigger is code review feedback; a tester's findings sent as review comments meet both, and "be skeptical" there means verify, not dismiss. |

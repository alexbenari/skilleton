# recv-review vs plan-review

| # | recv-review instruction | plan-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `recv-review-33`: "IF conflicts with your human partner's prior decisions: Stop and discuss with your human partner first" (required) | `plan-review-10`: "Do not resolve issues that need a decision: a choice between behaviors, a scope change, a conflict between two agreed decisions, or a plan that diverges from its signed-off spec." (required); `plan-review-11`: "List them instead." (required) | overlap (partial: a change that would go against a decision the user already made is taken to the user, not made) | The situations do not meet: plan-review reviews the agent's own spec or plan, recv-review receives a review of code. plan-review lists the issue in its report; recv-review stops and discusses first. |

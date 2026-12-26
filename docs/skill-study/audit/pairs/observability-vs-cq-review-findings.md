# observability vs cq-review

| # | observability instruction | cq-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `observability-43`: "For every observability surface your change touches, **all** of the following are true:" (required); `observability-49`: "If any box that applies to your change is unchecked, you are not done. Either finish, or revert and re-plan." (required) | `cq-review-05`: "… after it builds and its tests pass, and before reporting it done or committing it." (required); `cq-review-56`: "Their rules are the review standard: check the change against each one." (required) | related, no issue | Two gates before "done" with different standards. The reviewer checks only `coding-quality.md` and the documents it delegates to (`cq-review-01`), which have no rule on log shape, trace propagation or metric labels, so observability's boxes are checked by observability alone. |

# clean-code vs cq-review

| # | clean-code instruction | cq-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `clean-code-02`: "Invoke when you're about to: … Add a new function, method, class, struct, or module" (required) | `cq-review-08`: "adds a class, module, or production source file" (counts as non-trivial) (required) | related, no issue | The same kind of change, at different moments: clean-code before writing it, cq-review after it builds and passes. |
| 2 | `clean-code-60`: "Each function or method has one reason to change, expressible in one sentence with no "and also."" (required), first item of "What "done" looks like" | `cq-review-05`: "… after it builds and its tests pass, and before reporting it done or committing it." (required) | related, no issue | Two gates before "done" with different standards: clean-code's own checklist, and `coding-quality.md` (`cq-review-01`). |

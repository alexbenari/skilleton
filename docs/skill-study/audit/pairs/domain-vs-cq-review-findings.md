# domain vs cq-review

| # | domain instruction | cq-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `domain-07`: "Invoke when you're about to: Introduce a new top-level type, class, struct, record, or table that represents a *thing in the domain* …" (required) | `cq-review-08`: "adds a class, module, or production source file" (counts as non-trivial) (required) | related, no issue | The same change at different moments: domain-modeling before the type's methods are written, code-quality-review after the change builds and its tests pass. |
| 2 | `domain-08`: "Invoke when you're about to: … Rename an existing domain concept across files" (required) | `cq-review-15`: "Skip documentation, configuration, and formatting changes, mechanical renames, …" (required) | related, no issue | domain-modeling treats the rename as a naming decision made before the edit; code-quality-review counts the resulting edit as mechanical and skips it. |

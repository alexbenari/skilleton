# recv-review vs coding-quality

| # | recv-review instruction | coding-quality instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `recv-review-39`: "If we don't need this feature, don't add it." (required); `recv-review-46`: "Push back when: … - Violates YAGNI (unused feature)" (required) | `coding-quality-13`: "Avoid over-engineering and abstractions that do not earn their cost." (required) | overlap (partial: nothing is built that the code does not need) | coding-quality states it for all code and weighs cost; recv-review applies it to a feature a reviewer asks for and tests whether anything uses it. |
| 2 | `recv-review-28`: "3. Check: Reason for current implementation?" (required); `recv-review-50`: "How to push back: - Use technical reasoning, not defensiveness" (required) | `coding-quality-21`: "Have a convincing rationale for each decision, so you can defend it." (required) | related, no issue | The rationale coding-quality asks for at design time is what recv-review checks and cites when a reviewer questions the design. "Defend" there means argue the case, which recv-review's "not defensiveness" allows. |

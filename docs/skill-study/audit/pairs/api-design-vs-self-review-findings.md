# api-design vs self-review

| # | api-design instruction | self-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `api-design-47`: "I'll document the right way to call it." → "If the docs have to warn callers, the interface is wrong. Change the signature so the wrong call won't compile or won't typecheck." (required) | `self-review-39`: "Header comments should let the next reader use the code without reading the body." (unclear) | related, no issue | self-review wants a header comment that tells callers how to use the code; api-design treats a header that has to warn callers off a wrong call as a sign the signature should change. Both hold when the signature is fixed first. |

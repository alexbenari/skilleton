# domain vs self-review

| # | domain instruction | self-review instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `domain-46`: "I'll keep this dataset in a `HashMap` for now — we can move it to a DB later." → "\"Later\" rarely arrives. If the data is large, persistent, or interconnected, it belongs in a database from the start. …" (required) | `self-review-52`: "I took a shortcut, I'll come back and fix it." → "Track the debt explicitly — issue, todo, summary note — or pay it now." (required); `self-review-67`: "The discipline isn't "never take debt" — sometimes you ship — but "make the debt visible."" (unclear) | related, no issue | pre-commit-self-review handles a shortcut already taken; domain-modeling forbids this one, so for it only "pay it now" is open. A reader could take `self-review-67` as leave to defer the database if the debt is tracked. |

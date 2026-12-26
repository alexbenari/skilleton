# Extension-effort change requests

Three change requests, written from the anchor-word spec alone before any output of the skill contribution study was
opened. Each covers one kind of point of variation from the study spec's "Choosing the change requests", so that no
single design choice decides the whole measure.

| Request | Kind | Why it was chosen from the spec |
|---|---|---|
| [`left-aligned-grid`](left-aligned-grid.md) | A new member of a family the spec already has | The layouts are the spec's largest family: the `Layout` value, its file-name segment, its fit check and its document form are each specified per layout, and the compatibility rules name layouts. Adding one shows whether a layout is one unit or is spread over the tool. It is also the request that check S4 reads. |
| [`row-gap`](row-gap.md) | A new setting with a permitted range and a conflict with an existing setting | Every setting in the spec's settings table has a range, a default, a command-line option and help text, and many are inapplicable in some mode (§5.2). A row gap needs all of these, plus the fit check and the document writer, and its conflicts with `--no-word-spacing` and `RandomPositions` follow the spec's existing inapplicable-setting rule. |
| [`wide-grids`](wide-grids.md) | A changed rule that the spec states once but several parts rely on | The closest-to-square rule is stated once (requirements §3.8, spec `GridShape`) and is relied on by ordinary grid selection, Slot Machine grid selection, the acrostic's row count, fit verification and the success report. Changing it shows whether the rule lives in one place. |

Each request file holds the written requirement and a table of its acceptance probes. The probes are also stored as
data in `<id>.probes.json`, which `../acceptance.js` runs; keep each table and its JSON file in step. The requirement
text of each request is copied into `../brief.md`, which is the scoring agent's whole prompt; change both together.

Each request is sized so that a design with well-separated responsibilities needs about one new class or one local
change, and each has at least one probe of existing behavior that must still hold.

## Approval

Approved by the user on 2026-12-12, all three as written, before any output of the study was opened.

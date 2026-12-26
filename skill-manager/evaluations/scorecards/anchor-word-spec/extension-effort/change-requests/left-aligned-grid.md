# Change request `left-aligned-grid`: a fourth page layout

Kind: a new member of a family the spec already has (the layouts).
Spec sections it reaches: Domain Model (`Layout`), Command-Line Surface, Fit Verification, Document Output,
Destination Handling and File Safety (default file name), Help and Success Reporting.

## Requirement

Add a fourth layout, `LeftAlignedGrid`, selected with `--layout LeftAlignedGrid`. Like the other layout values, it is
accepted case-insensitively and reported in this canonical spelling.

- It is a grid layout like `FullPageGrid`: rows of `columns` permutations in reading order, adjacent permutations
  separated by exactly one ordinary space, the same automatic and explicit column rules, and the row block vertically
  centered on the page.
- Each row is one left-aligned paragraph that starts at the left edge of the usable area, with no indent. Rows are not
  centered horizontally.
- Fit is verified exactly as for `FullPageGrid`.
- Its file-name segment is `left-aligned-grid`, so the default output for the default anchor is
  `mine-left-aligned-grid.docx`.
- It is compatible with every mode and setting that `FullPageGrid` is compatible with (X-off ordering, Acrostic,
  hidden anchor, Slot Machine, explicit columns, and `--no-word-spacing`, which replaces it with the continuous
  stream). The centered-grid settings (`--cell-width`, `--row-height`) and the random-position settings
  (`--item-width`, `--item-height`, `--min-gap`) are inapplicable with it, as with `FullPageGrid`.
- `--help` lists it among the layout values, and the success report names it as the layout.

The existing layouts behave as before.

## Acceptance probes

Machine-readable in `left-aligned-grid.probes.json`; keep the two in step. `{out}` is a fresh temporary
`composition.docx` outside the repository. Every document check also requires each word to be a permutation of the
anchor, with no permutation repeated.

| Probe | Arguments | Expected |
|---|---|---|
| `left-aligned-default` | `--layout LeftAlignedGrid --output {out}` | Exit 0; all 24 permutations of `mine` once, `mine` last; 8 rows of 3; every row left-aligned with no indent; standard output names `LeftAlignedGrid` |
| `case-insensitive-value` | `--layout leftalignedgrid --output {out}` | Exit 0; all 24 permutations; 8 rows of 3; rows left-aligned |
| `default-file-name` | `--layout LeftAlignedGrid` | Exit 0; `mine-left-aligned-grid.docx` written in the working directory with all 24 permutations |
| `with-acrostic` | `--layout LeftAlignedGrid --acrostic --columns 6 --output {out}` | Exit 0; all 24 permutations; 4 rows of 6; row starts spell `mine`; rows left-aligned |
| `with-x-off-order` | `--layout LeftAlignedGrid --x-off-order 4-3-2-0 --output {out}` | Exit 0; all 24 permutations; bands appear as contiguous blocks in the order 4, 3, 2, 0; `mine` last |
| `explicit-columns` | `--layout LeftAlignedGrid --columns 4 --output {out}` | Exit 0; 6 rows of 4 |
| `cell-width-inapplicable` | `--layout LeftAlignedGrid --cell-width 90 --output {out}` | Exit 1; nothing written; the error mentions the cell width |
| `item-width-inapplicable` | `--layout LeftAlignedGrid --item-width 100 --output {out}` | Exit 1; nothing written; the error mentions the item width |
| `too-wide-rejected` | `--layout LeftAlignedGrid --anchor abcde --output {out}` | Exit 1; nothing written |
| `help-lists-layout` | `--help` | Exit 0; standard output mentions `LeftAlignedGrid` |
| `existing-full-page-grid` | `--output {out}` | Existing behavior: exit 0; all 24 permutations, `mine` last; 8 rows of 3 |
| `existing-centered-grid` | `--layout CenteredGrid --output {out}` | Existing behavior: exit 0; all 24 permutations; 8 rows of 3 |

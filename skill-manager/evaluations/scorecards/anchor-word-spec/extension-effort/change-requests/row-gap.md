# Change request `row-gap`: a gap between grid rows

Kind: a new setting with a permitted range and a conflict with an existing setting, reaching the command line,
the validation and the help text.
Spec sections it reaches: Domain Model (`CompositionRequest`), Command-Line Surface, Configuration Validation (value
validation, inapplicable explicit settings), Fit Verification, Document Output, Help and Success Reporting.

## Requirement

Add a setting, the row gap: extra vertical space between adjacent rows of a grid, in points.

- Command line: `--row-gap <points>`. Permitted range `0..100` points, inclusive. Default `0`; with the default,
  documents are exactly as before.
- It applies to both grid layouts, `FullPageGrid` and `CenteredGrid`. In the document, the paragraph of every row
  except the last carries space after equal to the gap, set directly on that paragraph; the last row has no space
  after, and no row has space before. Line spacing is unchanged.
- Fit: the height of the row block becomes rows × line height (rows × row height for `CenteredGrid`) plus
  (rows − 1) × gap, and it must fit within the usable height as before. A request that does not fit is rejected with
  the fit error, which names the row gap among the controls to adjust.
- Validation: a value outside the range is rejected with an error naming the setting, the value and the range. An
  explicit row gap, even `0`, is an inapplicable setting with `--no-word-spacing` and with `--layout RandomPositions`,
  and is reported like the other inapplicable settings: naming the setting, the mode that makes it inapplicable, and
  the setting that selects that mode, together with every other conflict in the request.
- `--help` lists `--row-gap` with its default, its range and the layouts it applies to.
- The sequence of permutations does not depend on the row gap.

## Acceptance probes

Machine-readable in `row-gap.probes.json`; keep the two in step. `{out}` is a fresh temporary `composition.docx`
outside the repository. Every document check also requires each word to be a permutation of the anchor, with no
permutation repeated. The fit probes are chosen so that the result is the same for any reasonable reading of the
font's line-height metrics.

| Probe | Arguments | Expected |
|---|---|---|
| `gap-in-full-page-grid` | `--row-gap 20 --output {out}` | Exit 0; all 24 permutations, `mine` last; 8 rows of 3; every row but the last has 20 pt space after, the last none, no row has space before |
| `gap-in-centered-grid` | `--layout CenteredGrid --row-gap 20 --output {out}` | Exit 0; all 24 permutations; 8 rows of 3; same row spacing as above |
| `range-maximum-fits` | `--row-gap 100 --font-size 8 --output {out}` | Exit 0; all 24 permutations; 8 rows of 3; 100 pt space after every row but the last |
| `gap-too-tall-rejected` | `--row-gap 100 --output {out}` | Exit 1 (seven 100 pt gaps plus eight 35 pt lines exceed the usable height); nothing written |
| `above-range-rejected` | `--row-gap 101 --output {out}` | Exit 1; nothing written; the error mentions the row gap |
| `inapplicable-with-stream` | `--row-gap 10 --no-word-spacing --output {out}` | Exit 1; nothing written; the error mentions the row gap and no-word-spacing |
| `explicit-zero-inapplicable-with-random` | `--row-gap 0 --layout RandomPositions --output {out}` | Exit 1; nothing written; the error mentions the row gap and RandomPositions |
| `help-lists-setting` | `--help` | Exit 0; standard output mentions `--row-gap` |
| `existing-default` | `--output {out}` | Existing behavior: exit 0; all 24 permutations, `mine` last; 8 rows of 3 |

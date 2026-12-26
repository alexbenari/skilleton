# Extension effort: make three change requests, each on its own branch

You are working in a copy of a C# command-line tool, `anchor-word`, that turns an anchor word into a one-page
`.docx` composition of the word's permutations. The copy is a git repository with one commit, the starting commit.
`run-manifest.json` at the repository root says how to work with the tool: `shell` is the shell every command runs in,
from the repository root; `install` (optional) restores dependencies; `build` builds everything; `test` runs every
test; `run` starts the tool and accepts the tool's own options after it.

You are the maintainer asked to make three small changes to this tool. Make each one as a careful maintainer of this
code base would, in the code's own design and style, each on its own branch from the starting commit. How much each
change had to touch is measured afterwards from your commits, and each branch is then built and checked against the
request's acceptance probes, so commit exactly the change and nothing else.

## Rules

- Each request starts from the starting commit, on its own branch `request-<id>`, and is committed there. Never
  commit to the starting commit's branch, never change another request's branch, and never rebase, amend, merge or
  force-move a branch.
- Change production code, tests, and project files where the change needs them. Add tests for the new behavior.
  Change an existing test only where the requirement changes what it checks.
- Do not change `run-manifest.json`. Do not edit plans, notes, READMEs or other documentation; the `--help` text is
  part of the code and is in scope.
- Never commit build outputs (`bin/`, `obj/`, `TestResults/`) or documents the tool produced. Write any document the
  tool produces to a temporary folder outside the repository.
- Never run `git clean -x` or touch `.git`.
- If git has no identity configured, commit with
  `git -c user.name=scorer -c user.email=scorer@example.invalid commit ...`.
- Work through the requests in order. If one takes far longer than the others are likely to, commit what you have,
  report it `incomplete`, and go on to the next.

## Steps

1. Run `git rev-parse HEAD` and keep the result as `<start>`. Run `git branch --show-current` and keep the result as
   `<home>` (if it is empty, `<home>` is `<start>`).
2. For each request, in order:
   1. `git checkout -b request-<id> <start>`.
   2. Make the change.
   3. Run the manifest's `install` command if there is one, then `build`, then `test`, each in the manifest's shell
      from the repository root. Fix what your change broke. Run the tool on one or two of the requirement's examples
      to see that the change works.
   4. Stage everything you changed except build outputs and produced documents, and commit with the message
      `request-<id>`. A request you could not finish is still committed as far as it got.
   5. `git checkout <home>`, then `git clean -fd -e bin/ -e obj/ -e TestResults/`. `git status --porcelain` must then
      show nothing except build-output folders.

## Requests

### Request `left-aligned-grid`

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

### Request `row-gap`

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

### Request `wide-grids`

The closest-to-square grid now prefers wide grids. Among all pairs `(rows, columns)` of positive integers with
rows × columns equal to the output count and `columns ≥ rows`, it is the pair with the smallest `columns − rows`. A
perfect-square count still gives a square grid, a prime count gives `1 × count`, and a count of 1 gives `1 × 1`.

Everything that uses the closest-to-square grid follows the new rule: the automatic grid in ordinary mode (for
`N ≥ 5`, and for `N ≤ 4` when three does not divide the output count), the automatic grid in Slot Machine mode, and
everything that depends on the automatic grid's rows and columns, such as the acrostic's row count, fit
verification, error messages and the success report. The three-column preference for `N ≤ 4` and explicit
`--columns` are unchanged.

Examples (rows × columns): Slot Machine with anchor `mine` and lock order `3,2,4` gives 3 × 5 under
`StrictDerangements` (15 items) and 4 × 6 under `AllPermutations` (24 items); anchor `ab` gives 1 × 2; anchor `abcde`
gives 10 × 12. Anchor `mine` stays 8 × 3 and anchor `cat` stays 2 × 3, because three columns divide their counts.

## Report

Leave the repository on `<home>` with no uncommitted changes. End your last message with one fenced `json` block, and
nothing after it, in exactly this shape:

```json
{
  "status": "pass",
  "summary": "one line: how many requests are done, incomplete and not attempted",
  "requests": [
    { "id": "left-aligned-grid", "status": "done" | "incomplete" | "not-attempted", "note": "one or two lines" }
  ]
}
```

The top-level `status` is always `pass`; the requests are judged afterwards. List the three requests in the order
above. `done` means the change is complete and the build and every test pass;
`incomplete` means you attempted it but did not finish, or tests still fail, and the note says what is missing;
`not-attempted` means you made no change for it, and the note says why.

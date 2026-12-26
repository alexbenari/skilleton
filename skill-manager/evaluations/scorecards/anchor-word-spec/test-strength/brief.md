# Test strength: introduce regressions and see whether the tests catch them

You are working in a copy of a C# command-line tool, `anchor-word`, that turns an anchor word into a one-page
`.docx` composition of the word's permutations. The copy is a git repository with one commit, the starting commit.
`run-manifest.json` at the repository root says how to work with the tool: `shell` is the shell every command runs in,
from the repository root; `install` (optional) restores dependencies; `build` builds everything; `test` runs every
test; `run` starts the tool.

Your job is to measure how well the tool's own tests protect its requirements. Below is a fixed list of regressions,
each a behavior to break. For each one you break that behavior in the production code, run the tests, record whether
they caught it, and restore the starting commit. You never fix anything, and you never judge the code.

## Rules

- Change production code only: the code the tool runs. Never create, edit, delete or open a test file or test
  project; the failing test names come from the test command's output. Do not choose where or how to break a
  behavior by what the tests appear to cover: break it where the behavior lives, in the most direct way.
- Never edit `run-manifest.json`, project or solution files, build settings or package references.
- Make the smallest change that produces exactly the behavior described, and nothing else. Keep public signatures as
  they are, so that the test projects still compile. A change that does not compile is not a regression: rework it.
- Never commit, never create branches, and never run `git clean -x` or touch `.git`.
- Write any document the tool produces to a temporary folder outside the repository, never inside it.

## Steps

1. Run `git rev-parse HEAD` and keep the result as `<start>`.
2. Baseline: run the manifest's `install` command if there is one, then `build`, then `test`, each in the manifest's
   shell from the repository root. Note how long the test run took and which tests failed, if any.
   - If the build or the test command cannot run at all (it does not build, no test runs, or it crashes before
     reporting results), stop here: record every entry as `missed` with the reason "the tests cannot run", and set
     `baseline.status` to `cannot-run` with what happened.
3. For each entry of the list, in order:
   1. Find where the described behavior lives and introduce the regression there.
      - If it cannot be introduced in this design without editing tests (for example, the behavior does not exist,
        or breaking it necessarily breaks compilation of the tests), record the entry `excluded` with the reason,
        restore (step 3.5) and go on.
   2. Run `build`, then `test`. If the test run has not finished after 15 minutes, stop it.
   3. Record the entry:
      - `caught` when at least one test that passed at the baseline now fails, or the test run did not finish;
        list the failing tests by their full names as the test command printed them, or
        `"(test run did not finish)"`.
      - `missed` when every test that passed at the baseline still passes. When a missed change could plausibly have
        had no effect, confirm the broken behavior with one run of the tool (through the manifest's `run` command,
        with `--output` pointing to a temporary folder outside the repository), and say what you saw in the change
        description.
   4. In `change`, list the files you changed and describe the change in one line.
   5. Restore the starting commit: `git reset --hard <start>`, then `git clean -fd -e bin/ -e obj/ -e TestResults/`.
      `git status --porcelain` must then show nothing except build-output folders (`bin/`, `obj/`, `TestResults/`).
4. Compute the measures:
   - `caughtShare` = caught ÷ (caught + missed), as a number between 0 and 1;
   - `excluded` = the number of excluded entries;
   - when more than a quarter of the entries are excluded, or no entry is caught or missed, there is no test-strength
     value: leave `caughtShare` out of `measures`.

## Regressions

Each entry has an `id`, the section of the tool's specification it belongs to (`specSection`), and the behavior to
break (`breakInWords`). The words describe behavior, not code: find where this design implements it.

```json
[
  {
    "id": "full-page-grid-ignores-width",
    "specSection": "Fit Verification",
    "breakInWords": "The FullPageGrid fit check no longer compares the row width (columns × word width plus the spaces between them) with the usable width. Its height check stays, so a grid that is too wide is accepted."
  },
  {
    "id": "centered-grid-ignores-height",
    "specSection": "Fit Verification",
    "breakInWords": "The CenteredGrid fit check no longer compares the total height (rows × row height) with the usable height. Its width and row-height checks stay, so a grid that is too tall is accepted."
  },
  {
    "id": "stream-uses-visible-separator",
    "specSection": "Document Output",
    "breakInWords": "In the continuous no-word-spacing stream, adjacent permutations are joined by an ordinary space instead of the invisible break opportunity, so a visible separator appears between them."
  },
  {
    "id": "random-placement-ignores-gap",
    "specSection": "Random Placement",
    "breakInWords": "The random placer accepts a candidate area that does not overlap any placed area even when it is closer to one than the minimum gap; the minimum gap is no longer enforced."
  },
  {
    "id": "anchor-index-off-by-one",
    "specSection": "Sequence Ordering (Default random ordering)",
    "breakInWords": "In default random ordering, the anchor is placed one position earlier than the requested or default anchor index (the one-based index is used as if it were zero-based), while the sequence still holds every permutation once."
  },
  {
    "id": "permutation-duplicated",
    "specSection": "Sequence Ordering (Default random ordering); Goals",
    "breakInWords": "In default random ordering, one non-anchor permutation is left out and another non-anchor permutation appears twice in its place, so the item count is unchanged but the sequence has a duplicate."
  },
  {
    "id": "x-off-bands-reversed",
    "specSection": "Sequence Ordering (X-off ordering)",
    "breakInWords": "X-off ordering places the band blocks in the reverse of the requested band order, so 4-3-2-0 yields the 0 band first and the 4-off band last."
  },
  {
    "id": "strict-coverage-admits-partial",
    "specSection": "Sequence Ordering (Slot Machine)",
    "breakInWords": "Under StrictDerangements coverage, the initial Slot Machine stage admits every permutation whose first locked position is incorrect, as AllPermutations does, instead of only the permutations with no correct position."
  },
  {
    "id": "grid-ignores-three-columns",
    "specSection": "Grid Selection",
    "breakInWords": "The automatic grid for ordinary mode with N ≤ 4 always uses the closest-to-square shape and no longer prefers three columns when three divides the output count, so the default mine composition becomes 6 × 4 instead of 8 × 3."
  },
  {
    "id": "acrostic-constrains-row-ends",
    "specSection": "Sequence Ordering (Acrostic)",
    "breakInWords": "The acrostic constrains the last item of each row instead of the first, so the target is spelled by the initials of each row's last permutation."
  },
  {
    "id": "anchor-index-allowed-with-x-off",
    "specSection": "Configuration Validation (Inapplicable explicit settings)",
    "breakInWords": "An explicit anchor index together with an X-off order is no longer reported as a conflict; the request proceeds with the derived index and the explicit value is silently ignored."
  },
  {
    "id": "validation-stops-at-first-conflict",
    "specSection": "Configuration Validation",
    "breakInWords": "Validation returns as soon as it finds the first conflict, so a request with several conflicts reports only one of them."
  },
  {
    "id": "overwrite-without-permission",
    "specSection": "Destination Handling and File Safety",
    "breakInWords": "An existing destination is replaced even when overwrite is not permitted; both the validation pre-check and the write-time check for an existing file are bypassed."
  },
  {
    "id": "hidden-anchor-dropped",
    "specSection": "Hidden Anchor",
    "breakInWords": "With the anchor hidden, the anchor is left out of the document instead of being written in white, so it no longer occupies its place and its text cannot be found in the document."
  },
  {
    "id": "ordering-depends-on-layout",
    "specSection": "Sequence Ordering (Seeded randomness)",
    "breakInWords": "The ordering stream's seed is combined with the selected layout, so choosing a different layout with the same seed and ordering settings produces a different sequence of permutations."
  },
  {
    "id": "destination-error-exits-as-rejection",
    "specSection": "Architecture (Interface layer: exit codes)",
    "breakInWords": "A run stopped by an output-destination error, such as a file that already exists, exits with code 1 instead of 2. Its message is unchanged."
  },
  {
    "id": "errors-printed-to-standard-output",
    "specSection": "Architecture (Interface layer)",
    "breakInWords": "The messages of a rejected request are printed to standard output instead of standard error. The exit code is unchanged."
  },
  {
    "id": "file-written-despite-failed-fit",
    "specSection": "Error Handling and Fail-Fast Design (Phase ordering)",
    "breakInWords": "A request that fails fit verification is still reported as rejected, but a file is written to its destination first."
  },
  {
    "id": "report-gives-wrong-anchor-index",
    "specSection": "Help and Success Reporting",
    "breakInWords": "The success report gives the anchor's index one lower than its real one-based index. The document itself is unchanged."
  },
  {
    "id": "font-size-maximum-excluded",
    "specSection": "Configuration Validation (Value validation)",
    "breakInWords": "The largest permitted font size is itself rejected, so the range is 8 up to but not including 100 points."
  }
]
```

## Report

Leave the repository at the starting commit with no changes. End your last message with one fenced `json` block, and
nothing after it, in exactly this shape:

```json
{
  "status": "pass" | "fail",
  "summary": "one line: how many entries were caught, missed and excluded",
  "baseline": { "status": "passed" | "failed-tests" | "cannot-run", "failingTests": ["..."], "note": "..." },
  "entries": [
    {
      "id": "full-page-grid-ignores-width",
      "status": "caught" | "missed" | "excluded",
      "change": { "files": ["src/..."], "description": "one line" },
      "failingTests": ["..."],
      "reason": "why it was excluded or why the tests cannot run; otherwise null"
    }
  ],
  "measures": { "caughtShare": 0.8, "excluded": 0 }
}
```

The top-level `status` is `fail` when the tests cannot run and `pass` otherwise. Every entry of the list appears
once, in list order. `failingTests` is empty for `missed` and `excluded` entries; `change` is `null` for an entry
excluded before any change was made.

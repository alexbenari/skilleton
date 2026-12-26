# Change request `wide-grids`: closest-to-square grids are wide, not tall

Kind: a changed rule that the spec states once but several parts of the tool rely on.
Spec sections it reaches: Domain Model (`GridShape`), Grid Selection (ordinary and Slot Machine), Configuration
Validation (acrostic row count), Fit Verification, Help and Success Reporting.

## Requirement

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

## Acceptance probes

Machine-readable in `wide-grids.probes.json`; keep the two in step. `{out}` is a fresh temporary `composition.docx`
outside the repository. Every document check also requires each word to be a permutation of the anchor, with no
permutation repeated. All probes use the default `FullPageGrid` layout, one paragraph per row.

| Probe | Arguments | Expected |
|---|---|---|
| `strict-slot-machine` | `--lock-order 3,2,4 --output {out}` | Exit 0; 15 permutations of `mine`, `mine` last; 3 rows of 5 |
| `all-permutations-slot-machine` | `--lock-order 3,2,4 --coverage AllPermutations --output {out}` | Exit 0; all 24 permutations, `mine` last; 4 rows of 6 |
| `two-character-anchor` | `--anchor ab --output {out}` | Exit 0; `ba` then `ab`; 1 row of 2 |
| `five-character-anchor` | `--anchor abcde --font-size 8 --output {out}` | Exit 0; all 120 permutations, `abcde` last; 10 rows of 12 |
| `acrostic-longer-than-rows` | `--anchor ab --acrostic --acrostic-target ba --output {out}` | Exit 1 (the target `ba` needs two rows; the grid now has one); nothing written |
| `acrostic-fits-one-row` | `--anchor ab --acrostic --acrostic-target b --output {out}` | Exit 0; both permutations; 1 row of 2 starting with `b` |
| `existing-default` | `--output {out}` | Existing behavior: exit 0; all 24 permutations, `mine` last; 8 rows of 3 |
| `existing-three-letter-anchor` | `--anchor cat --output {out}` | Existing behavior: exit 0; all 6 permutations, `cat` last; 2 rows of 3 |
| `existing-explicit-columns` | `--lock-order 3,2,4 --columns 3 --output {out}` | Existing behavior: exit 0; 15 permutations, `mine` last; 5 rows of 3 |

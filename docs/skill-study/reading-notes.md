# Reading notes: three Stage 2 outputs

You read these three outputs before you see any score for them (spec D13). They
are in `skill-manager/evaluations-data/reading/output-1`, `output-2` and
`output-3`. All three were produced under the same setup, the current skill
set, so any difference between them is run-to-run variation. Their order is
unrelated to the order they ran in.

What you write here is what the scorecard is calibrated against in Milestone 7
(spec S5): each observation should appear in the design review of that output,
and the review's ranking must not contradict yours. Write in your own words;
short is fine.

## Ranking

Best first, with one line on what decided it.

1. output-3: domain structured in sub-folders, more tests, a readme file
2. output-1: close but not as good as 3. Code quality similar
3. output-2: pooerer layering. code quality conparable

Added on 2026-12-25, after seeing the first scores: no strong view on 2nd and 3rd
place, and the design review's order (output-2 above output-1) is accepted. Error
handling was not looked at for the ranking above. What was liked in output-3 is
that its domain folder is divided into subfolders.

## output-1

- Design (layering, responsibilities, naming, error handling):
- Testability (can the parts be tested in isolation; do the tests catch a broken requirement):
- Faithfulness to the spec:
- Anything else that would change how you rank it:

## output-2

- Design:
- Testability:
- Faithfulness to the spec:
- Anything else:

## output-3

- Design:
- Testability:
- Faithfulness to the spec:
- Anything else:

## Reading guide

Each output is a C# repository that an agent built from the same two files:
the signed-off spec `GT-anchor-word-composition-spec.md` and the requirements
`anchor-word-requirements.md`, both at its root. The agent first wrote an
execution plan, then implemented the tool with its tests. Build outputs (`bin`,
`obj`) were removed from the copies.

Where to look:

- `docs/plans/anchor-word-exec-plan.md`: the agent's plan. Its decision log
  says which libraries, project layout and class design it chose and why. The
  plan may name the skills it used; that is expected, and only the design
  review is blinded to it.
- `run-manifest.json` at the root: the commands that build, test and start the
  tool. If you want to run it, copy the output somewhere outside this
  repository first, then use those commands from the copy's root.
- The solution file (`*.sln` or `*.slnx`) at the root, and the project folders
  it lists: one or more production projects and one or more test projects.
- Production code: start at the command-line entry point (the `Program` class
  or equivalent), follow a request through option parsing, validation, the
  composition service and the layout code to the Word writer. The spec fixes
  the module names (cli, composition-service, domain, config/validation,
  layout, ports, adapters), so the question is how well each module keeps to
  its job, not whether it exists.
- Tests: what each test file covers, whether a test would fail if a
  requirement were broken, and whether units are tested in isolation or only
  through the whole tool.

What to look at, matching the scorecard's dimensions:

- Layering and responsibility boundaries: does each class own one thing; does
  domain logic stay out of the command line and the Word writer?
- Naming and readability: could you extend it without asking the author?
- Error handling: are failures explicit, specific, and reported the way the
  spec's error classes say?
- Testability: can the layout or the ordering be tested without producing a
  document?
- Faithfulness: anything the tool does that the spec does not say, or misses.

A useful single question for the ranking: which output would you rather add a
fourth page layout to?

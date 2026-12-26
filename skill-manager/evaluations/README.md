# Evaluation catalog

This folder is the checked-in half of the guidance evaluation feature: the
fixtures, scenarios, and guidance snapshots that evaluations run against. The
generated half — definitions, arm results, comparisons, and reports — lives
outside the repository, because both agent CLIs would otherwise inherit this
repository's own `CLAUDE.md` and `AGENTS.md` into every run workspace.

See `docs/specs/skill-manager-skill-evaluation-spec.md` for what an evaluation
is and `docs/plans/skill-manager-skill-evaluation-exec-plan.md` for how it is
being built.

## Layout

    evaluations/
      fixtures/<target-id>/
        target.json
        content/          starting files copied into every run workspace
        checks/           optional check scripts the scenario invokes
      scenarios/<target-id>/<name>.md
      scorecards/<target-id>/
        scorecard.json
        <part-id>/        one folder per part: its script or brief and files
      subjects/           instruction files, referenced documents, pointers
      requests/           define requests and the scripts that build them

Generated data defaults to `skill-manager/evaluations-data/` for the command
line and to `<userData>/evaluations/` inside Electron. Override either with
`SKILL_MANAGER_EVALUATION_CATALOG` and `SKILL_MANAGER_EVALUATION_ROOT`.

## Target format

`fixtures/<target-id>/target.json`:

    {
      "id": "docgen-plan",
      "shape": "generative",
      "description": "Frozen spec and plan for the Word document generator."
    }

`id` must equal the directory name. `shape` is `generative` when the run
produces a whole artifact set from a specification, or `extension` when it
changes existing files in place. A `content/` directory is required; it is the
snapshot copied into each arm's workspace.

A fixture must not contain `CLAUDE.md`, `.claude/CLAUDE.md`, `CLAUDE.local.md`,
`.claude/rules/`, `AGENTS.md`, or `AGENTS.override.md`. Those would collide
with an instruction-file subject, and `AGENTS.override.md` would silently beat
it on Codex.

## Scenario format

A scenario is one Markdown file with a JSON front matter block fenced by lines
containing exactly `---`, followed by the prompt as the body. Front matter is
JSON rather than YAML because the shape nests lists of objects and a
hand-rolled YAML subset would be a parser with its own bugs.

    ---
    {
      "id": "implement-plan",
      "targetId": "docgen-plan",
      "pins": { "language": "python" },
      "requiresRunManifest": true,
      "checks": [
        { "id": "unit", "kind": "validator", "command": "manifest:test", "timeoutSeconds": 600 },
        { "id": "docx-constraints", "kind": "behavioral", "command": "node ../checks/docx-constraints.js", "timeoutSeconds": 600 }
      ],
      "review": {
        "dimensions": ["correctness", "decomposition", "naming", "tests", "stack choice"],
        "guidance": "Judge the output on ordinary code-quality grounds."
      }
    }
    ---

    Build the executable the requirements describe, with tests.

Fields:

- `id` must be unique across the whole catalog.
- `targetId` must equal the enclosing directory name.
- `pins` records what the scenario fixes for both arms. Pin as little as
  possible: technical choices the scenario leaves open are what the evaluation
  measures.
- `requiresRunManifest` demands that each run leave `run-manifest.json` at the
  workspace root declaring its shell and its install, build, test, and run
  commands. Without it the app cannot exercise an output whose stack it does
  not know.
- `checks` are scenario-owned commands run in the arm's workspace. `kind` is
  `validator` (the output's own correctness gates) or `behavioral` (running
  the produced program and asserting properties of what it emits). `command`
  is either a literal command or `manifest:<install|build|test|run>`, which
  resolves through that arm's run manifest.
- `review.dimensions` seeds the rubric. At least one is required.

A check script prints one JSON object on stdout:

    { "status": "pass" | "fail" | "error", "summary": "...", "findings": [ { "id": "...", "message": "...", "severity": "..." } ] }

Checks belong to the scenario, not to either arm. They are written once
against the specification and run unchanged against both outputs; a scenario
whose checks come from the agent's own tests measures nothing.

## Scorecard format

A scorecard measures stored runs of one target after they ran, part by part.
`scorecards/<target-id>/scorecard.json`:

    {
      "version": "draft-2",
      "parts": [
        { "id": "spec-fidelity", "kind": "script", "script": "probes.js", "timeoutMinutes": 20,
          "needsBuild": true, "buildFailureMeasures": { "failedProbes": 116, "probes": 116 },
          "measures": { "failedProbes": "lower", "probes": "higher" } },
        { "id": "extension-effort", "kind": "agent", "brief": "brief.md", "role": "task",
          "timeoutMinutes": 120, "followUp": { "script": "acceptance.js", "timeoutMinutes": 45 },
          "measures": { "requestsPassing": "higher", "newFiles": "lower" } }
      ]
    }

Unknown fields are rejected. The top level holds only:

- `version`: letters, digits, `.`, `_`, `-`. Drafts are `draft-1`, `draft-2`
  and so on.
- `parts`: at least one, with unique ids.

Every part has:

- `id`: lowercase letters, digits and `-`. The part's files live in the
  folder of that name, and `script`, `brief` and `followUp.script` are paths
  relative to it.
- `kind`: `script` or `agent`.
- `timeoutMinutes`: a positive number.
- `measures`: each measure the part reports, with `"lower"` or `"higher"` as
  the better direction.
- `needsBuild` (optional): run the run manifest's install and build commands
  in the copy first. Such a part must give `buildFailureMeasures`, a number
  for every one of its declared measures, recorded with status `fail` when
  the build fails.
- `blinded` (optional): also remove `docs/` and `test-evidence/` from the
  copy, for parts whose judge must not learn which guidance the run had.
- `decides` (optional): marks the part as one that decides verdicts.

A `script` part adds `script`, a Node script. An `agent` part adds `brief`
(the scoring agent's prompt), `role` (`task`, or `review` for read-only), and
optionally:

- `model` and `effort`: the Claude model and effort the scoring agent runs on.
  Left out, they are `claude-opus-5-6` and `high`.
- `followUp` (`script`, `timeoutMinutes`): a script run after the agent in
  the same copy, whose status and measures replace the agent's.

The agent runs in an isolated home, in a copy made a git repository with one
commit, and replies with a fenced JSON block in the format below.

Changing anything a part's fingerprint covers (its folder, its entry in
`scorecard.json`, or this target's `checks/` when the part runs a script)
needs a new `version`: `score` refuses to record a changed part under a
version that already holds scorings of it.

### What a script sees and prints

Scripts run with `node`, with the copy of the run's output as working
directory, and receive:

    EVALUATION_WORKSPACE     the copy of the output
    EVALUATION_CHECKS_DIR    the target's fixtures/<target-id>/checks/
    EVALUATION_ARM_RESULT    the stored arm.json of the run
    EVALUATION_RUN_INDEX     which run in arm.json
    EVALUATION_EVIDENCE_DIR  where to save evidence files

A script prints one JSON object on stdout, the check format plus measures;
output before it is ignored:

    { "status": "pass" | "fail" | "error", "summary": "...", "findings": [ ... ], "measures": { "failedProbes": 3, "probes": 116 } }

Every measure must be a number, and a scoring may report only the measures
its part declares: an undeclared one (a misspelling, say) makes the scoring an
`error` that names it, with the reported JSON kept on the record. A declared
measure may be left out when there is nothing to compute; the report shows it
as `-`. Status
`error` means the part could not measure; it is never used as a value and the
next `score` tries it again.

### Where scores go

Each scoring is a new file beside the run it scores, in the generated store:

    arm-results/<arm-result-id>/run-<n>/scores/<version>/
      <part-id>-<k>.json   status, measures, findings, part fingerprint
      <part-id>-<k>/       evidence: script output, build output, agent transcript

`k` counts scorings of that part under that version. Nothing is overwritten.

### Commands

Score every counting run of a definition under the scorecard's current
version (`--part`, `--again` and `--carry-over-from <version>` narrow or
extend it; `--temp <dir>` sets where the scoring copies are made):

    node scripts/evaluate.js score --definitions skill-study-s2-a --scorecard-version draft-2

Report the scores as Markdown (`--status` lists which runs count and which
parts are scored instead):

    node scripts/evaluate.js scores --definitions skill-study-s2-a,skill-study-s2-b --output scores.md

## Subjects

`subjects/` holds instruction-file and referenced-document subjects, including
captured prior versions used as the baseline arm of a `prior-version`
comparison, and the pointer text that reaches a referenced document. Skill
subjects stay in the active skill library and are referenced by path.

`subjects/skill-study/` is the exception: it holds setup snapshots for the
skill contribution study (`docs/specs/skill-contribution-study-spec.md`), so
later edits to the repository's skills do not change the study. `current/` is
the fifteen in-scope skills copied whole from `.agents/skills/` and `skills/`;
`folded/` is the folded setup: its own three documents and the two skills it
keeps. Neither is edited in place once a run has used it.

The pointer text for a referenced document must be identical in both arms. It
is part of the run configuration, not part of the subject: rewording it changes
how often the agent reads the document and therefore changes the result.

## Targets in this catalog

- `docgen-requirements` / `write-spec-and-plan`: stage 1 of the
  document-generator pipeline. Its requirements file is a placeholder; the loop
  was proven on it.
- `anchor-word-spec` / `plan-and-implement`: the anchor-word permutation
  composition CLI. The fixture is the real requirements document and the
  signed-off spec written from it; one run writes the execution plan and then
  implements it in C#. The plan is not frozen, so a guidance subject in force
  here shapes planning as well as code. Behavioral checks start the tool
  through the arm's run manifest and inspect the produced `.docx` directly
  (`checks/docx-reader.js`). Page count is not checked, since that needs a
  renderer.

## Requests

`requests/` holds the JSON handed to `node scripts/evaluate.js define --input`.
Where a request is derived from other files, the script that derives it sits
beside it, so a changed snapshot or pointer is regenerated rather than edited
by hand:

    node evaluations/requests/make-coding-quality-request.js
    node scripts/evaluate.js define --input evaluations/requests/coding-quality-v1-vs-v2.json

`make-skill-study-requests.js` builds the skill study's requests. With no
argument it creates the `skill-study/current/` snapshot (refusing to overwrite
one) and writes `skill-study-s2-a`, `-b` and `-c`: bare against the current
setup, one run per arm, with the arms reversed in `-b`. Other forms:

    --verify                     compare current/ with its sources byte for byte;
                                 works only at a commit that still has all
                                 fifteen skills installed
    --verify-folded              check folded/: documents and skills complete,
                                 coding-quality.md matches the repository's,
                                 pointer texts match the
                                 current setup's, no removed skill named
    --stage 3                    current setup against folded setup
    [--stage 3] --extra d --like b
                                 one more request, arms ordered as in -b, to
                                 replace a run that does not count

The snapshots are defined in `skill-study-snapshots.js`. Both request scripts
build an arm's instruction file and two referenced documents with
`anchor-word-documents.js`.

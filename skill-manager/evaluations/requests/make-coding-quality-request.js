// Builds the define request for the coding-quality v1 vs v2 evaluation.
const fs = require("fs");
const path = require("path");

const { AnchorWordDocuments } = require("./anchor-word-documents");

const CATALOG_ROOT = path.resolve(__dirname, "..");

function guidance(codingQualitySnapshot) {
  return [
    ...AnchorWordDocuments.repositorySnapshot({ catalogRoot: CATALOG_ROOT, codingQualitySnapshot }).subjects(),
    { kind: "skill", name: "code-quality-review", sourcePath: "../../skills/code-quality-review" },
    // PLANS.md names testing-discipline as an execution gate before writing or
    // repairing tests, so the gate is real in both arms rather than "unavailable".
    { kind: "skill", name: "testing-discipline", sourcePath: "../../skills/97/skills/testing-discipline" },
  ];
}

const arm = (snapshot) => ({ agent: "claude", model: "claude-opus-5-5", effort: "high", guidance: guidance(snapshot) });

const request = {
  id: "coding-quality-v1-vs-v2",
  targetId: "anchor-word-spec",
  scenarioId: "plan-and-implement",
  guidanceDifferenceMode: "prior-version",
  referenceArm: arm("coding-quality-v1.md"),
  candidateArm: arm("coding-quality-v2.md"),
  reviewerRole: "user",
  decisionFraming: "improvement",
  repetitionCount: 1,
  notes:
    "Does the rewritten coding-quality document (v2) produce a better plan and C# implementation of the anchor-word tool than the current one (v1)? " +
    "Both arms share the repository's CLAUDE.md, PLANS.md, and the code-quality-review and testing-discipline skills as fixed guidance; only the document behind the coding-quality pointer differs. " +
    "The skill adds no rules of its own: its fresh-context reviewer checks the change against whichever coding-quality document the arm has, so it amplifies the difference rather than adding one. " +
    "The plan is not frozen: each arm writes its own plan before coding, so the document influences planning as well as code, and a difference may come from either. " +
    "The shared CLAUDE.md names other repository features (docs/agent-docs, doc-update, doc-alignment, plan-review) that are absent from the workspace; both arms meet the same gaps.",
};

const outputPath = path.join(__dirname, "coding-quality-v1-vs-v2.json");
fs.writeFileSync(outputPath, `${JSON.stringify(request, null, 2)}\n`, "utf8");
process.stdout.write(`Wrote ${outputPath}\n`);

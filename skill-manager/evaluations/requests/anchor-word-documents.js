// The instruction file and two referenced documents of one arm of an anchor-word request.
// Pointer paragraphs match what project discovery would lift, so activation does not append a second copy.
const fs = require("fs");
const path = require("path");

const SUBJECTS = "subjects/anchor-word";

class AnchorWordDocuments {
  // The three paths are relative to the catalog root.
  constructor({ catalogRoot, instructionFile, plans, codingQuality }) {
    this.instructionFile = instructionFile;
    this.plans = plans;
    this.codingQuality = codingQuality;
    this.instructionText = fs.readFileSync(path.join(catalogRoot, instructionFile), "utf8");
  }

  static repositorySnapshot({ catalogRoot, codingQualitySnapshot }) {
    return new AnchorWordDocuments({
      catalogRoot,
      // The arms run on Claude, so the instruction file is the repository's CLAUDE.md.
      instructionFile: `${SUBJECTS}/instruction-file-claude.md`,
      plans: `${SUBJECTS}/plans.md`,
      codingQuality: `${SUBJECTS}/${codingQualitySnapshot}`,
    });
  }

  pointerFor(baseName) {
    const paragraphs = this.instructionText.split(/\r?\n\s*\r?\n/);
    const mentioning = paragraphs.find((paragraph) => paragraph.includes(baseName));
    if (!mentioning) throw new Error(`The instruction file never mentions ${baseName}.`);
    return mentioning.trim();
  }

  pointerTexts() {
    return { PLANS: this.pointerFor("PLANS.md"), "coding-quality": this.pointerFor("coding-quality.md") };
  }

  subjects() {
    const pointers = this.pointerTexts();
    return [
      { kind: "instruction-file", name: "CLAUDE", sourcePath: this.instructionFile },
      {
        kind: "referenced-document",
        name: "PLANS",
        sourcePath: this.plans,
        workspacePath: "PLANS.md",
        pointerText: pointers.PLANS,
      },
      {
        kind: "referenced-document",
        name: "coding-quality",
        sourcePath: this.codingQuality,
        workspacePath: "coding-quality.md",
        pointerText: pointers["coding-quality"],
      },
    ];
  }
}

module.exports = { AnchorWordDocuments };

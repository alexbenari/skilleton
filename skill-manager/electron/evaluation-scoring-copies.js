const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

class ScoringCopiesError extends Error {}

const SCORING_FOLDER_NAME = "skill-manager-scoring";
const EXCLUDED_ANYWHERE = ["bin", "obj", ".git"];
// A scoring agent must work under the same instructions whatever produced the output.
const GUIDANCE_ENTRIES = ["CLAUDE.md", "PLANS.md", "coding-quality.md", ".claude"];
// The plan, notes and evidence name the skills a run had, and are not code under review.
const BLINDED_ENTRIES = [...GUIDANCE_ENTRIES, "docs", "test-evidence"];

class ScoringCopies {
  constructor({ tempRootPath, fileSystem = fs }) {
    if (!tempRootPath) throw new ScoringCopiesError("ScoringCopies needs a tempRootPath.");
    this.tempRootPath = tempRootPath;
    this.fileSystem = fileSystem;
  }

  allocate() {
    const scratchPath = path.join(this.tempRootPath, SCORING_FOLDER_NAME, crypto.randomBytes(8).toString("hex"));
    return { scratchPath, workspacePath: path.join(scratchPath, "workspace") };
  }

  fill(copy, sourcePath, { blinded }) {
    if (!this.fileSystem.existsSync(sourcePath)) {
      throw new ScoringCopiesError(`The stored output is missing at ${sourcePath}.`);
    }
    const removedAtRoot = blinded ? BLINDED_ENTRIES : GUIDANCE_ENTRIES;
    this.fileSystem.cpSync(sourcePath, copy.workspacePath, {
      recursive: true,
      filter: (entryPath) => {
        const relative = path.relative(sourcePath, entryPath);
        if (relative === "") return true;
        if (!relative.includes(path.sep) && removedAtRoot.includes(relative)) return false;
        return !(
          EXCLUDED_ANYWHERE.includes(path.basename(entryPath)) && this.fileSystem.statSync(entryPath).isDirectory()
        );
      },
    });
  }

  discard(copy) {
    this.fileSystem.rmSync(copy.scratchPath, { recursive: true, force: true, maxRetries: 3 });
  }
}

module.exports = { ScoringCopies };

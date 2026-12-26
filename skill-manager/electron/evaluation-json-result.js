// Finds the JSON result object in a script's output or an agent's reply; isWanted says which objects count.
class JsonResultReader {
  constructor(isWanted) {
    this.isWanted = isWanted;
    Object.freeze(this);
  }

  // Progress chatter before the object is tolerated so a script author need not silence their own tooling.
  fromOutput(stdout) {
    const trimmed = stdout.trim();
    if (trimmed === "") return null;
    return this.lastWanted(
      [...trimmed.split(/\r?\n/), trimmed].filter((candidate) => candidate.trim().startsWith("{"))
    );
  }

  fromReply(text) {
    const candidates = [...text.matchAll(/```(?:json)?\s*([\s\S]*?)```/g)].map((match) => match[1]);
    const trimmed = text.trim();
    return this.lastWanted(trimmed.startsWith("{") ? [...candidates, trimmed] : candidates);
  }

  lastWanted(candidates) {
    for (const candidate of [...candidates].reverse()) {
      const parsed = this.parse(candidate);
      if (parsed) return parsed;
    }
    return null;
  }

  parse(candidate) {
    try {
      const parsed = JSON.parse(candidate.trim());
      return parsed && typeof parsed === "object" && this.isWanted(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
}

module.exports = { JsonResultReader };

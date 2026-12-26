const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const { readJsonFile } = require("../../electron/evaluation-fs");
const { makeTempRoot } = require("../helpers/temp-files");

test("a JSON file written with a byte order mark is read like any other", () => {
  const rootPath = makeTempRoot();
  try {
    const filePath = path.join(rootPath, "record.json");
    fs.writeFileSync(filePath, `\uFEFF${JSON.stringify({ durationMs: 240000 })}`, "utf8");

    assert.deepEqual(readJsonFile(filePath), { durationMs: 240000 });
  } finally {
    fs.rmSync(rootPath, { recursive: true, force: true });
  }
});

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), "pristine-detect-"));

function scanFile(name, content) {
  const filePath = join(tmp, name);
  writeFileSync(filePath, content, "utf8");
  try {
    const output = execFileSync(process.execPath, [
      "skills/pristine/scripts/detect.mjs",
      filePath,
      "--json",
    ], { cwd: root, encoding: "utf8" });
    return JSON.parse(output);
  } catch (err) {
    return JSON.parse(err.stdout);
  }
}

try {
  const badCss = scanFile("bad.css", `
.btn {
  outline: none;
  transition: all 200ms ease-in;
  color: #cccccc;
  background-color: #ffffff;
  background-image: linear-gradient(135deg, #8b5cf6, #ec4899);
}
`);
  const rules = new Set(badCss.findings.map((f) => f.rule));
  assert.ok(rules.has("outline-removed"), "outline: none must be flagged");
  assert.ok(rules.has("transition-all"), "transition: all must be flagged");
  assert.ok(rules.has("ease-in"), "ease-in must be flagged");
  assert.ok(rules.has("low-contrast"), "low contrast must be flagged");
  assert.ok(rules.has("slop-gradient"), "purple/pink gradient must be flagged");
  assert.ok(rules.has("no-reduced-motion"), "missing prefers-reduced-motion must be flagged");

  const goodCss = scanFile("good.css", `
.btn {
  color: #111111;
  background-color: #ffffff;
  transition: transform 150ms ease-out;
}
.btn:focus-visible {
  outline: 2px solid #111111;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
}
`);
  assert.equal(goodCss.count, 0, `clean CSS should have zero findings, got ${JSON.stringify(goodCss.findings)}`);
  console.log("✓ detect.mjs: flags universal UI anti-patterns and passes clean CSS");
} finally {
  rmSync(tmp, { recursive: true, force: true });
}


// npm test: every look has its two files, passes the screenshot check (ten at a time) and its DESIGN.md has no lint errors.
import { spawnSync } from "node:child_process"; import { existsSync, readdirSync, readFileSync } from "node:fs"; import { join } from "node:path"; import { lint } from "@google/design.md/linter";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("..", import.meta.url)), failures = [];
const looks = readdirSync(join(root, "looks"), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort();
if (!looks.length) failures.push("no looks found");

let shot = 0, warnings = 0;
for (const name of looks) {
  const [css, md] = ["look.css", "DESIGN.md"].map(f => join(root, "looks", name, f));
  if (!existsSync(css)) failures.push(name + ": look.css is missing");
  if (!existsSync(md)) { failures.push(name + ": DESIGN.md is missing"); continue; }
  const text = readFileSync(md, "utf8"), report = lint(text);
  if (!text.startsWith("---")) failures.push(name + ": DESIGN.md has no front matter");
  for (const f of report.findings) {
    if (f.severity === "error") failures.push(name + ": DESIGN.md " + (f.path || "") + " " + f.message);
    if (f.severity === "warning") { warnings++; console.log("lint warning", name, f.message); }
  }
}

for (let i = 0; i < looks.length; i += 10) {
  const group = looks.slice(i, i + 10), r = spawnSync(process.execPath, [join(root, "scripts/shot.mjs"), ...group], { encoding: "utf8", timeout: 240000 });
  let bad = 0;
  for (const line of (r.stdout || "").split("\n").filter(Boolean)) {
    const [label, json] = line.split(/ (.*)/), m = JSON.parse(json); shot++;
    if (m.overflowX > 1 || m.hiddenText || m.smallTargets) { bad++; failures.push(label + ": " + json); }
  }
  if (r.status !== 0 && !bad) failures.push("screenshot check did not finish for " + group.join(", ") + "\n" + (r.stderr || r.error));
  console.log(`shots ${Math.min(i + 10, looks.length)}/${looks.length}${bad ? " (" + bad + " failed)" : ""}`);
}

for (const f of failures) console.log("FAIL", f);
console.log(`${looks.filter(n => n !== "plain").length} looks and ${looks.includes("plain") ? "a plain baseline" : "NO plain baseline"}, ${shot} screenshots, ${warnings} lint warnings, ${failures.length} failures`);
process.exit(failures.length ? 1 : 0);

// npm run look -- <name>   for somebody who adds or changes a look: draws its two pictures, checks both files and says in plain words what is wrong.
// When nothing is wrong, it writes all that follows from a look: the copy in the skill, the number of looks in the texts, the page with its preview, and the wall with its picture.
import { spawnSync } from "node:child_process"; import { existsSync, readFileSync } from "node:fs"; import { join } from "node:path"; import { lint } from "@google/design.md/linter"; import { root } from "./shared.mjs";

const stop = (...lines) => { console.error(lines.join("\n")); process.exit(1); };
const folder = (process.argv[2] || "").replace(/^(\.\/)?looks\//, "").replace(/\/$/, ""), dir = join(root, "looks", folder), wrong = [];
if (!folder) stop("Which look? Give the name of its folder, for example: npm run look -- seed-packet");
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(folder)) stop(`"${folder}" cannot be the name of a look. Use small letters, digits and single hyphens, for example seed-packet.`);
if (folder === "plain") stop("plain is the bare app without a look. It has no page and no place on the wall.");
if (!existsSync(dir)) stop(`There is no folder looks/${folder}. Make it, and put look.css and DESIGN.md in it. CONTRACT.md has the rules.`);
const text = f => { if (existsSync(join(dir, f))) return readFileSync(join(dir, f), "utf8"); wrong.push(`${f} is missing.`); return ""; };

const md = text("DESIGN.md"), css = text("look.css");
if (md) {
  const { designSystem: d, findings } = lint(md);
  if (!/^---\r?\n/.test(md)) wrong.push("DESIGN.md must begin with a line of three hyphens, then the data of the look, then three hyphens again.");
  else for (const [key, there] of [["name", d.name], ["description", d.description], ["colors", d.colors?.size], ["typography", d.typography?.size]]) if (!there) wrong.push(`DESIGN.md has no ${key} between the two lines of three hyphens, or the linter cannot read it.`);
  for (const { severity, path, message } of findings) {
    if (severity === "error") wrong.push(`DESIGN.md, ${path || "the file"}: ${message}`);
    if (severity === "warning") console.log(`Not wrong, but look at it: DESIGN.md, ${path || "the file"}: ${message}`);
  }
}
if (css) {
  if (!css.startsWith(`/* ${folder}: `)) wrong.push(`The first line of look.css must be: /* ${folder}: <the object>. <one sentence on its logic> */`);
  const away = [...css.matchAll(/(?:url\(\s*["']?|@import\s+["'])((?:https?:)?\/\/[^"')\s]+)/g)].map(m => m[1]).find(a => !/^(https:)?\/\/fonts\.googleapis\.com\//.test(a));
  if (away) wrong.push(`look.css loads something from ${away}. Only fonts from Google Fonts may come from another address.`);
  const r = spawnSync(process.execPath, [join(root, "scripts/shot.mjs"), folder], { encoding: "utf8", timeout: 120000 }), reports = (r.stdout || "").split("\n").filter(Boolean).map(l => JSON.parse(l.slice(l.indexOf("{"))));
  if (reports.length < 2) wrong.push(`The two pictures could not be drawn. This needs Google Chrome or the browser of Playwright; CHROME=/path/to/chrome names another one. ${(r.stderr || "").split("\n").find(l => /Error/.test(l)) || ""}`.trim());
  for (const [i, { overflowX, hiddenText, smallTargets }] of reports.entries()) {
    const where = i ? "On a phone, 390 px wide," : "In a window 1200 px wide,";
    if (overflowX > 1) wrong.push(`${where} the page is ${overflowX} px too wide and scrolls sideways.`);
    if (hiddenText) wrong.push(`${where} ${hiddenText} of the 7 task texts cannot be seen.`);
    if (smallTargets) wrong.push(`${where} ${smallTargets} buttons or checkboxes are smaller than 24 by 24 px.`);
  }
  if (reports.length > 1) console.log(`Drew shots/${folder}.png and shots/${folder}-phone.png`);
}
if (wrong.length) stop(`looks/${folder} is not finished:`, ...wrong.map(w => "  " + w), "Nothing else was written. Change this and run the command again.");

for (const script of ["skill.mjs", "pages.mjs"]) if (spawnSync(process.execPath, [join(root, "scripts", script)], { stdio: "inherit" }).status !== 0) stop(`scripts/${script} did not finish. The lines above say why.`);
console.log(`
looks/${folder} passes the checks. A script cannot see whether a look is good, so look at these pictures yourself:
  shots/${folder}.png
  shots/${folder}-phone.png
  looks/${folder}/preview.jpg
Then commit looks/${folder} and the other files that this command wrote. git status shows them.`);

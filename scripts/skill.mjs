// node scripts/skill.mjs          writes plugins/100-looks/skills/100-looks/ from looks/: one DESIGN.md for each look, and the list INDEX.md
// node scripts/skill.mjs --check  fails if plugins/100-looks/skills/100-looks/ is not what looks/ gives, or if the skill and plugin files do not fit
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("..", import.meta.url)), plug = join(root, "plugins/100-looks"), out = join(plug, "skills/100-looks"), check = process.argv.includes("--check");
const looks = readdirSync(join(root, "looks")).filter(n => n !== "plain" && existsSync(join(root, "looks", n, "DESIGN.md"))).sort();
const value = (text, key) => ((text.match(new RegExp("^" + key + ":\\s*(.+)$", "m")) || [])[1] || "").trim().replace(/^"|"$/g, "");
const front = text => text.split("\n---")[0];

const files = {};
let rows = "";
for (const n of looks) {
  const text = readFileSync(join(root, "looks", n, "DESIGN.md"), "utf8"), top = front(text);
  const colours = [...new Set([...top.matchAll(/"(#[0-9a-fA-F]{6})"/g)].map(m => m[1].toLowerCase()))].slice(0, 4).join(" ");
  const fonts = [...new Set([...top.matchAll(/fontFamily:\s*(.+)$/gm)].map(m => m[1].trim().replace(/^"|"$/g, "")))].join(", ");
  files[`looks/${n}.md`] = text;
  rows += `| \`${n}\` | ${value(top, "name")} | ${value(top, "description").replace(/\|/g, "/")} | ${colours} | ${fonts} |\n`;
}
files["INDEX.md"] = `# The ${looks.length} looks\n\nOne row for each look. The full file of a look is \`looks/<folder>.md\`, next to this list. The descriptions speak of a to-do app, because every look was first drawn on the same small to-do app.\n\n| Folder | Name | What it is | First colours | Fonts |\n|---|---|---|---|---|\n${rows}`;

const problems = [];
if (check) {
  for (const [name, text] of Object.entries(files)) {
    const p = join(out, name);
    if (!existsSync(p)) problems.push(`plugins/100-looks/skills/100-looks/${name} is missing`);
    else if (readFileSync(p, "utf8") !== text) problems.push(`plugins/100-looks/skills/100-looks/${name} differs from looks/. Run: node scripts/skill.mjs`);
  }
  for (const f of existsSync(join(out, "looks")) ? readdirSync(join(out, "looks")) : []) if (!files[`looks/${f}`]) problems.push(`plugins/100-looks/skills/100-looks/looks/${f} has no look in looks/`);
  const skill = existsSync(join(out, "SKILL.md")) ? readFileSync(join(out, "SKILL.md"), "utf8") : "";
  const head = skill.startsWith("---\n") ? skill.slice(4).split("\n---")[0] : "";
  if (value(head, "name") !== "100-looks") problems.push("SKILL.md must start with a name: 100-looks");
  if (value(head, "description").length < 40) problems.push("SKILL.md needs a description that says when to use it");
  if (!skill.includes(`${looks.length} looks`)) problems.push(`there are ${looks.length} looks now. Change the count by hand in plugins/100-looks/skills/100-looks/SKILL.md, in both README.md files and in the three JSON files`);
  const read = p => JSON.parse(readFileSync(join(root, p), "utf8"));
  const plugin = read("plugins/100-looks/.claude-plugin/plugin.json"), open = read("plugins/100-looks/plugin.json"), market = read(".claude-plugin/marketplace.json");
  if (plugin.name !== "100-looks") problems.push("plugin.json name must be 100-looks");
  if (!market.plugins || market.plugins.length !== 1 || market.plugins[0].name !== plugin.name || market.plugins[0].source !== "./plugins/100-looks") problems.push("marketplace.json must list the one plugin of this repository with source ./plugins/100-looks");
  // the same plugin has two manifests: .claude-plugin/plugin.json for Claude Code, and plugin.json at the plugin root for agents that follow agent-plugins.org
  for (const key of ["name", "version", "description", "homepage", "repository", "license"]) if (plugin[key] !== open[key]) problems.push(`the two plugin.json files of plugins/100-looks differ in ${key}`);
  if (open.$schema !== "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json") problems.push("plugins/100-looks/plugin.json must name the agent-plugins.org schema 1.0.0");
  for (const f of ["README.md", "LICENSE", "assets/icon.png", ".claude-plugin/icon.png"]) if (!existsSync(join(plug, f))) problems.push(`plugins/100-looks/${f} is missing`);
  if (existsSync(join(plug, "LICENSE")) && readFileSync(join(plug, "LICENSE"), "utf8") !== readFileSync(join(root, "LICENSE"), "utf8")) problems.push("plugins/100-looks/LICENSE differs from LICENSE");
  const same = (a, b) => existsSync(join(root, a)) && existsSync(join(root, b)) && readFileSync(join(root, a)).equals(readFileSync(join(root, b)));
  // the icon lies twice: Claude's directory reads .claude-plugin/icon.png, agent-plugins.org clients read assets/icon.png
  if (!same("plugins/100-looks/assets/icon.png", "plugins/100-looks/.claude-plugin/icon.png")) problems.push("the two icon.png files of plugins/100-looks differ");
  if (!same("assets/skill-demo.png", "plugins/100-looks/docs/skill-demo.png")) problems.push("plugins/100-looks/docs/skill-demo.png differs from assets/skill-demo.png. Copy it again");
  const readme = readFileSync(join(root, "README.md"), "utf8");
  for (const line of [`/plugin marketplace add vanthienha199/one-app-100-looks`, `/plugin install ${plugin.name}@${market.name}`, `npx skills add vanthienha199/one-app-100-looks`]) if (!readme.includes(line)) problems.push(`README must show: ${line}`);
  if (problems.length) { for (const p of problems) console.error("skill check: " + p); process.exit(1); }
  console.log(`skill check: ${looks.length} looks in the skill folder, the same as in looks/`);
} else {
  mkdirSync(join(out, "looks"), { recursive: true });
  for (const f of readdirSync(join(out, "looks"))) if (!files[`looks/${f}`]) rmSync(join(out, "looks", f)); // a look that was renamed or removed
  for (const [name, text] of Object.entries(files)) writeFileSync(join(out, name), text);
  console.log(`wrote plugins/100-looks/skills/100-looks/ with ${looks.length} looks`);
}

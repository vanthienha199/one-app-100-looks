// node scripts/skill.mjs          writes plugins/100-looks/skills/100-looks/ from looks/ (one DESIGN.md for each look, and the list INDEX.md), and writes the number of looks wherever it stands in the texts
// node scripts/skill.mjs --check  fails if plugins/100-looks/skills/100-looks/ is not what looks/ gives, if a text has another number of looks, or if the skill and plugin files do not fit
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { folders as looks, install, root } from "./shared.mjs";
const plug = join(root, "plugins/100-looks"), out = join(plug, "skills/100-looks"), check = process.argv.includes("--check");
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

// The number of looks stands in these texts, always as "100 looks" or "100 个外观". It is counted here and never written by hand. Every other number in front of "looks" is a word, such as three looks.
const docs = existsSync(join(root, "docs")) ? readdirSync(join(root, "docs")).filter(f => f.endsWith(".md")).map(f => "docs/" + f) : [];
const texts = ["README.md", "README.zh-CN.md", "CONTRACT.md", ...docs, "plugins/100-looks/README.md", "plugins/100-looks/skills/100-looks/SKILL.md", "plugins/100-looks/plugin.json", "plugins/100-looks/.claude-plugin/plugin.json", ".claude-plugin/marketplace.json", "looks/plain/DESIGN.md", "looks/plain/look.css"].filter(f => existsSync(join(root, f)));
const number = /(?<![\w.-])\d+(?=\s+looks\b|\s*个外观)/g, old = text => [...text.matchAll(number)].map(m => m[0]).filter(n => n !== String(looks.length));

const problems = [];
if (check) {
  for (const f of texts) {
    const text = readFileSync(join(root, f), "utf8"), wrong = old(text), apart = text.match(new RegExp(`(?<![\\w.-])${looks.length}\\s+(?!looks\\b)(?:\\S+\\s+){1,2}looks\\b|(?<!\\d)${looks.length}\\s*个[^外\\n]{1,8}外观`));
    if (wrong.length) problems.push(`${f} speaks of ${wrong[0]} looks, but looks/ has ${looks.length}. Run: node scripts/skill.mjs`);
    if (apart) problems.push(`${f} says "${apart[0]}". Write "${looks.length} looks" or "${looks.length} 个外观" without a word between, because only then the script finds the number`);
  }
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
  if (!install.claude.includes(`/plugin install ${plugin.name}@${market.name}`)) problems.push(`scripts/shared.mjs must have the line: /plugin install ${plugin.name}@${market.name}`);
  for (const f of texts.filter(f => /^README/.test(f))) for (const line of [...install.claude, ...install.others]) if (!readFileSync(join(root, f), "utf8").includes(line)) problems.push(`${f} must show: ${line}`);
  if (problems.length) { for (const p of problems) console.error("skill check: " + p); process.exit(1); }
  console.log(`skill check: ${looks.length} looks in the skill folder, the same as in looks/, and the same number in ${texts.length} texts`);
} else {
  mkdirSync(join(out, "looks"), { recursive: true });
  for (const f of readdirSync(join(out, "looks"))) if (!files[`looks/${f}`]) rmSync(join(out, "looks", f)); // a look that was renamed or removed
  for (const [name, text] of Object.entries(files)) writeFileSync(join(out, name), text);
  console.log(`wrote plugins/100-looks/skills/100-looks/ with ${looks.length} looks`);
  let changed = 0;
  for (const f of texts) {
    const text = readFileSync(join(root, f), "utf8"), wrong = old(text);
    if (wrong.length) { changed++; writeFileSync(join(root, f), text.replace(number, looks.length)); console.log(`${f} now says ${looks.length} looks instead of ${[...new Set(wrong)].join(" and ")}`); }
  }
  if (changed) console.log("The names one-app-100-looks and 100-looks stay as they are. The line under About on GitHub is not a file: the owner of the repository changes it there.");
}

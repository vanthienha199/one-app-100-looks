// node scripts/demo.mjs   draws assets/skill-demo.png from examples/bakery/before.html and after.html (two real pages, side by side)
import { writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { launch } from "./browser.mjs";

import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("..", import.meta.url)), dir = join(root, "examples/bakery"), tmp = join(dir, ".demo.html");
const said = "This page looks generic. Give it a look that fits a small bakery.";
const b = await launch();
const shot = async file => { const p = await b.newPage({ viewport: { width: 1200, height: 780 } }); await p.goto("file://" + join(dir, file), { waitUntil: "networkidle" }).catch(() => {}); await p.waitForTimeout(500); const png = await p.screenshot(); await p.close(); return "data:image/png;base64," + png.toString("base64"); };
const before = await shot("before.html"), after = await shot("after.html");
writeFileSync(tmp, `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&display=swap">
<style>
*{box-sizing:border-box} body{margin:0;width:1600px;height:716px;background:#1d1b19;color:#f6efe2;font:500 22px/1.3 "Bricolage Grotesque",sans-serif;padding:44px 48px}
.say{font-weight:800;font-size:40px;line-height:1.1;letter-spacing:-.02em;margin:0 0 8px}
.how{margin:0 0 28px;color:#c9bda8}
.row{display:grid;grid-template-columns:1fr 1fr;gap:32px}
figure{margin:0} img{display:block;width:100%;border-radius:10px;border:1px solid #4a443c}
figcaption{margin-top:12px;font-weight:800;font-size:20px;letter-spacing:.14em;text-transform:uppercase;color:#e9c873}
figcaption span{font-weight:500;letter-spacing:0;text-transform:none;color:#c9bda8}
</style>
<p class="say">&ldquo;${said}&rdquo;</p>
<p class="how">The whole request to a coding agent with the 100-looks skill. It named three looks. The answer was &ldquo;The first one.&rdquo;</p>
<div class="row">
<figure><img src="${before}" alt=""><figcaption>Before <span>&nbsp;plain HTML</span></figcaption></figure>
<figure><img src="${after}" alt=""><figcaption>After <span>&nbsp;the bakery-box look, 70 seconds after the request</span></figcaption></figure>
</div>`);
const p = await b.newPage({ viewport: { width: 1600, height: 716 } });
await p.goto("file://" + tmp, { waitUntil: "networkidle" }).catch(() => {});
await p.waitForTimeout(600);
await p.screenshot({ path: join(root, "assets/skill-demo.png") });
await b.close();
rmSync(tmp);
console.log("wrote assets/skill-demo.png");

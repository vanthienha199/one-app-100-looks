// node scripts/wall.mjs assets/wall.jpg  -> writes wall.html from looks/ and takes one picture of it (every look, small)
import { createServer } from "node:http"; import { readFile, writeFile, mkdir } from "node:fs/promises"; import { readdirSync } from "node:fs"; import { dirname, extname, join, normalize } from "node:path"; import { launch } from "./browser.mjs";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("..", import.meta.url)), types = { ".html": "text/html", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png" };
const out = process.argv[2] || "assets/wall.jpg", looks = readdirSync(join(root, "looks"), { withFileTypes: true }).filter(d => d.isDirectory() && d.name !== "plain").map(d => d.name).sort(); // plain is the baseline, not a look
const tile = n => `<a href="app.html?look=${n}"><figure><div class="f"><iframe src="app.html?look=${n}" loading="lazy" title="${n}" tabindex="-1"></iframe></div><figcaption>${n}</figcaption></figure></a>`;
await writeFile(join(root, "wall.html"), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>One app, ${looks.length} looks</title>
<style>body{margin:0;padding:16px;background:#141414;color:#eee;font:13px/1.4 ui-monospace,monospace}main{display:grid;grid-template-columns:repeat(auto-fill,240px);gap:12px;justify-content:center}
a{color:inherit;text-decoration:none}a:focus-visible,a:hover{outline:2px solid #eee;outline-offset:3px}figure{margin:0}.f{width:240px;height:180px;overflow:hidden;background:#fff}iframe{width:1200px;height:900px;border:0;transform:scale(.2);transform-origin:0 0;pointer-events:none}figcaption{padding:4px 0}
header{max-width:720px;margin:8px auto 24px;text-align:center}h1{margin:0 0 8px;font-size:22px}header p{margin:0}header a{text-decoration:underline}</style></head><body>
<header><h1>One app, ${looks.length} looks</h1><p>Every tile is the same small to-do app with another CSS file. Each look also has a DESIGN.md that a coding agent can follow. <a href="https://github.com/vanthienha199/one-app-100-looks">Get them on GitHub</a>.</p></header><main>
${looks.map(tile).join("\n")}
</main></body></html>
`);
const srv = createServer(async (q, s) => { try { const f = normalize(decodeURIComponent(new URL(q.url, "http://x").pathname)); const b = await readFile(join(root, f)); s.writeHead(200, { "content-type": types[extname(f)] || "text/plain" }); s.end(b); } catch { s.writeHead(404); s.end(); } }).listen(0);
await new Promise(r => srv.once("listening", r));
const b = await launch(), p = await b.newPage({ viewport: { width: 2552, height: 900 } });
await p.goto(`http://127.0.0.1:${srv.address().port}/wall.html`);
await p.evaluate(() => document.querySelectorAll("iframe").forEach(f => f.loading = "eager"));
await p.addStyleTag({ content: "header{display:none}" }); // the picture shows the tiles only
await p.waitForLoadState("networkidle"); await p.waitForTimeout(5000);
await mkdir(dirname(join(root, out)), { recursive: true });
await p.screenshot({ path: join(root, out), fullPage: true, ...(/\.jpe?g$/.test(out) && { quality: 85 }) }); await b.close(); srv.close();
console.log(out, looks.length, "looks");

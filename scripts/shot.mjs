// node scripts/shot.mjs seed-packet ferry-timetable   -> shots/<look>.png (1200x900) and shots/<look>-phone.png (390 wide), plus a small report
import { createServer } from "node:http"; import { readFile, mkdir } from "node:fs/promises"; import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("..", import.meta.url)); import pw from "playwright-core"; import { launch } from "./browser.mjs";
const types = { ".html": "text/html", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = createServer(async (q, s) => { try { const f = normalize(decodeURIComponent(new URL(q.url, "http://x").pathname)); const b = await readFile(join(root, f)); s.writeHead(200, { "content-type": types[extname(f)] || "text/plain" }); s.end(b); } catch { s.writeHead(404); s.end(); } }).listen(0);
await new Promise(r => srv.once("listening", r)); const base = `http://127.0.0.1:${srv.address().port}/app.html?look=`; await mkdir(join(root, "shots"), { recursive: true });
const b = await launch(); let bad = 0;
for (const look of process.argv.slice(2)) {
  for (const [name, w, h] of [["", 1200, 900], ["-phone", 390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto(base + look, { waitUntil: "networkidle" }).catch(() => {}); await p.waitForTimeout(300);
    const r = await p.evaluate(() => { const E = e => { const b = e.getBoundingClientRect(), c = getComputedStyle(e); return b.width > 0 && b.height > 0 && c.visibility !== "hidden" && +c.opacity > .05; };
      const wide = document.documentElement.scrollWidth - innerWidth, hiddenText = [...document.querySelectorAll(".task:not([hidden]) .text")].filter(e => !E(e)).length;
      const small = [...document.querySelectorAll(".task:not([hidden]) .check,.task:not([hidden]) .del,.add button,.filters button,.clear")].filter(e => { const b = e.getBoundingClientRect(); return b.width < 24 || b.height < 24; }).length;
      return { css: document.styleSheets.length, overflowX: Math.max(0, wide), hiddenText, smallTargets: small, height: document.documentElement.scrollHeight }; });
    if (r.overflowX > 1 || r.hiddenText || r.smallTargets) bad++;
    await p.screenshot({ path: join(root, "shots", look + name + ".png") }); console.log(look + name, JSON.stringify(r)); await p.close();
  }
}
await b.close(); srv.close(); process.exit(bad ? 1 : 0);

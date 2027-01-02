// looks/<name>/preview.jpg, the picture that a chat shows of a shared link: the app in that look, 1200x630 pixels, at most 90 KB. pages.mjs uses this file. It also knows whether assets/wall.jpg, the picture of the wall, is old
import { createHash } from "node:crypto"; import { existsSync, readFileSync, writeFileSync } from "node:fs"; import { join } from "node:path"; import { launch, serve } from "./browser.mjs"; import { read, root } from "./shared.mjs";
export const size = [1200, 630], most = 90000, average = 60000; // bytes of one picture, and of all pictures on average

const file = folder => join(root, "looks", folder, "preview.jpg");

// Each picture carries a comment that names what it was drawn from, so that an old picture is noticed.
const hash = text => createHash("sha256").update(text).digest("hex").slice(0, 16), mark = folder => "look.css " + hash(read(folder, "look.css"));
const sign = (jpg, text) => { const at = 4 + jpg.readUInt16BE(4), note = Buffer.from("\xff\xfe\0\0" + text, "latin1"); note.writeUInt16BE(note.length - 2, 2); return Buffer.concat([jpg.subarray(0, at), note, jpg.subarray(at)]); }; // behind the first segment of the file
function head(jpg) { // the segments of a JPEG file, up to the picture itself
  const h = {};
  for (let i = 2; jpg[i] === 0xff && jpg[i + 1] !== 0xda; i += 2 + jpg.readUInt16BE(i + 2)) {
    if (jpg[i + 1] === 0xfe) h.note = jpg.toString("latin1", i + 4, i + 2 + jpg.readUInt16BE(i + 2));
    if (jpg[i + 1] >= 0xc0 && jpg[i + 1] <= 0xc2) [h.high, h.wide] = [jpg.readUInt16BE(i + 5), jpg.readUInt16BE(i + 7)];
  }
  return h;
}

// the picture of the wall: it is old when the wall has other tiles, for example after a new look. A change of one look.css does not count, it is one small tile of many
const wall = join(root, "assets/wall.jpg"), tiles = () => "wall.html " + hash(readFileSync(join(root, "wall.html"), "utf8").split("<main>")[1]);
export const signWall = jpg => sign(jpg, tiles());
export const wallFault = () => !existsSync(wall) ? "assets/wall.jpg is missing. Run: node scripts/pages.mjs" : head(readFileSync(wall)).note !== tiles() ? "assets/wall.jpg does not show the tiles of wall.html. Run: node scripts/pages.mjs" : undefined;

// what is wrong with a preview: nothing, or one sentence. Needs no browser
export function fault(folder) {
  const name = `looks/${folder}/preview.jpg`, redo = `Run: npm run look -- ${folder}`;
  if (!existsSync(file(folder))) return `${name} is missing. ${redo}`;
  const jpg = readFileSync(file(folder)), { wide, high, note } = head(jpg);
  if (wide !== size[0] || high !== size[1]) return `${name} is ${wide}x${high} pixels and must be ${size.join("x")}. ${redo}`;
  if (jpg.length > most) return `${name} has ${jpg.length} bytes and may have ${most}. ${redo}`;
  if (note !== mark(folder)) return `${name} was drawn from an older look.css. ${redo}`;
}
export const weight = folders => folders.reduce((sum, f) => sum + (existsSync(file(f)) ? readFileSync(file(f)).length : 0), 0);

// The window for the picture is as wide as the words need: narrow enough that they stay large and the app fills the picture, wide enough for three tasks on unbroken lines.
// For these looks the eye chose better, mostly because the part that shows the object would be missing.
const chosen = { airmail: 1000, bingo: 1040, blueprint: 1160, "cafe-board": 920, "e-reader": 1120, "fax-page": 800, herbarium: 960, "led-ticker": 1000, "library-slip": 1000, oscilloscope: 1000, "pay-and-display": 1000, "playing-cards": 1160, quilt: 1080, "record-sleeve": 1120, "sealed-letter": 680, setlist: 1000, "seven-segment": 1000, "sewing-pattern": 1040, "sheet-music": 1040, "stamp-sheet": 880, "tea-tin": 840, "typewriter-page": 1040, "weather-map": 1040 };
const score = ({ over, px, tasks, lines, fill }, width) => over > 1 ? 0 : Math.min(1, px * size[0] / width / 23) * [.6, .8, .92, 1][Math.min(3, tasks)] * Math.min(1, fill / .9) ** .7 * (lines > 1.1 ? Math.max(.7, 1 - (lines - 1) * .14) : 1);
const measure = () => {
  const W = innerWidth, H = innerHeight, text = e => { const r = document.createRange(); r.selectNodeContents(e); return r; };
  const seen = r => r.width && r.height ? Math.max(0, Math.min(W, r.right) - Math.max(0, r.left)) * Math.max(0, Math.min(H, r.bottom) - Math.max(0, r.top)) / (r.width * r.height) : 0; // the part of a box that is in the picture
  const rows = [...document.querySelectorAll(".task")], words = rows.map(r => text(r.querySelector(".text"))), style = getComputedStyle(rows[0].querySelector(".text"));
  const parts = [...document.querySelectorAll(".page > *")].map(e => e.getBoundingClientRect()).filter(r => r.width && r.top < H);
  return { over: document.documentElement.scrollWidth - W, px: parseFloat(style.fontSize),
    tasks: Math.max(words.filter(r => seen(r.getBoundingClientRect()) > .98).length, Math.floor(rows.filter(r => seen(r.getBoundingClientRect()) > .6).length * .67)),
    lines: style.writingMode === "horizontal-tb" ? words.reduce((sum, r) => sum + new Set([...r.getClientRects()].map(q => Math.round(q.top))).size, 0) / words.length : 1,
    fill: parts.length ? (Math.min(W, Math.max(...parts.map(r => r.right))) - Math.max(0, Math.min(...parts.map(r => r.left)))) / W : 0 };
};

export async function draw(folders) {
  const srv = await serve(), b = await launch();
  const open = async (folder, width, deviceScaleFactor = 1) => {
    const p = await b.newPage({ viewport: { width, height: width * size[1] / size[0] }, deviceScaleFactor, reducedMotion: "reduce" });
    await p.goto(srv.base + "app.html?look=" + folder, { waitUntil: "networkidle" }).catch(() => {}); await p.evaluate(() => document.fonts.ready.then(() => 0)); await p.waitForTimeout(200);
    if (read(folder, "look.css").includes("fonts.googleapis.com") && !await p.evaluate(() => [...document.fonts].some(f => f.status === "loaded"))) throw new Error(`the fonts of ${folder} did not load. Is there a connection to fonts.googleapis.com?`);
    return p;
  };
  try {
    for (const folder of folders) {
      let width = chosen[folder], best = 0;
      if (!width) {
        const p = await open(folder, size[0]); await p.addStyleTag({ content: "*,*::before,*::after{transition:none!important}" });
        for (let w = size[0]; w >= 640; w -= 40) { await p.setViewportSize({ width: w, height: w * size[1] / size[0] }); await p.waitForTimeout(40); const s = +score(await p.evaluate(measure), w).toFixed(2); if (s > best) [best, width] = [s, w]; }
        await p.close();
      }
      const p = await open(folder, width || size[0], size[0] / (width || size[0])); let quality = 50, jpg = await p.screenshot({ type: "jpeg", quality });
      while (jpg.length > most - 100 && quality > 10) jpg = await p.screenshot({ type: "jpeg", quality: quality -= 5 }); // a busy pattern needs more bytes
      await p.close();
      jpg = sign(jpg, mark(folder)); writeFileSync(file(folder), jpg);
      console.log(`drew looks/${folder}/preview.jpg (window ${width}, quality ${quality}, ${jpg.length} bytes)`);
    }
  } finally { await b.close(); srv.close(); }
}

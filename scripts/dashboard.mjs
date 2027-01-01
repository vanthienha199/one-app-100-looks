// node scripts/dashboard.mjs   draws assets/dashboard.webp (one dashboard, six pages in a loop) and assets/dashboard-steps.png (the same six, still) from examples/dashboard
import { writeFileSync } from "node:fs"; import { join } from "node:path"; import { fileURLToPath } from "node:url"; import { launch } from "./browser.mjs";

const root = fileURLToPath(new URL("..", import.meta.url)), dir = join(root, "examples/dashboard");
const pages = [
  ["before.html", "Before", "an AI-looking dashboard"],
  ["unslopped.html", "Step 1", "cleaned with unslop"],
  ...["woodblock", "ferry-timetable", "blueprint", "split-flap"].map(look => [look + "/index.html", "Step 2", "pick a look: " + look]),
];
const credit = "Example page: heydamir/unslop, CC BY 4.0";
const W = 1200, H = 900, BAR = 67, HOLD = 1600, TICK = 40, WIPE = [112, 336, 656, 944, 1120, W], QUALITY = 0.9; // pixels and milliseconds; the next page is wiped in from the left in six steps

const b = await launch();
const shots = [];
for (const [file] of pages) {
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p.goto("file://" + join(dir, file), { waitUntil: "networkidle" }).catch(() => {});
  await p.evaluate(() => document.fonts.ready.then(() => 0)); await p.waitForTimeout(1000);
  shots.push("data:image/png;base64," + (await p.screenshot()).toString("base64")); await p.close();
}

const style = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&display=swap"><style>
*{box-sizing:border-box} body{margin:0;background:#1d1b19;color:#c9bda8;font:500 20px/1.3 "Bricolage Grotesque",sans-serif} img{display:block;width:100%}
b{margin-right:12px;font-weight:800;font-size:.9em;letter-spacing:.14em;text-transform:uppercase;color:#e9c873} small{font-size:17px}`;
const draw = async (html, width, height) => { // one picture of a small page with the labels
  const p = await b.newPage({ viewport: { width, height } });
  await p.setContent(style + html, { waitUntil: "networkidle" }); await p.evaluate(() => document.fonts.ready.then(() => 0));
  const png = await p.screenshot({ fullPage: true }); await p.close(); return png;
};

// the moving picture: a bar with the label and a line that shows how far the loop is, then the page
const full = [];
for (const [i, [, step, text]] of pages.entries()) full.push("data:image/png;base64," + (await draw(`
.bar{display:flex;align-items:center;justify-content:space-between;height:${BAR - 5}px;padding:0 24px;font-size:30px;color:#f6efe2} .bar small{color:#c9bda8}
.line{display:grid;grid-template-columns:repeat(${pages.length},1fr);gap:4px;height:5px} i{background:#4a443c} i:nth-child(${i + 1}){background:#e9c873}</style>
<div class="bar"><span><b>${step}</b>${text}</span><small>${credit}</small></div><div class="line">${"<i></i>".repeat(pages.length)}</div><img src="${shots[i]}" alt="">`, W, H)).toString("base64"));

const p = await b.newPage();
const webp = (src, x, w) => p.evaluate(async ([src, x, w, h, q]) => { // a strip of one picture as a still WebP
  const img = new Image(); img.src = src; await img.decode();
  const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d", { alpha: false }).drawImage(img, -x, 0);
  return c.toDataURL("image/webp", q).split(",")[1];
}, [src, x, w, H, QUALITY]).then(s => Buffer.from(s, "base64"));

// The WebP container: https://developers.google.com/speed/webp/docs/riff_container
const chunk = (id, ...parts) => { const d = Buffer.concat(parts), head = Buffer.alloc(8); head.write(id, "latin1"); head.writeUInt32LE(d.length, 4); return Buffer.concat([head, d, Buffer.alloc(d.length % 2)]); };
const u24 = (...n) => Buffer.from(n.flatMap(v => [v & 255, v >> 8 & 255, v >> 16 & 255]));
const data = file => { for (let i = 12; i < file.length;) { const end = i + 8 + file.readUInt32LE(i + 4) + file.readUInt32LE(i + 4) % 2; if (/^VP8[ L]$/.test(file.toString("latin1", i, i + 4))) return file.subarray(i, end); i = end; } throw new Error("no picture in this WebP"); };
const frame = async (src, x, w, ms) => chunk("ANMF", u24(x / 2, 0, w - 1, H - 1, ms), Buffer.from([2]), data(await webp(src, x, w))); // 2: draw over what is there

const frames = [await frame(full[0], 0, W, HOLD)];
for (const i of [...pages.keys()].slice(1).concat(0)) for (const [k, to] of WIPE.entries()) { // the last wipe brings back the first page
  const from = k ? WIPE[k - 1] : 0;
  frames.push(await frame(full[i], from, to - from, to === W && i ? HOLD : TICK));
}
const moving = chunk("RIFF", Buffer.from("WEBP"), chunk("VP8X", Buffer.from([2, 0, 0, 0]), u24(W - 1, H - 1)), chunk("ANIM", Buffer.from([255, 255, 255, 255, 0, 0])), ...frames);
writeFileSync(join(root, "assets/dashboard.webp"), moving);

// the still picture: before and step 1 on the left, the four looks on the right
const tile = ([, step, text], i) => `<figure><img src="${shots[i]}" alt=""><figcaption><b>${step}</b>${text}</figcaption></figure>`, tiles = pages.map(tile);
const still = await draw(`
body{padding:40px 40px 28px} main{display:grid;grid-template-columns:480px 1fr;gap:56px} section{display:grid;gap:24px} .looks{grid-template-columns:1fr 1fr;position:relative}
.looks::before{content:"";position:absolute;inset:0 auto 0 -29px;width:2px;background:#4a443c} figure{margin:0} img{border-radius:6px;border:1px solid #4a443c} figcaption{margin-top:12px;color:#f6efe2} p{margin:20px 0 0;text-align:right}</style>
<main><section>${tiles.slice(0, 2).join("")}</section><section class="looks">${tiles.slice(2).join("")}</section></main><p><small>${credit}</small></p>`, 1600, 400);
writeFileSync(join(root, "assets/dashboard-steps.png"), still);
await b.close();
console.log(`assets/dashboard.webp ${moving.length} bytes, ${frames.length} frames; assets/dashboard-steps.png ${still.length} bytes`);

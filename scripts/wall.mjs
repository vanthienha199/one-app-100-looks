// node scripts/wall.mjs             draws assets/wall.jpg, one picture of wall.html with every look. scripts/pages.mjs writes wall.html itself and runs this when the wall has other tiles
// node scripts/wall.mjs <file>      puts the picture into another file, .jpg or .png
import { mkdir, writeFile } from "node:fs/promises"; import { dirname, join } from "node:path"; import { launch, serve } from "./browser.mjs"; import { signWall } from "./preview.mjs"; import { folders, read, root } from "./shared.mjs";
const out = process.argv[2] || "assets/wall.jpg", jpg = /\.jpe?g$/.test(out), srv = await serve(), b = await launch();
try {
  const p = await b.newPage({ viewport: { width: 2552, height: 900 } });
  await p.goto(srv.base + "wall.html", { waitUntil: "domcontentloaded" });
  await p.addStyleTag({ content: "header{display:none}" }); // the picture shows the tiles only
  const ready = p.evaluate(async () => { // waits until every tile has its tasks and its fonts, and gives back the tiles that loaded a font
    const frames = [...document.querySelectorAll("iframe")], app = f => f.contentDocument, loaded = [];
    for (const f of frames) f.loading = "eager";
    for (const f of frames) {
      while (!(app(f)?.readyState === "complete" && app(f).querySelector(".task"))) await new Promise(r => setTimeout(r, 100));
      await app(f).fonts.ready; if ([...app(f).fonts].some(x => x.status === "loaded")) loaded.push(f.closest("a").id);
    }
    return loaded;
  });
  const late = new Promise((_, no) => setTimeout(no, 180000, new Error("the wall did not load in three minutes")).unref()), loaded = await Promise.race([ready, late]);
  const bare = folders.filter(n => read(n, "look.css").includes("fonts.googleapis.com") && !loaded.includes(n));
  if (bare.length) throw new Error(`the fonts of ${bare.join(", ")} did not load. Is there a connection to fonts.googleapis.com?`);
  await p.waitForTimeout(3000);
  const picture = await p.screenshot({ fullPage: true, timeout: 120000, ...(jpg && { type: "jpeg", quality: 85 }) });
  await mkdir(dirname(join(root, out)), { recursive: true }); await writeFile(join(root, out), jpg ? signWall(picture) : picture);
  console.log(`drew ${out} with ${folders.length} looks`);
} catch (e) { console.error(`wall: ${e.message}`); process.exitCode = 1; } finally { await b.close(); srv.close(); }

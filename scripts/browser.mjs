// What the scripts that draw have in common: a browser and a small file server.
import { createServer } from "node:http"; import { readFile } from "node:fs/promises"; import { existsSync, readdirSync } from "node:fs"; import { homedir } from "node:os"; import { extname, join, normalize } from "node:path"; import pw from "playwright-core";
import { root } from "./shared.mjs";

// CHROME=/path wins, then Playwright's headless shell on macOS, then installed Google Chrome
export function launch() {
  if (process.env.CHROME) return pw.chromium.launch({ executablePath: process.env.CHROME });
  const cache = join(homedir(), "Library/Caches/ms-playwright");
  const shell = existsSync(cache) && readdirSync(cache).find(d => d.startsWith("chromium_headless_shell"));
  if (shell) return pw.chromium.launch({ executablePath: join(cache, shell, readdirSync(join(cache, shell)).find(d => d.startsWith("chrome")), "chrome-headless-shell") });
  return pw.chromium.launch({ channel: "chrome" });
}

// serves the repository on a free port of this computer
export async function serve() {
  const types = { ".html": "text/html", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
  const srv = createServer(async (q, s) => { try { const f = normalize(decodeURIComponent(new URL(q.url, "http://x").pathname)); const b = await readFile(join(root, f)); s.writeHead(200, { "content-type": types[extname(f)] || "text/plain" }); s.end(b); } catch { s.writeHead(404); s.end(); } }).listen(0, "127.0.0.1");
  await new Promise(r => srv.once("listening", r));
  return { base: `http://127.0.0.1:${srv.address().port}/`, close: () => srv.close() };
}

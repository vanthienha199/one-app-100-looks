// The browser for the check and the wall picture: CHROME=/path wins, then Playwright's headless shell on macOS, then installed Google Chrome.
import { existsSync, readdirSync } from "node:fs"; import { homedir } from "node:os"; import { join } from "node:path"; import pw from "playwright-core";
export function launch() {
  if (process.env.CHROME) return pw.chromium.launch({ executablePath: process.env.CHROME });
  const cache = join(homedir(), "Library/Caches/ms-playwright");
  const shell = existsSync(cache) && readdirSync(cache).find(d => d.startsWith("chromium_headless_shell"));
  if (shell) return pw.chromium.launch({ executablePath: join(cache, shell, readdirSync(join(cache, shell)).find(d => d.startsWith("chrome")), "chrome-headless-shell") });
  return pw.chromium.launch({ channel: "chrome" });
}

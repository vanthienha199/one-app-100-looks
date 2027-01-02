// What several scripts need to know: where things are, which looks there are, and the texts that must be the same in every place.
import { existsSync, readdirSync, readFileSync } from "node:fs"; import { join } from "node:path"; import { fileURLToPath } from "node:url";
export const root = fileURLToPath(new URL("..", import.meta.url));
export const site = "https://vanthienha199.github.io/one-app-100-looks/", repo = "https://github.com/vanthienha199/one-app-100-looks";

// plain is the baseline, not a look
export const folders = readdirSync(join(root, "looks")).filter(n => n !== "plain" && existsSync(join(root, "looks", n, "DESIGN.md"))).sort();
export const read = (folder, file) => readFileSync(join(root, "looks", folder, file), "utf8");

// The prompt that a visitor copies on the page of a look. The README files have a longer one, which names three looks first and then says the same.
// Each of the last three sentences has a reason. In test runs without the first two an agent left out the names of columns, added words or changed the script of the page.
// The last one is there because both pages with a visible fault came from agents that had not seen their page: a star chart kept its stars empty after a tick, and a heading broke inside the word.
export const prompt = folder => `Download https://raw.githubusercontent.com/vanthienha199/one-app-100-looks/main/looks/${folder}/DESIGN.md into this project as DESIGN.md. If a DESIGN.md is already there, ask me first. Read the whole file, then restyle this app with it. Change how it looks, not what it does. Keep every word and number visible, also on a phone. Add no words, no numbers and no scripts. Then open it in a browser at 390 and 1200 pixels, press a few things and fix what looks wrong.`;

// the two ways to install the skill; README.md must show the same lines
export const install = {
  claude: ["/plugin marketplace add vanthienha199/one-app-100-looks", "/plugin install 100-looks@one-app-100-looks"],
  others: ["npx skills add vanthienha199/one-app-100-looks"],
};

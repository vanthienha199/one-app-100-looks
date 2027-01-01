# one-app-100-looks: 100 DESIGN.md looks for coding agents

**Your app is clean, but does it look like every other one? Pick one of 100 looks yourself, and your coding agent restyles your app with it.**

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/dashboard-steps.png">
  <img src="assets/dashboard.webp" alt="One dashboard, six pages in a loop. Before: purple gradients and emoji. Step 1, cleaned with unslop: a dark page with till receipts as bars. Step 2, four looks: a woodblock print, a ferry timetable, a blueprint and a split-flap board.">
</picture>
</p>

**Step 1 is [unslop](https://github.com/heydamir/unslop), another project by another author, Damir Sokolovsky.** If your page looks AI-made, use it first. It cleans the page up and finds one idea for it: here the seven days became till receipts.

**Step 2 is this repository, and it is optional.** It is for you if you want to choose the look yourself. A look brings its own colours and fonts.

<sub>One test on January 1, 2027, on unslop's own example dashboard. Coding agents (Claude Code with the Opus model) made the five new pages, one run for each page, and repaired them after a look at the pictures. Two judges, AI agents and not people, compared each look with the unslopped page. They were not told which was which, but a folder name could give it away. In all four pairs both picked the look as the page they would recognise again tomorrow. As the page to read their numbers on every day, both picked the unslopped page in three pairs and the look in one, the ferry timetable. The pages, the requests, the checks, all answers and the limits of this test are in [examples/dashboard](examples/dashboard).</sub>

**100 looks for your app. Each one is a DESIGN.md that a coding agent can follow.** One small to-do app is drawn 100 ways. Every look starts from a real everyday object, such as a ferry timetable, a seed packet or a card catalogue.

![The same to-do app changes its look again and again: a ticket roll, an airmail envelope, an almanac page, a bakery box and 96 more](assets/looks.webp)

The film, 25 seconds:

https://github.com/user-attachments/assets/0e02d1d1-515b-4486-be28-f727dc832cc6

If this is useful to you, a star helps other people find it.

## Give your app one of these looks

In Claude Code:

    /plugin marketplace add vanthienha199/one-app-100-looks
    /plugin install 100-looks@one-app-100-looks

For other coding agents that read skills:

    npx skills add vanthienha199/one-app-100-looks

Then ask in your own words, for example "restyle this page with the seed-packet look" or "this app looks generic, give it a look that fits a bakery". The skill names three looks that fit, or chooses one if you tell it to. Then it puts the `DESIGN.md` of that look into your project and styles the UI from it.

![Before and after: a plain HTML page with bakery orders, and the same page as a cake box tied with red and white twine](assets/skill-demo.png)

<sub>One real run on December 26, 2026, with Claude Code and the Sonnet model. The request was the sentence in the picture and did not name the skill. The agent named three looks, the answer was "The first one.", and 70 seconds after the request the page was done. Both pages, the look file and the agent's own report are in [examples/bakery](examples/bakery).</sub>

The looks are not copies of company websites. Each one is original and starts from an object. They were drawn with coding agents, then checked by the script below and by eye.

Without a skill, copy one file and ask your agent to follow it:

    cp looks/seed-packet/DESIGN.md /path/to/your-project/DESIGN.md

The file uses [Google's DESIGN.md format](https://github.com/google-labs-code/design.md): colours, type, spacing and components as data, then the rules in plain words. `look.css` is written for the markup in `app.html`, so it is a reference for other projects rather than a drop-in theme.

## See all 100

[Open the live wall](https://vanthienha199.github.io/one-app-100-looks/) and click a tile to use that look.

![All 100 looks of the to-do app, each shown as a small screenshot with its name](assets/wall.jpg)

## Try a look in the browser

Run this in the repository folder. It needs Python 3 and nothing else.

    python3 -m http.server 8000 --bind 127.0.0.1

Then open http://localhost:8000/app.html?look=seed-packet

Change the name after `look=` to any folder name in `looks/`. To see all of them live on one page, open http://localhost:8000/wall.html and click a tile.

Without `look=` the page loads `looks/plain`, the baseline: browser defaults with controls large enough to press. It is not counted among the 100. Many looks load fonts from Google Fonts, so offline they use fallback fonts.

## How a look is made

`app.html` never changes. A look is one folder:

    looks/<name>/look.css     the whole look, CSS only
    looks/<name>/DESIGN.md    the same look described for a coding agent

The rules are in [CONTRACT.md](CONTRACT.md). The plugin is the folder `plugins/100-looks/`, and that folder is all an install copies: Markdown files, a few pictures and no script. Its skill in `plugins/100-looks/skills/100-looks/` holds a copy of every `DESIGN.md` and a list of them. `node scripts/skill.mjs` writes it from `looks/`.

## Add a look

1. Pick a real object that is not in `looks/` yet.
2. Read [CONTRACT.md](CONTRACT.md), `app.html` and one finished look.
3. Write `looks/<your-name>/look.css` and `looks/<your-name>/DESIGN.md`. Names use lower case letters, digits and hyphens.
4. Check it, then look at the two pictures it writes to `shots/`.

        npm ci
        node scripts/shot.mjs <your-name>
        npx design.md lint looks/<your-name>/DESIGN.md
        node scripts/skill.mjs

To redraw the wall picture and `wall.html`, run `npm test` first and then `node scripts/wall.mjs assets/wall.jpg`. The count 100 is written by hand in this README, in the files of `plugins/100-looks/` and in `.claude-plugin/marketplace.json`. With a new look, change it in those places, or `npm test` stops and says so.

## How the check works

    npm ci
    npm test

It needs Node and Google Chrome (or Playwright's headless shell on macOS). Set `CHROME=/path/to/chrome` to choose a browser. GitHub Actions runs the same two commands on every push.

First it compares `plugins/100-looks/skills/100-looks/` with `looks/` and fails if they differ. Then, for every look, the check:

- requires both `look.css` and `DESIGN.md`
- opens the app at 1200x900 and at 390x844, and saves a screenshot of each
- fails on sideways scroll of more than 1 px, on task text that is not visible, or on a checkbox or button smaller than 24x24 px (the task checkboxes, the delete buttons, Add, the filters and Clear done)
- lints `DESIGN.md` and fails on lint errors; lint warnings are printed but do not fail

It does not check contrast on the rendered page, focus rings, reduced motion, or whether a look resembles another one. Those rules in CONTRACT.md are checked by eye.

## Licence

MIT. See [LICENSE](LICENSE).

The pages in `examples/dashboard` and the two pictures made from them, `assets/dashboard.webp` and `assets/dashboard-steps.png`, are not MIT. They come from unslop's example page by Damir Sokolovsky and are under CC BY 4.0. See [examples/dashboard/LICENSE.md](examples/dashboard/LICENSE.md).

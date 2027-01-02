# one-app-100-looks: 100 looks for coding agents, each one a DESIGN.md

**Your app is clean, but does it look like every other one? Pick one of 100 looks yourself, and your coding agent restyles your app with it.**

English | [简体中文](README.zh-CN.md) | [See all 100 looks](https://vanthienha199.github.io/one-app-100-looks/) | [Try it without installing anything](#try-it-without-installing-anything)

<p>
<a href="https://github.com/vanthienha199/one-app-100-looks/tree/main/examples/dashboard"><picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/dashboard-steps.png">
  <img src="assets/dashboard.webp" alt="One dashboard, six pages in a loop. Before: purple gradients and emoji. Step 1, cleaned with unslop: a dark page with till receipts as bars. Step 2, four looks: a woodblock print, a ferry timetable, a blueprint and a split-flap board.">
</picture></a>
</p>

**100 looks for your app. Each one is a DESIGN.md that a coding agent can follow.** Every look starts from a real object or an old screen, such as a ferry timetable, a seed packet or a teletext page. One small to-do app is drawn in all of them, and you can [see them on one page](https://vanthienha199.github.io/one-app-100-looks/). The file is in [Google's DESIGN.md format](https://github.com/google-labs-code/design.md): colours, type, spacing and components as data, then the rules in plain words.

The picture above shows one dashboard that gets a new look in two steps.

**Step 1 is [unslop](https://github.com/heydamir/unslop), another project by another author, Damir Sokolovsky.** If your page looks AI-made, use it first. It cleans the page up and finds one idea for it: here the seven days became till receipts.

**Step 2 is this repository, and it is optional.** It is for you if you want to choose the look yourself. A look brings its own colours and fonts. This was the request, and for the other three looks only the name changed:

> This dashboard is clean now, but it has no character. Restyle it with the woodblock look.

Five things were checked on all four pages:

1. Contrast: text has at least 4.5 to 1, large text 3 to 1.
2. Size: every button, link and field is at least 24 by 24 pixels.
3. Phone: at 390 pixels nothing scrolls sideways.
4. Keyboard: the Tab key shows a ring on every control.
5. Same page: all 58 words and numbers are there, none is new, and the script is unchanged.

<sub>One exception: on the phone, a few pixels of wood grain have 4.4 to 1. Agents made the pages (Claude Code, Opus model) from a longer brief and repaired them after a look at the pictures. Two AI judges would recognise every look again, but for reading numbers each day they preferred the page without a look in three of four pairs. All of it is in [examples/dashboard](examples/dashboard).</sub>

If this is useful to you, a star helps other people find it.

## Try it without installing anything

Open your coding agent in the folder of your app and paste this. It names three looks that fit and changes nothing until you choose one. The button in the corner of the box copies all of it.

```text
Read https://raw.githubusercontent.com/vanthienha199/one-app-100-looks/main/plugins/100-looks/skills/100-looks/INDEX.md,
a list of looks for apps.
Pick the three that fit this app best and show me each in one line,
with the address of its page: https://vanthienha199.github.io/one-app-100-looks/looks/<name>/.
Change nothing until I choose one.
Then download
https://raw.githubusercontent.com/vanthienha199/one-app-100-looks/main/looks/<name>/DESIGN.md
into this project as DESIGN.md. If a DESIGN.md is already there, ask me first.
Read the whole file, then restyle this app with it. Change how it looks, not what it does.
Keep every word and number visible, also on a phone. Add no words, no numbers and no scripts.
Then open it in a browser at 390 and 1200 pixels, press a few things and fix what looks wrong.
```

On January 1, 2027 this text was tried five times in Claude Code, on three pages and without its last line. In all five results every word was kept, none was added, the script was unchanged, and nothing scrolled sideways on a phone. Two of them had a small fault: in one the heading "Ticket" broke inside the word, and in the other a line of writing touched a dark bar. That is why the last line came in.

The button on a look's page copies a shorter prompt with the same last line. **If your agent asks whether it may start a browser, say yes.** In 13 runs with the prompt of the button, five agents could look at their page, and none of those five pages has such a fault. The other eight could not start a browser, and two of their pages had one that anybody would see. Look at the result yourself too, also on a phone.

[![The same React app four times: as it was built, as jam jars, as a station departure board and as a chart with gold stars](examples/habit-tracker/habit-tracker.jpg)](examples/habit-tracker)

The picture shows that React app before and after three of these runs. You can [use all four versions and read what changed](examples/habit-tracker).

## Install it as a skill

In Claude Code:

    /plugin marketplace add vanthienha199/one-app-100-looks
    /plugin install 100-looks@one-app-100-looks

For other coding agents that read skills:

    npx skills add vanthienha199/one-app-100-looks

Then ask in your own words, for example "restyle this page with the seed-packet look" or "this app looks generic, give it a look that fits a bakery". The skill also checks the five points above and repairs what fails, for at most three rounds.

[![Before and after: a plain HTML page with bakery orders, and the same page as a cake box tied with red and white twine](assets/skill-demo.png)](examples/bakery)

On January 1, 2027 the skill was tried three times on one page, the repair jobs of a bicycle shop:

- twice in Claude Code 2.1.358 with the model claude-sonnet-5-6, for the looks luggage-tag and carbon-copy
- once in Codex 0.160.1 with the model gpt-6.1-terra, for the look time-card

All three pages passed the five points, measured in a browser after each run. Three runs before them, with earlier drafts of the skill, had failed. What went wrong is written down in [examples/bike-shop](examples/bike-shop). Other agents were not tried. The picture above is an older run: [examples/bakery](examples/bakery).

## See all 100 looks

[Open the live wall](https://vanthienha199.github.io/one-app-100-looks/) and click a tile. You see the look at full size, with its name, a button that copies the prompt for your agent, and its DESIGN.md. The picture leads there too.

[![All 100 looks of the to-do app, each shown as a small screenshot with its name](assets/wall.jpg)](https://vanthienha199.github.io/one-app-100-looks/)

The same app in motion:

[![The same to-do app changes its look again and again: a ticket roll, an airmail envelope, an almanac page, a bakery box and more](assets/looks.webp)](https://vanthienha199.github.io/one-app-100-looks/)

The film has 25 seconds. The robot is only the opening title. After it the to-do app changes its look, and then one request restyles a page with bakery orders.

https://github.com/user-attachments/assets/0e02d1d1-515b-4486-be28-f727dc832cc6

## Questions

**Were the looks tested, or are they random?** They are not random, and they were not tested on users. Each one starts from a real object or an old screen and has to change layout, type and spacing. Coding agents drew them on the same app. A script opens each look at two sizes and fails it for sideways scroll, hidden text or small controls. Contrast and focus rings on the page were checked by eye. None is a copy of a company website.

**Does this replace a designer?** No. It takes a plain page to a decent starting point. What fits a brand is still a designer's call.

## Add a look

Pick a real object that is not in `looks/` yet, read [CONTRACT.md](CONTRACT.md) and write two files: `looks/<name>/look.css` and `looks/<name>/DESIGN.md`. Two lines do the rest. They need Node and Google Chrome:

    npm ci
    npm run look -- <name>

The second line checks the look and says in plain words what is wrong. When nothing is, it writes the page of the look, the wall with its picture and the copy in the skill, counts the looks, and changes the number in the README files, the docs and the skill. The method behind a look, also for your own app, is in [docs/how-a-look-is-made.md](docs/how-a-look-is-made.md). If you want to show this project to others, [docs/share.md](docs/share.md) has pictures and facts to copy.

## Licence

MIT. See [LICENSE](LICENSE).

The pages in `examples/dashboard` and the two pictures made from them, `assets/dashboard.webp` and `assets/dashboard-steps.png`, are not MIT. They come from unslop's example page by Damir Sokolovsky and are under CC BY 4.0. See [examples/dashboard/LICENSE.md](examples/dashboard/LICENSE.md).

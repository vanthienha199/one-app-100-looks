# A React app with three screens

Claude Code built this habit tracker from one request:

> Build a small habit tracker with React, TypeScript, Vite and Tailwind CSS. Three screens: Today, Week and Settings. Put in some sample habits, save everything in the browser, and make it look modern and clean. When you are done, run the build.

Then three fresh copies of it got one prompt each, the one that the button on a look's page copies. Nothing was changed by hand.

![The same habit tracker four times: as it was built, as jam jars, as a station departure board and as a chart with gold stars](habit-tracker.jpg)

You can use all four: [before](https://vanthienha199.github.io/one-app-100-looks/examples/habit-tracker/before/), [jam-jar](https://vanthienha199.github.io/one-app-100-looks/examples/habit-tracker/jam-jar/), [split-flap](https://vanthienha199.github.io/one-app-100-looks/examples/habit-tracker/split-flap/) and [gold-stars](https://vanthienha199.github.io/one-app-100-looks/examples/habit-tracker/gold-stars/). They share one list in your browser, so a habit that you tick in one is ticked in the others too.

| | jam-jar | split-flap | gold-stars |
|---|---|---|---|
| Time of the run | 4 min 59 s | 5 min 3 s | 4 min 54 s |
| Characters on the three screens, before and after | 813 and 813 | 813 and 813 | 813 and 813 |
| Steps that still work | 23 of 23 | 23 of 23 | 23 of 23 |
| What changed | [jam-jar.diff](jam-jar.diff) | [split-flap.diff](split-flap.diff) | [gold-stars.diff](gold-stars.diff) |

The characters were counted in a browser at 1200 and at 390 pixels, without the spaces, and every sentence was still there. The 23 steps are what a person does in the app: tick a habit and reload, mark a past day, try a day to come, add, rename and delete a habit, start the week on Sunday, switch to the dark theme, export, restore the samples and clear everything.

The runs were made on January 1, 2027 with Claude Code 2.1.358 and the model claude-sonnet-5-6.

## What went wrong first

Seven earlier runs had a shorter prompt, without its last sentence. Two of the pages had a fault that anybody would see. In this app the gold stars stayed empty after a habit was ticked. On the page of the [bike shop](../bike-shop/) the heading TICKET broke into TICKE and T.

Both came from an agent that was not allowed to start a browser. Each of them wrote at the end that it had not seen its page.

So the prompt now ends with this sentence: "Then open it in a browser at 390 and 1200 pixels, press a few things and fix what looks wrong." We made six runs with it, the three above and three more, and neither fault came back. But the sentence helps only when the agent may look. In two of the six it was again not allowed to.

| | Runs | Pages with such a fault |
|---|---|---|
| The agent looked at its page | 5 | 0 |
| The agent could not start a browser | 8 | 2 |

The three agents above found and repaired things of their own. Dates spilled over the points of their stars, a tick was too big for its box, and the word SETTINGS broke before its last letter.

**So say yes when your agent asks to start a browser.** These are few runs, so look at your own app too before you keep the result.

## What to expect

- The looks have no dark theme, and this app has one. Two agents made a night version themselves. The departure board stays black, and the theme changes only the wall behind it.
- Each agent added font packages to `package.json`, so that the app does not load fonts from another site.
- Long names wrap now or are written smaller. Before, they were cut off with three dots.
- Not tried yet: bigger apps, component libraries, other agents, Safari and a real phone.

## The files

- `app` is the app as it was built, ready for `npm install` and `npm run dev`.
- `before`, `jam-jar`, `split-flap` and `gold-stars` are the built pages. They were built with `npx vite build --base=./`, so that they work in a subfolder.
- `licences` holds the licences of the font files in the built pages.

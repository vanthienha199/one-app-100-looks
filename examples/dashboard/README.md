# First unslop, then a look: one test on one dashboard

The same dashboard in six pages: as it was, after one run of the unslop skill, and after one run each with four looks of the 100-looks skill. This folder holds the pages, the requests, the checks and what two judges answered, also where they liked the page without a look better.

| Page | What it is | Live |
|---|---|---|
| `before.html` | The start: the example dashboard of [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, unchanged, from commit [86c7e48](https://github.com/heydamir/unslop/blob/86c7e48a902b3ebab404a79489efdf16ae068773/examples/dashboard.html) | [before](https://vanthienha199.github.io/one-app-100-looks/examples/dashboard/before.html) |
| `unslopped.html` | Step 1: cleaned with the unslop skill of the same commit | [unslopped](https://vanthienha199.github.io/one-app-100-looks/examples/dashboard/unslopped.html) |
| `woodblock/` | Step 2: the woodblock look | [woodblock](https://vanthienha199.github.io/one-app-100-looks/examples/dashboard/woodblock/) |
| `ferry-timetable/` | Step 2: the ferry-timetable look | [ferry-timetable](https://vanthienha199.github.io/one-app-100-looks/examples/dashboard/ferry-timetable/) |
| `blueprint/` | Step 2: the blueprint look | [blueprint](https://vanthienha199.github.io/one-app-100-looks/examples/dashboard/blueprint/) |
| `split-flap/` | Step 2: the split-flap look | [split-flap](https://vanthienha199.github.io/one-app-100-looks/examples/dashboard/split-flap/) |

In each look folder `DESIGN.md` is the look file, an unchanged copy, and `agent-report.md` is what the agent wrote, word for word. The reports call the unslopped page `step1_unslop/index.html`.

unslop is another project by another author. `unslopped.html` is one run of ours and not the author's work. The author's own finished version of this page is [in the unslop repository](https://github.com/heydamir/unslop/blob/86c7e48a902b3ebab404a79489efdf16ae068773/skills/unslop/references/refs/unslop-dashboard-after.webp).

## Who did what

- Date: January 1, 2027.
- Coding agents made all five new pages: Claude Code 2.1.358 with the Opus model (claude-opus-5-6). One agent did the unslop run. Two others did two looks each and started every look again from `unslopped.html`.
- One run for each page. The agents looked at pictures of their pages and repaired what they saw, in four or five rounds for each page.
- Afterwards another agent, which had made none of the pages, checked all five. It moved the letters in the seal of the woodblock page up by 3 pixels.
- The four looks were named before the first run. All four are here.
- Time, with the checks and repairs: 30 minutes for the unslop page, 43 minutes for woodblock and ferry-timetable together, 36 minutes for blueprint and split-flap together.

## The requests

- Step 1: "Unslop this dashboard."
- Step 2: "This dashboard is clean now, but it has no character. Restyle it with the woodblock look." For the other looks only the name changed.

The second sentence was written before there was an unslopped page, and it is not fair to that page. unslop had found an idea for it: the seven days are till receipts.

Each request stood in a longer brief for this test. The brief asked for one self-contained page that works at 1440 and at 390 pixels wide, and for a look at the pictures. In step 1 it said: "Do a good, fair job: this page is the opponent in a later comparison, and a weak one would make the test worthless." In step 2 it asked to keep every word, number, button and link, and it said: "A recoloured dashboard is a fail; somebody must be able to name the object." The short request alone may give a plainer page.

unslop also edits words, and that is part of its job. "Welcome back, Damir!" became "This month", "+12%!!" became "+12% vs last month", and the emoji and two badges went. No amount changed. Step 2 changed no word.

The looks bring their own colours and fonts. None of the four kept the orange or the green of the unslopped page.

## Checks

A script opened the five new pages at 1440 and at 390 pixels wide:

- Nothing scrolls sideways, no text is cut off or covered, and no button, link or field is smaller than 24 by 24 pixels.
- All 58 words and numbers of the unslopped page are in all four looks, and none was added.
- No text on a plain ground has less contrast than 4.5 to 1, or 3 to 1 for large text.
- Where text lies on a drawing, the script cannot measure the contrast. In blueprint the agents found 4.8 to 1 or more. In woodblock the wood grain runs behind the words, and the agent that made the page found a few pixels with 4.4 to 1 beside small words on the phone, a little under the limit of 4.5.

Later that day a second script walked through the four looks with the Tab key. On the wide woodblock page it saw no focus ring on the six navigation links. The rule was there, but the torn edge of the links (`clip-path`) cut the ring away, and the report of the agent that made the page says "8 of 8". One selector was changed, and now every control of the four pages shows its ring. In woodblock and ferry-timetable the search field comes after the navigation, also for the keyboard. On the unslopped page it came before it.

What stays weak or open is at the end of each `agent-report.md`. Two things to know: split-flap rounds its bars to whole flaps, and blueprint and split-flap show 1.2k as 1.2K, because these looks write in capitals.

Not checked: Safari, Firefox, a real phone, a screen reader, the reduced motion setting, and the pages without their web fonts. The other order, a look first and unslop after it, was not tried.

## The judges

Two judges compared each look with the unslopped page, as pictures called a and b. They were not told which was which. The judges were AI agents on the same model as the makers, not people. One was asked to answer as a product designer, the other as the owner of a small company who opens the page every morning.

| Look | Which would you recognise again tomorrow? | Which looks like the page an AI tool makes by default? | Which would you rather read your numbers on each day? | Readable |
|---|---|---|---|---|
| woodblock | the look, both judges | unslopped, both | **unslopped, both** | both pages |
| ferry-timetable | the look, both judges | unslopped, both | the look, both | both pages |
| blueprint | the look, both judges | unslopped, both | **unslopped, both** | both pages |
| split-flap | the look, both judges | unslopped, both | **unslopped, both**, a close call | both pages |

The rule was fixed before the first run. A look passes when the checks find it usable, both judges would recognise it again, neither names it alone as the AI default, and both can read it. If fewer than three of the four had passed, this repository would not speak of a second step after unslop. All four passed.

What speaks against the looks:

- For reading numbers every day both judges took the unslopped page over three of the four looks. In their words, in woodblock "wood grain runs behind the text", in blueprint the doors and measuring lines "look as important as the data", and in split-flap "every letter is cut by a line".
- Both called the till receipts of the unslopped page "a real idea".
- The test was not fully blind. The folder name of the pictures had the word unslop in it, and design notes with a list of signs of an AI look were loaded in the background of every agent, the judges included. The unslopped page was the same in all four pairs, so the answers in the third column are one opinion of each judge and not four.
- A public counter does not support that column. [Design Slop Cop](https://github.com/AdrianKrebs/design-slop-cop), run on the same day at commit e2fab6c, looks for 14 patterns of AI-made pages. It found 3 on the page before, 1 on the unslopped page, and on the looks 0 (woodblock), 1 (split-flap), 2 (blueprint) and 3 (ferry-timetable). So this test does not show that a look makes a page less AI-like.

All answers, word for word, are in [judges.md](judges.md).

This is one test on one page. Another run can come out differently.

## Licence

The six pages are under CC BY 4.0, because they come from unslop's example page. The credit, the changes and the licence of the icons are in [LICENSE.md](LICENSE.md).

`node scripts/dashboard.mjs` draws `assets/dashboard.webp` and `assets/dashboard-steps.png` from the six pages.

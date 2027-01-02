# One run with the check and repair step

`before.html` is a plain page with the repair jobs of a bicycle shop. It was written for this test and has four faults on purpose: pale small print, tiny controls, a table that is too wide for a phone, and no focus ring. `after.html` is what a coding agent made of it with the 100-looks skill. `DESIGN.md` is the look file that the agent put into the project. `agent-report.md` is what the agent wrote, word for word.

![The repair page before and after: a plain table, and the same jobs as paper tags on a brass rail](before-after.png)

- Date: January 1, 2027
- Agent: Claude Code 2.1.358 with the Sonnet model (claude-sonnet-5-6). The skill sat in `.claude/skills/100-looks` of the test folder, and the agent had a browser tool. The request did not name the skill.
- Request: "This page looks generic. Give it a look that fits a bike repair shop."
- After 14 seconds the agent named three looks: Carbon Copy, Time Card and Coat Check. It had changed nothing yet.
- Answer: "Let's take the luggage-tag look instead."
- 108 seconds later the page was done. In that time the agent opened it at 1200 and at 390 pixels, moved the hole of the large tag, which was cut in half, and looked again.
- Then it offered a picture. The answer was "Yes, make the picture, but without the line." The picture above is the one it made.

Both pages were measured afterwards with a browser script that the agent did not know, at 1200 and at 390 pixels wide:

| Point | before.html | after.html |
|---|---|---|
| Least contrast of a text | 2.3 to 1 | 4.6 to 1 |
| Controls smaller than 24 by 24 pixels | 12 of 12 | none |
| Sideways scroll at 390 pixels | 650 pixels | none |
| Controls that show a ring when you press Tab | none | 12 of 12 |
| Words, labels, order of the controls, script | | the same |

Taking in a bike, ticking it and sorting gave the same results in both pages. Not checked: Safari, Firefox, a real phone and a screen reader.

One weak point: tags need more room than table rows, so you see fewer jobs at once. If you compare many rows, a look that keeps the table fits better, for example `carbon-copy`.

## The other runs on this page

| Run | Look | The five points |
|---|---|---|
| Claude Code, same version, no browser tool | carbon-copy | passed |
| Codex 0.160.1, model gpt-6.1-terra, no browser tool | time-card, chosen by the agent | passed |
| Claude Code without the skill, with the prompt from the main README | carbon-copy | passed |
| The same prompt again | time-card | passed, but the heading "Ticket" breaks inside the word on the wide page |

The first drafts of the skill text did not pass. Claude Code changed the script of the page to draw an ornament. Codex added 16 words, and in its second run it set two labels beside the wrong field. The skill now forbids all three. Its advice on `clip-path`, in the point about the focus ring, and a few words of its description are newer than these runs.

The last line of that prompt comes from runs that went wrong. Without it, carbon-copy lost the names of its columns on the phone, and on the bakery page the agent added a made-up slip number, "No 0417", as an ornament. With it nothing was lost and nothing was added: twice here, once on the bakery page and twice on a third page. The prompt has no check step, so a fault like the broken heading can stay.

Another run can choose another look or lay the page out differently. These are single runs, kept as they came out.

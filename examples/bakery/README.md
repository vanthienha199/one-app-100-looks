# One real run of the skill

`before.html` is a plain page with a list of bakery orders. `after.html` is what a coding agent made of it with the 100-looks skill. `DESIGN.md` is the look file that the agent put into the project. `agent-report.md` is what the agent wrote, word for word.

- Date: December 26, 2026
- Agent: Claude Code 2.1.358 with the Sonnet model. The skill sat in `.claude/skills/100-looks` of the test folder. The request did not name the skill.
- Request: "This page looks generic. Give it a look that fits a small bakery."
- After 13 seconds the agent named three looks that fit: Bakery Box, Cafe Board and Guest Check. It had changed nothing yet.
- Answer: "The first one."
- 57 seconds later the page was restyled. Together that is 70 seconds and two messages.

Checked after the run:

- `DESIGN.md` is an unchanged copy of the bakery-box look file.
- The script of the page did not change. The part between the script tags is the same in both pages.
- At 1200 and at 390 pixels wide nothing scrolls sideways, and no button or checkbox is smaller than 24 by 24 pixels.

Another run can choose another look or lay the page out differently. This is one run, kept as it came out.

`node scripts/demo.mjs` draws `assets/skill-demo.png` from the two pages.

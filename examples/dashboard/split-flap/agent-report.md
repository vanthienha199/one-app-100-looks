# Report: split-flap

Request, word for word: "This dashboard is clean now, but it has no character. Restyle it with the split-flap look."

Look used: Split-flap, from the 100-looks skill. The look file is `DESIGN.md` in this folder, unchanged. The page is `index.html`.

## What was changed

- **The page** is one black housing on two steel rods in front of the wall of a station hall.
- **The name of the board** is "This month", on ten large flaps, two lines of five on a phone. EmberAI, Overview and Damir stand on small flaps. The clock is an ornament and does not tell the time.
- **Paid this month, Overdue and Revenue** are departures. Each row starts with its amount in yellow, and flaps without a character stay blank. "Paid" stands on a yellow status flap.
- **The revenue chart** is seven rows led by the day in yellow. Each day turns over as many flaps as its revenue needs, so the upright bars became lying ones. The best day is yellow, the other days are grey.
- **Navigation** is six tabs, and the page you are on is the yellow one. The search is the entry slot beside them.
- **The plan list** is five rows with the number of customers in yellow.
- Left out: the icons of the navigation, the plans, the search and the person. The logo, the bell and the menu icon stayed.
- On loading, each row tips down once, 120ms, 16ms apart. The rule is switched off for people who ask for reduced motion.
- Order: Plans moved from the side column to the end of the board.

Kept: every word and number, 6 links, 2 buttons, the search field, the headings, the labels for screen readers and the page script. Capitals come from the stylesheet, so "1.2k" shows as "1.2K".

## Where this page leaves the look file

- The bars are rounded to whole flaps. On the desktop a full line is 26 flaps and the largest error is a third of a flap, 1.3% of the scale. On a 390px phone it is 21 flaps and 2.1%. The order of the days stays right.
- The file has no chart. The grey of the six other days is its dim text colour, used here as a flap colour.
- The amounts are 50px on the desktop. The file gives that size for the title on a phone.
- The tracking is rounded so that every flap is a whole number of pixels: 0.30 to 0.34em in place of 0.32em.
- The yellow status flap shows the word "Paid" and not a tick.
- I also read the look's sample stylesheet and picture in the skill's repo as an example, as SKILL.md suggests. The way the flaps are tiled, the tipping rows and the shadow of the housing follow it.

## Checks that were run

- Same words: 58 in the clean page, none missing, none new.
- At 1440 and 390 pixels: nothing scrolls sideways, no cut or overlapping text, no target under 24px, no page errors. The contrast of every text was measured, none is low.
- Focus ring: seen on every control, on a test copy with all rings switched on.
- Other widths from 360 to 1920 pixels, and the open menu, on test sheets: nothing scrolls sideways.
- Links, labels, ids, headings and script compared with the clean page: the same.
- Colours: all from the look file. Pure white is the focus ring and the 4% lighter upper half of each flap, both named in the file in words.
- Lint of the look file with the package in the skill's repo: no errors, no warnings.

Four looks at the page.

## Checks that were not run

- Safari, Firefox and a real phone.
- A screen reader, and a walk through the page by keyboard.
- Reduced motion, and the page without the Google fonts.

## What stays weak

- "This month" is larger than any figure. The look file asks for the name of the board to be the largest thing on it.
- Spaced capitals with a hinge line through them read more slowly than the clean page, most of all the 12px flaps on a phone.
- The outline of the search slot is faint, 1.8 to 1. The file has no lighter line colour.

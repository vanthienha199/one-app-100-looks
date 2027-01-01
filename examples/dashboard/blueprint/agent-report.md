# Report: blueprint

Request, word for word: "This dashboard is clean now, but it has no character. Restyle it with the blueprint look."

Look used: Blueprint, from the 100-looks skill. The look file is `DESIGN.md` in this folder, unchanged. The page is `index.html`.

## What was changed

- **The page** is one drawing sheet: blue ground, 20px grid, a frame line, lying on a dark desk.
- **All data** is one building. The rooms share walls, there are no gaps and no shadows between them.
- **Revenue** is the top wing. Seven rooms stand side by side and each is as deep as its day, so the outer wall is the chart. The values are those of the clean page. The day names sit on a chain of dimension lines.
- **Paid this month and Overdue** are two rooms. The paid room is hatched and marked "Paid" in amber, the way the look file marks a built room. Overdue has an open survey target.
- **The change against last month** sits on a dimension line. The amber part is to scale: 12 of 112 parts, 4.2 of 104.2, and a broken line for the 3 of 10 that are gone. On a phone the broken part is left out, the line is too short there.
- **The five plans** are rooms, with the number of customers on the dimension line. Together with the two figures they give the look file's 2, 3, 2 pattern.
- **Navigation** is one wall with six doors. The open door is the page you are on. A door also opens under the pointer.
- **Title block**, bottom right, first on a phone: EmberAI, This month, Overview, Damir.
- The doors replace the six navigation icons. The plan icons stayed.
- Order: Revenue now comes before Paid and Overdue, and Plans moved from the side column into the building.

Kept: every word and number, 6 links, 2 buttons, the search field, the headings, the labels for screen readers and the page script. Capitals come from the stylesheet, so "1.2k" shows as "1.2K".

## Where this page leaves the look file

- The name of the paid room is not struck through. A struck amount would read as cancelled.
- The windows in the outer walls are an addition.
- The rows of the navigation are 52px high, not 36px, so that a full door fits.
- The figures in the two small rooms are 34px on phones and in windows 901 to 1060px wide. The file has no such size.
- The file says nothing about charts, doors as navigation or phone sizes. Those parts are derived from its rooms.
- I also read the look's sample stylesheet and picture in the skill's repo as an example, as SKILL.md suggests. The hatching, the grid, the sheet shadow and the survey target follow it.

## Checks that were run

- Same words: 58 in the clean page, none missing, none new.
- At 1440 and 390 pixels: nothing scrolls sideways, no cut or overlapping text, no target under 24px, no page errors, no low contrast.
- 8 texts on the desktop and 7 on the phone stand on the grid or on a layered ground, where the checker cannot measure. Worked out by hand, the lowest is 4.8 to 1.
- Focus ring: seen on every control, on a test copy with all rings switched on.
- Other widths from 360 to 1920 pixels, and the open menu, on test sheets: nothing scrolls sideways.
- Links, labels, ids, headings and script compared with the clean page: the same.
- Colours: all from the look file, apart from the black shadow of the sheet on the desk.
- Lint of the look file with the package in the skill's repo: no errors, no warnings.

Five looks at the page. After the fifth I added one rule for windows 901 to 1060px wide, where the paid figure was cut. It was checked on a test sheet only. It does not apply at 1440 or 390.

## Checks that were not run

- Safari, Firefox and a real phone.
- A screen reader, and a walk through the page by keyboard.
- Reduced motion, and the page without the Google fonts.

## What stays weak

- On a wide screen "This month" is at the bottom right, far from the figures. The look file asks for that.
- The right column has an empty area between the navigation and the title block.
- All three figures have the same size, so Revenue leads by its place and not by its size.

# Ferry Timetable on the EmberAI dashboard

**The request:** "This dashboard is clean now, but it has no character. Restyle it with the ferry-timetable look."

**The look:** Ferry Timetable (`ferry-timetable`) from the 100-looks skill. The look file is `DESIGN.md` in this folder, an unchanged copy.

**Worked from:** `step1_unslop/index.html`, SKILL.md, INDEX.md and the look file. I did not open the pictures or the `look.css` of the repo.

## What was changed

- **Page:** one cream timetable sheet on a grey-blue surface, with a navy masthead that ends in a row of scallops.
- **Masthead:** "This month" is the title. "Overview" is in the small paper box that holds the weekday in the look file. "EmberAI" has a ship's flag and the notification button is a ship's bell.
- **Two figures:** the two piers of a crossing. The line between them has ten parts: three solid ones behind the ferry for "3 fewer", seven dashes ahead of it for the 7 overdue.
- **Revenue chart:** seven columns of the table. The water in each column stands as high as the revenue of that day, from one zero line. Thursday is solid ink with a ferry on it. "Best day" is a row name in the left gutter with the red dagger.
- **Navigation:** six joined tabs standing on the top rule of the table. The current page is solid ink.
- **Plans:** the next band of columns in the same table. The customers are set like departure times.
- **Search:** the strip under the table, with a tinted label cell.
- **Drawings:** ferry, waves, piers, flag and bell are new, in CSS and inline SVG. The old icons are gone.

Every word, number, link, button, heading and screen reader label was kept, and so was the script.

## Checks that were run

| Check | Result |
|---|---|
| Page checker, 1440 by 1000 and 390 wide, five rounds | Last round clean: no sideways scrolling, low contrast, cut text, overlaps, controls under 24 by 24 or page errors |
| Same words as the clean page | 58 words and numbers, none missing, none new |
| Same headings, links, buttons, field and labels | 18 of 18, same script |
| Focus ring on every control | 8 of 8 on desktop. On the phone 2 of 2 with the menu closed, 9 of 9 with it open |
| Menu, Escape, Ctrl+K | Work as before, tested by a script in a copy of the page |
| 14 widths from 1440 down to 320, in test copies | No sideways scrolling |
| Lint of `DESIGN.md` | 0 errors, 0 warnings. This project does not have the package, so I used the copy installed in the one-app-100-looks repo. Nothing was downloaded |

## Checks that were not run

- Tab presses by hand (the focus was set by a script)
- A screen reader
- Safari, Firefox and a real phone
- The reduced motion setting
- The page without its web fonts

## Where the page departs from the look file

- The main number, the revenue, stands above the table as its caption and not on the masthead, because it belongs to the chart.
- The seven days stay side by side on tablets and phones, where the file has 4 and 2 columns. They are a chart and have to be compared. The plans are in 5 columns on tablets and 2 on phones.
- The title and the revenue amount shrink on narrow screens. The search text is 16px on phones, as on the clean page. The file has 15px.
- There is no hatching, no strike and no footnote row. Nothing on this page is finished or needs a note.
- The pier sign repeats the word "Paid", and on phones the row names "Plans" and "Customers" are printed again for each band. These repeats are hidden from screen readers in the code.
- Paddings and gaps use the steps of the file and their sums. The measures inside the drawings, and offsets of 1 to 3px, are mine.

## Good to know

- The clean page was dark and had green for good changes. This look is light and has no green.
- Tab reaches the search field after the navigation, because it now stands below it.
- The water levels follow the numbers in the markup, as the bars did. The ten parts of the crossing, the height of "Best day" and its dashed line are set by hand for the present numbers.

## Open

1. If a phone user scrolls down and then opens the menu, it opens at the top of the page, out of sight. The clean page does the same. I left it, because the skill says to change the look and not the behaviour.

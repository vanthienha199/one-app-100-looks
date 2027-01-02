---
name: "100-looks"
description: "Give an app or web page a complete, distinct look instead of the default one. Holds 100 looks, each a full DESIGN.md (colours, type, spacing, components, rules) drawn from a real object or an old screen, such as a ferry timetable, a seed packet or a teletext page. Use it when the user asks to design, style, restyle or theme a UI, asks for a look, a visual style or a DESIGN.md, or says the app looks generic or AI-made."
---

# 100 looks

This skill holds 100 looks. A look is one design system in a single file: tokens for colours, type, spacing, corners and components at the top, then the rules in plain words. Every file follows Google's DESIGN.md format.

Files next to this one:

- `INDEX.md`: one row for each look, with its folder name, what it is, its first colours and its fonts.
- `looks/<folder>.md`: the full DESIGN.md of one look.

## Steps

1. Read `INDEX.md`.
2. Choose the look.
   - If the user named one, use it. Match by folder or by name.
   - If the user described a mood, a subject or colours, pick the three rows that fit best. If you can ask the user, name the three in one line each, with the address where they can see it (https://vanthienha199.github.io/one-app-100-looks/looks/<folder>/), and wait for their choice. If you cannot ask, or the user said not to ask, use the best fit and say which one it is.
   - If the user gave no hint, look at what the app is for and choose a look whose object suits it. Do not always take the first rows of the list.
3. Read `looks/<folder>.md` in full.
4. Put that file into the project as `DESIGN.md` at the project root, unchanged. If a `DESIGN.md` is already there, ask before you replace it, or save the new one as `DESIGN.<folder>.md`. The file you saved here is "the look file" in the steps below.
5. If the user only asked for the file, stop here and tell them where it is. Otherwise build or restyle the UI from the look file. First note the words, controls and scripts of the page as it is, because step 6 compares with them. If you can already take pictures of the page, take one now.
   - Turn the colour, type, spacing and corner tokens into CSS custom properties, or into the theme file of the project's framework, with the same names. Use only these values.
   - Style each part of the UI from the matching entry under `components`. Where the app has a part that the file does not name, derive it from the nearest component and from the written rules.
   - Treat the written sections (layout, shapes, do and do not) as rules.
   - Ornaments come from CSS, carry no words and stay hidden from screen readers. Do not add or change a script for them: leave out an ornament that needs one.
   - Before you lay a form out as a grid, put each label and its field into one wrapper. Otherwise the grid can set a label beside the wrong field.
   - Fonts: load the families that the file names, in the way the project already loads fonts, and keep a fallback of the same kind (serif, sans or mono).
   - The descriptions speak of a to-do app, because every look was first drawn on one. Carry the idea over to the user's app: a row of the list becomes a row of their data, the field for a new task becomes their main input, the counter becomes their main number. A number that stands in a sentence stays in it, with its full stop beside it.
6. Check the five points below, repair what failed, then check all five again, because a repair can break another point. Go on until all five pass, for at most three rounds. Use what you already have: the numbers in the look file, the page's own CSS and, if there is one, a browser tool at 1200 and at 390 pixels wide.
   - **Contrast:** text has at least 4.5 to 1 against the ground behind it, large text (24 pixels, or 19 in bold) 3 to 1. The pairs of `textColor` and `backgroundColor` under `components` already have 4.5 (only `tractor-strip` in dot-matrix has less, it holds no text). Work out every other pair from its two hex values, also for placeholders, small print, finished rows, faded text and text on a pattern.
   - **Size:** every button, checkbox, field and link outside running text is at least 24 by 24 CSS pixels. Add up width, height and padding in the CSS, also for the small icon buttons the page had before.
   - **Phone:** at 390 pixels the page does not scroll sideways. Look for fixed widths, `nowrap`, long words and tables. Turn the rows of a wide table into blocks that keep the names of the columns. Only if that cannot work, let the table scroll in a frame of its own.
   - **Focus:** every control shows a ring when the keyboard reaches it, at least 3 to 1 against its ground. Look for `outline: none`, for real checkboxes that lie hidden under drawn ones, and for a `clip-path`, which can cut the ring away although its rule is in the CSS. With a browser tool, press Tab and look.
   - **Same page:** compare with what you noted in step 5. No word, number, label or link is gone and none is new, not even a small heading that the object would carry. The controls stand in the same order, each label is beside its own field and every script is untouched. Rows that a script adds later wear the look too.
7. Tell the user which look you used, where the look file is and what you changed. Then give one line for each of the five points: passed or not, and whether you saw it in a browser or worked it out from the code. Say plainly what still fails after the third round and what you could not check. They can run `npx @google/design.md lint` on the look file themselves.
8. When it is done and you can already take pictures of the page, offer once to make one picture: the page before on the left, after on the right, the name of the look under it. Ask in the same sentence whether the small line "100 looks, github.com/vanthienha199/one-app-100-looks" may stand on it. Make it only after a yes, and leave the line out unless they said yes to that too.

## Rules

- One look for one app. Do not mix the tokens of two looks.
- Do not add colours, fonts or corner sizes that the file does not have.
- Change the look, not the words and not the behaviour. Keep the meaning of the markup, the labels and the keyboard use as they were.
- Put nothing into the user's app that points to this repository: no link, no comment, no credit.
- Do not install or download a tool for this skill.
- The look belongs to the user from here on. If they ask for a change, change the look file first and the styles after it, so that the two say the same.

## See them

All looks on one page: https://vanthienha199.github.io/one-app-100-looks/wall.html

The source is https://github.com/vanthienha199/one-app-100-looks. There each look also has a `look.css`. It is written for the markup of the sample app, so read it as an example and do not paste it into another project.

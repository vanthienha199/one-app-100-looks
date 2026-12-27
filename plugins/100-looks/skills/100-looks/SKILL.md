---
name: "100-looks"
description: "Give an app or web page a complete, distinct look instead of the default one. Holds 100 looks, each a full DESIGN.md (colours, type, spacing, components, rules) drawn from a real everyday object such as a ferry timetable, a seed packet or a card catalogue. Use it when the user asks to design, style, restyle or theme a UI, asks for a look, a visual style or a DESIGN.md, or says the app looks generic or AI-made."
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
   - If the user described a mood, a subject or colours, pick the three rows that fit best. If you can ask the user, name the three in one line each and wait for their choice. If you cannot ask, or the user said not to ask, use the best fit and say which one it is.
   - If the user gave no hint, look at what the app is for and choose a look whose object suits it. Do not always take the first rows of the list.
3. Read `looks/<folder>.md` in full.
4. Put that file into the project as `DESIGN.md` at the project root, unchanged. If a `DESIGN.md` is already there, ask before you replace it, or save the new one as `DESIGN.<folder>.md`. The file you saved here is "the look file" in the steps below.
5. If the user only asked for the file, stop here and tell them where it is. Otherwise build or restyle the UI from the look file.
   - Turn the colour, type, spacing and corner tokens into CSS custom properties, or into the theme file of the project's framework, with the same names. Use only these values.
   - Style each part of the UI from the matching entry under `components`. Where the app has a part that the file does not name, derive it from the nearest component and from the written rules.
   - Treat the written sections (layout, shapes, do and do not) as rules.
   - Fonts: load the families that the file names, in the way the project already loads fonts, and keep a fallback of the same kind (serif, sans or mono).
   - The descriptions speak of a to-do app, because every look was first drawn on one. Carry the idea over to the user's app: a row of the list becomes a row of their data, the field for a new task becomes their main input, the counter becomes their main number.
6. Check the result before you say it is done.
   - Text contrast is at least 4.5 to 1, or 3 to 1 for large text.
   - Buttons and checkboxes are at least 24 by 24 CSS pixels.
   - Nothing scrolls sideways at a width of 390 pixels.
   - Every control shows a focus ring.
   - If the project already has the `@google/design.md` package, run its lint on the look file. If it does not, do not download anything for this. Tell the user they can run `npx @google/design.md lint` on the file themselves.
7. Tell the user which look you used, where the look file is, what you changed, and which of the checks above you did not run.

## Rules

- One look for one app. Do not mix the tokens of two looks.
- Do not add colours, fonts or corner sizes that the file does not have.
- Change the look, not the behaviour. Keep the meaning of the markup, the labels and the keyboard use as they were.
- The look belongs to the user from here on. If they ask for a change, change the look file first and the styles after it, so that the two say the same.

## See them

All looks on one page: https://vanthienha199.github.io/one-app-100-looks/wall.html

The source is https://github.com/vanthienha199/one-app-100-looks. There each look also has a `look.css`. It is written for the markup of the sample app, so read it as an example and do not paste it into another project.

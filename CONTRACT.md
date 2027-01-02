# How a look is made

One app, one HTML file, many looks. `app.html` never changes. A look is one folder:

    looks/<name>/look.css     the whole look, CSS only
    looks/<name>/DESIGN.md    the same look described for a coding agent (Google's DESIGN.md format)

## Rules

1. **Start from a real object, not from a style word.** A ferry timetable, a seed packet, a library card. Its own logic decides the layout: what is large, what comes first, how rows are ruled, how "done" is marked.
2. **Change layout, type, shape and spacing.** A look that only swaps colours and fonts is not accepted.
3. **CSS only.** No pictures from elsewhere. Small drawings are fine when you draw them yourself in CSS or as an inline SVG data URI. No brand names, logos, characters or copied designs.
4. **Fonts:** system fonts, or at most two open-licence families loaded by one `@import` from Google Fonts at the top of the file, always with fallbacks.
5. **Style every part:** date line, title, counter, progress meter, add form, the three filter buttons (pressed and not pressed), each row (checkbox, number, text, time, tag, delete), done rows (`li[data-done="true"]`), the empty message, the footer. The six empty `.deco` spans are yours for ornaments; hide the ones you do not use.
6. **It must work.** The real checkbox stays in place and focusable (lay it over the drawn `.box` at opacity 0, never `display:none`). Every control shows a clear `:focus-visible` ring. Press Tab and look: a `clip-path` on the control cuts the ring away. Text contrast is at least 4.5 to 1. Controls are at least 24 by 24 px. Nothing scrolls sideways at 390 px. Motion stops under `prefers-reduced-motion`.
7. **Values the app gives you:** `--i` (row number from 0) on each row; `--done`, `--all` and `--part` (0 to 1) on `.page`; `data-tag` and `data-done` on each row.
8. **First line of look.css:** `/* <name>: <the object>. <one sentence on its logic> */`

## Check

    npm ci
    npm run look -- <name>

The command lints your DESIGN.md, opens the app in your look at 1200 and at 390 pixels wide, and says in plain words what is wrong: sideways scroll, task text that cannot be seen, controls that are too small. When nothing is wrong, it writes the rest: the page of the look with its preview picture, the wall with its picture, the copy in the skill, and the number of looks in the README files, the docs and the skill.

Those two widths are the ones that count. The page of a look shows the app at 390 to 600 pixels and from 1200 pixels on. In a window between them it shows one of the two, scaled to fit.

It needs Node and Google Chrome, or the browser of Playwright on macOS. `CHROME=/path/to/chrome` names another one.

It cannot see contrast on the page, focus rings, motion, or whether your look resembles another one. So look at `shots/<name>.png` and `shots/<name>-phone.png`, and walk through the page with the Tab key. This shows it live at http://localhost:8000/app.html?look=<name>, and without `look=` you get `looks/plain`, the bare app, which is not counted:

    python3 -m http.server 8000 --bind 127.0.0.1

`npm test` checks all looks again. GitHub Actions runs it on every push.

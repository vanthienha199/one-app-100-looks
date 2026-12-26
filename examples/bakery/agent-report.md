# What the agent wrote, word for word

## After the request

The skill I'm using has 100 ready-made looks, and these three suit your orders page best:

1. **Bakery Box** (my pick): the lid of a white bakery box tied with red and white string, which divides the name, the order form and the items. Fonts are Lobster and Quicksand.
2. **Cafe Board**: a chalked menu board, with orders listed like dishes and finished ones marked as sold out. It's dark and casual, in Caveat Brush and Patrick Hand.
3. **Guest Check**: a green order pad with red numbering and blue ballpoint writing. It feels the most like taking orders at a counter.

Which one would you like? I haven't changed anything yet. Once you choose, I'll save its design file as `DESIGN.md` and restyle `index.html`, keeping adding, ticking off, deleting and "Clear done" working as they do now.

## After the answer "The first one."

I restyled `index.html` with **Bakery Box** and saved the look file as `DESIGN.md`. I haven't seen it rendered, because taking a screenshot needed an approval I didn't get. Please open the page and check it.

**What changed**
- The page is now a white box lid on a light wood counter, tied with red and white string and a bow.
- The heading and order count are in Lobster, and everything else is in Quicksand.
- The name and count sit on the left, the order form on the right, and orders fill two columns below. On a phone it becomes one column.
- Checkboxes are round dashed seals that turn into tilted red "done" stickers.
- I wrapped the content in a `<main>` element for the box. The script, labels and wording are unchanged.

**Where it differs from the look**
- The look includes a progress meter, date, filters and flavour tags. Your page has none of these, so I didn't add them.
- On narrow screens the large heading and count shrink below the 92px in the design file so they fit.
- I grayed the text of finished orders, so they stand out from open ones beyond the seal.

**Checks**
- **From the code only:** buttons and checkboxes are at least 34px, and every control has a focus ring. The main text colours are dark on near-white, and I expect them to pass 4.5 to 1, though I didn't measure them.
- **Not run:** sideways scrolling at 390px, and the design file lint. You can run the lint with `npx @google/design.md lint DESIGN.md`.

The fonts load from Google Fonts, so without a connection you'll see fallback fonts. Your original page is still in `index.before.html`.

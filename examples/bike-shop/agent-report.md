# What the agent wrote, word for word

## After the request

I've picked three looks that suit a repair shop. Nothing in the page has changed yet.

1. **Carbon Copy** (my pick): a triplicate work order, with a printed form, full-height column rules and ballpoint handwriting. It suits your eight-column job list best, because it stays a ruled table. https://vanthienha199.github.io/one-app-100-looks/looks/carbon-copy/
2. **Time Card:** a punch clock card in a steel rack, with one ruled line per job. It feels more like the back of the workshop. https://vanthienha199.github.io/one-app-100-looks/looks/time-card/
3. **Coat Check:** numbered brass tokens on a rail above paper slips, which echoes the ticket tags hung on bikes. It's the most distinctive, but harder to scan when the shop is busy. https://vanthienha199.github.io/one-app-100-looks/looks/coat-check/

**Which one should I use?** Reply with a number, or say "you choose" and I'll use Carbon Copy.

Whichever you pick, your wording and the way the page works will stay the same. I'll also fix some problems I found in the code:

- **Keyboard focus:** the focus ring is switched off.
- **Sort buttons:** they're only 16×16 pixels, below the 24×24 minimum.
- **Small print:** the light grey price note is hard to read on white.
- **Phones:** the table can't wrap, so it will likely scroll sideways on a narrow screen.

## After the answer "Let's take the luggage-tag look instead."

Your repair page now uses the Luggage Tag look. Each job is a brown paper tag hanging from a brass rail, and the round hole at the top is the "Ready" checkbox. The changes are in `index.html`, and the look file is `DESIGN.md`.

**What changed**
- The title and counts are one large tag, with the intake form on a cream slip beside it (below it on a phone).
- The table shows as tags, four across on a wide screen and two on narrower ones. Each tag repeats the column names.
- Finished jobs have a filled hole, a faded bike name and a red double-ruled box around the promised date.
- I wrapped each form label and its field together, and added two fonts (Caveat and Oswald) from Google Fonts.
- I left out the look's "DELIVERED" wording and progress line. The first would add words and the second would need new script.

**Checks**

| Check | Result | How I checked |
|---|---|---|
| Contrast | Passed | Worked out from the colour values; the tightest pair I calculated is about 4.6 to 1 |
| Size | Passed | Measured in the browser; the smallest controls are the 32×32 checkboxes |
| Phone | Passed | At 390 pixels there's no sideways scrolling |
| Focus | Passed | Saw the ring on a sort button; the other controls I checked only in the code |
| Same page | Passed, with the repeated column names | Taking in a bike, ticking it and sorting all worked in the browser |

I rewrote `index.html` as a whole and kept the script as it was, but I didn't compare it byte for byte.

**Worth knowing**
- **Longer page:** tags take much more height than table rows, especially on a phone, so you'll see fewer jobs at once.
- **Screen readers:** I didn't test with one. Showing a table as tags can make some of them lose the table structure, and others may read the column names twice.

Would you like a before-and-after picture, with the look's name under it? If so, may it also carry the small line "100 looks, github.com/vanthienha199/one-app-100-looks"?

## After the answer "Yes, make the picture, but without the line."

I saved the picture as `before-after.png` in your project folder: the old page on the left, the new one on the right, and "Luggage Tag" underneath, with no repository line.

Both sides show the top screen at 1200 pixels wide, so the second row of tags is cut off on the right side.

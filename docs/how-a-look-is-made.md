# How a look is made

This is a method for giving your app a look of its own. It works without any file from this project. You need your app, a sheet of paper and, if you like, a coding agent.

## 1. Choose an object

Choose a thing, not a word for a style. "Modern" and "playful" decide nothing, so the page comes out like every other page. A ferry timetable decides a lot: every sailing is a column, the names of the rows are printed once, and a sailing that has left is struck through.

Three questions help you choose:

- Does the object already do the work of your app? A repair shop ties a paper tag to every bicycle, and that is a list with one entry for each job.
- Can you say five things about it that you have seen yourself? If not, look at a real one first.
- Does it have its own way to say "done"? A stamp, a punched hole or a crossed line will do.

## 2. Turn its logic into about ten rules

Write down what the object does, and after it what that means for your page. This is the list for a brown luggage tag:

1. One thing has one tag. So every item hangs on its own tag, and the list is a rack and not a column of rows.
2. Tags hang from a rail. So a brass rail runs above each row of tags, with a string down to each one.
3. The hole is what the hand looks for. So the hole is the checkbox.
4. A tag is finished with a stamp. So a finished item gets a tilted red stamp, and its text stays readable.
5. Some words are printed and some are written. So labels are in one font, and what a person typed is in a second one that looks like handwriting.
6. Card, pen and stamp give the colours. So the tags have three browns, the writing is dark blue, and a dark red is kept for the stamp, the filled hole and the main button.
7. Card is cut. So two corners are cut off at an angle, and no corner is round.
8. Card is flat. So there are no shadows.
9. The largest tag belongs to the whole suitcase. So the title of the page is a bigger tag lying on its side.
10. Two things it never does: the tags do not become full-width rows, and the hole does not leave the top.

Then put the numbers beside the rules: the colour values, the two fonts, the text sizes, three or four distances. One file is enough for all of it. [DESIGN.md](https://github.com/google-labs-code/design.md) is a format for such a file that coding agents can read.

Most of the list is about layout. If your rules only name colours and fonts, you have a new coat of paint and not a look.

## 3. Check five points

1. **Contrast.** Text has at least 4.5 to 1 against its ground, large text 3 to 1. Check the small print, the placeholders and the finished items too.
2. **Size.** Every button, checkbox and link outside running text is at least 24 by 24 pixels.
3. **Phone.** At 390 pixels wide the page does not scroll sideways. Wide tables fail here first.
4. **Keyboard.** Press Tab and watch. Every control shows a ring. Do not trust the style sheet: on one page of ours the rule was there, and the cut corners of the links had cut the ring away.
5. **Same page.** Every word, number, label and button is still there, none is new, and everything works as it did before.

Repair what fails and check all five again, because one repair can break another point.

## A mistake of ours

We drew a dashboard as a Japanese woodblock print. Its five price plans became five printed planks, one under the other, each with the number of customers at the right end. The page passed our script, because a script does not see what came next.

Two judges looked at the page. They were AI agents and not people. Both said the same: the planks look like the bars of a chart, and all of them have almost the same length, although the numbers go from 18 to 1.2k. One of them saw more. The mountain in the picture stands over Saturday, so the weakest day looks tall.

Where a page shows numbers, an ornament in the shape of data is read as data. Keep drawings away from the chart, or let them carry the number. The page is still as it was, and the answers of both judges are [here, word for word](../examples/dashboard/judges.md).

## Where this comes from

The method comes from [one-app-100-looks](https://github.com/vanthienha199/one-app-100-looks): one small to-do app in 100 looks, each written down as a DESIGN.md. They are free to use under the MIT licence.

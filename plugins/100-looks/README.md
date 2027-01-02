# 100-looks

**100 looks for an app. Each look is one DESIGN.md file that a coding agent can follow.**

A look holds colours, type, spacing, corners and components as data, and then the rules in plain words. Every look starts from a real object or an old screen, such as a ferry timetable, a seed packet or a teletext page. None of them is a copy of a company website.

![Before and after: a plain HTML page with bakery orders, and the same page as a cake box tied with red and white twine](docs/skill-demo.png)

The picture shows one real run of December 26, 2026, with Claude Code and the Sonnet model. The request was "This page looks generic. Give it a look that fits a small bakery." The agent named three looks, the answer was "The first one.", and the page was done 70 seconds after the request. The skill had no check step then. Two runs with that step, on January 1, 2027, took 69 and 122 seconds.

## Install

In Claude Code:

    /plugin install 100-looks --marketplace vanthienha199/one-app-100-looks

For other coding agents that read skills:

    npx skills add vanthienha199/one-app-100-looks

## Use it

Ask in your own words. Two examples are "restyle this page with the seed-packet look" and "this app looks generic, give it a look that fits a bakery". The skill names three looks that fit, or it chooses one if you tell it to. Then it saves the DESIGN.md of that look in your project and styles the UI from it.

After that it checks five points: contrast, size of the controls, no sideways scroll on a phone, a visible focus ring, and the same words and behaviour as before. It repairs what fails, for at most three rounds, and tells you what still fails and what it could not check.

You can see all 100 looks on one page at https://vanthienha199.github.io/one-app-100-looks/ before you choose. A click on a look shows it at full size.

On January 1, 2027 the skill was tried on one page, twice in Claude Code 2.1.358 (claude-sonnet-5-6) and once in Codex 0.160.1 (gpt-6.1-terra). All three pages passed the five points, measured in a browser afterwards. Three runs before them, with earlier drafts of the skill, had failed. One run with its pages and its report, and what went wrong in the failed ones, is in https://github.com/vanthienha199/one-app-100-looks/tree/main/examples/bike-shop. Other agents were not tried.

## What it does on your machine

- The plugin is made of Markdown files and a few pictures. It has no script, no hook and no MCP server. It needs no account and no key.
- It writes one file into your project, named DESIGN.md, and it asks before it replaces a file of that name. After that the agent edits the UI files you asked about. It puts no link and no credit to this project into your app.
- If the agent can already take pictures of a page, it offers once to make one picture with the page before and after. It makes it only after you say yes.
- The plugin sends nothing anywhere. A look names font families, and the agent loads them in the way your project already loads fonts, so your page may then fetch those fonts from a font host.

## How the looks were checked

In the source repository every look is also drawn as one CSS file on the same small to-do app. A script opens each look at 1200 and at 390 pixels wide and fails on sideways scrolling, hidden text or a control smaller than 24 by 24 pixels. It also runs the lint of Google's DESIGN.md format on every file. The looks were drawn with coding agents and then checked by that script and by eye. They were not tested on users.

## Source and licence

The source is https://github.com/vanthienha199/one-app-100-looks. The licence is MIT.

---
version: alpha
name: Plain
description: The baseline for the to-do app, not one of the 100 looks. Browser defaults with a readable measure and controls of at least 24 px.
colors:
  primary: "#000000"
  surface: "#ffffff"
typography:
  body:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: 0px
spacing:
  md: 16px
  lg: 32px
  target: 24px
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
---

## Overview

This is the starting point the looks are measured against. It adds almost nothing to the HTML, so you can see what the markup gives you on its own.

## Colors

The browser defaults: dark text on a light page.

## Typography

The system font at 16px.

## Layout

One column up to 40rem, centred, in the order of the markup.

## Shapes

Whatever the browser draws.

## Components

- **Checkbox:** the real checkbox at 24px.
- **Buttons:** browser buttons, at least 24px each way.

## Do's and Don'ts

- Do keep every control at 24px or more.
- Don't add colour, ornament or custom type here.

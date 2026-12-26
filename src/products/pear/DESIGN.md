---
name: Pear
description: A calm reading surface with ripe pear skin at the front door.
colors:
  paper: "#fdfef8"
  surface: "#f4f6e6"
  raised: "#ffffff"
  ink: "#232616"
  muted: "#595e42"
  leaf: "#4a5f0f"
  skin: "#c9d84b"
  skin-soft: "#e9efc0"
  line: "#dfe4c8"
  russet: "#97431a"
  russet-soft: "#fbece1"
  dark-paper: "#14160d"
  dark-surface: "#1c1f13"
  dark-raised: "#22261a"
  dark-ink: "#ecefdc"
  dark-muted: "#abb092"
  dark-leaf: "#c9d84b"
  dark-skin-soft: "#2a3014"
  dark-line: "#31361f"
  dark-russet: "#eda67b"
  dark-russet-soft: "#32200f"
  dark-hero: "#232910"
typography:
  reading:
    fontFamily: "Atkinson Hyperlegible Next Variable, sans-serif"
    fontSize: "1.0625rem"
  code:
    fontFamily: "Atkinson Hyperlegible Mono Variable, monospace"
rounded:
  mark: "4px"
  control: "6px"
  action: "8px"
  example: "10px"
  panel: "14px"
spacing:
  header-height: "3.75rem"
  sidebar: "17rem"
  contents: "15rem"
  article-max: "50rem"
  page-max: "92rem"
---

# Design System: Pear

## Overview

People come here to understand a language, often with English as a second language. The page must stay quiet while they read. The home page has one loud moment, a field of pear skin with a drawn pear. All other pages use paper, ink, and a small amount of green.

`pear.css` is the source of truth for the token values.

## Colors

- Leaf marks links and active items. Skin fills the home page field and marks the active page softly.
- Russet marks only a program that the compiler rejects, a runtime error, or a warning. Do not use it as decoration.
- Dark mode changes the tones, not the hierarchy. Skin becomes the text accent, and the field becomes deep green.

## Typography

Atkinson Hyperlegible Next and Mono keep `0`/`O` and `1`/`l`/`I` different, which matters in a language guide. Headings use weight and size, not a second typeface. Module names such as `std.files` keep the text typeface in titles.

## Layout

A page has three columns: navigation, article, and page contents. The contents column goes first when space is small, then the navigation moves into a drawer. No page scrolls sideways; code and tables scroll in their own box.

## Elevation

Surfaces are flat with one-pixel lines. Only the search window, the drawer, and the home page example card have a shadow.

## Components

- **Example.** Code, then its result in the same frame. A rejected program shows its diagnostic code in russet and links to the explanation. `scripts/checkPearExamples.ts` compares each result with the compiler.
- **Search, drawer, sections, tabs, and theme control.** Build these on `@ui-sdk/react`. It supplies the behaviour and the accessibility; `pear.css` supplies all the style.
- **Callout.** Note, Caution, and Warning have the ASD-STE100 meanings. Use a warning only when a person or their data can be harmed.
- **Page actions.** Each article offers its markdown version directly below the introduction.

## Do's and Don'ts

- Do write one idea in each sentence, and show an example before the detail.
- Do let a loaded page render without a suspended state, or links to headings do not scroll.
- Don't add cards, icons, or colour to an article to make it look full.
- Don't animate reading content. Motion is only for windows and controls that open, and it stops for reduced motion.

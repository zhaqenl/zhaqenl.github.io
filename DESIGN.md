---
name: "Graphite Console"
description: "A working surface for the writing: persistent graphite panels split by one-pixel seams, the essay as the open file, its contents beside it."
colors:
  ground: "#17191d"
  code: "#1e2126"
  raised: "#23262c"
  seam: "#2c3038"
  underline-rest: "#5a606b"
  text: "#e6e8eb"
  soft: "#c4c9d1"
  muted: "#9aa1ad"
  violet: "#c3a6ff"
  green: "#7ee0a1"
  blue: "#82b4ff"
  amber: "#f0b86e"
  comment: "#8b929e"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.7
  nav:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.1em"
  meta:
    fontFamily: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.4
  code:
    fontFamily: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  focus: "3px"
  sm: "4px"
  md: "6px"
spacing:
  xs: "4px"
  row: "10px"
  sm: "14px"
  md: "18px"
  pane: "24px"
  lg: "32px"
  section: "48px"
  main: "56px"
components:
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.nav}"
    padding: "4px 0"
  nav-link-current:
    textColor: "{colors.text}"
  tree-item:
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "9px 10px"
  tree-item-hover:
    backgroundColor: "{colors.code}"
  tree-item-current:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.violet}"
  list-row:
    textColor: "{colors.text}"
    typography: "{typography.title}"
    padding: "18px 0"
  code-block:
    backgroundColor: "{colors.code}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: "16px 18px"
  code-inline:
    backgroundColor: "{colors.code}"
    rounded: "{rounded.sm}"
    padding: "0.1em 0.35em"
  pane-toggle:
    textColor: "{colors.text}"
    typography: "{typography.nav}"
    padding: "14px 24px"
  skip-link:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
---

# Design System: Graphite Console

## Overview

**Creative North Star: "Graphite Console"**

The site is a working surface, not a blog. Two panels persist on every page (a file tree of essays on the left, the open document in the middle, widening to fill while prose keeps its 60–75ch measure); essay pages add a third panel on the right holding that essay's contents. All sit under a fixed top bar, all on one graphite ground and split by one-pixel seams. Navigation changes what the panels hold, never the layout.

It is calm and dense the way good documentation is: dark, flat, upright, with a reading column held to 68ch. Colour comes from the syntax palette and is spent on state, so the page reads as near-monochrome until something is current or focused. Nothing is costume: no fake prompts, no invented code, every number and date is real.

**Key Characteristics:**
- Dark only (color-scheme: dark), one graphite ground, one raised tone, one code well.
- 1px seams instead of cards, shadows, or gutters of empty space.
- Geist for reading and UI; Geist Mono for figures, dates, counts, code, and pane headers.
- Syntax-derived accents: violet marks current and focus; green, blue and amber live inside code.
- Upright type throughout; emphasis steps in weight and tone, never slant.
- One motion: the narrow-screen pane fold, along one axis.

## Colors

A graphite neutral stack with syntax-highlighter accents that only ever signal state.

### Primary
- **Keyword Violet** (#c3a6ff): Current and interactive: current tree item, active-nav and hover underlines, focus ring, caret, selection, syntax keywords.

### Secondary
- **String Green** (#7ee0a1): Syntax strings.

### Tertiary
- **Function Blue** (#82b4ff): Syntax only: titles, built-ins, names.
- **Number Amber** (#f0b86e): Syntax only: numbers, symbols, links in code.

### Neutral
- **Graphite Ground** (#17191d): The one page ground: body, top bar, every pane. Also theme-color and mask-icon.
- **Code Well** (#1e2126): Code blocks, inline code, and the hover wash on file-tree rows.
- **Raised Graphite** (#23262c): The single raised tone: the open or current file-tree row, the skip link.
- **Seam** (#2c3038): Every 1px divider: pane edges, bar underline, row rules, table cells, code borders.
- **Resting Underline** (#5a606b): Link underline at rest and the colophon dot separators. Decorative only, never text.
- **Off-White Text** (#e6e8eb): Primary text, titles, active nav.
- **Soft Text** (#c4c9d1): Ledes, notes, blockquotes, contents links, emphasis (em/i).
- **Muted Text** (#9aa1ad): Counts, dates, meta, pane headers, inactive nav. 6.77:1 on ground, 5.83:1 on raised.
- **Comment Grey** (#8b929e): Syntax comments and meta; 5.15:1 on the code well.

Selection is Keyword Violet at 30% alpha. The scrollbar thumb (#3a3f48) and the diff-deletion red (#ff9b8e) are one-off values, not tokens.

### Named Rules
**The Seam Rule.** Structure is drawn with 1px Seam lines and nothing else. No cards, no shadows, no tinted panels to separate regions.

**The Accent Means State Rule.** Violet marks what is current, hovered, focused, or selected. Green, blue and amber live inside code and nowhere else. No accent is ever decoration.

## Typography

**Display Font:** Geist (with ui-sans-serif, system-ui)
**Body Font:** Geist
**Label/Mono Font:** Geist Mono (with ui-monospace, SFMono-Regular, Menlo)

**Character:** One neutral grotesque does all the reading and the chrome; its mono sibling carries every figure, so data and prose read as two registers of one voice. Geist ships no Greek, so Inter (sans) and JetBrains Mono (mono) fill only the Greek range under the same family names.

### Hierarchy
- **Page Title** (600, 34px, 1.2, -0.02em): One per page: essay or index title, 30ch max; 28px under 640px.
- **Prose H2** (600, 22px, 1.3, -0.015em): Section heads inside an essay.
- **Row Title** (600, 19px, 1.35, -0.01em): Essay-index rows and excerpt group heads.
- **Lede** (400, 17px, 1.65): The opener lede on home, in soft text, 62ch.
- **Reading Body** (400, 16.5px, 1.7): Essay prose at 68ch; 16px under 640px. Chrome text sits at 16px/1.6.
- **Panel Text** (400, 14px, 1.45): Top-bar nav, contents links.
- **Pane Header** (500, 11px, 1, 0.1em, uppercase): Uppercase mono header that names a pane or section (Essays · 5, Sources · 77, Contents). It is the section's only heading, never a line above another title.
- **Figures** (400, 12.5px, 1.4): Dates, counts, meta lines; tabular numerals.
- **Code** (400, 13.5px, 1.7): Code blocks; inline code at 0.88em.

### Named Rules
**The Real Figures Rule.** Every date, count, and number is set in Geist Mono with tabular numerals, and every one is real data.

**The Upright Rule.** Nothing slants. em, i, cite, and syntax emphasis render upright; emphasis is weight 500 in Soft Text.

## Layout

A three-column console: 300px left pane, fluid main, 300px right pane, under a 52px sticky bar. The side panes are sticky below the bar and scroll on their own. Pane gutters are 22-24px; the main pane is padded 40px 56px 56px. Lists are rows divided by seams (10px rows in panels, 14-18px rows in main), sections step by 28-48px.

Below 1099px the panes stack: the left pane folds to one toggle row under the bar, then main (padded 32px 24px 48px), then an essay's contents where present, then the colophon last. Below 640px the bar unsticks and wraps, nav scrolls horizontally, gutters drop to 20px, and the title steps to 28px.

### Named Rules
**The Persistent Frame Rule.** The three panes and the bar appear on every page in the same place. A new page changes pane contents, never adds a hero, a centred column, or a different frame.

## Elevation & Depth

Flat. No shadows exist in the system. Depth is three graphite tones (ground, code well, raised) plus 1px seams; the sticky bar holds its edge with a seam, not a shadow.

### Named Rules
**The Flat Graphite Rule.** Depth is tone, not shadow: ground, then the code well, then the raised row. A fourth step, or any box-shadow, breaks the system.

## Shapes

Square frame, softened contents. Panes, bar, and rows are square and seam-bounded. Small radius appears only on things inside them: 4px on tree rows, inline code, and the skip link; 6px on code blocks, banners, and floated images; 3px on the focus ring. The narrow-screen toggle chevron is drawn from two 1.5px borders, not a glyph.

## Components

### Navigation
- **Top bar:** site name in Geist 600, author in Muted Text 14px, nav links right-aligned at 14px in Muted Text, gap 22px.
- **Hover / Current:** hover lifts to Off-White Text; the current link is Off-White with a violet underline offset 6px.
- **Mobile:** the bar wraps, nav becomes a horizontally scrolling row.

### File Tree (signature)
- **Style:** 15px titles with a mono date beneath, 9px 10px padding, 4px radius, no bullets.
- **Hover:** Code Well wash. **Current/open:** Raised Graphite, title in Keyword Violet.
- **Sources variant:** one line per source with its count right-aligned, 6px rows.

### List Rows
- **Style:** essays index and excerpt entries as seam-topped rows, 72ch max. Row titles 19px/600; ledes in Soft Text clamped to 3 lines; excerpt entries carry a right-aligned mono number in a 3.5ch gutter.

### Code
- **Block:** Code Well ground, Seam border, 6px radius, 16px 18px padding, 13.5px/1.7 mono, highlight.js coloured from the same palette.
- **Inline:** Code Well, Seam border, 4px radius, 0.88em.

### Pane Toggle (narrow screens)
- **Style:** full-width row, 500 14px Geist, count in mono at right, chevron that rotates on open. The fold opens with grid-template-rows over 260ms on cubic-bezier(0.16, 1, 0.3, 1); reduced motion removes the transition.

### Focus & Skip
- **Focus:** 2px violet outline, 2px offset, 3px radius, everywhere.
- **Skip link:** Raised Graphite chip with Seam border, drops in from above on focus.

## Do's and Don'ts

### Do:
- **Do** separate every region with a 1px Seam border (#2c3038).
- **Do** set dates, counts, and figures in Geist Mono with tabular numerals.
- **Do** mark the current item with Raised Graphite (#23262c) and Keyword Violet (#c3a6ff) text, and the current nav link with a violet underline offset 6px.
- **Do** hold reading text to 68ch at 16.5px/1.7.
- **Do** derive any new code colour from the same syntax palette that drives the highlight.js theme.
- **Do** keep the 2px violet focus ring (offset 2px) on every interactive element.

### Don't:
- **Don't** add box-shadows, cards, gradients, or a fourth surface tone.
- **Don't** use violet or green as decoration; blue and amber stay inside code.
- **Don't** fake a terminal: no prompts, blinking cursors, or invented code and numbers.
- **Don't** use italic or slanted type anywhere, including display.
- **Don't** bring back the retired Commonplace Book world: no cream paper grounds, no EB Garamond, no Caveat or any script face.
- **Don't** add radius beyond 6px, or round the panes, bar, or rows themselves.
- **Don't** add motion beyond the narrow-screen pane fold; always honour prefers-reduced-motion.

---
name: Sporadic Sciolisms
description: A record kept by one person, appended one entry at a time and never rewritten.
colors:
  slate: "#1b1f24"
  hair: "#39414a"
  bone: "#ece7dc"
  ink: "#16181b"
  ink-soft: "#4e5257"
  on-slate: "#d5d9de"
  on-slate-dim: "#9aa2ab"
  on-field: "#f6f2ea"
  f-essays: "#9d1b5e"
  f-excerpts: "#33409c"
  f-musings: "#0f6a72"
  f-books: "#3f6b1f"
  f-about: "#96591a"
  signal: "#ffc94d"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 6.4vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 116"
  headline:
    fontFamily: "Faustina, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.9rem, 4.4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  passage:
    fontFamily: "Faustina, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.4rem, 3.5vw, 2.45rem)"
    fontWeight: 400
    lineHeight: 1.24
    letterSpacing: "-0.014em"
  title:
    fontFamily: "Faustina, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.3rem, 2.4vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.012em"
  wordmark:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 2.1vw, 1.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 112"
  field-name:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(0.8rem, 1.3vw, 1.15rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 108"
  body:
    fontFamily: "Faustina, Georgia, 'Times New Roman', serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.68
    letterSpacing: "normal"
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 104"
  data:
    fontFamily: "'Azeret Mono', ui-monospace, 'Courier New', monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.03em"
spacing:
  step: "0.5rem"
  pad: "clamp(1.1rem, 4vw, 2.5rem)"
  rule: "8.25rem"
  strip-h: "clamp(3.6rem, 6vw, 5rem)"
  shell: "78rem"
  shell-read: "58rem"
  measure: "68ch"
components:
  field-essays:
    backgroundColor: "{colors.f-essays}"
    textColor: "{colors.on-field}"
    typography: "{typography.field-name}"
    padding: "0.7rem 0.85rem 0.75rem"
    height: "{spacing.strip-h}"
  field-excerpts:
    backgroundColor: "{colors.f-excerpts}"
    textColor: "{colors.on-field}"
    typography: "{typography.field-name}"
    padding: "0.7rem 0.85rem 0.75rem"
    height: "{spacing.strip-h}"
  field-musings:
    backgroundColor: "{colors.f-musings}"
    textColor: "{colors.on-field}"
    typography: "{typography.field-name}"
    padding: "0.7rem 0.85rem 0.75rem"
    height: "{spacing.strip-h}"
  field-books:
    backgroundColor: "{colors.f-books}"
    textColor: "{colors.on-field}"
    typography: "{typography.field-name}"
    padding: "0.7rem 0.85rem 0.75rem"
    height: "{spacing.strip-h}"
  field-about:
    backgroundColor: "{colors.f-about}"
    textColor: "{colors.on-field}"
    typography: "{typography.field-name}"
    padding: "0.7rem 0.85rem 0.75rem"
    height: "{spacing.strip-h}"
  banner:
    textColor: "{colors.on-field}"
    typography: "{typography.display}"
    padding: "clamp(2rem, 4.5vw, 3.6rem) var(--gutter) clamp(1.6rem, 3.4vw, 2.6rem)"
  plate:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "clamp(1.4rem, 3vw, 2.4rem) {spacing.pad} clamp(1.8rem, 3.5vw, 3rem)"
    width: "{spacing.shell-read}"
  entry-meta:
    textColor: "{colors.ink-soft}"
    typography: "{typography.data}"
    padding: "0 1.25rem 0 0"
    width: "{spacing.rule}"
  jump-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-slate-dim}"
    typography: "{typography.body}"
    padding: "0.32rem 0.55rem"
  jump-link-hover:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
  stack-link:
    textColor: "{colors.on-slate}"
    typography: "{typography.title}"
    padding: "0.95rem 0"
  stack-link-hover:
    textColor: "{colors.signal}"
  code-plate:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.on-slate}"
    typography: "{typography.data}"
    padding: "1.05rem 1.15rem"
  skip-link:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    typography: "{typography.data}"
    padding: "0.7rem 1rem"
---

# Design System: Sporadic Sciolisms

## Overview

**Creative North Star: "The Propagation Log"**

This is a record kept by one person, appended one entry at a time and never rewritten. Recency and provenance are structural facts here, not decoration: every entry carries its own number and its real filing date, struck against a single vertical rule that generates the layout. The world refuses the dated post stream and it refuses the card as the unit of the site. There is no hero, no banner image, no bio paragraph; the visitor lands on a passage set larger than anything else on the page and understands within one viewport that this record is maintained.

Two grounds carry the whole system. A dark slate carries structure and navigation. A lit bone plate carries reading matter, and reading matter appears nowhere else. Five sections walk one spectral ramp, and each owns a flat, fully saturated field that floods its entire region: never a tint, never an accent, never a stroke. Type is three faces with three jobs — Archivo, expanded and heavy, for section names, banner titles and the wordmark; Faustina for all prose; Azeret Mono strictly for measured data. Hairlines do all the separating. There are no gradients, no glass, no rounded corners, and no shadow of any kind.

The anti-reference is confirmed and total: the previous Card Catalog world — manila stock, oxidised steel, one tab red, Courier Prime and Literata, a `.card` component vocabulary, and a jittered per-character masthead — was rejected outright, concept and all. None of its tokens, rules or component names survive here.

**Key Characteristics:**
- Two grounds only: slate for structure, bone for reading.
- Five saturated section fields, used as grounds and never as ink or accent.
- One vertical governing rule generating every record layout.
- Mono reserved for numbers, dates, counts and code.
- Flat: zero `box-shadow`, zero radius, hairline separation.
- One authored motion moment on the whole site.

## Colors

A near-black slate and a warm bone plate, cut by five deeply saturated field colours walking one ramp, with a single warm signal yellow as the only interaction colour.

### Primary

The five section fields. Each is a ground that floods a whole region: the strip field, the section banner, and the mat behind essay images. They appear nowhere else.

- **Essays Magenta** (#9d1b5e): Essays' field, banner ground and image mat.
- **Excerpts Ultramarine** (#33409c): Excerpts' field and banner ground; also the home page's ground colour, because the home page opens on an excerpt.
- **Musings Teal** (#0f6a72): Musings' field and banner ground.
- **Books Moss** (#3f6b1f): Books' field and banner ground.
- **About Ochre** (#96591a): About's field and banner ground.

### Secondary

- **Signal Yellow** (#ffc94d): The ramp's far end and the only interaction colour that reads on both grounds. Text selection, the focus-visible outline on slate, and hover on slate-borne links (wordmark, stack links, colophon links). It is not a section colour; that is exactly why it can carry state.

### Neutral

- **Slate** (#1b1f24): The operating ground. `html` and `body` background, the code plate, the strip's own background behind its fields.
- **Hairline** (#39414a): Every rule and border on slate — stack dividers, jump-list outlines, the colophon's top edge, scrollbar thumb, code plate border.
- **Bone** (#ece7dc): The lit plate. Every surface that holds reading matter, plus the skip link and the jump-link hover state.
- **Ink** (#16181b): Body text and headings on bone; the focus outline inside a plate.
- **Ink Soft** (#4e5257): Secondary text on bone — entry meta, ledes, sources, list markers, blockquotes.
- **On Slate** (#d5d9de): Default text on slate.
- **On Slate Dim** (#9aa2ab): Recessive text on slate — the holding line, stack dates, jump links, the colophon, the label-cased stack head.
- **On Field** (#f6f2ea): The one text colour used over all five section fields, in the strip and in banners.

### Named Rules

**The Two Grounds Rule.** Slate carries structure and navigation; bone carries reading matter. Passages, entry bodies, essay prose, ledes, entry titles and source headings live only on bone. Navigation type may sit on slate in Faustina — stack links, the jump list, the colophon — but a passage never does.

**The Fields Are Grounds Rule.** The five section colours appear only as strip fields, banner grounds, and the mat behind essay images. They are never ink, never a border, never a tint, never a hover state. As ink on slate they measure near 2:1 and are unreadable; `#ffc94d` carries every selection and interaction instead, because it is the only colour that reads on both grounds.

**The Section Alias Rule.** `--accent` is not a colour; it is an alias, reassigned per page by `body[data-section]` to that section's field. Anything painted `--accent` — the banner ground, the essay image mat — inherits the current section automatically. Never hard-code a section hex at a use site.

**The Calculated Contrast Rule.** A palette change ships only after the pairs below are re-measured and all still clear 4.5:1.

| Pair | Ratio |
| --- | --- |
| ink on bone | 14.4 |
| ink-soft on bone | 6.4 |
| on-slate on slate | 11.7 |
| on-slate-dim on slate | 6.4 |
| on-field over the five fields | 5.0–8.0 |
| signal on slate | 10.8 |

## Typography

**Display Font:** Archivo (variable, weight 400–900, width 62%–125%; falls back to `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Faustina (variable, weight 400–700, plus a static 400 italic; falls back to Georgia, Times New Roman, serif)
**Label/Mono Font:** Azeret Mono (static 400 and 700; falls back to `ui-monospace, "Courier New", monospace`)

All three are self-hosted woff2, split latin / latin-ext by `unicode-range`, with their SIL Open Font Licences beside the files in `static/fonts/`. Archivo, Faustina and Azeret Mono 400 are preloaded in the head.

**Character:** Archivo runs expanded and heavy so a section name reads as a stamped label rather than a heading; Faustina is a warm, slightly compact serif that stays comfortable at both 17px body and 39px passage; Azeret Mono is used only where a number must line up with the number under it.

### Hierarchy

- **Display** (Archivo 800, width 116%, `clamp(2rem, 6.4vw, 4.25rem)`, line-height 0.98, uppercase): Section banner titles. The largest type in the system.
- **Headline** (Faustina 700, `clamp(1.9rem, 4.4vw, 3rem)`, line-height 1.06): Sheet titles, reused across essays, About and 404.
- **Passage** (Faustina 400, `clamp(1.4rem, 3.5vw, 2.45rem)`, line-height 1.24, max-width 19em): The lead entry on the home page. It is prose, not a heading, and it is the largest type on the home page — banner and sheet titles exceed it on section and essay pages.
- **Title** (Faustina 600, `clamp(1.3rem, 2.4vw, 1.75rem)`, line-height 1.18): Entry titles in the essay index; the same face at 1.1875rem carries stack links and book titles.
- **Wordmark** (Archivo 800, width 112%, `clamp(1.05rem, 2.1vw, 1.5rem)`, uppercase, bone, signal on hover): The masthead, top-left.
- **Field Name** (Archivo 800, width 108%, `clamp(0.8rem, 1.3vw, 1.15rem)`, uppercase, single line with ellipsis): Section strip names. Grows to 1.05rem when the strip stacks below 44rem.
- **Body** (Faustina 400, 1.0625rem, line-height 1.68 in prose / 1.62 site-wide, max-width `68ch`): All reading matter. Prose h2-h6 are Faustina 700; blockquotes, entry sources and credits are Faustina 400 italic.
- **Label** (Archivo 700, width 104%, 0.75rem, letter-spacing 0.14em, uppercase): The single stack heading style ("Essays", "Other essays"). The only uppercase-tracked device in the system.
- **Data** (Azeret Mono 400/700, 0.75rem, letter-spacing 0.02-0.05em, `tabular-nums`): Entry numbers (700, full ink), filing dates, counts, banner meta, the holding line, sheet meta. Code sets 0.8125rem.

### Named Rules

**The Measured Data Rule.** Mono is for measured data only: entry numbers, filing dates, counts, the holding line, and code. Not prose, not proper names, not source titles, not the colophon. Monospace worn as a costume for "technical" is refused.

**The Recorded Date Rule.** Every date shown is read from `git blame --line-porcelain` on the line that introduced the entry; a collection's "last added" is the newest entry's own commit, so a banner and the column beside it can never disagree. An entry git cannot answer for omits its date rather than guessing. Dates are recorded, never authored.

**The Computed Count Rule.** Every number in the masthead holding line, the strip fields and the banner meta is counted from the source files at build time. No count is typed into a template.

**The No Jargon Rule.** The page never names its own metaphor. No user-visible string says log, propagation, station, band, or callsign. The North Star names this world for its builders; copy never repeats it.

## Layout

The shell is `{spacing.shell}` wide, and the reading plate is deliberately narrower at `{spacing.shell-read}` — a 68ch measure inside a 78rem plate strands a third of the bone empty. Both are expressed as `min(<shell>, 100% - 2 * {spacing.pad})`. Page gutters are `max(pad, (100% - shell) / 2)`, so full-bleed regions (masthead, strip, banner, colophon) bleed to the viewport edge while their type lines up with the plate.

Vertical rhythm is a `{spacing.step}` base with observed multiples of 1.9, 2, 2.4, 2.5 and 5; everything larger is a `clamp()` tied to viewport width rather than a fixed step.

The record grid is two columns: `{spacing.rule}` for meta, `1fr` for text, baseline-aligned, with the governing rule drawn as a 1px pseudo-element at `calc(pad + rule)`. Meta is right-aligned against the rule; text is padded 1.25rem off it and capped at `{spacing.measure}`.

Breakpoints, all `rem`-based:
- **40rem** — the About portrait begins floating left at 17rem max-width.
- **44rem** — below it, the strip stops being sticky and stacks as five full-width bars with name and count on one row; the governing rule is hidden, the entry grid collapses to one column, and meta moves above its text as a horizontal row closed by a hairline. Above it, the strip's hover proportions engage.
- **62rem** — the home page becomes `1.7fr 1fr`: lead passage left, the fixed essay column right. Below, the essays stack under the lead.

The strip is sticky at `top: 0`, `z-index: 20`; source headings inside the record are sticky at `top: {spacing.strip-h}` so a source name never hides under the strip, and `.group` carries a matching `scroll-margin-top`.

**The Governing Rule Rule.** One vertical line generates the record layout: numbers and dates to its left, text to its right, running unbroken down the whole plate. Below 44rem it turns horizontal and the meta sits above the text, because a 390px column cannot hold a date beside a measure.

## Elevation & Depth

This system has no shadows. `box-shadow` does not appear once in the stylesheet, and no `filter`, blur or glass surface exists. Depth is entirely a value split: the single jump from the slate ground (#1b1f24) to the bone plate (#ece7dc) does all the work of lifting reading matter off structure. Within a ground, separation is hairline only.

**The No Decorative Shadow Rule.** There is no `box-shadow` anywhere. The bone-against-slate value split is the entire separation vocabulary. A new surface earns its depth by changing ground, not by casting.

## Shapes

Every corner in the system is square. There is no `border-radius` anywhere in the stylesheet — not on plates, fields, code blocks, images, the skip link, or the jump-list chips. The silhouette language is the rectangle: full-bleed bands (masthead, strip, banner, colophon) stacked against centred rectangular plates.

Separation is a hairline vocabulary, always 1px:
- On slate, `#39414a` — stack dividers, jump-list outlines, code plate border, colophon top edge.
- On bone, ink mixed into transparency with `color-mix(in oklab, var(--ink) N%, transparent)`, stepped by weight: 12% between entries, 15% in tables, 16% at the narrow meta divider, 18% under source headings and prose h2, 24% for the governing rule, 30% for blockquote spines, 45% for link underlines.

These mixes are a vocabulary, not tokens; do not mint a named colour for a hairline. Link underlines are 1px at 45% ink, offset 0.14–0.16em, going to full ink on hover — decoration-colour change only, never a colour swap.

## Components

### Section Strip (signature)

The site's navigation and its one authored moment. Five proportional flat fields side by side, each carrying its section name in expanded heavy Archivo and its live count in mono, bottom-aligned. The outer two fields absorb the page gutter so the first name lines up with the wordmark and the banner title below it. About carries no count; its slot is held open by an empty pseudo-element so all five names sit on one baseline.

- **Shape:** square, no border, flush; fields bleed to the viewport edge, their type does not.
- **Colour:** the section's field colour as ground, `#f6f2ea` as type.
- **State:** the field for the section you are in stays open (`flex-grow: 1.7`) on its own page, so location is answered by width rather than by a marker. Above 44rem, hovering or focusing the strip compresses all fields to 0.85 and opens the hovered/focused one to 2.1.
- **Motion:** `flex-grow` only, 0.55s, `cubic-bezier(0.16, 1, 0.3, 1)`, starting from a fully visible state, gated behind `prefers-reduced-motion: no-preference`. This is the only animation on the site.
- **Narrow:** below 44rem the strip stops being sticky and stacks; the open field takes extra `padding-block` instead of extra width.

### Section Banner

- **Ground:** `--accent`, the current section's field, full-bleed.
- **Title:** Display role, uppercase, `text-wrap: balance`.
- **Note:** Faustina at `clamp(1.0625rem, 1.5vw, 1.25rem)`, capped at 56ch.
- **Meta:** mono, the computed counts and the "last added" date.

### Plate

The bone surface, in three variants sharing one width and one ground.
- **Record** (`plate--record`): carries the governing rule as a pseudo-element; holds grouped entries.
- **Lead** (`plate--lead`): the home page's newest entry, same rule, tighter padding.
- **Sheet** (`plate--sheet`): essays, About and 404; no rule, prose only.
- **Border:** none. **Radius:** none. **Shadow:** none. **Padding:** `clamp(1.4rem, 3vw, 2.4rem) {spacing.pad} clamp(1.8rem, 3.5vw, 3rem)`.

### Record Entry

- Two-column grid on the governing rule. Meta left, right-aligned, mono, ink-soft, with the entry number in mono 700 at full ink; text right, capped at the measure.
- Entries are separated by a 12% ink hairline, never boxed.
- Optional `entry__state` ("most recent") is the one meta slot set in Faustina italic rather than mono, because it is a word and not a measurement.
- The lead variant swaps the text for the Passage role at the largest size the home page carries.

### Source Heading

Sticky at the strip's height, Faustina 600 at body size, indented past the rule so it aligns with entry text, closed by an 18% ink hairline on bone. Groups are separated by 2.5rem.

### Jump List

Square 1px `#39414a` outlined links on slate, Faustina 0.9375rem, dim on slate; on hover they invert to the bone ground with ink type and a bone border. The only chip-like element in the system.

### Stack (essay column)

A label-role heading closed by a hairline, then rows separated by hairlines: Faustina 600 link at 1.1875rem, mono date beneath. Hover turns the link `#ffc94d` and adds a 1px underline. A trailing "All N essays" link in Faustina with a hair-coloured underline.

### Code Plate

Code is measurement, so it moves onto slate and takes the data face: slate ground, `#39414a` border, `#d5d9de` text, 0.8125rem mono, horizontally scrollable. Its highlight inks (six hues, all clearing 6:1 on slate) are syntax-only; they are not palette tokens and never appear on another surface. Inline code is a 9% ink wash on bone; `kbd` adds a 35% ink border with a doubled bottom edge.

### Focus and Selection

`:focus-visible` is a 2px `#ffc94d` outline offset 2px on slate, switching to `#16181b` inside a plate. Selection is signal ground with ink text. The skip link sits offscreen and lands at the page gutter on focus, as a bone chip.

## Do's and Don'ts

### Do:

- **Do** put reading matter on bone and structure on slate, and paint any new full-bleed region with `--accent` so it inherits the current section.
- **Do** reserve mono for measured data — entry numbers, filing dates, counts, the holding line, and code.
- **Do** build any new record surface on the governing rule: meta left of it, text right of it, collapsing to stacked meta below 44rem.
- **Do** separate with 1px hairlines — `#39414a` on slate, `color-mix(in oklab, var(--ink) N%, transparent)` on bone.
- **Do** read every date from git and count every number from the source files at build time.
- **Do** re-measure the contrast table before shipping any palette change; every pair clears 4.5:1 today.
- **Do** keep type on the three faces and their assigned jobs: Archivo expanded-heavy for section names, banner titles and the wordmark; Faustina for prose; Azeret Mono for data.

### Don't:

- **Don't** use a section colour as ink, border, tint or hover state. It is a ground. Use `#ffc94d` for interaction.
- **Don't** add a `box-shadow`, gradient, blur or glass surface. There is none in the build and depth comes from the ground change.
- **Don't** round a corner. Every corner in the system is square.
- **Don't** set prose, proper names, source titles or the colophon in mono.
- **Don't** put a passage, entry body or essay prose on slate.
- **Don't** add a second animation. The strip's proportional open is the only authored moment, and it is gated behind `prefers-reduced-motion`.
- **Don't** let the metaphor into user-visible copy: no string says log, propagation, station, band, or callsign.
- **Don't** revive the discarded Card Catalog vocabulary — manila stock, drawer steel, one red tab, Courier Prime, Literata, `.card`, or a jittered masthead.
- **Don't** assert a licence, ship search or filtering, or design around analytics; PRODUCT.md leaves the licence undecided, does not authorise search or filtering, and no measurement ID has been supplied.

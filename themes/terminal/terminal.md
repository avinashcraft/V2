# Terminal — DRAFT

Status: DRAFT. Written fresh in V2's own words from the theme library theme
— no text or code copied from the source. Values below come only from
what the source states; anything the source did not publish is marked
TBD and must be set at review. Photo `terminal.jpg` copied from
theme library with attribution (theme library, MIT).

---
name: Terminal
slug: terminal
source: "Reference: theme library (MIT), inspired by"
photo: terminal.jpg (theme library, MIT)
genre: atmospheric
---

# Terminal

The page is the terminal surface, and its pictures are printed in
type. A near-black ground with a green cast, pale phosphor ink, one
bright phosphor green and a dim wash of it for what is added or
selected. Martian Mono for every glyph: heads wide, text narrow. A
picture is a grid of characters taken from the product's own text.
It reads as a tool made by people who live in a shell. It is NOT the
CRT costume, and NOT a dark product page holding a screenshot of a
terminal.

Design keywords (say these words to ask for this style): terminal ·
phosphor · Martian Mono · CLI · shell · command line · glyph picture ·
green on black · developer tool · self-hosted.

## Tokens

```css
:root {
  --color-bg: oklch(12.5% 0.012 150);      /* near-black ground, green cast */
  --color-surface: oklch(16% 0.016 150);   /* session or install well */
  --color-surface-2: oklch(20.5% 0.022 150); /* hover and selection */
  --color-ink: oklch(94% 0.03 140);        /* pale phosphor ink */
  --color-ink-2: oklch(82% 0.05 142);
  --color-muted: oklch(64% 0.06 145);
  --color-rule: oklch(27% 0.028 148);
  --color-rule-2: oklch(38% 0.045 146);
  --color-accent: oklch(87% 0.2 142);      /* bright phosphor green */
  --color-accent-ink: oklch(14% 0.02 150);
  --color-focus: oklch(87% 0.2 142);
  --color-accent-wash: oklch(23% 0.06 145);
  --glyph-0: oklch(30% 0.06 146);
  --glyph-1: oklch(38% 0.08 145);
  --glyph-2: oklch(47% 0.11 144);
  --glyph-3: oklch(57% 0.14 143);
  --glyph-4: oklch(67% 0.17 142);
  --glyph-5: oklch(77% 0.19 142);
  --glyph-6: oklch(86% 0.2 141);
  --glyph-7: oklch(94% 0.12 138);
  --font-display: "Martian Mono", ui-monospace, monospace;
  --font-body: "Martian Mono", ui-monospace, monospace;
  --radius-card: 0;
  --radius-button: 0;
  --shadow-card: none;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Martian Mono 500, wide stretch | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Martian Mono 400, narrow stretch | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a session in a paper-2 well across eight columns or more,
  typed once, its output lighting a diagram beside it. Or the glyph
  picture of the product, big, beside a short head.
- Headline style: Martian Mono 500 at wide stretch, line height 1.12.
  The h1 runs at most 3.75rem in two or three lines.
- Subhead: Martian Mono 400 at narrow stretch, 15 to 16px, line height
  1.65.
- Buttons: primary = accent block with dark text, square. Secondary =
  1px ink-2 border. Hover and state switch in steps of one.
- What the hero leads with: the shell itself. A typed session or a
  picture printed in glyphs is the first thing a visitor sees.

## Sections

- One hue, a ramp of lightness: ground, paper-2 for a session or an
  install well, paper-3 for hover and selection. Raised surfaces take
  a 1px rule border, square, never a shadow. Rule-2 is the firmer line
  under a table head or a diff file header.
- Rules: 1px rule colour between sections, rows and tabs.
- Pictures as glyphs: a picture with a strong silhouette on black,
  reduced to a grid of brightness levels, about 130 columns, cells
  1.85 times as tall as wide, drawn on a canvas. Each lit cell is one
  character of the product's text in glyph-0 to glyph-7, dim cells at
  62 percent size. A static pre block stands in without script. One
  or two a page, big.
- When a glyph grid cannot be made, one photograph stands in, in
  duotone with a 1px rule border: the machines themselves, never a
  screen showing an interface.
- No scanline, glow, bezel, title bar or traffic lights.
- Buttons everywhere: accent block primary, bordered secondary, both
  square. Install lines sit in a paper-2 well with tabs for brew,
  cargo and curl, underlined in the accent, and a copy icon that turns
  into a tick in the accent for 1.4 seconds.
- Cards: square wells with 1px rule borders. A selected row or tab
  takes the accent wash.

## Motion

- Scroll: a session types itself once when it enters the view.
- Reveals: a glyph picture resolves row by row from noise over about
  1.5 seconds, once.
- Hover: under the cursor the glyph cells flare to the accent, then
  settle. A caret blinks five times and holds.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — show every final state.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: glyph cells flare to the accent under the cursor, then settle.
- Glyph picture: a photograph rendered as a grid of characters from the product's own text, dim cells small, bright cells full.
- Diff: removed lines in muted behind a minus, added lines in ink on the accent wash behind a green plus, with a gutter of line numbers.
- Install well: paper-2 well with tabs, command at large size, copy icon turning into an accent tick.
- Motion: stepped where it is state, alive where it is a picture. Typing once, resolving once, caret blinking five times.

## Best for / avoid

- Best for: CLI and terminal tools, shell and command-line products,
  TUI apps, self-hosted and open-source tools, package managers,
  sysadmin and DevOps tools, homelab and dotfiles, install scripts.
- Avoid for: dark product pages that only show a terminal screenshot,
  CRT costume pages, pages that need a second colour or rounded cards.

## Don't

- Never a proportional face, and never a box-drawing glyph from a fallback font.
- Never a second hue: no amber, no cyan, no red for a removed line.
- Never a rounded corner, a pill or a soft card, and never a light section.
- Never more than one photograph, and only where glyphs cannot be made.

## On mobile

- TBD: the source states no mobile layout. The glyph grid is about
  130 columns wide, so on a small screen it must shrink or stack
  rather than overflow.

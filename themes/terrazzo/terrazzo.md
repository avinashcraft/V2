# Terrazzo — DRAFT

Status: DRAFT. Written fresh in V2's own words from the theme library theme
— no text or code copied from the source. Values below come only from
what the source states; anything the source did not publish is marked
TBD and must be set at review. Photo `terrazzo.jpg` copied from
theme library with attribution (theme library, MIT).

---
name: Terrazzo
slug: terrazzo
source: "Reference: theme library (MIT), inspired by"
photo: terrazzo.jpg (theme library, MIT)
genre: modern-minimal
---

# Terrazzo

A materials library's specification voice. Off-white paper, near-black
ink, wide Syne heads over a plain Onest body, JetBrains Mono for the
codes and the millimetres. White card surfaces ruled in 2px ink over
a hard offset hold the surfaces themselves, photographed flat-on and
close. Controls are ink. Colour arrives only in aggregate, in the
stone, timber, terrazzo and glaze the photographs show, with rust as
the one signal. It is organised like a sample drawer and reads like a
spec sheet. It is NOT a pastel lifestyle page, and NOT confetti.

Design keywords (say these words to ask for this style): terrazzo ·
materials library · samples · specification · Syne heads · JetBrains
Mono codes · flat-on surfaces · rust signal · sample drawer.

## Tokens

```css
:root {
  --color-bg: oklch(96% 0.009 82);         /* off-white paper */
  --color-surface: oklch(92% 0.012 82);
  --color-surface-2: oklch(87.5% 0.014 80);
  --color-plate: oklch(99.5% 0.003 82);    /* white card */
  --color-ink: oklch(16% 0.006 60);        /* near-black ink */
  --color-ink-2: oklch(27% 0.006 60);
  --color-muted: oklch(46% 0.01 60);
  --color-rule: oklch(81% 0.012 80);
  --color-accent: oklch(53% 0.15 38);      /* rust, the one signal */
  --color-accent-soft: oklch(91% 0.035 45);
  --color-accent-ink: oklch(99.5% 0.003 82);
  --color-focus: oklch(50% 0.16 38);
  --font-display: "Syne", ui-sans-serif, sans-serif;
  --font-body: "Onest", ui-sans-serif, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 0;
  --radius-button: 0;
  --shadow-card: 14px 14px 0 var(--color-surface-2);
  --shadow-card-hover: 14px 14px 0 var(--color-ink);
}
```

Colourways: `black`: ground `oklch(14% 0.005 60)` under bone ink
`oklch(96% 0.01 80)`; cards stay white; rust lifted to
`oklch(68% 0.14 40)`; bone controls with ink text. `stone`: warm grey
`oklch(85% 0.012 80)` under the same ink; rust; ink controls.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Syne 700 | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Onest 400 / 500 | Free (OFL, Google Fonts) | fonts.google.com |
| Mono | JetBrains Mono 500 | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a short Syne head, one plain line, and the library's one big
  number in Syne at twice display size on an ink band, with the
  families or the terms set beside it as a short ruled list. Or a set
  of four surfaces photographed flat-on, at one ratio.
- Headline style: Syne 700, line height 1.0, sentence case. The face
  sets wide, so heads stay short rather than drop a step. 800 turns
  clumsy and is never used. A figure at display size takes -0.04em
  tracking.
- Subhead: Onest 400 or 500, line height 1.5.
- Buttons: an ink filled primary with paper text beside a 2px inset
  ink outline, both square, Onest 500. On the ink band the primary
  turns plate with ink text.
- What the hero leads with: the material. A surface photographed
  flat-on, close enough to read the grain, is the first thing a
  visitor sees.

## Sections

- Rules: 2px ink on the top of a table, along a band's edge and around
  a card; 1px rule colour between rows. Radius 0 everywhere.
- Cards: plate white inside a 2px ink border over the hard offset,
  paper-3 with no blur. The page's one container; nothing else casts.
  A linked card swaps its offset to ink on hover.
- Bands: an ink band with paper text, or a paper-2 band. Never a
  coloured field. Two a page at most.
- Photographs: the surface itself, flat-on and close in even daylight,
  so grain, chips, veins and joints read near one to one. A set of
  four runs as a true set at one ratio. True colour, a little
  sharpened. Each sits in a card, edge to edge, with its caption
  beneath naming the family and the finish. Type never sits on a
  photograph.
- Buttons everywhere: ink primary, ink outlined secondary, both square.
  Rust reaches a code, a selected row or chip, a hover underline and
  the focus ring. Colour otherwise comes only from the photographs.
- Cards: the white plate card only. No texture and nothing drawn on
  the paper: the surfaces in the photographs are the pattern.

## Motion

- Scroll: none. The page is still.
- Reveals: none. A filtered row leaves without animation.
- Hover: a linked card swaps its offset from paper-3 to ink.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a linked card swaps its hard offset from paper-3 to ink.
- Plate card: white plate inside a 2px ink border over a hard offset, the page's one container.
- Spec table: full-width table under a 2px ink rule, code and size in mono, name in Onest 500, hovered row in rust soft with a rust code.
- Motion: still. Only the card offset swaps, over a micro duration.

## Best for / avoid

- Best for: materials libraries, architects, samples and catalogues,
  surfaces, stone, timber, terrazzo, ceramic and tile, interiors
  studios and showrooms, specification and swatch suppliers.
- Avoid for: pastel lifestyle pages, confetti or decorative pattern
  pages, pages that need colour outside the photographs.

## Don't

- Never a drawn chip, speck or confetti; a surface's colour comes from its photograph.
- Never a photograph as a background or under type; it lives in a card.
- Never a coloured primary on off-white paper; controls are ink.
- Never a rounded corner, on a card, a control or a photograph.

## On mobile

- TBD: the source states no mobile layout. Keep the spec table
  readable, one surface card per row, and the hard offset small
  enough to fit the screen.

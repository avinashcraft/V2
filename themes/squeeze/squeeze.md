# Squeeze — DRAFT

Status: DRAFT. Written fresh in V2's own words from the theme library theme
— no text or code copied from the source. Values below come only from
what the source states; anything the source did not publish is marked
TBD and must be set at review. Photo `squeeze.jpg` copied from
theme library with attribution (theme library, MIT).

---
name: Squeeze
slug: squeeze
source: "Reference: theme library (MIT), inspired by"
photo: squeeze.jpg (theme library, MIT)
genre: playful
---

# Squeeze

A market stall poured across the whole page. The ground is a forest
green with real chroma in it, not a muted olive. Warm white type sits
on top, round and heavy, and the fruit does the decorating. A price or
a day set huge is as much a part of the look as a crate of produce.
Peach shows up only where a visitor acts: the main button, a chosen
tile, a link on hover. One warm white card carries the thing someone
pays for. It feels cheerful and direct, like a stall holder calling
out what is ripe today. It is NOT a neutral grocery page with a green
button, and NOT an organic label in serif and kraft paper.

Design keywords (say these words to ask for this style): squeeze ·
forest green · market stall · fruit · Gabarito heads · peach controls ·
soft tiles · cheerful · fresh produce · weekly box.

## Tokens

```css
:root {
  --color-bg: oklch(41% 0.100 154);        /* forest green paper */
  --color-surface: oklch(47% 0.105 154);   /* tile, one step lighter */
  --color-surface-deep: oklch(34% 0.090 156); /* sunk well, one step deeper */
  --color-ink: oklch(99% 0.005 90);        /* warm white ink */
  --color-ink-2: oklch(94% 0.020 120);
  --color-muted: oklch(90% 0.030 150);
  --color-rule: oklch(55% 0.100 154);
  --color-accent: oklch(83% 0.115 56);     /* juicy peach */
  --color-accent-2: oklch(74% 0.150 46);   /* primary hover and pressed step */
  --color-accent-ink: oklch(30% 0.070 40);
  --color-focus: oklch(88% 0.14 85);
  --color-card: oklch(97% 0.012 85);       /* the one warm white card */
  --color-card-ink: oklch(24% 0.05 160);
  --font-display: "Gabarito", ui-sans-serif, system-ui, sans-serif;
  --font-body: "Manrope", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 24px;
  --radius-control: 16px;
  --radius-button: 999px;
  --shadow-card: 0 14px 32px -16px oklch(22% 0.05 160 / 0.5);
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Gabarito 800 | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Manrope 500 / 700 | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the green fills the screen edge to edge. One big head, one
  short line beside it, one action under it. A single figure, a price
  or a day, can carry the hero on its own.
- Headline style: Gabarito 800, sentence case, warm white, tight
  tracking, line height 1.0. Never under weight 700.
- Subhead: Manrope 500, muted, line height 1.55.
- Buttons: primary = peach fill with dark text; secondary = 2px ink
  outline. Both at 16px radius, Manrope 700.
- What the hero leads with: the green and the figure. The colour is
  the first thing a visitor remembers.

## Sections

- Tiles, not cards: a tile is the ground one step lighter at 24px
  radius, no border, no shadow. A sunk well takes the deeper green.
  A tile a visitor can choose sinks to the deeper green when chosen
  and takes a 3px peach ring.
- The one raised surface is the warm white card, once a page, for the
  thing a visitor pays for. Inside it the focus ring takes the dark
  card ink.
- Bands: the page is green, so a band is the lighter or the deeper
  green. Two a page at most. Never a white, grey or peach band.
- Photographs: fruit close in daylight, a crate from above, fruit held
  out, a heap on a stall. Bright, the fruit filling the frame. 24px
  radius, no ring, no shadow. Captions sit under in the label style.
  Type on a photograph sits over a deeper green scrim at 45 to 65%.
- Buttons everywhere: peach primary, ink outlined secondary. Peach
  stays on controls only: the primary, a chosen chip or tile ring, a
  link hover. Never peach type, never a peach field.
- Cards: the single warm white card only. No texture anywhere. The
  green is a flat colour.

## Motion

- Scroll: no reveal, no parallax, no loop. Nothing that cannot be
  pressed reacts.
- Reveals: none.
- Hover: a control presses 1px down; a choosable tile steps one green
  lighter; a chosen tile rings in peach.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a control presses 1px down; a choosable tile steps one green lighter on hover.
- Tile: ground one step lighter at 24px radius, no border, no shadow; chosen tiles sink to the deeper green with a 3px peach ring.
- Figure: a price, size or day in Gabarito 800 at statement size, straight on the green, unit at full weight.
- Card: the one warm white card with dark ink and a soft shadow, for the thing a visitor pays for.
- Motion: state only. Press, ring and step. No reveal, no parallax, no loop.

## Best for / avoid

- Best for: fruit and food boxes, grocers, markets, delivery and
  weekly subscriptions, farm shops, stalls, orchards, local and
  seasonal produce.
- Avoid for: neutral grocery templates, organic labels in serif and
  kraft, pages that need a pale or white ground.

## Don't

- Never a neutral ground. White is for the one card; grey does not exist. The page is green.
- Never a dull or greyed green; the ground keeps its chroma.
- Never a weight under 500, a serif, or a mono figure: numbers are Gabarito.
- Never a hairline border; a 1px rule lives only between list rows.
- Never a dim photograph, and never one on every screen.

## On mobile

- TBD: the source states no mobile layout. Keep the green ground full
  width, the figure at statement size, and one tile per row.

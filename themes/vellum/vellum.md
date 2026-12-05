# Vellum — DRAFT

Status: DRAFT. Written fresh in V2's own words from the theme library theme
— no text or code copied from the source. Values below come only from
what the source states; anything the source did not publish is marked
TBD and must be set at review. Photo `vellum.jpg` copied from
theme library with attribution (theme library, MIT).

---
name: Vellum
slug: vellum
source: "Reference: theme library (MIT), inspired by"
photo: vellum.jpg (theme library, MIT)
genre: editorial
---

# Vellum

An old printing house. A parchment ground, umber ink, Grenze Gotisch
for the heads, its roman sibling Grenze for a sentence set large, a
plain Hanken Grotesk for everything read, hairlines and double rules,
and ultramarine as the one pigment. The gothic face carries the age,
so nothing else is ornamented. No tavern, no distressed pastiche, no
cream-and-serif editorial page.

Design keywords (say these words to ask for this style): vellum ·
parchment · Grenze Gotisch · ultramarine · ledger · roastery ·
bookshop · press · letterpress · heritage · artisan · manuscript.

## Tokens

```css
:root {
  --color-bg: oklch(94% 0.024 82);         /* parchment paper */
  --color-surface: oklch(90% 0.032 80);
  --color-surface-2: oklch(86% 0.036 78);
  --color-ink: oklch(23% 0.025 55);        /* umber ink */
  --color-ink-2: oklch(31% 0.024 58);
  --color-muted: oklch(46% 0.024 64);
  --color-rule: oklch(75% 0.035 72);
  --color-accent: oklch(43% 0.17 268);     /* ultramarine pigment */
  --color-accent-deep: oklch(35% 0.15 268);
  --color-accent-soft: oklch(89% 0.035 268);
  --color-accent-ink: oklch(95% 0.02 82);
  --color-focus: oklch(50% 0.18 268);
  --font-display: "Grenze Gotisch", ui-serif, Georgia, serif;
  --font-body: "Hanken Grotesk", ui-sans-serif, sans-serif;
  --font-statement: "Grenze", ui-serif, Georgia, serif;
  --radius-card: 2px;
  --radius-button: 2px;
  --shadow-card: none;
}
```

Colourways: `oxblood`, reversed: ground `oklch(27% 0.09 20)`, ink
`oklch(94% 0.02 80)`, pigment gold `oklch(84% 0.11 85)` texted in the
ground, rule `oklch(44% 0.08 20)`, fibre at 0.25. `indigo`, the ledger:
ground `oklch(93% 0.012 240)`, ink `oklch(24% 0.035 265)`, the same
ultramarine, rule `oklch(76% 0.02 250)`, fibre at 0.14.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Grenze Gotisch 600 | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Hanken Grotesk 400 / 500 / 600 | Free (OFL, Google Fonts) | fonts.google.com |
| Statement | Grenze 400 (roman sibling) | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: one sentence of the page in Grenze 400 across nine or ten
  columns on the fibre band, and beneath it, parted by a hairline,
  the page's own numbers in Grenze Gotisch at display size in pigment
  with a plain label under each.
- Headline style: Grenze Gotisch 600 for h1 and h2, line height 0.92,
  sentence case. It closes up below 30px, so h3 and smaller set in
  Hanken Grotesk 600.
- Subhead: Hanken Grotesk 400 or 500, line height 1.55.
- Buttons: a pigment filled primary with light text that deepens on
  hover, beside a ghost with a 1px ink border, both 2px radius, Hanken
  Grotesk 500.
- What the hero leads with: the statement. One large roman sentence
  with its figures in pigment is the first thing a visitor reads.

## Sections

- Rules: 1px rule hairlines between rows, 1px ink along a section's
  top, and a 4px double ink rule where a printer would double one:
  over a table's head, under the masthead, along the top of a band.
- Radius 2px everywhere, no pills, no shadows. The page is printed flat.
- Bands: a paper-2 band carrying the fibre wash, and one ultramarine
  band. Two a page at most, never touching.
- Photographs: the trade in its own light, the drum, the cooling tray,
  sacks, the counter, hands at the bench. Close, no face to the lens.
  Warmed, 2px radius, a 1px rule edge. Captions beneath carry a fact.
  A head sits on one only over an umber scrim.
- Texture, the fibre wash: long tan fibres, stitched so they never
  tile, multiplied at 0.5, on a band or a well only.
- Buttons everywhere: pigment primary, ink ghost secondary, both 2px
  radius. Links underline in pigment on hover. Inputs take 2px radius
  and a 1px ink border.
- Cards: ruled rows and ledger tables, not boxed cards. A hovered row
  takes the accent soft wash.

## Motion

- Scroll: none. The page is still.
- Reveals: none.
- Hover: a hover underline in pigment, a row's soft wash, the primary
  deepening.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a link underlines in pigment, a ledger row takes the soft wash, the primary deepens.
- Fibre wash: long tan fibres multiplied at 0.5 on a band or a well only, never tiled.
- Double rule: a 4px double ink rule over a table head, under the masthead, along the top of a band.
- Statement: one sentence in Grenze 400 at display size with its figures in Grenze Gotisch in pigment.
- Motion: still. Hover underlines and washes only, no reveal, no parallax.

## Best for / avoid

- Best for: roasteries, coffee and bakeries, wine and cellars,
  apothecaries, bookshops, presses and letterpress, guilds, heritage
  and artisan brands, manuscripts, editions and tastings.
- Avoid for: tavern or distressed pastiche pages, cream-and-serif
  editorial pages, pages that need a second texture or a bright
  modern accent.

## Don't

- Never clay, terracotta or oxblood as the pigment on parchment; oxblood is a ground only.
- Never Grenze Gotisch below 30px, at paragraph length, or opening a head on a capital I, which reads as J.
- Never a deckled edge, a vignette, a coffee ring, a burn or a second texture.
- Never the founding year alone as the hero's head; it sits in a sentence, a row or a figure with its label.

## On mobile

- TBD: the source states no mobile layout. Keep the Gotisch heads
  above 30px, the statement at a readable size, and the ledger table
  to one column of rows.

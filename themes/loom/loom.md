# Loom - DRAFT

Status: DRAFT. Written fresh in V2's own words from theme library - no text or code copied from the source. Values below come only from what the source states; anything the source did not publish is marked TBD and must be set at review. Photo: theme library, MIT.

---
name: Loom
slug: loom
genre: editorial
source: "Reference: theme library (MIT), inspired by"
photo: loom.jpg
---

# Loom

A weaving studio speaking quietly. Ecru paper, Caslon cut for display with a book's calm over a plain Hanken Grotesk, thin rules, and one deep indigo, the colour of dyed yarn, that arrives as a band or a button and never as a wash. The cloth is photographed close in window light. Nothing is drawn to stand in for it. It reads crafted because the page is ruled like a pattern book. It is not a cream and terracotta craft page and not a linen photograph behind everything.

Design keywords (say these words to ask for this style): loom · weaving · textile · linen · wool · ecru · Libre Caslon Display · indigo · handmade · slow · by the metre · pattern book.

## Tokens

```css
:root {
  --color-paper: oklch(95.5% 0.014 85); --color-paper-2: oklch(92% 0.022 84); --color-paper-3: oklch(85% 0.032 80);
  --color-ink: oklch(21% 0.012 60); --color-ink-2: oklch(31% 0.012 60); --color-muted: oklch(46% 0.014 62);
  --color-rule: oklch(83% 0.022 84); --color-rule-ink: oklch(21% 0.012 60);
  --color-accent: oklch(34% 0.115 267); --color-accent-2: oklch(43% 0.125 267); --color-accent-ink: oklch(95.5% 0.014 85); --color-focus: oklch(43% 0.15 267);
  --font-display: "Libre Caslon Display", "Libre Caslon Text", ui-serif, Georgia, serif; --font-body: "Hanken Grotesk", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "DM Mono", ui-monospace, monospace;
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-ink: 2px;
  --shadow-card: none;
  --tracking-display: -0.01em; --display-weight: 400;
}
```

Colourways (from the source): `ecru` (default, the block above); `indigo`, paper oklch(34% 0.10 266), ink ecru oklch(95% 0.015 85), rule oklch(50% 0.09 266), the button turning ecru with indigo text; `oat`, paper oklch(88% 0.04 80), ink oklch(15% 0.01 60), rules in the ink at 1px, indigo oklch(38% 0.10 266) kept to a rule and a button.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Libre Caslon Display | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Hanken Grotesk | Free (OFL, Google Fonts) | fonts.google.com |
| Mono (comparing figures and code only) | DM Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that it is not free, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: one headline, one subhead, one action on ecru paper; the hero leads with the cloth, photographed close in window light.
- Headline style: Libre Caslon Display 400, tracking -0.01em, line height 1.04 (1.0 on a hero head of two lines), sentence case, roman. The face has one weight and no italic. Never set it under 32px, where its hairlines break up.
- Subhead: Hanken Grotesk 400 and 500 at 16 to 18px, line height 1.5; the lead in muted.
- Buttons: an indigo filled square button in Hanken Grotesk 500 with ecru text beside a text link with a 2px bottom border in the text colour. On indigo the button turns ecru with indigo text.
- What the hero leads with: the weave, close up, and the price a metre in Caslon.

## Sections

- The specification as ruled rows: fibre, width, weight, lead time and price as a pattern book sheet, the label on the left in Hanken, the value in Caslon at title size and up, the price row set largest; an ink rule above the first row.
- The price as a figure: the price a metre in Caslon at display size beside the sum worked out in rows (metres, rate, total), on a sand well or on the indigo band where the order is placed.
- Time as a ruled scale: a lead time drawn as weeks on a hairline scale in DM Mono, the span the cloth is on the loom as a sand bar and the window it lands in as an indigo line.
- A comparison in two columns: linen beside wool, parted by one ink rule, rows aligned.
- Bands: a paper-2 band, or one indigo band (accent ground, ecru text). Two a page at most.
- Buttons everywhere: indigo square primary, text link secondary. Links lift their 2px underline into indigo on hover. Inputs are square with a 1px rule border and the indigo focus ring, ecru on the indigo band.
- Cards: square everywhere, radius 0 on wells, photographs, inputs and controls. Flat: depth is a paper step, paper-2 as a band or well and sand (paper-3) as a deeper well. Nothing casts a shadow.

## Motion

- Scroll: not specified by the source. Keep motion to state only: this style is calm, not animated.
- Reveals: none. Content is visible by default.
- Hover: an underline turns indigo and the primary lightens to accent-2, over a short duration, once.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` - no motion when set.

## Parts (separable - a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is written so it can be lifted out alone - on one button or one section - in the theme's own tokens. The agent never forces the whole theme when the user asked for one piece (see V2-541).

- Hover: a link underline turns indigo; the primary lightens to accent-2.
- Ruled rows: 1px rule between rows, a 2px ink line above a list's first row, under a table's head and under the nav. No borders on wells.
- Indigo band: accent ground with ecru text, for one band a page at most.
- Price in Caslon: the price a metre in Libre Caslon Display at display size, with the sum worked out in rows beside it.

## Best for / avoid

- Best for: weaving, textile, linen and wool; weaving studios, cloth, fabric by the metre and handmade craft; ateliers, makers, workshops, commissions, interiors and samples; slow work with a natural, indigo story.
- Avoid for: cream and terracotta craft pages; linen photographs behind everything; loud sales pages that need a warm accent.

## Don't

- Never indigo as a page wash or a tint on the ecru colourway. It is a band, a line or a fill.
- Never a mono label voice. Widths and weights earn the mono, the captions do not.
- Never a ruler, a warp or a thread pattern drawn on the page. The cloth is photographed and the metre priced in type.
- Never a warm accent (rust, clay, terracotta) next to the ecru. Sand is a paper, not an accent.
- Never a radius, a shadow or a soft card. Loom is rules, squares and paper steps.

## On mobile

- TBD - the source states no mobile behaviour. Keep the square surfaces, the thin rules and the single indigo; do not round the corners, add shadows or draw a thread pattern to fill small screens.

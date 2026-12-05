# Hedgerow - DRAFT

Status: DRAFT. Written fresh in V2's own words from theme library - no text or code copied from the source. Values below come only from what the source states; anything the source did not publish is marked TBD and must be set at review. Photo: theme library, MIT.

---
name: Hedgerow
slug: hedgerow
source: "Reference: theme library (MIT), inspired by"
photo: hedgerow.jpg
genre: editorial
---

# Hedgerow

A dark page that reads as green, not night. Deep leaf green ground, cream ink, sharp high contrast Prata names over quiet Manrope, plants photographed close in shade, and one chartreuse that marks the controls and the few lines the page draws. It feels like a field guide opened on a bench: botanical, exact, fresh. It is not black luxury with a gold accent, and it is not a rustic kraft paper page.

Design keywords (say these words to ask for this style): hedgerow · field guide · deep leaf green · cream ink · Prata heads · chartreuse signal · botanical · provenance · harvest · batch · seasonal.

## Tokens

```css
:root {
  --color-paper: oklch(24% 0.052 158); --color-paper-2: oklch(19.5% 0.045 158); --color-paper-3: oklch(29.5% 0.05 158);
  --color-ink: oklch(93% 0.022 88); --color-ink-2: oklch(81% 0.035 150); --color-muted: oklch(69% 0.045 150);
  --color-rule: oklch(35% 0.05 158);
  --color-accent: oklch(87% 0.19 118); --color-accent-2: oklch(92% 0.13 118); --color-accent-deep: oklch(46% 0.12 128); --color-accent-ink: oklch(22% 0.05 158); --color-focus: oklch(92% 0.13 118);
  --font-display: "Prata", Georgia, serif; --font-body: "Manrope", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "IBM Plex Mono", ui-monospace, monospace;
  --radius-card: 0; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: none;
  --tracking-display: -0.005em; --display-weight: 400;
}
```

Colourways (from the source): `hedge` (default, the block above); `sloe` with plum ground oklch(25% 0.06 320), ink oklch(94% 0.02 80), straw accent oklch(88% 0.15 95). The moss strength, `--color-accent-deep`, takes the chartreuse's place on the cream band, where chartreuse vanishes.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Prata | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Manrope | Free (OFL, Google Fonts) | fonts.google.com |
| Mono (code only) | IBM Plex Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that it is not free, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: one headline, one subhead, one or two actions on the deep green ground; the hero leads with the plant, not the product.
- Headline style: Prata 400, sentence case, roman, line height 1.08, cream ink. Item titles take Prata too, never under 22px, where its hairlines thin out.
- Subhead: Manrope 400 at 17px, line height 1.6, in `--color-ink-2`.
- Buttons: primary is a chartreuse pill in Manrope 700 with dark green text; secondary is a pill outlined in 1.5px chartreuse. Hover lightens the primary to `--color-accent-2`. On the cream band both turn hedge green.
- What the hero leads with: the green ground and one sharp Prata name.

## Sections

- Field guide index: rows with the common name in Prata at 24px or larger, the Latin name in the label style beside it, then one line, under a 1.5px chartreuse rule heading the list that matters most.
- Figures as a bottle label: batch, count, price, distance in Prata at display size and up, parted by vertical rules on a `--color-paper-2` band; one figure in chartreuse.
- Statement in cream: one Prata sentence at display size on the green, or the cream band holding a working control (a quantity and its running total in Prata) with moss rules.
- Table as a still log: batch, date bottled, count and price as ruled rows, tabular numerals, the current row's rule in chartreuse.
- Bands: a `--color-paper-2` band, and one cream band (cream ground, green text, moss line work, hedge green controls) for the densest section. Two a page at most.
- Buttons everywhere: chartreuse pill primary, chartreuse outline secondary. Links are cream with a 1px chartreuse underline.
- Cards: square and flat, radius 0, no shadow, no blur, no gradient except a photograph's scrim. Depth is a paper step: a well in `--color-paper-3`, a band in `--color-paper-2`.

## Motion

- Scroll: not specified by the source. Keep motion still: this style is a field guide, not an animation.
- Reveals: none. Content is visible by default.
- Hover: the primary lightens, an underline thickens, a row's rule turns chartreuse, over a short duration. No growth, no drift, no scroll reveal.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` - no motion when set.

## Parts (separable - a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is written so it can be lifted out alone - on one button or one section - in the theme's own tokens. The agent never forces the whole theme when the user asked for one piece (see V2-541).

- Hover: the primary lightens to `--color-accent-2`; a link underline thickens in chartreuse; a row's rule turns chartreuse.
- Chartreuse rule: a 1.5px chartreuse rule heading the one list that matters most, with 1px `--color-rule` hairlines between its rows.
- Cream band: cream ground, green text, moss line work, hedge green controls, for the densest section only.
- Figures in Prata: batch, count, price or distance in Prata at display size, lining and tabular numerals, one figure in chartreuse.

## Best for / avoid

- Best for: distilleries, gin and breweries; foragers, botanicals, nature reserves and nurseries; field guides, provenance, harvest and seasonal batches; walking trails and countryside maps.
- Avoid for: black luxury pages with gold accents; rustic kraft paper pages; bright, high key photography.

## Don't

- Never a second accent. Sold out is muted, not red.
- Never a black or blue-black ground. The dark is leaf green, or plum on `sloe`.
- Never a bright, high key photograph. A berry on white or a sunny meadow reads as a hole in the green.
- Never chartreuse running text, a chartreuse band, or chartreuse on cream.

## On mobile

- TBD - the source states no mobile behaviour. Keep the square surfaces, the pill controls and the single chartreuse signal; do not add a second accent or a bright photograph to fill small screens.

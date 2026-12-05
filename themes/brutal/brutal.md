---
name: Brutal
slug: brutal
source: "Reference: theme library (MIT), inspired by"
photo: brutal.jpg
genre: editorial
---

# Brutal

Photo: theme library, MIT.

A raw, engineered sheet. Near-white poster stock, near-black ink that arrives as 3px rules, boxed cells and solid fills, Libre Franklin at its blackest in tight capitals, zero radius, and one acid yellow that only ever fills. The grid is drawn, not implied: cells share their rules, and a number or a word set big inside a box is the page's ornament. Photographs print hard in the ink. It is not a dark hacker page, not a decorated zine, and not a sticker sheet of offset shadows.

## Tokens

```css
:root {
  --color-paper: oklch(97.5% 0.006 95); --color-paper-2: oklch(94% 0.007 95); --color-paper-3: oklch(89.5% 0.008 95);
  --color-ink: oklch(10% 0.006 95); --color-ink-2: oklch(16% 0.006 95); --color-muted: oklch(40% 0.008 95);
  --color-rule: oklch(10% 0.006 95);
  --color-accent: oklch(90% 0.19 105); --color-accent-ink: oklch(10% 0.006 95); --color-focus: oklch(48% 0.1 110);
  --font-display: "Libre Franklin", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);
  --font-outlier: var(--font-display);
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 3px; --shadow-card: none;
  --tracking-display: -0.03em; --display-weight: 900;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Libre Franklin | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Libre Franklin | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: one blunt sentence in 900 capitals across all twelve columns at display size or larger, sitting on a 3px rule, nothing else on the screen but its attribution.
- Headline style: Libre Franklin 900, uppercase, tight tracking, line-height 1.0. A statement or the hero head may run past the display cap. Set it to fill the measure, not to sit politely inside it.
- Subhead: Libre Franklin 400 at 17 to 18px, line-height 1.5, sentence case, in ink.
- Buttons: a 3px-bordered paper button beside a solid ink button with paper text, Libre Franklin 700 in sentence case, 48 to 52px. Hover inverts either in one frame.
- What the hero leads with: the blunt sentence, set big inside the grid, with nothing else competing.

## Sections

- An index as a boxed table: rows inside one 3px box, hairlines between, the number in 900 at section size in its own cell, the entry in 700 at title size, one line in 400. The hovered or current row fills yellow under its ink.
- A statement: one blunt sentence in 900 capitals, as the hero.
- Cells as a bento: facts set as words or numbers in 900 capitals inside boxed cells that share their rules, one lead cell twice the size, an ink cell for contrast, a photograph flush in one cell.
- The form as the grid: fields as boxed cells sharing their rules, a choice set as two big word cells that fill yellow when chosen, the send button an ink cell.
- Buttons everywhere: 3px-bordered paper primary, solid ink secondary. Links are ink, underlined; hover fills yellow under the ink. Inputs zero radius, a 3px border, ink on paper, 52px.
- Cards: no cards. Two rule weights and no others: a 3px bar boxes a well, a table, a cell or a photograph; a hairline splits rows inside them. Neighbouring cells share one 3px rule, never two. Zero radius on everything. Depth is fill and border, never shadow.

## Motion

- Scroll: none.
- Reveals: none. No reveal, no bounce, no parallax.
- Hover: state flips in one frame. A surface inverts to ink with paper text, or fills yellow under its ink.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Boxed cells: cells that share one 3px rule, never two, with hairlines splitting rows inside them.
- Yellow fill: the acid yellow as a fill only, never type, a rule or a ring. A chosen option, a mark in running text, a hovered row or link. Always under ink, never over a photograph, under 5% of a screen.
- Invert hover: a surface inverts to ink with paper text, or fills yellow under its ink, in one frame.
- Ink band: an ink band with paper text, or a paper-2 band ruled top and bottom with a 3px bar. Two bands a page at most. The yellow never runs as a band.
- Hard photograph: raw documentary of the thing in use, printed hard in the ink, cropped tight and flush inside a 3px frame, or full-bleed where the page is loudest. Type meets a photograph only on a solid ink or paper block set flush against the frame, never a scrim.

## Best for / avoid

- Best for: brutalist and raw statements, bold high-contrast pages, agencies, design studios, portfolios, streetwear, drops, zines, type-forward work, graphic design, posters, festivals, collectives. Any page that says the thing flat.
- Avoid for: dark hacker pages, decorated zines, sticker sheets of offset shadows, pages that need a second colour, soft edges or ornament.

## Don't

- Never a rounded corner or a shadow, blurred or hard-offset. Depth is border and fill.
- Never an ornament, a fleuron or a layered offset stack. Brutal is raw, not decorated.
- Never black paper. This is a light sheet with black structure.
- Never a second colour. Photographs print in the ink, and the yellow only fills.
- Never two rules where cells meet. A doubled 6px seam reads as a mistake, not as structure.

## On mobile

- Cells still share one 3px rule where they meet. Do not let a doubled 6px seam appear.
- The statement stays one blunt sentence in 900 capitals. Let it fill the measure.
- Photographs stay cropped tight and flush inside a 3px frame. Type never sits on one over a scrim.

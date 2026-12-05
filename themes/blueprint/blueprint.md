---
name: Blueprint
slug: blueprint
source: "Reference: theme library (MIT), inspired by"
photo: blueprint.jpg
genre: modern-minimal
---

# Blueprint

Photo: theme library, MIT.

A drafting sheet as a material. Prussian-blue paper, a white line for ink, Chakra Petch drafted capitals over IBM Plex Sans, mono measurements with their units, keylines instead of cards, and photographs printed as cyanotypes, the sheet's blue in the shadows and its white in the light. It reads technical because everything is a line, a dimension or a print on one ground, and the line is the only signal. It is not a dark product page with a blue gradient, and it is not a neon wireframe.

## Tokens

```css
:root {
  --color-paper: oklch(35% 0.105 256); --color-paper-2: oklch(31% 0.10 257); --color-paper-3: oklch(26.5% 0.095 258);
  --color-ink: oklch(97% 0.012 240); --color-ink-2: oklch(90% 0.025 242); --color-muted: oklch(80% 0.045 244);
  --color-rule: oklch(93% 0.02 240 / 0.85); --color-rule-2: oklch(93% 0.02 240 / 0.32);
  --color-grid: oklch(97% 0.01 240 / 0.09); --color-grid-2: oklch(97% 0.01 240 / 0.2);
  --color-accent: oklch(97% 0.012 240); --color-accent-ink: oklch(33% 0.105 256); --color-focus: oklch(97% 0.012 240);
  --font-display: "Chakra Petch", ui-sans-serif, sans-serif; --font-body: "IBM Plex Sans", ui-sans-serif, sans-serif;
  --font-outlier: "IBM Plex Mono", ui-monospace, monospace;
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-heavy: 2px; --shadow-card: none;
  --tracking-display: -0.012em; --display-weight: 600; --sheet-inset: 20px; --tick: 14px;
}
```

Sheets, stated in the stamp: `cyanotype` (the block above, default), `whiteprint` (ground oklch(97.5% 0.006 240), ink oklch(35% 0.105 256), muted oklch(52% 0.07 255)), or `brownline` (ground oklch(86% 0.045 80), ink oklch(28% 0.05 50), muted oklch(45% 0.05 55), a red pencil oklch(45% 0.19 28) for annotation only).

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Chakra Petch | Free (OFL, Google Fonts) | fonts.google.com |
| Body | IBM Plex Sans | Free (OFL, Google Fonts) | fonts.google.com |
| Measurements | IBM Plex Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the prompt's one number in Chakra Petch at display size, set on a dimension string that spans ten or twelve columns between its two real ends, a first year and now, or a smallest and largest span, the ends in mono.
- Headline style: Chakra Petch 600, uppercase for h1 and h2 at line-height 1.02, sentence case for h3. One weight a head, roman.
- Subhead: IBM Plex Sans 400, reversed on the sheet, nothing lighter than 400. Labels and controls in 500.
- Buttons: an ink-filled primary with sheet-coloured text beside a 1px-outlined secondary in ink, both square, 48px, IBM Plex Sans 500.
- What the hero leads with: the one number, measured between its two real ends.

## Sections

- Figures as dimensions: as the hero, one number on a dimension string between two real ends.
- Tables as drawing registers: a stage schedule, a deliverables list or a price list as a keylined table. Stage numbers in mono in their own column, the row title one weight heavier, a 2px line under the head row. On paper-2 it reads as the register sheet of a set.
- Forms as a title block: fields set as cells of a keylined block, each label at the cell's top left, the cells sized by what they hold, the submit in the ink fill at the block's foot.
- Comparisons and steps as elevations: two options side by side as columns parted by one heavy line, or stages as a run along one long dimension string with a tick at each stage, each stage a numeral, a title and a line.
- Buttons everywhere: ink-filled primary, 1px-outlined secondary, square, 48px. Links in ink with a 1px underline that clears on hover. Inputs square, 48px, a 1px keyline on paper-2, the white focus ring, never a glow.
- Cards: no cards. Lines only: 1px keylines on every surface, a second keyline 5px inside on a figure or a photograph. Radius 0, no shadows. Depth is a second line, a heavy line, or a one-step darker ground.

## Motion

- Scroll: static, drafted. A rule or a dimension string may draw itself once a page, scaleX from its left tick over the long duration on ease-out.
- Reveals: none. Hover on a keylined surface that links darkens its ground one step.
- Hover: ground darkens one step. Nothing else moves.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Dimension string: a hairline with a 45-degree tick at each end and short extension lines, its value set above it. It measures something real, never a decoration.
- Double keyline: a 1px keyline on a figure or photograph, with a second keyline in the fainter rule colour 5px inside.
- Drawing grid: 24px minor lines and 120px major lines, offset by the sheet inset, only under a drawing, a schedule or a chart of real data.
- Title block form: fields as cells of a keylined block, labels at each cell's top left, submit in the ink fill at the foot.
- Cyanotype photograph: a structure shot square-on so it reads like a drawing, printed as a cyanotype inside the double keyline. Pick frames with a real white and a real shadow, since grey prints flat.

## Best for / avoid

- Best for: architecture, architects, engineering, construction, structural work, interiors, planning, surveying, CAD, drafting, fabrication, prefab, developers, technical specs, permits, renovation, architecture studios, timber.
- Avoid for: dark product pages with blue gradients, neon wireframes, pages that need filled cards, colour, or rounded corners.

## Don't

- Never a filled card, a blur or a lifted panel. The sheet has lines, not layers.
- Never a second colour on the cyanotype, in type or in a photograph. The red pencil belongs to the brownline sheet.
- Never a building, frame or section drawn to stand in for a project, and never a dimension string with an invented value. A drawing is real project data or it is absent.
- Never the grid as wallpaper behind prose, and never a lowercase h1 or h2.
- Never a rounded corner, anywhere.

## On mobile

- The dimension string keeps its ticks at both ends and its real value above it. Do not invent a value to fill the measure.
- The grid sits only under a drawing, a schedule or a chart of real data. Never as wallpaper behind prose.
- Headlines stay uppercase for h1 and h2. Corners stay square everywhere.

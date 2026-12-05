---
name: Halftone
slug: halftone
source: "Reference: theme library (MIT), inspired by"
photo: halftone.jpg (theme library, MIT)
genre: playful
---

# Halftone

A loud one-colour print voice. Butter-cream stock, brown-black ink, a fat Ultra slab for heads, Chivo for everything else, 3px ink rules and one vermilion that prints solid on controls and as a dot screen on a band or a well. Photographs are the only full colour, close and bright like a label's product shot. It feels screen-printed because there is one ink and its dots fade from solid to nothing, not because anything is drawn. Not a comic-book pop-art page, not a pastel snack brand.

## Tokens

```css
:root {
  --color-paper: oklch(96.2% 0.032 94); --color-paper-2: oklch(92.6% 0.046 92); --color-paper-3: oklch(87.5% 0.058 90);
  --color-ink: oklch(23% 0.040 38); --color-ink-2: oklch(33% 0.045 40); --color-muted: oklch(44% 0.048 44);
  --color-rule: oklch(82% 0.042 82);
  --color-accent: oklch(54.5% 0.215 33); --color-accent-deep: oklch(46% 0.19 31); --color-accent-ink: oklch(97% 0.022 94); --color-focus: oklch(46% 0.19 31);
  --color-dot: var(--color-accent); --halftone-size: 12px; --halftone-dot: 3px;
  --font-display: "Ultra", ui-serif, Georgia, serif; --font-body: "Chivo", ui-sans-serif, sans-serif;
  --radius-card: 0; --radius-input: 3px; --radius-pill: 999px; --rule-hair: 1px; --rule-bar: 3px;
  --shadow-card: none;
  --tracking-display: 0.005em; --display-weight: 400;
}
```

Stocks (stated in the source): cream and vermilion (default, the tokens above); lemon on black, ground `oklch(19% 0.01 60)` under `oklch(96% 0.02 90)`, spot yellow `oklch(88% 0.17 95)` with dark ink on it; blood orange, the colour goes into the stock, `oklch(72% 0.17 45)` under plum `oklch(24% 0.06 25)`, the plum ink is also the spot, so the dots print dark.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Ultra | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Chivo | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: settled hero. One real number as a poster: the calories, the size, the price, in Ultra at 240px and over, solid spot on the cream, its unit and its one line in Ultra ink at section size beside it.
- Headline style: Ultra 400, its only weight, roman, sentence case, line-height 1.08, tracking 0.005em. One colour per head. A number at 200px and over may print solid in the spot, tracked -0.02em, line-height 0.9 when it stands alone on its line.
- Subhead: Chivo 400, 17px, line-height 1.55, in ink-2.
- Buttons: a spot-filled button in Chivo 700 at 3px radius beside a plain 3px spot underline with no box.
- What the hero leads with: the number. One huge figure in solid vermilion.

## Sections

- The label as a panel: a 3px ink rule over full-width rows, the name in Chivo 700, the value in Ultra at item size, hairlines between, the way a can's back reads. Never shrunk into a box.
- The order on the spot: a spot band with a cream knockout head, a stepper and its running total in Ultra, the screen fading in from one edge behind the empty side.
- A statement knocked out: one blunt sentence in Ultra at display size, cream out of the ink or the spot, nothing else on the field but its links.
- Buttons everywhere: spot-filled primary, spot-underline secondary.
- Cards: one boxed surface only, the well. Paper-2 inside a 3px ink border, square, with nothing boxed inside it. No shadow anywhere.

## Motion

- Scroll: no scroll motion. The screen never moves.
- Reveals: none. State only: a button darkens one step over a short duration.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a button darkens one step. Links carry a spot underline.
- Dot screen: a 3px dot on a 12px cell in the spot, masked to fade from solid to nothing, on a band or a well. One screened field per section, never under or across type or a photograph.
- Poster figure: one real number in Ultra at 240px and over, solid spot on the cream, unit and one line beside it.
- Label panel: a 3px ink rule over full-width rows, name in Chivo 700, value in Ultra at item size, hairlines between.

## Best for / avoid

- Best for: drinks, soda, food brands, print shops, zines, magazines, record labels, packaging, campaigns, labels, bottles, cans, screen print, bold one-colour work, retail, craft, loud fruit and snack brands.
- Avoid for: comic-book pop-art pages, pastel snack brands, pages that need a second ink, soft shadows or rounded wells.

## Don't

- Never a second ink; one spot does dots, buttons and fields, and a blue link on the cream is a different printer.
- Never a gradient that is not dots; a fade is a screen from solid to nothing.
- Never dots under or across type or a photograph.
- Never a synthesised bold Ultra, a soft shadow or a rounded well.
- Never spot type smaller than a section head on the cream; it prints weak, so small spot type takes the deep spot.

## On mobile

- TBD — the source does not state mobile behaviour.

---
name: Spore
slug: spore
source: "Reference: theme library (MIT), inspired by"
photo: spore.jpg
genre: atmospheric
---

# Spore

Photo: theme library, MIT.

A cellar at night. Coffee-ground black warmed toward brown, a warm grain on its wells, parchment Young Serif over Instrument Sans, soft pills, photographs lit only by lamps and candles, and one oyster-mushroom pink. It feels close and handmade because the warmth sits in the ground, the grain, the figures and one soft colour, never in drawn light. It is not a dark-mode template with a glow, nor a wellness label.

## Tokens

```css
:root {
  --color-paper: oklch(15% 0.012 60); --color-paper-2: oklch(19% 0.014 58); --color-paper-3: oklch(24% 0.02 50);
  --color-ink: oklch(93% 0.022 85); --color-ink-2: oklch(84% 0.022 78); --color-muted: oklch(67% 0.02 70);
  --color-rule: oklch(31% 0.016 60);
  --color-accent: oklch(77% 0.09 30); --color-accent-2: oklch(86% 0.06 30); --color-accent-ink: oklch(15% 0.012 60); --color-focus: oklch(86% 0.06 30);
  --font-display: "Young Serif", Georgia, serif; --font-body: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 14px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: 0 16px 40px oklch(8% 0.01 60 / 0.4);
  --tracking-display: -0.012em;
  --grain: 0.15; --display-weight: 400;
}
```

One dial, the colourway: `cellar` (default, the tokens above, grain screened at 15%), `lab` (cream `oklch(94% 0.02 85)`, grain multiplied at 6%, ink `oklch(17% 0.015 60)`, pink `oklch(62% 0.13 30)`), or `head-torch` (ground `oklch(12% 0.008 60)`, grain at 15%, ink `oklch(93% 0.03 85)`, ochre accent `oklch(74% 0.13 80)`).

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Young Serif | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Instrument Sans | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a photographic stage hero. The place after dark, close: racks, a pour, a candlelit counter, a glass. Low warm light into shadow, never flash or daylight.
- Headline style: Young Serif 400, tight tracking, line-height 1.02, sentence case, roman, one colour per head. Its one weight is the voice. Hierarchy comes from size, never from bolding.
- Subhead: Instrument Sans 400 and 500, line-height 1.55, in ink-2. A second name after a product's (a grape, a vintage, a Latin name) is Instrument Sans italic, the only italic.
- Buttons: a pink-filled pill with dark text, lightening to the lighter pink on hover, beside a pill outlined in 1.5px of ink-2. Chips are pills. The chosen one fills pink.
- What the hero leads with: one figure. A count or a price in Young Serif at two to four times display size on a grained well, its plain label beneath.

## Sections

- One figure as the section: a count or a price in Young Serif at two to four times display size on a grained well, its plain label beneath, beside two or three hairline rows that say what the number means.
- The week as a timetable: rows of day names in Young Serif at title size, the hours beside them, closed days dropped to muted, tonight's row lifted to paper-3 with its pink chip. A head block on columns 1 to 4 beside them.
- A list or price list: ruled rows with the name in Young Serif, the second name in italic, the price flush right in pink. Set three or five columns deep and it reads as the shelf.
- A grained band that holds a form: paper-3 with the speck grain, the price large in pink beside square fields and the pink pill. Or a statement in Young Serif at display size across ten columns.
- Buttons everywhere: pink pill primary, ink-2 outline pill secondary. Links are parchment with an underline that turns pink on hover. Inputs are square with a 1.5px edge and the focus ring.
- Cards: 1px rules between rows, a 1.5px ink-2 edge on fields, nothing else with a border. Pills on controls and chips, 14px radius on wells and photographs, inputs square. Depth is the ground's three steps: paper, a grained paper-2 well, a paper-3 band. The card shadow falls only under a well that overlaps a photograph.

## Motion

- Scroll: none. Nothing reveals, nothing grows, nothing loops.
- Reveals: none.
- Hover: state only, in one frame. A chip selects, a row lifts, a pill lightens.
- Source: TBD. The source states state-only motion, no library named.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Grained well: a paper-2 well with the speck grain screened at the grain value, on wells and bands only. Never under running text in a column or over a photograph.
- Pink chip: a pill chip. The chosen one fills pink. A state that is live now (tonight, the chosen row) lifts one step and takes a pink chip.
- Price in pink: a price is the one figure that takes pink. Prices, days, hours and counts are Young Serif, lining, and may run past display size when one number is the section's reason.
- Timetable row: day names in Young Serif at title size, hours beside them, closed days muted, tonight's row lifted to paper-3 with its pink chip.
- Candlelit photograph: the place after dark, close, low warm light into shadow, 14px radius with a 1px ink ring at 8%. Type on one sits on its dark side over a paper scrim at 45 to 65%.

## Don't

- No second hue. A green for "in stock" makes a garden centre.
- No drawn light as the mood (a beam, a pool, a glow behind a head). The light lives in the photographs.
- No neutral or blue-black ground. Every dark step tints toward hue 60.
- No pink running text and no pink outline. Pink is a fill, a price or the focus.
- No photograph after photograph. Between two pictures a figure, a timetable or a list in Young Serif.

## On mobile

- Inputs stay square with the 1.5px edge and the focus ring. Chips and controls stay pills.
- Between two pictures there is always a figure, a timetable or a list. That rule holds at narrow widths too.
- Grain stays off running text and off photographs at any width.
- Anything else about the small-screen layout: TBD. The source does not state it.

## Best for / avoid

- Best for: growers, mushrooms, fungi, farms, food producers, fermentation, wine, natural wine, wine bars, bottle shops, cellars, preserves, dark culture, night markets, harvest, subscriptions, small batch.
- Avoid for: dark-mode templates with a glow, wellness labels, and anything that needs a second colour or bright daylight photography.

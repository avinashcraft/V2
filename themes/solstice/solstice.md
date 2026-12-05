---
name: Solstice
slug: solstice
source: "Reference: theme library (MIT), inspired by"
photo: solstice.jpg
genre: editorial
---

# Solstice

Photo: theme library, MIT.

An almanac's warmth. Cream paper, warm brown ink, Yeseva One heads, Archivo for the reading and Archivo Narrow for the small print, gold hairlines doing the ruling, square surfaces on hard paper shadows, photographs taken in low late light, and one vermilion signal. It reads as seasonal and rural through the ink, the gold, a fat serif and the light in its pictures, never through drawings of produce. It is not a farmhouse script page and not a terracotta-on-cream template.

## Tokens

```css
:root {
  --color-paper: oklch(94% 0.03 80); --color-paper-2: oklch(97% 0.02 85); --color-paper-3: oklch(89% 0.05 80);
  --color-ink: oklch(27% 0.05 50); --color-ink-2: oklch(36% 0.05 50); --color-muted: oklch(48% 0.06 55);
  --color-rule: oklch(84% 0.06 78);
  --color-accent: oklch(54% 0.20 24); --color-accent-ink: oklch(97% 0.02 85); --color-focus: oklch(54% 0.20 24);
  --color-gold: oklch(74% 0.14 75); --color-gold-2: oklch(84% 0.11 80); --color-slot: var(--color-gold);
  --font-display: "Yeseva One", ui-serif, Georgia, serif; --font-body: "Archivo", ui-sans-serif, sans-serif;
  --font-outlier: "Archivo Narrow", ui-sans-serif, sans-serif;
  --radius-card: 0; --radius-pill: 999px; --rule-hair: 1px; --rule-bar: 2px;
  --shadow-card: 10px 10px 0 var(--color-paper-3);
  --tracking-display: -0.005em; --display-weight: 400;
}
```

The signal is vermilion at hue 24, a red with warmth in it that sits with the gold and the brown, never clay. The gold rules and never fills. Three lights exist in the source: `long-light` (default, the tokens above), `dusk` (plum brown `oklch(27% 0.05 40)` under cream ink, raised wells stay cream, vermilion keeps `oklch(54% 0.20 24)` with cream text, gold `oklch(78% 0.14 80)`), and `midwinter` (frost `oklch(95% 0.012 230)` under cold brown `oklch(28% 0.03 260)`, vermilion keeps its hue, gold goes pale `oklch(80% 0.06 230)`).

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Yeseva One | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Archivo | Free (OFL, Google Fonts) | fonts.google.com |
| Small print | Archivo Narrow | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a midsummer or stage hero. The product built, standing in the light: the bottle cut out at full height with its label set in live type, on a sky that grades from the cream down through dusk into a dark field, a low warm glow behind it.
- Headline style: Yeseva One 400, roman, line-height 1.0, tight tracking, one colour per head. Big figures take it too.
- Subhead: Archivo 400 and 500, 16 to 17px, line-height 1.55, in ink-2.
- Buttons: a vermilion-filled pill in Archivo Narrow 600 with cream text, beside a plain one in ink over a 2px ink underline, no box.
- What the hero leads with: the season in low late light. The hour of light, the pressing day, the orchard by name.

## Sections

- The product built, standing in the light: the bottle at full height, its label in live type (the name in Yeseva, the kind in vermilion small print, a gold hairline, the run).
- The label as a ruled list: a paper-2 well inset with a gold hairline, its facts as rows (style, bottle, run, price, release), small-print labels left and Yeseva values right, dotted gold rules between them.
- The year on one line: the seasons from blossom to bottle as stops on a hairline across the brown band, the months in gold small print, the stages in cream Yeseva, the present one marked in the sun's colour.
- An order that counts: a pill stepper beside the one vermilion button whose label carries the running total, under a statement head at display size on a cream to dusk ground.
- Buttons everywhere: vermilion pill primary, plain ink secondary with a 2px underline. Links underline in ink and turn vermilion on hover. Inputs are square on paper-2 with a 1px ink border.
- Cards: a raised well takes a 2px ink border, a 1px gold rule inset 6px and the hard paper-3 offset shadow, no blur. Square everywhere but the control pair. No soft shadow.

## Motion

- Scroll: none stated.
- Reveals: no reveal, no counter, no loop.
- Hover: a tab swaps its panel and a row lights on hover, over the short duration.
- Source: TBD. The source states quiet motion, no library named.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Gold hairline well: a paper-2 well with a 2px ink border, a 1px gold rule inset 6px and the hard paper-3 offset shadow.
- Small print: Archivo Narrow 600 at 12.5 to 13.5px, sentence case, untracked, for dates, months, captions under a photograph and axis labels.
- Pill stepper: a pill stepper beside the one vermilion button whose label carries the running total.
- Hard paper shadow: a 10px 10px offset in paper-3 with no blur, on a raised well.
- Vermilion signal: vermilion sits on the primary, the focus ring and one figure, under 5% of a screen. Gold never colours text.

## Don't

- No second warm colour. A second orange makes a fruit stand.
- No neutral ink. A grey-black kills the cream.
- No rounded card and no soft shadow. A raised well is square, ruled and hard-shadowed.
- No cold or flat-lit photograph. A blue noon sky or a flash turns the cream sickly.
- No clay or terracotta in place of vermilion. Past hue 28 the theme becomes the cream, serif and clay page every generator makes.

## On mobile

- Square everywhere but the control pair: wells, photographs and inputs stay square at any width. Buttons and the stepper take the pill radius.
- Photograph captions stay under the frame in the small print, one fact (the place, the month, the bottle).
- Type on a photograph sits on its shaded side over a brown scrim at 40 to 60%.
- Anything else about the small-screen layout: TBD. The source does not state it.

## Best for / avoid

- Best for: farms, orchards, cider, perry, wineries, harvest, seasonal food, almanacs, produce, vineyards, calendars, markets, craft drink, labels, bottles, rural and slow brands, midsummer.
- Avoid for: farmhouse script pages, terracotta-on-cream templates, and anything that needs a second warm colour or cold flat photography.

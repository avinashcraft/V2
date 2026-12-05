---
name: Carnival
slug: carnival
source: "Reference: theme library (MIT), inspired by"
photo: carnival.jpg
genre: editorial
---

# Carnival

Photo: theme library, MIT.

A loud, screen-printed register. Tinted paper, deep warm ink, Big Shoulders Display capitals over Golos Text, a hard ink shadow, and two accents that compete. Every surface is a flat fill with a hard edge, like a print pinned to a wall, and photographs come close and hot, framed the same way. The loudest thing on a page is a fact in the capitals at poster size, not a picture. It is not a pastel playground, a soft-shadow app, or a retro costume.

## Tokens

```css
:root {
  --color-paper: oklch(92% 0.045 50); --color-paper-2: oklch(88% 0.050 45); --color-paper-3: oklch(82% 0.060 40);
  --color-ink: oklch(18% 0.080 20); --color-ink-2: oklch(28% 0.060 25); --color-muted: oklch(42% 0.050 30);
  --color-rule: oklch(40% 0.21 25); --color-accent: oklch(86% 0.18 95); --color-accent-2: oklch(40% 0.21 25);
  --color-accent-ink: oklch(18% 0.080 20); --color-focus: oklch(40% 0.21 25);
  --font-display: "Big Shoulders Display", Impact, sans-serif; --font-body: "Golos Text", system-ui, sans-serif;
  --font-outlier: var(--font-body);
  --radius-card: 2px; --radius-pill: 2px; --rule-hair: 1px; --rule-bar: 2px; --shadow-card: 4px 4px 0 var(--color-ink);
  --tracking-display: 0.015em; --display-weight: 800;
}
```

Drops, stated in the stamp (`carnival: diner-sign`). The second accent is also the rule and focus colour. Paper-2 and paper-3 step 4 and 10 points darker on the paper's hue, ink-2 and muted lighten the ink alike, and the ink sits on every first accent.

| Drop | Pick for | Paper | Ink | Accent | Accent 2 |
| --- | --- | --- | --- | --- | --- |
| cold-snap (default) | music, winter, cassettes, vinyl | 92% 0.045 50 | 18% 0.080 20 | mustard 86% 0.18 95 | oxblood 40% 0.21 25 |
| citrus-riot | zines, skate, summer drops | 94% 0.040 85 | 20% 0.07 145 | lime 82% 0.20 130 | magenta 28% 0.28 350 |
| diner-sign | food and drink, hospitality, roadside | 95% 0.035 90 | 16% 0.04 30 | cherry 60% 0.22 25 | navy 30% 0.16 250 |
| studio-night | radio, podcasts, blue hour | 88% 0.05 25 | 20% 0.05 270 | cyan 78% 0.18 220 | plum 24% 0.18 320 |
| aqua-park | summer, pool, surf, motels | 94% 0.040 180 | 20% 0.06 200 | turquoise 72% 0.16 195 | coral 36% 0.24 35 |
| pressroom | journalism, newsletters, opinion | 89% 0.025 65 | 16% 0.02 60 | amber 78% 0.18 75 | slate 34% 0.10 240 |

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Big Shoulders Display | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Golos Text | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: figures on a whole accent field. Three or four facts in the display capitals at poster size, each over its line in Golos, parted by 2px ink bars, the halftone in one corner of the field and never under a figure.
- Headline style: Big Shoulders Display 800, capitals, tight tracking, line-height 1.0 where a head can wrap. The face is narrow, so it sets a step above the scale: the hero head up to about 160px at 1440, a section head at display-small, an item title at 2xl.
- Subhead: Golos Text 400 and 500, sentence case, full ink.
- Buttons: a first-accent fill beside the same block outlined in ink on paper, both on the hard shadow and in the display face's capitals, untracked.
- What the hero leads with: a fact that sells, a price, a volume, a count, in the capitals at poster size.

## Sections

- Figures on a whole accent field, as the hero.
- Rows ruled with a 2px bar in the second accent: a question or a name in capitals at item-title size on the left, the answer in Golos at lead size on the right. A picked row inverts to ink with paper type.
- Statements on the second accent under paper type, the line at poster size across ten columns, one action beside it.
- Forms as a well on the hard shadow: options as ruled rows that invert when chosen, a live total in the capitals.
- Buttons everywhere: first-accent fill primary, ink-outlined secondary, both on the hard shadow, in display capitals. Links are ink, underlined in the second accent. Inputs take a 2px ink border on paper and no shadow.
- Cards: wells on paper-2 with a 2px ink border and the hard offset shadow, radius 2px at most. The hard offset shadow, zero blur, sits on wells, controls and photographs, never clipped by an overflow. Nothing else casts depth.

## Motion

- Scroll: mostly still.
- Reveals: none.
- Hover: hover swaps colour and nothing else. Active presses the offset to 1px. Nothing lifts. The one loop a page may run is a marquee of words at 8s a cycle or slower.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hard offset shadow: 4px 4px 0 in ink, zero blur, on wells, controls and photographs.
- Two competing accents: one fills a surface, the other the next, never a gradient between them. One accent per surface.
- Poster figures: a fact that sells set in the display face at the hero's size, tabular, its unit beside it in the same capitals.
- Ruled rows: rows ruled with a 2px bar in the second accent, a picked row inverting to ink with paper type.
- Halftone screen: the halftone in ink on a well or a band, never under running text or over a photograph.

## Best for / avoid

- Best for: record labels, podcasts, comedy, indie work, zines, posters, illustrators, games, hot sauce, merch, streetwear, cassettes, vinyl, live shows, festivals. Loud, maximalist, scrappy pages.
- Avoid for: pastel playgrounds, soft-shadow apps, retro costumes, pages that need a grey or ghost button, or sentence-case heads.

## Don't

- Never a soft shadow. Hard offset or none.
- Never both accents inside one surface. Blending kills the duo-tone read.
- Never sentence-case heads, and never loose tracking.
- Never a grey or ghost button. The secondary is the outlined ink block.
- Never a drawn mascot, flame, skull or doodle. The loud thing is photographed or set in type.

## On mobile

- The hero fact stays at poster size in the display capitals. Do not shrink it to body size to fit.
- Heads stay uppercase with tight tracking. Do not loosen tracking to fill a narrow measure.
- Photographs stay close and hot, one subject filling the frame, a 2px ink border on the hard shadow, free to tilt a degree or two. Type never sits on one.

---
name: Garden
slug: garden
source: "Reference: theme library (MIT), inspired by"
photo: garden.jpg (theme library, MIT)
genre: editorial
---

# Garden

A grower's voice. Warm oat paper, a near-black green ink, Vollkorn heads and old-style figures over Hanken Grotesk, hairlines, soft moss and clay tints, the place photographed in daylight, one leaf-green signal. It feels honest and seasonal because every neutral leans green, the fruit keeps its real colour, and nothing is boxed, glossy or grey. Not a sage-and-slate wellness page, not a cream bookshop with a terracotta accent.

## Tokens

```css
:root {
  --color-paper: oklch(95.8% 0.024 90); --color-paper-2: oklch(92.6% 0.030 90); --color-paper-3: oklch(89% 0.034 90);
  --color-ink: oklch(23% 0.050 152); --color-ink-2: oklch(33% 0.048 150); --color-muted: oklch(46% 0.034 142);
  --color-rule: oklch(83% 0.024 112); --color-rule-2: oklch(68% 0.042 138);
  --color-accent: oklch(46% 0.135 142); --color-accent-2: oklch(86% 0.075 128); --color-accent-ink: oklch(97% 0.015 95);
  --color-focus: oklch(46% 0.135 142); --tint-moss: oklch(46% 0.135 142 / 0.11); --tint-clay: oklch(54% 0.140 46 / 0.10);
  --font-display: "Vollkorn", ui-serif, Georgia, serif; --font-body: "Hanken Grotesk", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "Newsreader", ui-serif, Georgia, serif;
  --radius-card: 4px; --radius-pill: 999px; --rule-hair: 1px; --shadow-card: none;
  --tracking-display: -0.012em; --display-weight: 600;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Vollkorn | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Hanken Grotesk | Free (OFL, Google Fonts) | fonts.google.com |
| Captions | Newsreader | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: field guide hero. The place in its season, photographed in daylight and true colour, beside the head. The figure in old-style numerals can carry the hero alone: an acreage or a count in Vollkorn at 160px and over, descending below the line.
- Headline style: Vollkorn 600, roman, sentence case, tracking -0.012em, line-height 1.04. One weight for every head, never italic. Sturdy without the 700's thickness.
- Subhead: Hanken Grotesk 400/500 with old-style numerals.
- Buttons: one flat leaf-green pill with accent-ink text beside a hairline-outlined pill in rule-2.
- What the hero leads with: the season. The place, and one big old-style number.

## Sections

- Figures in old-style numerals: the acreage, varieties or jars in Vollkorn 600 at 160px and over, three across on hairlines, a Hanken line beneath each.
- The season as a ruled strip: the twelve months in one hairline row, the open ones on the moss tint with what happens in them, the rest left as paper. Under it the hours and the place as two-column rows.
- A price list or produce list: hairline rows on paper-2 or the green ink, the name in Vollkorn at item size, a Newsreader note, the price in lining figures at the right edge. A missing fact stays a labelled placeholder.
- A statement on green ink: one sentence in Vollkorn at section size and over in oat, the action in pale leaf beneath.
- Buttons everywhere: flat leaf-green pill primary, hairline-outlined pill secondary.
- Cards: none. Depth is flat paper. A well is paper-2 or a tint, never a bordered card. Radius 4px on wells and photographs, pills on controls. No shadow.

## Motion

- Scroll: no scroll motion. No reveal, no stagger, no parallax.
- Reveals: none. Content is visible by default.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a pill darkens one step. A link's underline grows, turning leaf green on hover.
- Old-style figures: Vollkorn 600 numerals at 160px and over, descending below the line. Tables take lining tabular numerals instead.
- Moss and clay tints: a full-bleed moss or clay wash, paper-2, or the green ink with oat text, where pale leaf takes the accent's place. Never a solid leaf-green field. Two bands a page at most.
- Nursery caption: Newsreader 400 at label size, sentence case, muted, one fact a line, like a nursery's label.

## Best for / avoid

- Best for: farms, apiaries, honey, cideries, orchards, pick-your-own, apples, seeds, nurseries, herbalists, botanical work, tea, preserves, single-origin, seasonal and harvest work, small makers, CSAs, provenance, grown food, field and homestead pages.
- Avoid for: sage-and-slate wellness pages, cream bookshops with terracotta, pages that need grey neutrals, cool teal or corporate emerald.

## Don't

- Never grey-sage or slate paper; the ground is warm oat, hue 92.
- Never a cool teal or corporate emerald; the green is chlorophyll, hue 140.
- Never italic or faux-bold Vollkorn; load the real 600, and never mix it with 700 on one page.
- Never clay on a control or a head, and never a gradient on the leaf-green pill.
- Never produce styled on white or a staged picnic; the place is a working one.

## On mobile

- TBD — the source does not state mobile behaviour.

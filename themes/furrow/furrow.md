---
name: Furrow
slug: furrow
source: "Reference: theme library (MIT), inspired by"
photo: furrow.jpg (theme library, MIT)
genre: modern-minimal
---

# Furrow

A working records voice drawn on the land itself. Warm manila paper, near-black ink, and the place the work happens generated as a survey map: contours, hedges, walls, water, the holding edged in tangerine like a title plan, with the records pinned where they happened. Entries open as waterproof notebook pages. The rest is ruled lists, figures with their units, and moulded keys. Tangerine is ear tag and baler twine. Green is what is in date. Not a pastoral lifestyle page, not a glossy dashboard, not a sat-nav.

## Tokens

```css
:root {
  --color-paper: oklch(96% 0.011 85); --color-paper-2: oklch(99.5% 0.005 85); --color-paper-3: oklch(92% 0.016 85);
  --color-ink: oklch(18% 0.006 60); --color-ink-2: oklch(28% 0.008 60); --color-muted: oklch(44% 0.012 60); --color-rule: oklch(88% 0.013 85);
  --color-accent: oklch(70% 0.19 40); --color-accent-ink: oklch(18% 0.006 60); --color-accent-soft: oklch(91% 0.05 50); --color-focus: oklch(60% 0.19 40);
  --color-green: oklch(48% 0.11 150); --color-green-soft: oklch(92% 0.04 150);
  --color-contour: oklch(62% 0.07 58); --color-water: oklch(60% 0.05 232); --color-hedge: oklch(50% 0.1 150);
  --color-grid: oklch(90% 0.014 85); --color-grid-strong: oklch(85% 0.018 85); --color-sheet: oklch(99.3% 0.004 85);
  --font-display: "Red Hat Display", "Red Hat Text", ui-sans-serif, sans-serif; --font-body: "Red Hat Text", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "Red Hat Mono", ui-monospace, monospace;
  --radius-card: 10px; --radius-entry: 14px; --radius-pill: 6px; --rule-hair: 1px;
  --shadow-card: 0 1px 2px oklch(18% 0.006 60 / 0.08), 0 14px 28px -16px oklch(18% 0.006 60 / 0.28);
  --shadow-lift: 0 1px 1px oklch(18% 0.006 60 / 0.1), 0 2px 4px -1px oklch(18% 0.006 60 / 0.1), 0 24px 44px -20px oklch(18% 0.006 60 / 0.42);
  --tracking-display: -0.035em; --display-weight: 600;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Red Hat Display | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Red Hat Text | Free (OFL, Google Fonts) | fonts.google.com |
| Figures | Red Hat Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: map hero. The survey map fills the hero, entries pinned where they happened, one open as a notebook card.
- Headline style: Red Hat Display 600, tracking -0.035em, line-height 1.0, sentence case. A price that is the offer sets in it at display size.
- Subhead: Red Hat Text 400, line-height 1.55, muted. Row titles in 500.
- Buttons: moulded keys at 6px radius, 48px tall. Primary tangerine with ink text, lit inset top edge, shaded inset bottom. Secondary white with a 1px rule border and the same lit edge. Active sinks 1px.
- What the hero leads with: the land. The map, with the day's work pinned on it.

## Sections

- The day on the map: entries pinned where they happened, one open as a notebook card.
- The book as an index: a ruled table on the white sheet, a segmented filter of the logs above, chips for in date and in withdrawal.
- One day by the hour: logs as rows against the hours, each entry a pin with its tag.
- The bill over the land: the price as ruled lines on the tangerine field, a contour fragment with a hedge, a gate and one pin behind it.
- Buttons everywhere: moulded keys, tangerine primary, white secondary.
- Cards: the notebook card, paper-2 at 14px radius, a 1px ink ring and the lift shadow. An exported record is a letter-folded sheet opened flat, 3px corners, two creases lit from above. Only the card and the white sheet lift.

## Motion

- Scroll: no scroll motion specified. Once, in view: pins land in time order, the route draws, the card opens, the loupe settles.
- Reveals: pins land in time order, the route draws, the card opens. Transforms and opacity, ease-out, paused off screen.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — the pins down, one entry open, no motion.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: pins turn tangerine when open. A map loupe (1.9x, fine ring, reticle) rests on one landmark and glides to the pointer.
- Survey map: generated on a canvas, never a picture. Contours traced from noise, every fifth heavier and labelled. Hedges dotted in green, walls solid ink, water in slate blue, buildings hatched, a lane and a gate. The holding edged in tangerine. Paper grain, fibre and two fold creases drawn into the map only.
- Notebook card: paper-2 at 14px radius, 1px ink ring, lift shadow, ink head with kind and time, cells on an 8px notebook grid parted by 1px ink lines, 56px step keys at the foot.
- Tangerine as fill: the primary, the selected tab, the open pin, the holding's edge, the field band, the focus ring. Tangerine is a fill with ink on it, never type.

## Best for / avoid

- Best for: farms, agriculture, land, fields, livestock, sheep and cattle, crops, records, compliance, inspections, fleets, field service, rural work, contractors, hectares, yards, outdoors, seasonal work.
- Avoid for: pastoral lifestyle pages, glossy dashboards, sat-nav style maps, pages that need mono on labels or a pin-drop icon.

## Don't

- Never tangerine as type; it is a fill with ink on it.
- Never a map tile, a satellite photograph or a pin-drop icon; the land is a generated survey.
- Never grain or creases outside the map.
- Never mono on a label, a chip or a head.

## On mobile

- TBD — the source does not state mobile behaviour.

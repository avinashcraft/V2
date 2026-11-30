# Heatmap Dashboard — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `heatmap-dashboard.jpg` — supplied by Avinash.

---
name: Heatmap Dashboard
slug: heatmap-dashboard
source: "Reference: https://uilingo.dev/styles/heatmap-dashboard/ (UI Lingo), inspired by"
photo: heatmap-dashboard.jpg
genre: data-dashboard
---

# Heatmap Dashboard

A heatmap-first analytics style. The hero widget is one big grid — day
against hour, or cohort against week — whose cells are coloured on a
single sequential ramp from butter through amber and orange to crimson
and plum, with a visible low-to-high legend beside it. That same ramp
then drives everything else on the page: KPI tiles carry heat strips,
bars and funnel steps grow darker as their values grow, and small square
cells replace icons. Surfaces stay warm off-white with thin warm-grey
borders, so the ramp is the only loud colour on the page. Built for
reading intensity at a glance. NOT a style for precise value comparison
— bars or tables do that job — and NOT for data with only a handful of
values.

Design keywords (say these words to ask for this style): heatmap first ·
sequential colour ramp · butter to plum · intensity grid · day × hour
matrix · low → high legend · square tile cells · warm off-white canvas.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess.
     The source notes its recipes may hard-code decorative colours, so a
     palette change can apply only in part. */
  --color-bg: TBD;            /* warm off-white */
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;
  --heat-ramp: butter → amber → orange → crimson → plum; /* 5 stops, light → dark */
  --border: thin warm-grey;
  --font-display: TBD;
  --font-body: TBD;
  --radius-sm: 3px;
  --radius-md: 6px;
  --radius-lg: 10px;
  --radius-xl: 14px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — source page names no font | — | — |
| Body | TBD — source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the heatmap grid IS the hero — one big day × hour (or cohort ×
  week) matrix at the top of the page, never below the fold, with its
  low → high legend next to it.
- Headline style: set in the display font above the grid; the grid does
  the visual work, the headline stays short and plain.
- Subhead: body font, muted; names the period and the metric the grid
  shows.
- Buttons: primary = solid fill in the page's main action colour;
  secondary = outlined. Hover: fill darkens one step; no glow, no
  gradient.
- What the hero leads with: the grid — the hottest cells must be visible
  without scrolling.

## Sections

- KPI tiles: each tile carries a heat strip from the same ramp; the
  strip, not a coloured icon, shows intensity.
- Bars and funnel steps: darker as values grow, all on the one ramp.
  Never mix categorical colours into heat cells.
- Small square cells replace icons wherever a value or a status is shown.
- Grid build: 2–3px gaps between cells, cells about 1.35:1 (wider than
  tall) so the grid reads as tiles. Extreme cells get a label; other
  values appear on hover.
- Buttons everywhere: solid primary, outlined secondary.
- Cards: warm off-white surface, thin warm-grey border, 6–10px radius.
  Never use the ramp's darkest stop as a body-text background unless the
  text on it is white.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: this style is about the data, not entrances.
- Reveals: none specified — the hero grid is visible by default.
- Hover: values appear on hover over cells; no other hover effect is
  specified.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: peak-time analysis (orders by day and hour); retention and
  cohort matrices; store, region or shelf performance grids; usage and
  activity calendars.
- Avoid for: data with only a handful of values; precise value comparison
  (use bars or tables); audiences with colour-vision deficiency unless
  every value is also labelled.

## On mobile

- Lead the home screen with a compact 7 × 12 heat strip, cells at least
  20px, with the low → high legend under it.
- Reuse the ramp for chips, list markers and progress.
- Never use tiny cells under the thumb — tap a row to see its exact
  values.

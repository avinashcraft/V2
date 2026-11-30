# Comparative Analysis Dashboard — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `comparative-analysis-dashboard.jpg` — supplied by Avinash.

---
name: Comparative Analysis Dashboard
slug: comparative-analysis-dashboard
source: "Reference: https://uilingo.dev/styles/comparative-analysis-dashboard/ (UI Lingo), inspired by"
photo: comparative-analysis-dashboard.jpg
genre: dashboard-comparison
---

# Comparative Analysis Dashboard

A dashboard that answers one question everywhere: better or worse than
before? The page opens with a comparison lens — period A vs period B —
and every widget is drawn as a pair. The current period is solid cobalt;
the comparison period is the same shape in hatched slate, so the eye
reads "ghost vs real" without a legend. Grouped bars, dumbbell plots and
two-line trends replace single-series charts, and each figure carries a
pill-shaped delta badge in green or red. Surfaces stay calm and white so
the paired colours do the talking. NOT a real-time operations screen with
no meaningful baseline, NOT a consumer app where one number is enough.

Design keywords (say these words to ask for this style): period over
period · side-by-side bars · hatched previous period · delta badges ·
A vs B lens · dumbbell chart · grouped bars · benchmark against last
term.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess.
     Colours named by the source: solid cobalt (current period), hatched
     slate (comparison period), green/red delta badges, calm white
     surfaces. */
  --color-bg: TBD; /* calm white */
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-current: TBD; /* solid cobalt */
  --color-previous: TBD; /* hatched slate, same shape as current */
  --color-delta-up: TBD; /* green */
  --color-delta-down: TBD; /* red */
  --font-display: TBD;
  --font-body: TBD;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 18px;
  --density: 1;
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

- Layout: the page opens with the comparison lens — period A vs period B
  — pinned at the top, before any widget.
- Headline style: the lens states the two periods plainly; every headline
  number below it carries a signed delta badge.
- Subhead: none — the lens and the deltas are the message.
- Buttons: the period selector is the primary control; keep it visible
  and pinned.
- What the hero leads with: the comparison itself — A vs B.

## Sections

- Widgets: every widget is a pair — grouped bars, dumbbell plots and
  two-line trends. Single-series charts do not belong here.
- Comparison encoding: the comparison period is the same mark in a
  hatched or lighter variant, never a different hue family.
- Deltas: a signed delta badge (for example ▲ +5.2 pts / ▼ −18) sits next
  to every headline number, and always says what it is compared to.
- Scale: both periods are locked to the same axis and scale.
- No more than two periods in one widget; never compare two different
  chart types — pair like with like.
- Buttons everywhere: the period lens and its controls; delta badges are
  information, not buttons.
- Cards: calm white surfaces so the paired colours do the talking.

## Motion

- Scroll: not specified by the source — set at review. Keep motion out
  of the data; the comparison is the content.
- Reveals: none specified — figures and deltas are visible by default.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: term-over-term or year-over-year reporting; A/B tests and
  campaign comparisons; benchmarking branches, schools or teams; monthly
  business reviews.
- Avoid for: real-time operations with no meaningful baseline; consumer
  apps where one number is enough; forecast-heavy planning (use
  predictive views).

## On mobile

- Keep the A vs B period chip pinned under the app bar.
- Show each metric as a card with the current value, the previous value
  in muted text and a delta pill.
- Paired bars become two thin stacked bars (solid over hatched) that fit
  a 350px width.

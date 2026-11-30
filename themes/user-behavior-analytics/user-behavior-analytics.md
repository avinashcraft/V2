# User Behavior Analytics — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(exact hex values) is marked TBD and must be set at review. Photo
`user-behavior-analytics.jpg` is still missing — Avinash will supply it.

---
name: User Behavior Analytics
slug: user-behavior-analytics
source: "Reference: https://uilingo.dev/styles/user-behavior-analytics/ (UI Lingo), inspired by"
photo: user-behavior-analytics.jpg (MISSING — to be added)
genre: data-dark
---

# User Behavior Analytics

A behaviour-analytics style about sequences, not totals. The page opens
with a query written as a readable sentence — event names shown as
monospace chips the user can swap — and below it a step funnel shows
each stage as a bar, with the lost users drawn as a hatched magenta
ghost of the previous step's height behind it and the conversion rate
between steps. A cohort table turns into a retention triangle on a hot
magenta-to-amber heat ramp, and a Sankey-style journey map shows where
people come from and where they leave. The skin is a dark plum canvas
with faint click-heat blobs, quirky Bricolage Grotesque headings and
mono numbers. Built for products that track what people do in order.
NOT for financial statements or audited reporting, NOT for one-glance
executive summaries, and NOT for products with no event tracking at all.

Design keywords (say these words to ask for this style): conversion
funnel · hatched drop-off · retention cohort triangle · heat ramp magenta
→ amber · journey paths / Sankey · mono event chips · click-heat blobs ·
sentence query bar · step funnel with % between steps.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess.
     The source notes its recipes may hard-code decorative colours, so a
     palette change can apply only in part. */
  --color-bg: TBD;            /* dark plum canvas */
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;        /* magenta, for drop-off and heat */
  --heat-ramp: magenta → amber; /* sequential, for retention intensity */
  --font-display: "Bricolage Grotesque", sans-serif;
  --font-body: TBD;
  --font-mono: TBD;           /* monospace, for event chips and numbers */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-xl: 22px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Bricolage Grotesque | TBD — verify at review | — |
| Body | TBD — source page names no body font | — | — |
| Mono | TBD — monospace for event chips and numbers | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the sentence query bar leads — one readable sentence with
  event names as monospace chips the user can swap — then the step funnel
  below it.
- Headline style: Bricolage Grotesque, quirky and bold, on the dark plum
  canvas.
- Subhead: body font, muted; states the event window the query covers.
- Buttons: primary = solid fill; secondary = outlined. Hover: fill
  darkens one step; no glow, no gradient.
- What the hero leads with: the question itself — the query sentence, not
  a totals dashboard.

## Sections

- Step funnel: each stage is a bar; the users lost at that step are
  drawn as a hatched magenta ghost of the previous step's height behind
  it, with the conversion percentage between steps. Never show a funnel
  as a decorative trapezoid without numbers.
- Retention triangle: cohorts against weeks on the one magenta-to-amber
  ramp, every cell labelled with its percentage. Never average cohorts
  away — keep the triangle. Never use a rainbow palette for retention
  intensity.
- Journey map: Sankey-style paths showing where people come from and
  where they leave.
- Click-heat blobs: faint blobs on the dark canvas as background texture
  only — they carry no data.
- Buttons everywhere: solid primary, outlined secondary.
- Cards: dark plum surface, thin border, 10–16px radius.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: this style is about the sequence, not entrances.
- Reveals: none specified — the query bar and funnel are visible by
  default.
- Hover: not specified by the source — set at review.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: media, streaming and content apps tracking engagement;
  product and growth analytics tools; onboarding and checkout funnel
  optimisation; subscription retention and churn analysis.
- Avoid for: financial statements and audited reporting; executive
  one-glance summaries; low-data products with no event tracking.

## On mobile

- Turn the funnel into a vertical list of steps with a % converted pill
  between each step.
- Show the retention triangle for the last 4 cohorts × 4 weeks only,
  with horizontal scroll for more.
- Journey paths collapse to the top 3 paths shown as chip sequences.
- Keep the dark canvas but drop the click-heat blobs.

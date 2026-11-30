# Sales Intelligence Dashboard — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published. The attainment green
reads 3.18:1 on the warm paper, so green is large text only.
Photo `sales-intelligence-dashboard.jpg` — supplied by Avinash.

---
name: Sales Intelligence Dashboard
slug: sales-intelligence-dashboard
source: "Reference: https://uilingo.dev/styles/sales-intelligence-dashboard/ (UI Lingo), inspired by"
photo: sales-intelligence-dashboard.jpg
genre: dashboard-sales
---

# Sales Intelligence Dashboard

A dashboard that motivates as much as it informs. The page leads with
the number everyone is chasing — closed revenue against quota — as a
thick progress bar with tick markers for commit, best case and target,
beside the forecast call. Below it, the pipeline runs left to right as
interlocking chevron stages with deal counts, values and stage-to-stage
conversion; a leaderboard ranks reps with oversized condensed rank
numbers, medals and attainment bars; and the deal table flags stalled or
at-risk deals. The skin is warm paper and heavy ink with one signal
orange, condensed uppercase labels and tabular figures — closer to a
stadium scoreboard than a BI tool. NOT a patient, learner or
citizen-facing service where ranking people feels wrong, NOT calm
reporting for boards and investors.

Design keywords (say these words to ask for this style): quota progress
bar · commit / best case markers · chevron pipeline stages · rep
leaderboard with medals · deal table with stage pills · win rate &
coverage · condensed scoreboard numbers · signal orange on ink.

## Tokens

```css
:root {
  /* Palette set on 2026-11-27 at Avinash's order, from the ui-ux-pro-max
     colour search. The source page did not publish these hex values.
     The attainment green reads 3.18:1 on the warm paper, so green is
     large text only. */
  --color-bg: #FFFBEB; /* warm paper */
  --color-surface: #FFFBEB;
  --color-ink: #0F172A; /* heavy ink */
  --color-muted: #78716C;
  --color-signal: #EA580C; /* signal orange — the only loud colour */
  --color-attainment: #16A34A; /* green, only for attainment >= 100% */
  --font-display: 'Barlow Condensed', sans-serif;
  --font-body: 'Barlow', sans-serif;
  --font-figures: 'Fira Code', monospace;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --density: 0.95;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Barlow Condensed 600 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Barlow 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Figures | Fira Code 500, tabular figures | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the quota leads — one thick bar, closed vs target, with commit
  and best-case markers, beside the forecast call. Never bury the quota
  under generic KPI tiles.
- Headline style: big condensed percentage for attainment; the bar does
  the shouting, the type stays condensed and uppercase.
- Subhead: the forecast call beside the bar — commit, best case, target.
- Buttons: restrained — the bar and the pipeline are the content.
- What the hero leads with: the quota — the number everyone is chasing.

## Sections

- Pipeline: stages run left to right as interlocking chevrons, each
  showing deal count, value and conversion to the next stage.
- Leaderboard: reps ranked with oversized condensed rank numbers, medals
  and attainment bars. Rank no more than about 8 reps on one screen, and
  never show losers in red.
- Deal table: rows with stage pills; stalled or at-risk deals are flagged
  with days-in-stage, not just a colour.
- Colour rule: orange only — no second loud colour. Green appears only
  for attainment at or above 100%.
- Buttons everywhere: ink or orange for the single signal action; the
  rest stay quiet.
- Cards: warm paper surfaces, heavy ink text, condensed uppercase labels,
  tabular figures.

## Motion

- Scroll: not specified by the source — set at review. The scoreboard
  energy comes from the numbers and the bars, not from entrances.
- Reveals: none specified — quota, pipeline and leaderboard are visible
  by default.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: CRM and revenue-intelligence products; sales team TV screens
  and weekly pipeline reviews; partner, channel and franchise sales
  tracking; any quota- or target-driven team.
- Avoid for: patient, learner or citizen-facing services where ranking
  people feels wrong; calm reporting for boards and investors; content
  and engagement analytics.

## On mobile

- Open on a full-width quota card (big condensed %, thick orange bar,
  commit marker).
- Then a horizontally scrolling chevron strip of stages and a top-5
  leaderboard.
- Deals become cards with a stage pill and amount.
- Floating ink tab bar with an orange active dot.

# Financial Dashboard — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published. The favourable green
reads 3.15:1 on the ledger canvas, so green figures are large and
bold only. Photo `financial-dashboard.jpg` — supplied by Avinash.

---
name: Financial Dashboard
slug: financial-dashboard
source: "Reference: https://uilingo.dev/styles/financial-dashboard/ (UI Lingo), inspired by"
photo: financial-dashboard.jpg
genre: dashboard-finance
---

# Financial Dashboard

A dashboard that reads like an annual report that updates itself. A deep
navy sidebar frames a pale ledger-ruled canvas; the centrepiece is a real
profit-and-loss statement with indented line items, totals on a single
rule and net income on a double rule. Every figure is set in tabular
monospace, right-aligned, with negatives in parentheses. Colour is
semantic only: green for favourable, red for unfavourable, muted gold
for a single highlight. Corners are nearly square and shadows almost
absent, because the numbers must look audited, not decorated. NOT a
consumer lifestyle app, NOT a playful onboarding-heavy product.

Design keywords (say these words to ask for this style): P&L statement ·
cash-flow waterfall · tabular numerals · right-aligned figures ·
negatives in parentheses · red/green semantics · double-rule totals ·
serious navy sidebar · ledger ruling.

## Tokens

```css
:root {
  /* Palette set on 2026-11-27 at Avinash's order, from the ui-ux-pro-max
     colour search. The source page did not publish these hex values.
     The favourable green reads 3.15:1 on the ledger canvas, so green
     figures are large and bold only. */
  --color-bg: #F8FAFC; /* pale ledger-ruled canvas */
  --color-surface: #F8FAFC;
  --color-ink: #020617;
  --color-muted: #475569;
  --color-sidebar: #1E3A8A; /* deep navy */
  --color-favourable: #16A34A; /* green */
  --color-unfavourable: #DC2626; /* red */
  --color-highlight: #A16207; /* muted gold, single highlight only */
  --font-display: 'IBM Plex Serif', serif;
  --font-body: 'IBM Plex Sans', sans-serif;
  --font-figures: 'IBM Plex Mono', monospace;
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 6px;
  --radius-xl: 8px;
  --density: 0.9;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | IBM Plex Serif 600 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | IBM Plex Sans 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Figures | IBM Plex Mono 500, tabular monospace | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: deep navy sidebar on the left, pale ledger-ruled canvas on the
  right; the centrepiece is the profit-and-loss statement.
- Headline style: statement headings in the display font; figures never
  share the headline's treatment.
- Subhead: the statement period and basis, in plain muted text.
- Buttons: restrained — the statement is the content; actions stay quiet
  and navy.
- What the hero leads with: the numbers — the P&L, not a pitch.

## Sections

- P&L statement: indented line items, totals on a 1px rule, the bottom
  line on a 3px double rule.
- Cash-flow waterfall: the flow of money in and out, drawn as a
  waterfall; on mobile it becomes a stacked in/out bar.
- Figures: every number in tabular figures
  (`font-variant-numeric: tabular-nums`), right-aligned in numeric
  columns, negatives in parentheses. Never mix currency formats; never
  drop the sign on deltas.
- Semantics: green means favourable, red means unfavourable — an expense
  going up is red. Colour is never decoration: no gradients, no rainbow
  charts.
- Buttons everywhere: quiet, navy, square-cornered.
- Cards: nearly square corners (never beyond 6px), almost no shadow —
  cards do not float on heavy shadows here.

## Motion

- Scroll: not specified by the source — set at review. The numbers must
  look audited, not decorated; keep motion out of the data.
- Reveals: none specified — statements and figures are visible by
  default.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: finance, FP&A and accounting tools; banking, treasury and
  investor portals; SME bookkeeping and invoicing apps; board and
  monthly-close reporting.
- Avoid for: consumer lifestyle or social apps; playful onboarding-heavy
  products; marketing analytics where trends matter more than exact
  figures.

## On mobile

- Lead with a navy balance card.
- Then statement-style lists with right-aligned mono amounts (green
  inflow, red outflow in parentheses).
- Replace the waterfall with a stacked in/out bar.
- Keep the plain bottom tab bar with a navy top indicator.

## Print

- Print is the annual report the dashboard updates: plain white sheets
  with a navy band down the left edge and a gold line on it, IBM Plex
  Serif titles in navy, every figure in IBM Plex Mono with tabular
  numbers and negatives in parentheses, KPI tiles with a 3px navy top
  rule, statements with dotted line items and the total on a double rule
  with a light gold tint. Colour is semantic only.

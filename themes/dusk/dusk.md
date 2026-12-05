---
name: Dusk
slug: dusk
source: "Reference: theme library (MIT), inspired by"
photo: dusk.jpg (theme library, MIT)
genre: modern-minimal
---

# Dusk

Money software at the calm end of the day. A real photograph of land at dusk behind the hero, the head set dark on its palest part, the product beside it in smoked glass. Below, the page turns to slate and light surfaces are bone wells. It reads as expensive and unhurried. Never a neon trading screen, never a dashboard of tiles.

## Tokens

```css
:root {
  --color-paper: oklch(17.5% 0.014 268); --color-paper-2: oklch(21% 0.016 268); --color-paper-3: oklch(25% 0.017 268);
  --color-ink: oklch(96% 0.006 75); --color-ink-2: oklch(85% 0.010 262); --color-muted: oklch(70% 0.016 262);
  --color-rule: oklch(30% 0.016 266); --color-light: oklch(100% 0 0); --color-shade: oklch(10% 0.022 268);
  --color-accent: oklch(77% 0.10 274); --color-accent-ink: oklch(19% 0.035 274); --color-accent-hi: oklch(84% 0.085 274);
  --color-accent-deep: oklch(44% 0.13 274); --color-accent-soft: oklch(91% 0.038 274); --color-focus: oklch(80% 0.10 274);
  --color-accent-2: oklch(83% 0.095 62); --color-dusk: oklch(70% 0.12 330);
  --color-day-ink: oklch(22% 0.022 268); --color-day-muted: oklch(38% 0.022 266); --color-fog: oklch(94% 0.012 70);
  --color-well: oklch(95.5% 0.008 75); --color-well-2: oklch(92% 0.010 75); --color-well-ink: oklch(21% 0.016 268); --color-well-muted: oklch(47% 0.016 265); --color-well-rule: oklch(87.5% 0.009 75); --color-card: oklch(99.5% 0.003 75);
  --glass: oklch(22% 0.018 268 / 0.58); --glass-blur: 22px;
  --glass-hi: inset 0 1px 0 oklch(100% 0 0 / 0.10), inset 0 0 0 1px oklch(100% 0 0 / 0.06);
  --shadow-card: 0 1px 0 oklch(100% 0 0 / 0.06) inset, 0 40px 80px -32px oklch(8% 0.02 268 / 0.7);
  --font-display: "Wix Madefor Display", ui-sans-serif, system-ui, sans-serif; --font-body: "Wix Madefor Text", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 18px; --radius-inner: 10px; --radius-pill: 999px; --rule-hair: 1px;
  --tracking-display: -0.022em; --display-weight: 500;
}
```

Dials (stated in the source): hour, fog (default, a valley of fog under an apricot sky), shore (water at dusk, boats or a quay), ridge (mountain ridges in haze at first light); signals, periwinkle-apricot (default) or sage-apricot (`oklch(80% 0.07 160)` as the first signal); product surface, glass (default, smoked glass on slate) or well (bone wells carry the hero product too, glass only over photographs).

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Wix Madefor Display | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Wix Madefor Text | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: stage hero. A library photograph of land at the turn of the light fills the hero. The head sits in dark ink on its palest part over a fog scrim, the product in glass on its darker side, the foot fading to slate.
- Headline style: Wix Madefor Display 500, tracking -0.022em, line-height 1.02 to 1.1, sentence case. Heads stay modest. The photograph and the product are the loud parts.
- Subhead: Wix Madefor Text 400/500 at 17px, line-height 1.55, leads in ink-2 or muted.
- Buttons: one periwinkle pill (accent under accent-ink, light inset top edge), hover lifts to accent-hi with a soft periwinkle ring. A ghost pill beside it in white at 4%. An email field and its button share one pill: frosted fog over a photograph, smoked glass on slate.
- What the hero leads with: the hour. Real land at dusk, and the product in glass beside it.

## Sections

- A run as an account list: accounts with a round initial, line counts in muted, a status word with its icon, balances right-aligned with muted cents. The open item closes the list as an apricot strip with its action.
- A tour as a list beside one pane: four jobs in a ruled list, the chosen one marked by a periwinkle dot and opened to one line, one glass pane beside it that changes with it.
- A month as a strip of nights: one slim rounded bar a day in periwinkle, its height the work done, a flagged day marked by an apricot dot above its bar, the open day in apricot, days still to come hatched. A ruled tally of four figures under it.
- A hand-off in a well: the note or message the product sends, set as the real card on bone.
- Buttons everywhere: periwinkle pill primary, ghost pill secondary. Tabs are a ruled list with a dot, never boxed segments. Switches are periwinkle when on.
- Cards: smoked glass, 18px radius, lit top edge, deep shadow. Light surfaces are bone wells at 5:4 holding one white card, caption beneath.

## Motion

- Scroll: the hero photograph drifts 6% over 48 seconds. The product's rows rise in once, staggered. The open dot breathes. Panes cross-fade. Bars grow from their feet when seen.
- Reveals: rows rise in once, staggered; bars grow from their feet when seen.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — all still.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: the periwinkle pill lifts to accent-hi with a soft periwinkle ring.
- Smoked glass: the product surface, glass at 58% blurred 22px, lit edge, deep shadow. Rows inside split on white at 7%.
- Bone well: a light surface at 5:4 holding one white card, caption under it.
- Two signals: periwinkle is done, matched, on and focused. Apricot is open, waiting or owed. Neither is ever a large fill.

## Best for / avoid

- Best for: treasury, banking, fintech, payments, reconciliation, ledger, accounting, month-end close, audit, balance, cash management, payouts, settlement, compliance, controllers, bookkeeping, finance teams, invoicing, payroll, overnight automation.
- Avoid for: neon trading screens, dashboards of tiles, pages that need a red debit or a third signal colour.

## Don't

- Never a drawn or generated sky, and never text on the busy part of a photograph.
- Never a gradient button, a third signal colour or a red debit.
- Never a grid of stat tiles; figures live in rows, lists and one ruled tally.
- Never glass on glass, never a glow behind glass, never glass without its lit edge.

## On mobile

- TBD — the source does not state mobile behaviour.

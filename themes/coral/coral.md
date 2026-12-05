---
name: Coral
slug: coral
source: "Reference: theme library (MIT), inspired by"
photo: coral.jpg (theme library, MIT)
genre: modern-minimal
---

# Coral

A warm, plain product voice made physical. Fine stationery on a felt desk, seen from above in daylight from the left. Records are cotton sheets, envelopes and index cards with real edges. Controls are letterpress cards. One coral ink is pressed into the stock where something is settled. General Sans throughout, Geist Mono for figures. Not a cream editorial page, not a toy, not a blue SaaS template.

## Tokens

```css
:root {
  --color-paper: oklch(97% 0.006 55); --color-paper-2: oklch(94.5% 0.007 55); --color-paper-3: oklch(91.5% 0.009 55);
  --color-ink: oklch(21% 0.012 38); --color-ink-2: oklch(29% 0.013 40); --color-muted: oklch(47% 0.013 45);
  --color-rule: oklch(87% 0.009 55); --color-rule-2: oklch(81% 0.011 55);
  --color-accent: oklch(74% 0.125 30); --color-accent-ink: oklch(21% 0.012 38); --color-accent-2: oklch(54% 0.165 29); --color-focus: oklch(54% 0.17 30);
  --color-cotton: oklch(98.8% 0.0045 80); --color-desk: oklch(94.3% 0.008 64); --color-print: oklch(23% 0.012 38);
  --color-board: oklch(22% 0.011 40); --color-board-type: oklch(96.5% 0.006 70); --color-paid: oklch(55.5% 0.15 33);
  --tex-cotton: url("cotton.svg"); --tex-desk: url("felt.svg");
  --shade: 32% 0.03 50; --lit: 100% 0.005 80; --deep: 7% 0.01 40;
  --font-display: "General Sans", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);
  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 8px; --radius-input: 6px; --radius-pill: 999px; --radius-stock: 8px; --rule-hair: 1px;
  --shadow-card: 0 1px 2px oklch(20% 0.01 35 / 0.05);
  --edge-stock: inset 0 1px 0 oklch(var(--lit) / 0.9), inset 0 -1px 0 oklch(var(--shade) / 0.07), 0 0 0 0.5px oklch(var(--shade) / 0.22), 0 1px 0 oklch(var(--shade) / 0.12);
  --cast-stock: 6px 5px 10px -6px oklch(var(--shade) / 0.3); --cast-stock-lift: 12px 10px 18px -8px oklch(var(--shade) / 0.3);
  --press-groove: inset 1px 1.5px 2px oklch(var(--shade) / 0.16), inset -1px -1px 0 oklch(var(--lit) / 0.9), 0 0 0 0.5px oklch(var(--shade) / 0.2);
  --tracking-display: -0.03em; --display-weight: 600;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | General Sans | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Body | General Sans | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Figures | Geist Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: desk hero. Stationery on a felt desk under daylight from the left. The product's job told as paperwork: a sheet into an envelope, a reply card tucked under, the outcome pressed in.
- Headline style: General Sans 600, sentence case, tracking -0.03em, ink on warm paper. A lone price sets at two to three times display size, tracked -0.05em.
- Subhead: General Sans 400/500, muted.
- Buttons: letterpress cards, 8px radius, 48px tall, cotton stock. Primary is ink board with the label pressed the other way. Hover lifts 1px; active presses 1px down.
- What the hero leads with: the paperwork itself. The job told in its own documents.

## Sections

- Records as an index: replies, bookings or clients as cotton index cards stacked with offset tabs, beside their record on a full sheet.
- The price on the board: one huge figure in paper beside a ruled list of what it pays for. The action sits on stationery laid on the band.
- The other side: what the recipient sees, built on cotton, a groove control rewriting it live.
- Buttons everywhere: pressed letterpress cards, never pills or flat squares.
- Cards: cotton stock, 8px radius, lit edge top and left, shade edge bottom and right, cast shadow falling right.

## Motion

- Scroll: no scroll motion specified. The job plays once on the desk in about six seconds, after fonts load and in view, transforms and opacity only, paused off screen, then still.
- Reveals: the desk scene plays once, then stays still.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — show the finished state, no motion.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a letterpress card lifts 1px into the deeper cast shadow. Links underline in deep coral on hover.
- Pressed state: the settled state (paid, signed, booked) pressed into the stock in coral, tilted a few degrees, the ink left uneven.
- Groove control: a choice of two to four as a groove pressed into cotton, a cotton card riding in it to the chosen stop.
- Desk light: one light from the left. Lit edge top and left, shade edge bottom and right, cast falling right.

## Best for / avoid

- Best for: SaaS and B2B product pages, billing, payments, invoicing, dashboards, pricing, onboarding, fintech and workflow tools that want a warm, human, calm voice.
- Avoid for: cream editorial pages, playful toy-like products, blue SaaS templates, pages that need a second signal colour.

## Don't

- Never cool paper, a blue signal or a second light; every shadow falls right.
- Never a pill button or a flat square button; controls are pressed cards.
- Never a photograph of paper; stationery is built in CSS.
- Never coral as a band, a fill behind text or a head; it is the pressed ink of one settled state.

## On mobile

- TBD — the source does not state mobile behaviour.

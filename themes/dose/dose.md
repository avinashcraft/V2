---
name: Dose
slug: dose
source: "Reference: theme library (MIT), inspired by"
photo: dose.jpg (theme library, MIT)
genre: modern-minimal
---

# Dose

Translucent plastic and daylight. Warm morning paper with a fine fibre grain, window light falling across it, bands of soft tinted plastic like a pill organiser, green-black ink, Schibsted Grotesk heads over Instrument Sans, DM Mono for the time and the dose, set like a pharmacy label. One pharmacy green does every signal. It is trustworthy because it is exact and unhurried, and it lives in a kitchen, not a clinic. Not a clinical blue portal, not a wellness pastel, not an alarm.

## Tokens

```css
:root {
  --color-paper: oklch(97.6% 0.011 88); --color-paper-2: oklch(96.5% 0.02 160); --color-paper-3: oklch(93% 0.036 160);
  --color-ink: oklch(21% 0.025 170); --color-ink-2: oklch(31% 0.02 170); --color-muted: oklch(49% 0.024 165);
  --color-rule: oklch(86.5% 0.022 140);
  --color-accent: oklch(50% 0.13 160); --color-accent-deep: oklch(42% 0.11 162); --color-accent-soft: oklch(88% 0.08 160); --color-accent-ink: oklch(99% 0.006 160);
  --color-focus: oklch(45% 0.14 160);
  --p-mon: oklch(85% 0.052 22); --p-tue: oklch(87.5% 0.058 64); --p-wed: oklch(91.5% 0.064 98); --p-thu: oklch(86.5% 0.075 160);
  --p-fri: oklch(87% 0.048 210); --p-sat: oklch(84% 0.045 270); --p-sun: oklch(84% 0.048 322);
  --light: oklch(99.4% 0.016 84); --glint: oklch(100% 0 0);
  --font-display: "Schibsted Grotesk", ui-sans-serif, sans-serif; --font-body: "Instrument Sans", ui-sans-serif, sans-serif;
  --font-outlier: "DM Mono", ui-monospace, monospace;
  --radius-card: 14px; --radius-input: 10px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: 0 1px 2px oklch(30% 0.03 165 / 0.08), 0 24px 48px -24px oklch(40% 0.08 165 / 0.35);
  --shadow-lift: 0 1px 1px oklch(30% 0.03 165 / 0.10), 8px 18px 28px -14px oklch(36% 0.06 165 / 0.32), 18px 40px 60px -30px oklch(40% 0.08 165 / 0.30);
  --tracking-display: -0.03em; --display-weight: 700;
}
```

Grounds (stated in the source): white (default, the tokens above); green, drenched `oklch(46% 0.12 160)` under white ink, surfaces white inside, mint on the ground; night, `oklch(13% 0.01 170)` under `oklch(96% 0.01 160)`, plastic at 40% light, mint with dark ink.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Schibsted Grotesk | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Instrument Sans | Free (OFL, Google Fonts) | fonts.google.com |
| Labels / times | DM Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: organiser hero. The product's sequence told as plastic bands, each stage a full-width band in its own tint, the number in Schibsted at display size, two phone screens of the product on it, the minute each happened in DM Mono beside its line.
- Headline style: Schibsted Grotesk 700, tracking -0.03em, line-height 1.02, sentence case, lining tabular figures.
- Subhead: Instrument Sans 400/500, 16 to 18px, line-height 1.5.
- Buttons: moulded plastic, 52px tall, 10px radius, 1px rim, bevel of white glint on top, soft cast shadow. Primary is green plastic, secondary clear. Press sinks 3px.
- What the hero leads with: the routine itself. The day laid out as bands, in order.

## Sections

- A sequence as plastic bands: each stage in its own tint, number at display size, phone screens on it, time in DM Mono.
- A record as labels: the photograph beside two pharmacy labels, one stamped given in green, one missed in grey, each stating dose, time and person.
- Statement on the ink band: one plain sentence in Schibsted 700 at display size, one line in mint beneath it.
- A first step in a tray: the form on a sunken plastic tray, choices as plastic keys, the product's screen beside it answering live.
- Buttons everywhere: moulded plastic keys, mint when checked.
- Cards: plastic bands and trays, 14px radius. White surfaces lift on the lift shadow. One green-black ink band may carry a statement.

## Motion

- Scroll: no scroll motion specified. Window light drifts over 90 seconds and pauses off screen.
- Reveals: once in view, a lid lifts, a label rises, its stamp lands and a tick ripples to whoever else sees it.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — the end state, light still.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: links underline in green on hover. Plastic keys lift on the lift shadow.
- Plastic: a tint at about 62% alpha, a white glint line along the top edge, a deeper inner shade at the foot, coloured light pooled and blurred on the paper below.
- Pharmacy label: grained white paper, 10px radius, tear-off stub on a dashed rule, DM Mono throughout, confirmation as a double-ringed green stamp rotated 2 degrees naming time and who. Missed or due is the same in grey.
- Window light: four blurred panes of near-white light skewed across the paper, drifting over 90 seconds.

## Best for / avoid

- Best for: health, medication, pharmacy, care and carer apps, family reminders, schedules, clinics, prescriptions, tracking, routines for elderly parents.
- Avoid for: clinical blue portals, wellness pastels, alarms, pages that use red or amber for a missed state.

## Don't

- Never red or amber for a missed or late state; it is grey.
- Never a plastic tint as a signal or a second brand colour; the green does every signal.
- Never clinical stock: spilled pills, blister packs in close-up, white coats.
- Never glossy toy plastic: tints stay pale, light is daylight, no gradients beyond the glint and the shade.

## On mobile

- Radii read as an app: 10px controls, 14px surfaces, 999 on tags, a phone screen at about 28px. Controls stay 52px tall.

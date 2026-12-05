---
name: Refract
slug: refract
source: "Reference: theme library (MIT), inspired by"
photo: refract.jpg
genre: atmospheric
---

# Refract

Photo: theme library, MIT.

White plaster in strong sun, with light doing the decorating. A net of water caustics moves across the ground, or a prism throws a spectrum and its bright cusps over the page. Everything else is quiet: deep pool-blue ink, Funnel Display at a light weight, clear surfaces whose shadows carry a tint of the light that passed through them. It feels like a cool room on a hot afternoon. It is not a rainbow gradient, not frosted glass on a blur, and not a blue tech landing page.

## Tokens

```css
:root {
  --color-paper: oklch(98.2% 0.006 95); --color-paper-2: oklch(96.4% 0.006 95); --color-paper-3: oklch(93.6% 0.008 95);
  --color-ink: oklch(23% 0.035 245); --color-ink-2: oklch(36% 0.035 245); --color-muted: oklch(50% 0.025 240);
  --color-rule: oklch(89.5% 0.008 230); --color-rule-2: oklch(93.5% 0.006 230);
  --color-accent: oklch(50% 0.12 234); --color-accent-hi: oklch(44% 0.12 236); --color-accent-ink: oklch(99% 0.003 95); --color-accent-soft: oklch(94% 0.025 220); --color-focus: oklch(56% 0.14 234);
  --color-shade: oklch(86% 0.05 212); --color-shade-2: oklch(74% 0.07 220); --color-light: oklch(99.7% 0.004 95);
  --spec-1: oklch(78% 0.15 32); --spec-2: oklch(90% 0.15 105); --spec-3: oklch(82% 0.13 175); --spec-4: oklch(66% 0.15 270);
  --color-slot: oklch(86% 0.05 212);
  --edge-light: inset 0 1px 0 oklch(100% 0 0 / 0.9), inset 0 0 0 1px oklch(100% 0 0 / 0.55);
  --shadow-card: 18px 28px 48px -26px oklch(52% 0.09 220 / 0.38), 2px 3px 6px -2px oklch(40% 0.05 230 / 0.12);
  --shadow-cast: 28px 40px 70px -30px oklch(60% 0.11 212 / 0.45);
  --font-display: "Funnel Display", ui-sans-serif, system-ui, sans-serif; --font-body: "Funnel Sans", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 22px; --radius-inner: 12px; --radius-pill: 999px; --rule-hair: 1px;
  --tracking-display: -0.032em; --display-weight: 400;
}
```

Two dials exist in the source. Light: `water` (default, caustics from moving water, a bright net over an aqua shade) or `glass` (sun through a glazed window, pane edges split warm and cool, a prism fan crossing the patch). Colourway: `pool` (default, the tokens above) or `noon` (ink `oklch(20% 0.01 260)`, accent near-black, the spectrum the only colour).

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Funnel Display | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Funnel Sans | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a timetable-led or stage hero. The light lands on the side of the hero away from the head and fades to paper under the text, so the head always sits on plain paper.
- Headline style: Funnel Display 400 (300 for a figure set at statement size), tight tracking, line-height 1.02, sentence case, one colour. Heads stay calm. The light is the loud part.
- Subhead: Funnel Sans 400 at 17px, line-height 1.6, in ink-2. Leads run a step up in muted.
- Buttons: primary pill in the accent under paper-white type, with a white inset top edge, 48px tall. Hover darkens to the high accent. Secondary pill is white at 80% with the light edge and a hairline.
- What the hero leads with: the light. Sun on plaster, water or glass, with one quiet line of type beside it.

## Sections

- Times to book as lanes: sessions as long ruled rows, the time in display figures, a status pill at the right edge, the next open row lit by a thin band of the light behind it.
- A figure in sun: one number at statement size in Funnel Display 300 with the light falling across the space beside it, its unit and source in one muted line.
- The day as light: a strip of hours as slim bars whose height is the light or the demand, the present hour marked by an accent dot, the rest in the shade colour.
- The product on the table: the product's real screen as a clear panel lying in the light, its cast shadow tinted, one working control that moves the light itself.
- Buttons everywhere: accent primary pill, clear secondary pill. Inputs are white wells with a hairline and the inner radius. Focus ring in the focus colour.
- Cards: clear panels, white at 72 to 86% over the light with the light edge, never blurred. Their shadow falls down and right from one sun, tinted by the water. Radius 22px on panels, 12px inside them. Hairlines are horizontal only, in tables and lists.

## Motion

- Scroll: light pauses off screen. Panels lift 2px on hover with their shadow lengthening.
- Reveals: none stated. The light is the motion.
- Hover: panels lift 2px, shadow lengthens. Primary darkens to the high accent.
- Source: TBD. The source states a generated canvas or shader for the light, no library named.
- Reduced motion: one still frame of the light. Water moves at swimming-pool speed (a full pattern change in about 12 seconds). Glass drifts as the sun does, a band crossing in 60 seconds.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Light: one generated canvas or shader, never a photograph of a texture and never a gradient blob. In water the shade is the shade colour with the net in the light colour and a faint split into the spectrum colours at the brightest seams. In glass the ground stays paper and bands of spectrum fall at a low angle with a white cusp along one edge.
- Clear panel: white at 72 to 86% over the light with the light edge, never blurred, shadow tinted by the water from one sun.
- Hover lift: a panel lifts 2px on hover with its shadow lengthening.
- Spectrum: the four spectrum colours live only in the light, never on type or buttons.
- Cast shadow: a second, larger tinted cast only under the one lead object on a page.

## Don't

- No rainbow on type, no gradient button, no spectral border on more than one object.
- No frosted glass and no backdrop blur. Clear surfaces stay clear.
- Never the light under running text, and never two lit grounds in a row.
- No grey drop shadow. Every shadow carries the light's tint and falls from one sun.

## On mobile

- The light fades to paper under the text at any width, so the head always sits on plain paper.
- Never more than two lit grounds a page, and never two in a row.
- Panels keep their 22px radius and inner 12px radius. Controls stay pills at 48px.
- Anything else about the small-screen layout: TBD. The source does not state it.

## Best for / avoid

- Best for: pools, lidos, spas, hotels, resorts, skincare, sunscreen, eyewear, glass and optics, daylight architecture and interiors, studios, wellness, bathhouses, summer product launches, hardware.
- Avoid for: rainbow-gradient pages, frosted-glass tech landings, blue tech landing pages, and anything that needs loud colour on the type itself.

# Kiln - DRAFT

Status: DRAFT. Written fresh in V2's own words from theme library - no text or code copied from the source. Values below come only from what the source states; anything the source did not publish is marked TBD and must be set at review. Photo: theme library, MIT.

---
name: Kiln
slug: kiln
genre: atmospheric
source: "Reference: theme library (MIT), inspired by"
photo: kiln.jpg
---

# Kiln

A dark workshop with the kiln door open a crack. Near black ground, cream ink, Boska's cut high contrast serif over a plain Geist, and heat only where something is hot. The photographs carry the fire. A ramp from ash through oxblood, ember and amber to white heat colours a temperature as it climbs. Warm in one place, cold everywhere else. It is not a dark luxury page with an orange button, and not a glowing gradient poster.

Design keywords (say these words to ask for this style): kiln · ceramics · pottery · firing · glaze · heat · temperature · near black · Boska · ember · heat ramp · workshop.

## Tokens

```css
:root {
  --color-paper: oklch(13% 0.012 40); --color-paper-2: oklch(17.5% 0.016 40); --color-paper-3: oklch(22% 0.018 40);
  --color-ink: oklch(94% 0.02 80); --color-ink-2: oklch(84% 0.025 70); --color-muted: oklch(72% 0.03 60);
  --color-rule: oklch(96% 0.01 80 / 0.12);
  --color-accent: oklch(70% 0.2 45); --color-accent-ink: oklch(14% 0.02 40); --color-focus: oklch(76% 0.19 56);
  --heat-0: oklch(12% 0.012 40); --heat-1: oklch(22% 0.07 22); --heat-2: oklch(40% 0.16 27); --heat-3: oklch(60% 0.21 36);
  --heat-4: oklch(76% 0.19 56); --heat-5: oklch(89% 0.14 78); --heat-6: oklch(98% 0.04 95);
  --font-display: "Boska", "Iowan Old Style", Georgia, serif; --font-body: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 28px; --radius-well: 16px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: 0 50px 90px -30px oklch(8% 0.01 40 / 0.5);
  --tracking-display: -0.02em; --display-weight: 500;
}
```

Colourways (from the source): `ember` (default, the block above); `bisque`, ground oklch(96.5% 0.014 80), ink oklch(20% 0.02 40), accent oklch(54% 0.17 62) with the ground as its text, ramp starting at oklch(90% 0.035 75), wells turning bone; `reduction`, ground oklch(21% 0.06 22), ink oklch(95% 0.02 85), accent oklch(84% 0.12 62), ramp beginning at the ground.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Boska | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Body | Geist | Free (OFL, Google Fonts) | fonts.google.com |
| Mono (code only) | Geist Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that it is not free, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: one statement in Boska at display size across ten columns, cream on the ground, the hour and the kiln beside it in Geist; nothing else on the screen.
- Headline style: Boska 500, tracking -0.02em, line height 1.04, sentence case, roman, one colour per head. A statement set in it may run to display size at line height 1.0.
- Subhead: Geist 400 and 500 at 16 to 18px, line height 1.55.
- Buttons: an ember pill (accent fill, dark text, Geist 500), 50px tall, beside a ghost pill with a 1px inset rule ring and cream text.
- What the hero leads with: the heat. One figure or one line, and the fire behind it.

## Sections

- A firing schedule as rows: each segment's rate and target in Boska figures, keyed by a short bar of the ramp step its target reaches.
- A log as a full width table: date, firing and cone in Geist, the peak in Boska keyed to its ramp step, a sparkline of the whole curve per row in ink-2.
- A price or a temperature as one figure on a smoked band, the action beside it.
- Bands: a paper-2 band, two a page at most. Wells are smoked: paper-2 a clear step above the ground, a 1px rule edge, no shadow, never blurred, never nested.
- Buttons everywhere: ember pill primary, ghost pill secondary. Inputs are smoked wells at 16px radius. A range input runs a 2px track filled along the ramp under a 28px ember thumb.
- Cards: 28px radius on photographs and built screens, scaled down with the viewport; 16px on wells and inputs; pills on controls. The deep low drop shadow sits only under a built screen standing on the ground or a photograph, never with a ring.

## Motion

- Scroll: not specified by the source. Keep motion slow and thermal.
- Reveals: none. Content is visible by default.
- Hover: colour changes run long; controls answer over a short duration. Nothing pulses, flickers or glows on hover.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` - no motion when set.

## Parts (separable - a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is written so it can be lifted out alone - on one button or one section - in the theme's own tokens. The agent never forces the whole theme when the user asked for one piece (see V2-541).

- Heat ramp: the ramp colours a firing curve in steps, oxblood low to white heat at the peak, each band of degrees its own colour. It never fills a box, a band, a slot or the ground, and no text sits on it.
- Ember fill: ember is only ever a fill, the primary, a thumb, the live point on a curve, the focus ring. Every letter stays cream.
- Smoked well: paper-2, a clear step above the ground, 1px rule edge, 16px radius, no shadow, never blurred, never nested.
- Boska figure: a temperature, a firing time or a price in Boska 500, lining and tabular, tracking -0.03em, its unit in the same face.

## Best for / avoid

- Best for: kilns, ceramics and pottery; firing, glaze, heat and temperature; ceramics studios, craft workshops and schedules; sensor, monitor, hardware and IoT pages where warmth and dark fit.
- Avoid for: dark luxury pages with an orange button; glowing gradient posters; bright, flat lit product shots.

## Don't

- Never the ramp as a fill. No heat gradient behind text, on the ground, in a slot or across a band.
- Never orange type. The ember is a fill, and every letter stays cream.
- Never a brown or warm lit ground. It stays near black so the heat has somewhere to rise from.
- Never a bright, flat lit photograph or a pot on white seamless.
- Never a third hue beside the ramp.
- Never a photograph on every screen. The fire lives in the curve and the figures too.

## On mobile

- The source states one mobile fact: radius on photographs and built screens scales down with the viewport. Keep the smoked wells, the ramp steps and the ember fill; do not add a photograph to every screen or a heat fill behind text to fill small screens.

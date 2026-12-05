---
name: Darkroom
slug: darkroom
source: "Reference: theme library (MIT), inspired by"
photo: darkroom.jpg (theme library, MIT)
genre: atmospheric
---

# Darkroom

A print room with the lights off. A warm black ground, a step lighter than a print's own black, so a photograph sits on it as an object. Fibre-white ink. Hairline extra-condensed capitals over Barlow. One amber safelight. Photographs are black and white, printed deep and large, and the type carries the rest. Not a film-strip costume, not a moody gradient, not flat screen black, not a white-matted gallery.

## Tokens

```css
:root {
  --color-paper: oklch(12.5% 0.008 55); --color-paper-2: oklch(16% 0.009 55); --color-paper-3: oklch(20.5% 0.01 55);
  --color-ink: oklch(92% 0.012 78); --color-ink-2: oklch(80% 0.012 75); --color-muted: oklch(64% 0.012 65);
  --color-rule: oklch(29% 0.01 55);
  --color-accent: oklch(73% 0.15 58); --color-accent-deep: oklch(50% 0.11 52); --color-accent-ink: oklch(12.5% 0.008 55); --color-focus: oklch(73% 0.15 58);
  --font-display: "Sofia Sans Extra Condensed", ui-sans-serif, sans-serif; --font-body: "Barlow", ui-sans-serif, sans-serif;
  --font-outlier: var(--font-body);
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --shadow-card: none;
  --tracking-display: -0.005em; --display-weight: 200; --grain: 0.07;
}
```

Colourways (stated in the source): amber (default, the tokens above); red, signal `oklch(62% 0.19 32)`, deep `oklch(44% 0.16 32)`; fibre paper, ground `oklch(95% 0.01 80)`, ink `oklch(14% 0.006 40)`, muted `oklch(46% 0.01 50)`, signal `oklch(50% 0.2 30)`, rule `oklch(80% 0.014 70)`.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Sofia Sans Extra Condensed | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Barlow | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: poster hero. One black-and-white photograph printed deep and large, hairline extra-condensed capitals carrying the rest. Type crosses a photograph only over its darkest third, on a scrim of the ground at 40 to 70%.
- Headline style: Sofia Sans Extra Condensed capitals at 200, line-height 1.0, running to poster size across eight columns. Figures set in the same 200.
- Subhead: Barlow 400 at 17px, line-height 1.6, so reading text holds on the dark.
- Buttons: a 1px ink-outlined secondary beside an amber-filled primary in ground-coloured text, both display capitals at 400, radius 0, 48px tall.
- What the hero leads with: the photograph. Big, deep, black and white.

## Sections

- Figures as an edition: the real numbers (plates, prints of each, the run) in the 200 hairline at 12rem and over on a grained well, vertical hairlines between them, each with a muted Barlow line beneath.
- A collector's sheet: rows under full-width hairlines, label in muted Barlow on the left, value in display capitals at title size on the right.
- A process as a contact strip: steps across twelve columns, each a hairline numeral at section size over a short line, parted by verticals.
- A choice set as numerals: a picker of plates or sizes in 1px rule cells, each a display numeral at title size, the chosen one lit by the safelight, beside a plain form on the ground.
- Buttons everywhere: outlined secondary, amber-filled primary, radius 0.
- Cards: none. Depth is lightness only: ground 12.5, well 16, surface 20.5. No vignette, no bloom, no shadow.

## Motion

- Scroll: no scroll motion specified. Still as a print.
- Reveals: a photograph may rise once from the ground over a long duration, from a visible default. Hover on a linked plate turns its number amber. Nothing else moves.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a linked plate's number turns amber on hover. Links are ink, underlined in the rule colour; the underline turns amber on hover.
- Safelight: the one filled control, a selected plate, a caption on hover. Amber lights a control or a number, never a section.
- Grain: fine speck grain at 0.07 on a well, never over a photograph.
- Hairline type: Sofia Sans Extra Condensed capitals at 200 for heads and figures, 400 for item titles and controls.

## Best for / avoid

- Best for: photographers, film and analogue work, darkrooms, print portfolios, exhibitions, galleries, editions, commissions, cinematographers, archives, monochrome and night work, photo studios.
- Avoid for: film-strip costumes, moody gradients, flat screen black, white-matted galleries, pages that need colour or a second signal.

## Don't

- Never an amber wash, band, glow or amber head; the safelight lights a control or a number, never a section.
- Never a sprocket hole, a film strip, a grease-pencil ring or a drawn frame.
- Never Sofia Sans Extra Condensed above 400 for a head, and never a figure in anything but the 200.
- Never sepia, duotone or a tint on a picture, and never flat screen black under the prints.

## On mobile

- TBD — the source does not state mobile behaviour.

---
name: Atelier
slug: atelier
source: "Reference: theme library (MIT), inspired by"
photo: atelier.jpg
genre: editorial
---

# Atelier

Photo: theme library, MIT.

A maker's catalogue held in still air. Limewash paper with a slow, luminous haze moving behind it, deep umber ink, Sentient light in heads and statements, Hanken Grotesk for reading, hairlines, and one slate signal nearly as dark as the ink. The things a house hands you, a sample strip, a card, a numbered print, sit on cotton stock, lit from the top left, with pressed type and fibre. It is not a cream page with a thin luxury serif, and it is not a product page with a blue button.

## Tokens

```css
:root {
  --color-paper: oklch(94.5% 0.010 76); --color-paper-2: oklch(91.8% 0.013 74); --color-paper-3: oklch(88% 0.015 72);
  --color-ink: oklch(19% 0.024 52); --color-ink-2: oklch(31% 0.018 54); --color-muted: oklch(47% 0.014 60);
  --color-rule: oklch(81% 0.011 70);
  --color-accent: oklch(41% 0.075 248); --color-accent-ink: oklch(96% 0.008 76); --color-focus: oklch(50% 0.095 248);
  --color-card: oklch(97.6% 0.007 82); --color-card-edge: oklch(86% 0.012 72); --color-pencil: oklch(52% 0.010 62);
  --card-lit: oklch(98.4% 0.006 84); --card-shade: oklch(96.4% 0.008 78); --lit: oklch(99.6% 0.004 85 / 0.9);
  --stain-1: oklch(70% 0.075 14); --stain-2: oklch(66% 0.055 132); --stain-3: oklch(60% 0.080 58); --stain-4: oklch(68% 0.045 206);
  --font-display: "Sentient", Georgia, serif; --font-body: "Hanken Grotesk", system-ui, sans-serif;
  --font-outlier: var(--font-body);
  --radius-card: 0; --radius-pill: 3px; --rule-hair: 1px; --rule-head: 1px;
  --shadow-card: 0 0 0 1px oklch(30% 0.03 55 / 0.05), 0.5px 1px 1px oklch(30% 0.03 55 / 0.08), 3px 8px 14px -6px oklch(30% 0.03 55 / 0.14), 14px 36px 64px -28px oklch(30% 0.03 55 / 0.3);
  --tracking-display: -0.018em; --tracking-statement: -0.022em; --display-weight: 300; --statement-weight: 300; --serif-small: 400;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Sentient | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Body | Hanken Grotesk | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: one statement sentence in Sentient 300 across nine or ten columns, over the drifting air, with the pencilled edition line and a wall-text paragraph opening on a slate drop cap.
- Headline style: Sentient 300, sentence case, roman, line-height 1.02 to 1.1. One weight and one colour a head.
- Subhead: Hanken Grotesk 400, line-height 1.6, ink-2. Wall labels in Hanken 400 a step smaller, the object in ink, the material or number in muted.
- Buttons: a hairline-outlined control in ink at 3px, hover fills ink with paper text, beside an underlined link with a slate underline. No colour-filled control.
- What the hero leads with: the object, the material, the number made, said once in a light serif sentence.

## Sections

- Statement: one sentence in Sentient 300, the pencilled edition line, a wall-text paragraph with a slate drop cap.
- The choice as strips: the collection as sample strips on a rail, each a real tab. The chosen one drops, its picture and wall label beside it.
- Timetable: days or hours as a ruled table under the ink rule, names in Sentient 400, a closed row muted, never struck through.
- The booking as a card: the form as a letterpress card on cotton. The house name pressed, a ringed day picker, engraved time chips, ruled lines to write on, strips tucked behind.
- Buttons everywhere: hairline ink outline that fills on hover, or a slate underlined link. Choices on card stock press in, inset shade top left, lit edge below, a 1px ink ring when chosen.
- Cards: cotton card stock with fibre, 2px corners, an inset lit edge top left, an inner hairline frame inset 14px, type pressed with a 1px lit shadow below. One light, from the top left.

## Motion

- Scroll: the air drifts behind the hero and one or two zones, and pauses off screen. Paper sections cover it.
- Reveals: fade-in after fonts. Strips unfurl once, on ease-out over the long duration.
- Hover: a control fills ink, a chosen strip drops, the pointer's recent path parts the air and a chosen item tints it.
- Source: WebGL field for the air, still frame as fallback. TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — a still air, the first item chosen.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Card stock: cotton stock with fibre, a lit edge top left, an inner hairline frame inset 14px, pressed type.
- Sample strips: slim cotton blotters with a pointed tip, the item's stain wicking up from the tip, the name printed small and vertical.
- The air: one fixed WebGL field of cream and pale amber veils drifting upward, showing through the hero and one or two zones, with a still frame as fallback.
- Wall label: Hanken 400 a step smaller, sentence case, untracked. Object in ink, material or number in muted.
- Slate signal: the cool slate accent, kept under 4% of a screen, for underlines, the drop cap and the focus ring.

## Best for / avoid

- Best for: fashion, ateliers, couture, fragrance, galleries, exhibitions, museums, ceramics, furniture, homeware, architecture, design studios, lookbooks, collections, craft, small-batch makers, brand stories, luxury objects, hotels and boutique hotels.
- Avoid for: loud or playful pages, pages that need a bold head or a colour-filled button, anything that wants serif running text.

## Don't

- Never a warm accent. The signal is cool slate under chroma 0.09.
- Never a bold or high-contrast head. Sentient light carries the voice.
- Never serif running text.
- Never a flat white card or a blurred glass panel. Card stock has fibre, a lit edge and one light from the top left.
- Never two still lifes side by side at one size.

## On mobile

- The statement sentence stays one sentence across the measure. Do not split it into stacked fragments.
- Sample strips fan from a rivet or hang from a rail. Keep one chosen strip open at a time.
- Photographs are still life and rooms in warm daylight, hung square with a wall label. Do not place two still lifes side by side at one size.

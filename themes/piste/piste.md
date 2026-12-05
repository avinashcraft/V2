---
name: Piste
slug: piste
source: "Reference: theme library (MIT), inspired by"
photo: piste.jpg
genre: playful
---

# Piste

Photo: theme library, MIT.

A mountain morning in print. Snow-white paper, cold near-black ink, Barlow Condensed 800 in capitals for every head and figure, square edges on 2px ink rules, and one cobalt doing all the colour work, from the primary control to a full field. Photographs bring the mountain in, crisp and in full colour, cut square, and the paper is the snow they open onto. It reads bold because the type is loud and the colour is one cold blue. It is not a lens-flare resort brochure, not a sporty gradient, and not a rounded app.

## Tokens

```css
:root {
  --color-paper: oklch(98.5% 0.005 260); --color-paper-2: oklch(95.5% 0.008 260); --color-paper-3: oklch(91% 0.01 260);
  --color-ink: oklch(16% 0.012 260); --color-ink-2: oklch(30% 0.014 260); --color-muted: oklch(48% 0.016 260);
  --color-rule: oklch(88% 0.01 260);
  --color-accent: oklch(52% 0.25 265); --color-accent-deep: oklch(40% 0.2 266); --color-accent-ink: oklch(98.5% 0.004 260); --color-focus: oklch(58% 0.22 28);
  --color-field: var(--color-accent);
  --font-display: "Barlow Condensed", ui-sans-serif, sans-serif; --font-body: "Barlow", ui-sans-serif, sans-serif; --font-outlier: var(--font-display);
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 2px;
  --shadow-card: none;
  --tracking-display: -0.005em; --display-weight: 800;
}
```

Cobalt is the field colour and may fill a band. On controls and links it is the signal, with the deep cobalt as its hover and pressed step. Two more grounds exist in the source: `blue-run` (the page is the cobalt field under white ink; white takes the controls and focus) and `night-piste` (`oklch(14% 0.01 260)` under white ink, 2px white rules, cobalt at 56%, focus red at 60%).

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Barlow Condensed | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Barlow | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a figure row as a lift board. The numbers in the condensed face at up to twice display size, cobalt on snow, under a 2px ink rule and parted by hairlines, each with one Barlow line beneath.
- Headline style: Barlow Condensed 800, uppercase, tight tracking, line-height 1.0 on heads that can wrap, 0.9 only on a single line that cannot wrap. Condensed, so it sets one step larger than the shared scale. The hero head runs up to 8rem.
- Subhead: Barlow 400 or 500, 17 to 19px, line-height 1.5. It is read outdoors, so never lighter.
- Buttons: cobalt fill with paper-white text beside a 2px inset ink outline, both square, in condensed capitals. Hover takes the deep cobalt, active takes ink.
- What the hero leads with: the morning report. The hour, the group, the week booked, called across the snow.

## Sections

- A figure row as a lift board: numbers in condensed caps, cobalt on snow, under an ink bar rule, parted by hairlines.
- Statement on the field: one short line in condensed capitals at display size and beyond, paper on cobalt edge to edge.
- Steps or a timetable: a numbered list with each numeral in the condensed face at display size in cobalt over a 2px ink rule, a capital title and one line. Or a ruled table of times and groups with the head rule in ink.
- Forms as a ticket desk: square 52px inputs and ink steppers on paper-2, the cobalt primary the only colour on the band.
- Buttons everywhere: cobalt primary, 2px ink-outline secondary, both square and in condensed capitals. On a scrim or the field the outline turns paper.
- Cards: ruled, never boxed. A 2px ink rule above a list, a figure row or a table head, and under a floating bar. Hairlines between rows. Radius 0 on everything. Depth is flat: a raised surface is a paper step or the cobalt field, never a shadow.

## Motion

- Scroll: none. The page is still.
- Reveals: none. Nothing draws in, loops or follows the scroll.
- Hover: a control steps one shade on hover over the micro duration. That is all.
- Source: TBD. The source states stillness, no library named.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a control steps one shade on hover (cobalt to deep cobalt), over the micro duration.
- Cobalt field: a full band in the accent with paper-white type. Two bands a page at most.
- Ruled figure row: numbers in the condensed face under a 2px ink bar rule, parted by hairlines, each with one Barlow line.
- Stepper: two square ink-bordered buttons around a tabular count.
- Square photographs: the mountain in daylight and colour, cut square with an inset ink hairline at 8%. Ink sits straight on bright snow. Paper sits on sky only over a cold ink scrim.

## Don't

- No lowercase display and no light condensed. Barlow Condensed at 800, always.
- No rounded corner, no pill, no soft card.
- No second accent hue. Never cobalt on running text, and never cobalt as a card fill on snow paper.
- No sky gradient, no sunset grade, no drawn mountain, snowflake or piste map.

## On mobile

- Radius stays 0 on everything: wells, photographs, inputs, controls and tags are cut square.
- Inputs stay square at 52px, with a 1px ink border.
- The cobalt field band and the ruled figure row keep their rules. Nothing rounds off at narrow widths.
- Anything else about the small-screen layout: TBD. The source does not state it.

## Best for / avoid

- Best for: ski resorts, mountain clubs, season passes, tickets, trail conditions, lift and race pages, winter outdoor sport.
- Avoid for: resort brochures that lean on lens flare or sunset grades, sporty gradient pages, and rounded app-style layouts.

# Midnight - DRAFT

Status: DRAFT. Written fresh in V2's own words from theme library - no text or code copied from the source. Values below come only from what the source states; anything the source did not publish is marked TBD and must be set at review. Photo: theme library, MIT.

---
name: Midnight
slug: midnight
genre: atmospheric
source: "Reference: theme library (MIT), inspired by"
photo: midnight.jpg
---

# Midnight

A cold, calm night instrument whose blue is the ground itself. Deep midnight blue to every edge, cool white ink, Mona Sans at an expanded 300 for the heads like titles on a film, the same family at its normal width for reading, surfaces cut square in steps of lighter blue, one azure signal. Photographs arrive as moonlight, shadows in the ground's blue and highlights in the ink. It is not a neon dark mode, not frosted glass, and not a black page with a blue button.

Design keywords (say these words to ask for this style): midnight · midnight blue · Mona Sans expanded 300 · cool white ink · azure signal · render · 3d · animation · vfx · film · nocturnal · cinematic · calm · technical.

## Tokens

```css
:root {
  --color-paper: oklch(14% 0.048 264); --color-paper-2: oklch(18.5% 0.052 264); --color-paper-3: oklch(23% 0.055 264);
  --color-ink: oklch(95% 0.016 250); --color-ink-2: oklch(88% 0.05 245); --color-muted: oklch(73% 0.04 256);
  --color-rule: oklch(29% 0.058 264); --color-rule-2: oklch(40% 0.06 262);
  --color-accent: oklch(80% 0.11 230); --color-accent-2: oklch(58% 0.1 236); --color-accent-ink: oklch(16% 0.05 264); --color-focus: oklch(84% 0.12 228);
  --font-display: "Mona Sans", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display); --font-outlier: var(--font-display);
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px;
  --shadow-card: 0 24px 48px -24px oklch(6% 0.04 264 / 0.7);
  --tracking-display: -0.015em; --display-weight: 300; --display-stretch: 125%;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Mona Sans | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Mona Sans | Free (OFL, Google Fonts) | fonts.google.com |
| Mono | None - the source states no mono anywhere | - | - |

Rule: if any font above is PAID, the agent must tell the user first that it is not free, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: one figure as the statement. One real number in the display cut at up to twice display size, alone on the ground with its unit and one line. The wide light cut makes a price read like a title card.
- Headline style: Mona Sans 300 at the expanded width on h1 and h2, tracking -0.015em, line height 1.04, sentence case, roman. A long head steps down to display small rather than closing up. Item titles take 500 at the normal width.
- Subhead: Mona Sans 400 at the normal width, line height 1.6. One family at two widths: the cold comes from the ground and the ink, never from a second face.
- Buttons: a solid azure rectangle with dark text beside a secondary outlined in rule-2, both square, 500. A segmented choice is the same square, filled ink when chosen.
- What the hero leads with: the number, wide and light, like a title card.

## Sections

- The product from another angle: a detail of the interface cropped large on a paper-2 well (a job sheet, a meter, a contact sheet), stepped in lightness, never framed in a drawn window.
- Steps or a night log: a list of stages or hours, each head in the expanded cut, figures tabular, the current one in ink and the rest in muted. The meter (a 2px rule-2 track, an accent-2 or azure fill) is the only line that moves.
- Rows and forms on the ground: hairline rows with expanded titles on the left and the normal width on the right; a calculator on a paper-2 band whose answer is a display cut figure.
- Bands: paper-2 or paper-3, two a page at most. Never an azure field and never a light band.
- Buttons everywhere: azure rectangle primary, rule-2 outline secondary. Links take an azure underline on hover. Inputs sit on the paper with a 1px muted edge, square.
- Cards: depth is a step of lightness from paper to paper-2 to paper-3, cut square at radius 0 like a frame. A lifted surface takes the card shadow in the ground's own dark. No outline around a surface. A 1px rule parts rows in a table or a list and nothing else.

## Motion

- Scroll: not specified by the source. Keep motion to one settle and state changes.
- Reveals: one settle. The hero's text fades from 0.6 to 1 over a long duration, once, from a visible default.
- Hover: a surface steps one lightness up. A value changes when its source does. Nothing slides, loops or follows the cursor.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` - no motion when set.

## Parts (separable - a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is written so it can be lifted out alone - on one button or one section - in the theme's own tokens. The agent never forces the whole theme when the user asked for one piece (see V2-541).

- Hover: a surface steps one lightness up on hover.
- Settle: the hero text fades from 0.6 to 1 once over a long duration, from a visible default.
- Meter: a 2px rule-2 track with an accent-2 or azure fill, the only line that moves.
- Display figure: a number in the expanded 300 cut at up to twice display size, tracking -0.03em, the unit beside it at the normal width 400 in ink-2.

## Best for / avoid

- Best for: render, 3d, animation, VFX, film and video; frames, pipelines and generative work; AI tools and model playgrounds; dark mode, nocturnal, late night, after hours and overnight work; moody, cinematic, cerebral, calm and technical pages.
- Avoid for: neon dark mode; frosted glass; black pages with a blue button; warm accents and daylight photography.

## Don't

- Never a warm accent. The light here is cold.
- Never a heavy display weight or a head at the normal width. The expanded 300 is the face.
- Never a lamp. No radial glow, no halo, no lit edge on a card.
- Never a rounded corner or a light section. Dark and square end to end.
- Never a photograph in its own colours beside the duotone, and never a daylight scene.

## On mobile

- TBD - the source states no mobile behaviour. Keep the dark square surfaces, the expanded 300 heads and the azure under 5 percent; do not round the corners, add a light section or a glow to fill small screens.

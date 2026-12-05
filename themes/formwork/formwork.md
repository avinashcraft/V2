---
name: Formwork
slug: formwork
source: "Reference: theme library (MIT), inspired by"
photo: formwork.jpg (theme library, MIT)
genre: editorial
---

# Formwork

A site-office voice. Warm grey concrete for paper, near-black ink, Oswald 700 capitals over Archivo, square cast edges, hard shadows and one safety orange. It feels heavy and exact because the surface is poured, every edge is straight, and the photographs show the concrete itself in black and white, so the orange is the only colour on the page. Not a black-and-yellow hazard page, not a glossy architecture portfolio.

## Tokens

```css
:root {
  --color-paper: oklch(74% 0.008 80); --color-paper-2: oklch(69% 0.009 80); --color-paper-3: oklch(64% 0.01 80);
  --color-plate: oklch(82% 0.007 80); --color-plate-ink: oklch(95% 0.006 80);
  --color-ink: oklch(18% 0.005 270); --color-ink-2: oklch(28% 0.006 80); --color-muted: oklch(31.5% 0.008 80);
  --color-rule: oklch(64% 0.01 80);
  --color-accent: oklch(66% 0.21 38); --color-accent-ink: oklch(18% 0.005 270); --color-focus: oklch(42% 0.15 38);
  --color-accent-deep: oklch(48% 0.17 38);
  --texture-opacity: 0.05;
  --font-display: "Oswald", ui-sans-serif, sans-serif; --font-body: "Archivo", ui-sans-serif, sans-serif;
  --font-outlier: "Archivo Narrow", ui-sans-serif, sans-serif;
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 3px;
  --shadow-card: 6px 6px 0 var(--color-ink);
  --tracking-display: -0.005em; --display-weight: 700;
}
```

Pours (stated in the source): cast (default, the tokens above); night pour, `oklch(27% 0.006 270)` under `oklch(95% 0.006 80)`, grain screened, orange `oklch(70% 0.21 40)`; drawing, tracing paper `oklch(95% 0.012 85)` under blue-black ink `oklch(22% 0.02 260)`, no grain, a red `oklch(58% 0.21 30)`.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Oswald | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Archivo | Free (OFL, Google Fonts) | fonts.google.com |
| Figures | Archivo Narrow | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: poster hero. One real count cast as a plate: the figure in Oswald at 14 to 20rem on a plate with the hard shadow, its unit and what it counts in Archivo beside it.
- Headline style: Oswald 700, uppercase, tracking -0.005em, line-height 1.0 to 1.05. One colour per head. A section head takes one step up.
- Subhead: Archivo 400/500, 16 to 17px, line-height 1.5, in ink-2.
- Buttons: an orange primary raised on a hard 0 3px 0 shadow in accent-deep that presses down 3px on active, beside a pressed-in secondary (inset shadow, 2px ink border). Both in Oswald 700 capitals.
- What the hero leads with: the count. One huge figure on a cast plate.

## Sections

- Steps as a pour sequence: three or four stages across twelve columns under a 3px rule, each an Oswald numeral at small display size, a one-word stage and one plain line, verticals in paper-3 between.
- Comparison as two plates: two audiences or two jobs side by side, each a plate with its rows on hairlines. Orange only on the one action.
- Statement on the ink band: one line of Oswald capitals at display size in plate-ink on ink, grain screened.
- Buttons everywhere: orange primary that presses down, pressed-in secondary.
- Cards: plates, paper-coloured with a 3px ink border and the hard 6px 6px 0 ink shadow, one or two a page. Nothing is blurred.

## Motion

- Scroll: no scroll motion. Concrete does not move.
- Reveals: none. State lands at once.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Press: a control presses in over a micro duration. The primary presses down 3px on active.
- Cast plate: paper-coloured surface, 3px ink border, hard 6px 6px 0 ink shadow. Square, never soft.
- Concrete grain: speck grain across the whole paper at 0.05, multiplied, screened on the night pour. It is what makes the paper read as cast.
- Orange under 5%: orange stays under 5% of a screen. The primary, one figure, the focus ring.

## Best for / avoid

- Best for: construction, concrete, skateparks, contractors, civil and landscape work, foundries, industrial work, fabrication, workshops, engineering, cast and welded work, builders, hardware, tools, sites, heavy work.
- Avoid for: black-and-yellow hazard pages, glossy architecture portfolios, pages that need rounded corners, soft shadows or a second accent.

## Don't

- Never a rounded corner, a blurred shadow or a second accent; the hard shadow and the orange are the material.
- Never draw the concrete (board seams, tie holes, cracks, a hazard stripe); photograph it.
- Never a colour photograph beside the orange; pictures print in black and white.
- Never Oswald in lowercase or at a light weight; it is 700 capitals.

## On mobile

- TBD — the source does not state mobile behaviour.

# Studio — DRAFT

Status: DRAFT. Written fresh in V2's own words from the theme library theme
— no text or code copied from the source. Values below come only from
what the source states; anything the source did not publish is marked
TBD and must be set at review. Photo `studio.jpg` copied from
theme library with attribution (theme library, MIT).

---
name: Studio
slug: studio
source: "Reference: theme library (MIT), inspired by"
photo: studio.jpg (theme library, MIT)
genre: editorial
---

# Studio

A design studio's proof sheet, caught mid-build. Cool studio-white
paper with an ink dot grid and a fine grain. Blue-black ink. Hedvig
Letters Serif for the heads, a contemporary serif with a calligraphic
hand in its joins. A clean Geist body. Crop marks at the corners of
every printed piece. One cadmium orange that fills the action and
draws the construction: metric guides, clear-space boxes, redlines.
It reads as considered because the type is shown being measured. It
is NOT a warm cream portfolio with a terracotta accent, and NOT a grey
minimal template.

Design keywords (say these words to ask for this style): studio ·
proof sheet · dot grid · crop marks · Hedvig Letters Serif · cadmium
orange guides · design studio · portfolio · case study · measured type.

## Tokens

```css
:root {
  --color-bg: oklch(97.2% 0.006 215);      /* cool studio-white proof paper */
  --color-surface: oklch(94% 0.009 215);
  --color-surface-2: oklch(90.5% 0.011 215);
  --color-surface-hi: oklch(99% 0.004 215);
  --color-ink: oklch(16% 0.032 250);       /* blue-black ink */
  --color-ink-2: oklch(34% 0.022 245);
  --color-muted: oklch(49% 0.018 240);
  --color-rule: oklch(84% 0.010 225);
  --color-accent: oklch(68% 0.172 50);     /* cadmium orange signal */
  --color-accent-ink: oklch(16% 0.032 250);
  --color-focus: oklch(52% 0.15 48);
  --font-display: "Hedvig Letters Serif", ui-serif, Georgia, serif;
  --font-body: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-specimen: "Sofia Sans Extra Condensed", "Arial Narrow", ui-sans-serif, sans-serif;
  --radius-card: 3px;
  --radius-button: 3px;
  --shadow-card: none;
  --shadow-sheet: 1px 2px 0 color-mix(in oklab, var(--color-ink) 7%, transparent), 10px 18px 36px -14px color-mix(in oklab, var(--color-ink) 32%, transparent);
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Hedvig Letters Serif 400 | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Geist 400 / 500 | Free (OFL, Google Fonts) | fonts.google.com |
| Specimen only | Sofia Sans Extra Condensed 500 | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the wordmark set huge in Hedvig on the dot grid, with its
  metric guides, clear-space box and readouts beside it. One short
  line under it, one action.
- Headline style: Hedvig Letters Serif 400, sentence case, line height
  0.98 to 1.04. The hand holds from a 200px wordmark down to a 25px
  item title.
- Subhead: Geist 400 or 500, ink-2, line height 1.55.
- Buttons: printed controls with a 1px ink border at 2px radius and a
  second rule inset 2px inside it. Primary is filled orange with ink
  text. Geist 500, 48px high.
- What the hero leads with: the measurement. The name shown with its
  guides is the first thing a visitor remembers.

## Sections

- The ground is a generated proof, never a picture: a 24px dot grid
  under a fine grain, on the hero, nav and footer, masked to fade
  before the next section. The rest of the page is clean paper.
- Crop marks on every printed piece: a sheet, a photograph, a card, a
  control, a focused field. Eight 1px ticks set off the corners by a
  small gap, larger on a sheet.
- Orange draws construction: 1px orange guides at the font's real
  ascender, cap height, x-height, baseline and descender with their
  readouts, a clear-space box in x units, redlines with dimensions.
  Rules only, never orange type.
- Two rules: 1px rule colour between rows; 1px ink opening a set.
  Radius 3px.
- One shadow, for paper objects only, lit from the top left. Everything
  else lies flat.
- Bands: paper-2, or one ink band with paper type. Never an orange field.
- Photographs: the work where it is used, level, daylight, verticals
  straight, true colour, crop marked, a ratio redline beside it. Never
  a mockup.
- Buttons everywhere: ink bordered printed controls, orange filled
  primary. Orange fill stays on the one action; orange lines are
  construction and may be many but thin.
- Cards: crop marked cards for systems as specimens, with a face line,
  sample glyphs and hex swatches. A card switches one board set by
  type, colour or grid.

## Motion

- Scroll: guides draw in once along their length. A set of systems may
  turn every few seconds while in view and stops on any choice.
- Reveals: none stated beyond the guides drawing in.
- Hover: crop marks on a control open slightly on hover; state changes
  run short on an ease out.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — the full construction, still.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: crop marks on a control open slightly on hover.
- Crop marks: 1px ticks set off the corners of a sheet, photograph, card, control or focused field.
- Guides: 1px orange lines at the font's real metrics with readouts, a clear-space box and redlines.
- Dot grid: 24px ink dot grid under fine grain on the hero, nav and footer, fading before the next section.
- Motion: guides draw in once; systems may turn while in view and stop on any choice.

## Best for / avoid

- Best for: design studios, creative studios, branding and brand
  identity, art direction, agencies, portfolios and case studies,
  editorial design, typography and creative direction.
- Avoid for: warm cream portfolios with a terracotta accent, grey
  minimal templates, pages that need decoration to feel finished.

## Don't

- Never Hedvig in running text, never the specimen face outside a specimen.
- Never an orange flood, orange type or a second warm colour.
- Never warm paper; the ground is cool, hue 215.
- Never a guide that is not true to the font's metrics or a dimension that is not the real one.
- Never the dot grid behind a whole page or running text.

## On mobile

- TBD: the source states no mobile layout. Keep the wordmark large,
  the guides readable, and one specimen card per row.

# Anti-Polish / Raw Aesthetic — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact palette hex values) is marked TBD and must be set at
review. Photo `anti-polish-raw-aesthetic.jpg` — supplied by Avinash.

---
name: Anti-Polish / Raw Aesthetic
slug: anti-polish-raw-aesthetic
source: "Reference: https://uilingo.dev/styles/anti-polish-raw-aesthetic/ (UI Lingo), inspired by"
photo: anti-polish-raw-aesthetic.jpg
genre: handmade-raw
---

# Anti-Polish / Raw Aesthetic

A rejection of the smooth, gradient-perfect product look in favour of
something visibly hand-made. Pages sit on grainy recycled paper with a
photocopier vignette; content lives on paper scraps held down by
translucent masking tape, nudged a few pixels off the grid. Headlines
are in fat marker, body text is typewriter, and key words get red marker
underlines, circles and rubber-stamp labels. Images look xeroxed —
halftone dots, harsh black and white. It signals authenticity and
personality over corporate sheen. Built for independent studios, indie
magazines, craft food and community projects. NOT banks, insurers or
healthcare portals, NOT enterprise SaaS or data-dense dashboards, NOT
luxury brands that sell perfection.

Design keywords (say these words to ask for this style): photocopy
texture · masking tape · marker scribbles · rubber stamp labels ·
typewriter text · paper scraps · slightly off-grid · halftone xerox
images · recycled paper.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess.
     The palette is: toner black, paper, kraft, highlighter yellow,
     red. */
  --color-bg: TBD;
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;
  --font-display: TBD;
  --font-body: TBD;
  --radius-sm: 2px;
  --radius-md: 3px;
  --radius-lg: 4px;
  --radius-xl: 6px;
  --grain: SVG noise at 25–40%;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — fat marker, source page names no font | — | — |
| Body | TBD — typewriter, source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a cluster of paper scraps on grainy recycled paper — the
  headline scrap tilted, a tape strip across its top corner, one red
  marker circle around the key word, a xeroxed halftone image beside it.
- Headline style: fat marker display type on a paper scrap; one red
  marker underline or circle per section at most.
- Subhead: typewriter body text at 16px or larger, straight and
  readable on a calm scrap.
- Buttons: rubber-stamp labels and taped paper strips — straight-edged,
  clearly outlined, no smooth pill.
- What the hero leads with: the handmade feel — grain, tape and one red
  scribble.

## Sections

- Studios / artists: work shown as xeroxed halftone images on taped
  scraps, each tilted a little differently.
- Magazines / newsletters: paper-scrap articles with masking-tape
  headers and rubber-stamp category labels.
- Craft food / coffee: kraft paper panels, marker prices, stamp labels
  for "small batch" and "sold out".
- Community / events: torn-paper flyers, marker dates, one red circle
  on the first value in steps or stats.
- Buttons everywhere: stamp-label primary, taped-strip secondary. Hover:
  the stamp darkens slightly; no glow, no gradient, no smooth shadow.
- Cards: paper scraps with real grain texture (SVG noise at 25–40%),
  tilted ±0.7° and nudged at most 8px, tape strips at -8° to +5°; only
  the hero scrap cluster goes to ±2°. Leave calm scraps — never tape
  and rotate every element.

## How to build it

- Use a real grain texture (SVG noise at 25–40%) on the page and paper
  cards.
- Tilt content scraps ±0.7° and nudge them ≤8px; tape strips -8°…+5°;
  only the hero scrap cluster goes to ±2°.
- Reserve red marker for one scribble per section (underline, circle or
  arrow); the nav ellipse counts with the hero, and in steps or stats
  only the first value is circled.
- Keep body copy in a readable typewriter or plain hand at 16px+.
- Stay with toner black, paper, kraft, highlighter yellow and red —
  no bright brand colours.

## Do

- Use a real grain texture (SVG noise at 25–40%) on the page and paper
  cards.
- Tilt content scraps ±0.7° and nudge them ≤8px; tape strips -8°…+5°;
  only the hero scrap cluster goes to ±2°.
- Reserve red marker for one scribble per section (underline, circle or
  arrow); the nav ellipse counts with the hero, and in steps or stats
  only the first value is circled.
- Keep body copy in a readable typewriter or plain hand at 16px+.

## Don't

- No smooth gradients, glass, glows or smooth 3D (the vignette and
  halftone are gradient-built print textures — the only exception).
- Don't set paragraphs in the marker display font.
- Don't make every element taped and rotated — leave calm scraps.
- Don't use bright brand colours; stay with toner black, paper, kraft,
  highlighter yellow and red.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: the tilt and the grain are the visual, not entrances.
- Reveals: none specified — no entrance animation on the hero.
- Hover: not specified — keep it flat and analogue; a stamp darkening
  or a tape edge lifting is enough. No smooth transitions, no glow.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## On mobile

- Keep the paper grain on the screen background only (not on every
  card) to save paint cost.
- Cards become taped paper scraps with ±0.5° tilt; the tab bar is a torn
  paper strip with the active tab circled in red marker.
- Keep form fields straight and clearly outlined.

## Best for / avoid

- Best for: independent studios, artists and musicians; indie magazines,
  newsletters and podcasts; craft food, coffee and small-batch brands;
  community projects, workshops and events.
- Avoid for: banks, insurers and healthcare portals; enterprise SaaS and
  data-dense dashboards; luxury brands that sell perfection.

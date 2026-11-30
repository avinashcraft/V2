# Memphis Design — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published. Aqua and butter
yellow are still TBD. Photo `memphis-design.jpg` — supplied by Avinash.

---
name: Memphis Design
slug: memphis-design
source: "Reference: https://uilingo.dev/styles/memphis-design/ (UI Lingo), inspired by"
photo: memphis-design.jpg
genre: playful-80s-geometric
---

# Memphis Design

A playful, decorative, unapologetically 80s style borrowed from Ettore
Sottsass' Memphis Group: clashing candy pastels — pink, aqua, butter
yellow, lavender — held together by confident black lines. Surfaces are
flat rectangles and circles drawn with a 2.5px black stroke, and their
"shadows" are offset blocks of diagonal stripes or polka dots rather
than solid fills. The background is scattered with squiggles, zigzags,
little triangles and terrazzo specks, and headlines are a rounded
geometric display face. NOT a finance product, NOT a data-heavy tool,
NOT a minimal luxury brand.

Design keywords (say these words to ask for this style): black squiggles
· confetti triangles · terrazzo dots · striped offset shadow · clashing
pastels with black · zigzag lines · circles and rectangles · 80s
geometric display type.

## Tokens

```css
:root {
  /* Palette set on 2026-11-27 at Avinash's order, from the ui-ux-pro-max
     colour search. The source page did not publish these hex values.
     The other pastels are light pink #F9A8D4 and lavender #8B5CF6.
     Aqua and butter yellow are still TBD. */
  --color-bg: #FFFBEB;
  --color-surface: #FFFFFF;
  --color-ink: #0F172A;
  --color-muted: TBD;
  --color-accent: #EC4899;
  --outline: 2.5px solid black;
  --font-display: 'Nunito', sans-serif;
  --font-body: 'DM Sans', sans-serif;
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Nunito 900, rounded geometric display face | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | DM Sans 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: cream ground scattered with confetti at the edges; hero words
  on plain white or flat pastel, never over the squiggle pattern.
- Headline style: rounded geometric display face, black, with a yellow
  highlighter and pink wave behind the hero words (print treatment).
- Subhead: body font, black, on white or flat pastel.
- Buttons: flat rectangles or pills with the 2.5px black outline and a
  patterned offset shadow.
- What the hero leads with: the pattern and the black line — decoration
  at the edges, plain ground where the words sit.

## Sections

- Cards: white, square corners, 2.5px black outline, short patterned
  (striped or dotted) offset shadow instead of a solid one.
- Shapes: exactly two families — rectangles and circles — plus small
  triangle confetti. Roundness is saved for circles and pills; card
  corners are never rounded.
- Decoration: confined to the background and the edges; never inside
  the content column, never behind body text.
- Buttons everywhere: flat, outlined, patterned offset shadow; hover
  keeps the same 2.5px outline.
- Cards: 0px radius, white, 2.5px black outline, patterned offset
  shadow.

## Do / Don't

- Do: keep every outline the same 2.5px black; use striped or dotted
  offset shadows; keep text on plain white or flat pastel; mix exactly
  two shape families plus triangle confetti.
- Don't: no smooth colour gradients, no blur, no realistic shadows
  (hard-stop stripe and dot patterns are the signature); no body text
  over the squiggle pattern; no saturated neon — Memphis is candy
  pastel plus black; don't round card corners.

## Motion

- Scroll: not specified by the source — set at review. This style is
  flat and printed, not motion-led.
- Reveals: none specified — no entrance animation on the hero.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## On mobile

Keep the confetti pattern on the app background and splash only; cards
stay white with 2.5px black outlines and a short striped shadow (5px).
The tab bar gets a zigzag top edge and a yellow circle behind the
active icon.

## In print

Print on the cream ground with 2.5px black outlines on square white
boxes, patterned offset blocks (black stripes on yellow, black dots on
pink, flat aqua) behind cards, outlined confetti only in the sheet
corners outside the margins, an aqua sawtooth over every footer, and a
yellow highlighter and pink wave for the hero words. Text always sits on
white or flat pastel.

## Best for / avoid

- Best for: creative studios, design events and festivals; kids, toys
  and education brands; fashion, beauty and lifestyle e-commerce
  campaigns; playful onboarding and empty states.
- Avoid for: finance, legal and healthcare products; data-heavy tools
  where pattern noise distracts; minimal luxury brands.

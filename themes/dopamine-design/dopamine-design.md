# Dopamine Design — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the display and body fonts
set on 2026-11-27 at Avinash's order from the ui-ux-pro-max
typography search — the source page did not publish them, and no
decided value is presented as source-published.
Photo `dopamine-design.jpg` — supplied by Avinash.

---
name: Dopamine Design
slug: dopamine-design
source: "Reference: https://uilingo.dev/styles/dopamine-design/ (UI Lingo), inspired by"
photo: dopamine-design.jpg
genre: playful-saturated
---

# Dopamine Design

A mood-first style that dresses an interface the way dopamine dressing
dresses an outfit: every surface is a cheerful block of fully saturated
colour — tangerine, bubblegum pink, lime, violet, sunshine yellow — set
on a warm cream page, with deep plum text instead of black. Shapes are
soft and organic: blobs, pills, and corners from 28 to 44px. Nothing has
a hard outline, and interactions bounce with a springy overshoot. It
feels optimistic rather than chaotic, because one colour owns each card,
spacing stays generous, and the type is big and friendly. NOT a banking
tool, NOT a luxury brand, NOT a clinical medical page.

Design keywords (say these words to ask for this style): saturated happy
colours · orange pink lime · blob shapes · pill buttons · bouncy spring
motion · colour-block cards · deep plum text · optimistic.

## Tokens

```css
:root {
  --color-bg: #FFF5EA;
  --color-surface: #FFF5EA;
  --color-ink: #2A1238;
  --color-muted: #2A1238;
  --color-accent: #FF8A4C;
  /* One solid bright per card, from the 6-colour rotation stated by the
     source. Never mix two brights on one card. */
  --color-bright-1: #FF8A4C;
  --color-bright-2: #FF7EB3;
  --color-bright-3: #C9F55B;
  --color-bright-4: #9D86FF;
  --color-bright-5: #FFD84D;
  --color-bright-6: #6FD3FF;
  --font-display: 'Fredoka', sans-serif;
  --font-body: 'Nunito', sans-serif;
  --radius-sm: 14px;
  --radius-md: 22px;
  --radius-lg: 32px;
  --radius-xl: 44px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display (Latin) | Fredoka 600 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body (Latin) | Nunito 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Display (Thai) | Mitr, line-height ≥ 1.32 | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: warm cream ground, one big colour-block card or blob as the
  hero surface, headline in deep plum, pill buttons underneath.
- Headline style: big, friendly, deep plum `#2A1238` on a saturated
  block; never pure black text.
- Subhead: body font, deep plum, on the same cream ground or the same
  block.
- Buttons: pill-shaped, one solid bright each; press scales with the
  spring easing below.
- What the hero leads with: colour and mood — one bright block and one
  warm, optimistic headline.

## Sections

- Cards: one solid bright each from the 6-colour rotation, 32px radius,
  big blocks 44px, deep plum text; one colour per card, never two.
- Icons and art: blob border-radius, not squares.
- Controls: pills everywhere; no grey UI chrome, no hard outlines.
- Buttons everywhere: pill primary in a solid bright with plum text;
  hover and press use the spring scale and tilt (see Motion).
- Cards: 32px radius, no border, no hard offset shadow.

## Do / Don't

- Do: keep the page ground warm cream `#FFF5EA`, not white; keep colours
  fully saturated; use the spring easing for hover and press scale and
  tilt; in narrow tiles, keep phrases together with nowrap spans.
- Don't: no black outlines or hard offset shadows; no muted pastels;
  no pure black text and no grey UI chrome; no continuous animation
  behind reading text.

## Motion

- Scroll: not specified by the source — set at review. Motion here is
  interaction bounce, not scroll theatre.
- Reveals: none specified — no entrance animation on the hero.
- Hover / press: spring easing `cubic-bezier(.34,1.56,.64,1)` for scale
  and tilt; press scale 0.96 → 1 on mobile.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.
- Performance: on phones, drop the background blob animation to save
  battery; keep the press spring.

## On mobile

A natural fit for phones: big colour-block cards, pill chips, and a
floating white tab bar whose active icon sits in an orange blob. Keep
the spring scale on press (0.96 → 1); drop background blob animation.

## Best for / avoid

- Best for: wellness, habit and mood-tracking apps; consumer lifestyle
  and D2C brands; kids, family and learning apps; food delivery and
  snack brands.
- Avoid for: banking, legal or enterprise tools; luxury or minimal
  premium brands; medical contexts that must feel calm and clinical.

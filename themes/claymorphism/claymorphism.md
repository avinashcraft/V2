# Claymorphism — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the page ground, ink and
fonts set on 2026-11-27 at Avinash's order from the ui-ux-pro-max
colour and typography searches — the source page did not publish
them, and no decided value is presented as source-published. The
surface rotates among the six pastel fills and the muted tone is
still TBD. Photo `claymorphism.jpg` — supplied by Avinash.

---
name: Claymorphism
slug: claymorphism
source: "Reference: https://uilingo.dev/styles/claymorphism/ (UI Lingo), inspired by"
photo: claymorphism.jpg
genre: playful-tactile
---

# Claymorphism

Every card and button looks like a soft, inflated lump of modelling
clay. Each surface gets a pale pastel fill, very large rounded corners,
two inner shadows — a white highlight at the top-left and a darker tint
at the bottom-right — and one blurred drop shadow tinted with colour,
lifting it off a light lilac page. Type is chunky and rounded, icons sit
inside glossy clay balls, and the whole feel is playful, tactile and
friendly. Built for learning, kids and casual consumer apps. NOT a
serious finance, legal or government product, NOT a dense data
dashboard, NOT a luxury or minimal brand.

Design keywords (say these words to ask for this style): puffy clay
cards · pastel fills · huge rounded corners · inner highlight + inner
shade · coloured soft drop shadow · chunky rounded type · clay ball
icons · squishy press.

## Tokens

```css
:root {
  /* Page ground and ink set on 2026-11-27 at Avinash's order, from the
     ui-ux-pro-max colour search (ink) and the theme's own published lilac.
     The source page did not publish the ground hex. The six pastels
     rotate; there is no single accent. */
  --color-bg: #E9E0FF;
  --color-surface: TBD;
  --color-ink: #0F172A;
  --color-muted: TBD;
  --color-accent: TBD;
  --clay-lilac: #E9E0FF;
  --clay-mint: #D3F5E8;
  --clay-peach: #FFE2D2;
  --clay-sky: #DAEDFF;
  --clay-butter: #FFF1BF;
  --clay-pink: #FFE0EC;
  --font-display: 'Varela Round', sans-serif;
  --font-body: 'Nunito Sans', sans-serif;
  --radius-sm: 16px;
  --radius-md: 22px;
  --radius-lg: 32px;
  --radius-xl: 44px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Varela Round 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Nunito Sans 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: one big plump clay card on a light lilac page, headline in
  chunky rounded type, a clay-ball icon or two, one squishy primary
  button.
- Headline style: chunky rounded display type, dark ink on a pale pastel
  fill; never thin or condensed type.
- Subhead: body font, muted, on the same pale pastel — never multi-line
  body text on a saturated fill.
- Buttons: plump clay pills with the two inner shadows and a coloured
  outer shadow. Press: the button squishes — translateY(2px) scale(.97)
  with a shorter outer shadow.
- What the hero leads with: the clay card itself — soft, inflated, friendly.

## Sections

- Learning / course cards: rotate the six pastel fills across cards in
  order (lilac, mint, peach, sky, butter, pink); each card keeps the
  inner highlight top-left and tinted shade bottom-right.
- Onboarding / empty states: one large clay illustration card, plump and
  pale, with a single clear action.
- Rewards / habit trackers: clay-ball icons for each item, progress shown
  inside a puffy clay bar.
- Buttons everywhere: plump clay primary, clear clay secondary. Hover:
  lift slightly with the coloured outer shadow; press squishes.
- Cards: radii 22–44px, shapes plump and never sharp, two inner shadows
  plus one coloured outer shadow. Never thin outlines or hairline
  borders; never grey or black drop shadows — tint shadows with the
  primary colour.

## How to build it

- Give every surface the same three shadows: white inner highlight
  top-left, darker tint inner shade bottom-right, one blurred outer
  shadow tinted with the surface colour.
- Keep paragraphs on pale pastels only; saturated fills carry short
  labels and single lines, never multi-line body text.
- Icons always sit inside glossy clay balls, never bare on the page.

## Do

- Use radii of 22–44px and keep shapes plump, never sharp.
- Stack two inner shadows (white highlight top-left, tinted shade
  bottom-right) plus one coloured outer shadow.
- Rotate the six pastel fills across cards.
- Make presses squish: translateY(2px) scale(.97) and a shorter outer
  shadow.

## Don't

- Don't use thin outlines or hairline borders.
- Don't use grey or black drop shadows — tint them with the primary
  colour.
- Don't pair it with thin or condensed type.
- Don't put multi-line body text on saturated fills; keep paragraphs on
  pale pastels.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: this style is about the material, not entrances.
- Reveals: none specified — no entrance animation on the hero.
- Press: squish — translateY(2px) scale(.97), outer shadow shortens.
- Hover: gentle lift with the coloured outer shadow; no wobble, no tilt.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## On mobile

- Clay is great under the thumb: plump 52px buttons that squish on
  press, pastel lesson cards, clay-ball icons and a floating white clay
  tab bar where the active icon sits in a purple clay blob.
- Keep inner shadows but shorten outer shadows to ~12px on long lists.

## Best for / avoid

- Best for: learning and course apps for students and kids; onboarding
  and empty-state illustrations; casual games, habit trackers and
  rewards; friendly consumer landing pages.
- Avoid for: serious finance, legal or government products; dense data
  dashboards; luxury or minimal brands.

# Social Proof-Focused — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `social-proof-focused.jpg` — supplied by Avinash.

---
name: Social Proof-Focused
slug: social-proof-focused
source: "Reference: https://uilingo.dev/styles/social-proof-focused/ (UI Lingo), inspired by"
photo: social-proof-focused.jpg
genre: proof-led
---

# Social Proof-Focused

A page that replaces the usual product screenshot with evidence. The hero
carries an avatar stack, five gold stars and an average rating next to
the CTA, and its visual is a fanned stack of review cards. A logo wall
and a band of oversized numbers follow straight away, then a masonry
"wall of love" with a rating breakdown. The skin stays warm and friendly
— cream paper, white rounded review cards, one indigo action colour and
gold reserved for stars. NOT a brand-new product with no real customers
yet, NOT a luxury brand that sells on exclusivity instead of popularity.

Design keywords (say these words to ask for this style): star ratings
everywhere · avatar stack · wall of love · review cards · logo wall ·
big numbers band · verified badge · rating breakdown bars.

## Tokens

```css
:root {
  /* Star gold and highlight gold are stated by the source. Other exact
     hex values were not published on the source page — set them from the
     source customizer at review, never guess. */
  --color-bg: TBD; /* cream paper */
  --color-surface: TBD; /* white review cards */
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD; /* one indigo action colour */
  --star-gold: #F59E0B; /* stars, rating bars, small star/indicator glyphs only */
  --highlight-gold: #FFC53D; /* badges, marker underlines, stars on indigo */
  --font-display: TBD;
  --font-body: TBD;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-xl: 26px;
  --density: 1;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — source page names no font | — | — |
| Body | TBD — source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: avatar stack, five gold stars and an average rating next to
  the CTA; the visual is a fanned stack of review cards. The product
  screenshot does not compete with the proof in the hero.
- Headline style: set in the display font; the rating (stars + number +
  count) sits within 40px of the primary CTA.
- Subhead: body font, muted — the proof beside the CTA does the
  persuading.
- Buttons: one indigo action colour for the primary CTA; gold is never
  the button colour.
- What the hero leads with: the evidence — real people saying it works.

## Sections

- Logo wall and a band of oversized numbers follow the hero, before any
  feature list.
- Wall of love: a masonry wall of review cards with a rating breakdown.
  Every quote shows a real name, role and avatar — no anonymous quotes,
  no stock-photo faces.
- Testimonials are never buried below pricing.
- Buttons everywhere: indigo for action; star gold only on stars, rating
  bars and small star/indicator glyphs; highlight gold only for badges,
  marker underlines and stars on indigo.
- Cards: white rounded review cards on cream paper.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  quiet; the proof is the content, not the entrance.
- Reveals: none specified — content is visible by default.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: course platforms and marketplaces with many happy users;
  consumer apps competing on reputation; products in crowded categories
  where buyers compare reviews; launch pages after a strong beta.
- Avoid for: brand-new products with no real customers yet; luxury brands
  that sell on exclusivity, not popularity; regulated claims where
  testimonials need legal review.

## On mobile

- Lead the home screen with a rating chip and avatar stack.
- Render reviews as a horizontal swipe of cards.
- Keep stars at 14–16px so they stay crisp.
- Indigo for action, #F59E0B for stars, #FFC53D for highlights.

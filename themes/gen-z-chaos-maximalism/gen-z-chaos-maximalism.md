# Gen Z Chaos / Maximalism — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published. Acid lime, lilac and
peach are still TBD. Photo `gen-z-chaos-maximalism.jpg` — supplied by Avinash.

---
name: Gen Z Chaos / Maximalism
slug: gen-z-chaos-maximalism
source: "Reference: https://uilingo.dev/styles/gen-z-chaos-maximalism/ (UI Lingo), inspired by"
photo: gen-z-chaos-maximalism.jpg
genre: maximalist-collage
---

# Gen Z Chaos / Maximalism

The page as a phone-screen scrapbook. Cards are tilted a degree or two
in different directions and painted acid lime, hot pink, electric blue
and lilac; sticker badges and emoji are slapped on corners; marquee
tickers scroll across the layout; and a wide display grotesk, an italic
serif and a monospace all fight in the same viewport. It feels
internet-native, self-aware and high-energy — the opposite of tasteful
minimalism — but it still sits on a grid, so it stays usable. NOT
banking, insurance, healthcare or government; NOT an enterprise
dashboard used for hours a day; NOT for audiences with cognitive or
vestibular accessibility needs.

Design keywords (say these words to ask for this style): tilted cards ·
sticker badges · scrolling marquee · emoji everywhere · clashing fonts ·
acid lime and hot pink · graph paper background · collage layout ·
intentional clutter.

## Tokens

```css
:root {
  /* Palette set on 2026-11-27 at Avinash's order, from the ui-ux-pro-max
     colour search. The source page did not publish these hex values.
     The other lead is electric blue #2563EB. Acid lime, lilac and
     peach are still TBD. */
  --color-bg: #FFFFFF;
  --color-surface: TBD;
  --color-ink: #0F172A;
  --color-muted: TBD;
  --color-accent: #EC4899;
  --font-display: 'Space Grotesk', sans-serif;
  --font-body: 'Space Grotesk', sans-serif;
  --radius-sm: 6px;
  --radius-md: 14px;
  --radius-lg: 22px;
  --radius-xl: 32px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Space Grotesk 700, wide grotesk | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Accent | Playfair Display Italic 500, italic serif | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Stickers / labels | JetBrains Mono 500, monospace | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: collage on a graph-paper background — a tilted featured card,
  sticker badges, emoji on the corners, one marquee band near the top.
- Headline style: wide display grotesk, large, clashing with italic
  serif accents and monospace stickers in the same viewport.
- Subhead: body font on solid white or a single flat colour so it stays
  readable.
- Buttons: sticker-style, tilted a few degrees, acid lime or hot pink.
- What the hero leads with: energy — the tilt, the stickers, the
  marquee, all at once.

## Sections

- Cards: content cards (features, testimonials, pricing, KPI tiles)
  tilted between -2° and +2°, direction varied every item; eyebrows and
  small stickers may go to ±4°, icon marks to ±10°, starbursts and emoji
  stickers 10–16°.
- Marquees: one band near the top and one before the footer; paused for
  `prefers-reduced-motion`.
- Body text: always on solid white or a single flat colour, never over
  the collage.
- Buttons everywhere: sticker badges and pill buttons, tilted; hover and
  press give feedback, nothing else moves.
- Cards: 6–32px radius scale, flat saturated fills, tilted, sticker
  badges on the corners.

## Do / Don't

- Do: use at least three typefaces (wide grotesk display, italic serif
  accents, monospace stickers); put one marquee band near the top and
  one before the footer; keep body text on solid white or a single flat
  colour; keep the grid — chaos sits on a structure.
- Don't: don't tilt text inputs, tables or long paragraphs; don't move
  anything besides the two marquees and hover/press feedback; don't
  build the palette from muted or pastel colours — acid lime, hot pink
  and electric blue lead, lilac and peach are accents only; don't drop
  the grid entirely.

## Motion

- Scroll: two marquee bands scroll (one near the top, one before the
  footer); nothing else on the page moves.
- Reveals: none specified — the collage is present on load, not
  animated in.
- Hover / press: feedback only on the hovered element.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — marquees pause.

## On mobile

Keep one marquee strip under the app bar, tilt the featured card and
chips rather than list rows, and stick emoji on the featured card.
Lists and forms stay straight for thumb accuracy; the floating tab bar
is a black pill with a lime blob behind the active icon.

## Best for / avoid

- Best for: music, streaming and creator-media platforms; streetwear,
  merch drops and youth e-commerce; social and community apps aimed at
  under-25s; campaign microsites and launch hype pages.
- Avoid for: banking, insurance, healthcare and government; enterprise
  dashboards used for hours a day; audiences with cognitive or
  vestibular accessibility needs (motion, clutter).

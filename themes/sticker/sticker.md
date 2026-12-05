# Sticker — DRAFT

Status: DRAFT. Written fresh in V2's own words from the theme library theme
— no text or code copied from the source. Values below come only from
what the source states; anything the source did not publish is marked
TBD and must be set at review. Photo `sticker.jpg` copied from
theme library with attribution (theme library, MIT).

---
name: Sticker
slug: sticker
source: "Reference: theme library (MIT), inspired by"
photo: sticker.jpg (theme library, MIT)
genre: playful
---

# Sticker

A print shop's shelf, stuck down. Warm off-white paper, warm black
ink, heavy Bowlby One SC capitals over a plain Sofia Sans body. Hot
pink and lime are fills, never tints. Every raised surface wears a
thick white die-cut edge and sits on a hard offset shadow with no
blur. The depth is printed, not shaded, which is what makes it feel
loud and handmade. It is NOT a soft pastel shop with blurred shadows,
and NOT a cartoon toy page.

Design keywords (say these words to ask for this style): sticker ·
die-cut · print shop · merch · Bowlby One SC · hot pink · lime ·
hard offset shadow · white border · loud handmade.

## Tokens

```css
:root {
  --color-bg: oklch(95.7% 0.013 82);       /* warm off-white paper */
  --color-surface: oklch(92.8% 0.021 79);
  --color-surface-hi: oklch(99.4% 0.007 89);
  --color-ink: oklch(21% 0.011 81);        /* warm black ink */
  --color-ink-2: oklch(30% 0.013 78);
  --color-muted: oklch(50% 0.017 64);
  --color-rule: oklch(89.7% 0.02 80);
  --color-white: oklch(99.5% 0.003 82);    /* die-cut white */
  --color-accent: oklch(56% 0.225 2);      /* hot pink */
  --color-accent-deep: oklch(49% 0.205 2);
  --color-accent-2: oklch(87.6% 0.179 119); /* lime */
  --color-accent-ink: oklch(99.5% 0.003 82);
  --color-focus: oklch(56% 0.225 2);
  --font-display: "Bowlby One SC", "Arial Black", sans-serif;
  --font-body: "Sofia Sans", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 18px;
  --radius-button: 999px;
  --shadow-card: 5px 6px 0 var(--color-ink);
  --shadow-press: 1px 1px 0 var(--color-ink);
}
```

Colourway `vinyl` (dark): ground `oklch(21% 0.011 81)`, cards
`oklch(25.5% 0.013 72)`, ink `oklch(95.7% 0.013 82)`, rule
`oklch(33% 0.016 75)`; pink and lime unchanged, borders still white.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Bowlby One SC 400 | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Sofia Sans 400 / 600 / 700 | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the sheet is the ground. One short head in Bowlby capitals,
  one plain Sofia line, one pink pill button. A lone figure on a fill
  can carry the hero on its own.
- Headline style: Bowlby One SC 400, capitals by design, line height
  1.02. Wide and heavy, so the h1 caps at 4.5rem and section heads at
  3.25rem. Never a paragraph.
- Subhead: Sofia Sans 400, line height 1.5.
- Buttons: primary = pink pill with a 5px white ring and hard offset
  shadow; secondary = ghost pill with a 2px inset ink border.
- What the hero leads with: the die-cut. A raised surface with a white
  edge and a hard shadow is the first thing a visitor sees.

## Sections

- The die-cut: a raised surface, a card, a fill that holds a fact, a
  tag, a photograph, the primary control, carries a 6px white border
  and a hard offset shadow with no blur. Surfaces that are the sheet
  itself, a table or a band, stay borderless, parted by a dashed rule.
- A raised surface may tilt between -6 and 6 degrees, never all one
  way. Tables and inputs stay square.
- Radii: 18px on cards, 22px on photographs, pills on controls and
  tags. A 2px dashed rule is the divider and the edge of a drop zone.
- Bands: a paper-2 band, an ink band with paper type, or one lime
  field with ink type. Two a page at most.
- Photographs: the product in use or held to the lens, close, colour
  kept loud. 22px radius inside the white die-cut, one a screen,
  tilted 3 degrees or less. A tag may overlap a corner with a fact.
  Type never sits on a picture.
- Buttons everywhere: pink pill primary, ghost pill secondary. Chips
  are pills with a 2px inset rule; the chosen one is ink filled.
- Cards: pink, lime, ink and white fills, each one fact in Bowlby with
  one Sofia line, edged white on the hard shadow, tilted a degree or
  two in alternate directions.
- Colour in thirds: pink for the fills that act, the primary and a
  price; lime for the fills that mark, a tag, a count, a highlight;
  ink for the type.

## Motion

- Scroll: nothing on scroll.
- Reveals: none.
- Hover: a clickable raised surface lifts 2px and turns a degree; a
  press pushes it onto its shadow.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a raised surface lifts 2px and turns a degree on hover; a press pushes it onto its shadow.
- Die-cut: 6px white border plus hard offset shadow on a card, fill, tag, photograph or primary control.
- Fill: pink, lime, ink or white tile with one Bowlby fact and one Sofia line, tilted a degree or two.
- Motion: sticker physics only. Lift, tilt, press. Nothing on scroll.

## Best for / avoid

- Best for: stickers, print and merch shops, makers and creators, DIY
  and craft sellers, vinyl and packaging, labels, small business
  ecommerce.
- Avoid for: soft pastel shops, pages that need blurred shadows or
  quiet type, cartoon toy pages.

## Don't

- Never a soft blurred drop under a raised surface; the shadow is a hard offset or there is no shadow.
- Never a die-cut border thinner than 4px, or in any colour but white.
- Never pink text on the paper; pink is a fill with white on it.
- Never a drawn sticker, mascot or doodle; the die-cut edges a real surface, a fact or a photograph.
- Never a photograph that only stands near the subject; without the product's own pictures, the fills carry the page.

## On mobile

- TBD: the source states no mobile layout. Keep one die-cut surface
  per row, the tilt small, and the pink primary full width where a
  thumb needs it.

# Bauhaus — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the paper ground and fonts
set on 2026-11-27 at Avinash's order from the ui-ux-pro-max colour
and typography searches — the source page did not publish them, and
no decided value is presented as source-published. The muted tone is
still TBD. Photo `bauhaus.jpg` — supplied by Avinash.

---
name: Bauhaus
slug: bauhaus
source: "Reference: https://uilingo.dev/styles/bauhaus/ (UI Lingo), inspired by"
photo: bauhaus.jpg
genre: geometric-constructivist
---

# Bauhaus

The Weimar/Dessau poster toolkit, applied to UI: a warm paper ground,
solid black rules, and only the three primaries plus black. Every
component is built from the three basic shapes — square cards and
buttons, circular avatars, step numbers and toggles, triangular accents
— and they are colour-coded red, yellow and blue in rotation. Layouts
are asymmetric and constructivist: big geometric sans headings, colour
bands, and shapes that overlap the grid. Built for schools, museums and
design studios. NOT luxury or premium brands that need softness, NOT
healthcare or finance needing calm neutrality, NOT photo-heavy lifestyle
sites (the shapes fight the images).

Design keywords (say these words to ask for this style): primary red
yellow blue · circle square triangle · black bars and rules · paper
background · geometric sans · asymmetric composition · colour-coded
shapes · square corners.

## Tokens

```css
:root {
  /* Paper ground set on 2026-11-27 at Avinash's order, from the
     ui-ux-pro-max colour search. The source page did not publish the
     ground hex. The three primaries and the black ink are published
     on the source page. */
  --color-bg: #FEF3C7;
  --color-surface: TBD;
  --color-ink: #000000;
  --color-muted: TBD;
  --color-red: #D42A20;
  --color-yellow: #F2C21B;
  --color-blue: #1F4E9C;
  --font-display: 'Outfit', sans-serif;
  --font-body: 'Outfit', sans-serif;
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Outfit 700, geometric sans | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Outfit 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: asymmetric constructivist composition on the paper ground —
  big geometric sans headline, black bars and rules, and one big
  geometric shape overlapping the hero grid.
- Headline style: big geometric sans, black on paper, with one primary
  colour band or shape behind it — never a humanist or serif headline
  font.
- Subhead: body font, black, short and factual.
- Buttons: square buttons with 2px black rules — red primary, yellow
  secondary, blue tertiary, rotated in order.
- What the hero leads with: the shape — one flat circle, square or
  triangle breaking the grid.

## Sections

- Courses / steps: step numbers in red circle, yellow square and blue
  triangle badges, rotated in order across cards, steps and charts.
- Events / galleries: square cards with 2px black rules and a primary
  top band; colour bands separate the sections.
- Studios: asymmetric grid, colour-coded shapes marking each service,
  black bars as dividers.
- Slides: each slide is a paper poster — a 6px black bar under the head
  and over the footer, square blocks with 2px black rules and a primary
  top band, numbers in red circle / yellow square / blue triangle
  badges, and one flat geometric shape cropped by a slide corner, never
  behind text. The section break is a solid blue poster with a
  yellow-circle numeral and the quote slide is solid yellow with black
  text. No shadows, gradients or rounded rectangles.
- Print (A4): the paper ground prints flat — thick black bars head and
  foot every sheet, square panels with 2px black rules and a red /
  yellow / blue top band, and a red-yellow-blue strip down the sheet's
  left edge outside the text. Shapes stay in corners and margins (the
  report cover and certificate carry the circle, square and triangle);
  text on yellow is always black.
- Buttons everywhere: square primary (red), square secondary (yellow),
  square tertiary (blue) — 0px corners, 2px black rules.
- Cards: square, 2px black rules, primary top band, flat colour fills.
  No gradients, blur or soft shadows; no rounded rectangle corners.

## How to build it

- Limit colour to #D42A20 red, #F2C21B yellow, #1F4E9C blue plus black
  on paper; status green/amber only for state badges and text, never
  as shape fills.
- Rotate the three primaries in order across cards, steps and charts.
- Use 0px corners for rectangles and true 50% circles — never
  in-between radii.
- Let one big geometric shape overlap the hero grid.
- On the Thai memo only the heading turns red, the dotted rules blue
  and the top band red-yellow-blue.

## Do

- Limit colour to #D42A20 red, #F2C21B yellow, #1F4E9C blue plus black
  on paper; status green/amber only for state badges and text, never as
  shape fills.
- Rotate the three primaries in order across cards, steps and charts.
- Use 0px corners for rectangles and true 50% circles — never
  in-between radii.
- Let one big geometric shape overlap the hero grid.

## Don't

- No gradients, blur or soft shadows.
- Don't use pastel or secondary colours like purple or green as brand
  colours.
- Don't round rectangle corners.
- Don't use humanist or serif headline fonts.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: the shapes and the asymmetry are the visual, not entrances.
- Reveals: none specified — no entrance animation on the hero.
- Hover: not specified — keep it flat; a shape fill change or a black
  rule thickening is enough. No shadows, no blur, no rounded corners
  on hover either.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## On mobile

- Keep square cards and 2px black rules; the active tab sits in a red
  circle and list icons rotate circle / square / triangle.
- One geometric composition per screen (onboarding art, featured card)
  is enough.

## Best for / avoid

- Best for: schools, courses and learning platforms; museums, galleries
  and design events; architecture and design studios; kids and family
  products that need structure.
- Avoid for: luxury and premium brands that need softness; healthcare
  or finance needing calm neutrality; photo-heavy lifestyle sites (the
  shapes fight the images).

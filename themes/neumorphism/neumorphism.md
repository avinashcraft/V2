# Neumorphism — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, accent hex) is marked TBD and must be set at review. Photo `neumorphism.jpg` — supplied by Avinash.

---
name: Neumorphism
slug: neumorphism
source: "Reference: https://uilingo.dev/styles/neumorphism/ (UI Lingo), inspired by"
photo: neumorphism.jpg
genre: soft-tactile
---

# Neumorphism

The screen is one single soft plastic surface. Cards, buttons and
inputs are the same colour as the background and only exist through two
blurred shadows — white towards the top-left light source, grey-blue
towards the bottom-right. Raised means "tap me", inset means "pressed,
selected, or type here". Colour is limited to one calm accent, borders
disappear, corners are generously rounded, and the mood is quiet,
tactile and calm. Built for wellness, smart-home controls and small
dashboards with few large controls. NOT an accessibility-critical
product, NOT a dense data table, NOT a text-heavy reading page, NOT a
brand that needs strong colour.

Design keywords (say these words to ask for this style): same-colour
surfaces · dual light and dark shadow · extruded buttons · pressed inset
state · soft grey-blue base · no borders · top-left light source · one
calm accent.

## Tokens

```css
:root {
  /* Background and shadow colours are as stated by the source. The
     accent hex was not published on the source page — set it from the
     source customizer at review, never guess. */
  --color-bg: #E0E5EC;
  --color-surface: #E0E5EC;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;
  --shadow-light: white, top-left;
  --shadow-dark: #A3B1C6, bottom-right;
  --font-display: TBD;
  --font-body: TBD;
  --radius-sm: 12px;
  --radius-md: 16px;
  --radius-lg: 26px;
  --radius-xl: 34px;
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

- Layout: one large raised panel on the same-colour page, headline in
  quiet display type, one or two big extruded controls — the surface
  itself is the visual.
- Headline style: calm display type in dark ink on the #E0E5EC ground;
  no accent colour in the headline.
- Subhead: body font, muted, one or two lines.
- Buttons: extruded pills and circles, same colour as the page, raised
  by the dual shadow. Press: the same shadows turn inset.
- What the hero leads with: the soft surface — one quiet panel you want
  to touch.

## Sections

- Wellness / meditation: large raised circular controls (play, timer,
  dials), inset wells for values.
- Smart-home: toggles and dials as extruded circles; selected state is
  inset with accent-coloured text or icon.
- Music / calculator: big raised keys, inset display well.
- Small dashboards: few large controls per screen, each clearly raised
  or inset — never more than two depth levels nested.
- Buttons everywhere: raised extruded primary, inset secondary. Hover:
  shadow deepens slightly; press: shadows flip inset.
- Cards: same colour as the background (#E0E5EC), no borders, no
  contrasting fills, generous radii (16–34px). Depth comes only from
  the paired white top-left and #A3B1C6 bottom-right shadows, equal blur.

## How to build it

- Use one background colour (#E0E5EC) for page, cards and controls.
- Pair a white top-left shadow with a #A3B1C6 bottom-right shadow of
  equal blur on every raised surface.
- Show pressed, selected and input states with the same shadows inset.
- Keep one accent colour for the primary action and active icons.
- Never rely on the shadow alone for critical states — add accent text
  or an icon next to it.

## Do

- Use one background colour (#E0E5EC) for page, cards and controls.
- Pair a white top-left shadow with a #A3B1C6 bottom-right shadow of
  equal blur.
- Show pressed / selected / input states with the same shadows inset.
- Keep one accent colour for the primary action and active icons.

## Don't

- Don't add borders or contrasting card fills — that is a different
  style (Soft UI Evolution).
- Don't mix light directions or use black shadows.
- Don't rely on the shadow alone for critical states; add accent text
  or an icon.
- Don't nest more than two depth levels.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: this style is about the surface, not entrances.
- Reveals: none specified — no entrance animation on the hero.
- Press: raised shadows flip to inset; always pair the inset state with
  accent-coloured text.
- Hover: shadow deepens slightly; no lift, no tilt, no colour change.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.
- Performance: keep shadow blur at or below 16px on lists for scroll
  performance.

## On mobile

- Neumorphism is at home on phones: big raised circular controls, an
  inset search well and a floating raised tab bar whose active icon
  sinks in.
- Keep shadow blur ≤ 16px on lists for scroll performance and always
  pair the inset state with accent-coloured text.

## Best for / avoid

- Best for: meditation, sleep and wellness apps; smart-home and device
  controls (dials, toggles); music players and calculators; small
  dashboards with few, large controls.
- Avoid for: accessibility-critical products (low edge contrast); dense
  data tables and enterprise tools; text-heavy reading pages; brands
  that need strong colour.

# Vibrant & Block-based — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `vibrant-block-based.jpg` is still missing — Avinash will supply
it.

---
name: Vibrant & Block-based
slug: vibrant-block-based
source: "Reference: https://uilingo.dev/styles/vibrant-block-based/ (UI Lingo), inspired by"
photo: vibrant-block-based.jpg (MISSING — to be added)
genre: poster-block
---

# Vibrant & Block-based

Layouts stack full-width bands of solid, saturated colour, one per
section, so scrolling feels like flipping through poster boards. Inside
each band, content sits on rounded white or solid-colour tiles; circles,
half-moons and quarter-rounds in a clashing block colour peek out of the
corners. There are no outlines and no shadows — contrast between
neighbouring colour fields does all the separation. Type is a heavy,
slightly quirky grotesque set large and tight. NOT a dense enterprise
tool where colour must encode data, NOT a luxury or wellness brand that
needs calm, NOT a long-form reading page.

Design keywords (say these words to ask for this style): full-bleed
colour sections · saturated colour blocks · geometric circles and
half-moons · no outlines no shadows · chunky grotesque headlines ·
rounded white tiles · pill buttons · poster-like scrolling.

## Tokens

```css
:root {
  /* Band hex values were not published on the source page — set them
     from the source customizer at review, never guess. The bands are
     named colours: dark — tomato, green, cobalt, ink (cream text);
     light — mustard, pink, orange, cream (ink text). */
  --color-bg: TBD;
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;
  --font-display: TBD;
  --font-body: TBD;
  --radius-sm: 12px;
  --radius-md: 18px;
  --radius-lg: 28px;
  --radius-xl: 40px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — heavy, slightly quirky grotesque; source page names no font | — | — |
| Body | TBD — source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: one full-bleed solid colour band; a rounded white tile holds
  the headline; one or two giant shapes (circle, half-moon) peek out of
  a corner, clipped by the band edge.
- Headline style: heavy grotesque, large and tight, big but capped at
  13ch (Thai 16ch); never shrunk, never stretched edge to edge.
- Subhead: body font in the ink or cream text colour that passes 4.5:1
  on the band.
- Buttons: pills in a clashing block colour, borderless.
- What the hero leads with: the band — one solid colour, one giant
  shape, one poster headline.

## Sections

- Bands: each section gets one solid background from the 8 band colours
  (4 dark + 4 light); never repeat a hue in neighbouring sections.
  Dark bands are tomato, green, cobalt, ink with cream text; light bands
  are mustard, pink, orange, cream with ink text. Two dark bands touch
  only when one of them is ink.
- Shapes: 1–2 giant solid shapes per band (circle, half-moon,
  quarter-round or triangle), clipped by the section edge; shapes stay
  behind tiles or in empty band corners, never under text.
- Tiles: rounded at 28px (radius lg), borderless, white or solid-colour;
  a small tile never gets a second decorative shape or a third
  block-colour fill (icon circles, badges and buttons don't count).
- Buttons everywhere: pill buttons in a block colour; no outlines, no
  shadows.
- Cards: 28px radius, borderless, on the band colour; separation comes
  from the contrast between colour fields, not from borders or shadows.

## Do / Don't

- Do: give each section one solid background from the 8 band colours and
  never repeat a hue in neighbouring sections; pair every block with an
  ink or cream text colour that passes 4.5:1 (mustard stat numerals at
  3rem or larger on green are the one large-text exception); use 1–2
  giant solid shapes per band, clipped by the section edge; keep tiles
  rounded at 28px and borderless.
- Don't: don't put text directly over a giant shape; don't put two
  adjacent sections in the same colour, or let two non-ink dark bands
  touch; don't give a small tile a second decorative shape or a third
  block-colour fill; don't shrink headlines or stretch them edge to
  edge — the hero stays big but capped at 13ch (Thai 16ch).

## Motion

- Scroll: poster-like scrolling — one full-bleed colour band per
  section, so the page reads as a stack of poster boards.
- Reveals: none specified — the bands are present on load, not animated
  in.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## On mobile

Each screen gets one dominant block (tomato header, mustard featured
card) and stays cream underneath for legibility. List icons become solid
coloured squircles; the floating tab bar is an ink pill with a mustard
circle behind the active icon.

## Best for / avoid

- Best for: restaurants, food delivery and FMCG brands; campaign and
  launch landing pages; consumer apps with a youthful audience; event,
  festival and ticketing sites.
- Avoid for: dense enterprise tools where colour must encode data;
  luxury and wellness brands that need calm; long-form reading pages.

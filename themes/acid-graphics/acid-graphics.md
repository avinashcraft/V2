# Acid Graphics — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(display font name, remaining palette hex values) is marked TBD and must
be set at review. Photo `acid-graphics.jpg` — supplied by Avinash.

---
name: Acid Graphics
slug: acid-graphics
source: "Reference: https://uilingo.dev/styles/acid-graphics/ (UI Lingo), inspired by"
photo: acid-graphics.jpg
genre: loud-dark
---

# Acid Graphics

Late-80s/90s rave flyers seen through a 2020s "neo-acid" lens: a pure
black ground, one toxic neon green, liquid-chrome lettering with a
metallic horizon line, and decoration that looks bent through a lens —
bulging fisheye grids, spiky starbursts and molten chrome blobs. Type is
wide and heavy, labels are monospace like a club line-up. It is darker
and more technical than Y2K and louder than cyberpunk: chrome and acid
green do all the talking. Built for music, festivals, fashion drops and
creative studios. NOT banking, health or government, NOT text-heavy
documentation, NOT brands that need warmth or softness.

Design keywords (say these words to ask for this style): liquid chrome
type · neon acid green on black · warped fisheye grid · spiky starburst ·
molten chrome blobs · wide heavy display font · monospace line-up labels ·
rave flyer.

## Tokens

```css
:root {
  /* Ground, neon and warning colours are as stated by the source.
     Remaining palette hex values were not published on the source page —
     set them from the source customizer at review, never guess. */
  --color-bg: #050505;
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: #3CFF2E;
  --color-warning: #F4FF3A;
  --chrome-gradient: white → steel → dark horizon line → white;
  --font-display: TBD;
  --font-body: TBD;
  --font-mono: "Space Mono", monospace;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-xl: 28px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — wide heavy display font, source page names none | — | — |
| Body | TBD — source page names no font | — | — |
| Labels / mono | Space Mono | Free (OFL, Google Fonts) | fonts.google.com |
| Thai labels | Bai Jamjuree | Free (OFL, Google Fonts) | fonts.google.com |

Note: Thai labels use Bai Jamjuree because Space Mono has no Thai
glyphs. Rule: if any font above is PAID, the agent must tell the user
first that it is not free, name the free alternative from
`references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: pure black ground, one huge liquid-chrome headline, acid green
  reserved for a single accent (date, CTA or starburst), a warped
  fisheye grid bending behind everything.
- Headline style: wide heavy display type in liquid chrome (white →
  steel → dark horizon line → white); chrome is for display sizes only,
  never body text.
- Subhead: body font, muted light on black, short and direct.
- Buttons: primary in acid green #3CFF2E on black; secondary buttons in
  chrome gradient.
- What the hero leads with: the chrome headline — bent light on black.

## Sections

- Events / line-ups: monospace uppercase labels, dates and metadata
  like a club line-up; starbursts mark the headliners.
- Media / streaming: chrome KPI numbers, molten chrome blobs as
  section markers, fisheye grid as the background.
- Fashion drops: one chrome headline per screen, acid green for the
  active state only, no pastel anywhere.
- Buttons everywhere: acid green primary, chrome secondary. Hover:
  glow strengthens on the primary; chrome brightens on the secondary.
- Cards: near-black panels on the #050505 ground, small radii (6–18px),
  thin chrome or green edge. Never blur panels into glass.

## How to build it

- Keep the ground near-black (#050505) and let #3CFF2E acid green be
  the single neon.
- Use a chrome gradient (white → steel → dark horizon line → white) on
  display type, KPI numbers and secondary buttons.
- Warp the background grid like a fisheye lens rather than a flat
  perspective floor.
- Use monospace uppercase for labels, dates and metadata.
- Yellow #F4FF3A only for the warning state — never as a second accent.

## Do

- Keep the ground near-black (#050505) and let #3CFF2E acid green be
  the single neon.
- Use a chrome gradient (white → steel → dark horizon line → white) on
  display type, KPI numbers and secondary buttons.
- Warp the background grid like a fisheye lens rather than a flat
  perspective floor.
- Use monospace uppercase for labels, dates and metadata.
- Yellow #F4FF3A only for warning state; Thai labels in Bai Jamjuree —
  Space Mono has no Thai glyphs.

## Don't

- No pastel or rainbow palettes.
- Don't add a sunset horizon grid (that is retro-futurism / vaporwave).
- Don't blur panels into glass.
- Don't use chrome for body text — display sizes only.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: the warped grid and the chrome are the visual, not
  entrances.
- Reveals: none specified — no entrance animation on the hero.
- Glow: keep glow for the primary button and the active tab; drop the
  glow on lists.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## On mobile

- Keep pure black, one chrome headline per screen and neon green for the
  active state only.
- The warped grid becomes a static background image; drop the glow on
  lists and keep it for the primary button and the active tab.

## Best for / avoid

- Best for: music, festival and club event sites; streaming, radio and
  culture media; fashion drops and merch; creative studios and type
  foundries.
- Avoid for: banking, health or government; text-heavy documentation;
  brands that need warmth or softness.

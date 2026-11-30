# Spatial UI (visionOS) — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `spatial-ui-visionos.jpg` is still missing — Avinash will supply
it.

---
name: Spatial UI (visionOS)
slug: spatial-ui-visionos
source: "Reference: https://uilingo.dev/styles/spatial-ui-visionos/ (UI Lingo), inspired by"
photo: spatial-ui-visionos.jpg (MISSING — to be added)
genre: spatial-glass
---

# Spatial UI (visionOS)

Content lives in a few neutral grey glass windows that float in front of
a real place — a landscape, a room — instead of sitting on a flat page.
The windows have very large corners, a soft specular rim instead of a
border, and deep blurred shadows that sell the distance. Controls are
capsules. Tab bars and toolbars are "ornaments" that hover just outside
the window edge, and a grabber bar sits under each window. Hover is a
gentle gaze glow, not a colour change. Built for travel and destination
showcases, immersive media and 3D product pages, spatial and AR app
concepts, and premium launches that want an Apple-grade feel. NOT for
dense data tools, long tables, low-end Android devices, or brands with no
strong photography or scenery.

Design keywords (say these words to ask for this style): floating glass
windows · real environment backdrop · huge rounded corners · capsule
buttons · detached ornaments · window grabber bar · gaze hover glow ·
neutral grey glass · depth shadows.

## Tokens

```css
:root {
  /* Exact hex values were not published on the source page — set them
     at review, never guess. */
  --color-bg: TBD;
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;
  --font-display: TBD;
  --font-body: TBD;
  --window-glass: rgba(36, 40, 50, 0.5);
  --window-radius: 36–48px;
  --ornament-gap: 12–24px;
  --radius-sm: 14px;
  --radius-md: 22px;
  --radius-lg: 32px;
  --radius-xl: 44px;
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

- Layout: a real scene (photo or painted landscape) behind everything;
  one large neutral grey glass window floats in front of it with the
  headline and the actions inside.
- Headline style: display font, set calmly inside the window — the scene
  and the depth do the talking, not the type.
- Subhead: body font, muted, inside the same window.
- Buttons: full capsules. Hover: a gentle gaze glow, never a colour
  change.
- What the hero leads with: the place — the window floats over a real
  environment, and the depth shadow sells the distance.

## Sections

- Windows: 36–48px corners, neutral grey glass rgba(36,40,50,.5), a top
  specular rim instead of a hard 1px outline, deep blurred shadows, a
  grabber bar under each window.
- Ornaments: tab bars and toolbars float as separate ornaments 12–24px
  outside the window edge, never glued to it.
- Buttons everywhere: full capsules. Hover: gaze glow only.
- Cards: glass windows, never colourful gradient blobs as the backdrop —
  that is Glassmorphism, not this style. Never stack more than two glass
  layers, never tint the glass with brand colour.

## Motion

- Scroll: not specified by the source — set at review. Motion here is
  depth, not entrances: windows float, ornaments hover, the scene stays
  still behind them.
- Reveals: none specified — no entrance animation on the hero.
- Hover: gaze glow — a gentle light on hover, never a colour swap.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.
- Performance: heavy blur is costly — keep blur to the windows and the
  ornaments; avoid on low-end devices.

## Mobile

- Treat the phone screen as one window over the scene.
- List groups become 28px glass platters.
- The tab bar is a floating capsule ornament.
- Blur drops to 20px on the tab bar and the featured card only.

## Best for / avoid

- Best for: travel, hotels and destination showcases; immersive media
  and 3D product pages; spatial / AR app concepts and pitch demos;
  premium launches that want an Apple-grade feel.
- Avoid for: dense data tools and long tables; low-end Android devices
  (heavy blur); brands with no strong photography or scenery.

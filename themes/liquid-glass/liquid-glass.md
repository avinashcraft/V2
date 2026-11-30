# Liquid Glass — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `liquid-glass.jpg` — supplied by Avinash.

---
name: Liquid Glass
slug: liquid-glass
source: "Reference: https://uilingo.dev/styles/liquid-glass/ (UI Lingo), inspired by"
photo: liquid-glass.jpg
genre: premium-glass
---

# Liquid Glass

Apple's 2025 material: controls are slabs of clear, thick glass, not
frosted sheets. Each panel carries a bright specular rim that catches
light on the top-left and bottom-right, a lens-like glow along its inner
edge, and a glossy sheen across the top. Controls float as capsules away
from the screen edges over full-bleed, vivid imagery — the picture is the
colour and the glass stays almost colourless. Built for premium consumer
apps over live content. NOT a dense admin table, NOT a long reading page,
NOT a brand without strong imagery behind the glass.

Design keywords (say these words to ask for this style): clear thick
glass · specular rim highlight · lens edge glow · floating capsule
controls · full-bleed vivid imagery · glass tab bar droplet · continuous
corners · tinted glass primary button.

## Tokens

```css
:root {
  /* Glass values are as stated by the source. Exact hex values for the
     palette were not published on the source page — set them from the
     source customizer at review, never guess. */
  --color-bg: TBD;
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;
  --glass-clear: rgba(255, 255, 255, 0.35–0.55);
  --glass-list: rgba(255, 255, 255, 0.70);
  --glass-cta-tint: blue-to-teal tinted glass;
  --glass-rim: 1px bright rim, brighter at top-left;
  --font-display: TBD;
  --font-body: TBD;
  --radius-sm: 14px;
  --radius-md: 20px;
  --radius-lg: 28px;
  --radius-xl: 38px;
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

- Layout: full-bleed vivid image under everything; glass capsule controls
  floating 12–16px away from the screen edges; headline and actions sit
  on a glass slab, never directly on the busy image.
- Headline style: set in the display font over the glass slab; the image
  behind does the colour work, the glass stays almost colourless.
- Subhead: body font, muted, on the same slab.
- Buttons: primary = tinted blue-to-teal glass capsule; secondary =
  clear glass capsule. Hover: rim brightens, no dark drop shadow.
- What the hero leads with: the image — one vivid, full-bleed scene.

## Sections

- Travel / booking: destination photography full-bleed, glass cards
  floating over it, highlighted plan/CTA in blue-to-teal tinted glass.
- Media / camera: glass tab bar as a capsule 16px above the bottom edge,
  active tab as a brighter glass droplet.
- Lists: near-opaque glass (white 70%) for readability and speed.
- Buttons everywhere: tinted blue glass reserved for the main CTA only;
  repeated card/plan actions use clear glass.
- Cards: continuous corners (14/20/28/38px scale), 1px bright rim plus
  soft inner edge glow, glossy top sheen. Never hard square corners,
  never a heavy dark drop shadow, never glass stacked on glass more than
  two levels deep.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: this style is about the material, not entrances.
- Reveals: none specified — no entrance animation on the hero.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.
- Performance: limit live blur to the tab bar, app bar buttons and one
  hero card; blur plus layered shadows are costly on low-end devices.

## Best for / avoid

- Best for: travel, hotel and booking apps over destination photography;
  media players and camera/photo apps; premium consumer apps that follow
  iOS/visionOS conventions; maps, weather and widgets over live content.
- Avoid for: dense admin tables and long reading pages; low-end Android
  and old browsers; brands without strong imagery to sit behind the
  glass.

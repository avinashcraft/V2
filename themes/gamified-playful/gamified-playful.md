# Gamified Playful — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `gamified-playful.jpg` — supplied by Avinash.

---
name: Gamified Playful
slug: gamified-playful
source: "Reference: https://uilingo.dev/styles/gamified-playful/ (UI Lingo), inspired by"
photo: gamified-playful.jpg
genre: playful-game
---

# Gamified Playful

A gamified style that turns every task into a level. Buttons and cards
are chunky rounded tiles with a solid darker bottom edge that squashes
flat when pressed; progress is a thick pill XP bar with a glossy stripe;
the home screen is a winding path of round lesson nodes with a mascot
cheering beside it; and the header shows streak, gems and hearts. Type
is heavy, rounded and upper-case for actions. The canvas is white with
light-grey 2px borders and a few loud flat colours — green, sky blue,
orange, gold — so it stays clean enough to use every day. Built for
motivation: learning, habits, onboarding. NOT for banking, legal or
medical records, NOT for enterprise admin or data-heavy tools, and NOT
for luxury or premium brands.

Design keywords (say these words to ask for this style): chunky 3D
buttons · solid bottom edge · bright green · streak flame · XP progress
bar · lesson path nodes · mascot · gems & hearts · heavy rounded type.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess.
     The source notes its recipes may hard-code decorative colours, so a
     palette change can apply only in part. */
  --color-bg: #FFFFFF;        /* white canvas */
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;        /* bright green, the brand colour */
  --border: 2px #E5E5E5;
  --game-colours: green, blue, orange, gold, purple, red; /* the six only */
  --button-edge: 4px solid darker shade; /* 0 4px 0, collapses on press */
  --font-display: TBD;        /* heavy, rounded */
  --font-body: TBD;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 18px;
  --radius-xl: 24px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — heavy, rounded; source page names no font | — | — |
| Body | TBD — source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a HUD row on top (course flag as the green brand tile, streak
  flame, gems, hearts), a unit banner, then the winding path of round
  lesson nodes with the mascot beside it.
- Headline style: heavy rounded type, upper-case for actions; the
  headline is a level name, not a marketing line.
- Subhead: body font, muted; states the current unit and what is next.
- Buttons: chunky rounded tiles with a solid 4px darker bottom edge;
  press collapses the edge flat. Hover: not specified — the press is the
  interaction. Labels are upper-case, 800-weight (Latin only).
- What the hero leads with: progress — the XP bar, the streak count and
  the completed nodes are always visible, never hidden behind menus.

## Sections

- Lesson path: a zig-zag path of round nodes, completed nodes marked,
  mascot cheering beside the path.
- XP bar: a thick pill with a glossy stripe; shown constantly, on every
  screen.
- Rewards: streak flame, gems and hearts live in the header HUD, always
  visible.
- Buttons everywhere: chunky with the 4px bottom edge, collapsing on
  press. Never use blurry soft shadows or gradients on buttons.
- Cards: white surface, 2px #E5E5E5 border, 14–18px radius, same 4px
  bottom edge as buttons.
- Colour rule: only the six game colours (green, blue, orange, gold,
  purple, red). No pinks, teals or pastels. Never use thin or condensed
  fonts.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: the press squash and the path are the motion.
- Press: every button and card squashes flat on press as its 4px bottom
  edge collapses — this is the style's signature interaction and it is
  cheap, so it stays on mobile too.
- Reveals: none specified — progress and path are visible by default.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: language and skill-learning apps; habit, fitness and wellness
  trackers; onboarding and quiz flows that need motivation; kids and teen
  products.
- Avoid for: banking, legal or medical records; enterprise admin and
  data-heavy tools; luxury and premium brands.

## On mobile

- Mobile is the main stage: HUD row, unit banner, then the zig-zag path
  of round lesson nodes with the mascot.
- Buttons keep the 4px bottom edge and drop it on press — it feels good
  under the thumb.

## V2 note

- This style deliberately uses upper-case 800-weight button labels. V2's
  general typography rules flag heavy upper-case labels elsewhere — here
  the heavy upper-case label IS the style, so it is kept, not fixed.

# Dimensional Layering — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact palette hex values) is marked TBD and must be set at
review. Photo `dimensional-layering.jpg` — supplied by Avinash.

---
name: Dimensional Layering
slug: dimensional-layering
source: "Reference: https://uilingo.dev/styles/dimensional-layering/ (UI Lingo), inspired by"
photo: dimensional-layering.jpg
genre: clean-depth
---

# Dimensional Layering

Hierarchy built out of depth. Every surface sits on a defined elevation
— canvas, then card, then floating, then overlay — and the important
cards show the sheets stacked beneath them as offset, slightly narrower
tinted layers peeking out from behind. Hero visuals are overlapping
cards rather than one flat screenshot, and hover tilts a card in
perspective so the stack feels physical. Colours stay clean and
confident; the depth does the talking. Built for fintech, SaaS and
product pages that show overlapping UI. NOT a dense table, NOT a flat
editorial or brutalist brand.

Design keywords (say these words to ask for this style): offset card
stacks · peeking sheets underneath · clear elevation scale · overlapping
cards · perspective tilt on hover · layered soft shadows · z-depth
hierarchy · crisp white cards on cool canvas.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess. */
  --color-bg: TBD;
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;
  --font-display: TBD;
  --font-body: TBD;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-xl: 26px;
  --elevation-canvas: 0;
  --elevation-card: z1;
  --elevation-floating: z2;
  --elevation-overlay: z3;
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

- Layout: overlapping cards instead of one flat screenshot — a hero
  cluster of cards offset by 40–80px so the depth is obvious, with 1–2
  tinted sheets peeking 4px and 8px from behind, inset 4px/8px per side.
- Headline style: clean confident display type beside or above the card
  cluster; the depth, not decoration, carries the hero.
- Subhead: body font, muted, one or two lines.
- Buttons: one raised primary on the floating elevation, one flat
  secondary on the card elevation.
- What the hero leads with: the stack — overlapping cards you can almost
  pick up.

## Sections

- Fintech / wallet: the primary balance card carries the full stack;
  list rows sit flat on one raised card.
- SaaS metrics: a few hero metrics on floating cards; stats, rows,
  inputs and tables stay flat with no sheets.
- Pricing: the highlighted plan gets 2 sheets; other pricing and
  testimonial cards get 1 sheet each.
- Onboarding: steps stack as cards, one elevation per step.
- Buttons everywhere: primary raised (floating), secondary on card level.
  Hover: card tilts in perspective (see Motion).
- Cards: crisp white cards on a cool canvas, layered soft shadows, offset
  tinted sheets behind the important ones. Depth comes from shadow and
  offset — never blur or transparency.

## How to build it

- Define 4 elevations and use them consistently: canvas, card (z1),
  floating (z2), overlay (z3).
- Budget the stacks: 2 sheets on the hero cluster, feature
  illustrations, highlighted plan, CTA and alt-section sheets; 1 sheet
  on other pricing and testimonial cards; none on stats, rows, inputs
  and tables.
- Show 1–2 offset sheets peeking 4px and 8px, inset 4px/8px per side.
- Overlap hero cards by 40–80px so depth is obvious.
- Light always comes from the top — except small solid graphic tiles,
  which use a 4px 4px 0 offset shadow.

## Do

- Define 4 elevations and use them consistently: canvas, card (z1),
  floating (z2), overlay (z3).
- Show 1–2 offset sheets peeking 4px and 8px, inset 4px/8px per side.
- Overlap hero cards by 40–80px so depth is obvious.
- Budget stacks as above — 2 sheets where it matters, 1 where it
  supports, none where it would add noise.
- Tilt at most 4–6° with perspective(900px) on hover.

## Don't

- Don't give every element a stack — flat rows keep the hierarchy
  readable.
- Don't use blur or transparency for depth; use shadow and offset.
- Don't mix shadow directions — light always comes from the top, except
  small solid graphic tiles (4px 4px 0).
- Don't tilt text-heavy cards or form fields.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: the depth is the motion language, not entrances.
- Reveals: none specified — no entrance animation on the hero.
- Hover: card tilts at most 4–6° with perspective(900px). Never tilt
  text-heavy cards or form fields.
- Press (mobile): the card sinks 2px and its sheets shorten.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.
- Performance: avoid tilting every card in 3D on low-power devices.

## On mobile

- Keep the stacked sheets for the featured card and the primary balance
  card only; list rows sit flat on one raised card.
- Replace hover tilt with a press state that sinks the card 2px and
  shortens its sheets, and lift the active tab icon onto a small raised
  tile.

## Best for / avoid

- Best for: fintech, banking and card/wallet products; SaaS dashboards
  with a few hero metrics; product marketing pages that show overlapping
  UI; onboarding flows that stack steps as cards.
- Avoid for: dense tables with dozens of rows (stacks add noise); flat,
  editorial or brutalist brands; low-power devices if every card tilts
  in 3D.

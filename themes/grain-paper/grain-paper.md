# Grain Paper — DRAFT

Status: DRAFT. Written fresh in V2's own words from The Design Cards
style page — no text or code copied from the source. Values below come
only from what the source page states; anything the page did not publish
(font names, exact hex values, radii) is marked TBD and must be set at
review. Photo `grain-paper.jpg` — supplied by Avinash.

---
name: Grain Paper
slug: grain-paper
source: "Reference: https://www.thedesign.cards/styles/grain-paper (The Design Cards), inspired by"
photo: grain-paper.jpg
genre: editorial-paper
---

# Grain Paper

A warm, tactile surface built from fine noise texture over off-white —
it feels like paper or canvas rather than a screen. Quiet, crafted,
human. Structure comes first: a grid you can feel even when you cannot
see it, every block landing where the eye already expected it. Type
carries the page: one family, a strict scale, no decorative detours,
hierarchy doing the talking. Colour is used with intent: a single accent
doing the work of five, and restraint is what makes it land. Built for
craft, publishing and studio brands, and for slower, editorial-paced
browsing. NOT a loud or fast-scrolling style, and NOT a page that needs
many colours or heavy decoration.

Design keywords (say these words to ask for this style): grain paper ·
fine noise texture · off-white canvas · tactile surface · warm sans or
slab · hairline borders · airy paper margins · single accent · quiet
crafted human.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess. */
  --color-bg: TBD;            /* off-white, paper */
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;        /* one accent only, doing the work of five */
  --texture: fine noise grain over off-white;
  --border: hairline only;    /* texture carries the surface */
  --font-display: TBD;        /* warm sans or slab, moderate weight */
  --font-body: TBD;           /* same family as display — one family */
  --radius-card: TBD;         /* not published on the source page */
  --radius-button: TBD;       /* not published on the source page */
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — warm sans or slab, moderate weight; source page names no font | — | — |
| Body | TBD — same family as display; one family, strict scale | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: airy, paper-like margins; one headline, one subhead, one
  action — the grid places every block where the eye expects it.
- Headline style: warm sans or slab, moderate weight, ink on the grain
  ground; the single accent appears at most once, on the one word or
  element that matters.
- Subhead: same family, smaller, muted.
- Buttons: primary = solid accent fill; secondary = hairline outline.
  Hover: fill deepens one step; no shadow, no gradient — the texture is
  the decoration.
- What the hero leads with: the surface — the quiet grain and the
  confident headline.

## Sections

- Editorial sections: wide margins, generous white space, one idea per
  section; hierarchy does the talking, not decoration.
- Work / case list: hairline rules between items, texture carrying the
  surface, no card borders.
- Buttons everywhere: solid accent primary, hairline secondary.
- Cards: off-white surface on the grain ground, hairline border only,
  no shadow. Never add a second accent, a gradient or a glow — the
  single accent is the whole colour story.

## Motion

- Scroll: not specified by the source — set at review. Keep motion slow
  and minimal: this style is editorial-paced, not animated.
- Reveals: none specified — content is visible by default.
- Hover: not specified by the source — set at review.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: craft, publishing and studio brands; anywhere digital work
  should feel tactile; slower, editorial-paced browsing experiences.
- Avoid for: loud or fast-scrolling pages; pages that need many colours,
  heavy decoration or dashboard density.

## When to use it

- Craft, publishing, and studio brands.
- Anywhere digital work should feel tactile.
- Slower, editorial-paced browsing experiences.

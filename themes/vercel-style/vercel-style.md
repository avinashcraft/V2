# Vercel Style — DRAFT

Status: DRAFT. Written fresh in V2's own words from The Design Cards
style page — no text or code copied from the source. Values below come
only from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `vercel-style.jpg` is still missing — Avinash will supply it.

---
name: Vercel Style
slug: vercel-style
source: "Reference: https://www.thedesign.cards/styles/vercel-style (The Design Cards), inspired by"
photo: vercel-style.jpg (MISSING — to be added)
genre: minimal-mono
---

# Vercel Style

Monochrome taken to its logical end: true black, true white, and colour
reserved almost entirely for state. Confidence expressed as the refusal
to decorate. Structure comes first: a grid you can feel even when you
cannot see it, every block landing where the eye already expected it.
Type carries the page: one family, a strict scale, no decorative
detours, hierarchy doing the talking. Colour is used with intent: a
single accent doing the work of five, and restraint is what makes it
land. Built for infrastructure and platform products, for brands whose
logo is already a strong geometric mark, and for teams who want zero
visual debt. NOT a warm, playful or colourful style, and NOT a page
that needs decoration to feel finished.

Design keywords (say these words to ask for this style): vercel style ·
true black true white · monochrome · colour only for state · Geist-like
grotesk · tight display · mono for code · refusal to decorate · zero
visual debt.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess.
     True black and true white are the ground; colour is reserved for
     state (success, warning, danger) only. */
  --color-bg: TBD;            /* true black (dark) / true white (light) */
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;        /* colour for state only */
  --border: 1px white at 12–15%;
  --font-display: TBD;        /* Geist-like grotesk, tight display */
  --font-body: TBD;           /* same grotesk family — one family */
  --font-mono: TBD;           /* mono for code */
  --radius-card: 6–8px;
  --radius-button: 6–8px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — Geist-like grotesk, tight display; source page names no font (Geist itself is Vercel's own font — check its licence before use) | — | — |
| Body | TBD — same grotesk family; one family, strict scale | — | — |
| Mono | TBD — mono for code | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: strict vertical rhythm, wide section gaps; one headline, one
  subhead, one or two actions — the grid places every block where the
  eye expects it.
- Headline style: tight grotesk display, monochrome; colour appears
  nowhere in the headline.
- Subhead: same family, smaller, muted.
- Buttons: primary = solid white (on black) or solid black (on white);
  secondary = 1px white at 12–15% outline. Hover: fill inverts; no
  shadow, no gradient, no glow.
- What the hero leads with: the statement — one short, confident line,
  undecorated.

## Sections

- Product / feature sections: wide gaps, strict rhythm, hairline
  borders at 1px white 12–15%; 6–8px radius on cards and buttons.
- Code blocks: mono type on the surface, no syntax-colour rainbow —
  colour stays reserved for state.
- Buttons everywhere: solid monochrome primary, hairline secondary.
- Cards: monochrome surface, 1px white 12–15% border, 6–8px radius, no
  shadow. Never add a decorative gradient, a glow or a second accent —
  the refusal to decorate is the style.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal and precise: this style is confident and still, not animated.
- Reveals: none specified — content is visible by default.
- Hover: buttons invert; no other hover effect is specified.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: infrastructure and platform products; brands whose logo is
  already a strong geometric mark; teams who want zero visual debt.
- Avoid for: warm, playful or colourful brands; pages that need
  decoration, illustration or many colours to feel finished.

## When to use it

- Infrastructure and platform products.
- Brands whose logo is already a strong geometric mark.
- Teams who want zero visual debt.

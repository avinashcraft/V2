# Theme template (local authoring template — do NOT upload to the repo)

Copy this file to `themes/<slug>/<slug>.md` and fill every field from the
reference photo or link. Nothing here is final until Avinash reviews it.
All values must be exact — the agent uses them as written, never guesses.

---
name: <Name>
slug: <slug>
source: <reference URL or "supplied photo">
photo: <slug>.jpg
genre: <e.g. bold-dark / modern-minimal / editorial>
---

# <Name>

One paragraph: what this style is, in plain words. What it feels like,
what it is for, what it is NOT.

Atmosphere: <mood, density, design philosophy in one line — e.g. "quiet,
dense, technical" — from the Stitch DESIGN.md format>

## Tokens

```css
:root {
  --color-bg: #000000;
  --color-surface: #141414;
  --color-ink: #FFFFFF;
  --color-muted: #9F9F9F;
  --color-accent: #E5383B;
  --font-display: "Anton", sans-serif;
  --font-body: "Inter", sans-serif;
  --radius-card: 16px;
  --radius-button: 999px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Anton | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Inter | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

Typography hierarchy (from the Stitch DESIGN.md format):

| Level | Size | Weight | Line-height | Use |
|-------|------|--------|-------------|-----|
| Display | <e.g. clamp(3rem, 7vw, 5.75rem)> | <400> | <1.04> | <hero headline> |
| H1 | <size> | <weight> | <lh> | <page title> |
| H2 | <size> | <weight> | <lh> | <section title> |
| Body | <size, min 16px> | <400> | <1.5–1.7> | <prose> |
| Small | <size> | <weight> | <lh> | <labels, meta> |

## Hero

- Layout: <e.g. left-aligned headline, avatar right / centred headline>
- Headline style: <size, weight, colour, accent word colour>
- Subhead: <size, colour>
- Buttons: <primary label + style, secondary label + style>
- What the hero leads with: <the one thing a visitor remembers>

## Sections

- <Section 1>: <layout, what it shows>
- <Section 2>: <layout, what it shows>
- Buttons everywhere: <primary / secondary / hover state>
- Cards: <radius, background, border, shadow>

## Components

Buttons, cards, inputs and navigation WITH STATES — default, hover,
focus, disabled — in the theme's own tokens (from the Stitch DESIGN.md
format). A component spec without states is incomplete.

- Primary button: <default / hover / focus / disabled>
- Secondary button: <default / hover / focus / disabled>
- Input: <default / focus / error>
- Navigation: <default / hover / active>
- Card: <default / hover>

## Motion

- Scroll: <e.g. Lenis + GSAP ScrollTrigger — stacking cards>
- Reveals: <e.g. fade-rise on scroll, no reveal on hero>
- Source: <e.g. Lenis (MIT) + GSAP ScrollTrigger (GSAP Standard License, free)>
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: <the hover recipe: what changes, on which elements>
- Scroll: <the scroll recipe: what the scroll does>
- Motion: <the motion recipe, if separate from scroll>
- <any other separable part>: <its recipe>

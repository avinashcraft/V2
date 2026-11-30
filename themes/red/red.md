# Red — DRAFT (example values, not final)

Status: DRAFT. All values below are EXAMPLES to show the structure — they
are not locked. Replace them with the real values from Avinash's reference
photo/link at review time. Photo `red.jpg` — supplied by Avinash.

---
name: Red
slug: red
source: TBD — Avinash's reference photo/link
photo: red.jpg
genre: bold-dark
---

# Red

A bold, dark style with one strong red. Black background, white headline,
a single red accent doing all the shouting. Built for pages that must feel
confident and direct, not soft. Not a light editorial page, not a
multi-colour gradient look.

## Tokens

```css
:root {
  --color-bg: #0B0B0B;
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

## Hero

- Layout: left-aligned headline, one red accent word, subhead below,
  two buttons underneath.
- Headline style: Anton, uppercase, white, accent word in #E5383B.
- Subhead: Inter 16px, #9F9F9F.
- Buttons: primary red pill (#E5383B, white text), secondary outlined pill
  (white border, white text). Hover: primary darkens slightly, secondary
  fills white with black text.
- What the hero leads with: the headline — one short, direct promise.

## Sections

- Work: dark cards (#141414, 16px radius) in a grid, one red tag per card.
- Services: two-column list, red number per item.
- CTA: one centred card, red button, white headline.
- Buttons everywhere: red pill primary, outlined pill secondary.
- Cards: 16px radius, #141414 background, no border, soft shadow.

## Motion

- Scroll: Lenis + GSAP ScrollTrigger — smooth scroll, fade-rise reveals.
- Reveals: sections rise once on entry; hero is visible by default, no
  entrance animation on the headline.
- Source: Lenis (MIT) + GSAP ScrollTrigger (GSAP Standard License, free
  since April 2025).
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

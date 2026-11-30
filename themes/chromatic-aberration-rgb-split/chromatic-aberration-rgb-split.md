# Chromatic Aberration / RGB Split — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names beyond the named Thai face) is marked TBD and must be set
at review. Photo `chromatic-aberration-rgb-split.jpg` — supplied by Avinash.

---
name: Chromatic Aberration / RGB Split
slug: chromatic-aberration-rgb-split
source: "Reference: https://uilingo.dev/styles/chromatic-aberration-rgb-split/ (UI Lingo), inspired by"
photo: chromatic-aberration-rgb-split.jpg
genre: dark-glitch
---

# Chromatic Aberration / RGB Split

A fake lens or signal that cannot focus all colours at once: the content
is a monochrome white-on-black signal, and every headline, icon, card
edge and button carries a hard red ghost to the left and a cyan ghost to
the right. CRT scanlines run over the page, horizontal slice glitches
tear the hero now and then, and labels read like channel diagnostics in
a mono. Shapes are square and flat, with no neon bloom — the colour
lives only in the misregistered channels. NOT long reading, NOT forms
people must fill accurately, NOT for users sensitive to flicker or
motion, NOT healthcare, finance or anything needing calm trust.

Design keywords (say these words to ask for this style): RGB split ·
red/cyan ghosting · chromatic aberration · scanlines · slice glitch ·
misaligned channels · dark base · condensed uppercase (Latin) · signal
error.

## Tokens

```css
:root {
  --color-bg: #07070B;
  --color-surface: #07070B;
  --color-ink: #F4F4F8;
  --color-muted: TBD;
  --color-accent: #FF2E55;
  --color-ghost-red: #FF2E55;
  --color-ghost-cyan: #00E5FF;
  /* Ghosts: red to the left, cyan to the right. Offset ±0.045em on
     display type (about 5–7px), ±2px on smaller headings, icons and
     boxes. Hard-edged ghosts only — no soft neon glow, no blur. The
     base stays strictly monochrome so the split is the only colour. */
  --font-display: TBD;
  --font-body: TBD;
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display (Latin) | TBD — condensed uppercase; source page names no Latin font | — | — |
| Labels / diagnostics | TBD — monospace; source page names no Latin font | — | — |
| Labels / buttons (Thai) | Bai Jamjuree, no tracking, no uppercase | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: dark monochrome ground, scanlines over everything, a hero
  headline with the red/cyan split, slice glitches tearing the hero
  from time to time.
- Headline style: condensed uppercase, monochrome, with a hard red
  ghost to the left and cyan ghost to the right at ±0.045em.
- Subhead: mono labels reading like channel diagnostics, no split on
  body text.
- Buttons: square, flat, monochrome with split edges; no glow, no blur.
- What the hero leads with: the misregistration — the split itself is
  the visual.

## Sections

- Cards: square, flat, monochrome edges carrying the same red-left /
  cyan-right ghost at ±2px.
- Icons and numbers: split like the headings; body text is never split.
- Scanlines: a CRT scanline layer runs over the page; on small screens
  its opacity drops.
- Buttons everywhere: square, flat, split edges; hover keeps the ghosts
  hard-edged.
- Cards: 0px radius, flat monochrome, split edges, no shadow, no glow.

## Do / Don't

- Do: keep the base strictly monochrome (`#07070B` / `#F4F4F8`) so the
  split is the only colour; offset ghosts ±0.045em on display type
  (about 5–7px) and ±2px on smaller headings, icons and boxes — red
  `#FF2E55` left, cyan `#00E5FF` right; run the glitch briefly (no more
  than 8% of a 4–6s loop) and only under `prefers-reduced-motion:
  no-preference`.
- Don't: don't split body text — only headings, numbers, icons and
  edges; no soft neon glow or blur — ghosts are hard-edged; don't
  animate continuously or flash faster than 3 times a second.

## Motion

- Scroll: not specified by the source — set at review. Motion here is
  the glitch, not scroll theatre.
- Reveals: none specified — no entrance animation on the hero.
- Glitch: horizontal slice glitches tear the hero now and then, briefly
  (≤ 8% of a 4–6s loop), only when the user has no reduced-motion
  preference; never faster than 3 flashes a second.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no glitch, no
  animation when set.

## On mobile

Keep the split on headings, icons and the active tab only; drop the
full-screen scanline overlay opacity on small screens and never run the
slice glitch on scrolling lists.

## Best for / avoid

- Best for: game launches, esports and streaming overlays; music
  releases, festivals and nightlife; film/series teasers and trailers;
  hacker-themed events and creative portfolios.
- Avoid for: long reading, forms people must fill accurately; users
  sensitive to flicker or motion; healthcare, finance and anything
  needing calm trust.

# Kinetic Brutalism — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the display and label fonts
set on 2026-11-27 at Avinash's order from the ui-ux-pro-max
typography search — the source page did not publish them, and no
decided value is presented as source-published. The muted tone is
still TBD. Photo `kinetic-brutalism.jpg` — supplied by Avinash.

---
name: Kinetic Brutalism
slug: kinetic-brutalism
source: "Reference: https://uilingo.dev/styles/kinetic-brutalism/ (UI Lingo), inspired by"
photo: kinetic-brutalism.jpg
genre: brutalist-motion
---

# Kinetic Brutalism

Brutalism's thick black rules, square boxes and anti-decoration stance,
put in motion. Headlines are giant condensed uppercase that fill the
width, ticker marquees scroll under the nav and through the page, and
states change with hard cuts — whole panels invert black and concrete
instead of fading. Only two colours exist: one acid yellow-green and one
signal orange. Motion is linear and stepped, never eased or bouncy, and
it switches off entirely for reduced motion. NOT a healthcare or finance
page, NOT long-form reading, NOT anything that needs calm trust.

Design keywords (say these words to ask for this style): huge condensed
caps · scrolling ticker marquee · acid yellow-green accent · hard-cut
inversions · thick black rules · square everything · monospace labels ·
stepped animation.

## Tokens

```css
:root {
  --color-bg: #F0F0EB;
  --color-surface: #F0F0EB;
  --color-ink: #000000;
  --color-muted: TBD;
  --color-accent: #D9FF00;
  --color-signal: #FF3B00;
  /* Acid is for fills behind black text only — never acid text on a
     light background. Orange is fill only, with black text, never text
     on concrete. */
  --font-display: 'Barlow Condensed', sans-serif;
  --font-body: 'Barlow', sans-serif;
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display (Latin) | Barlow Condensed 700, condensed grotesque | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body / labels (Latin) | Barlow 400 (body), JetBrains Mono 500 (labels) | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Display (Thai) | Kanit 800, no uppercase, line-height ≥ 1.3 | Free (OFL, Google Fonts) | fonts.google.com |
| Labels (Thai) | IBM Plex Sans Thai (mono has no Thai) | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: poster headline filling the full width, thick black rules
  dividing the page, a ticker marquee scrolling under the nav.
- Headline style: condensed grotesque, `clamp(4.5rem, 13.5vw, 11.5rem)`,
  uppercase, line-height 0.84, black on concrete or on an acid fill.
- Subhead: monospace labels, black, in short hard-cut blocks.
- Buttons: square, thick black border, acid fill behind black text;
  hover inverts the whole panel black ↔ concrete.
- What the hero leads with: scale and speed — the giant headline and
  the moving ticker.

## Sections

- Panels: whole sections invert black ↔ `#F0F0EB` on hover and between
  sections; no fades, only hard cuts.
- Marquees: constant-speed ticker bands under the nav and through the
  page, 20–40s loop.
- Cards: square boxes, thick black rules, no rounding, no soft shadow,
  no gradient.
- Buttons everywhere: square, black border, acid or orange fill with
  black text; hover inverts the panel.
- Cards: 0px radius, thick black border, flat fill, no shadow.

## Do / Don't

- Do: set the poster headline at `clamp(4.5rem, 13.5vw, 11.5rem)`,
  uppercase, line-height 0.84; use linear or `steps()` timing; run
  marquees at a constant 20–40s loop; invert whole panels on hover and
  between sections; keep acid `#D9FF00` for fills behind black text only.
- Don't: no rounded corners, no soft shadows, no gradients; no eased,
  springy or bouncy motion; no acid text on light backgrounds; never
  animate without a `prefers-reduced-motion` fallback; no orange
  `#FF3B00` as text on concrete — fill only, with black text.

## Motion

- Scroll: ticker marquees scroll at constant speed; sections change by
  hard-cut inversion, not by fading in.
- Reveals: none — content arrives by hard cut, never by fade or rise.
- Timing: linear or `steps()` only; marquees loop at a constant 20–40s.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — motion switches off
  entirely; the page must work as a static brutalist layout.

## On mobile

Keep one ticker band under the app bar and a black tab bar with an acid
active block. Invert list rows on press instead of animating them; stop
the marquee entirely when reduced motion is on, and run no more than one
loop per screen on low-end phones.

## Best for / avoid

- Best for: esports, game launches and tournaments; music, streetwear
  and drop-culture sites; event and festival promos; agency and
  creative-dev portfolios.
- Avoid for: healthcare, finance or anything needing calm trust;
  long-form reading; users sensitive to motion (keep a static fallback).

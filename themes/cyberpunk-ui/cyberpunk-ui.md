# Cyberpunk UI — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values for magenta and cyan) is marked TBD and
must be set at review. Photo `cyberpunk-ui.jpg` — supplied by Avinash.

---
name: Cyberpunk UI
slug: cyberpunk-ui
source: "Reference: https://uilingo.dev/styles/cyberpunk-ui/ (UI Lingo), inspired by"
photo: cyberpunk-ui.jpg
genre: neon-dark
---

# Cyberpunk UI

A loud, aggressive look borrowed from neon-soaked sci-fi cities and
their games. A near-black base carries one screaming acid yellow, a
hot magenta and an electric cyan. Panels and buttons never round their
corners — every corner is cut at 45 degrees. Headlines run wide and
uppercase with an RGB-split glitch, like a screen misfiring, and small
mono labels read like terminal output. Scanlines and hazard stripes add
the grit. Built for game launchers, esports, hacker events, music nights
and streetwear drops. NOT for healthcare, banking, long reading, or
anyone who needs calm and safety.

Design keywords (say these words to ask for this style): neon yellow on
black · hot magenta accent · chamfered cut corners · glitch RGB split ·
terminal mono labels · scanlines · hazard stripes · uppercase wide
headlines.

## Tokens

```css
:root {
  /* Only #FCEE0A yellow was published on the source page. Magenta and
     cyan hex values were not published — set them at review, never
     guess. */
  --color-bg: TBD;
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: #FCEE0A;
  --color-accent-2: TBD;
  --color-accent-3: TBD;
  --font-display: TBD;
  --font-body: TBD;
  --font-mono: TBD;
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
  --chamfer: 12–18px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — source page names no font | — | — |
| Body | TBD — source page names no font | — | — |
| Mono labels | TBD — source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: near-black full-bleed scene, one huge uppercase headline with
  an RGB-split glitch, mono terminal labels above it, one yellow action.
- Headline style: wide, uppercase, display font; glitch offset of at
  most 2–3px, on the headline only.
- Subhead: body font, muted; a mono label line (for example `//`
  prefixed, `>` prefixed, or a `[01]` code) sets the terminal tone.
- Buttons: yellow #FCEE0A fill, black text, chamfered corners — no
  rounded corners, no pill buttons. Hover: glitch flicker on the button.
- What the hero leads with: the yellow — one action and the key numbers,
  nothing else in that colour.

## Sections

- Game / event sections: chamfered panels (12–18px cuts on one or two
  diagonal corners), scanline texture, hazard-stripe dividers used
  sparingly.
- Stats: key numbers in #FCEE0A yellow; labels in mono with `//`, `>`
  or `[01]` prefixes.
- Buttons everywhere: yellow primary, chamfered; secondary actions stay
  dark with a yellow edge. Magenta and yellow never fight on the same
  element.
- Cards: 0px radius, cut corners, no soft pastel gradients, no frosted
  blur, no grey drop shadows — neon glows are fine.

## Motion

- Scroll: not specified by the source — set at review.
- Reveals: not specified — glitch is a headline and hover effect, never
  a scroll entrance.
- Glitch: headlines and hover states only, offset at most 2–3px. Never
  glitch body text, never animate it constantly.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Mobile

- Keep chamfers on cards and the main button only (12px).
- Drop scanlines to a static 4% overlay.
- Tab bar becomes a black strip with a yellow active block.
- Glitch only on the screen title.

## Best for / avoid

- Best for: game launchers, store pages and esports; hacker events,
  CTFs and game jams; music and club nights and streetwear drops; crypto
  and web3 communities.
- Avoid for: healthcare, banking and anything that must feel calm and
  safe; long-form reading; older or low-vision audiences (glitch and
  neon fatigue).

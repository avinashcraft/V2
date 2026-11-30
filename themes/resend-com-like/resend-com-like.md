# Resend-like — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the fonts and the ink set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published. The ink #EDEDED is
the theme's own light tone (mobile section: the active tab icon in
#EDEDED). The muted tone is still TBD.
Photo `resend-com-like.jpg` — supplied by Avinash.

---
name: Resend-like
slug: resend-com-like
source: "Reference: https://uilingo.dev/styles/resend-com-like/ (UI Lingo), inspired by"
photo: resend-com-like.jpg
genre: dark-literary
---

# Resend-like

A quiet, literary look for developer products. The canvas is pure black
and every surface is one of a few near-identical dark greys, so cards are
told apart by faint glowing hairlines rather than by fill. Headlines are
large and set in a regular-weight serif, never bold, while body copy is a
plain neutral sans at a comfortable measure. Calls to action are tiny
fully rounded pills, the only light fill on the page. Sections are tall
and spaced like the paragraphs of an essay, one idea each, so the page
feels crafted and unhurried rather than busy.

Design keywords (say these words to ask for this style): pure black
canvas · large regular-weight serif headline · plain sans body · tiny
pill button · glowing hairline divider · near-identical dark greys · one
idea per section · code card in mono · essay-like vertical rhythm.

## Tokens

```css
:root {
  --color-bg: #000000;
  --color-surface: #0A0A0A;
  --color-surface-2: #101010;
  --color-surface-3: #161616;
  --color-ink: #EDEDED; /* the theme's own light tone (mobile section: the active tab icon in #EDEDED), set 2026-11-27. */
  --color-muted: TBD;
  --color-accent: none; /* no bright accent in this style */
  --color-hairline: rgba(255, 255, 255, 0.08–0.16);
  --font-display: 'Cormorant Garamond', serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-xl: 20px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Cormorant Garamond 400, regular-weight serif, never bold | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Inter 400, plain neutral sans | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Mono (code card) | JetBrains Mono 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: centred head, 720px wide; one idea; tall vertical padding
  (96–176px); pure black canvas.
- Headline style: serif, weight 400, display clamp(3rem, 7vw, 5.75rem),
  line-height 1.04. Never bold or semibold, never italic serif as the
  main headline voice.
- Subhead: plain neutral sans, comfortable measure.
- Buttons: tiny pill — 32px tall, 0.875rem label, 14px side padding;
  the light pill is the only bright fill on the page.
- What the hero leads with: one large serif sentence, unhurried.

## Sections

- One idea per section, essay-like rhythm, 96–176px vertical padding.
- Surfaces step only #000 → #0A0A0A → #101010 → #161616: a step is
  felt, not seen. Edges are 1px hairlines at 8–16% white, with a faint
  glow only where a line is brightest.
- Code card in mono where code belongs.
- Buttons everywhere: tiny pill primary; nothing large, no thick
  borders, no drop shadows.
- Cards: near-identical dark greys, glowing top edge at most.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: this style is about the rhythm, not entrances.
- Reveals: none specified — no entrance animation on the hero.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: developer APIs and infrastructure products; open-source
  tools and SDK documentation home pages; calm, crafted launch pages
  for technical products; changelogs and long-form product
  announcements.
- Avoid for: colourful consumer or kids brands; dense admin tools that
  need many visible controls; retail pages that need loud, large buttons
  and promotions.

## Don't

- Don't set serif headlines bold or semibold, and don't use italic
  serif as the main headline voice.
- Don't add bright accent colours, coloured gradients, background blobs
  or spotlights.
- Don't use large buttons, thick borders or drop shadows.
- Don't pack sections into dense multi-column grids or logo walls.

## On mobile

- Keep the black canvas and the serif titles (2rem, weight 400) on
  every screen; lists are hairline-separated rows on #000, cards
  #0A0A0A with a glowing top edge, and the one light pill becomes full
  width only at the bottom of a form.
- The tab bar is solid #000 with a single hairline on top, muted icons
  and the active one in #EDEDED: no blur, no glow.

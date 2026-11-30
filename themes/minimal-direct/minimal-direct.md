# Minimal Direct — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published. The style has no
accent colour by design (one black pill is the only action).
Photo `minimal-direct.jpg` — supplied by Avinash.

---
name: Minimal Direct
slug: minimal-direct
source: "Reference: https://uilingo.dev/styles/minimal-direct/ (UI Lingo), inspired by"
photo: minimal-direct.jpg
genre: minimal-landing
---

# Minimal Direct

A landing pattern that trusts the product to speak for itself. There is
no hero image, no feature grid, no testimonials and no footer — just the
logo, one sentence set at a readable size in the middle of a calm,
warm-white screen, and one black pill button. Every other screen follows
the same rule: one clear task per view, generous whitespace, hairline
separators instead of boxes, and no decoration. The directness is the
brand. NOT a marketing site that must explain pricing or many features,
NOT a page for audiences that need lots of reassurance.

Design keywords (say these words to ask for this style): one screen
landing · one sentence · one button · no navigation · centred single
column · warm white background · black pill button · no decoration.

## Tokens

```css
:root {
  /* Palette set on 2026-11-27 at Avinash's order, from the ui-ux-pro-max
     colour search. The source page did not publish these hex values.
     The style has no accent colour by design. */
  --color-bg: #FFFBEB; /* warm white */
  --color-surface: TBD;
  --color-ink: #18181B; /* near-black, used for the single pill button */
  --color-muted: #78716C;
  --color-accent: none;
  --font-display: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --density: 1.2;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Inter 500, the single sentence | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Inter 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: one screen, 100vh, content optically centred in a single
  column. Logo, one sentence, one black pill button. No navigation, no
  hero image, nothing below the fold.
- Headline style: the single sentence, 2.25–3.75rem, weight 500, line
  length about 18 characters per em width (roughly 18ch). Readable size,
  not poster size — directness, not drama.
- Subhead: none — if the sentence needs a second sentence, the product
  is not ready for this pattern.
- Buttons: exactly one filled button per screen (black pill); everything
  else is a text link.
- What the hero leads with: the sentence — write it first, build the
  page around it.

## Sections

- There are no feature grids, logo strips or testimonials below the fold.
  Do not add them.
- Every screen after the hero does one thing: one clear task per view.
- Separation is by hairline rules, never by boxes or cards.
- Buttons everywhere: one filled black pill per screen; all other actions
  are text links.
- Cards: none — lists are hairline-separated rows on the background.

## Motion

- Scroll: not specified by the source — set at review. There is no
  below-the-fold content to reveal; keep motion out of the way.
- Reveals: none specified — the sentence and the button are visible by
  default.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: pre-launch and waitlist pages; AI and developer tools with a
  self-explanatory product; apps with one obvious action; personal sites
  and tiny utilities.
- Avoid for: products that must explain pricing or many features;
  SEO-heavy marketing sites; audiences that need lots of reassurance
  (banking, health).

## On mobile

- Each screen does one thing: a title, at most one short line of help,
  the content, and one full-width black pill at the bottom.
- Lists are hairline-separated rows on the background, not cards.
- The tab bar is text-light with a single dot marking the active tab.

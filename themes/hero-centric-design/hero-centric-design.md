# Hero-Centric Design — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published. The single filled CTA
is white, the theme's own named white; the photo carries the colour.
Photo `hero-centric-design.jpg` — supplied by Avinash.

---
name: Hero-Centric Design
slug: hero-centric-design
source: "Reference: https://uilingo.dev/styles/hero-centric-design/ (UI Lingo), inspired by"
photo: hero-centric-design.jpg
genre: hero-landing
---

# Hero-Centric Design

A landing pattern where the first viewport does almost all the selling.
A full-bleed photograph or illustrated scene fills the screen edge to
edge, a transparent nav floats on top, and a huge white headline (7–9rem
on desktop) sits over a dark scrim with exactly one dominant call to
action. The sections after the hero are deliberately lean — three
postcards, one quote, one closing banner that repeats the scene — so
nothing competes with the opening moment. Built for travel, hotels and
destinations, product launches with one hero visual, real-estate and
architecture showcases, and event and campaign pages. NOT for
feature-heavy B2B tools that must explain a lot, pages where speed on
slow mobile data matters most, or dashboards and utility apps.

Design keywords (say these words to ask for this style): full-bleed hero
image · giant headline over photo · one dominant CTA · transparent
overlay nav · dark scrim for legibility · scroll cue · lean sections
below the fold · bookend image banner.

## Tokens

```css
:root {
  /* Palette set on 2026-11-27 at Avinash's order, from the ui-ux-pro-max
     colour search. The source page did not publish these hex values.
     The photo carries the colour; the scrim is 35-70% dark. */
  --color-bg: #000000;
  --color-surface: TBD;
  --color-ink: #FAFAFA;
  --color-muted: TBD;
  --color-accent: #FFFFFF;
  --font-display: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  --hero-height: 100vh;
  --hero-headline: 7–9rem;
  --hero-scrim: 35–70%;
  --hero-image-max: 250 KB;
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 22px;
  --radius-xl: 32px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Playfair Display 700 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Inter 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: 100vh, image edge to edge, transparent overlay nav floating
  on top, headline over a dark scrim, one filled CTA, a scroll cue at
  the bottom.
- Headline style: huge white headline, 7–9rem on desktop, over a 35–70%
  dark scrim — never white text on a bright image without a scrim.
- Subhead: one short line under the headline, white, over the same
  scrim.
- Buttons: exactly one filled CTA; the second action is demoted to a
  text link. No product screenshot, no form, no carousel inside the
  hero.
- What the hero leads with: the scene — one full-bleed image does the
  selling, and the headline names the promise.

## Sections

- After the hero: keep sections to 3–4 only — three postcards, one
  quote, one closing banner that repeats the hero scene (a bookend
  image banner).
- Postcards: lean cards reusing the hero imagery with a bottom scrim.
- Closing banner: the hero scene returns as the final image, so the
  page opens and closes on the same moment.
- Buttons everywhere: one filled CTA per section at most; secondary
  actions stay text links.
- Cards: lean postcard cards, 8–32px radius scale, image-led — no long
  feature grids, no pricing tables, no FAQs after the hero.

## Motion

- Scroll: not specified by the source — set at review. The scroll cue
  is the only motion cue the hero needs.
- Reveals: none specified — the hero is visible by default; sections
  below stay lean and quiet.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.
- Performance: serve the hero image responsive and compressed
  (AVIF/WebP, under 250 KB); ship a smaller compressed image for
  phones.

## Mobile

- The first screen becomes a full-height scene card with the headline
  at the bottom and one full-width CTA.
- Featured cards and onboarding reuse the same image with a bottom
  scrim; everything else is plain and light.
- Ship a smaller, compressed image for phones.

## Best for / avoid

- Best for: travel, hotels and destinations; product launches with one
  hero visual; real-estate and architecture showcases; event and
  campaign pages.
- Avoid for: feature-heavy B2B tools that must explain a lot; pages
  where speed on slow mobile data matters most; dashboards and utility
  apps.

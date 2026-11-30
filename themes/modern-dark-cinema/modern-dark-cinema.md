# Modern Dark Cinema — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published.
Photo `modern-dark-cinema.jpg` — supplied by Avinash.

---
name: Modern Dark Cinema
slug: modern-dark-cinema
source: "Reference: https://uilingo.dev/styles/modern-dark-cinema/ (UI Lingo), inspired by"
photo: modern-dark-cinema.jpg
genre: cinematic-dark
---

# Modern Dark Cinema

Every screen is treated like a streaming billboard. One large widescreen
image per view carries all the colour — teal-and-orange grading, glowing
horizons — and that colour bleeds outward as soft ambient light onto the
near-black page, the way a television lights a dark room. Headlines are
tall condensed capitals in the manner of film posters, metadata is set
like a billing block, panels are barely-there smoked glass, and a fine
film grain sits over everything. The interface stays quiet so the
pictures can be loud. Built for streaming, film and music platforms,
game launches, premieres and photo portfolios. NOT for form-heavy admin
tools, products with no strong imagery, or bright friendly family brands.

Design keywords (say these words to ask for this style): full-bleed key
art · ambient light bleed · teal & orange grading · film grain ·
condensed poster capitals · letterboxed widescreen · smoked glass panels
· white "Play" button · billing-block metadata · red tag bar.

## Tokens

```css
:root {
  /* Palette set on 2026-11-27 at Avinash's order, from the ui-ux-pro-max
     colour search. The source page did not publish these hex values.
     Image grading only, never UI text: teal #0891B2, orange #EA580C.
     The play button is white #FFFFFF. */
  --color-bg: #0F0F23;
  --color-surface: TBD;
  --color-ink: #F8FAFC;
  --color-muted: #94A3B8;
  --color-accent: #EF4444;
  --font-display: 'Barlow Condensed', sans-serif;
  --font-body: 'Barlow', sans-serif;
  --panel-smoked-glass: rgba(255, 255, 255, 0.055);
  --panel-edge: 1px rgba(255, 255, 255, 0.11);
  --panel-blur: 14px;
  --panel-radius: 10px;
  --glow-blur: 40–60px;
  --glow-opacity: 50–70%;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 10px;
  --radius-xl: 14px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Barlow Condensed 600 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Barlow 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: one full-bleed key-art image owns the screen; a tall condensed
  capital headline sits over it; a white "Play" button is the single
  action.
- Headline style: tall condensed capitals, tight leading of 0.95–1.05
  for Latin text (Thai headings 1.3).
- Subhead: billing-block metadata — small, tracked, set like film
  credits.
- Buttons: white "Play" button as the primary action; everything else
  stays quiet.
- What the hero leads with: the picture — one big image per view owns
  the colour, and the glow is drawn from that image.

## Sections

- Rows / rails: poster cards with the title over the art; ambient glow
  behind each card, blurred 40–60px at 50–70% opacity.
- Detail panels: near-black smoked glass — rgba(255,255,255,.055) fill,
  1px rgba(255,255,255,.11) edge, 14px blur, 10px radius.
- Red tag bar: the one small red marker for tags and labels.
- Buttons everywhere: white primary, quiet secondary. No saturated UI
  colour that competes with the imagery; no flat pure #000 with no
  light — the room needs its ambient glow.
- Cards: small radii (4–14px scale), no rounded bubbly type, no big
  radii.

## Motion

- Scroll: not specified by the source — set at review. Keep it quiet:
  this style is about the image and the light, not entrances.
- Reveals: none specified — no entrance animation on the hero.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.
- Grain: fine film grain over everything; drop it on low-end devices.

## Mobile

- Open on a full-width poster card with the title over the art.
- Keep ambient glow to one blurred layer behind that card.
- Solid black tab bar with a white active icon.
- Drop grain on low-end devices.

## Best for / avoid

- Best for: streaming, film and music platforms; game launches and
  trailers; event, festival and premiere pages; photography and video
  portfolios.
- Avoid for: form-heavy admin tools; products with no strong imagery;
  bright, friendly family brands.

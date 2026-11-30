# Bold Typography (Poster) — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `bold-typography-poster.jpg` — supplied by Avinash.

---
name: Bold Typography (Poster)
slug: bold-typography-poster
source: "Reference: https://uilingo.dev/styles/bold-typography-poster/ (UI Lingo), inspired by"
photo: bold-typography-poster.jpg
genre: poster-type
---

# Bold Typography (Poster)

The page is a wall of letterpress posters. Headlines are set in an
ultra-condensed black display face at 10–12vw, uppercase and stacked
tight so one or two words fill the screen. Contrast is broadsheet-stark:
black ink on grey newsprint, whole sections flipped to black, and one
highlighter yellow for tape labels and the call to action. Imagery is
nearly absent — numbers, rules and words do the work. Components are
blunt rectangles with heavy rules rather than outlined cards. Built for
campaign, launch and event pages, music and festival promotions, bold
personal sites and portfolios, and manifestos. NOT for data-heavy
products, calm healthcare, finance or luxury contexts, or long reading
where giant type becomes noise.

Design keywords (say these words to ask for this style): one huge word
per screen · ultra-condensed display · uppercase stacked headlines ·
black on newsprint · highlighter yellow · tape labels · heavy black rules
· no imagery.

## Tokens

```css
:root {
  /* Exact hex values were not published on the source page — set them
     at review, never guess. */
  --color-bg: TBD;
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;
  --font-display: TBD;
  --font-body: TBD;
  --headline-size: 10–12vw;
  --headline-leading-latin: 0.84–0.9;
  --rule-thick: 6–10px;
  --rule-slide: 10px;
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display (Latin) | TBD — source page names no font | — | — |
| Display (Thai) | Kanit 900 — stated on the source page | Free (OFL, Google Fonts) | fonts.google.com |
| Body | TBD — source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: one giant word per screen — the headline fills 80–100% of the
  width, lines broken by meaning, 1–3 words per line.
- Headline style: ultra-condensed black display, uppercase, 10–12vw,
  line-height 0.84–0.9 for Latin (Thai display Kanit 900 at 1.15, Thai
  h2/h3 at 1.3, never uppercase).
- Subhead: small plain text under the giant word; numbers and rules do
  the supporting work.
- Buttons: the call to action in highlighter yellow — the only place
  yellow is spent besides tape labels.
- What the hero leads with: the word itself — type is the image.

## Sections

- Separation: 6–10px black rules between sections, or the whole section
  flipped to black.
- Stats: big numbers set like type, yellow only on the marker band, the
  stats slab and the leading chart bar.
- Labels: black tape labels; yellow only for labels and the primary
  action.
- Buttons everywhere: blunt rectangles, yellow primary, black secondary.
- Cards: there are no outlined cards — blunt rectangles with heavy
  rules. No photos, no illustrations, no icon grids (a ruled type-only
  grid and halftone dot fields are the only exceptions). No rounded
  corners, no soft shadows, never more than one giant headline per
  screen.

## Motion

- Scroll: not specified by the source — set at review. This style is
  static by nature: the type does the work, motion does not.
- Reveals: none — in slides, square corners, no shadows, no fades.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Mobile

- One giant word per screen still works on phones: titles at 3–4rem
  uppercase condensed.
- The featured card becomes a black poster with yellow type.
- The tab bar is a black strip with a yellow active block.

## Slides

- Each slide is a poster sheet: newsprint ground under a 10px black top
  rule, one giant uppercase condensed headline, blunt black rules
  between rows, black tape labels, and highlighter yellow only for the
  marker band, the stats slab and the leading chart bar. Square corners,
  no shadows, no fades.

## Best for / avoid

- Best for: campaign, launch and event pages; music, festival and sports
  promotions; bold personal sites and portfolios; manifestos and brand
  statements.
- Avoid for: data-heavy products that need dense hierarchy; calm
  healthcare, finance or luxury contexts; long reading where giant type
  becomes noise.

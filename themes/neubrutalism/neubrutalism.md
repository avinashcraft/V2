# Neubrutalism — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published. The mint 4th bright
is still TBD. Photo `neubrutalism.jpg` — supplied by Avinash.

---
name: Neubrutalism
slug: neubrutalism
source: "Reference: https://uilingo.dev/styles/neubrutalism/ (UI Lingo), inspired by"
photo: neubrutalism.jpg
genre: playful-brutalist
---

# Neubrutalism

Brutalism's honesty — visible structure, no gradients, no blur — with
saturated pastel-to-primary colour, chunky type and playful sticker-like
components added. Every surface has a 2–4px black border and a solid
shadow offset down-right with zero blur, so buttons look like physical
tiles you can press. NOT a luxury or premium brand, NOT banking or
healthcare that needs calm trust, NOT a dense enterprise data tool.

Design keywords (say these words to ask for this style): thick black
borders · hard offset shadow · zero blur · flat saturated colour ·
sticker UI · press-down buttons · chunky type · playful rebellion.

## Tokens

```css
:root {
  /* Palette set on 2026-11-27 at Avinash's order, from the ui-ux-pro-max
     colour search. The source page did not publish these hex values.
     The brights rotate: yellow #F59E0B, pink #EC4899, blue #2563EB.
     A mint 4th bright is still TBD. */
  --color-bg: #FFFBEB;
  --color-surface: #FFFFFF;
  --color-ink: #0F172A;
  --color-muted: #334155;
  --color-accent: #EC4899;
  --border-container: 3px solid black;
  --border-inline: 2px solid black;
  --font-display: 'Lexend Mega', sans-serif;
  --font-body: 'Public Sans', sans-serif;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 18px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Lexend Mega 800, chunky type | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Public Sans 400 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Titles (slides / print) | Archivo 800, with a yellow highlighter band | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: flat saturated colour ground, one loud flat colour leading,
  chunky headline with a yellow highlighter band, sticker cards below.
- Headline style: chunky, heavy, black on a flat bright; the yellow
  highlighter band carries the key words.
- Subhead: body font, black, on a flat pastel or cream ground.
- Buttons: sticker tiles — thick black border, hard down-right shadow;
  press pushes the tile down (shadow → 0).
- What the hero leads with: the sticker — one loud colour, one chunky
  headline, one pressable tile.

## Sections

- Cards: 14px radius and never beyond 18px (the xl token), except pills
  and avatars; 3px black outline on containers, 2px on small inline
  items; one down-right shadow direction, zero blur.
- Colours: black paired with 3–4 flat brights; pastel fills cycle
  yellow / pink / blue / mint in print.
- Buttons everywhere: press-down tiles — the press animates the shadow,
  not the colour.
- Cards: 14px radius, 3px black border, solid zero-blur offset shadow.

## Do / Don't

- Do: use 3px for containers and 2px for small inline items, with one
  down-right shadow direction; pair black with 3–4 flat brights;
  animate the shadow, not the colour, on press.
- Don't: no gradients, no blur, no soft drop shadows; cards at 14px and
  never beyond 18px except pills and avatars; no thin hairline borders.

## Motion

- Scroll: not specified by the source — set at review. Motion here is
  the press, not scroll theatre.
- Reveals: none specified — slides and pages carry no transitions.
- Press: the shadow shrinks to 0 while the tile moves down; the colour
  never changes on press.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## On mobile

Keep the 3px outlines but drop shadows to 3px on small cards; the
floating tab bar becomes a bordered sticker. Press states (shadow → 0)
feel great under the thumb.

## In slides

Each slide is an outlined sticker sheet on the dotted cream ground:
every block on it (agenda rows, list cards, stat tiles, chart panel,
quote card) keeps the 3px black outline and hard down-right shadow at
slide scale, one loud flat colour leads each slide, and the title and
closing headlines carry the yellow highlighter band. No blur, gradients
or transitions.

## In print

Print as sticker sheets on the cream ground: a 3px black outline frame
on every sheet, Archivo 800 titles with the yellow highlighter band,
every block (key figures, panels, chart, bill-to boxes, certificate) a
3px-outlined sticker with a solid zero-blur offset block that prints as
a black fill, pastel fills cycling yellow / pink / blue / mint, a yellow
table head and total band. No dot grid behind text.

## Best for / avoid

- Best for: startup and indie product launches; creator tools and
  portfolios; developer blogs and newsletters; Gen-Z facing apps.
- Avoid for: luxury or premium brands; banking and healthcare that need
  calm trust; dense enterprise data tools.

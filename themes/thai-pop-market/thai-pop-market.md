# Thai Pop Market — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(exact hex values) is marked TBD and must be set at review. Photo
`thai-pop-market.jpg` is still missing — Avinash will supply it.

---
name: Thai Pop Market
slug: thai-pop-market
source: "Reference: https://uilingo.dev/styles/thai-pop-market/ (UI Lingo), inspired by"
photo: thai-pop-market.jpg (MISSING — to be added)
genre: market-pop
---

# Thai Pop Market

A style borrowed from the stalls of Bangkok's street and night markets:
fluorescent card signs hand-lettered in marker, candy-striped awnings,
plastic baskets and stools in hot pink, lime and orange, and die-cut
stickers slapped on everything. Headlines are marker script, prices hang
on swing tags, cards wear striped awning tops, badges are tilted
stickers with a white die-cut edge, and the background is a faint
plastic-basket lattice. It is loud, cheerful and very local, but it sits
on a warm white so menus and carts stay readable. Built for street food,
markets and fun local brands. NOT for luxury hospitality or fine dining,
NOT for banking, insurance or healthcare, and NOT for enterprise or B2B
dashboards that need calm.

Design keywords (say these words to ask for this style): hot pink lime
orange · marker hand-lettering · fluoro card signs · striped awning ·
price swing tags · die-cut stickers · plastic basket lattice ·
night-market energy.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess.
     The source notes its recipes may hard-code decorative colours, so a
     palette change can apply only in part. */
  --color-bg: TBD;            /* warm white */
  --color-surface: TBD;
  --color-ink: #1B1035;       /* ink on every neon fill, both modes */
  --color-muted: TBD;
  --color-accent: TBD;        /* hot pink */
  --fluoro: hot pink, lime, orange;
  --awning-stripes: pink / white, 28px stripes, scalloped edge;
  --font-display: "Sriracha", cursive; /* marker script, Thai */
  --font-body: TBD;           /* clean sans */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 22px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Sriracha (marker script, Thai) | TBD — verify at review | — |
| Body | TBD — clean sans; source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the home hero is a lime fluoro sign with tape on top, the
  striped awning band sits under the status bar, and prices hang on pink
  swing tags.
- Headline style: marker script on a fluoro pink, lime or orange card,
  slightly rotated, like a market sign.
- Subhead: clean sans body font on warm white — long text never goes in
  the marker script.
- Buttons: primary = fluoro card button with marker label; secondary =
  die-cut sticker with a white edge and soft lift. Hover: sticker lifts
  a little more; never a hard black offset shadow.
- What the hero leads with: the sign — one loud fluoro headline, taped
  on top.

## Sections

- Cards: striped awning tops (pink/white, 28px stripes, scalloped edge)
  on nav, cards and banners.
- Prices: hung on swing-tag shapes with a punched hole.
- Badges: tilted stickers with a white die-cut edge and soft lift, one or
  two per screen at most.
- Background: a faint plastic-basket lattice over warm white.
- Buttons everywhere: fluoro primary, sticker secondary.
- Cards: warm white surface, awning top, 12–16px radius. Never use muted,
  pastel or earthy palettes. Never add temple or elephant clip-art.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: the tilt and the tape are the energy, not entrances.
- Reveals: none specified — the hero sign is visible by default.
- Hover: stickers lift slightly; no other hover effect is specified.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: street food, delivery and restaurant apps; markets, pop-ups
  and festival campaigns; Thai snack, drink and FMCG brands with a fun
  voice; local marketplace and deals apps.
- Avoid for: luxury hospitality and fine dining; banking, insurance and
  healthcare; enterprise or B2B dashboards that need calm.

## On mobile

- The awning band sits under the status bar; the home hero is a lime
  fluoro sign with tape on top.
- List prices hang on pink swing tags; the floating tab bar is a dark
  pill with a neon-pink active sticker.
- Keep stickers to one or two per screen.

## In slides

- Each slide is a stall front on the basket-lattice ground: a striped
  scalloped awning hangs along the top of the title, section and closing
  slides.
- The title is a taped lime fluoro sign with the round HOT! sticker; the
  section break is a hot-pink sign with a lime swing-tag number.
- Prices and big numbers hang on swing tags; lists are white cards with
  coloured tape.
- Ink #1B1035 text on every neon fill in both modes; keep stickers to one
  or two per slide.

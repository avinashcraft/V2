# Lanna Craft — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(exact hex values) is marked TBD and must be set at review. Photo `lanna-craft.jpg` — supplied by Avinash.

---
name: Lanna Craft
slug: lanna-craft
source: "Reference: https://uilingo.dev/styles/lanna-craft/ (UI Lingo), inspired by"
photo: lanna-craft.jpg
genre: craft-editorial
---

# Lanna Craft

A style from the hand looms of Chiang Mai. The page is unbleached cotton
with a faint plain-weave texture, the main colour is mo hom indigo, and
lacquer red, teak brown and turmeric ochre appear only as woven threads.
Panels are finished like cloth: weft pin stripes on ordinary cards, a
full tin chok lozenge hem on alternate section bands, price cards, the
hero product frame, the CTA, featured cards and the footer, and a dashed
running stitch inside the outline. A sturdy calligraphic serif over a
soft humanist Thai sans keeps it slow and hand-made — never ceremonial,
never glossy. Built for slow living and handmade northern Thai brands.
NOT for fintech, developer tools or dense data products, NOT for
ceremonial or royal campaigns (those belong to Thai Modern Heritage),
and NOT for loud sales or street-market promotions.

Design keywords (say these words to ask for this style): mo hom indigo ·
tin chok hem band · woven stripe borders · running-stitch outline ·
lacquer red threads · unbleached cotton ground · lozenge diamond motif ·
hand-made calm.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess.
     The source notes its recipes may hard-code decorative colours, so a
     palette change can apply only in part. */
  --color-bg: TBD;            /* unbleached cotton ground */
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;        /* mo hom indigo, the one main action */
  --thread-red: TBD;          /* lacquer red, 1–3px threads only */
  --thread-teak: TBD;         /* teak brown, 1–3px threads only */
  --thread-ochre: TBD;        /* turmeric ochre, 1–3px threads only */
  --weave-alpha: teak 5.5%, indigo 4.5%, each layer at or below 6%;
  --hem: 22px tin chok lozenge hem;
  --pin-stripes: 8px weft pin stripes;
  --stitch-card: dashed, 13px 6px 6px;
  --stitch-hem: dashed, 28px 7px 7px under a hem;
  --stitch-button: dashed, 4px inside buttons;
  --font-display: TBD;        /* sturdy calligraphic serif */
  --font-body: TBD;           /* soft humanist Thai sans */
  --radius-sm: 3px;
  --radius-md: 5px;
  --radius-lg: 8px;
  --radius-xl: 12px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — sturdy calligraphic serif; source page names no screen font (its print section names Alegreya / Pridi for titles) | — | — |
| Body | TBD — soft humanist Thai sans; source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the hero product frame wears the full 22px tin chok lozenge
  hem; the ground is unbleached cotton with a faint plain-weave texture.
- Headline style: sturdy calligraphic serif, indigo, calm and slow.
- Subhead: soft humanist Thai sans, body line-height 1.7 or more.
- Buttons: indigo for the one main action, with a 4px dashed running
  stitch inside. Hover: stitch stays, fill deepens one step; no gloss,
  no blurred shadow.
- What the hero leads with: the cloth — the hemmed product frame on the
  cotton ground.

## Sections

- Section bands: alternate bands carry the full tin chok hem on their
  edges; ordinary cards get 8px weft pin stripes on their tops.
- Pin stripes also run under the nav and top bar and above the tab bar.
  Never put a hem or pin stripes behind body text.
- Price cards, textile art panels, the CTA and the footer all wear the
  full 22px hem.
- Running stitch: dashed, 13px 6px 6px inside cards, 28px 7px 7px under a
  hem, 4px inside buttons — the hand-made finish.
- Buttons everywhere: indigo primary with the stitch; secondary is a
  plain outline, no fill.
- Cards: cotton surface, pin stripes or stitch, 5–8px radius. Never fill
  large areas with lozenge pattern at full contrast — it vibrates.
  Never use pure white, glossy gradients or soft blurred shadows. Never
  set body text in a script or decorative Thai display face. Never use
  gold leaf, temple arches or Prajam Yam — that is Thai Modern Heritage.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal and slow: this style is calm, not animated.
- Reveals: none specified — the hero frame is visible by default.
- Hover: not specified by the source — set at review.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.
- Performance: drop the plain-weave texture on low-end devices — the
  flat cotton colour is enough.

## Best for / avoid

- Best for: spas, yoga studios and retreats in Northern Thailand;
  handmade textile, ceramic and coffee brands from Chiang Mai and Nan;
  community-based tourism, homestays and craft workshops; slow-living
  and wellness apps with a strong local identity.
- Avoid for: fintech, developer tools and dense data products;
  ceremonial or royal campaigns (use Thai Modern Heritage); loud sales
  and street-market promotions.

## On mobile

- Keep the weft pin stripes on the tab bar top edge and the full lozenge
  hem on the featured card and the onboarding textile panel.
- List rows use only the dashed running stitch.
- Drop the plain-weave texture on low-end devices.

## In print

- Print on plain unbleached cotton with no plain-weave texture behind
  text: a tin chok hem along the top edge of every sheet and weft pin
  stripes along the bottom, a dashed running stitch inset 10 mm.
- Titles in indigo Alegreya / Pridi, woven red ribbon labels, an indigo
  ikat cover panel hemmed top and bottom, an indigo table head and total
  band.
- On the Thai memo only the heading, the dotted rules and a hem in the
  top band change.

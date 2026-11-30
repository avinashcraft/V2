# Trust & Authority — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published.
Photo `trust-authority.jpg` is still missing — Avinash will supply it.

---
name: Trust & Authority
slug: trust-authority
source: "Reference: https://uilingo.dev/styles/trust-authority/ (UI Lingo), inspired by"
photo: trust-authority.jpg (MISSING — to be added)
genre: institutional
---

# Trust & Authority

A page that borrows the visual language of institutions — certificates,
banknotes, hospital signage. Deep navy carries the brand, a muted gold
is used only for seals, rules and guarantees, and headlines are set in a
sober text serif. Right after the hero comes a row of credential seals,
then a navy band of verified numbers with a faint guilloche
(security-paper) pattern. Corners are nearly square, borders are thin
and everything aligns; nothing bounces, glows or rotates. NOT a playful
consumer page, NOT a brand whose edge is being rebellious or new.

Design keywords (say these words to ask for this style): deep navy ·
accreditation seals · gold hairline rules · sober text serif · guilloche
pattern · verified numbers band · guarantee badge · square corners.

## Tokens

```css
:root {
  /* Palette set on 2026-11-27 at Avinash's order, from the ui-ux-pro-max
     colour search. The source page did not publish these hex values.
     The ink is the deep navy the theme names; gold is seals and rules
     only, never buttons, links or FAQ icons. */
  --color-bg: #FFFFFF; /* white paper */
  --color-surface: #FFFFFF;
  --color-ink: #1E3A5F; /* deep navy */
  --color-muted: #334155;
  --color-accent: #A16207; /* muted gold — seals, rules and guarantees only */
  --font-display: 'EB Garamond', serif;
  --font-body: 'Crimson Text', serif;
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 4px;
  --radius-xl: 6px;
  --density: 1.05;
  --border: 1px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | EB Garamond 500, sober text serif | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Crimson Text 400, sober text serif | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: sober serif headline on white paper, navy as the brand colour,
  gold hairline rules. Licences and certifications sit directly under
  the hero, before any features.
- Headline style: sober text serif in deep navy, with a short gold rule.
- Subhead: plain text naming the regulator or standard (for example HA,
  ISO 27799, PDPA) — no logos, no invented awards.
- Buttons: navy or white — gold is never used for buttons, links or FAQ
  icons.
- What the hero leads with: the institution's standing — its credentials,
  not its features.

## Sections

- Seals: a row of accreditation seals directly under the hero, then a
  navy band of verified numbers with a faint guilloche pattern.
- Gold allow-list: gold appears only on seals, rings, hairline rules and
  borders (section rules, testimonial top rules, nav underline,
  numbers-band borders) — never as fills, buttons, links or FAQ icons.
- No more than one accent colour besides gold.
- Buttons everywhere: navy or white. No gold buttons, no gold links.
- Cards: square-cornered white cards with navy edges, 2–4px radii, 1px
  borders throughout. No gradients, no glows, no emoji, no rotated
  elements.

## Motion

- Scroll: not specified by the source — set at review. Nothing bounces,
  glows or rotates in this style; keep any motion still and formal.
- Reveals: none specified — content is visible by default.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: telehealth, clinics and insurers; banks, brokers and payment
  providers; law, audit and consulting firms; government or regulated
  services that must look official.
- Avoid for: playful consumer or kids products; youth fashion and
  entertainment; brands whose edge is being rebellious or new.

## On mobile

- Keep a white app bar with a 1px rule.
- Show a licence number instead of ratings, and a row of 3 small seals
  on the onboarding screen.
- Lists stay square-cornered with 1px rules.
- Gold only for the verified tick and the guarantee line — never for
  buttons.

## Slides & print

- Slides read like an accredited institution's board deck: white paper
  slides under the navy strip with its gold hairline, navy serif
  headlines with the short gold rule, square-cornered white cards with
  navy edges, and two navy guilloche slides (section break and closing)
  framed by double gold rules. Gold stays on its allow-list (rules,
  rings, quote marks, seals); buttons and text links stay navy or white.
- Print on white paper with the navy strip and gold hairline across the
  top of each sheet, navy serif headings with the short gold rule,
  square-cornered panels with navy edges and tables with a 2px navy
  header rule. Gold is only rules, rings and the rosette seal on the
  certificate; nothing relies on shadows.

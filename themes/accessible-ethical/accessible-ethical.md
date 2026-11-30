# Accessible & Ethical — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published. The focus yellow
#FFDD00 was published by the source page; the rest is V2-decided.
Photo `accessible-ethical.jpg` — supplied by Avinash.

---
name: Accessible & Ethical
slug: accessible-ethical
source: "Reference: https://uilingo.dev/styles/accessible-ethical/ (UI Lingo), inspired by"
photo: accessible-ethical.jpg
genre: accessible-plain
---

# Accessible & Ethical

Legibility and honesty are the aesthetic. Text is near-black on pure
white at 7:1 contrast or better, body type starts at 18px in a
hyper-legible face, every link is underlined, and keyboard focus is a
loud yellow block with a black bar. Controls are big (52px and up),
labelled in plain words with icons as support, errors are marked with a
thick red side bar and text, and choices are presented with equal weight
— no pre-ticked boxes, no shaming opt-outs, no fake urgency. Built for
government and public-service forms, healthcare booking and results,
banking and insurance flows for older users, and any product with a
legal accessibility requirement. NOT for fashion or luxury brands that
sell mood over clarity, immersive games and art portfolios, or campaign
sites that must feel loud and trendy.

Design keywords (say these words to ask for this style): AAA contrast ·
yellow focus ring · underlined links · 18px body text · big tap targets
· red error bar · plain language · no dark patterns · square tags.

## Tokens

```css
:root {
  /* Palette set on 2026-11-27 at Avinash's order, from the ui-ux-pro-max
     colour search. The source page did not publish these hex values,
     except the focus yellow, which was published. */
  --color-bg: #FFFFFF;
  --color-surface: #FFFFFF;
  --color-ink: #020617;
  --color-muted: #334155;
  --color-accent: #0369A1;
  --color-error: #EF4444; /* error: thick red side bar plus text, never colour alone */
  --color-focus: #FFDD00;
  --font-display: 'Atkinson Hyperlegible', sans-serif;
  --font-body: 'Atkinson Hyperlegible', sans-serif;
  --text-contrast-min: 7:1;
  --body-size-min: 18px;
  --control-size-min: 52px;
  --focus-ring: 3px;
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 4px;
  --radius-xl: 6px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Atkinson Hyperlegible 700 | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Atkinson Hyperlegible 400, hyper-legible face | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: plain white page, near-black headline in the display font,
  one clear sentence of plain language, one big labelled action.
- Headline style: display font, near-black, contrast 7:1 or better;
  nothing decorative competes with the words.
- Subhead: body font at 18px minimum, plain words, no jargon.
- Buttons: at least 52px tall, labelled in plain words; accept and
  decline buttons get equal size and weight.
- What the hero leads with: clarity — the visitor understands what to
  do and what happens next before anything else.

## Sections

- Forms: every field labelled in plain words; never light-grey
  placeholder text used as a label; errors carry a thick red side bar
  plus text, never colour alone.
- Links: every link underlined; every icon paired with a text label.
- Choices: accept and decline buttons equal in size and weight; no
  pre-ticked consent boxes, no countdown timers, no confirm-shaming
  copy.
- Status: never conveyed by colour alone — always an icon and a word.
- Buttons everywhere: 52px minimum, plain-word labels, yellow #FFDD00
  focus block with a dark bar on every interactive element.
- Cards: square tags, tiny radii (2–6px scale), plain surfaces — the
  style is the honesty, not decoration.

## Motion

- Scroll: not specified by the source — set at review.
- Reveals: none — no motion that starts by itself.
- Focus: a 3px or thicker yellow (#FFDD00) block with a dark bar, shown
  on every interactive element, including for switch-access and keyboard
  users.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Mobile

- Keep 17–18px body text and 52px buttons.
- The tab bar always shows text labels and marks the active tab with a
  thick bar plus bold text, not colour alone.
- Focus rings stay on for switch-access and keyboard users.

## Best for / avoid

- Best for: government and public-service forms; healthcare booking,
  results and prescriptions; banking and insurance flows for older
  users; any product with a legal accessibility requirement.
- Avoid for: fashion or luxury brands that sell mood over clarity;
  immersive games and art portfolios; campaign sites that must feel loud
  and trendy.

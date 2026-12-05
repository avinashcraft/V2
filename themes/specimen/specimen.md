---
name: Specimen
slug: specimen
source: "Reference: theme library (MIT), inspired by"
photo: specimen.jpg
genre: editorial
---

# Specimen

Photo: theme library, MIT.

A foundry's material. Warm oat paper, warm near-black ink, Bodoni Moda 400 pinned at its highest optical size so the hairlines thin to a razor against the stems, a Geist body beneath it, square 1px rules and one ink-blue signal. It reads as hand-set and exact because all the contrast lives inside the letters, none in colour or depth. It is not a cream luxury page with a terracotta accent, and not a fashion masthead in bold Didone.

## Tokens

```css
:root {
  --color-paper: oklch(96.5% 0.016 82); --color-paper-2: oklch(93.5% 0.02 80); --color-paper-3: oklch(89% 0.024 78);
  --color-ink: oklch(17% 0.012 60); --color-ink-2: oklch(28% 0.014 60); --color-muted: oklch(49% 0.014 65);
  --color-rule: oklch(80% 0.018 75); --color-rule-2: oklch(66% 0.02 72);
  --color-accent: oklch(45% 0.18 262); --color-accent-ink: oklch(97% 0.012 82); --color-focus: oklch(50% 0.18 262);
  --color-guide: oklch(55% 0.16 262 / 0.5);
  --font-display: "Bodoni Moda", ui-serif, Georgia, serif; --font-body: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px;
  --shadow-card: none;
  --tracking-display: -0.02em; --display-weight: 400; --display-optical: 96;
}
```

The guide colour is the blue's second strength: a translucent hairline for a metric guide (cap height, x-height, baseline) drawn under a word, never a fill. The darker rule is for a control's track or a table's head.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Bodoni Moda | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Geist | Free (OFL, Google Fonts) | fonts.google.com |
| Mono | Geist Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a specimen book or poster hero. One word or line at poster size with guide hairlines at its real cap height, x-height and baseline, each named in the label style. A word set as a poster may run to 20vw.
- Headline style: Bodoni Moda 400, tight tracking, line-height 1.02, sentence case, roman. H1 and h2 take optical size 96, where the hairline nearly vanishes against the stem and that contrast is the graphic. An h3 lets the axis follow its size, since a razor hairline breaks at 25px.
- Subhead: Geist 400 at 17px, line-height 1.55. The plain sans under the Didone is the tension. Bodoni Moda italic stays inside running text or a sample, never a head.
- Buttons: an ink-filled rectangle with oat text beside a 1px ink-outlined one, both square, Geist 500, 48px tall.
- What the hero leads with: the letterform itself, set at its size, with its metrics drawn under it.

## Sections

- Statement with guides: one word or line at poster size with guide hairlines at its real cap height, x-height and baseline, each named in the label style.
- Rows as a waterfall: one line falling through sizes, each row its size in Geist Mono at left, hairlines between, every line cut to fit its row.
- Grid as a character set: hairline cells across twelve columns, one lead cell four wide holding a glyph at display size. The current cell fills ink.
- Comparison and price list: roman beside italic on the ink band, one passage each at reading size. The licence as a ruled table under the double rule, the price in Didone at display size.
- Buttons everywhere: ink-filled primary, ink-outlined secondary, both square. A range is a 1px darker-rule track with a square ink thumb. A toggle is two square cells inside one ink hairline, the pressed one paper with a 2px ink rule beneath.
- Cards: 1px hairlines on divisions, table rows and between cells. A 3px double rule heads the one table that matters, once a page. No depth: nothing lifts, nothing casts a shadow, nothing is rounded. A well is a paper step inside a hairline.

## Motion

- Scroll: none. Nothing moves except state.
- Reveals: none. No reveal, no loop, nothing on arrival.
- Hover: an underline thickens, a cell fills, a sample takes the size and weight it was given.
- Source: TBD. The source states stillness, no library named.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Metric guides: translucent blue hairlines at a word's real cap height, x-height and baseline, each named in the label style. Never a fill.
- Waterfall row: one line falling through sizes, each row its size in Geist Mono at left, hairlines between.
- Character-set grid: hairline cells across twelve columns, one lead cell four wide holding a glyph at display size. The current cell fills ink.
- Double rule: a 3px double rule heads the one table that matters, once a page.
- Ink-blue link: a 1px ink-blue underline at 0.18em that thickens on hover. The blue stays under 5% of a screen: a link, the focus ring, the guides, one figure.

## Don't

- No heavy display head. Bold turns the Didone into a fashion masthead. Heavier weights appear only as samples of a family.
- No optical size under 72 on an h1 or h2. Fat hairlines are this theme's most common failure.
- No warm accent, never cool paper. The signal is ink blue, the warmth comes from the oat.
- No drawn book, page or device to show text. Set the text itself at its size.

## On mobile

- One photograph at most, and it prints in ink on oat as a plate, square, inside a hairline, eight columns or the full container. Its caption names the setting beneath it. Type never sits on it.
- Bands stay paper-2 or ink, two a page at most, never a blue one.
- Buttons stay square at 48px tall.
- Anything else about the small-screen layout: TBD. The source does not state it.

## Best for / avoid

- Best for: typography, type specimens, foundries, letterforms, portfolios, editorial, magazines, essays, type studios, agencies, brand stories, print, publications, craft, considered and literary pages.
- Avoid for: cream luxury pages with a terracotta accent, fashion mastheads in bold Didone, and anything that needs colour, depth or rounded shapes to feel finished.

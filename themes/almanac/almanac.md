---
name: Almanac
slug: almanac
source: "Reference: theme library (MIT), inspired by"
photo: almanac.jpg
genre: editorial
---

# Almanac

Photo: theme library, MIT.

A reference book set as a web page. Cool slate stock, blue-black ink, and one deep magenta kept small, the way a sea chart prints its lights. Heads are Hanken Grotesk, prose is Newsreader, and every figure that has to be compared sits in IBM Plex Mono, lined up to the decimal. Two rule weights do the work that cards and shadows do elsewhere. It feels exact and calm, built for readers who check numbers before they trust words. It is not a dashboard on grey, and it is not a warm editorial page.

## Tokens

```css
:root {
  --color-paper: oklch(84% 0.012 245); --color-paper-2: oklch(81% 0.012 245); --color-paper-3: oklch(77% 0.012 245);
  --color-ink: oklch(16% 0.020 245); --color-ink-2: oklch(24% 0.018 245); --color-muted: oklch(38% 0.016 245);
  --color-rule: oklch(73% 0.013 240); --color-rule-2: oklch(32% 0.018 240);
  --color-accent: oklch(45% 0.180 350); --color-accent-2: oklch(37% 0.160 350); --color-accent-ink: oklch(97% 0.006 245); --color-focus: oklch(46% 0.190 350);
  --color-sheet: oklch(93.5% 0.008 245);
  --font-display: "Hanken Grotesk", ui-sans-serif, system-ui, sans-serif;
  --font-body: "Newsreader", ui-serif, Georgia, serif;
  --font-outlier: "IBM Plex Mono", ui-monospace, monospace;
  --radius-card: 0; --radius-pill: 2px; --rule-hair: 1px; --rule-bar: 2px; --shadow-card: none;
  --tracking-display: -0.02em; --display-weight: 600;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Hanken Grotesk | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Newsreader | Free (OFL, Google Fonts) | fonts.google.com |
| Figures | IBM Plex Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a dated head over a firm 2px rule, with the table or the one large chart below it. The sheet, a pale printed page laid on the slate, can carry the hero.
- Headline style: Hanken Grotesk 600, sentence case, tight tracking, blue-black ink. The hero head tightens further, to -0.035em.
- Subhead: Newsreader 400 or 500, muted, with the edition, the source and the unit stated plainly.
- Buttons: magenta filled control beside a hairline-outlined control in ink, both Hanken Grotesk 500 at 2px radius.
- What the hero leads with: the figure that matters, dated and sourced, with the table or chart right under it.

## Sections

- Tables: the printed-book table on the sheet. Row names in Newsreader, times and heights in Plex Mono right-aligned, decimals lined up. One row in magenta where the page points. A firm 2px rule under the head, hairlines between rows.
- One chart, set large: a single magenta series at 2px across twelve columns, night or off-hours shaded in paper steps, every turning point labelled in mono.
- The file on an ink band: a header row and a handful of sample lines in Plex Mono in the sheet colour, column names in magenta, a caption that says what the full file holds.
- Comparison of editions or plans: two or three columns, firm rule under the head, prices as mono figures, actions in the last row.
- Buttons everywhere: magenta filled primary, hairline ink secondary. Links in ink with a 1px magenta underline that thickens on hover.
- Cards: no boxed cards. Depth is a rule and a paper step, a well on paper-2 or an alternate row. Square corners, no shadows.

## Motion

- Scroll: none. The page is still.
- Reveals: none. No reveal, no count-up, no marquee.
- Hover: a row that links tints on hover; a link underline thickens. Nothing else moves.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a link underline in magenta thickens from 1px to 2px; a linked table row tints on hover.
- Rules: the two-weight rule system. Hairline in the light rule colour parts rows; a 2px firm rule in the dark rule colour sits under a head or a table head.
- Figures: numerals in IBM Plex Mono with tabular numbers, right-aligned in a column, decimals lined up. Mono sets numerals and nothing else.
- Sheet: the pale printed page on the slate, a 2px ink rule at its head and hairlines inside, holding pages and tables, never a paragraph.
- Magenta accent: magenta kept under 5% of a screen. The filled control, link underlines, the one chart series.

## Best for / avoid

- Best for: reference books, handbooks, field guides, catalogues, glossaries, research and dataset pages, specifications and directories. Any page where figures, tables and dates carry the argument.
- Avoid for: dashboards on grey, warm editorial pages, pages that need decoration, colour or ornament to feel finished.

## Don't

- Never a hot pink or a violet. The magenta holds at L 44, hue 350, deep enough to read as a chart's print.
- Never warm or white paper. Slate at hue 245, always tinted.
- Never a boxed card or a drop shadow. Two rule weights carry every surface.
- Never a giant count as the hero, a page of small charts, or one mark for each day or port. One chart, set large, carries the data.
- Never a decorative wave or line drifting behind the type. A curve appears only as a chart with its axes.
- Never proportional figures in a column. Numerals that compare are Plex Mono, tabular, right-aligned.

## On mobile

- Tables keep their mono figures right-aligned with decimals lined up. Let a wide table scroll sideways rather than reflowing its figures.
- The one large chart stays large. Do not shrink it into a strip of small charts.
- The sheet keeps its 2px ink rule at the head. Magenta stays under 5% of the screen.

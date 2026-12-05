# Werkstatt — DRAFT

Status: DRAFT. Written fresh in V2's own words from the theme library theme
— no text or code copied from the source. Values below come only from
what the source states; anything the source did not publish is marked
TBD and must be set at review. Photo `werkstatt.jpg` copied from
theme library with attribution (theme library, MIT).

---
name: Werkstatt
slug: werkstatt
source: "Reference: theme library (MIT), inspired by"
photo: werkstatt.jpg (theme library, MIT)
genre: playful
---

# Werkstatt

A design school's printed prospectus. A warm putty ground, near-black
ink, heavy Jost capitals over a plain Karla body, square 2px and 3px
ink rules, and three flat primaries, blue, red and yellow, each with
one job. Its photographs are black and white records of the shops at
work. It reads taught and sure of itself, like a programme pinned to
a workshop wall: facts boxed in ruled cells, dates and numbers set as
large as heads. It is NOT a toy-box palette, and NOT a pattern of
confetti shapes.

Design keywords (say these words to ask for this style): werkstatt ·
workshop · design school · prospectus · Jost capitals · Karla · putty ·
ruled cells · flat primaries · bauhaus · craft · admissions.

## Tokens

```css
:root {
  --color-bg: oklch(84% 0.024 82);         /* warm putty ground */
  --color-surface: oklch(79.5% 0.028 80);  /* band */
  --color-surface-hi: oklch(89.5% 0.018 84); /* well inside a ruled cell */
  --color-ink: oklch(18% 0.008 60);        /* near-black ink */
  --color-ink-2: oklch(27% 0.01 60);
  --color-muted: oklch(39% 0.014 62);
  --color-rule: oklch(58% 0.022 72);
  --color-accent: oklch(46% 0.2 264);      /* flat ultramarine blue */
  --color-accent-2: oklch(58% 0.205 33);   /* flat vermilion red */
  --color-accent-2-deep: oklch(50% 0.19 31);
  --color-accent-3: oklch(85% 0.165 92);   /* flat yellow */
  --color-accent-ink: oklch(96% 0.012 82);
  --color-focus: oklch(46% 0.2 264);
  --font-display: "Jost", "Futura", sans-serif;
  --font-body: "Karla", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 0;
  --radius-button: 0;
  --shadow-card: none;
}
```

Colourways: `blackboard`: ground `oklch(17% 0.005 60)`, ink
`oklch(90% 0.015 80)`, rule `oklch(38% 0.01 60)`, primaries a step
brighter; putty returns as a well colour. `blue`: ground
`oklch(50% 0.22 265)`, ink `oklch(93% 0.02 85)`, rule
`oklch(64% 0.14 265)`; the yellow does the accent's work.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Jost 700, capitals | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Karla 400 / 600 | Free (OFL, Google Fonts) | fonts.google.com |
| Mono | JetBrains Mono (code only) | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the deadline and the term set as rows of capitals as large
  as a section head, the day left, what happens right, a 2px rule over
  the first row. Or the prompt's real numbers in Jost 700 at display
  size, each in its own 3px cell across the twelve columns.
- Headline style: Jost 700, uppercase, line height 1.02. Capitals are
  the material: every head is set in them. Numerals and dates take the
  same face at display size and up, tabular, inside their cell.
- Subhead: Karla 400, line height 1.5.
- Buttons: a transparent 2px ink bordered button beside an ink filled
  one, both square. On an ink band the pair inverts: the filled one
  turns putty with ink type, never a primary, since the primaries code
  categories.
- What the hero leads with: the facts. Dates and numbers set as large
  as heads are the first thing a visitor reads.

## Sections

- Rules: 3px ink lines box and cross a grid, 2px ink runs under a nav
  and over every table, 1px rule colour between rows. No card has a
  background; a cell is what the rules enclose.
- Zero radius and zero shadow everywhere.
- Bands: a paper-2 band, an ink band with paper text in the blackboard
  colours, or one blue field with accent-ink text. Two bands a page at
  most. Paper-3 is a well inside a ruled cell, never a band.
- Photographs: the shops at work, documentary and plain, at bench
  height or from just above. A bench and its tools, hands at a plane,
  a press or a wheel, wood, type and clay close enough to read the
  grain. Daylight, nobody facing the lens. Printed black and white so
  the primaries stay the only colour. Square, in a 2px ink border,
  flush with the cells around them. A shop's primary runs as the flat
  cell or bar beside or under its picture and carries the caption. It
  never tints the photograph, and type never sits on one.
- Buttons everywhere: ink bordered and ink filled, both square, Karla
  600 in capitals. Links carry a 2px ink underline that thickens to
  3px on hover. Inputs are square with a 2px ink border.
- Cards: ruled cells, not cards. Each shop, track or room sits in its
  primary cell, flush with its neighbours, with a black and white
  photograph or a list of what it covers above the fill.
- Colour: the primaries are flat fills, never type and never tints.
  Each codes one category, the same one wherever it appears, a cell, a
  tag, a band, a nav link. A set of one kind takes no colour. Blue and
  red fills take accent-ink text, the red deepened; a yellow fill takes
  ink. Blue also rings focus.

## Motion

- Scroll: none. The page is static, like a printed prospectus.
- Reveals: none.
- Hover: a link's underline thickens from 2px to 3px on hover, and
  nothing else moves.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a link's underline thickens from 2px to 3px on hover.
- Ruled cell: a 3px ink box enclosing a fact, a figure or a category, flush with its neighbours.
- Coded grid: each shop, track or room in its primary cell, with a black and white photograph or a list of what it covers above the fill.
- Ruled sheet: fields boxed in a grid of cells like an entry form, the category choice in its primaries, the submit an ink block at the foot.
- Motion: static. The underline thickening is the only movement.

## Best for / avoid

- Best for: schools, programmes, workshops, maker courses, bootcamps
  and academies, admissions, tuition, timetables, design education,
  design schools, residencies, cohorts and prospectuses.
- Avoid for: toy-box palettes, confetti pattern pages, pages that need
  colour photographs or rounded forms.

## Don't

- Never a fourth colour, a tint of a primary, a primary used as type, or a photograph in colour.
- Never a radius on a container, a button or an image; Werkstatt is square.
- Never mixed-case display; Jost here is capitals.
- Never the primaries as confetti or a pattern; each fill means a category.

## On mobile

- TBD: the source states no mobile layout. Keep the ruled cells in
  one column, the capitals short, and the primary cells full width.

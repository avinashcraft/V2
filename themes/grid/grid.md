---
name: Grid
slug: grid
source: "Reference: theme library (MIT), inspired by"
photo: grid.jpg (theme library, MIT)
genre: editorial
---

# Grid

Swiss international style as it is practised now. A white sheet, a blue-black ink, one neo-grotesque in two optical cuts, and two flat colours with separate jobs: an ultramarine that floods fields, and a Swiss red that marks the one chosen thing. Structure comes from the column system itself. Type hangs from column lines, fields start and stop on them, scale jumps three or four steps, white is held on purpose. No strokes part the sections and nothing is boxed. A page reads as a run of composed sheets. Not a nostalgic poster pastiche, not a red-and-black template, not a minimal product page.

## Tokens

```css
:root {
  --color-paper: oklch(97.5% 0.005 90); --color-paper-2: oklch(94.2% 0.006 90); --color-paper-3: oklch(90.5% 0.008 90);
  --color-ink: oklch(19% 0.022 266); --color-ink-2: oklch(31% 0.02 266); --color-muted: oklch(47% 0.016 266);
  --color-rule: oklch(87.5% 0.008 90);
  --color-accent: oklch(44% 0.2 266); --color-accent-ink: oklch(97.5% 0.005 90); --color-focus: oklch(46% 0.2 266);
  --color-field: oklch(44% 0.2 266); --color-field-ink: oklch(97.5% 0.005 90);
  --color-mark: oklch(57% 0.215 29); --color-mark-ink: oklch(97.5% 0.005 90);
  --font-display: "Radio Canada Big", ui-sans-serif, system-ui, sans-serif; --font-body: "Radio Canada", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: var(--font-display);
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --shadow-card: none;
  --tracking-display: -0.035em; --display-weight: 700;
}
```

Three roles, one job each. Field, the ultramarine: the flood a sheet is printed on, full width or from a column line to the bleed. Mark, the Swiss red: what is chosen or current (a letter, a year, a hovered link), and at most one red field a page. Ink: type on paper and the primary control. Red never sits on the ultramarine, and two fields never touch.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Radio Canada Big | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Radio Canada | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: poster hero. A head at poster scale hung from column 1 and running across a field that starts on a later column line, its letters turning field-ink where they cross, one real figure set large at the field's foot.
- Headline style: Radio Canada Big 700, sentence case (a capital first letter and proper nouns, nothing else), tracking -0.035em, line-height 0.9 at poster size, 1.0 at section size. Poster scale sizes with the screen, clamp(4.5rem, 10.2vw, 10rem), tracking -0.045em, held at 1920.
- Subhead: Radio Canada 400 at 17px, line-height 1.5.
- Buttons: primary is a square block of ink with paper text, 52px tall, the same on paper and on either field. Secondary is text with a 1px underline that turns mark red on hover.
- What the hero leads with: the overprint sheet. One huge head crossing a field of ultramarine.

## Sections

- The overprint sheet: a head at poster scale hung from column 1, running across a field, letters turning field-ink at the field's edge.
- The index as a specimen: letters, decades or names at display size as a ragged line of buttons, the chosen one in mark red and repeated at full height beside the line as the figure.
- A field that holds a control: a range, a choice or a set of inputs on the ultramarine or the red, the value set at poster scale in field-ink and changing as it moves. Inputs on a field are type at 3xl over a hairline.
- A statement hung asymmetric: one sentence at statement size from column 3 or 4, the columns to its left white, its key nouns as links.
- Buttons everywhere: square ink primary, underlined text secondary.
- Cards: none. No strokes, no boxes. Sections part by space, a change of paper or a field. Radius 0 and no shadow anywhere. A well is paper-2 with no border.

## Motion

- Scroll: no scroll motion. No scroll reveals, no parallax.
- Reveals: none. A letter or link turns red, a value at poster scale swaps in place, over a short duration.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a letter or link turns mark red. The primary darkens to ink-2.
- Overprint head: a head that crosses from paper onto a field switches to field-ink at the field's edge, as an overprint would, the only change it may carry.
- Wordmark: the name in two lines at one size, first word in display at 700, second at 400, leading 0.92. It may hang beside a square of mark red exactly two lines tall.
- Field: ultramarine or red flood, edge to edge or from a column line off the page, abutting white. Two or three fields a page, one of them may be red.

## Best for / avoid

- Best for: identity, brand systems, wayfinding, signage, design studios, type specimens, editorial grids, institutions, museums, archives, indexes, directories, systems, modular and Swiss work, manuals, programmes, posters, collections.
- Avoid for: nostalgic poster pastiche, red-and-black templates, minimal product pages, pages that need strokes, boxes or centred type.

## Don't

- Never a rule above a section, a black stroke round a control or a boxed card.
- Never red on the ultramarine, never two fields touching, never a second blue.
- Never a lowercase or an all-capitals head.
- Never a photograph in colour, toned in a field colour, framed, or under type.
- Never a centred head or a centred block of text.

## On mobile

- TBD — the source does not state mobile behaviour.

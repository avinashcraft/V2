# Ink - DRAFT

Status: DRAFT. Written fresh in V2's own words from theme library - no text or code copied from the source. Values below come only from what the source states; anything the source did not publish is marked TBD and must be set at review. Photo: theme library, MIT.

---
name: Ink
slug: ink
genre: editorial
source: "Reference: theme library (MIT), inspired by"
photo: ink.jpg
---

# Ink

A notice printed in plain black. White paper, a black with no hue, Epilogue at 700 for the head and 400 for everything you read, hairline rules, and one teal that means in or open. Its photographs show the things on the shelves, in daylight with the colour turned down. It feels competent, local and kind, the way a well run community desk does. It is not a cold corporate monochrome and not a warm cream editorial page.

Design keywords (say these words to ask for this style): ink · notice board · plain black · white paper · Epilogue · hairline rules · teal means in · library · lending · community · local.

## Tokens

```css
:root {
  --color-paper: oklch(99.5% 0.003 100); --color-paper-2: oklch(97% 0.004 100); --color-paper-3: oklch(94% 0.006 100);
  --color-ink: oklch(16% 0 0); --color-ink-2: oklch(28% 0 0); --color-muted: oklch(44% 0 0);
  --color-rule: oklch(89% 0.004 100); --color-rule-2: oklch(93.5% 0.003 100);
  --color-accent: oklch(50% 0.095 188); --color-accent-ink: oklch(99.5% 0.003 100); --color-accent-soft: oklch(93% 0.05 190); --color-accent-soft-ink: oklch(27% 0.045 190);
  --color-focus: oklch(50% 0.095 188);
  --font-display: "Epilogue", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);
  --font-outlier: "IBM Plex Mono", ui-monospace, monospace;
  --radius-card: 12px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: 0 20px 40px oklch(20% 0 0 / 0.16);
  --tracking-display: -0.04em; --display-weight: 700;
}
```

Colourways (from the source): `paper` (default, the block above); `board`, notice board yellow oklch(93% 0.10 95) with rules at oklch(84% 0.10 92), ink oklch(20% 0.02 80), teal deepened to oklch(46% 0.078 190), wells and tags turning white.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Epilogue | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Epilogue | Free (OFL, Google Fonts) | fonts.google.com |
| Mono (code and comparing figures only) | IBM Plex Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that it is not free, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: one headline, one subhead, one or two actions on white paper; the hero leads with the notice, not decoration.
- Headline style: Epilogue 700, tracking -0.04em, line height 1.0 at hero size and 1.05 below, sentence case, roman. A figure (a count, a price, an hour) takes the same setting, a step larger than the head beside it.
- Subhead: Epilogue 400 at 16 to 17px, line height 1.55, in `--color-ink-2`. Muted greys tire on white, so body text stays dark.
- Buttons: primary is an ink filled button with paper text; secondary is a 1px rule bordered button on paper-2, both at 10px radius in Epilogue 600.
- What the hero leads with: the plain black statement and the one teal that means in.

## Sections

- The shelf as a ruled list: every thing a row under the ink rule, its name at 600, one line on what it is, its state pill at the row's end, a filter field that narrows the rows as you type.
- Steps as a notice: how it works as three or four numbered stages across the columns, each numeral in Epilogue 700 at display size over a hairline, the stage that means in carrying the pale teal pill.
- A timetable of opening days: the next dates as rows, the hours in each, the next one inked. Dates come from the clock, never typed in.
- Figures in plain black: a count, a fee and the hours set large in Epilogue 700 on a paper-2 well, the one that means open in teal.
- Bands: a paper-2 band or an ink band with paper text. Two a page at most. Never a teal field.
- Buttons everywhere: ink primary, rule bordered secondary. Tags carry state and nothing else: in is pale teal, out is outlined in the rule colour, on is ink filled.
- Cards: flat paper. A well is paper-2 with a 1px rule edge, 12px radius. The card shadow sits only under something that floats over the page (a menu, a dialog), never under a surface at rest.

## Motion

- Scroll: not specified by the source. Keep motion to state only: this style is a notice, not an animation.
- Reveals: none. Content is visible by default.
- Hover: a link underline turns teal over a micro duration. A filter applies as you type, a tag changes state on click. No marquee, no reveal, no counter.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` - no motion when set.

## Parts (separable - a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is written so it can be lifted out alone - on one button or one section - in the theme's own tokens. The agent never forces the whole theme when the user asked for one piece (see V2-541).

- Hover: a link underline turns teal; nothing else moves.
- State pills: in is pale teal, out is outlined in the rule colour, on is ink filled.
- Ruled list: a list or table opens on a 1px ink rule and continues on rule hairlines between rows.
- Flat well: paper-2 with a 1px rule edge and 12px radius, no resting shadow.

## Best for / avoid

- Best for: libraries and lending; community, civic and neighbourhood pages; notice boards, catalogues, rotas and volunteer work; non profits, membership, local events, tool borrowing and repair.
- Avoid for: cold corporate monochrome; warm cream editorial pages; anything that needs a second colour or a resting shadow.

## Don't

- Never a second colour. Teal means in, and out is an outline, never red.
- Never a warm black. The ink has no hue.
- Never a teal field or teal running text. Teal is a state, not a surface.
- Never a resting shadow. The paper stays flat.

## On mobile

- TBD - the source states no mobile behaviour. Keep the ruled rows, the state pills and the flat paper; do not add colour or shadows to fill small screens.

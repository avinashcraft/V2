---
name: Sport
slug: sport
source: "Reference: theme library (MIT), inspired by"
photo: sport.jpg
genre: editorial
---

# Sport

Photo: theme library, MIT.

A results-sheet material. Cool concrete paper, blue-black ink, Saira Condensed 800 in capitals over an Albert Sans body, big condensed figures and JetBrains Mono times, hairlines and one heavier bar rule, and volt as the only colour. Volt is a fill: ink sits on it, and it never sets a letter on paper. Photographs print in the ink, like a race programme. It reads fast because of the condensed caps, the numbers and the action, never a slant or a gradient. It is not a sportswear advert and not a neon gaming page.

## Tokens

```css
:root {
  --color-paper: oklch(98% 0.005 250); --color-paper-2: oklch(95% 0.006 250); --color-paper-3: oklch(91.5% 0.007 250);
  --color-ink: oklch(16% 0.080 260); --color-ink-2: oklch(22% 0.060 258); --color-muted: oklch(50% 0.020 250);
  --color-rule: oklch(78% 0.008 250); --color-rule-2: oklch(36% 0.060 255);
  --color-accent: oklch(88% 0.200 120); --color-accent-ink: oklch(16% 0.080 260); --color-accent-deep: oklch(58% 0.145 125);
  --color-focus: oklch(58% 0.145 125); --color-slot: oklch(76% 0.07 258);
  --font-display: "Saira Condensed", sans-serif; --font-body: "Albert Sans", ui-sans-serif, sans-serif;
  --font-outlier: "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 4px; --radius-pill: 4px; --rule-hair: 1px; --rule-bar: 2px;
  --shadow-card: none;
  --tracking-display: -0.015em; --display-weight: 800;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Saira Condensed | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Albert Sans | Free (OFL, Google Fonts) | fonts.google.com |
| Mono | JetBrains Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a stat-led or poster hero. Three or four of the numbers in condensed caps at display size under the bar rule, parted by hairlines, one at most sitting on a volt fill.
- Headline style: Saira Condensed 800, uppercase, tight tracking, line-height 1.02, upright, roman. A true condensed design, so the caps stack without crowding, even at poster scale over a photograph. The speed is in the caps, never a slant.
- Subhead: Albert Sans 400 and 500, sentence case.
- Buttons: a volt-filled block with ink text beside one bordered 2px in ink, both 4px, set in the display face's capitals with no added tracking. On a photograph the second takes paper.
- What the hero leads with: the numbers. The distance, the time, the place, as a marshal calls them.

## Sections

- The race in figures: three or four numbers in condensed caps at display size under the bar rule, parted by hairlines, one at most on a volt fill.
- A working control on the race's facts: a pace or time planner on the ink band, the chosen time in mono at display size, every mile in a ruled grid that changes in place, the finish cell in volt.
- Results as a sheet: the bar rule opening and closing a table of bibs and times in mono, the followed runner's row lifted a paper step and its latest split in volt.
- The course as stages: start to finish as numbered stages on one bar rule, a condensed-cap title and one line each, the live stage on volt.
- Buttons everywhere: volt primary, 2px ink-border secondary, both 4px. Links grow a deep-volt underline on hover. Inputs are 4px with a 1px rule-colour border and the focus ring.
- Cards: two rule weights, never boxed cards. The hairline rules rows and grids. The bar rule opens and closes a table and breaks a section. Radius 4px on controls, inputs and photographs. No pills. Depth from rules and paper steps, never shadows. A well is paper-2 under a bar rule.

## Motion

- Scroll: none. No reveal, no parallax.
- Reveals: none.
- Hover: a deep-volt underline grows under a link on hover, a row lifts one paper step, a live split changes in place, never counting up.
- Source: TBD. The source states state and live-data motion only, no library named.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Volt fill: volt is always a fill under ink and under 5% of a screen. The primary control, an active row, one highlighted figure.
- Bar rule: the 2px rule in the dark rule colour that opens and closes a table and breaks a section.
- Mono time: JetBrains Mono 500 for times, splits and bibs, a step or more larger than its label. Mono is a stopwatch, never a label or a head.
- Condensed figure: Saira Condensed 800 with tabular numerals, from display size up, the label in Albert Sans beneath.
- Ink photograph: race photography at the runner's eye or lower, hard daylight, motion sharp, cropped tight, nobody posing. Printed in the ink on the paper, 4px radius, an inset ink hairline at 8%.

## Don't

- No slant and no italic on the display. The upright condensed cap is the speed.
- No display tracking past zero, and no tightening until two capitals touch.
- No warm paper. The ground is cool concrete, hue 250.
- No volt type, no volt hairline on paper, no second accent. Photographs print in the ink, never in their own colour.
- No medal, trophy, podium or jersey texture, drawn or photographed. The race is the road and the runners.

## On mobile

- Radius stays 4px on controls, inputs and photographs. No pills at any width.
- The bar rule still opens and closes a table, and the hairline still rules rows and grids.
- A live split changes in place, never counting up.
- Anything else about the small-screen layout: TBD. The source does not state it.

## Best for / avoid

- Best for: running, marathons, races, training, fitness, gyms, teams, leagues, fixtures, standings, scoreboards, athletics, performance, splits, sportswear, clubs, matches, tournaments.
- Avoid for: sportswear adverts, neon gaming pages, and anything that needs a slant, a gradient or a warm paper ground.

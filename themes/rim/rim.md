---
name: Rim
slug: rim
source: "Reference: theme library (MIT), inspired by"
photo: rim.jpg
genre: modern-minimal
---

# Rim

Photo: theme library, MIT.

An instrument at night. Warm black paper, warm off-white ink, Switzer at a medium weight for every head, Geist Mono for every number that measures something, square surfaces parted by hairlines, an orange signal and a sky-blue second, and the earth shown the way an instrument sees it, from straight above. It reads as exact because every edge is hard and every time carries its zone. It is not a glowing sci-fi page of starfields and halos, and not a neon dashboard.

## Tokens

```css
:root {
  --color-paper: oklch(9% 0.008 75); --color-paper-2: oklch(12.5% 0.009 75); --color-paper-3: oklch(6.5% 0.007 75);
  --color-ink: oklch(94% 0.010 80); --color-ink-2: oklch(84% 0.011 80); --color-muted: oklch(68% 0.012 80); --color-muted-2: oklch(50% 0.010 80);
  --color-rule: oklch(25% 0.010 78); --color-rule-2: oklch(16% 0.009 78);
  --color-accent: oklch(72% 0.17 45); --color-accent-ink: oklch(10% 0.02 45); --color-accent-2: oklch(74% 0.12 250); --color-focus: oklch(78% 0.15 45);
  --font-display: "Switzer", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);
  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --shadow-card: none;
  --tracking-display: -0.04em; --display-weight: 500;
}
```

Two colourways, both dark: `night` (the block above) or `station` (navy `oklch(19% 0.055 262)`, rules `oklch(32% 0.060 262)`, the signals swapped to ice `oklch(84% 0.10 200)` and amber `oklch(76% 0.14 55)`).

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Switzer | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Body | Switzer | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Mono | Geist Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a map or diagram ledge hero. The earth photographed straight down, with its measurements on a strip along its foot.
- Headline style: Switzer 500, tight tracking on the hero head and -0.03em on section heads, line-height 1.02, sentence case, roman. Medium, never bold. One colour per head.
- Subhead: Switzer 400 at 16 to 17px, line-height 1.55, in ink-2.
- Buttons: a square orange-filled primary with dark text beside a square secondary outlined in 1px of the rule colour, both Switzer 500.
- What the hero leads with: the measurement. The site, the pass, the time in UTC, the area in square kilometres.

## Sections

- Measurements as figures: two to four real quantities in Geist Mono at display size across twelve columns, parted by vertical hairlines, the unit half size in muted. A range, a window, a price.
- A diagram of real time: a horizontal UTC axis in hairlines with ticks, the window as a 10px sky-blue band and each event a 1px pin in its signal with its time in mono beside it. A chart of the system, never decoration.
- The product built: the order or the queue on a paper-2 well with corner ticks, fields in mono, the chosen row on paper-3 with an orange square.
- Ruled rows and a form-first close: hairline rows with a Switzer title on the left and the line on the right. A form on paper-2 whose values type in mono.
- Buttons everywhere: square orange primary, square hairline secondary, both Switzer 500. Links are ink, underlined on hover.
- Cards: hairlines do the dividing. A 1px rule above every section head, around wells and under a table head. Rows sit on the darker rule. Zero radius on everything. Depth by lightness only: paper-2 lifts a well, paper-3 sinks one. No shadow, glass, blur or halo.

## Motion

- Scroll: none. Nothing pulses, loops or reveals.
- Reveals: none.
- Hover: a state changes over the short duration. A live time ticks once a minute.
- Source: TBD. The source states steady and exact motion, no library named.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Mono measurement: Geist Mono 400, tabular, for every time, coordinate, area, price and duration. A time always carries its zone, UTC by default. A measurement that is the point sets at display size, its unit or zone at half the size in muted. Mono never sets a head, a label or a paragraph.
- Corner ticks: a well or a photograph may drop its border for two 12px corner ticks, 1px L shapes in muted at opposite corners, set just outside the frame.
- Hairline rule: 1px rules that part sections, wells and table heads. Rows sit on the darker rule.
- Lightness step: paper-2 lifts a well, paper-3 sinks one. No shadow anywhere.
- Orange and sky-blue signals: orange marks the action and the current state, sky-blue the second state or a window. Nothing else is coloured.

## Don't

- Nothing round: no pill, no avatar circle, no rounded button or frame.
- No bare time. A time without a zone is the theme lying.
- No bold display. Switzer 500 is the ceiling, and the black does the weight.
- No planet from space, no starfield, no glow, no orbit traced round a globe.

## On mobile

- Zero radius holds at any width. Nothing on the page is round.
- Every time still carries its zone, UTC by default, even in tight layouts.
- Inputs stay square on the paper colour with a 1px muted border, and a value that measures types in Geist Mono.
- Anything else about the small-screen layout: TBD. The source does not state it.

## Best for / avoid

- Best for: space, satellites, earth observation, orbit, imagery, ground stations, telemetry, hardware, schedules in UTC, infrastructure, missions, sensors, monitoring, instruments, night and dark measured pages.
- Avoid for: glowing sci-fi pages, starfield backgrounds, neon dashboards, and anything that needs rounded or playful shapes.

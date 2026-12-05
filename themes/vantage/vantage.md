# Vantage — DRAFT

Status: DRAFT. Written fresh in V2's own words from the theme library theme
— no text or code copied from the source. Values below come only from
what the source states; anything the source did not publish is marked
TBD and must be set at review. Photo `vantage.jpg` copied from
theme library with attribution (theme library, MIT).

---
name: Vantage
slug: vantage
source: "Reference: theme library (MIT), inspired by"
photo: vantage.jpg (theme library, MIT)
genre: modern-minimal
---

# Vantage

Reality capture at night. The thing itself, a site, a ridge, an
object, rendered as tens of thousands of measured points on a
blue-black ground, turning slowly while a sweep passes through and
lights them. Around it the page is instrument-quiet: Geologica with
its corners sharpened, steel-grey ink, hairline frames that only mark
their corners, figures with their units. One lime signal means found,
measured, live. It is NOT a particle network, NOT a neon cyber page,
and NOT a dashboard of glowing tiles.

Design keywords (say these words to ask for this style): vantage ·
point cloud · lidar · scan · survey · mapping · 3D · spatial ·
Geologica · blue-black · lime signal · reality capture.

## Tokens

```css
:root {
  --color-bg: oklch(13.5% 0.012 235);      /* blue-black ground */
  --color-surface: oklch(17% 0.014 235);
  --color-surface-2: oklch(21% 0.016 235);
  --color-ink: oklch(95% 0.006 230);       /* pale steel ink */
  --color-ink-2: oklch(82% 0.012 230);
  --color-muted: oklch(66% 0.016 230);
  --color-rule: oklch(27% 0.014 235);
  --color-rule-2: oklch(34% 0.016 235);
  --color-accent: oklch(89% 0.19 126);     /* lime signal */
  --color-accent-hi: oklch(93% 0.17 126);
  --color-accent-ink: oklch(19% 0.04 126);
  --color-focus: oklch(89% 0.19 126);
  --point-lo: oklch(42% 0.04 245);
  --point-mid: oklch(70% 0.04 232);
  --point-hi: oklch(96% 0.02 215);
  --color-slot: oklch(21% 0.016 235);
  --font-display: "Geologica", ui-sans-serif, system-ui, sans-serif;
  --font-body: "Geologica", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 4px;
  --radius-button: 999px;
  --shadow-card: none;
}
```

Dials: subject `terrain` (default, ground, structures and canopy from
above at an oblique angle), `object` (one thing scanned whole, turning
on its axis), `interior` (a room or tunnel seen from inside).
Colourway `sodium`: ground `oklch(13% 0.012 55)`, points from
`oklch(40% 0.05 50)` to `oklch(95% 0.03 80)`, ink warm, the lime kept
as the signal.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Geologica 300, sharpened corners | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Geologica 300 at 17px, square corners | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the point cloud fills the hero beside or behind the head
  and fades to paper at the edges. The head sits on plain ground,
  never on dense points.
- Headline style: Geologica 300 with sharpened corners, line height
  1.0, sentence case. Heads are short. 400 for small titles.
- Subhead: Geologica 300 at 17px, line height 1.6, ink-2.
- Buttons: primary pill in lime under dark text, 48px, Geologica 400,
  hover to accent hi. Secondary: a hairline pill in rule-2, ink text.
- What the hero leads with: the cloud. Tens of thousands of measured
  points, lit by the sweep, are the first thing a visitor sees.

## Sections

- The cloud: one generated canvas or WebGL scene of points only, no
  lines between them, no glow. Size by distance, colour by height
  from point-lo to point-hi, a soft depth fade. A sweep plane passes
  every few seconds and lifts the points it touches toward white.
  Anything found is lime.
- Frames: hairline rule boxes drawn only at their corners, 10px ticks,
  around a measured thing or a panel. Full hairline boxes only for
  inputs. Radius 4px at most.
- Callouts: a measured point carries a leader, a hairline with a 3px
  dot at the point, to its figure and unit. Two at most on a screen.
- Bands: paper, and paper-2 for one quiet band. No lit or tinted
  bands. Flat depth, no shadows.
- Photographs: the real site or object in flat daylight, muted, 4px
  radius. Never a sci-fi render.
- Buttons everywhere: lime pill primary, hairline pill secondary.
  Inputs are paper-2 wells with a hairline frame, lime caret and
  focus. Switches lime when on.
- Cards: hairline corner-ticked frames, no shadow. Lime marks only
  what is found, live or primary. Never a heading, never a fill larger
  than a pill.

## Motion

- Scroll: panels and rows fade up once.
- Reveals: the cloud turns slowly, a revolution in two minutes, an
  object in seventy seconds. The sweep passes every six to eight
  seconds on an ease in and out. The pointer tilts the view a few
  degrees.
- Hover: the pointer tilts the view a few degrees.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — one still frame with the sweep stopped mid-scene.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: the pointer tilts the cloud view a few degrees.
- Point cloud: points only, no lines, no glow, size by distance, colour by height, sweep lifting points toward white.
- Corner ticks: hairline frames drawn only at their corners, 10px ticks, around a measured thing or panel.
- Callout: a leader with a 3px dot at a measured point, running to its figure and unit.
- Motion: slow turn, sweep every six to eight seconds, panels fading up once. Canvas pauses off screen.

## Best for / avoid

- Best for: lidar, scan and survey, mapping and 3D, spatial and point
  cloud tools, robotics and autonomy, drones, construction, digital
  twins, geospatial and measurement, sensors, inspection, engineering,
  heritage digitisation, infrastructure, reality capture and terrain.
- Avoid for: particle networks, neon cyber pages, dashboards of
  glowing tiles, pages that need a second hue on the points.

## Don't

- Never lines joining points, never a glow or bloom, never a grid floor receding to a horizon.
- Never more than one hue on the points besides lime for found.
- Never the cloud under running text or behind a form.
- Never a monospace label; figures are tabular Geologica.

## On mobile

- TBD: the source states no mobile layout. Keep the cloud behind
  the head only where it stays legible, the head on plain ground,
  and the callouts to two at most.

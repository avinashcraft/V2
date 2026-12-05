---
name: Bloom
slug: bloom
source: "Reference: theme library (MIT), inspired by"
photo: bloom.jpg
genre: atmospheric
---

# Bloom

Photo: theme library, MIT.

Daylight on a working sheet. Warm off-white paper with a faint grain, the medium's own grid, a piano roll, a timeline, a ruler, printed into the ground and fading out from the stage, umber ink, Ranade with one roman Gambarino moment. The making happens on the grid in rounded clips. The parts you touch are physical: a rubber cap in a bezel, cases slid from a stack. It is not a dark generative canvas with neon glows, not a cream editorial page, and not a terracotta poster.

## Tokens

```css
:root {
  --color-paper: oklch(97% 0.010 72); --color-paper-2: oklch(94.6% 0.013 70); --color-paper-3: oklch(91.5% 0.016 66);
  --color-ink: oklch(21% 0.024 40); --color-ink-2: oklch(31% 0.022 46); --color-muted: oklch(49% 0.02 56);
  --color-rule: oklch(88% 0.014 64); --color-sheet: oklch(98.7% 0.007 78);
  --color-accent: oklch(53% 0.145 36); --color-accent-2: oklch(66% 0.10 55); --color-accent-soft: oklch(53% 0.145 36 / 0.11);
  --color-accent-ink: oklch(98.5% 0.008 72); --color-focus: oklch(53% 0.145 36);
  --lane-1: oklch(50% 0.04 55); --lane-2: oklch(48% 0.105 28); --lane-3: oklch(70% 0.115 72); --lane-4: oklch(65% 0.085 12);
  --grid-16: oklch(21% 0.024 40 / 0.035); --grid-beat: oklch(21% 0.024 40 / 0.075); --grid-bar: oklch(21% 0.024 40 / 0.15); --grid-row: oklch(21% 0.024 40 / 0.045);
  --rubber: oklch(55% 0.15 34); --rubber-hi: oklch(66% 0.125 42); --rubber-lo: oklch(43% 0.125 31);
  --umber: oklch(30% 0.03 45); --bezel: oklch(92.5% 0.014 68); --case: oklch(93.5% 0.012 70);
  --hi: oklch(99.6% 0.006 80 / 0.75); --shade-1: oklch(21% 0.024 40 / 0.08); --shade-2: oklch(21% 0.024 40 / 0.16); --shade-3: oklch(30% 0.06 40 / 0.28);
  --font-display: "Ranade", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);
  --font-outlier: "Gambarino", Georgia, serif; --font-code: "Geist Mono", ui-monospace, monospace;
  --radius-card: 18px; --radius-inner: 10px; --radius-clip: 6px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: 0 1px 2px oklch(21% 0.024 40 / 0.06), 0 18px 36px -18px oklch(21% 0.024 40 / 0.26);
  --shadow-lift: 0 2px 4px oklch(21% 0.024 40 / 0.07), 0 36px 72px -32px oklch(45% 0.1 40 / 0.34);
  --tracking-display: -0.024em; --display-weight: 600;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Ranade | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Body | Ranade | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Serif moment | Gambarino | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Ruler numerals | Geist Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the input becoming the output on one grid. What the user gives, a hum, a sketch, a line, is drawn as a trace that settles onto the grid, the result growing in lanes beneath, and Play really plays it.
- Headline style: Ranade 600, sentence case, one colour, the ink. Line-height 1.04 to 1.08.
- Subhead: Ranade 400 at 17 to 18px, line-height 1.55. Labels in Ranade 500 a step smaller, muted.
- Buttons: the primary is a rubber cap in a recessed bezel, domed and lit from the top, set in a sheet pill with its label. Its ring breathes while the product listens. Press sinks it 1px.
- What the hero leads with: the verb, the output, and where. Hum, make, listen, then the song, the part, the scene.

## Sections

- The input becoming the output on one grid, as above.
- Choices as cased spines: options as a stack of cases, a colour band striped with light, a card label, pips for its parts. The chosen one slides out and the grid re-arranges.
- One figure in the serif beside three steps, each with a small crop of the grid. Gambarino 400, roman, once a page: one figure at 160px or more, or one lede. Never a head, never italic.
- The result as one clip on the grid at the close, downloadable.
- Buttons everywhere: rubber-cap primary, sheet pill secondary with a shade ring and a lit top edge, or an umber pill. Links in terracotta, underlined on hover. Inputs 52px pills with a 1px muted edge.
- Cards: raised warm surfaces with soft shadows, never hairline boxes. Two bands at most, never terracotta.

## Motion

- Scroll: once, in view. The input draws in over about 3 seconds, notes settle, the playhead glides home, lanes grow.
- Reveals: transforms and opacity only, paused off screen.
- Hover: the rubber cap sinks 1px on press. The blooms never move.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — the finished arrangement, playhead at the start.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Working grid: the medium's grid in CSS, bars, beats, sixteenths and rows, on the sheet behind the stage, then continued faintly past it and masked to fade out.
- Part lanes: four lane tones as rounded clips with a tinted gradient, an inset hairline in the lane tone, a lit top edge, carrying waveforms or notes.
- Rubber cap: a domed rubber radial gradient lit from the top, grain, set in a bezel well with an inset shade. Press sinks it 1px.
- Two blooms: quiet warm blooms, the accent near 8% top right and the second accent near 5% bottom left, fixed. Never a third.
- Serif moment: one Gambarino 400 roman figure at 160px or more, or one lede, once a page.

## Best for / avoid

- Best for: generative and AI creative tools, music, song, video, image, voice and art making, creative studios and playgrounds, consumer creative tools, portraits, headshots and retouching. Warm, daylight, expressive making.
- Avoid for: dark generative canvases, neon looks, cream editorial pages, terracotta posters, anything that wants a dark canvas or a glow.

## Don't

- Never a dark canvas, a neon glow or a third bloom.
- Never a terracotta field or card. Terracotta is rubber, a link, a lane.
- Never a grid at full strength across a whole section. It fades from the stage.
- Never an italic serif, and never the serif in a head or in two places.

## On mobile

- The grid stays behind the stage and fades out from it. Do not run it at full strength across a whole section.
- The rubber cap keeps its bezel and its breathing ring. Press still sinks it 1px.
- The one serif figure stays one figure, at 160px or more, or one lede. Do not set the serif in a head.

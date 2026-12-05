---
name: Ribbon
slug: ribbon
source: "Reference: theme library (MIT), inspired by"
photo: ribbon.jpg
genre: atmospheric
---

# Ribbon

Photo: theme library, MIT.

The hour before sleep, set quietly. Instrument Sans at 400, upright and tightly set, for every head. Figtree in a soft grey for reading. Hairline rules instead of boxes. The night itself is drawn as slow light behind a machined instrument that really sets the levels. The calm comes from light type, slow light and well-made parts. It is not a glossy wellness app and not a sky of stars and moons.

## Tokens

```css
:root {
  --color-paper: oklch(98.2% 0.008 82); --color-paper-2: oklch(95.8% 0.011 82); --color-paper-3: oklch(92.3% 0.014 82);
  --color-ink: oklch(18% 0.006 80); --color-ink-2: oklch(30% 0.008 80); --color-muted: oklch(47% 0.012 80);
  --color-rule: oklch(89.5% 0.011 82); --color-rule-2: oklch(93.5% 0.009 82);
  --color-accent: oklch(44% 0.075 190); --color-accent-soft: oklch(92% 0.028 190); --color-accent-ink: oklch(98% 0.006 85); --color-focus: oklch(52% 0.09 190);
  --color-band: oklch(26% 0.045 195); --color-band-ink: oklch(94% 0.012 85);
  --color-slot: oklch(69% 0.07 80);
  --metal-hi: oklch(97% 0.006 85); --metal-lo: oklch(85% 0.01 85);
  --edge-light: inset 0 1px 0 oklch(100% 0 0 / 0.5);
  --shadow-part: 0 1px 0 oklch(20% 0.01 80 / 0.25), 0 10px 18px -6px oklch(20% 0.01 80 / 0.3);
  --shadow-panel: 0 1px 0 oklch(20% 0.01 80 / 0.2), 0 24px 48px -16px oklch(20% 0.02 80 / 0.35);
  --font-display: "Instrument Sans", ui-sans-serif, system-ui, sans-serif; --font-body: "Figtree", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 20px; --radius-part: 6px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: none;
  --tracking-display: -0.035em; --display-weight: 400;
}
```

One dial, the colourway: `dawn` (default, the tokens above, teal accent, the night drawn on the band colour), `two-in-the-morning` (blue-black `oklch(13.2% 0.022 258)`, paper-2 16.4%, rule 27%, ink `oklch(93.5% 0.012 85)`, muted `oklch(72% 0.02 255)`, a lit window in amber `oklch(82% 0.095 68)` with `oklch(20% 0.03 62)` text, metal `oklch(44% 0.012 255)` to `oklch(25% 0.014 255)`, shadows from black), or `moss` (sage `oklch(89% 0.034 140)`, ink `oklch(22% 0.03 150)`, ochre accent `oklch(48% 0.115 70)`, wash deep teal `oklch(46% 0.07 195)`). The accent is the one lit thing. The soft accent is a fader track or a pressed pill, never type.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Instrument Sans | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Figtree | Free (OFL, Google Fonts) | fonts.google.com |
| Mono | JetBrains Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the instrument as the hero. The product's controls built as a machined panel that really works, beside a one-line head, over the drawn night.
- Headline style: Instrument Sans 400, upright, tight tracking, line-height 1.04, sentence case, one colour. Weight 500 for small titles such as a panel name or the wordmark. Big figures and levels take the display face too, lining and tabular.
- Subhead: Figtree 400 at 17px, line-height 1.6, in muted. Figtree 500 for a part's name and value.
- Buttons: machined pills, 52px tall, a top-to-bottom gradient with the light edge and the part shadow, a 1px border. The primary is the accent, lit from inside with an inset highlight. Active presses 1px down.
- What the hero leads with: the night, drawn as light, and an instrument you can actually play with.

## Sections

- The instrument as the hero: a machined panel that really works, beside a one-line head, over the drawn night.
- Rows as a list of levels: each part's name in the display face on hairlines, its line in Figtree, its level as a display figure. The same panel in the app's frame beside it, synced.
- Time as a drawn curve: what changes over the night drawn as lines falling together across the width, columns marking the moments, levels in tabular Figtree beneath.
- Price under the horizon: the figure in the display face at 8 to 10rem over the same land and lit row, one Figtree line, the lit pill.
- Buttons everywhere: machined pills, 52px. A switch is a pill track with a metal knob that lights the accent when on.
- Cards: panels in a top-to-bottom gradient with the light edge and the panel shadow, 20px radius. Parts take the 6px radius. Reading sections use rules, not boxes: 1px hairlines.

## Motion

- Scroll: one ambient canvas and one CSS loop at most, both paused off screen.
- Reveals: none stated. Levels ease, never jump.
- Hover: slow and breathing, long duration, ease in-out. A control presses 1px down.
- Source: TBD. The source states one generated canvas plus CSS, no library named.
- Reduced motion: a still night, every part at its sample level. Sound plays only after a press of Listen, and Stop or Esc ends it.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Machined part: a panel in a top-to-bottom gradient with the light edge and the panel shadow. A recessed bed with an inset shadow holds vertical faders with knurled caps, a lit accent index line, and a sunk slot whose glow fills to the level.
- Fader: a real input with a slider role and keyboard steps. Tick scales either side.
- Drawn night: the hour drawn as light on one generated canvas. Fine slow streaks for rain, long soft lines for wind, a far row of lit points on a low horizon, whatever the sounds are. Never a photograph behind the head, never a star or a moon.
- Grain: a 160px canvas noise tile, soft-light at 0.35 to 0.55, on the night and in panels only.
- Machined pill: a 52px pill, gradient with the light edge and the part shadow, 1px border. The primary is the accent, lit from inside.

## Don't

- No italic head and no heavy head. The display stays upright at 400 and 500.
- No starfield, no moon, no navy-to-violet gradient, no stock sleeper.
- No plastic or flat control on the instrument. Parts are machined, lit from above, one light.
- No drawn waveform or equaliser. Levels live on faders and lines.

## On mobile

- Sound plays only after a press of Listen. Stop or Esc ends it. That rule holds at any width.
- Faders and curves are real inputs with keyboard steps, so they stay operable on small screens.
- Controls stay pills at 52px. Panels keep their 20px radius, parts their 6px radius.
- Anything else about the small-screen layout: TBD. The source does not state it.

## Best for / avoid

- Best for: sleep, sound, soundscapes, audio, night, rest, calm, wellness, meditation, white noise, ambient listening, headphones, wind down, bedtime, quiet, breathing, subscription audio apps.
- Avoid for: glossy wellness apps, star-and-moon night pages, and anything that needs loud colour or fast motion.

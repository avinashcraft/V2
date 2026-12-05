# Lumen - DRAFT

Status: DRAFT. Written fresh in V2's own words from theme library - no text or code copied from the source. Values below come only from what the source states; anything the source did not publish is marked TBD and must be set at review. Photo: theme library, MIT.

---
name: Lumen
slug: lumen
genre: atmospheric
source: "Reference: theme library (MIT), inspired by"
photo: lumen.jpg
---

# Lumen

A night console with a literary voice. Violet black ground, near white ink, Instrument Serif set all in lowercase and a step large over Geist, hairline wells and one molten brass signal. Cool dark, warm light: the warmth is rationed to the brass and one rose verb, so the page reads engineered and quietly lit at once. The product is the picture. It is not a neon dark mode, an orb on black, a glowing object, a purple poster or a serif magazine.

Design keywords (say these words to ask for this style): lumen · night console · violet black · lowercase Instrument Serif · molten brass · rose verb · blueprint grid · inference · model · tokens · latency.

## Tokens

```css
:root {
  --color-paper: oklch(12.5% 0.027 290); --color-paper-2: oklch(16% 0.03 290); --color-paper-3: oklch(20% 0.032 290);
  --color-ink: oklch(96% 0.01 300); --color-ink-2: oklch(85% 0.017 298); --color-muted: oklch(69% 0.026 295);
  --color-rule: oklch(27% 0.034 290); --color-rule-2: oklch(36% 0.04 292); --rule-blueprint: oklch(96% 0.01 300 / 0.05);
  --color-accent: oklch(80% 0.15 62); --color-accent-2: oklch(72% 0.15 12); --color-accent-ink: oklch(14% 0.028 290);
  --color-live: oklch(80% 0.13 155); --color-focus: oklch(80% 0.15 62);
  --font-display: "Instrument Serif", ui-serif, Georgia, serif; --font-body: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 10px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: 0 28px 64px -30px oklch(4% 0.02 290 / 0.8);
  --tracking-display: -0.015em; --display-weight: 400;
}
```

A second drop, `day` (from the source): bone oklch(97% 0.008 290) under ink oklch(18% 0.02 290), an indigo oklch(46% 0.24 268) signal with bone text, the verb in oklch(56% 0.16 18).

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Instrument Serif | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Geist | Free (OFL, Google Fonts) | fonts.google.com |
| Mono (readouts and code only) | Geist Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that it is not free, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: one lowercase head, one subhead, one or two actions on the violet black ground; the hero leads with the product's own surface.
- Headline style: Instrument Serif 400, roman, all lowercase, tracking -0.015em, line height 0.95 to 1.02. The face is narrow and light, so it sets one step large: section heads at display small, the hero head at its cap and beyond.
- Subhead: Geist 400 and 500, tabular numerals wherever a figure appears.
- Buttons: a solid brass pill with dark text beside a hairline pill in rule-2, both lowercase, 44 to 48px.
- What the hero leads with: the one rose verb in the hero head, underlined with a line that draws in once.

## Sections

- A path as a diagram: a real system drawn in hairline nodes and connectors, the slow path in muted mono, the product's path ruled in brass, each node a step the request really takes.
- The product's own surface: a request beside its response in one well split by a hairline, lowercase tabs, the status beneath as Geist Mono readouts; or a console screen at full size with its live state in `--color-live`.
- A chart in a well: over the blueprint grid, the variable in ink-2 at half strength, the one thing the product holds fixed as a brass line, the axis in mono.
- A figure or a rate card: one measured value in Instrument Serif at display size with its unit in mono, or rates as hairline rows of tabular figures under a lowercase head.
- Bands: paper-2, two a page at most. No accent field, and a night page never takes a bone band.
- Buttons everywhere: brass pill primary, hairline pill secondary. Links take a brass underline on hover. Inputs sit on paper inside a band, 1px rule-2, 10px radius, the brass focus ring.
- Cards: hairlines contain. 1px rule on wells, rows and inputs, rule-2 on a control's edge; 10px radius on surfaces, pills on controls and tags. Depth is a lightness step from paper to paper-3. A surface that must lift trades its hairline for the card shadow in the ground's own dark. Never a glow, a halo or a coloured shadow.

## Motion

- Scroll: not specified by the source. Keep motion to one reveal and state changes.
- Reveals: one only. The verb's underline draws in once over a long duration. Otherwise state only: a hairline pill takes paper-2 on hover, a streamed answer types once. No ambient loop, no breathing light, no stagger.
- Hover: a hairline pill takes paper-2; a link takes a brass underline.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` - no motion when set.

## Parts (separable - a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is written so it can be lifted out alone - on one button or one section - in the theme's own tokens. The agent never forces the whole theme when the user asked for one piece (see V2-541).

- Hover: a hairline pill takes paper-2 on hover; a link takes a brass underline.
- Verb underline: the one rose verb in the hero head, with a 1px underline that draws in once.
- Blueprint grid: 1px blueprint lines on a 48px pitch, inside one well or band and never under running text.
- Brass under 5 percent: the brass stays under 5 percent of a screen, the primary fill, the focus ring, a link's hover, one line or readout. The rose belongs to the verb; `--color-live` to a live state only.

## Best for / avoid

- Best for: inference, models, LLMs and AI tools; agents, voice and synthesis; APIs, GPUs, serverless runtimes and tokens; latency, open models, developer tools, research labs and ML platforms.
- Avoid for: neon dark mode; purple posters; serif magazines; glowing objects and orbs on black.

## Don't

- Never a drawn or generated light. No orb, lamp, ring, halo or glowing object behind or beside a head.
- Never let the violet climb. A violet field or a violet to blue gradient is the generated look.
- Never colour a noun, never a second accented word. One verb, in the hero.
- Never sentence case heads, and never a head at the plain section size. This face reads thin there.
- Never a warm ground or a third warm colour. The brass and the rose verb carry all the warmth.

## On mobile

- TBD - the source states no mobile behaviour. Keep the lowercase heads a step large, the hairline wells and the brass under 5 percent; do not add a glow or a violet field to fill small screens.

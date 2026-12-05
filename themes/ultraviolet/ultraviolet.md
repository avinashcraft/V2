# Ultraviolet — DRAFT

Status: DRAFT. Written fresh in V2's own words from the theme library theme
— no text or code copied from the source. Values below come only from
what the source states; anything the source did not publish is marked
TBD and must be set at review. Photo `ultraviolet.jpg` copied from
theme library with attribution (theme library, MIT).

---
name: Ultraviolet
slug: ultraviolet
source: "Reference: theme library (MIT), inspired by"
photo: ultraviolet.jpg (theme library, MIT)
genre: modern-minimal
---

# Ultraviolet

A producer's tool in one pigment. Lavender paper, or a violet-black
night. One saturated violet in two strengths. Outfit set lowercase on
every head and control, pills throughout, depth held to a hairline,
photographs pulled into the violet. It reads quick, exact and young
without raising its voice. It is NOT a purple-gradient startup page,
and NOT a neon club flyer.

Design keywords (say these words to ask for this style): ultraviolet ·
violet · lowercase · Outfit · music · stems · remix · DJ · producer ·
waveform · pills · lavender.

## Tokens

```css
:root {
  --color-bg: oklch(95% 0.02 300);         /* lavender paper */
  --color-surface: oklch(92% 0.03 300);
  --color-surface-2: oklch(89% 0.035 300);
  --color-ink: oklch(18% 0.02 300);
  --color-ink-2: oklch(28% 0.03 300);
  --color-muted: oklch(46% 0.05 300);
  --color-rule: oklch(84% 0.04 300);
  --color-rule-2: oklch(70% 0.08 295);
  --color-accent: oklch(50% 0.25 290);     /* saturated violet */
  --color-accent-deep: oklch(43% 0.22 290);
  --color-accent-soft: oklch(86% 0.08 295);
  --color-accent-ink: oklch(97% 0.01 300);
  --color-focus: oklch(50% 0.25 290);
  --font-display: "Outfit", ui-sans-serif, system-ui, sans-serif;
  --font-body: "Onest", ui-sans-serif, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 16px;
  --radius-button: 999px;
  --shadow-card: 0 1px 2px oklch(18% 0.02 300 / 0.06);
}
```

Colourways: `record`: ground `oklch(50% 0.25 290)`, ink
`oklch(95% 0.02 300)`, the accent turns white `oklch(99% 0.005 300)`
with violet text on it, rule `oklch(72% 0.14 292)`. `night`: ground
`oklch(14% 0.02 290)`, paper-2 `17.5% 0.025 290`, paper-3 `21% 0.03
290`, ink `92% 0.04 300`, ink-2 `80% 0.05 300`, muted `68% 0.06 300`,
rule `28% 0.04 290`, rule-2 `44% 0.07 292`, accent `55% 0.25 290`,
deep `48% 0.24 290`, soft `36% 0.09 293`, focus `62% 0.22 290`.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Outfit 500, lowercase | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Onest 400 | Free (OFL, Google Fonts) | fonts.google.com |
| Mono | JetBrains Mono (code only) | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the product's own waveforms across ten or twelve columns,
  one stem to a row under hairlines, a bar ruler above in the label
  voice. The played part violet, the rest soft. It carries the hero
  with no photograph and no frame.
- Headline style: Outfit 500, lowercase, line height 1. Lowercase is
  the material: heads, nav links, buttons and pills never carry a
  capital.
- Subhead: Onest 400, sentence case, line height 1.55. Prose is the
  one place a capital appears.
- Buttons: a violet filled pill with light text beside an inset
  outlined one with a 1.5px ink ring, both Outfit 500 lowercase. Inside
  a violet field the filled pill turns white with violet text.
- What the hero leads with: the lanes. Real waveforms in violet are
  the first thing a visitor sees.

## Sections

- Hairlines: 1px rule colour between rows; pills and outlined controls
  carry 1.5px of rule-2. No borders on cards; a surface is a step to
  paper-2.
- Radius: pills on every control and tag, 16px on surfaces, screens
  and photographs. Nothing square.
- Depth: none on paper, a whisper of shadow under a raised surface.
  No blur, no glow, no gradient.
- Bands: a paper-2 band, an ink band, or one violet field in the
  record colours. Two a page at most.
- The product sits plain on paper-2 or bleeds off its edge, never in a
  bezel. A waveform is real line work, its played part in the violet,
  its rest in accent soft.
- Photographs: the night around the music, hands on a mixer, a booth,
  a crowd lit from the stage seen from behind. Tinted violet, 16px
  radius, a 1px inset ring of ink at 8 percent. Type over one only on
  an ink scrim. Faces never lead. No texture.
- Buttons everywhere: violet filled pill primary, inset outlined pill
  secondary. Links underline in violet on hover. Inputs are pills with
  a 1.5px rule-2 inset ring that turns ink on focus. Toggles, solo and
  mute, are small pills that fill violet when pressed.
- Cards: a surface is a step to paper-2 at 16px radius, no border.

## Motion

- Scroll: nothing on scroll.
- Reveals: at most one settle on load, from an already visible default.
- Hover: micro colour transitions on pills; a lane dims or lights as a
  toggle moves.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: micro colour transitions on pills; a lane dims or lights as a toggle moves.
- Waveform lanes: real line work, played part violet, rest soft, one stem to a row under hairlines.
- Pill: every control and tag a pill, 1.5px inset ring on outlined ones, violet fill when pressed.
- Record field: one band in the violet holding a working drop zone or form, the white pill its only fill.
- Motion: quick and dry. Colour changes only, at most one settle on load. Nothing spins or loops.

## Best for / avoid

- Best for: music and audio tools, stems, remix and DJ products,
  producers, players and streaming, tempo and playlists, creator apps.
- Avoid for: purple-gradient startup pages, neon club flyers, pages
  that need a second colour or square controls.

## Don't

- Never a capital in a head, a nav link or a button.
- Never a second chromatic colour, in a photograph either; the violet is the only one.
- Never a purple-to-pink gradient, a mesh behind text or a glow.
- Never square controls or 4px radii; Ultraviolet is round.

## On mobile

- TBD: the source states no mobile layout. Keep the pills thumb
  sized, the waveforms full width, and the lowercase heads short.

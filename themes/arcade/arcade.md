---
name: Arcade
slug: arcade
source: "Reference: theme library (MIT), inspired by"
photo: arcade.jpg
genre: playful
---

# Arcade

Photo: theme library, MIT.

A late-night cabinet. An aubergine ground under a CRT screen, Bungee capitals split in RGB over Chivo, Silkscreen figures, hard offset shadows, and two loud inks that take turns like two players. Photographs come through the screen, tinted in the lead colour. It is loud through colour, lettering, light and press physics, never through drawn props. It is not a neon synthwave poster, and it is not a pixel-art game page.

## Tokens

```css
:root {
  --color-paper: oklch(14% 0.04 312); --color-paper-2: oklch(18.5% 0.042 312); --color-paper-3: oklch(23% 0.045 312);
  --color-ink: oklch(95% 0.014 315); --color-ink-2: oklch(87% 0.018 315); --color-muted: oklch(71% 0.024 315);
  --color-rule: oklch(34% 0.05 312);
  --color-accent: oklch(66% 0.215 40); --color-accent-2: oklch(88% 0.195 115); --color-accent-ink: oklch(14% 0.04 312);
  --color-focus: oklch(88% 0.195 115);
  --color-crt-r: oklch(63% 0.24 25); --color-crt-g: oklch(80% 0.25 140); --color-crt-b: oklch(60% 0.24 265); --color-crt-c: oklch(78% 0.14 200); --color-shade: oklch(8% 0.02 315);
  --font-display: "Bungee", "Impact", sans-serif; --font-body: "Chivo", ui-sans-serif, sans-serif; --font-outlier: "Silkscreen", monospace;
  --radius-card: 4px; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 2px;
  --shadow-card: 6px 6px 0 var(--color-accent-2);
  --tracking-display: 0; --display-weight: 400;
}
```

Colourways, stated in the stamp: `ember` (the block above), `sodium` (80% 0.165 72 over 60% 0.145 242 on 14% 0.030 300) or `oxblood` (83% 0.150 90 over 58% 0.200 25 on 16% 0.028 330). Screen: `grille` (1px vertical RGB stripes at low alpha) or `mask` (a triad dot lattice on a 3px pitch). Never mix two colourways or two screens on a page.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Bungee | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Chivo | Free (OFL, Google Fonts) | fonts.google.com |
| Figures | Silkscreen | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the screen layer over the ground, one Bungee line at display size, the score line of figures beneath it.
- Headline style: Bungee 400, uppercase, untracked, line-height 1.02, under 28 characters, with the RGB split: 1 to 2px of red one way and cyan the other, zero blur. One split line per screen.
- Subhead: Chivo 400, lilac-white ink, short lines, verbs first.
- Buttons: an ember fill, Chivo 700, a 2px ink border and the acid offset shadow, beside the same surface unfilled.
- What the hero leads with: the night, the hour, the door price, the machines, said over the noise in one Bungee line.

## Sections

- Figures as a score line: real numbers in Silkscreen at display size and up, ember and acid alternating, parted by 2px verticals across twelve columns.
- Two-player comparison: two wells side by side, one keyed ember and one acid, rows matched across them. The inks are the players, nothing is drawn.
- A timetable or price list as a menu: rows of Silkscreen times or prices against Chivo 900 titles on hairlines, one cursor row lit ember.
- Statement and working control: one Bungee line at display size on the ember field, or the press surface as a stepper with a running total in Silkscreen at display size.
- Buttons everywhere: ember primary with the acid offset, unfilled secondary. Hover moves away from the shadow, active slams toward it.
- Cards: wells on paper-2 with a 2px rule, 4px radius, the zero-blur acid offset on anything pressable. Never blur.

## Motion

- Scroll: none specified by the source. Keep motion to press physics.
- Reveals: none. A cursor row lights on steps(1), no fade. The RGB split may widen 1px on a display line that links.
- Hover: press physics. Hover moves the button away from its shadow, active slams toward it.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Press surface: ember fill, Chivo 700, 2px ink border, acid offset shadow. Hover moves away from the shadow, active slams toward it.
- RGB split: 1 to 2px of red one way and cyan the other, zero blur, on one display line per screen.
- CRT screen: the grille stripes or the dot mask, plus a static scanline, on bands, wells and photographs. Never under running text, never a bezel.
- Cursor row: a list row filled ember with dark type, like a selected menu line, for the one thing a list wants chosen.
- Score figures: Silkscreen 700, tabular, at 40px and up only, in the two inks, with the unit beside it in Chivo 700.

## Best for / avoid

- Best for: game studios, indie games, launch parties, demo nights, hackathons, festivals, meetups, retro and synth nights, club nights, zines. Any loud night that is photographed, not drawn.
- Avoid for: quiet or formal pages, pages that need soft light or gentle type, anything that wants a neon synthwave poster look.

## Don't

- Never magenta and cyan as the pair, never a starfield. The screen is the texture.
- Never a soft shadow, a phosphor glow or a gradient on a button.
- Never a drawn sprite, joystick, controller or pixel character. The night is photographed.
- Never a page of tinted photographs back to back. An ember picture beside an ember picture is one orange wall.

## On mobile

- The Bungee headline stays under 28 characters and keeps its RGB split. One split line per screen.
- Silkscreen figures stay at 40px and up. Smaller, they smear, so do not shrink them to fit.
- Photographs stay big and few, tinted, with a 2px border under the screen. Do not stack tinted photographs back to back.

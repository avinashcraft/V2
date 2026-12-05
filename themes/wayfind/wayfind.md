# Wayfind — DRAFT

Status: DRAFT. Written fresh in V2's own words from the theme library theme
— no text or code copied from the source. Values below come only from
what the source states; anything the source did not publish is marked
TBD and must be set at review. Photo `wayfind.jpg` copied from
theme library with attribution (theme library, MIT).

---
name: Wayfind
slug: wayfind
source: "Reference: theme library (MIT), inspired by"
photo: wayfind.jpg (theme library, MIT)
genre: modern-minimal
---

# Wayfind

Public signage set as a page. Cool grey paper, blue-black ink, every
glyph in Chivo Mono, a sober grotesk cut to the fixed cell of a
departure board. Square 2px ink borders, ink plates that carry a sign,
cobalt for what is live and amber for figures on ink. The mono is the
board's face and the borders mark the way. It reads in daylight, at a
glance, from three metres. It is NOT a developer tool, NOT a dark
terminal, and NOT a retro departures pastiche.

Design keywords (say these words to ask for this style): wayfind ·
wayfinding · transit · departures · timetable · Chivo Mono · signage ·
platform · cobalt live · amber figures · square borders.

## Tokens

```css
:root {
  --color-bg: oklch(95.5% 0.006 250);      /* cool grey paper */
  --color-surface: oklch(91% 0.009 250);
  --color-surface-hi: oklch(99.5% 0.005 250);
  --color-ink: oklch(16% 0.014 262);       /* blue-black ink */
  --color-ink-2: oklch(29% 0.014 262);
  --color-muted: oklch(47% 0.016 260);
  --color-rule: oklch(80% 0.011 250);
  --color-ink-rule: oklch(34% 0.014 262);
  --color-accent: oklch(51% 0.22 264);     /* cobalt, for what is live */
  --color-accent-2: oklch(81% 0.16 82);    /* amber, for figures on ink */
  --color-accent-ink: oklch(99.5% 0.003 250);
  --color-focus: oklch(51% 0.22 264);
  --font-display: "Chivo Mono", ui-monospace, monospace;
  --font-body: "Chivo Mono", ui-monospace, monospace;
  --radius-card: 0;
  --radius-button: 999px;
  --shadow-card: 0 24px 40px -24px oklch(8% 0.01 260 / 0.6);
}
```

Colourways: `night`: paper `oklch(15% 0.012 262)`, ink
`oklch(96% 0.005 250)`, rule `oklch(31% 0.014 262)`, cobalt lifts to
`oklch(62% 0.2 264)`. `signal`: paper `oklch(51% 0.22 264)` cobalt,
ink white, rule `oklch(75% 0.12 264)`; the cobalt button becomes the
ink one.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Chivo Mono 800 | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Chivo Mono 400 / 500 | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: one number in 800 at display size inside a bordered plate,
  its unit beside it, and a station picker of square cells joined edge
  to edge that changes it. Or the route as three or four plates in a
  row, each holding one instruction and its figure, joined by a 2px
  ink rule like a corridor sign.
- Headline style: Chivo Mono 800, line height 0.98, sentence case. A
  mono line runs wide, so the h1 caps at 4.75rem and a head stays short
  enough to read in one look.
- Subhead: Chivo Mono 400, line height 1.55, tabular numbers on
  everything.
- Buttons: a cobalt filled button beside a transparent one with a 2px
  ink border, both square, Chivo Mono 800, sentence case, 48 to 52px.
- What the hero leads with: the sign. One bordered plate with its
  figure is the first thing a visitor reads.

## Sections

- Rules: 2px ink borders on every surface, wells, plates, buttons,
  the underside of a nav, a table's head rule. Row dividers are 1px
  in rule colour, or ink-rule on ink.
- Radius 0 everywhere except pills. Depth is borders. The shadow sits
  only under a surface that floats over another.
- The plate: a square field of ink, or amber under ink text, inside a
  2px border, holding one instruction and its figure, the way a sign
  holds a platform number.
- Bands: paper-2, an ink band where figures turn amber, or one cobalt
  field in the signal colours. Two bands a page at most.
- Photographs: the network at eye level, platforms, tiled walls, a
  train in, stairs up to daylight. People only from behind and moving.
  Square, inside the 2px ink border. Type never sits on the picture,
  only on a plate inside the frame. Captions name the station or the
  line. A phone screen built from the product takes a 9:19.5 frame in
  that border, never a drawn bezel.
- Buttons everywhere: cobalt primary, ink bordered secondary, both
  square. A choice set is square cells sharing 2px borders; the chosen
  cell fills ink with paper text. Links are ink, underlined, cobalt on
  hover. Inputs are square, 2px ink border on paper-3.
- Cards: bordered plates and wells, not soft cards. No texture, no
  gradient.

## Motion

- Scroll: no reveal on scroll.
- Reveals: none. Rows update in place.
- Hover: micro colour changes in steps of one. A live dot blinks once
  when a row updates. It never loops.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: micro colour changes in steps of one; a live dot blinks once when a row updates.
- Plate: a square field of ink, or amber under ink text, inside a 2px border, holding one instruction and its figure.
- Departure board: a table on the ink band, destination in 500, minutes in 800 amber, a late row as an amber fill under ink text.
- Route steps: three or four plates in a row, each one instruction and its figure, joined by a 2px ink rule.
- Motion: departure-board stiff. Rows update in place, no reveal on scroll, the live dot never loops.

## Best for / avoid

- Best for: transit, metro and rail, stations and wayfinding,
  departures and timetables, live maps, commutes, platforms and
  signage, logistics and operations, schedules and mobility, travel,
  trips, journeys, itineraries, bookings, flights and airports.
- Avoid for: developer tools, dark terminals, retro departures
  pastiches, pages that need proportional type or rounded cards.

## Don't

- Never a proportional face anywhere, not even for prose.
- Never amber as a text colour on the paper; it belongs on ink or under ink text.
- Never a third bright colour, except a network's own line colours as small squares beside their names.
- Never rounded cards or soft shadows on cards; Wayfind is bordered.
- Never a drawn platform, train or carriage row standing in for the place; photograph the station, build the screen.

## On mobile

- TBD: the source states no mobile layout. Keep the plates square,
  the head short enough to read in one look, and the departure rows
  to one line each.

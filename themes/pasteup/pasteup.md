---
name: Paste-up
slug: pasteup
source: "Reference: theme library (MIT), inspired by"
photo: pasteup.jpg
genre: playful
---

# Paste-up

Photo: theme library, MIT.

A hand-made flyer pinned to a board. Kraft board, near-black toner, big condensed capitals over a serif galley, white copy paper lifted on real paper shadows, and one sheet of fluorescent yellow. Photos come off the copier in hard black and white, greys crushed. The look lives in the paper, the tilt and the lift. It is not a grunge texture pack, not a scrapbook of stickers and tape, and not a clean modern poster.

## Tokens

```css
:root {
  --color-paper: oklch(73% 0.068 70); --color-paper-2: oklch(66% 0.072 68); --color-paper-3: oklch(97% 0.008 90);
  --color-ink: oklch(17% 0.01 60); --color-ink-2: oklch(24% 0.014 60); --color-muted: oklch(28% 0.026 62);
  --color-rule: oklch(50% 0.055 68); --color-rule-2: oklch(84% 0.012 85);
  --color-accent: oklch(93% 0.2 112); --color-accent-ink: oklch(17% 0.01 60); --color-focus: oklch(17% 0.01 60);
  --font-display: "League Gothic", Impact, sans-serif; --font-body: "Newsreader", Georgia, serif;
  --radius-card: 0; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: 0 1px 0 oklch(18% 0.01 60 / 0.2), 0 4px 10px oklch(18% 0.01 60 / 0.12);
  --shadow-sheet: 0 14px 30px oklch(18% 0.01 60 / 0.26), 0 2px 4px oklch(18% 0.01 60 / 0.14);
  --tracking-display: 0.01em; --display-weight: 400;
}
```

The fluorescent is a paper, not an ink. It carries toner type and is never type itself. Two more boards exist in the source: a black wall board (ground `oklch(21% 0.012 60)`, toner `oklch(94% 0.012 90)`, muted `oklch(70% 0.015 80)`, fibre at 0.35 screen) and a sugar paper board (ground `oklch(84% 0.035 150)`, toner `oklch(22% 0.02 160)`, muted `oklch(42% 0.03 160)`, fibre at 0.4 multiply). The kraft board above uses fibre at 0.5 multiply.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | League Gothic | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Newsreader | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a wall of flyers. The date, count, price and deadline each get their own sheet in poster-size capitals, mixed spans and heights, overlapping by a few pixels, two or three tilted, one on the fluorescent sheet. No photograph among them.
- Headline style: League Gothic 400, uppercase, line-height 0.92, never under 28px. A flyer head or a figure runs up to twice display size.
- Subhead: Newsreader 400 or 500 at 18px, line-height 1.5. Italic is emphasis in running text only.
- Buttons: primary is the fluorescent sheet with toner type on a hard 4px 4px 0 ink offset; secondary is copy paper on the same offset. Both in Newsreader 500 at 15px.
- What the hero leads with: the facts, big and pasted up. Date, door, price, table number.

## Sections

- The facts as a wall of flyers: each fact on its own sheet, poster capitals, slight tilts, one fluorescent sheet.
- A typed sheet: a timetable, price list or where-and-when as a ruled table on one copy sheet at a slight tilt, left column in League Gothic, the rest in Newsreader.
- The toner band: one line in League Gothic at display size or larger, board-coloured type on toner, across ten columns.
- The form as a sheet: fields on copy paper, square, on a hard offset, beside its head and the deadline set big on the board.
- Buttons everywhere: fluorescent primary with toner type, copy-paper secondary, both on a hard ink offset. Hover drops the button 1px into its offset, press drops it 4px.
- Cards: there are no boxes here. A well is a sheet of copy paper on the card shadow, a raised sheet takes the sheet shadow. Radius 0. Hairlines part rows on the board, lighter hairlines on a sheet.

## Motion

- Scroll: none specified. Nothing floats, nothing reveals.
- Reveals: none. Paper physics only.
- Source: TBD. The source states paper physics only, no library named.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a button drops 1px into its hard offset on hover and 4px on press, over the micro duration. Nothing else moves.
- Tilt: a sheet or a photograph may sit 0.5 to 2 degrees off square, three tilted surfaces a screen at most. Inputs, tables and long reading stay square.
- Fluorescent sheet: the accent fills the primary control and one sheet a screen, with toner type on it. Never a band, a head or a word on the board.
- Paper lift: a sheet of copy paper on the card shadow, a raised sheet on the sheet shadow. Radius 0.
- Fibre wash: a low-frequency tan tint on a kraft band at the board opacity and blend. Never on a sheet or under running text.

## Don't

- No paste-up props: no tape, stickers, stamps or scrawled notes.
- No word set apart in a head: no cut-out word, no yellow word, no italic word.
- No soft shadow on a control. Controls sit on a hard ink offset.
- No grunge overlay, no torn edge, no photograph in colour.

## On mobile

- Tilt stays within the stated limit: three tilted surfaces a screen at most.
- Inputs, tables and long reading stay square at any width.
- Photographs are never full-bleed. They print on a copy sheet with a 10 to 16px margin and lift, or straight onto the board.
- Anything else about the small-screen layout: TBD. The source does not state it.

## Best for / avoid

- Best for: zines, print fairs, book fairs, markets, festivals, gigs, workshops, night markets, flea markets, indie collectives, community launches, loud flyer-style announcements.
- Avoid for: clean modern posters, corporate pages, luxury brands, and anything that needs a polished or quiet look. Also avoid for pages that need colour photography, since photos here are black and white only.

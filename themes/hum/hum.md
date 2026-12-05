# Hum - DRAFT

Status: DRAFT. Written fresh in V2's own words from theme library - no text or code copied from the source. Values below come only from what the source states; anything the source did not publish is marked TBD and must be set at review. Photo: theme library, MIT.

---
name: Hum
slug: hum
source: "Reference: theme library (MIT), inspired by"
photo: hum.jpg
genre: playful
---

# Hum

Cut paper made by hand, cheerful without turning childish. Cream paper with a visible grain and fibre, sheets torn along their edges so a pale core shows, card stock you can press, all lit from the top left. Chillax runs from head to label in a blue-black ink. Three accents never blend: pear for the action, blue for links, coral for one loud moment, and mint means growth. It is not a pastel nursery template, not a rainbow page, and not clip art.

Design keywords (say these words to ask for this style): hum · cut paper · torn edges · grained cream paper · pear yellow · Chillax · card stock · daily habit · streak · playful · alive.

## Tokens

```css
:root {
  --color-paper: oklch(97% 0.012 95); --color-paper-2: oklch(94.5% 0.018 95); --color-paper-3: oklch(91% 0.022 95);
  --color-ink: oklch(20% 0.014 255); --color-ink-2: oklch(29% 0.014 255); --color-muted: oklch(47% 0.014 255);
  --color-rule: oklch(87% 0.016 95);
  --color-accent: oklch(87% 0.175 96); --color-accent-deep: oklch(72% 0.16 92); --color-accent-ink: oklch(20% 0.014 255);
  --color-accent-2: oklch(50% 0.17 250); --color-accent-3: oklch(70% 0.2 22);
  --color-mint: oklch(82% 0.15 152); --color-mint-deep: oklch(48% 0.12 155); --color-focus: oklch(50% 0.17 250);
  --color-card: oklch(98.8% 0.007 95); --color-edge: oklch(83% 0.04 88); --color-fringe: oklch(99.2% 0.006 95);
  --color-kraft: oklch(63% 0.085 62); --color-sand: oklch(77% 0.1 76); --color-sugar: oklch(89% 0.035 236);
  --color-hill-1: oklch(94.5% 0.03 118); --color-hill-2: oklch(91.5% 0.045 135); --color-leaf: oklch(64% 0.15 150);
  --font-display: "Chillax", ui-rounded, ui-sans-serif, sans-serif; --font-body: var(--font-display);
  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 24px; --radius-stock: 16px; --radius-input: 14px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: 0 1px 2px oklch(20% 0.014 255 / 0.06), 0 12px 28px -14px oklch(20% 0.014 255 / 0.22);
  --shadow-paper: drop-shadow(0 0 0.6px oklch(20% 0.014 255 / 0.32)) drop-shadow(1.5px 2.5px 1.5px oklch(20% 0.014 255 / 0.1)) drop-shadow(6px 14px 16px oklch(20% 0.014 255 / 0.13));
  --tracking-display: -0.03em; --display-weight: 600;
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); --ease-snap: cubic-bezier(0.22, 1, 0.36, 1);
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Chillax | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Body | Chillax | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Mono (code only) | Geist Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that it is not free, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: the product moment built large as card stock tiles on a torn kraft strip, words pressed one by one into their accent; the hero leads with the paper, not a picture.
- Headline style: Chillax 600, sentence case, line height 1.02 to 1.05, tracking -0.03em, blue-black ink. Figures at display size or larger, their unit a step smaller.
- Subhead: Chillax 500 at 17 to 19px, line height 1.5. Emphasis is a pear highlighter band behind the words, never inside a head.
- Buttons: card stock, 54px tall, 16px radius, grain and fibre on the fill, an inset highlight on top and a solid 5px edge below. Hover raises the edge to 7px; pressing it drops the edge to 1px. The spring runs on the primary only.
- What the hero leads with: torn paper and one pressed tile that pops into its accent.

## Sections

- Growth set in type: a bed of plants made of Chillax glyphs on torn soil, filling as the numbers say, shown in states a row of pills switches.
- Figures on the pear field: three or four numbers at display size in ink on one pear sheet, each unit beneath in 500.
- A choice as card stock pills: a working control on the facts, the result a sentence with its key value in a pear highlighter band.
- Bands: paper-2, a torn ink sheet with paper text, or one pear field. Two a page at most.
- Photographs: bright daylight at a child's height, never a face to camera; torn on one edge, one or two a page.
- Buttons everywhere: pear primary, card stock secondary. Each accent owns a job: pear the primary and the one pear field; blue links and the focus ring; coral one loud fill; mint growth. A chosen pill is ink with paper type.
- Cards: round everywhere, 24px surfaces (28 to 32px for children), 16px card stock, no square corner. Light comes from the top left; shadows fall down and right on every cut sheet.

## Motion

- Scroll: not specified by the source. Keep motion to feedback moments: this style is playful, not restless.
- Reveals: a word pops in its accent and its plant grows; a timer may tear off a scrap of paper as it runs, paused off screen.
- Hover: the primary springs; everything else snaps. Never `scale()`.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` - no motion when set; the end state shows instead.

## Parts (separable - a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is written so it can be lifted out alone - on one button or one section - in the theme's own tokens. The agent never forces the whole theme when the user asked for one piece (see V2-541).

- Hover: the primary springs on its edge, 5px to 7px on hover, 1px when pressed.
- Torn edge: a band, nav bar, photograph or sheet ends in a torn edge with its pale fibre twin standing a pixel proud beneath.
- Pear highlighter: a pear band behind key words in a sentence, never inside a head.
- Card stock control: 54px, 16px radius, grain and fibre on the fill, inset highlight on top, solid 5px edge below.

## Best for / avoid

- Best for: daily habits, streaks and practice; learning and reading; curiosity, mood and energy; friendship, community, kids, family and parents; school, games, puzzles and creative play.
- Avoid for: pastel nursery templates; rainbow pages; clip art pages; anything that needs a serif or a square corner.

## Don't

- Never a serif, never pure white paper, never a square corner.
- Never a clean vector edge on a cut sheet or a shadow that falls up or left.
- Never a gradient between two accents and never a rainbow ground.
- Never emoji, stock icons or a drawn character. Type, paper and the product carry it.

## On mobile

- TBD - the source states no mobile behaviour. Keep the round card stock, the torn edges and the three accents unblended; do not square the corners or add icons to fill small screens.

# Overprint - DRAFT

Status: DRAFT. Written fresh in V2's own words from theme library - no text or code copied from the source. Values below come only from what the source states; anything the source did not publish is marked TBD and must be set at review. Photo: theme library, MIT.

---
name: Overprint
slug: overprint
genre: playful
source: "Reference: theme library (MIT), inspired by"
photo: overprint.jpg
---

# Overprint

A two colour screenprint on cheap stock. Grey newsprint, near black ink, wide heavy Anybody capitals over a plain Archivo body, and two transparent flat inks, teal and orange, that print a deep moss where they cross. Photographs print hard through one pass, as a bill prints them. All in register, flat and square: the noise is scale and two inks, never effects. It is not a retro poster pastiche, a misregistered print or a neon flyer.

Design keywords (say these words to ask for this style): overprint · screenprint · two colour · Anybody capitals · teal pass · orange pass · moss overlap · grey newsprint · gigs · venue · tickets · listings.

## Tokens

```css
:root {
  --color-paper: oklch(91.5% 0.014 92); --color-paper-2: oklch(87.5% 0.018 90); --color-paper-3: oklch(83% 0.021 88);
  --color-ink: oklch(17% 0.008 60); --color-ink-2: oklch(29% 0.01 60); --color-muted: oklch(42% 0.012 70);
  --color-rule: oklch(78% 0.02 85);
  --color-accent: oklch(65% 0.12 212); --color-accent-ink: oklch(17% 0.008 60); --color-focus: oklch(44% 0.1 220);
  --color-accent-2: oklch(71% 0.19 50); --color-accent-2-ink: oklch(17% 0.008 60);
  --color-mix: oklch(35.5% 0.121 142);
  --blend: multiply; --texture-opacity: 0.06;
  --font-display: "Anybody", ui-sans-serif, sans-serif; --font-body: "Archivo", ui-sans-serif, sans-serif;
  --font-outlier: "Archivo Narrow", ui-sans-serif, sans-serif;
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 4px;
  --shadow-card: none;
  --tracking-display: -0.01em; --display-weight: 900; --display-stretch: 140%;
}
```

A second stock, black stock (from the source): ground oklch(20% 0.01 280) under ink oklch(95% 0.01 90), the blend flipped to screen so the overlap goes pale, passes in yellow oklch(88% 0.17 95) and aqua oklch(78% 0.13 200), focus in the aqua. Both passes are fills under ink type, never type, and the moss is what the multiply prints where they cross, never painted.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Anybody | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Archivo | Free (OFL, Google Fonts) | fonts.google.com |
| Small print (days, hours, table heads) | Archivo Narrow | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that it is not free, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: figures as a bill. The times, capacity or price set at poster scale in wide Anybody, each figure on its own pass field; two fields cross by a column so the overlap prints moss, and no letter stands in it.
- Headline style: Anybody 900, set wide at 130 to 150 percent stretch, uppercase, line height 1.0 to 1.02, tracking -0.01em. Figures, times and prices take it at 150 percent with tabular numerals.
- Subhead: Archivo 400 and 600, 16 to 17px, line height 1.5, in ink.
- Buttons: a pass 1 fill with dark type in Archivo Narrow 600 capitals beside a 2px inset ink outline (paper on the ink).
- What the hero leads with: the bill. Who plays, which night, doors, the price, and whether it has sold out.

## Sections

- The listing as a ruled table: under the 4px bar, heads in Archivo Narrow, the act in wide capitals at title size, nights and prices in tabular figures. An on sale cell takes pass 1, a sold out cell takes pass 2.
- Steps as numbered bills: a process as three or four cells under the bar, each numeral wide and heavy, each cell flooded in one pass, alternating.
- A band of ink: the black field with stock type and grain, holding one statement in wide capitals or a form with a pass 1 control.
- Bands: paper-2, the ink with paper type, or one pass field with ink type. Two a page.
- Buttons everywhere: pass 1 primary, ink outline secondary. Pass 1 takes the primary and an open state; pass 2 takes the closed state (sold out). Links are ink with a 2px pass 1 underline that turns ink on hover. Inputs are square in the 2px inset ink outline.
- Cards: radius 0, no shadow, no gradient except a photograph's scrim. Depth by overprint, never a lift. Rules: the 4px ink bar across the top of a list, a table, a figure row or the nav; 1px rule hairlines between rows.

## Motion

- Scroll: not specified by the source. Keep motion to the press: this style does not tween.
- Reveals: none. Nothing reveals, floats or loops.
- Hover: hover pulls the primary through the other pass (teal to orange) at once; press darkens it by an ink step.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` - no motion when set.

## Parts (separable - a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is written so it can be lifted out alone - on one button or one section - in the theme's own tokens. The agent never forces the whole theme when the user asked for one piece (see V2-541).

- Hover: the primary pulls through the other pass at once on hover, teal to orange; press darkens it by an ink step.
- Pass field: a flat fill in pass 1 or pass 2 under ink type, at multiply blend, so where the two cross the stock prints moss.
- Ink bar: a 4px ink bar across the top of a list, a table, a figure row or the nav.
- Bill figure: a time, capacity or price in wide Anybody 900 at poster scale, tabular numerals, each figure on its own pass field.

## Best for / avoid

- Best for: venues, gigs, live music, festivals and clubs; music labels, print studios, bars and nightlife; posters, tickets, events, listings and doors; two colour screenprint, punk and zine work.
- Avoid for: retro poster pastiche; misregistered prints; neon flyers; anything that needs a third ink or a photograph in colour.

## Don't

- Never a third ink. The moss is printed by the overlap, never mixed into a fill, a control or a letter.
- Never out of register or set apart. No echo, no offset copy, no recoloured word, no ghosted second head.
- Never a photograph in colour, or one printed through both passes.
- Never shapes drawn to show the overprint off. The passes print surfaces the page already has.
- Never lowercase or narrow display. The heavy grotesk is shouted and wide.

## On mobile

- TBD - the source states no mobile behaviour. Keep the wide heavy capitals, the two passes and the moss overlap; do not add a third ink, a colour photograph or drawn shapes to fill small screens.

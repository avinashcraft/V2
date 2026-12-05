---
name: Editorial
slug: editorial
source: "Reference: theme library (MIT), inspired by"
photo: editorial.jpg (theme library, MIT)
genre: editorial
---

# Editorial

A contemporary magazine voice. Warm white uncoated stock, printed black ink with a faint cool tilt that runs through the reading text too, Bricolage Grotesque at 800 squeezed to width 75 for every head, Source Serif 4 for reading and the standfirst, square corners, a heavy ink rule over 1px hairlines, one printer's green. The condensed head, the serif standfirst and the rule carry it, not ornament. Not a serif literary journal, not cream with terracotta, not a gallery of captioned photographs.

## Tokens

```css
:root {
  --color-paper: oklch(97% 0.007 86); --color-paper-2: oklch(94% 0.010 86); --color-paper-3: oklch(91% 0.012 84);
  --color-ink: oklch(16% 0.012 280); --color-ink-2: oklch(29% 0.011 280); --color-muted: oklch(48% 0.010 75);
  --color-rule: oklch(85% 0.009 85); --color-rule-2: oklch(64% 0.010 80);
  --color-accent: oklch(49% 0.130 152); --color-accent-ink: oklch(98% 0.005 88); --color-focus: oklch(52% 0.135 152);
  --font-display: "Bricolage Grotesque", ui-sans-serif, sans-serif; --font-body: "Source Serif 4", ui-serif, Georgia, serif;
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-heavy: 4px; --shadow-card: none;
  --tracking-display: -0.012em; --display-weight: 800;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Bricolage Grotesque | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Source Serif 4 | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: marquee hero. A heavy ink rule opens the section, the head flush under it. The condensed head, the serif standfirst and the rule do the work.
- Headline style: Bricolage Grotesque 800 with width 75 and optical size 96, tracking -0.012em, sentence case, roman. Line-height 0.92 at hero size. One weight and one colour per head. A lone hero word may run at twice display size.
- Subhead: the standfirst, Source Serif 4 at lead size up to small display size, ink, line-height 1.2 at the large end.
- Buttons: an ink-filled square block (paper on ink) beside a 1px ink-outlined block, both in the label face, 48px tall. A tag may be the one filled green rectangle.
- What the hero leads with: the head and the standfirst. A cover line and its argument in one breath.

## Sections

- Contents as rows: under the heavy rule, three to six hairline rows, a title in the condensed head at about 40px on the left, its standfirst in the serif on the right, a page or date in the display face at the far edge.
- The standfirst as a statement: one or two sentences in Source Serif at small display size, ink across ten columns under the heavy rule.
- Figures reversed out: on the ink band, three or four of the real numbers in the condensed head at display size, parted by hairlines, labels beneath.
- The order as a spec sheet: a form on the paper-2 well, its facts in a ruled table beside the fields, the total in the display face, updated as the quantity changes.
- Buttons everywhere: ink-filled square primary, outlined square secondary.
- Cards: none. A well is paper-2 under a rule-2 hairline, never a raised card. Radius 0 on everything.

## Motion

- Scroll: no scroll motion. No reveal, nothing on scroll.
- Reveals: none. Content is visible by default.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hover: a green underline grows under a link over a short duration. A block darkens one step.
- Heavy rule: a 4px ink rule opens a section or a table, the head flush under it. 1px hairlines part rows, columns and figures.
- Standfirst: Source Serif 4 at lead to small display size, ink, line-height 1.2 at the large end. A quotation takes the italic; italic never enters a head.
- Green under 5%: green stays under 5% of a screen. A hover, one tag, the focus ring.

## Best for / avoid

- Best for: magazines, editorial, features, culture, fashion, design annuals, interviews, longform, publications, issues, contemporary art direction, profiles, lookbooks, brand stories, journals, city guides.
- Avoid for: serif literary journals, cream with terracotta, galleries of captioned photographs, pages that need rounded corners, shadows or a second accent.

## Don't

- Never a serif head; Source Serif 4 sets reading text, standfirsts and quotations, never an h1 to h3.
- Never Bricolage at its default width; without width 75 the head loses the magazine proportion.
- Never a rounded corner, a pill, a shadow, or a rule in green.
- Never two picture sections in a row; follow each with rows, a standfirst or the figures.
- Never an all-caps shout; sentence case, tight, magazine-modern.

## On mobile

- TBD — the source does not state mobile behaviour.

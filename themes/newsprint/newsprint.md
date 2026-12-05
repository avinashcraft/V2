# Newsprint - DRAFT

Status: DRAFT. Written fresh in V2's own words from theme library - no text or code copied from the source. Values below come only from what the source states; anything the source did not publish is marked TBD and must be set at review. Photo: theme library, MIT.

---
name: Newsprint
slug: newsprint
genre: editorial
source: "Reference: theme library (MIT), inspired by"
photo: newsprint.jpg
---

# Newsprint

A broadsheet in a browser. Pale newsprint stock, warm black ink, a blunt Zilla Slab head over a calm Spectral book serif, hairlines and column rules for ordinary breaks, a double rule for the major ones, and a dried brick signal that never fills anything. Photographs run in black and white with a caption, as a paper prints them. It reads reported and edited, not decorated. It is not a magazine of rounded cards, not a sans serif blog, and not the cream editorial template with a terracotta button.

Design keywords (say these words to ask for this style): newsprint · broadsheet · Zilla Slab · Spectral · dried brick · column rules · double rule · journalism · longform · agate listings.

## Tokens

```css
:root {
  --color-paper: oklch(94% 0.011 92); --color-paper-2: oklch(90.5% 0.015 88); --color-paper-3: oklch(87% 0.017 86);
  --color-ink: oklch(17% 0.012 60); --color-ink-2: oklch(27% 0.012 58); --color-muted: oklch(46% 0.014 60);
  --color-rule: oklch(68% 0.016 75); --color-rule-2: oklch(34% 0.012 60);
  --color-accent: oklch(44% 0.13 32); --color-accent-ink: oklch(95% 0.012 90); --color-focus: oklch(48% 0.17 32);
  --font-display: "Zilla Slab", ui-serif, Georgia, serif; --font-body: "Spectral", ui-serif, Georgia, serif;
  --font-outlier: "Libre Franklin", ui-sans-serif, sans-serif;
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px;
  --shadow-card: none;
  --tracking-display: -0.02em; --display-weight: 700;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Zilla Slab | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Spectral | Free (OFL, Google Fonts) | fonts.google.com |
| Agate (listed figures only) | Libre Franklin | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that it is not free, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: front page in columns. One head at display small across the full measure over three justified columns of Spectral, a drop cap, a dateline in the byline voice; a 1px column rule between, a double rule above.
- Headline style: Zilla Slab 700, tracking -0.02em, line height 1.05, sentence case, roman, for heads, decks and the masthead. One blunt roman weight; the shared scale makes the hierarchy.
- Subhead: Spectral 400 and 500 at 17px, line height 1.55. Spectral italic is emphasis in running text only.
- Buttons: an ink filled rectangle with paper type beside one ruled top and bottom in ink, both square, set in Zilla Slab 700 a step smaller.
- What the hero leads with: the head across the full measure and the columns beneath it.

## Sections

- Listings as agate: a week, a programme or a price list as ruled rows, the day or item in Zilla Slab at title size, the line in Spectral, the figure in Franklin agate at the right edge.
- Figures as a box score: the publication's own numbers in Zilla Slab at display size between two double rules, each over one Spectral line, parted by column rules.
- The ink band: a notice reversed in paper on ink (a price, a call to subscribe) with its form. The brick becomes a hairline on it, never a fill.
- Columns: running text of more than one paragraph may set in two or three justified columns with automatic hyphens and a hairline column rule, each 28 to 40 characters wide.
- Drop cap: may open one long passage, a Zilla Slab initial about three lines tall in ink or brick, once a page at most.
- Bands: paper-2, or one ink band with paper type. Two a page at most, never a brick field.
- Buttons everywhere: ink filled primary, ruled secondary. Links in brick with a 1px brick underline that thickens on hover. Inputs are square with a 1px rule-2 border on paper-2.
- Cards: rules, never boxes. Radius 0 and no shadow anywhere. A well is a paper-2 field ruled top and bottom, never a bordered card. Hairlines in rule carry ordinary breaks; the double rule, two 1px lines in rule-2 2px apart, is the heaviest divider the theme owns and marks the major breaks.

## Motion

- Scroll: not specified by the source. Keep motion to state only: this style is a paper, not an animation.
- Reveals: none. Content is visible by default.
- Hover: a link's underline thickens on hover. No reveal, no counter, nothing that types or scrolls itself.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` - no motion when set.

## Parts (separable - a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is written so it can be lifted out alone - on one button or one section - in the theme's own tokens. The agent never forces the whole theme when the user asked for one piece (see V2-541).

- Hover: a link's brick underline thickens on hover.
- Double rule: two 1px lines in rule-2, 2px apart, marking the major breaks.
- Agate rows: ruled rows with the figure in Libre Franklin 500, tabular and right aligned, the size of the text beside it. Never a label, a head or running text.
- Drop cap: one Zilla Slab initial about three lines tall in ink or brick, opening one long passage, once a page at most.

## Best for / avoid

- Best for: newspapers, broadsheets and journalism; publications, magazines, newsletters and local news; op ed, opinion, essay and longform; columns, reportage, press, gazettes, reviews, dispatches and literary work.
- Avoid for: magazines of rounded cards; sans serif blogs; cream editorial templates with a terracotta button; anything that needs boxed cards or a bright accent.

## Don't

- Never a sans serif body or a sans label voice. Spectral does all the small work.
- Never a cool or bright accent. Dried brick is furniture, not a shout.
- Never boxed cards, shadows or rounded corners. Rules carry the structure.
- Never Zilla Slab under 700 or in italic. One blunt roman weight.
- Never a colour, toned or tinted photograph, and never one without its caption.

## On mobile

- TBD - the source states no mobile behaviour. Keep the ruled rows, the single brick signal and the justified columns at a readable measure; do not box the cards or add a bright accent to fill small screens.

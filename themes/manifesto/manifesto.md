# Manifesto - DRAFT

Status: DRAFT. Written fresh in V2's own words from theme library - no text or code copied from the source. Values below come only from what the source states; anything the source did not publish is marked TBD and must be set at review. Photo: theme library, MIT.

---
name: Manifesto
slug: manifesto
genre: editorial
source: "Reference: theme library (MIT), inspired by"
photo: manifesto.jpg
---

# Manifesto

A declaration printed on a dark sheet. Warm near black ground, warm off white ink, Anton capitals set as big as the width allows and leaded tight, a small plain Public Sans body, hairlines, one heavy ink bar, square edges and one fighting red. The force is the contrast between poster size caps and quiet body text, and red spent sparingly. Photographs print in the off white ink, hard and close, like a pasted up flyer. Nothing is decorated. It is not a protest poster pastiche of stickers and torn paper, and not a dark product page with a red button.

Design keywords (say these words to ask for this style): manifesto · statement · declaration · principles · mission · movement · protest · cause · campaign · Anton capitals · poster size · fighting red · take a stand.

## Tokens

```css
:root {
  --color-paper: oklch(13% 0.01 60); --color-paper-2: oklch(17% 0.011 60); --color-paper-3: oklch(22% 0.012 60);
  --color-ink: oklch(95% 0.014 85); --color-ink-2: oklch(84% 0.012 80); --color-muted: oklch(64% 0.016 65);
  --color-rule: oklch(31% 0.014 60);
  --color-accent: oklch(56% 0.228 28); --color-accent-deep: oklch(49% 0.2 28); --color-accent-text: oklch(64% 0.22 28); --color-accent-ink: oklch(98.5% 0.004 90);
  --color-focus: oklch(64% 0.22 28);
  --font-display: "Anton", "Impact", sans-serif; --font-body: "Public Sans", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: var(--font-body);
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 4px; --shadow-card: none;
  --tracking-display: 0.004em; --display-weight: 400; --lh-tight: 0.9; --text-display: clamp(4.5rem, 12vw, 13rem);
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Anton | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Public Sans | Free (OFL, Google Fonts) | fonts.google.com |
| Mono | None - the source states no mono | - | - |

Rule: if any font above is PAID, the agent must tell the user first that it is not free, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.

## Hero

- Layout: one poster line in Anton across all twelve columns, as big as the line allows, with steps or a short line beneath; the size is the argument.
- Headline style: Anton 400, one weight, uppercase only, tracking 0.004em. A hero head sets at the theme's own display size (to 13rem). A head whose lines each sit in their own element and never wrap leads at 0.9; any head that can wrap leads at 1.02.
- Subhead: Public Sans 400 and 600, plain, in ink-2. A lead at 21px is the loudest it gets.
- Buttons: square, ruler drawn controls. A flat red block with off white text (deep red on hover) beside a hairline block in ink-2 that inverts to red on hover. On the red field the primary turns to the ground with ink text.
- What the hero leads with: the red word. One word on the whole page, inside the hero head, in accent text. Every other head is one colour.

## Sections

- The record: demands, principles or clauses as full width rows under hairlines, each numeral in Anton at section size in the muted ink, the clause in Anton at title size, its one plain line beside it.
- A stacked creed: three short lines of Anton locked at 0.9 line height, each its own nowrap line, flush left on the sheet with nothing else beside it.
- The pledge: a sentence in Anton with the name blank set inside it, on the one red field, the email and its button beneath.
- Bands: paper-2, or the page's one red inverted surface, a red field with off white type. Two a page at most.
- Buttons everywhere: flat red block primary, hairline block secondary. Links are ink with a 1px underline that turns red text on hover. Inputs are square, hairline bordered, on paper-2.
- Cards: radius 0 and no shadow anywhere. No boxed cards, no lift. A well is a paper-2 field under a hairline. Hairlines divide: 1px rule between rows and under heads like a broadsheet; one 4px ink bar under the nav or over a record; a red rule once a page at most.

## Motion

- Scroll: not specified by the source. Keep motion to one reveal.
- Reveals: one clip reveal. The hero head wipes upward once, never a soft fade, over a long duration.
- Hover: the primary deepens to accent deep; the secondary inverts to red. Nothing else moves. No bounce, no parallax, no red pulsing.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` - no motion when set.

## Parts (separable - a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is written so it can be lifted out alone - on one button or one section - in the theme's own tokens. The agent never forces the whole theme when the user asked for one piece (see V2-541).

- Hover: the primary deepens to accent deep; the secondary inverts to red.
- Clip reveal: the hero head wipes upward once with a clip path, never a soft fade.
- Red field: the one red inverted surface, a red field with off white type, used once a page at most.
- Heavy ink bar: a 4px ink bar under the nav or over a record.

## Best for / avoid

- Best for: manifestos, statements and declarations; principles, beliefs, missions and movements; protest, cause, campaign, petition, activism, advocacy and rights; values, taking a stand, bold launches, defiant work and record labels.
- Avoid for: protest poster pastiche with stickers and torn paper; dark product pages with a red button; anything that needs ornament or a light ground.

## Don't

- Never a second accent. Red is the only colour.
- Never a red flood beyond the one inverted surface. Red is a signal, not a background.
- Never a light ground. The sheet stays dark.
- Never ornament. No fleurons, stickers, torn edges, hard offset shadows, or a photograph in colour or toned red.
- Never a serif, lowercase or title case display, and never a timid head. If Anton sits under 64px at 1440 it has stopped shouting.

## On mobile

- TBD - the source states no mobile behaviour. Keep the caps as big as the width allows and the sheet dark; do not shrink the head below shouting size or flood the page with red to fill small screens.

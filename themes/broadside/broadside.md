---
name: Broadside
slug: broadside
source: "Reference: theme library (MIT), inspired by"
photo: broadside.jpg
genre: editorial
---

# Broadside

Photo: theme library, MIT.

A printer's bill. Grained buff stock, near-black ink, Six Caps fitted to the measure over Bevan, Archivo Narrow small print, rules at one point or five, one vermilion. It is loud because the capitals are tall and the rules heavy, never because anything is drawn. Photographs print plainly in the ink, like the plate on a sale bill. It is not a western pastiche, and it is not a soft cream editorial page.

## Tokens

```css
:root {
  --color-paper: oklch(92% 0.028 88); --color-paper-2: oklch(88.5% 0.032 88); --color-paper-3: oklch(85% 0.036 86);
  --color-ink: oklch(18% 0.01 50); --color-ink-2: oklch(30% 0.012 50); --color-muted: oklch(43% 0.02 62);
  --color-rule: oklch(75% 0.028 82);
  --color-accent: oklch(53% 0.19 33); --color-accent-ink: oklch(95.5% 0.018 88); --color-focus: oklch(53% 0.19 33);
  --font-display: "Six Caps", "Impact", sans-serif; --font-display-2: "Bevan", Georgia, serif;
  --font-body: "Archivo Narrow", "Arial Narrow", ui-sans-serif, sans-serif;
  --font-outlier: var(--font-body);
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 5px; --rule-frame: 3px;
  --shadow-card: none;
  --tracking-display: 0.02em; --display-weight: 400;
  --grain: 0.08;
}
```

Colourways, stated in the stamp: `bill` (the block above, default), `inked` (ground oklch(17% 0.01 60), grain screened, buff oklch(92% 0.028 88), vermilion at oklch(63% 0.19 33), paper band dark), or `red-bill` (the vermilion ground, buff oklch(95.5% 0.018 88) at 5.5:1, buff accent, drenched posture).

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Six Caps | Free (OFL, Google Fonts) | fonts.google.com |
| Display 2 | Bevan | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Archivo Narrow | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a count or a date fitted to the full measure in Six Caps, the one vermilion line of its screen, its small print beneath.
- Headline style: Six Caps 400, uppercase, line-height 0.88. Fitted, not stepped: each line its own element that never wraps, sized from its measured width so it fills its column exactly. Lines stacked in one block differ in size, as type set by hand does.
- Subhead: Bevan 400 for section heads, item titles, the wordmark and short lines of fact. Uppercase, untracked, line-height 1.
- Buttons: an ink-filled block in Archivo Narrow 600, untracked capitals, beside the same block as an unfilled double-rule frame. Square, 48px, one fill a page.
- What the hero leads with: the date, the place, the lot and the hour, each said once, in capitals fitted to the measure.

## Sections

- A timetable as a bill: each day a column under a five-point rule, its name fitted in Six Caps to the column, the hour in Bevan, the small print under a 1pt rule. Columns parted by a five-point vertical rule.
- A count or a date fitted to the full measure in Six Caps, the one vermilion line of its screen, its small print beneath.
- Particulars as rows: a Bevan label on the left, the fact in Archivo Narrow 600 on the right, hair rules between, a five-point rule over the first. A fact not yet known prints as a muted fill, never invented.
- A form on the vermilion band: buff fields with an ink keyline, the ink block as its action, the head in Bevan.
- Buttons everywhere: ink-filled block primary, double-rule frame secondary, square, 48px. Links in ink, underlined, vermilion on hover. Inputs square, 48px, a 1px ink border.
- Cards: no cards. Rules do the work: a 5px bar in ink above a section, a table or between two columns of a bill, a hairline under a running head, a hairline in the rule colour between rows. A frame is a double rule, a 3px ink border with a 1px ink keyline 3px inside it.

## Motion

- Scroll: none. Printed, so still.
- Reveals: none. A live figure updates in place, a fitted line fits once when the fonts load. No marquee, no hover growth, no reveal.
- Hover: links turn vermilion on hover. Nothing else moves.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Fitted display line: a Six Caps line that never wraps, sized from its measured width so it fills its column exactly.
- Double-rule frame: a 3px ink border with a 1px ink keyline 3px inside, round a well or a photograph.
- Five-point rule: the heavy bar in ink above a section, a table, or between two columns of a bill.
- Ink block button: an ink-filled block in Archivo Narrow 600 capitals, or the same block as an unfilled double-rule frame.
- Vermilion line: vermilion sets one whole display line, its own element, never part of a head, or one figure a screen, on buff or paper-2.

## Best for / avoid

- Best for: auctions, sales, markets, fairs, events, one-night announcements, town notices, posters, bills, lots, machinery, tools, festivals, fetes, dates, venues, tickets.
- Avoid for: western pastiches, soft cream editorial pages, pages that need a fourth typeface, colour, rounded corners or drawn ornaments.

## Don't

- Never a ragged big line. A Six Caps line that does not fill its measure is fitted or cut.
- Never a fourth face outside code. The case is Six Caps, Bevan and the narrow.
- Never a rounded corner. Frames, controls and photographs are square.
- Never a second colour, in type or in a picture. Photographs print in the ink.
- Never a drawn gavel, star or ornament. The capitals and the photograph are the loud things.
- Never a photograph on every fold. Half the bill is type, and the type is the loud half.

## On mobile

- Fitted Six Caps lines keep filling their measure. A line that does not fill is fitted or cut, never left ragged.
- Photographs stay in the double-rule frame with a caption carrying a fact beneath. Type never sits on one.
- Half the bill stays type. Do not fill every fold with a photograph.

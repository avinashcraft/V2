---
name: Riso
slug: riso
source: "Reference: theme library (MIT), inspired by"
photo: riso.jpg
genre: editorial
---

# Riso

Photo: theme library, MIT.

A small-press run from two drums and nothing else. Bright uncoated stock, a medium blue drum that sets every word and a fluorescent pink drum for the fills, crossing in a purple nobody mixed. Cabinet Grotesk 800 heads over a Literata body, grain where the ink skips, one word a hair out of register. It reads handmade because the imperfection is in the ink, not in tape and scribbles. It is not clean vector flatness, not a neon zine, and never black.

## Tokens

```css
:root {
  --color-paper: oklch(97% 0.011 90); --color-paper-2: oklch(93.5% 0.034 356); --color-paper-3: oklch(84% 0.11 356);
  --color-ink: oklch(40% 0.165 265); --color-ink-2: oklch(45% 0.15 265); --color-muted: oklch(50% 0.115 265);
  --color-rule: oklch(85% 0.045 265);
  --color-accent: oklch(68% 0.235 356); --color-accent-ink: oklch(27% 0.13 265); --color-focus: oklch(44% 0.2 265);
  --font-display: "Cabinet Grotesk", ui-sans-serif, sans-serif; --font-body: "Literata", ui-serif, Georgia, serif;
  --radius-card: 2px; --radius-pill: 2px; --rule-hair: 1px;
  --shadow-card: none; --texture-opacity: 0.08;
  --tracking-display: -0.025em; --display-weight: 800;
}
```

No black: every word, rule and icon prints in the blue drum, every fill in the pink. Where pink overprints blue the purple shows, and nobody paints it. Screens of the pink drum are the papers: paper-2 under any text, paper-3 under display type only, the solid pink with the dark blue accent ink.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Cabinet Grotesk | Free (ITF Free Font License, Fontshare) | fontshare.com |
| Body | Literata | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: a job sheet or stage hero. A statement at display size is the loudest thing this material makes, often on a solid band.
- Headline style: Cabinet Grotesk 800, tight tracking, sentence case, in the blue. The h1 leads at 0.92, h2 at 0.98. A head is one weight and one colour. Figures that are the offer set in it, tabular.
- Subhead: Literata 400, optical size following the text size, in the blue.
- Buttons: a pink-filled rectangle with dark blue type beside one outlined 1.5px in the blue, both at 2px radius in Cabinet Grotesk 800 at 15px. Pressed, a control drops 1px down and right, the way a sheet lands.
- What the hero leads with: the misregistered word. One focal word in the hero head prints in both drums, a pink copy behind the blue nudged 2 to 3px down and right, so only its fringe shows. Once a page.

## Sections

- Figures as a two-ink overprint: the number in blue Cabinet 800 at display size, a solid pink shape multiplied across part of it, so the purple prints only where the drums cross. A price or a date carries a screen this way.
- Steps as separations: the same artwork shown as the blue layer alone, the pink layer alone, then the sheet with both. Three plates on the stock in hairline frames. The process is the picture.
- Rows and forms on the light pink screen: a price list or an order as blue hairline rows in Literata tabular figures, a live total in the display face, the chosen row on the half screen.
- Bands in one drum at full strength: the solid blue with a statement knocked out to the stock and the pink primary on it, or the solid pink with deep blue type. Two bands a page.
- Buttons everywhere: pink primary, blue-outline secondary, both 2px radius. Links underline in pink, thicker on hover. Inputs 48px tall at 2px radius with a 1.5px blue border on the stock, the value in Cabinet 800.
- Cards: hairlines in the rule colour, 1.5px blue where a rule frames a figure, 2px radius, no shadow. Depth is overprint, not lift.

## Motion

- Scroll: none stated.
- Reveals: one reveal only. The pink drum settles into its offset once on load over the long duration, and never loops.
- Hover: controls change colour over the short duration. Nothing else moves.
- Source: TBD. The source states one load reveal, no library named.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Misregistered word: one focal word in the hero head prints in both drums, the pink copy nudged 2 to 3px down and right behind the blue. Once a page, never on a second head.
- Overprint: a solid pink shape multiplied across blue type, so the purple shows only where the drums cross.
- Grain: paper specks where the ink skips, on fills, bands and photographs at the texture opacity, never under running text. Grain and misregistration are one drum's family.
- Pink screen: the light pink screen under any text, the half-strength screen under display type only.
- Press drop: a control drops 1px down and right when pressed, the way a sheet lands.

## Don't

- No black ink and no grey. The only third colour is the purple the drums make.
- No registered, ungrained flat gradient. That is vector, not riso.
- No pink as type on the stock. The pink drum fills, the blue one writes.
- No misregistration on a second head. One word, then rest.
- No page of duotone photographs back to back. The drums need a page of their own between pulls.

## On mobile

- Inputs stay 48px tall at 2px radius with a 1.5px blue border.
- The misregistered word stays once a page, even at narrow widths.
- Grain stays off running text at any width.
- Anything else about the small-screen layout: TBD. The source does not state it.

## Best for / avoid

- Best for: risograph and print studios, print fairs, zines, small press, posters, art books, spot-colour print, indie press, handmade prints, open studios.
- Avoid for: clean vector flatness, neon zines, and any page that needs black ink, grey type or full-colour photography.

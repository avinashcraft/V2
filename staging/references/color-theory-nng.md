# Color theory — NN/g (2026-11-27)

Avinash sent the Nielsen Norman Group article "Using Color to Enhance
Your Design" and said: read it, keep what it teaches in our color
theory knowledge — it will decide color in our designs. This file is
that knowledge, in V2's own words. Nothing here is copied from the
article; the article is the source, cited at the bottom.

## The wheel

Light comes in wavelengths; our eyes read them as color. The wheel
groups them: primaries are yellow, red, blue. Secondaries are mixes
of two primaries: orange, purple, green. Tertiaries mix a primary
with a secondary: yellow-orange, red-orange, red-violet, and so on.
The wheel's job is to show relationships — which colors sit next to
each other, which sit opposite.

## Harmonies — the templates for a palette

A harmony is a set of colors that work together. The basic ones:

- **Analogous:** neighbours on the wheel. Low contrast, calm.
- **Complementary:** opposites on the wheel. High contrast, loud.
- **Split-complementary:** one color plus the two either side of its
  opposite. Softens the complementary punch a little.
- **Triadic:** three colors 120 degrees apart. Balanced but busy if
  all three shout.
- **Monochromatic:** tones and shades of a single hue. The easiest
  to get right — start here if you have no color experience.

Four-color harmonies exist, but every color you add makes balance
harder. Start with two or three colors; add a fourth only when you
can say what it is for.

## Meanings — no universal effect

There is little real research proving a universal emotional effect
for any color. Some meanings have gone standard through globalization
(red for stop, green for go), but interpretation still varies by
culture: the color of money is red in China and green in the USA.
Some people cannot tell certain colors apart at all (color
blindness). If a design leans on what a color "means", test it with
the actual audience — do not assume it travels.

## Building a palette

1. Pick a harmony and iterate on the individual colors: swap colors
   in and out until the set works. It does not have to be right the
   first time.
2. If stuck, take inspiration from palettes you like (Adobe Color, or
   a site you admire) — and ask why you like it: is it the
   saturation? Soft or harsh? Warm or cool? The why is what you
   carry forward.
3. Limit the palette to three colors. Fewer colors means less
   competition for attention and a stronger hierarchy — the same
   reason a cereal aisle full of colors makes one box hard to find.
4. Follow the brand's color guidelines when they exist. When they do
   not, draw from the colors already used in the product.

## Using the palette

- **60-30-10 (already V2-320):** 60% dominant, 30% secondary, 10%
  accent. Dominant and secondary are usually neutral; the accent is
  reserved for what must stand out, usually the primary call to
  action.
- **Apply, then iterate:** after the first pass, check the hierarchy
  (is the eye drawn to what matters?), the balance, and the contrast.
  Adjust until the color is working for the design, not against it.
- **One color, one meaning, everywhere:** bright blue for calls to
  action on one screen means bright blue for calls to action on every
  screen. Red as a warning on one screen must never mean something
  else on another. Consistency is how users learn what a color does.

## Testing the palette

Usability testing catches what theory cannot: a gray button can look
disabled even when it is enabled; a color pair can be unreadable
even when each color is fine alone. Check legibility and
accessibility — contrast and color blindness — for every
text-on-background combination (the article points to
accessible-colors.com for this). If testing says a color does not
hold up, go back and change the palette.

Two examples from the article, as named references:

- **Nike (monochromatic done right):** black, white, gray only. The
  palette disappears so the products and their photos carry the page.
- **Apple News (60-30-10 done right):** white and light gray
  dominant, blue secondary, pink accent — and the pink is reserved
  for the Play and Try 1 Month Free calls to action and important
  links like Read Story.
- **UberEats (legibility failure):** the green logo word "Eats"
  vibrated against the orange background and was hard to read — the
  palette followed the proportions but failed the legibility test.

## What V2 took from this

Six rules in Part B (V2-1014–V2-1019): palette over three chromatic
colors; no recognizable harmony; one color, two meanings; gray
button that reads disabled; vibrating complementary pair; cultural
meaning assumed without testing. 60-30-10 was already V2-320.
Color-alone meaning was already V2-029; contrast already V2-025 —
the article confirms both from the outside rather than adding to
them.

## Source

Nielsen Norman Group, "Using Color to Enhance Your Design",
published 2021-06-06, updated 2024-02-02.
https://www.nngroup.com/articles/color-enhance-design/

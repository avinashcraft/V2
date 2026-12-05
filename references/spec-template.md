# Build spec template

This is the spec `v2 generate` works from. Write the spec before any
code exists. The spec is the design. Code that does not match the spec
is wrong code, even if it passes the checker.

## How long

A hero spec is 600 to 1,200 words. A full page spec is 1,200 to 2,500
words. Count the words before you build. A spec shorter than its range
is missing decisions. A spec longer than its range is hiding decisions
in prose. Cut the prose, keep the values.

## The precision rule

No adjective stands alone. Every descriptive word must be followed by
the values that produce it. Write "calm" and then write what makes it
calm: the ground token, the ink token, the type size, the spacing, the
motion time. If a word has no values after it, delete the word. A
reader who has never seen the page must be able to build it from the
spec alone, with no guessing and no second question.

## Sections

Give every visible element its own section. One element, one section.
Each section has a full style line with all five parts:

1. Content, written in full. The exact words on the page.
2. Size, in pixels or in a clamp, with the breakpoint it changes at.
3. Colour token, from the token block. A token name, never a bare hex
   outside the token block.
4. Font, family and weight and tracking.
5. Spacing, from the 4px scale: the space above, the space below, the
   space inside.

If an element has no style line, it is not in the design yet. Do not
build it until it has one.

The spec follows the 7-step workflow order: sitemap, structure,
colour, typography, animation, balance, final check. The sections
sit inside that order. Sitemap first: the pages or sections and what
each one does. Structure next: layout, grid, hierarchy. Then colour,
then typography, then animation, then the balance pass, then the
final check.

## Motion table

List every moving element in a table with six columns:

| Element | Trigger | Delay | Duration | Easing | From to to |
|---|---|---|---|---|---|
| | | | | | |

Trigger is load, scroll, hover, press, or focus. Delay and duration
are in milliseconds. Easing is the full curve value, for example
`cubic-bezier(0.22, 1, 0.36, 1)`. From to to names the start state
and the end state in plain values, for example opacity 0 to 1 and
translateY 12px to 0.

Motion follows the design. One load entrance on the page, in a single
cascade that finishes inside about 300ms. One scroll reveal per
below-fold section, on the same 350ms curve, with no stagger and no
heading-level entrance. No row in the table carries a delay past the
300ms window, and no below-fold row carries a delay at all — its
trigger is scroll and its delay is 0. A delay on a below-fold row is
stagger, and stagger is not allowed. Content-driven motion, such as a
fill that grows or a number that counts, needs no reveal. Every moving
element has a reduced-motion path, and the content stands visible with
script off. Motion libs come from the matched theme only: Lenis for
smooth scroll, plus GSAP, Motion One, or three.js where the theme
calls for them. A lib named in the spec must ship in the output.

## Media

Every image and video gets a line with three parts: exact source, fit,
and focal point.

Source order is fixed. User assets first. Then the media shelf
(staging/references/media-shelf.md). Then none. Never an invented
URL. Never a placeholder box where a real asset was supplied. If no
asset exists for a slot, say so in the spec and leave the slot out
of the build. Do not fake it.

Fit states the aspect ratio and the object fit, and the natural
width and height of the file, so the ratio is never stretched. Focal
point states where the eye should land, for example the subject's
face at the left third, so a crop keeps it. A supplied image goes to
its declared section and role only: hero image to the hero, product
image to the product card, section image to its section. A missing
supplied file stops the build and names the file. It never becomes a
silent empty slot.

## Reference

Name the reference the spec follows, by its neutral id. Then write
two lists. What the reference supplies: its tokens, its layout, its
motion, its fonts, as recorded in the registry. What falls back to
vibe defaults: each gap the reference does not cover, named one by
one. The reference comes first. Vibe defaults fill only the gaps.
If the reference id is not in the registry, stop. Do not guess a
layout from a name. An unknown reference id is a build error, not a
gap.

## Consistency pass

Read the whole spec once before building, and check these five
things:

1. Palette used exactly. Every colour on the page is a token from the
   token block. Supplied colours are used exactly as given.
2. One accent. The accent appears on three element types at most,
   and only where the action or the point is.
3. One or two font families. Display plus body, with one outlier role
   at most. Every entry pins its own display and body fonts. There
   is no silent fallback to a repo default.
4. No invented copy. Copy is written in full, from the `--copy`
   file or from the brief. Where the brief gives no copy, the spec
   names what is missing and who supplies it, before the build
   starts — and the build keeps the bracket for that line. A bracket
   is an honest gap, never a filled-in guess. The spec is finished
   when every line is either written in full or named as missing
   with its supplier.
5. No invented facts. No made-up numbers, no made-up testimonials,
   no made-up client names, no invented phone number or address.
   A fact the brief does not give stays out of the spec.

## Acceptance paragraph

End the spec with one paragraph that says what done looks like, in
checkable sentences. Each sentence must be true or false on the
finished page. Name the first screen: what fits in it without
scrolling. Name the motion: what moves, once, and then stands. Name
the media: what shows, where, and from which source. Name the copy:
every line written, none bracketed. Name the check: the page passes
`v2 check`, the first-impressions gate, and the deep scan. If a
sentence cannot be checked by looking at the page, rewrite it until
it can.

## Filled mini-example spec

Reference: `clinic-standard`. It supplies the palette, the
left-aligned hero, and the body font. The display font and the
booking section fall back to vibe defaults.

Sitemap: one page. Header, hero, services, booking, footer. The hero
sells a check-up visit. The services section lists three services.
The booking section holds the form. The footer holds hours and
contact details from the brief only.

Hero headline, full copy: "Dental care for your whole family." Size
clamp(56px, 8vw, 88px), token `--ink`, display font, weight 500,
tracking -0.03em, space below 16px. Hero lede, full copy: "Check-ups,
cleanings, and fillings in one visit." Size 18px, token `--muted`,
body font, weight 400, line height 1.6, space below 32px. Hero
button, full copy: "Book a check-up." Size 16px, token `--accent`
with paired ink, body font, weight 500, padding 16px 24px, radius
8px. Hero image: user asset `assets/hero-chair.jpg`, aspect 4 by 3,
object fit cover, focal point the chair at the left third.

Motion: headline on load, delay 0ms, duration 350ms, easing
`cubic-bezier(0.22, 1, 0.36, 1)`, from opacity 0 and translateY 12px
to opacity 1 and translateY 0. Lede follows in the same cascade.
Services section reveals once on scroll, same curve, no stagger.

Acceptance: the headline, lede, button, and hero image all fit the
first screen at 1280 by 800. The hero enters once and stands. Every
line of copy is written in full. The page passes `v2 check`, the
first-impressions gate, and the deep scan.

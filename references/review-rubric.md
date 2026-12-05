# Visual review rubric

This rubric scores a generated page by looking at its screenshots.
It is the eye check. It does not replace the other checks. It sits
after them.

How the three checks relate: the first-impressions gate is
mechanical. It reads the HTML and passes or fails six named items.
The deep scan is browser probes. It opens the page in a real browser
and tests the rendered layout, hover and focus states, and
accessibility. This rubric is the eye. A person, or a collaborating
agent with the screenshots open, scores what the page looks like and
feels like. A page can pass the gate and the deep scan and still fail
here. That is the point. The gate checks that the page works. This
rubric checks that the page is good.

## How to review

Take the screenshots first: desktop at 1440 by 900, mobile at 390 by
844, after entrances settle, plus one early desktop frame at about
0.35 seconds to catch the first paint. Open the images and look at
them. Score each quality below from 1 to 10. Write one line per
quality that says what you saw. Do not score from the HTML. Do not
score from memory. If you did not open the screenshots, you did not
review the page.

## Blocking list

Any one of these blocks shipping. Fix it before anything else. A
high score does not cancel a blocking problem.

- Console errors.
- Broken media: an image or video that fails to load, or shows
  nothing where a picture should be.
- Mobile overflow: content that runs past the right edge on a phone.
- White flash: a blank white first paint before the page arrives.
- Unreadable text: text that cannot be read against what sits behind
  it, at any size on the page.
- Fonts not loaded: text rendering in a fallback face because the
  page font failed.
- Layout broken: elements overlapping, cut off, or sitting where they
  do not belong.
- Placeholder copy: bracketed text, demo copy, or a slot still
  waiting for words.

## The ten qualities

Score each one from 1 to 10. A 7 means the page is sound and holds
together, with one clear weakness you can name. A 10 means there is
nothing left to fix in that quality, and the page would be worse if
you changed it.

1. First glance. 7: the page reads at once, and you know what it
   sells and who it is for. 10: the first glance lands in one beat
   and stays with you after you look away.
2. Signature. 7: the page has one memorable idea you can name in a
   sentence. 10: that idea is the page, and removing it would leave
   a different page.
3. Typography. 7: the type has one clear voice, and the hierarchy
   carries the reading order. 10: every size, weight, and line of
   type earns its place, and no line could be set better.
4. Composition. 7: sections sit in a clear order, and nothing
   crowds its neighbour. 10: the spacing and balance feel settled,
   and the eye moves through the page without snagging.
5. Colour and light. 7: the palette has one logic, the accent is
   spent once, and nothing vibrates. 10: the colour carries the
   mood of the page, and every surface sits at the right lightness.
6. Media integration. 7: every picture belongs where it sits, at the
   right size and crop, with its subject clear. 10: the pictures
   and the type work as one thing, and no picture could be swapped
   for another.
7. Motion. 7: motion fits the design, arrives once, and settles
   without drawing attention to itself. 10: the motion is part of
   the design, and the page would feel dead without it.
8. Mobile. 7: the phone view keeps the same order and the same
   content, readable without pinching or sideways scrolling. 10: the
   phone view feels designed for the phone, not shrunk from the
   desktop.
9. Copy. 7: every line is specific to this business, in its own
   nouns, with nothing generic left in. 10: the copy could belong to
   no other business, and cutting a word would lose meaning.
10. Polish. 7: edges, alignment, and spacing are clean at every
    width you checked. 10: nothing is a pixel off, and the small
    details reward a second look.

## The pass bar

The average across all ten must be 8 or higher, and nothing may score
under 7. An average of 8 with a 6 somewhere is a fail. A 9 average
with a blocking problem is a fail. Both conditions must hold, and the
blocking list must be clear.

## The fix loop

Fix in this order. First, every blocking problem. Then the two
weakest scores. Each fix is one specific value change, written with
a before number and an after number, for example headline from 64px
to clamp(56px, 8vw, 88px) with tracking -0.04em. A fix that says
"make it better" is not a fix. Write the numbers, apply them, then
re-shoot once: new screenshots, same sizes, same early frame, and
score again.

One round is normal. A second round happens only if something
blocking remains after the re-shoot. If the second round still leaves
a blocking problem, stop and say so. Do not keep polishing scores
while a blocking problem stands.

The rubric loop fixes the look. It does not replace the build loop.
After the rubric passes, run the full V2-1194 loop — `v2 check`,
then the first-impressions gate, then the deep scan, fix what fails,
and re-run until all pass — before the page ships. A page that
passes the rubric but fails the gate or the deep scan is not done.

## When no screenshots are possible

Say so, plainly. Write: "No screenshots were taken, so no visual
review ran." Never claim a check that did not happen. Never score
from the HTML and call it a visual review. The gate and the deep scan
are not a substitute for looking. If the page cannot be screenshotted,
the visual review is missing, and the build is not finished.

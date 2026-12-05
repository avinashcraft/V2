# Candidate V2 rules — animated component library extraction (2026-11-27)

Draft only. Do NOT merge by hand without reading the overlap note on
each rule. IDs are left as `V2-TBD` on purpose — the parent assigns
numbers at merge time (new rules start at V2-1001). Source for every
rule is the extraction in
`staging/references/component-extraction.md`; all wording is fresh,
nothing is copied from any source. Severities follow the rules file:
FAIL is a ship-blocker, WARN is fix-unless-the-brief-pins-it, JUDGE
needs a human eye.

Total: 9 candidates.

**License note for the merger:** Aceternity UI is Aceternity License,
NOT MIT. These rules are written fresh from what the components DO —
no source text, no component code — so the rules themselves are
V2-originals and safe to ship. The install commands in the extraction
file are pointers, not vendored code.

---

- **V2-TBD — Two or more ambient glow backgrounds stacked on one
  surface (aurora + beams + grid + noise on the same hero). → One
  ambient background per surface; pick the one that serves the
  content and drop the rest. [WARN] (aceternity; overlaps V2-012,
  which already fails each glow on its own — this is the stack)**
- **V2-TBD — Headline words that start invisible (opacity-0 or
  blurred) and only appear when a JS animation runs. → The real copy
  must be readable without the animation; animate from visible, never
  from nothing. [WARN] (aceternity; overlaps V2-999 typing on every
  visit and V2-161 generic entrances — this is the first-load
  version)**
- **V2-TBD — 3D tilt card whose depth and elevation only appear on
  pointer hover, with no focus state. → The tilt must also answer to
  keyboard focus, or the card stays static. [WARN] (aceternity;
  overlaps V2-964 tilt/depth and V2-980 keyboard paths)**
- **V2-TBD — Infinite loop of content cards (testimonials, logos)
  with no pause control. → Pause on hover and focus, plus a visible
  pause button. [WARN] (aceternity; overlaps V2-624 auto carousels
  and V2-977 marquee duplication — the missing piece is the pause)**
- **V2-TBD — Animated or moving gradient border on a button or card.
  → A static border in one colour; the gradient may not travel.
  [WARN] (aceternity; overlaps V2-010 gradient and V2-162 looping
  motion — the moving border itself is new)**
- **V2-TBD — Scroll-linked hero that keeps its content hidden until
  the user scrolls through the whole animation. → The content is
  readable without scrolling the animation; the scroll may enhance
  it, never gate it. [WARN] (aceternity; overlaps V2-984 scroll
  traps — this is the hold, not the trap)**
- **V2-TBD — Card content (text, price, CTA) that only reveals on
  hover, with no focus or tap equivalent. → Real content is visible
  by default or on focus too; hover may only reveal decoration.
  [WARN] (aceternity; overlaps V2-164 hover abuse and V2-980
  keyboard paths — this is content, not decoration, hidden from
  keyboard and touch users)**
- **V2-TBD — Map or globe whose dots and pins encode no real data. →
  Bind the marks to real data or remove the map; decoration that
  pretends to be data is invented data. [WARN] (aceternity; overlaps
  V2-142 invented metrics and V2-516 decorative funnel — the map
  form is new)**
- **V2-TBD — Floating navbar that hides on scroll-down and only
  returns on scroll-up, with no persistent trigger. → Keep a
  persistent way back to the nav on long pages. [JUDGE] (aceternity;
  common pattern, so judge by page length — short pages may keep it)**

---

## Merge notes for the parent

- Nothing here was merged into `detection-rules-v1.md`, and no
  numbers were assigned. At merge time, check each rule against the
  overlap note first; the ones marked as overlapping an existing rule
  may fold into that rule instead of standing alone.
- Placement: the first eight belong with the motion family (Part G3,
  V2-975–V2-985, or a new motion-libraries subsection); the map rule
  sits with the data-honesty family (Part M charts / V2-142 area);
  the navbar rule sits with the component family (Part N).
- Mechanical-check potential: the stacked-backgrounds rule is the
  most checkable (count ambient background classes on one surface),
  but it needs a rendered page; the rest are agent checks.
- Overlap log (ideas considered, already covered — do not re-propose):
  looping ambient motion is V2-162; gradient text is V2-010; glow
  behind the hero is V2-012; scramble text on body copy is V2-976;
  custom pointer hiding the native one is V2-981; a step loader with
  steps but no cancel is V2-994; sound without consent is V2-174;
  marquee duplication is V2-977; spotlight as the only hover signal
  is V2-978; a "liquid glass" label on a blur-only surface is V2-006.

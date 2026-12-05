# V2 detection rules v1 — 938 rules

Status: v0.4.0 — published 2026-11-30. Built 2026-11-26 from
`staging/detection-inventory.md` (all 12 skills) + Avinash's own list of
36 items (2026-11-26). This file is V2's own rule set, written fresh in
V2's own words. Learning from the source skills is allowed; their text
was NOT copied. Sources per rule are tagged for our own tracking only.

License notes (for the record, not for users): unslop CC-BY-4.0,
impeccable Apache 2.0, theme library MIT, stop-slop MIT, frontend-design
Apache 2.0, bang-motion MIT, ui-taste Apache 2.0. ui-ux-pro-max has NO
stated license — its rules are rewritten here, never copied verbatim.
lemo-opuscar, web-design-guidelines, motionsites-web-builder,
ponytail-review have no license in frontmatter — ideas only, fresh words.
V2 itself ships under MIT.

## How to read a rule

`V2-000 — Check. → Fix. [FAIL|WARN] (source)`

- **FAIL** — the page/design is slop until fixed. Ship-blocker.
- **WARN** — flag it; fix unless the brief pins it on purpose and the
  reason is written down.
- **JUDGE** — needs a human eye or the brief; V2 flags it with the question
  to ask, never auto-fails it.
- Severity comes from the source skills (theme Floor = FAIL, Reflex =
  WARN unless waived; impeccable P0 = FAIL, P1 = WARN).
- "Brief pins it" means the user explicitly asked for that look. A pinned
  look is never slop — but V2 still notes when the pinned look IS one of
  the four AI clusters (see V2-001), so the user chooses with eyes open.

## V2's own direction (Avinash, locked)

V2 judges **strong visual identity first**: typography, spacing and color
theory carry the score. A page can pass every mechanical check and still
fail V2 if it has no identity — no chosen type voice, no spacing system,
no color logic of its own. Generic AI patterns are the enemy, not any one
color or font.

---

## Part A — Identity (V2's own layer, on top of every skill)

- **V2-001 — The page falls into one of the four AI clusters with no
  brief behind it: (a) warm cream ground + high-contrast serif display +
  terracotta/signal-red accent; (b) near-black + one neon accent + glowing
  edges; (c) broadsheet hairlines + italic display serif + small tracked
  mono labels; (d) flat saturated ink + black boxes + hard offset shadows
  + heavy condensed display. → Pick a world from the product (its
  material, its setting, its user), not from the cluster menu. [FAIL]
  (impeccable new-work; frontend-design clusters)**
- **V2-002 — The page has no type voice: the display face is a default
  (Inter, Roboto, Open Sans, Poppins, Lato, system sans) with no reason
  written down. → Name the display face and the reason no other face
  could satisfy; a subject association is never that reason. [WARN]
  (theme 1; impeccable new-work default faces)**
- **V2-003 — Spacing has no system: values are one-offs, equal things are
  unequal sizes. → One spacing scale (4px base), equal things equal sizes,
  inside gaps smaller than between-group gaps. [FAIL] (unslop pass 1)**
- **V2-004 — Color has no logic: hues appear without a role. → Every color
  owns a role (ground, ink, muted, accent, semantic); accent is spent
  where the money is and nowhere else. [WARN] (unslop pass 2; ui-taste
  law 2)**
- **V2-005 — If the product name were swapped for another product's, the
  page would still fit. → Rewrite the headline and the hero visual in the
  product's own nouns and material until the swap test fails. [FAIL]
  (unslop signs 42/76/78; impeccable specificity)**
- **V2-006 — Glass style is faked with CSS blur (`backdrop-filter: blur`
  + translucent white). → Real liquid glass only: refraction/distortion,
  light bending through the surface, edge highlights, chromatic edges. A
  blur is not glass. [FAIL] (Avinash, 2026-11-26 — V2-original)**
- **V2-007 — Dithered photos used by default on every photo to fake
  personality. → Dithering (1-bit black/white dot-pattern treatment) is a
  style only when the brief asks for retro/1-bit; otherwise use the real
  photo. [WARN] (Avinash, 2026-11-26 — V2-original)**


### Design-system position (design-extract, V2-1099)

- **V2-1099 — The page sits near the middle on every measured axis
  against a corpus of real design systems: no axis where it is an
  outlier, no feature that makes it look the way it does. → Move
  one axis on purpose — colour, type, space, shape or motion —
  until the page has a position it can be recognised by. [JUDGE]
  (design-extract; measured with `designlang dna <url>` against a
  corpus; without one the rule cannot run)**

---

## Part B — Color & surface

- **V2-010 — Purple-to-blue, purple-to-pink, or cyan-on-dark gradient
  anywhere, including gradient text. → One anchor hue, solid ink. [FAIL]
  (unslop 1–2; theme 2a)**
- **V2-011 — Gradient text in any other hue. → Solid ink; weight or a
  display face for emphasis. [WARN] (theme 2b)**
- **V2-012 — Colored glow, halo, aurora/mesh blob, blurred orb, or
  zero-offset colored glow shadow, especially behind the hero or behind
  text. → Solid/grained surface; depth from lightness steps and shadows
  with offset and blur. [FAIL] (unslop 3–4; theme 29)**
- **V2-013 — Pure `#000`/`#fff` (or OKLCH 0%/100%) used as a color outside
  the token block. → Tint toward the anchor hue, chroma ≥0.005. [FAIL]
  (theme 7a)**
- **V2-014 — Zero-chroma (pure grey) neutrals on a page that has an anchor
  hue. → Tint neutrals toward the hue, chroma ≥0.005. [WARN]
  (theme 22)**
- **V2-015 — Accent covers more than ~5% of any viewport with no declared
  posture (render: past 8%). → Retreat the accent, or declare the posture
  in the stamp. [WARN] (theme 23)**
- **V2-016 — A framework's default palette (Tailwind indigo-500,
  violet-600, slate-900 and kin) used as a token or utility. → Mix a color
  for this page in OKLCH. [WARN] (theme 74)**
- **V2-017 — The "named look" on a custom build: cream paper (L≥90, hue
  55–105) + high-contrast serif display + terracotta/clay accent (hue
  15–55). → Move one axis: accent first, paper second, display last.
  [WARN] (theme 65)**
- **V2-018 — Many near-identical tints of one hue for text, or every
  element highlighted so nothing stands out. → Three text roles from one
  neutral ramp; one accent, once or twice per screen. [WARN] (unslop 6–7)**
- **V2-019 — Neon or high-contrast colored borders; glass cards with white
  inner highlight + colored shadow. → Hairline at 6–10% opacity; plain
  raised surface. [WARN] (unslop 5, 8)**
- **V2-020 — Generic gradients used as "the visual": mesh gradients,
  radial washes, purple nebula, glossy blobs. → The product itself, or one
  concrete visual from its world. [FAIL] (unslop 4, 50; ui-taste law 1)**
- **V2-021 — Grey family mixed: warm greys and cool greys in one app. →
  Pick one family. [WARN] (ui-taste law 3)**
- **V2-022 — More than one accent hue across screens (blue CTA here, teal
  there). → One accent, locked everywhere. [FAIL] (ui-taste law 2)**
- **V2-023 — Primary action's color spent on decoration. → The action
  color belongs to actions only. [FAIL] (impeccable colorize)**
- **V2-024 — Palette is 1 background / 1 foreground / 1–2 greys / at most
  1 accent, but the accent is used on more than 3 element types. → Accent
  on ≤3 element types (CTA fill, a dot, a glyph). [WARN] (motionsites
  craft)**
- **V2-025 — Text, icon, focus ring or field edge under contrast threshold
  against its computed background (body 4.5:1, large text/icons/rings/edges
  3:1). → Fix the pair; field edges take the muted token. [FAIL]
  (theme 40; ui-ux-pro-max accessibility)**
- **V2-026 — Button text within 5% lightness and 0.05 chroma of its fill;
  accent carries text but its ink token is missing; grey text on a colored
  surface. → Paired ink token for every accent. [FAIL] (theme 41)**
- **V2-027 — A color or `font-family` literal outside the token block
  (including inline styles and Tailwind arbitrary values). → Lift it into
  the tokens. [FAIL] (theme 48; floor rule 1)**
- **V2-028 — Dark mode made by mechanically inverting the light theme. →
  Design elevation and contrast for dark explicitly. [FAIL] (impeccable
  colorize)**
- **V2-029 — Color alone communicates meaning (status, error, success with
  no text/shape/icon). → Add a non-color cue. [FAIL] (ui-taste craft;
  impeccable colorize)**
- **V2-030 — Light or dark picked by product category instead of the user's
  real setting and ambient light. → Pick from the use scene. [WARN]
  (impeccable craft-floor 24; ui-taste habitual design)**

### Color theory (NN/g, V2-1014–V2-1019)

From the Nielsen Norman Group article "Using Color to Enhance Your
Design" (Avinash supplied 2026-11-27; teachings in
`staging/references/color-theory-nng.md`). Written fresh in V2's own
words. 60-30-10 was already V2-320; color-alone meaning already
V2-029; contrast already V2-025 — the article confirms those from the
outside rather than adding to them.

- **V2-1014 — Palette with more than three chromatic colors (distinct
  hues outside the 60-30-10 set). → Three chromatic colors at most;
  the rest is neutrals. [WARN] (nngroup; V2-022 fences one accent
  hue, V2-024 fences accent spread — this is the total hue count)**
- **V2-1015 — Palette follows no recognizable color harmony (hues with
  no wheel relationship: not analogous, complementary,
  split-complementary, triadic, or monochromatic). → Pick a harmony
  and rebuild the palette on it. [JUDGE] (nngroup)**
- **V2-1016 — One color used for two different meanings (blue is the
  CTA here and a plain link there; red is the error here and the brand
  accent there). → One color, one meaning, everywhere. [WARN]
  (nngroup; V2-022 fences the accent count, V2-023 fences
  action-color spend — this is meaning)**
- **V2-1017 — Enabled primary action in gray or silver that reads as
  disabled. → A live action never wears the disabled color. [WARN]
  (nngroup)**
- **V2-1018 — Two saturated complementary colors at full strength
  sitting next to each other, vibrating or unreadable (green text on
  orange, red on green). → Drop the saturation of one side, or
  separate them with a neutral. [WARN] (nngroup; V2-529 is the
  theme-specific vibration case for lanna lozenge — this is the
  general form)**
- **V2-1019 — Color meaning assumed universal for the audience (red
  means luck, white means purity) with no user testing for that
  audience. → Test the meaning with the actual audience, or do not
  lean on it. [JUDGE] (nngroup)**

### Exact colour (Avinash, V2-1064)

- **V2-1064 — A colour the user supplied — as a code, sampled from a
  photo, or by name — is changed, muted, or swapped for a "better"
  one. → Use the supplied colour exactly as given, everywhere it
  appears. A decided value fills only a gap the user did not fill; a
  supplied colour is never re-decided, until the user says otherwise.
  [FAIL] (Avinash)**


### Violet, kind-gating & gamut (taste-skill V2-1065–V2-1066;
design-extract V2-1100)

- **V2-1065 — Violet or lavender anywhere in the page's own
  design: accent, ground, gradient, effect colour or tint. → Deal
  again or re-tint to the nearest blue (255) or rose (345); a real
  third-party logo keeps its own colours; a theme whose stated
  identity is violet (ultraviolet) is exempt. [FAIL] (taste-skill)**
- **V2-1066 — Shader, WebGL, gradient, glass, grain, pattern or
  print effects on a page whose kind is not tech (software, gaming
  or tech hardware): a place, shop, service firm, agency or
  ordinary product page. → Flat colour, photographs and type
  carry the page; effects stay on tech pages only, unless the
  brief or the chosen theme names one. [FAIL] (taste-skill)**
- **V2-1100 — A wide-gamut colour (`display-p3`, `rec2020`, or an
  oklch/oklab value outside the sRGB gamut) with no sRGB fallback,
  so most screens clip it to a different colour than the one the
  designer picked. → Give every wide-gamut colour an sRGB fallback
  the page is designed around, and treat the gamut as an
  enhancement, not the source of truth. [WARN] (design-extract)**

---

## Part C — Typography

- **V2-040 — Display face is Inter, Roboto, Open Sans, Poppins, Lato or a
  system face. → A display face chosen for this product's character.
  [WARN] (theme 1)**
- **V2-041 — A system display face (Impact, Arial Black, platform sans)
  as the display voice of an own-world page. → Source and self-host a
  matching face; the closest installed font is a failure, not a fallback.
  [FAIL] (impeccable craft-floor 21)**
- **V2-042 — Headings at weight 800/900, or more than 3 font weights in
  running use. → Weights 400–500 (600 at most for rare emphasis); ≤3
  weights total. [WARN] (unslop 9; theme F19)**
- **V2-043 — More than three font families (display + body + one outlier
  is the max). → Display, body, one outlier role. [WARN] (theme 37)**
- **V2-044 — One italic word inside an otherwise roman heading. → A line
  break, or the whole head set one way. [FAIL] (theme 38i; floor
  rule 3)**
- **V2-045 — An italic display system, or one word/phrase in a heading set
  apart by color, weight, highlight or underline (the accented word). →
  Whole head one way; line break; second line at second size. [WARN]
  (theme 38ii–iii)**
- **V2-046 — Uppercase display head that can wrap with `line-height`
  under 1.0 (1.02–1.08 recommended). → Fix the leading. [FAIL]
  (theme 55a)**
- **V2-047 — Uppercase labels with wide tracking; any label/caption/table
  head/nav link/tag ≤15px set uppercase or small caps, or letter-spaced
  past 0.03em. → Body face, a step smaller, sentence case, untracked.
  [FAIL] (unslop 10; theme 67)**
- **V2-048 — Squeezed letters: tracking tighter than the floor for the
  size (floor −0.04em; display ≥40px −0.02em; ≥56px −0.03em), or negative
  tracking on small text. → Respect the floor per size. [WARN] (Avinash,
  2026-11-26 — V2-original; unslop 13; impeccable craft floor)**
- **V2-049 — Predictable font sizes and boring hierarchy: every heading
  one step up, no jump, H1 not 5–6× the body size, no weight/size
  contrast doing the work. → Scale contrast: H1 5–6× body, obvious steps,
  one size doing the shouting. [WARN] (Avinash, 2026-11-26 — V2-original;
  motionsites craft; impeccable craft floor)**
- **V2-050 — Numbers in mixed formats on one screen; display-size figures
  without tabular numerals. → One format, `tabular-nums`. [WARN]
  (unslop 12; theme F6)**
- **V2-051 — Italic used for emphasis; emphasis by injecting a serif word
  into a sans headline (or vice versa). → Color or weight of the same
  typeface. [WARN] (unslop 14; ui-taste law 7)**
- **V2-052 — Monospace as costume: mono on labels, captions, meta rows,
  table heads or small type when the content is not code, a figure or a
  measurement. → Labels in the body face, a step smaller, normal case.
  [WARN] (theme 64; impeccable craft-floor 20; frontend-design
  template chrome)**
- **V2-053 — Running prose `max-width` outside 45–75ch (target 65ch), or
  rendered lines of ~88 chars or more over three lines. → `max-width:
  65ch`. [WARN] (theme 25)**
- **V2-054 — Body text under 16px; running text under 12px, functional
  text under 11px, multi-line prose leaded under 1.3. → Body 16px at
  1.5–1.65. [FAIL] (theme 75; floor build rules)**
- **V2-055 — Display text with no `text-wrap: balance`; body copy with no
  `text-wrap: pretty`; a paragraph leaving one word on its last line, or a
  2–3 line head ending on a stub. → Balance heads, pretty body. [WARN]
  (theme F3, F26; web-design-guidelines typography)**
- **V2-056 — Straight quotes in prose, `...` for an ellipsis, justified
  text without `hyphens: auto`. → Curly quotes, `…`, `hyphens: auto`
  with justification. [WARN] (theme F1, F2, F22;
  web-design-guidelines)**
- **V2-057 — A heading level skipped; no `lang`, `<title>` or meta
  description. → Hierarchical heads; document metadata present. [WARN]
  (theme F21, F23)**
- **V2-058 — Text in a sliver at 1440 (under ~16 chars wide over ≥4
  lines); a text block squeezed at any width. → Widen the measure.
  [WARN] (theme F17)**
- **V2-059 — Instrument Serif (or any one serif) used as the default AI
  serif with no reason. → Flag as a default-face signal; a reason no other
  face could satisfy is required to keep it. [WARN] (Avinash, 2026-11-26 —
  V2-original; impeccable default-faces list names Instrument Sans;
  motionsites lists Instrument Serif as a pairing, not a ban)**


### Font files, headline weight & default faces (taste-skill
V2-1067–V2-1068; design-extract V2-1101)

- **V2-1067 — More than four font files loaded on the page. → One
  family, or a display face plus a text face with fixed jobs; four
  files at most. [WARN] (taste-skill)**
- **V2-1068 — Headlines set at weight 700 or 800, bold-and-big
  carrying the headline instead of size and tight tracking. →
  Headline weights 400 (product, service, place) or 500 (tech);
  size and tracking do the work, never bold. [WARN] (taste-skill)**
- **V2-1101 — Only a default typeface: every text style uses Inter
  or the system font stack, with no type of its own. → Pick one
  display face and one body face that belong to this page; a
  default face is a placeholder, not a voice. [WARN]
  (design-extract)**

---

## Part D — Layout & spacing

- **V2-070 — Spacing values off the 4px scale (`mt-[13px]`, `py-[11px]`);
  raw `padding`/`margin`/`gap` lengths where a `--space-*` token exists.
  → The scale; the token. [FAIL] (unslop pass 1; theme 24a)**
- **V2-071 — Rows in one list with different heights/gaps; sibling cards
  with uneven padding; groups closer to neighbors than to their own items.
  → One height, one gap, one padding; inside < between. [WARN]
  (unslop 21–24)**
- **V2-072 — Horizontal scroll at any width 320–1920; `overflow-x` missing
  on `html`/`body`; `100vw` widths. → `overflow-x: clip` on both,
  `width: 100%`. [FAIL] (theme 34; floor rule 4)**
- **V2-073 — Image-bearing grid track on bare `1fr`; display head without
  `overflow-wrap: break-word; min-width: 0`. → `minmax(0, 1fr)`;
  `break-word`, never `anywhere`. [FAIL] (theme 50; floor rule 5)**
- **V2-074 — Hero sized in `vh`; hero ≥92dvh with no stamped posture; hero
  content not all visible at 1280×800 without scrolling (headline, lede,
  primary action, visual focal point). → `dvh`/`svh`; pull the display
  clamp down, tighten leading, two-line lede. [FAIL] (theme 6a, 44b)**
- **V2-075 — At 1920×1080 the container has no `max-width`, gutters under
  120px, a grid gains columns, or the hero no longer fits. → Cap 1360–1520
  and center; hold column counts. [FAIL] (theme 44d; floor rule 14)**
- **V2-076 — A gap under 120px between sections at 1440 (64px where the
  paper changes), or every gap the same. → 120px at least, varied.
  [WARN] (theme 59)**
- **V2-077 — The crowded head: ≥2 h2–h4 nearer what precedes them than
  what they head. → At least twice the space above a head as below it.
  [WARN] (theme 71)**
- **V2-078 — The cramped box: text in a filled/side-bordered box closer
  than max(8px, 0.5em) to its sides or max(4px, 0.3em) to top/bottom, or
  running text within 8px of a phone's edge. → Pad the box; a 16px gutter.
  [WARN] (theme 72)**
- **V2-079 — The thin section: below the hero, a body spanning under ¾ of
  the container at 1440 that is not a statement, or a section with no mass
  (no visual 300px tall, no set of three across, no list/table of three
  rows, no statement at section size). → Widen, add a visual, set a
  statement, or merge. [WARN] (theme 77)**
- **V2-080 — Section heads too small: median `h2` below the hero renders
  under 40px at 1440. → `h2` at the section size token. [WARN]
  (theme 78)**
- **V2-081 — The dead band: at 1440×900, >160px of nothing between the
  hero's lowest content and the fold or the hero's foot. → Center content
  and grow visual/head; never fill with copy. [WARN] (theme 79)**
- **V2-082 — Two `position: sticky; top: 0` elements. → Second gets
  `top: var(--banner-height)`. [FAIL] (theme 56)**
- **V2-083 — CSS-only radio tabs at `position: absolute; top: 0` with no JS
  guard (page jumps on every click). → Radios in flow at zero size, or a
  handler with `preventScroll`. [FAIL] (theme 53)**
- **V2-084 — A border on every box: every container carries a visible
  border, grouping done by borders instead of space. → Group with spacing
  and alignment first; borders only where they clarify. [WARN] (Avinash,
  2026-11-26 — V2-original; theme 3; ui-taste operate)**
- **V2-085 — Dividers on everything: a divider between every item/section
  with no other separation logic. → Vary separation (space, rules, color);
  a divider must earn its place. [WARN] (Avinash, 2026-11-26 —
  V2-original; theme 9)**
- **V2-086 — Same repetitive layout: every product the same layout/type/
  palette; the AI template (hero, three features, call to action, footer);
  same section compositions in the same order as a logged build. → Build
  differently; change a composition or the order. [FAIL] (unslop 78;
  theme 8, 32)**
- **V2-087 — One idea per first screen violated: cards, stat grids or icon
  stacks in the first viewport when they are not the concept. → Mark +
  nav + one headline + one sub + 1–2 CTAs + one media plane. [WARN]
  (motionsites craft)**
- **V2-088 — Text and subject collide: headline sits on the busy part of
  the image/video. → Move the media (object-position, oversize 110–120%,
  translate) before shrinking the text. [FAIL] (motionsites craft;
  theme 73)**
- **V2-089 — A grid/wrapping row leaves one item alone on its last row
  under a fuller row. → Rebalance the row. [WARN] (theme F20)**
- **V2-090 — Content a phone never gets: ~40 words or more shown at 1440
  and hidden at 375, or a table opening with ≥2 columns off-screen. →
  Same content at every width, reflowed. [WARN] (theme F25)**


### Screens, edges, headings, splits & stacking (taste-skill
V2-1069–V2-1072; design-extract V2-1102–V2-1103)

- **V2-1069 — A section is not exactly one or two screens tall at
  1440x900, or the hero shares the first screen with the next
  section, or a neighbour's heading or picture shows in a
  section's tile. → Plan the page as screens: hero alone first,
  every section one or two screens, content merged or given its
  picture when short. [FAIL] (taste-skill)**
- **V2-1070 — Content edges are not equal left and right: blocks
  start or end off the wrap lines or the grid columns, or visuals
  stop short of the right line on one side only. → Every block
  starts on the left line or a column start and ends on a column
  end, the last on the right line. [FAIL] (taste-skill)**
- **V2-1071 — A section's h2 is not its first content, or a
  section holds a second h2. → One h2 per section, first,
  top-aligned under the section top padding; a two-screen
  section's second group carries no second h2. [WARN]
  (taste-skill)**
- **V2-1072 — Split sections mirror or alternate (visual left one
  section, right the next), or body text is centred wider than
  half the wrap. → Splits are text left, visual right,
  top-aligned, every time; centred text only for the centred hero.
  [WARN] (taste-skill)**
- **V2-1102 — Nearly all text centred, section after section (70%
  or more of text area centred). → Centre the hero and the
  closing call, left-align the reading copy; centred text is a
  moment, not a layout system. [WARN] (design-extract)**
- **V2-1103 — A z-index war: values over 9999, or many distinct
  z-index values crowded into a narrow range, with no z scale
  written down. → One z scale, stated as a rule (base, dropdown,
  overlay, modal, toast); nothing above it, nothing invented
  mid-file. [WARN] (design-extract)**

---

## Part E — Components & chrome (cards, buttons, nav, footer)

- **V2-100 — A card inside a card. → One containment layer. [FAIL]
  (theme 4; floor rule 11; impeccable craft-floor 10)**
- **V2-101 — Three equal columns of icon-above-heading tiles; an icon in a
  rounded tile above a heading; a thick colored side stripe on a card. →
  Vary widths/heights, inline icons, hairline or no border. [WARN]
  (theme 3)**
- **V2-102 — Same-size icon + heading + text cards as the page structure;
  equal-width same-content cards. → One main element biggest, rest smaller
  and different in kind. [FAIL] (impeccable craft-floor 10; unslop 38)**
- **V2-103 — Three icon cards in a row as the feature section (the template
  frame). → Replace the point list with a visual: one feature demoed,
  words changing, object transforming. [FAIL] (Avinash, 2026-11-26;
  theme 3; bang-motion template frame)**
- **V2-104 — Squircle buttons: the iOS-style superellipse shape used as the
  default button everywhere. → A radius from the page's own shape scale,
  stated as a rule; squircle only when the brand owns it. [WARN]
  (Avinash, 2026-11-26 — V2-original)**
- **V2-105 — Every element a full pill (search, buttons, cards). → Radius
  by size, nested radius math (outer − padding, never below 4). [WARN]
  (unslop 34)**
- **V2-106 — A bar down one side of a rounded box (one-sided border, inset
  shadow, pseudo-element), any color/state; colored left borders as the
  only accent. → Full border, tint, or leading icon/label. [FAIL]
  (impeccable craft-floor 17; ui-taste habitual design)**
- **V2-107 — Buttons: more than one filled-primary button recipe on a page,
  or two filled buttons side by side; a button label or primary nav link
  wrapping at any width 320–1920. → One primary style; shorten labels;
  `white-space: nowrap`. [FAIL] (theme F4, 49a)**
- **V2-108 — Arrows on every button: an arrow glued to link/button text
  (`Learn more →`) repeated across the page. → A verb as the label; one
  arrow as a designed detail at most. [WARN] (Avinash, 2026-11-26;
  theme 63)**
- **V2-109 — Pills above the headline: a pill badge (`✨ Introducing X
  2.0`), a BETA pill, or a version badge in the hero. → Remove, or one
  quiet text link if it is real news. [FAIL] (unslop 41; theme 66)**
- **V2-110 — `PRO`, `New ✨`, `Beta 🚀` badges everywhere; glowing pills
  for counts, plans, shortcuts, status. → Quiet mono text, or one quiet
  text badge. [WARN] (unslop 32–33)**
- **V2-111 — Emoji standing in for an icon; emoji in UI chrome (0
  allowed); two icon libraries on one page. → One icon library, custom
  SVG, or typography. [FAIL] (theme 30a–b; unslop 15–16; ui-taste
  law 5)**
- **V2-112 — Sparkle ✨ for anything AI; logo as gradient tile + sparkle +
  gradient wordmark; glossy orb / gradient ball as logo mark. → Plain
  icon only where it explains something; flat glyph in one solid color,
  or wordmark alone. [FAIL] (unslop 19, 39–40)**
- **V2-113 — Icons in many sizes and colors, or nudged off the column. →
  One size (16/18px), one stroke (1.5), text-role color, same icon-box
  width. [WARN] (unslop 17–18)**
- **V2-114 — The AI nav (wordmark left, inline links, button right,
  hairline under) or the AI footer (four link columns, social row,
  copyright) with no decision behind it. → Decide it and name it, or build
  another shape. [WARN] (theme 42)**
- **V2-115 — Code breadcrumbs: breadcrumb trails rendered like code paths
  (`home / products / item` in mono font with slashes). → Breadcrumbs in
  the body face, sentence case, as navigation — never as a code artifact.
  [FAIL] (Avinash, 2026-11-26 — V2-original; see Part J, top severity)**
- **V2-116 — A modal for a task needing neither interruption nor protected
  focus. → Inline flow, or a route if a link could open it. [WARN]
  (impeccable craft-floor 14; ui-taste habitual design)**
- **V2-117 — The hero-metric template: big number, small label, supporting
  stats, accent — used instead of product substance. → Show the product,
  not the metric. [FAIL] (impeccable craft-floor 11; ui-taste habitual
  design)**
- **V2-118 — The fake product: a built mock of a product that exists and
  could be reached, or a drawn interface where a screenshot belonged. →
  Run it, put it in a telling state, capture the real thing. [WARN]
  (theme 84)**
- **V2-119 — A hand-drawn browser bar (traffic lights, URL pill) or OS
  window title bar; a phone, laptop, terminal or editor frame as
  decoration. → A real screenshot in a `<figure>`, or no chrome; one frame
  or none, real content inside. [FAIL] (theme 47a–b)**
- **V2-120 — Imitation material: hero "product UI" of styled divs, a
  many-vertex `clip-path` standing in for a photo's edge, CSS bevels
  faking a physical object, a decorative grid/stripe background with
  nothing under it. → Product built inside a slot, a real asset, or
  nothing. [WARN] (theme 47c)**
- **V2-121 — The wireframe page: >5 empty `data-slot`s on one page, or ≥4
  in one row; a slot rendering under 40px; a gradient block ≥300×200px
  showing nothing but its wash. → Set the set in type; a slot that stays
  holds a library photo or the product. [WARN] (theme 68, 81, F18)**
- **V2-122 — The counting device: ≥24 identical marks (ticks, dots, bars,
  squares) standing for a quantity. → Set the number in type. [WARN]
  (theme 82)**
- **V2-123 — The photo wall: below the hero, photographs cover more than
  ~a third of the page. → Keep the strongest pictures, set big. [WARN]
  (theme 83)**
- **V2-124 — The stock close: last section before footer, or footer, is an
  email sign-up on a page whose job is not a mailing list. → End on what
  the visitor came to do. [WARN] (theme 85)**
- **V2-125 — The fake send: a form that prints success ("Sent", "Reserved",
  "You're on the list") with no request behind it. → No success state
  until the form is wired; the handoff names the endpoint. [FAIL]
  (theme 70)**
- **V2-126 — Charts with rainbow bars, glowing bars, pill bars, uppercase
  day labels; every chart in several shades of the accent; sparklines or
  mini bars on every stat card. → One or two series, muted grid, mono
  labels, one highlight color; stat card = label + figure + change.
  [WARN] (unslop 35–37)**
- **V2-127 — More than one corner-radius scale, or mixed radii with no
  stated rule; radii that break the shape lock ("actions are pills, cards
  16, inputs 8"). → One scale, stated as a rule, never violated. [WARN]
  (ui-taste law 4; unslop pass 7)**
- **V2-128 — One label per intent violated: "Get started", "Start now",
  "Begin" for the same action on different screens. → One phrasing,
  everywhere. [WARN] (ui-taste law 6)**
- **V2-129 — States missing: a control without hover, disabled, loading,
  error, empty, success behavior; a form that validates nowhere near the
  field. → All eight states; errors inline, first error focused. [FAIL]
  (ui-taste law 8; theme 26b, 39a; impeccable polish)**
- **V2-130 — Focus: no `:focus-visible`, a ring under 3:1, a ring that
  fades in, an outline removed with nothing in its place. → Instant ring
  at 3:1 or better. [FAIL] (theme 15, 26a; floor rule 6)**


### Actions, icons, headers & recipes (taste-skill V2-1073–V2-1075;
design-extract V2-1104–V2-1105)

- **V2-1073 — The main action appears more than twice on one
  screen: nav button plus hero button plus phone bar, or a third
  copy anywhere in the same viewport. → The main action reads the
  same word for word in nav, hero, close and phone bar, and shows
  at most twice on any one screen. [FAIL] (taste-skill)**
- **V2-1074 — A named tool or product shows a drawn look-alike
  icon, a letter in a circle, a generic glyph or a grey stand-in
  where its real brand icon exists. → The real icon in its own
  full colours, fetched as a local file; a fictional client's own
  mark is designed, never borrowed. [FAIL] (taste-skill)**
- **V2-1075 — The fixed header changes with scroll: it shrinks,
  hides, turns transparent or blurred, gains a shadow, or flips
  colour as the page moves. → One fixed opaque bar, same height,
  same ground, same hairline at every scroll depth. [WARN]
  (taste-skill)**
- **V2-1104 — One radius on everything: a single radius value on
  80% or more of the rounded elements (6–24px), on buttons, cards
  and inputs alike, regardless of hierarchy. → A radius scale by
  size — small controls tighter, large surfaces looser — stated as
  a rule and followed. [WARN] (design-extract)**
- **V2-1105 — The same component in three or more visual recipes
  that share no tokens: three button styles, three card styles,
  three input styles, each invented on its own page. → One recipe
  per component, with size and state as variants of it, never a
  fresh recipe. [WARN] (design-extract)**


### Headlines, word budgets & honest facts (taste-skill,
V2-1076–V2-1081)

- **V2-1076 — The h1 does not name the category and the buyer or
  the place in 2 to 8 words, or the first screen holds no hard fact
  (a number, a place, a price or a date). → H1 names what is sold
  and for whom or where; the first screen carries one hard fact.
  [FAIL] (taste-skill)**
- **V2-1077 — Words per screen over budget: tech over 80, product
  over 47, place over 44, service over 34, or the page over about
  900 words outside UI mocks, diagrams and code. → Cut in this
  order: a second sentence under a heading, card bodies to one
  sentence of 12 to 18 words, a fourth card; the UI says the rest.
  [WARN] (taste-skill)**
- **V2-1078 — Copy devices over budget on one page: headings in
  two fragments ("X. Y.") more than once; contrast frames ("X, not
  Y", "rather than", "instead of", "without the") more than twice
  in total; negation runs ("No X. No Y.") more than once; virtue
  words about the client (honest, calm, quiet, actually, simply,
  genuinely) at all. → Each device once at most, where it lands
  hardest; the fix is facts, never synonyms. [WARN] (taste-skill)**
- **V2-1079 — A heading has no noun naming a thing (the product, a
  part of it, the place, or a section noun such as prices, rooms,
  menu, hours), or a heading is a question outside the FAQ, or a
  heading's grey second half runs on as a phrase instead of its own
  sentence. → Every heading names a thing; questions live in the
  FAQ; a grey half ends with a full stop before the muted span.
  [WARN] (taste-skill)**
- **V2-1080 — Contact details the brief does not give: a street
  address with a house number, postcode or map coordinates; a phone
  number or tel: link the brief never gave; an invented street, or
  a "Get directions" link with no street behind it. → Street and
  district only (district only when no street is given); no phone
  unless the brief gives one; directions only with a street.
  [FAIL] (taste-skill)**
- **V2-1081 — An assumed price, hour, date or place is shown as
  fact with no marker, or an open-now line is driven by assumed
  hours. → Assumed facts carry their marker and are listed for the
  client to supply; assumed hours never drive an open-now line.
  [JUDGE] (taste-skill)**

---

## Part F — Copy & text slop

- **V2-140 — Headline that fits any product ("Supercharge your workflow
  with AI"); copy that says nothing specific. → Say what the product does
  for whom, in its own nouns. [FAIL] (unslop 42; theme 19)**
- **V2-141 — Hype words: supercharge, seamless, unlock, magic,
  revolutionize, empower, elevate, effortless, unleash, next-generation,
  world-class, best-in-class, industry-leading, mission-critical,
  future-proof. → What the thing actually does. [FAIL] (unslop 29;
  theme 19; stop-slop jargon)**
- **V2-142 — Made-up stats: invented metrics, testimonials, logo walls,
  case-study counts, fake-looking data (`$123,456`, `[X]`, `Trusted by
  10,000+ teams`, `99.9%`, `N× faster`). → The user's real number, a text
  slot, or nothing. [FAIL] (theme 46a; unslop 31, 47)**
- **V2-143 — Greeting headlines ("Welcome back, Damir! 👋"); exclamation
  marks and `!!`; changes without a reference (`+12%!!`). → Page/period as
  title; `+12% vs last month`. [FAIL] (unslop 25–27)**
- **V2-144 — Trailing periods on labels, buttons, headlines, captions;
  titles and claims ending with a period, including two-word phrases. →
  No period on short strings; paragraphs keep theirs. [WARN] (unslop 30;
  bang-motion Law #4; stop-slop)**
- **V2-145 — Two-word sentences stacked as staccato ("Not always. Not
  perfectly." / "X. And Y. And Z." / "[Noun]. That's it."). → Complete
  sentences; two-word sentences are fine alone, slop stacked. [WARN]
  (stop-slop dramatic fragmentation; Avinash, 2026-11-26)**
- **V2-146 — Binary contrasts ("Not X, it's Y", "The answer isn't X. It's
  Y"), negative listings ("Not a X... Not a Y... A Z."), rhetorical setups
  ("What if...", "Here's what I mean:"). → State Y directly. [WARN]
  (stop-slop structures)**
- **V2-147 — Throat-clearing openers ("Here's the thing:", "The truth is,",
  "It turns out", "Let me be clear"), filler ("At its core", "In today's
  landscape", "When it comes to"), meta-commentary ("The rest of this
  essay..."). → Cut to the point. [WARN] (stop-slop phrases)**
- **V2-148 — Adverbs (really, just, literally, genuinely, honestly, simply,
  actually, deeply, truly) and lazy extremes (every, always, never,
  everyone, nobody). → Specifics; kill the adverb. [WARN] (stop-slop)**
- **V2-149 — Passive voice; inanimate things doing human verbs ("the
  decision emerges", "the data tells us"); narrator-from-a-distance
  ("Nobody designed this", "People tend to..."). → Name the human actor;
  put the reader in the room. [WARN] (stop-slop)**
- **V2-150 — Em dashes anywhere; rebuttal cadence ×3+ ("Not a feature. A
  platform."); placeholder names (Jane Doe), startup clichés (Acme,
  Nexus), stock second actions (Learn more, Get started, Book a demo),
  stock footer lines. → Commas/periods; say what the product does.
  [WARN] (stop-slop; theme 19)**
- **V2-151 — The word "quiet" as a trust claim ("quietly trusted by"). →
  Say who trusts it, with a source, or remove it. [WARN] (theme 19;
  Avinash, 2026-11-26)**
- **V2-152 — One fact (price, time, date, count) printed in ≥4 sections,
  or a section's last line restating its heading. → Say each fact once,
  where it does work. [WARN] (theme 69)**
- **V2-153 — Wordy placeholders ("Search anything..."); vague declaratives
  ("The reasons are structural", "The implications are significant"). →
  "Search"; name the specific thing. [WARN] (unslop 28; stop-slop)**
- **V2-154 — Text score below 35/50 across Directness, Rhythm, Trust,
  Authenticity, Density (each 1–10). → Revise. [WARN] (stop-slop
  scoring)**
- **V2-155 — Headline 3–9 words over 2–3 lines violated by a wall of
  headline text; sub longer than 1–2 sentences / 15–30 words; CTA not
  verb-first in 2–3 words. → Short, specific, believable. [WARN]
  (motionsites copy; theme build rules)**
- **V2-156 — Invisible characters in page text: zero-width spaces, word
  joiners, soft hyphens, BOM, any other Unicode format character. →
  Delete them; a keyboard never types one. [FAIL] (ig-human humanize.py
  pass 1; detect.py FINGERPRINT)**
- **V2-157 — Curly quotes, the ellipsis character, or hard spaces in page
  text. → Straight quotes, three dots, normal spaces. [WARN] (ig-human;
  detect.py FINGERPRINT)**
- **V2-158 — Sentence lengths near-uniform across a section: variation
  under 0.35 with 4 or more sentences. → Break one sentence in half; let
  another run long. [WARN] (detect.py BURSTINESS; GPTZero burstiness)**
- **V2-159 — No contractions and no first or second person in 25 or more
  words of copy. → Write like you talk, or write down why the brief pins
  a formal register. [WARN] (detect.py VOICE)**
- **V2-991 — Template block shipped with its demo copy or placeholder
  text still in place. → Replace every line of demo copy with the
  product's own words before shipping; placeholder text is not content.
  [WARN] (component-lib; checked against Part F — no existing rule
  covers shipped demo copy; V2-153/V2-683/V2-743 cover placeholders as
  labels only)**

## Part F2 — Detection-panel signals

- **V2-206 — Rule-of-three triads ("fast, friendly, and reliable."). →
  Two items or four; three is the model's default rhythm. [WARN]
  (ig-human structures triad)**
- **V2-207 — Staged reveals: "In summary", "In conclusion", "Here's what
  I learned", one-word question lines ("The result?"). → State the point
  directly; answer inline. [WARN] (ig-human structures in-summary,
  heres-what, the-result)**
- **V2-208 — Hashtag walls (5 or more tags on one line) or engagement
  bait ("follow for more", "tag someone", "double tap if") in page copy.
  → Cut them; say what the page does. [WARN] (ig-human structures
  hashtag-wall, engagement-bait, follow-bait)**
- **V2-209 — A section of 100 or more words with no number, name, date,
  or concrete noun. → Add the real specific, or cut the section. [JUDGE]
  (detect.py SPECIFICITY; GLTR)**

  Known limits (mechanical checks): V2-156 fires once per line; the
  curly apostrophe (') is deliberately not flagged; V2-206 fires only on
  sentence-final triads; V2-158/V2-159 need prose (4+ sentences / 25+
  words) and skip CSS/JS silently; the contraction regex also counts
  possessives like "Avinash's".


### Hero, hover, loops, beats, carousels & counts (taste-skill
V2-1082–V2-1087; animated-backgrounds V2-1121)

- **V2-1082 — The hero enters more than once, or never settles, or
  a loader or gate hides words before they can be read. → The hero
  arrives once on load, inside the V2-165 entrance cap, then
  stands; without script or under reduced motion it stands as
  written. [WARN] (taste-skill)**
- **V2-1083 — Hover answers are missing or wrong: a linked card
  does not lift 2px, a button does not step 1px on hover and press
  1px down, or anything tilts, glows, follows the pointer or uses
  a magnetic pull. → Card lifts 2px, button steps and presses; no
  tilt, glow or magnet. [WARN] (taste-skill)**
- **V2-1084 — A looping card visual runs a cycle outside 2.5–4
  seconds, or does not restart when the pointer or keyboard focus
  enters its card, or more than one loop runs in a card group. →
  One cycle of 2.5–4s, repeating, restarting on pointer/focus
  entry; one loop per card group, the rest holding their finished
  picture. [WARN] (taste-skill)**
- **V2-1085 — More than one live effect on a page, or more than
  three beats (effect, scene, moments) in total, or two beats in
  one section or in neighbouring sections, or the back third of
  the page not calm before the close. → One effect; at most three
  beats with a calm section between them; the back third calm.
  [WARN] (taste-skill)**
- **V2-1086 — A carousel, auto-advancing slider or timed tabs
  anywhere on the page. → No carousels, no sliders that advance by
  themselves, no timed tabs; content sits still until the visitor
  acts. [WARN] (taste-skill)**
- **V2-1087 — More than one animated count or number roll on a
  page (a counter moment plus a data-count, or two counters), or a
  count used for a year, a price or a phone number. → One count a
  page, on open ground, never in a card; its final figure in the
  HTML. [WARN] (taste-skill)**
- **V2-1121 — A decorative layer that follows the pointer — cursor
  glow, trail, fluid, spark burst — sitting on top of the page and
  intercepting clicks meant for what is underneath. → The overlay
  is `pointer-events: none`; decoration never takes a click.
  [WARN] (animated-backgrounds)**

---

## Part G — Motion & interaction

- **V2-160 — `transition: all`; animating `width`, `height`, `top`,
  `left`, margins or padding. → List the properties; `transform` and
  `opacity` only. [FAIL] (theme 10a–b; unslop 60; floor rule 2)**
- **V2-161 — Section fading on scroll: the same fade-and-rise / scroll
  reveal applied to more than one section, or to a section's heading and
  body as a unit. → ONE load entrance on the page (the hero, at load,
  one cascade, finishing inside ~300ms per V2-957) + ONE scroll reveal
  per below-fold section — the same 350ms ux-motion curve, no stagger,
  no heading-level entrance (V2-1150). Two load entrances, a staggered
  reveal set, or a heading that fades is still a section fading.
  Content-driven motion (a chart drawing, a fill growing, a number
  counting, a state changing) needs no reveal at all. [WARN] (Avinash,
  2026-11-26; unslop pass 9; impeccable animate HARD BAN — a generic
  fade-and-rise is not a thesis; reworded 2026-11-29 to admit
  content-driven reveals: §26 .settle-on-every-heading was the banned
  pattern under a new name; reworded 2026-11-30 to admit one scroll
  reveal per section: §32, NO-GENERIC first-scroll motion)**
- **V2-162 — Looping motion with no reason (`animate-pulse`,
  `animate-ping`, breathing glows, floating, parallax, shimmer on
  headlines). → Static. [FAIL] (unslop 55, 59)**
- **V2-163 — Bounce or overshoot easing on UI state; bouncy springs on
  simple UI. → Exponential ease-out (one curve,
  `cubic-bezier(0.22, 1, 0.36, 1)`). [WARN] (theme 12; unslop 57)**
- **V2-164 — Hover effects: same lift/scale on every card, >1 effect on
  one element, image scaling/rotating on hover, hover on a non-interactive
  element, hover motion that moves a neighbor or takes its pointer target.
  → One signal per element, on the container; hovered element stays put,
  a child carries the motion. [WARN] (theme 11; impeccable animate)**
- **V2-165 — Durations off the tokens: hover/press 120–180ms, menus
  160–220ms, entrances 300–500ms, routine state change 150–300ms; exit
  slower than entrance. → Token durations; exit faster than entrance.
  [WARN] (unslop tokens; impeccable animate)**
- **V2-166 — No `prefers-reduced-motion: reduce` fallback on any keyframe
  or transform transition; content hidden at rest depending on JS to show
  it. → Visible by default; reduced-motion path with an intentional
  alternative. [FAIL] (theme 27, 62; floor rule 7)**
- **V2-167 — Auto-rotating content with no pause on hover and focus; video
  autoplaying without `muted`; autoplay motion past 5 seconds with no
  pause control. → Pause on hover/focus + visible pause control;
  `autoplay muted loop playsinline`. [FAIL] (theme 18, 28a)**
- **V2-168 — Tooltip focus delay equal to hover delay. → Hover 800–1000ms,
  focus 0. [FAIL] (theme 17)**
- **V2-169 — Ken Burns (scale 1.0→1.05 on a photo) as the only motion; a
  still background with only text fading/sliding over it. → Background
  motion language from the style brief; scenes change because the world or
  camera moves, not because a section fades. [FAIL] (bang-motion PPT test
  4; Law #1)**
- **V2-170 — Slideshow structure in code: ≥3 scenes as `<section>`s
  switched with `autoAlpha`/opacity; first scene text enlarged then
  exiting left + three feature tiles + typed input + hook → feature →
  feature → promise → logo → CTA. → One flowing world; re-pick the frame.
  [FAIL] (bang-motion PPT tests 1, 8)**
- **V2-171 — Determinism broken: render path reads the system clock
  (`Date.now()`) or `Math.random()`. → All visuals a pure function of
  timeline time. [FAIL] (bang-motion Law #2)**
- **V2-172 — Text pocket unreadable: background in the text pocket neither
  dark (≤25% luminance) nor light (≥80%) — "busy middle"; background
  elements brighter than the letters. → Dark or light pocket; background
  elements from the dark side, opacity ≤.35 in the pocket, ≤40 bright
  elements. [FAIL] (bang-motion Law #4)**
- **V2-173 — Minimum text violated on a 1080 stage: text below 30px (body
  ≥44, label ≥34, credit ≥30). → Raise to the minimums. [WARN]
  (bang-motion workflow)**
- **V2-174 — A celebratory toast for an effect the user already sees;
  waiting faked with a flourish; sound without consent. → Silent success;
  truthful progress; no sound without opt-in. [WARN] (theme 16;
  impeccable delight)**
- **V2-175 — Motion that is not the product's: parallax layers, scroll
  reveals, hover lifts used as the focal moment. → The focal moment must
  come from this product. [WARN] (impeccable animate HARD BAN)**

## Part G2 — UX motion principles (ux-motion)

Twenty principles with numbers, from the ux-motion principles Avinash
supplied 2026-11-26. Written fresh in V2's own words; the numbers are
the source's. Most screens need four or five, not all twenty. License:
none stated in the source supplied — the source text is NOT copied into
this repo, only the principles, paraphrased. Mechanical checks: V2-959
(linear easing) and V2-962 (routine transitions over 500ms) run in
`scripts/check.mjs` on parsed CSS declarations, with fixtures
`motion-linear.html` / `motion-slow.html` and tests; the other 18 are
agent checks, listed in the deep-scan report and in
`staging/references/scoring.md`.

- **V2-955 — Squash and stretch: a pressable playful element (toggle,
  like button, draggable card) with no squash on press; or squash
  applied to text, numbers or data. → On press, squash one axis and
  stretch the other so the area stays about the same (scaleX 1.1 with
  scaleY 0.9), 80–150ms. Never squash text, numbers or data. [WARN]
  (ux-motion 1)**
- **V2-956 — Anticipation: a big move or launch with no wind-up — no
  small move in the opposite direction first. → Wind up 60–200ms,
  travelling roughly 5–25% of the main move (a send button swings back
  before it flies off; a card dips before it is flung away). Save it for
  launches and big moves; a plain button needs none. [JUDGE]
  (ux-motion 2)**
- **V2-957 — Stagger: a list that brings all items in at once; or a
  cascade that runs past ~300ms total. → Stagger 30–60ms between items,
  whole cascade under about 300ms; past the first 6–8 items, show the
  rest together. [WARN] (ux-motion 3)**
- **V2-958 — Follow through: children moving in lockstep with the parent
  on sheets, cards with avatars, or anything with loose parts — nothing
  lags or settles after the main body stops. → Let children lag the
  parent by 20–60ms, or use a spring with a small overshoot (damping
  ratio about 0.7–0.85). [JUDGE] (ux-motion 4)**
- **V2-959 — Slow in, slow out: linear easing on a move that is not a
  spinner, progress bar, marquee or continuous loop; or the wrong easing direction
  (ease-in on entry, ease-out on exit). → Ease-out for entering
  (`cubic-bezier(0.16, 1, 0.3, 1)`), ease-in for leaving
  (`cubic-bezier(0.7, 0, 0.84, 0)`), ease-in-out for moving across the
  screen (`cubic-bezier(0.65, 0, 0.35, 1)`). Linear only for spinners,
  progress bars, marquees and continuous loops. [WARN] (ux-motion 5; V2-163 sets the
  default curve)**
- **V2-960 — Moving in arcs: a diagonal move that travels in a straight
  line. → Animate x and y with different easings (ease-out on one axis,
  ease-in on the other) so the path bends. Short moves under about 40px
  may stay straight. [JUDGE] (ux-motion 6)**
- **V2-961 — Secondary action: a main action with no supporting motion;
  or a secondary motion that competes with the main one. → Add one small
  motion that backs up the main action (the heart fills while the count
  ticks up), at the same time or right after, always smaller and
  quieter. If it competes for attention, cut it. [JUDGE] (ux-motion 7)**
- **V2-962 — Snappy timing: a routine transition over 500ms. → Small
  feedback (hover, press) 100–150ms; most UI transitions 150–300ms;
  large panels and full-screen moves up to about 400ms. Over 500ms feels
  slow unless it is a one-time moment like onboarding. Extends V2-165's
  tokens. [WARN] (ux-motion 8)**
- **V2-963 — Exaggerated feedback: overshoot or bounce used as the
  default easing on ordinary UI state. → Exaggeration is for moments
  that matter only — a like pops to 1.2x before settling, a wrong
  password shakes 3 times over about 300ms. Keep it short. If everything
  is exaggerated, nothing stands out. Default easing stays the
  exponential ease-out of V2-163. [WARN] (ux-motion 9)**
- **V2-964 — Solid drawing in 3D: flat cards and buttons with no depth
  where the style calls for it — no layered shadow, no light highlight
  on top edges, no perspective tilt. → Give flat things depth: layered
  shadows, a highlight on top edges, small perspective tilts (rotateX or
  rotateY up to about 10–15 degrees with `perspective` around
  800–1200px). Cards that tilt toward the cursor and buttons that press
  into the page both use this. [JUDGE] (ux-motion 10)**
- **V2-965 — Origin awareness: a dropdown, popover or modal that scales
  from the centre of the screen instead of from what opened it. → Set
  `transform-origin` to the trigger: a dropdown scales from its button,
  a popover from its anchor, a modal from the card that opened it.
  Scaling from the centre breaks the link between cause and effect.
  [WARN] (ux-motion 11)**
- **V2-966 — Fitts's law: a touch target under 44×44pt (Apple) /
  48×48dp (Material) on a primary action, with no padded hit area; or
  frequent actions placed far from where the pointer or thumb already
  is. → Pad the hit area even when the visible icon is smaller; put
  frequent actions near the pointer or thumb; on desktop, screen edges
  and corners are the easiest targets. V2-954 stays the FAIL floor at
  24×24 CSS px. [WARN] (ux-motion 12)**
- **V2-967 — Rubber banding: dragging past the edge hits a hard wall —
  the content stops dead instead of stretching. → Stretch instead of
  stopping: move the content by a shrinking fraction of the drag, then
  spring back on release. A hard wall feels broken; resistance tells
  people they hit the end. [WARN] (ux-motion 13)**
- **V2-968 — Hick's law: too many choices in one view, with no grouping
  and no recommended pick. → Cut options, group the rest, hide advanced
  settings behind "More" or a second step. When one option is right for
  most people, mark it as recommended. [JUDGE] (ux-motion 14)**
- **V2-969 — Von Restorff: two or more items highlighted in one view —
  two standout colours, two big treatments — so nothing stands out. →
  Only one thing per view gets the standout treatment (the main action
  or the recommended plan). Two highlighted items cancel each other out.
  See also V2-015 (accent spend). [WARN] (ux-motion 15)**
- **V2-970 — Doherty threshold: a tap or click with no visible response
  within 100ms; or work that takes over 400ms with no skeleton, progress
  or optimistic update. → Respond within 400ms, show feedback within
  100ms; if the real work takes longer, update the UI right away
  (optimistic update), show a skeleton, or show progress. Never leave a
  click with no visible response. [FAIL] (ux-motion 16)**
- **V2-971 — Interruptible motion: an animation the user cannot change
  their mind about mid-way — input blocked while something moves, or a
  keyframe animation that restarts from the beginning when reversed. →
  Animate from the current value, never block input while something
  moves; use transitions or springs (which retarget smoothly) for
  anything the user can reverse, like menus, drawers and toggles. [WARN]
  (ux-motion 17)**
- **V2-972 — Fast closing: a close that runs as slow as (or slower than)
  the open. → Close faster than you open: open in about 250ms with
  ease-out, close in 100–150ms with ease-in — exits about half to a
  third of the entry. Pins the numbers behind V2-165's "exit faster than
  entrance". [WARN] (ux-motion 18)**
- **V2-973 — Peak-end rule: a flow that ends with nothing — no summary,
  no success signal; or a flow whose end moment is a toast restating an
  effect the user already sees. → Give the end of a flow a real moment:
  a checkmark that draws in, a short success animation, a clear summary.
  Also fix the most frustrating step first — people remember that one
  too. The end moment must be real, not a restatement (see V2-174).
  [WARN] (ux-motion 19)**
- **V2-974 — Frequency of use: a surface used many times a day (command
  palette, search) that opens with a flourish every time. → The more
  something is used, the less it should animate: frequent surfaces
  appear almost instantly with no flourish. Onboarding, first-time
  success and rare celebrations may take more time and motion. Reduced
  motion stays V2-166: swap movement for a quick fade or no animation
  when `prefers-reduced-motion` is set. [WARN] (ux-motion 20)**

## Part G3 — Motion libraries (motion-primitives, animejs, animated-components, animated-backgrounds)

Motion rules from the free libraries Avinash supplied 2026-11-26
(Motion Primitives MIT, Anime.js MIT), plus the animated-component
rules (V2-1001–V2-1007) and the animated-background rule (V2-1122),
recorded from the component libraries. Written fresh in V2's own
words; the libraries' code is never copied into the repo — a project
installs the library it needs. These extend Part G2; the other 18 G2
principles stay agent checks, and so do these.

- **V2-975 — Dialog or popover that opens with a plain fade and no
  morph from its trigger; the panel appears without any shared size or
  position with the button that opened it. → Morph the panel out of its
  trigger (shared layout, size and position carry over); a fade alone
  is not a morph. [WARN] (motion-primitives; V2-965 pins where it
  scales from, this pins whether it morphs at all)**
- **V2-976 — Scramble, shimmer or rolling text effect applied to body
  copy or to more than one line of real text. → Keep text effects to
  one short display line at most; body copy stays still and readable.
  [WARN] (motion-primitives; V2-162 already fails shimmer on
  headlines)**
- **V2-977 — Infinite slider or marquee whose repeated copy is read
  twice by assistive tech. → Mark every duplicated copy aria-hidden so
  a screen reader hears the content once. [WARN] (motion-primitives)**
- **V2-978 — Cursor-following spotlight or glow used as the only hover
  signal, or a spotlight running on a page with no interactive surface
  under it. → A spotlight is decoration, never the signal: the hovered
  element still needs its own state change; drop the effect where
  nothing is interactive. [WARN] (motion-primitives; V2-164
  one-signal-per-element, V2-012 coloured glow)**
- **V2-979 — Animated number with no static text fallback; the value
  exists only as moving digits, so it is unreadable while it runs and
  silent to assistive tech. → Render the final value as plain text and
  animate a copy of it, or give the live value an accessible name.
  [WARN] (motion-primitives)**
- **V2-980 — Dock or magnifying icon row with no keyboard path; the
  icons only grow for a pointer and cannot be reached or activated from
  a keyboard. → Every dock item is a real button with a visible focus
  state; magnification is pointer-only decoration. [WARN]
  (motion-primitives)**
- **V2-981 — Custom cursor that hides the native pointer, with no
  fallback on touch devices or for keyboard users. → Keep the native
  pointer visible, or restore it wherever the custom cursor cannot
  track (touch, keyboard focus). [WARN] (motion-primitives)**
- **V2-982 — Spring easing that is still visibly moving more than a
  second after the interaction, or a spring used as the default ease on
  ordinary state changes. → Springs are for playful moments with a
  quick settle; ordinary UI uses a fixed ease-out, and a spring must
  come to rest fast. [WARN] (animejs; V2-163 bounce/overshoot, V2-963
  exaggeration-only-for-moments)**
- **V2-983 — Staggered entrance whose motion order disagrees with the
  reading order (centre-out or grid stagger on a list the user reads
  top to bottom). → Stagger in reading order; centre-out and grid
  staggers belong to decorative grids, not to lists people read.
  [JUDGE] (animejs; V2-957 pins stagger timing 30–60ms, under ~300ms
  total)**
- **V2-984 — Scroll-scrubbed section that pins content and blocks
  normal scrolling until its animation finishes. → A scrubbed section
  must let the user scroll past it freely; pinning that traps the
  scroll is scroll-jacking. [WARN] (animejs)**
- **V2-985 — Draggable element with no keyboard alternative and no
  bounds; it can be dragged off-screen and lost. → Every draggable has
  a keyboard path and a boundary it springs back to. [WARN] (animejs;
  V2-967 rubber banding)**
- **V2-1001 — Two or more ambient glow backgrounds stacked on one
  surface (aurora + beams + grid + noise on the same hero). → One
  ambient background per surface; pick the one that serves the
  content and drop the rest. [WARN] (animated-components; V2-012 already fails
  each glow on its own — this is the stack)**
- **V2-1002 — Headline words that start invisible (opacity-0 or
  blurred) and only appear when a JS animation runs. → The real copy
  must be readable without the animation; animate from visible, never
  from nothing. [WARN] (animated-components; V2-999 typing on every visit and
  V2-161 generic entrances — this is the first-load version)**
- **V2-1003 — 3D tilt card whose depth and elevation only appear on
  pointer hover, with no focus state. → The tilt must also answer to
  keyboard focus, or the card stays static. [WARN] (animated-components;
  V2-964 tilt/depth, V2-980 keyboard paths)**
- **V2-1004 — Infinite loop of content cards (testimonials, logos)
  with no pause control. → Pause on hover and focus, plus a visible
  pause button. [WARN] (animated-components; V2-624 auto carousels, V2-977
  marquee duplication — the missing piece is the pause)**
- **V2-1005 — Animated or moving gradient border on a button or card.
  → A static border in one colour; the gradient may not travel.
  [WARN] (animated-components; V2-010 gradient, V2-162 looping motion — the
  moving border itself is new)**
- **V2-1006 — Scroll-linked hero that keeps its content hidden until
  the user scrolls through the whole animation. → The content is
  readable without scrolling the animation; the scroll may enhance
  it, never gate it. [WARN] (animated-components; V2-984 scroll traps — this is
  the hold, not the trap)**
- **V2-1007 — Card content (text, price, CTA) that only reveals on
  hover, with no focus or tap equivalent. → Real content is visible
  by default or on focus too; hover may only reveal decoration.
  [WARN] (animated-components; V2-164 hover abuse, V2-980 keyboard paths —
  this is content, not decoration, hidden from keyboard and touch
  users)**


### Cycling text (animated-backgrounds, V2-1122)

- **V2-1122 — Rotating or cycling text (phrases swapping in one
  slot) that exposes every phrase to assistive tech, or none of
  them, so a screen reader hears the text two or three times or
  never. → The animated copies are `aria-hidden` and one
  plain-text copy of the current phrase sits beside them for
  assistive tech, so it is heard once. [WARN] (animated-backgrounds)**

---

## Part H — Images, visuals & media

- **V2-180 — Glossy 3D blobs, orbs, liquid chrome, purple nebula, floating
  cubes, glowing grids, holographic brains/robots as the hero visual. →
  The product itself, or one concrete metaphor from its world. [FAIL]
  (unslop 50–51)**
- **V2-181 — The drawn illustration: inline SVG or CSS figure of an
  object/plant/animal/person/product/building/landscape/scene past icon
  size. → A photograph, the product built, or type at scale. (Legal: a
  chart, map or diagram of real data/system, named as one.) [WARN]
  (theme 80)**
- **V2-182 — A diagram nobody asked for: a decorative diagram with no real
  data behind it. → If the data is real, name it and show the source; if
  not, remove the diagram. [WARN] (Avinash, 2026-11-26; theme 80)**
- **V2-183 — Text, fake buttons or a fake logo baked into an image; an
  image that does not blend (hard edge, different black). → Real text in
  the page; background matched to the page, soft mask at edges. [WARN]
  (unslop 52–53)**
- **V2-184 — A visual on every section; stock robots, glowing brains,
  circuit lines for AI; a stock-site URL as an image source. → One visual
  where it helps, usually hero only; real photo or product. [WARN]
  (unslop 51, 54; theme 76)**
- **V2-185 — Broken image (`<img>` with no/empty/`#` src, or one that does
  not load); a library photo with no credit; a paid stock photo; a
  fake-human avatar hotlink (i.pravatar.cc, dicebear, randomuser.me,
  thispersondoesnotexist, ui-avatars). → The real file, credited; real
  people, real photos. [FAIL] (theme 76, F9)**
- **V2-186 — Decorative `<svg>`, `<canvas>` or CSS-art with neither
  `aria-hidden="true"` nor a label. → Hide it or name it. [FAIL]
  (theme 33)**
- **V2-187 — `<img>` with no explicit `width` and `height` (layout shift);
  below-fold images not lazy-loaded; LCP image without priority. → Sizes
  set; lazy below fold; priority above. [WARN] (web-design-guidelines)**
- **V2-188 — Dithered photos by default (see V2-007). [WARN]**
- **V2-189 — The page background does not equal the media's edge color
  (black footage on white, white studio on black). → Match the edge color;
  no overlay needed, no white flash. [WARN] (motionsites craft)**
- **V2-190 — First CSS rule does not set the page background on `html,
  body` (white flash on dark designs). → Background first. [FAIL]
  (motionsites failure modes)**


### Captions, stock & product pictures (taste-skill, V2-1088–V2-1093)

- **V2-1088 — A caption, label or description sits under or on any
  visual — explaining it, apologising for it, or naming it — or
  photo credits appear as one link per photograph in the footer.
  → No caption under any image, except where the theme itself
  requires one (newsprint V2-868); credits go in one footer line
  naming only the sources used. [FAIL] (taste-skill)**
- **V2-1089 — A stock or library photograph stands in for the
  client's own product, staff, room or place with nothing marking
  it as a stand-in. → Show the real thing, or list the frame as a
  stand-in to replace; never pass another maker's room, staff or
  product off as the client's. [JUDGE] (taste-skill)**
- **V2-1090 — The product never appears whole and big at true
  size: it shows only as small fragments, panels or a generic
  dashboard, or never appears at all. → The product whole leads
  the hero and at most two more sections, big in its frame, never
  mid-size in a grey rounded panel. [FAIL] (taste-skill)**
- **V2-1091 — The same picture or view of the product appears
  twice on the page, or the product whole appears in more than
  three sections. → A different picture each section; the product
  whole in three sections at most; every headline promise pictured.
  [WARN] (taste-skill)**
- **V2-1092 — A colour swatch does not change the picture, or a
  colour offered is never shown on the page. → The swatch swaps
  the picture to that colour; every colour offered is shown once.
  [WARN] (taste-skill)**
- **V2-1093 — Software shows its product only as small fragments
  on coloured panels, never whole and at true size in one
  app-frame. → The product whole, big, in one app-frame with its
  list beside the open item; fragments show parts, never stand in
  for the whole. [FAIL] (taste-skill)**

---

## Part I — Eyebrows, labels & meta chrome

- **V2-200 — An eyebrow/kicker above a heading, in any geometry (stacked,
  beside, pill, ordinal, category tag over a card, `TRUSTED BY` over
  logos). → Open the section another way. [FAIL] (theme 54; impeccable
  craft-floor 12 — no brief earns it back; unslop)**
- **V2-201 — Middle-dot-joined meta strings (`A · B · C`); an arrow glued
  to link/button text; decorative status dots before labels; `WORD -
  fragment` labels. → Line breaks, columns, hairlines; a verb as the
  label. [FAIL] (theme 63; frontend-design template chrome)**
- **V2-202 — Decoration text: rotated vertical text with nothing to say,
  scroll cues, a version badge or `BETA` pill in the hero, a weather/locale
  strip, a mono-caps strip under the hero, a `01 / 4` count on tiles. →
  Delete it; a lost fact becomes a caption or footer line. [WARN]
  (theme 66)**
- **V2-203 — Template punctuation in meta: two or more middle dots per
  text element; `^[A-Z]{3,} - \S` labels under 60 chars. → See V2-201.
  [WARN] (theme 63)**
- **V2-204 — Eyebrow led by a 32px hairline or 6px dot as a section opener
  (the "editorial eyebrow" dressed up). → Same as V2-200: no eyebrow in
  any geometry. [FAIL] (motionsites micro-labels vs theme 54 — V2
  sides with the ban)**
- **V2-205 — Section numbers (01/02/03) where the sequence carries no
  information the reader needs. → Remove; numbers only when the order
  itself matters. [WARN] (impeccable craft-floor 13; ui-taste habitual
  design)**

---

## Part J — Avinash's originals (V2-only rules, from his list)

These came from Avinash, not from any skill. They are V2's own.

- **V2-300 — CODE BREADCRUMBS (mono font) — TOP SEVERITY. Breadcrumb
  trails rendered like code paths (`home / products / item`, `Docs /
  Guides / Setup` in monospace with slashes) are the single strongest AI
  slop signal Avinash named: "ye code breadcrumbs to sabse jyada ai slop
  dikhata hai." Any mono-font breadcrumb path is a FAIL on sight, even
  alone. → Breadcrumbs in the body face, sentence case, as navigation.
  [FAIL — highest weight in scoring] (Avinash, 2026-11-26)**
- **V2-301 — Squircle buttons (see V2-104). [WARN]**
- **V2-302 — A border on every box (see V2-084). [WARN]**
- **V2-303 — Dividers on everything (see V2-085). [WARN]**
- **V2-304 — Predictable font sizes + boring hierarchy (see V2-049).
  [WARN]**
- **V2-305 — Real liquid glass, never CSS blur (see V2-006). [FAIL]**
- **V2-306 — Dithered photos by default (see V2-007). [WARN]**
- **V2-307 — Strong visual identity is the first test (see V2-001–V2-005):
  typography, spacing, color theory before any mechanical check. [FAIL
  if absent]**
- **V2-320 — 60:30:10 COLOR PROPORTION: the page's colors do not follow
  60% dominant / 30% secondary / 10% accent. Dominant = the ground that
  holds the page; secondary = supporting surfaces; accent = only where
  the action is (CTA, links, highlights). → Rebalance to the ratio.
  Note: the 10% is a whole-page proportion guide — the per-viewport
  accent-spend check (V2-015: accent past ~5% of a viewport is a flag,
  past 8% a fail) still applies, so a 10% accent spread thinly across
  the page passes, but 10% dumped in one viewport does not. [WARN]
  (Avinash, 2026-11-26 — classic color rule, V2-original)**
- **V2-321 — TWO-COLOR COMBINATION: the palette is a locked two-color
  pair (see `references/color-combos.md`) and a third color is added
  anyway. → Two colors are enough — the pair carries the whole design.
  Never invent a third color, accent, or "pop" for a two-color theme;
  tints of the pair's own colors are the only neutrals. [FAIL]
  (Avinash, 2026-11-26 — V2-original)**

---

## Scoring (formula v1 — LOCKED 2026-12-01 by Avinash)

Per-rule severity above is locked (FAIL/WARN/JUDGE). The scoring formula
is v1, locked 2026-12-01 — see `references/scoring.md` for the full
text. Start at 100; FAIL −5, WARN −2; V2-300 (code breadcrumbs) −15
total; Part A identity FAIL −10 each, and any Part A FAIL fails the
page outright (score 0); floor 0. Grades: 90–100 "V2 Ready — ship it";
75–89 "Good — fix the FAILs"; 50–74 "Needs work"; 0–49 "Slop —
rebuild the identity first". The score counts only what the script
checked — agent checks (identity, taste, live-link hover, mobile
375px) can lower it further. Decided 2026-12-01: V2-300 −15 total;
Part A FAIL → score 0; grade bands 90 / 75 / 50.

What the sources offer, for the discussion: theme library (FAIL/REFLEX/WAIVED/
WARN/ANSWERED/NOTE; nothing ships with an open FAIL or REFLEX); impeccable
(Nielsen 0–4 × 10 = /40; audit 0–4 × 5 = /20; P0–P3); stop-slop (five
dimensions 1–10, revise below 35/50); motionsites (ten 1–10 scores, target
average ≥8 with no score under 7); ui-taste (P0–P3 + 0–4 per dimension).

## Source map (which skill each part came from)

- Part A: V2-original (Avinash) + impeccable + frontend-design + theme library.
- Part B: unslop, theme library, ui-taste, impeccable, motionsites.
- Part B (V2-1014–V2-1019): nngroup (article — teachings paraphrased,
  no text copied).
- Part B (V2-1064): Avinash-original (exact colour — code, photo, or
  name — reproduced exactly, 2026-11-27).
- Part C: theme library, unslop, impeccable, Avinash-originals (V2-048, 049, 059).
- Part D: theme library, unslop, motionsites, Avinash-originals (V2-084, 085).
- Part E: theme library, unslop, impeccable, ui-taste, bang-motion, Avinash
  (V2-103, 104, 108, 115, 300).
- Part F: unslop, theme library, stop-slop, motionsites, Avinash (V2-145, 151).
- Part G: theme library, unslop, impeccable, bang-motion, Avinash (V2-161).
  Part G2 (V2-955–V2-974): ux-motion (user-supplied 2026-11-26, no
  license stated — principles paraphrased, source text not copied).
- Part H: unslop, theme library, web-design-guidelines, motionsites, Avinash
  (V2-182).
- Part I: theme library, impeccable, frontend-design, motionsites.
- Part J: Avinash only.
- Part G3 (V2-975–V2-985): motion-primitives (MIT), animejs (MIT).
- Part G3 (V2-1001–V2-1007): animated-components (proprietary license,
  proprietary — rules only, never code). Part M charts (V2-1008):
  animated-components. Part N (V2-1009): animated-components.
- Part M charts (V2-986–V2-990): echarts (Apache-2.0).
- Part M landing flow (V2-1010–V2-1013): landing-gallery (gallery — patterns
  only, no code taken).
- Part F (V2-991) and Part O (V2-992): component-lib (MIT).
- Part O 3D embeds (V2-1020–V2-1026): spline (runtime/viewer
  proprietary — install via npm/CDN, never repackage; scenes under
  Spline's Standard Commercial License / CC BY 4.0 — always credit).
- Part Q (V2-993–V2-1000): kokonut-ui (MIT).
- Part R (V2-1027–V2-1029): vibe-map (V2-original — vibe words to
  theme and palette, built from the repo's own themes and locked
  combos).
- Part S (V2-1030–V2-1037): V2-original (booking flows — Avinash's
  clients are coaches and clinics).
- Part N (V2-1038–V2-1063): component-gallery (pages re-fetched
  2026-11-27, all 15 HTTP 200 — only Quote, Rating, Rich text editor
  and Tree view carry written guidance; the rest rest on the page
  definition or a stated boundary).
- Also folded in (not as separate parts): ui-ux-pro-max (rewritten —
  accessibility/touch/performance/forms/navigation/charts baselines are
  inside Parts B–G as the numeric rules: contrast 4.5:1/3:1, touch ≥44px,
  8 states, labels on inputs, keyboard paths); web-design-guidelines
  (a11y, focus, forms, animation, i18n, hydration, anti-patterns — inside
  Parts C–H); ponytail-review (method only: every finding needs a concrete
  case, smallest fix, Must/Should/Nice + Verdict — V2's report format
  follows this); lemo-opuscar (the invariant template shape — essence +
  bans + color logic + motion + camera + pitfalls — is the model for how
  V2 theme specs are written, not a detection rule).


### 2026-11-27 round (taste-skill, design-extract, animated-backgrounds)

- Part A (V2-1099): design-extract (DNA outlier — needs a corpus).
- Part B (V2-1065–V2-1066, V2-1100): taste-skill (violet ban,
  kind-gating) + design-extract (wide-gamut fallback).
- Part C (V2-1067–V2-1068, V2-1101): taste-skill (font files,
  headline weight) + design-extract (default typeface).
- Part D (V2-1069–V2-1072, V2-1102–V2-1103): taste-skill (screens,
  edges, h2, splits) + design-extract (centred share, z-index).
- Part E (V2-1073–V2-1075, V2-1104–V2-1105): taste-skill (main
  action, real icons, header) + design-extract (radius, recipes).
- Part F (V2-1076–V2-1081): taste-skill (h1 + fact, word budgets,
  copy devices, heading nouns, contact honesty, assumed facts).
- Part G (V2-1082–V2-1087, V2-1121): taste-skill (hero, hover,
  loops, beats, carousels, counts) + animated-backgrounds (pointer-events).
- Part G3 (V2-1122): animated-backgrounds (cycling text).
- Part H (V2-1088–V2-1093): taste-skill (captions, stock pass-off,
  product whole, repeated views, swatches, app-frame).
- Part N (V2-1111–V2-1120): animated-backgrounds (OTP, destructive gesture,
  timed windows, multi-step, nav current, recording, camera,
  functional text, staged frame, warm tooltips).
- Part O (V2-1094–V2-1096, V2-1106): taste-skill (WebGL contexts,
  served size, images total) + design-extract (`!important`).
- Part P (V2-1097–V2-1098, V2-1107–V2-1110): taste-skill (empty
  visuals, 44px targets) + design-extract (token dup, drift,
  fidelity, dead motion).

## Gaps / what is NOT in this file yet

- The 96 lemo styles not read in full (only impasto, satellite-briefing,
  teardown + template). Their per-style bans are not here.
- Bang-motion technique menus (§7c/§7d/§7e) and the 19-concept menu not
  read in full.
- Web-design-guidelines rules live upstream; V2 links or
  fetches them, does not hard-copy them.
- Impeccable's detector engine rule inventory is inside a shipped binary,
  not extractable — prose rules only.
- Live-link checks (404s, dead buttons, hover/focus, transitions) are
  scope v1 but have no rules here yet — they belong to the sit-down
  discussion (how V2 checks a live link).
- Scoring formula: TBD (see above).
- Avinash is still finding more items — they get added here as V2-30x
  rules, in his words, before any push.

---

## Part K — the design guide gates (process checks, from "The Web Designer's Guide to AI")

Source: the design guide, "The Web Designer's Guide to AI" (15 pages),
given by Avinash 2026-11-23. Distilled notes:
`~/workspace/design-reference/design-guide-ai.md` +
`~/workspace/design-reference/guide-topics/`.

What transferred here: the 4-stage gates, the art-direction vocabulary,
and the report discipline. What did NOT transfer: the tool routes
(Relume, Magnific, Webflow, Sanity, Figma MCP) — V2 is tool-agnostic and
works with any agent, so no rule here names a tool. V2's own stack
(Next.js static export + Cloudflare Pages) is the build route; these
rules judge the result, not the tool.

- **V2-310 — PLANNING GATE: the purpose of every page cannot be explained
  in one sentence (what it is for, what the visitor should know, what they
  do next). → Write the one sentence per page before any visual work; a
  page with no job gets cut or merged. [JUDGE] (Guide Stage 1 gate)**
- **V2-311 — SCAN REPORT mixes confirmed findings with assumptions. → The
  report separates them: "Confirmed" (seen in the code/live page) vs
  "Assumed" (inferred, needs the user to confirm). Never present an
  assumption as a fact. [WARN] (Guide Stage 1 — confirmed vs assumptions)**
- **V2-312 — VISUALS GATE: the visuals do not fit the brief, do not cohere
  with each other, or leave no room for the real content (text colliding
  with the image, crops cutting the subject on mobile). → Re-pick the
  visuals from the brief; check the mobile crop of the main image.
  [JUDGE] (Guide Stage 2 gate)**
- **V2-313 — THEME SPEC has no art direction in words. → Every theme spec
  states its direction as subject + composition + light + feeling, so the
  agent applies a direction instead of guessing a look. [WARN] (Guide
  Stage 2 — direction in words)**
- **V2-314 — DESIGNING GATE: style options are shown on different content,
  so the user cannot tell whether they liked the design or the image. →
  When V2 offers style options, show every option on the SAME content.
  [WARN] (Guide Stage 3 — compare on the same content)**
- **V2-315 — An image mockup is shipped as if it were the site. → A mockup
  is direction only: it gives no editable elements and no working site.
  Ship the built page, never the mockup. [FAIL] (Guide Stage 3 — mockup is
  direction only)**
- **V2-316 — PUBLISH GATE: the site ships without testing navigation,
  links, forms, mobile layouts, readable contrast and loading speed. →
  Test all six before publish; an untested ship is a fail. (Contrast,
  mobile and forms also have their own rules: V2-025, V2-072, V2-125,
  V2-129.) [FAIL] (Guide Stage 4 publish gate)**
- **V2-317 — HANDOVER: the client cannot update the content they need to
  manage themselves. → The handover names what the client can edit and
  how; a site the owner cannot maintain is unfinished. [WARN] (Guide
  Stage 4 — client maintains the site)**
- **V2-318 — V2's audit report is not structured by stage. → Structure the
  report as Planning / Visuals / Design / Development, so the user sees
  where each problem lives. [WARN] (Guide 4-stage structure, applied to
  V2 reports)**
- **V2-319 — The agent takes AI output as the next step without a decision.
  → Review what the AI gave, take ONE decision, and let that decision
  drive the next step. [WARN] (Guide closing advice — AI explores, the
  designer decides)**

---

## Part L — Liquid glass checks (from style catalog, liquid-glass style)

Source: style catalog (liquid-glass style). Written fresh
in V2's own words. These are the concrete checks behind V2-006 (real
liquid glass, never CSS blur) — they apply whenever a page uses, or
claims, a glass style.

- **V2-322 — Glass is frosted into a flat grey blur: the panel is an
  opaque grey wash with no specular rim, no inner edge glow, no top
  sheen. → Clear, lit glass: 1px bright rim (brighter top-left), soft
  inner edge glow, glossy top sheen, glass white 35–55%. A blur alone is
  not glass. [FAIL] (style-catalog/liquid-glass)**
- **V2-323 — Glass stacked on glass more than two levels deep. → Two
  levels at most; deeper stacks flatten into the grey blur V2-322 bans.
  [WARN] (style-catalog/liquid-glass)**
- **V2-324 — Body text sits directly on busy imagery with no glass slab
  behind it. → Every text block over imagery gets a glass slab; lists
  use near-opaque glass (white 70%) for readability. [FAIL]
  (style-catalog/liquid-glass)**
- **V2-325 — Tinted glass used for repeated actions (every card button,
  every plan action). → Tint (blue-to-teal) is reserved for the main CTA
  only; repeated actions use clear glass. [WARN]
  (style-catalog/liquid-glass)**
- **V2-326 — Glass panel with hard square corners or a heavy dark drop
  shadow. → Continuous corners (14/20/28/38px scale); depth from the
  rim and the inner glow, not from a dark shadow. [WARN]
  (style-catalog/liquid-glass)**

---

## Part M — Style-specific checks (from the V2 theme library)

These apply ONLY when the page claims a named style (or the user asked
for it by name). A style's own checks sit on top of the general rules —
a claymorphism page that uses a grey drop shadow fails V2-401 even
though grey shadows are fine elsewhere. Sources: the theme files in
`themes/<slug>/<slug>.md` (style catalogs, fresh V2 words).

### Claymorphism (V2-400–V2-403)

- **V2-400 — Thin outline or hairline border on a clay surface. → Clay
  needs inner shadows, not outlines. [FAIL] (claymorphism)**
- **V2-401 — Grey or black drop shadow on clay. → Shadows tinted with
  the primary colour. [FAIL] (claymorphism)**
- **V2-402 — Thin or condensed type paired with clay. → Round, soft type
  to match the material. [FAIL] (claymorphism)**
- **V2-403 — Multi-line body text on a saturated fill. → Paragraphs
  belong on pale pastels. [FAIL] (claymorphism)**

### Dimensional Layering (V2-404–V2-407)

- **V2-404 — Every element given a stack/sheets. → Flat rows keep
  hierarchy readable; stack only key cards. [FAIL]
  (dimensional-layering)**
- **V2-405 — Blur or transparency used for depth. → Depth from shadow
  and offset only. [FAIL] (dimensional-layering)**
- **V2-406 — Mixed shadow directions. → Light always from the top
  (except small solid tiles 4px 4px 0). [FAIL] (dimensional-layering)**
- **V2-407 — Text-heavy card or form field tilted on hover. → Tilt only
  visual tiles, never text or inputs. [FAIL] (dimensional-layering)**

### Neumorphism (V2-408–V2-411)

- **V2-408 — Border or contrasting card fill added. → That is a
  different style, not neumorphism; same-colour surface, shadows only.
  [FAIL] (neumorphism)**
- **V2-409 — Black shadow or mixed light directions. → Paired light/dark
  shadows from one direction. [FAIL] (neumorphism)**
- **V2-410 — Critical state shown by shadow alone with no accent
  text/icon. → Add a text or icon cue. [FAIL] (neumorphism)**
- **V2-411 — More than two depth levels nested. → Two levels at most.
  [FAIL] (neumorphism)**

### Tactile Digital / Deformable UI (V2-412–V2-415)

- **V2-412 — Flat, matte fill on a control. → Everything must catch
  light (chrome rim / gloss). [FAIL] (tactile-digital-deformable-ui)**
- **V2-413 — Layout property animated instead of transform. → Deform
  with transform only. [FAIL] (tactile-digital-deformable-ui)**
- **V2-414 — Idle wobble on more than 2 decorative elements. → Wobble
  only the hovered element. [FAIL] (tactile-digital-deformable-ui)**
- **V2-415 — Pastel, low-saturation colour used. → That reads as
  claymorphism, not tactile digital; use saturated colour. [FAIL]
  (tactile-digital-deformable-ui)**

### Acid Graphics (V2-416–V2-419)

- **V2-416 — Pastel or rainbow palette. → Near-black + one toxic accent.
  [FAIL] (acid-graphics)**
- **V2-417 — Sunset horizon grid added. → That is retro-futurism /
  vaporwave, not acid. [FAIL] (acid-graphics)**
- **V2-418 — Panels blurred into glass. → Solid panels; no glass blur.
  [FAIL] (acid-graphics)**
- **V2-419 — Chrome gradient used on body text. → Chrome gradient on
  display sizes only. [FAIL] (acid-graphics)**

### Bauhaus (V2-420–V2-423)

- **V2-420 — Any gradient, blur or soft shadow. → Flat colour, hard
  edges only. [FAIL] (bauhaus)**
- **V2-421 — Rounded rectangle corner (anything between 0px and 50%
  circle). → 0px corners or true circles, nothing between. [FAIL]
  (bauhaus)**
- **V2-422 — Pastel or secondary colour (purple/green) used as a brand
  colour. → Red, yellow, blue + black + paper only. [FAIL] (bauhaus)**
- **V2-423 — Humanist or serif headline font. → Geometric sans only.
  [FAIL] (bauhaus)**

### Anti-Polish / Raw Aesthetic (V2-424–V2-427)

- **V2-424 — Smooth gradient, glass, glow or smooth 3D. → Only
  vignette/halftone print textures. [FAIL] (anti-polish-raw-aesthetic)**
- **V2-425 — Paragraphs set in the marker display font. → Marker for
  headlines; typewriter/body face for paragraphs. [FAIL]
  (anti-polish-raw-aesthetic)**
- **V2-426 — Every element taped and rotated. → Leave calm scraps;
  rotate a few. [FAIL] (anti-polish-raw-aesthetic)**
- **V2-427 — Bright brand colour used. → Palette is toner black, paper,
  kraft, highlighter yellow, red only. [FAIL]
  (anti-polish-raw-aesthetic)**

### Dopamine Design (V2-428–V2-431)

- **V2-428 — Muted pastels where the style demands full saturation. →
  Full saturation. [FAIL] (dopamine-design)**
- **V2-429 — Pure black text or grey UI chrome on the cream ground. →
  Deep plum text; coloured chrome. [FAIL] (dopamine-design)**
- **V2-430 — Black outlines or hard offset shadows on colour blocks. →
  Soft shapes, no black outlines. [FAIL] (dopamine-design)**
- **V2-431 — Continuous animation running behind reading text. → Motion
  on feedback moments only. [FAIL] (dopamine-design)**

### Memphis Design (V2-432–V2-435)

- **V2-432 — Smooth gradient, blur or realistic soft shadow anywhere. →
  Flat colour + hard offset shadows. [FAIL] (memphis-design)**
- **V2-433 — Body text placed over the squiggle/confetti pattern. → Text
  on clear ground. [FAIL] (memphis-design)**
- **V2-434 — Saturated neon instead of candy pastel + black. → Candy
  pastels held by black lines. [FAIL] (memphis-design)**
- **V2-435 — Rounded card corners (roundness belongs to circles and
  pills only). → Square cards. [WARN] (memphis-design)**

### Kinetic Brutalism (V2-436–V2-439)

- **V2-436 — Any rounded corner, soft shadow or gradient. → Hard edges,
  hard cuts. [FAIL] (kinetic-brutalism)**
- **V2-437 — Eased/springy/bouncy motion instead of linear or stepped. →
  Linear or stepped motion. [FAIL] (kinetic-brutalism)**
- **V2-438 — Acid #D9FF00 used as text on a light background. → Acid for
  fills/accents, never light-ground text. [FAIL] (kinetic-brutalism)**
- **V2-439 — Motion with no `prefers-reduced-motion` fallback. → Add the
  fallback. [FAIL] (kinetic-brutalism)**

### Gen Z Chaos / Maximalism (V2-440–V2-443)

- **V2-440 — Tilted text inputs, tables or long paragraphs. → Tilt
  decoration only; inputs/tables/paragraphs stay straight. [FAIL]
  (gen-z-chaos-maximalism)**
- **V2-441 — Anything moving besides the two marquees and hover/press
  feedback. → Two marquees max; the rest still. [FAIL]
  (gen-z-chaos-maximalism)**
- **V2-442 — Muted or pastel palette instead of acid lime / hot pink /
  electric blue leading. → Loud leading colours. [FAIL]
  (gen-z-chaos-maximalism)**
- **V2-443 — Grid dropped entirely so the chaos has no structure. →
  Chaos sits on a grid. [WARN] (gen-z-chaos-maximalism)**

### Neubrutalism (V2-444–V2-447)

- **V2-444 — Any gradient, blur or soft drop shadow. → Flat fills +
  hard offset shadows. [FAIL] (neubrutalism)**
- **V2-445 — Thin hairline border instead of 2–4px black. → 2–4px black
  borders. [FAIL] (neubrutalism)**
- **V2-446 — Card radius beyond 18px (except pills and avatars). → ≤18px
  radius. [FAIL] (neubrutalism)**
- **V2-447 — Press animating the colour instead of the shadow. → Press
  moves the shadow, not the colour. [WARN] (neubrutalism)**

### Vibrant Block-based (V2-448–V2-451)

- **V2-448 — Two adjacent sections in the same colour, or two non-ink
  dark bands touching. → Alternate the bands. [FAIL]
  (vibrant-block-based)**
- **V2-449 — Text placed directly over a giant shape. → Text on clear
  ground. [FAIL] (vibrant-block-based)**
- **V2-450 — Any outline or shadow used for separation. → Colour bands
  separate themselves. [FAIL] (vibrant-block-based)**
- **V2-451 — Headline shrunk or stretched edge to edge (hero capped at
  13ch). → Hero headline ≤13ch. [WARN] (vibrant-block-based)**

### Chromatic Aberration / RGB Split (V2-452–V2-455)

- **V2-452 — RGB split applied to body text. → Split on display /
  headlines only. [FAIL] (chromatic-aberration-rgb-split)**
- **V2-453 — Soft neon glow or blur on the ghosts (they must be
  hard-edged). → Hard-edged ghosts. [FAIL]
  (chromatic-aberration-rgb-split)**
- **V2-454 — Glitch/flash running continuously or faster than 3 times a
  second. → Brief, occasional glitches. [FAIL]
  (chromatic-aberration-rgb-split)**
- **V2-455 — Any colour beyond the monochrome base and the red/cyan
  ghosts. → Monochrome + two ghosts only. [FAIL]
  (chromatic-aberration-rgb-split)**

### Cyberpunk UI (V2-456–V2-459)

- **V2-456 — Rounded corners or pill buttons on a cyberpunk page. →
  Chamfer-only, 0px radius. [FAIL] (cyberpunk-ui)**
- **V2-457 — Glitch applied to body text, or animated constantly. →
  Glitch on headlines and hover only, max 2–3px offset. [FAIL]
  (cyberpunk-ui)**
- **V2-458 — Soft pastel gradient, frosted blur or grey drop shadow. →
  Neon glows are fine; pastels/blur are not. [FAIL] (cyberpunk-ui)**
- **V2-459 — Magenta and yellow fighting on the same element. → One
  accent per element. [WARN] (cyberpunk-ui)**

### Modern Dark Cinema (V2-460–V2-463)

- **V2-460 — Saturated UI colour competing with the imagery. → One big
  image per view owns the colour. [FAIL] (modern-dark-cinema)**
- **V2-461 — Flat pure #000 background with no ambient light. → Glow
  derived from the image. [FAIL] (modern-dark-cinema)**
- **V2-462 — Rounded, bubbly type or big radii on a cinema page. →
  Condensed poster type, small radii. [WARN] (modern-dark-cinema)**
- **V2-463 — Smoked-glass panel opaque or heavily bordered. → Near-black
  glass, .055 fill, .11 edge. [WARN] (modern-dark-cinema)**

### Spatial UI (V2-464–V2-467)

- **V2-464 — Colourful gradient blobs as the backdrop. → Backdrop must
  be a real scene; that is Glassmorphism, not Spatial. [FAIL]
  (spatial-ui)**
- **V2-465 — Hard 1px outline around a window. → Top specular rim
  instead. [FAIL] (spatial-ui)**
- **V2-466 — More than two stacked glass layers, or glass tinted with
  brand colour. → Two layers max, untinted glass. [FAIL]
  (spatial-ui)**
- **V2-467 — Hover that changes colour instead of a gentle gaze glow. →
  Gaze glow, no colour change. [WARN] (spatial-ui)**

### Bold Typography Poster (V2-468–V2-471)

- **V2-468 — Photos, illustrations or icon grids on a poster-type page.
  → Type is the image (ruled type-only grid or halftone dot fields
  excepted). [FAIL] (bold-typography-poster)**
- **V2-469 — Rounded corners or soft shadows. → Zero radius, hard rules.
  [FAIL] (bold-typography-poster)**
- **V2-470 — More than one giant headline per screen. → One giant
  headline. [FAIL] (bold-typography-poster)**
- **V2-471 — Yellow spent anywhere except tape labels and the primary
  action. → Yellow for tape labels + CTA only. [WARN]
  (bold-typography-poster)**

### Interactive Cursor Design (V2-472–V2-475)

- **V2-472 — Hiding the click point (no precise dot inside the blob). →
  Keep a precise dot. [FAIL] (interactive-cursor-design)**
- **V2-473 — Magnetic pull larger than ~10px. → Pull ≤10px. [WARN]
  (interactive-cursor-design)**
- **V2-474 — Cursor effect running on touch devices. → Tap spotlights
  instead. [FAIL] (interactive-cursor-design)**
- **V2-475 — Hover reveal with no keyboard focus equivalent; content
  hidden behind hover on mobile. → Focus equivalent + visible on mobile.
  [FAIL] (interactive-cursor-design)**

### Accessible & Ethical (V2-476–V2-479)

- **V2-476 — Body text under 18px or contrast under 7:1. → Body ≥18px,
  contrast ≥7:1. [FAIL] (accessible-ethical)**
- **V2-477 — Focus ring missing, thin, or colour-only. → 3px+ yellow
  block with a dark bar. [FAIL] (accessible-ethical)**
- **V2-478 — Status conveyed by colour alone, or a link not underlined.
  → Non-colour cue + underlined links. [FAIL] (accessible-ethical)**
- **V2-479 — Pre-ticked consent box, countdown timer, confirm-shaming
  copy, or motion that starts by itself. → Remove the dark pattern.
  [FAIL] (accessible-ethical)**

### Hero-Centric Design (V2-480–V2-483)

- **V2-480 — More than one filled CTA in the hero, or a screenshot/form/
  carousel inside the hero. → One filled CTA; hero sells, nothing else
  lives there. [FAIL] (hero-centric-design)**
- **V2-481 — White text on a bright image without a scrim. → Scrim
  35–70%. [FAIL] (hero-centric-design)**
- **V2-482 — Long feature grids, pricing tables or FAQs following the
  hero. → 3–4 lean sections. [FAIL] (hero-centric-design)**
- **V2-483 — Hero image over 250 KB or not served responsive/compressed.
  → Compress + responsive sizes. [WARN] (hero-centric-design)**

### Minimal Direct (V2-484–V2-487)

- **V2-484 — Feature grid, logo strip or testimonials added below the
  fold. → One screen, one sentence, one button. [FAIL] (minimal-direct)**
- **V2-485 — More than one filled button on a screen. → One filled
  button. [FAIL] (minimal-direct)**
- **V2-486 — Headline blown up to poster size, or illustration/gradient/
  shadow used to fill space. → Small, direct, undecorated. [FAIL]
  (minimal-direct)**
- **V2-487 — Two sentences where one would do. → Cut to one. [WARN]
  (minimal-direct)**

### Storytelling-Driven (V2-488–V2-491)

- **V2-488 — Page opens with a feature grid or pricing table instead of
  one opening line. → Open with one line. [FAIL] (storytelling-driven)**
- **V2-489 — Parallax gimmicks used for drama. → Story carries the
  drama, not parallax. [FAIL] (storytelling-driven)**
- **V2-490 — No genuine story (generic claims, no names/towns/years)
  dressed as a story page. → Real specifics or drop the story frame.
  [FAIL] (storytelling-driven)**
- **V2-491 — Hero button, nav button and final CTA saying different
  things. → One action, one phrasing. [WARN] (storytelling-driven)**

### Trust & Authority (V2-492–V2-495)

- **V2-492 — Gold used on a button, link, fill or FAQ icon. → Gold is
  seals/rules/guarantees only. [FAIL] (trust-authority)**
- **V2-493 — Gradient, glow, emoji or rotated element anywhere. → Flat,
  sober, straight. [FAIL] (trust-authority)**
- **V2-494 — Fake award logo or invented credential. → Plain verifiable
  statements only. [FAIL] (trust-authority)**
- **V2-495 — More than one accent colour besides gold. → Gold + one
  accent at most. [WARN] (trust-authority)**

### Social Proof-Focused (V2-496–V2-499)

- **V2-496 — Anonymous quote or stock-photo face on a testimonial. →
  Named people, real photos. [FAIL] (social-proof-focused)**
- **V2-497 — Testimonials buried below pricing. → Proof before price.
  [FAIL] (social-proof-focused)**
- **V2-498 — Star gold used anywhere except stars, rating bars and small
  star glyphs. → Gold stays on the rating. [WARN]
  (social-proof-focused)**
- **V2-499 — Product screenshot competing with the proof in the hero. →
  Proof leads the hero. [WARN] (social-proof-focused)**

### Landing Page Flow (landing gallery, V2-1010–V2-1013)

Page-flow rules from landing gallery (landing-gallery.com), Avinash supplied
2026-11-27 — a curated gallery of landing-page designs, studied
through the landing-page-conversion-audit lens. Structural patterns
only: a gallery has no traffic data, so nothing here claims a measured
lift. All agent checks.

- **V2-1010 — Hero headline that names the product category instead of
  the outcome ("The platform for X", "Pylon: Agentic B2B Support").
  The visitor learns what the product is, not what changes for them.
  → Put the outcome, the problem, or the named audience in the
  headline; the category description belongs in the subhead. [JUDGE]
  (landing-gallery; adjacent to V2-855 coloured noun and V2-944 founding
  year as hero head — those fence other headline failures, this one
  is the description-instead-of-outcome case)**
- **V2-1011 — No plain-language value proposition between the hero and
  the first feature grid: the hero is a slogan and the next block is
  features, so the visitor must infer what the product does and for
  whom from feature names. → One section, in plain words, saying what
  it does and who it is for, before any feature grid. [JUDGE]
  (landing-gallery; adjacent to V2-488 page-opens-with-feature-grid and
  V2-484 feature grid below the hero — those cover the grid itself,
  this covers the missing offer sentence before it)**
- **V2-1012 — No dedicated call-to-action section between the last
  content section and the footer; the only CTA lives in the nav. →
  End the page on an ask: a full CTA section before the footer, with
  the nav button as the repeat, not the only CTA. [WARN] (landing-gallery;
  adjacent to V2-480 more than one filled CTA in the hero and V2-491
  CTA copy mismatch — those cover the hero and the wording, this
  covers the missing final ask)**
- **V2-1013 — Final CTA with no case study or named result anywhere
  above it; the page asks before it proves. → Put one named result,
  case study, or specific testimonial above the final CTA. [JUDGE]
  (landing-gallery; overlaps V2-497 testimonials-below-pricing — same
  proof-before-ask family, different pair: this is proof before the
  final ask, V2-497 is proof before the price)**

### Comparative Analysis Dashboard (V2-500–V2-503)

- **V2-500 — Delta shown without saying what it is compared to. → Name
  the comparison. [FAIL] (comparative-analysis-dashboard)**
- **V2-501 — Comparison period drawn in a different hue family instead
  of the same mark hatched/lighter. → Same mark, hatched or lighter.
  [FAIL] (comparative-analysis-dashboard)**
- **V2-502 — Two different chart types compared, or more than two
  periods in one widget. → One chart type, two periods max. [FAIL]
  (comparative-analysis-dashboard)**
- **V2-503 — Two periods on different axes/scales. → One shared scale.
  [FAIL] (comparative-analysis-dashboard)**

### Financial Dashboard (V2-504–V2-507)

- **V2-504 — Colour used for decoration (gradient, rainbow chart). →
  Colour is semantic only. [FAIL] (finance-dashboard-mono)**
- **V2-505 — Number not in tabular figures, not right-aligned, or
  negative not in parentheses. → Tabular figures, right-aligned,
  negatives in parentheses. [FAIL] (finance-dashboard-mono)**
- **V2-506 — Currency formats mixed, or sign dropped on a delta. → One
  format; keep the sign. [FAIL] (finance-dashboard-mono)**
- **V2-507 — Corners rounded beyond 6px or cards floating on heavy
  shadows. → ≤6px radius, quiet cards. [WARN] (finance-dashboard-mono)**

### Sales Intelligence Dashboard (V2-508–V2-511)

- **V2-508 — Quota buried under generic KPI tiles. → Quota leads. [FAIL]
  (sales-intelligence-dashboard)**
- **V2-509 — More than ~8 reps ranked on one screen, or losers shown in
  red. → ≤8 ranked; no red for losers. [FAIL]
  (sales-intelligence-dashboard)**
- **V2-510 — Second loud colour besides signal orange. → Orange only
  (green only for attainment ≥100%). [FAIL]
  (sales-intelligence-dashboard)**
- **V2-511 — Stalled deal flagged by colour alone, without days-in-stage.
  → Add days-in-stage. [WARN] (sales-intelligence-dashboard)**

### Heatmap Dashboard (V2-512–V2-515)

- **V2-512 — Rainbow or categorical colours in heat cells. → One
  sequential ramp only. [FAIL] (heatmap-dashboard)**
- **V2-513 — Heatmap below the fold. → The heatmap is the hero. [FAIL]
  (heatmap-dashboard)**
- **V2-514 — No low→high legend next to the grid. → Add the legend.
  [FAIL] (heatmap-dashboard)**
- **V2-515 — Darkest ramp stop used for body-text background without
  white text. → White text on the darkest stop. [FAIL]
  (heatmap-dashboard)**

### User Behavior Analytics (V2-516–V2-519)

- **V2-516 — Funnel shown as decorative trapezoids without numbers. →
  Numbers on every step. [FAIL] (user-behavior-analytics)**
- **V2-517 — Drop-off between funnel steps not shown (no hatched ghost +
  % converted). → Show the drop-off. [FAIL] (user-behavior-analytics)**
- **V2-518 — Rainbow palette for retention intensity. → One sequential
  ramp. [FAIL] (user-behavior-analytics)**
- **V2-519 — Cohorts averaged away instead of kept as a triangle. → Keep
  the cohort triangle. [FAIL] (user-behavior-analytics)**

### Gamified Playful (V2-520–V2-523)

- **V2-520 — Button or card without the solid 4px darker bottom edge. →
  4px darker bottom edge. [FAIL] (gamified-playful)**
- **V2-521 — Blurry soft shadow or gradient on a button. → Solid colour
  + hard edge. [FAIL] (gamified-playful)**
- **V2-522 — Progress or rewards hidden behind a menu. → Progress and
  rewards visible. [FAIL] (gamified-playful)**
- **V2-523 — A colour outside the six game colours (pink, teal, pastel).
  → Six colours only. [FAIL] (gamified-playful)**

### Thai Pop Market (V2-524–V2-527)

- **V2-524 — Muted, pastel or earthy palette on a market style. →
  Fluoro signs, loud colour. [FAIL] (thai-pop-market)**
- **V2-525 — Long paragraphs set in the marker script. → Marker for
  display; body face for paragraphs. [FAIL] (thai-pop-market)**
- **V2-526 — Hard black offset shadows (stickers need a white die-cut
  edge + soft lift). → Die-cut edge + soft lift. [FAIL]
  (thai-pop-market)**
- **V2-527 — Temple or elephant clip-art. → No clip-art temples or
  elephants. [FAIL] (thai-pop-market)**

### Lanna Craft (V2-528–V2-531)

- **V2-528 — Gold leaf, temple arches or Prajam Yam in a Lanna page. →
  That is Thai Modern Heritage, not Lanna. [FAIL] (lanna-craft)**
- **V2-529 — Large areas of lozenge pattern at full contrast. → Lozenge
  at low contrast; it vibrates at full contrast. [FAIL] (lanna-craft)**
- **V2-530 — Pure white, glossy gradient or soft blurred shadow. →
  Unbleached ground, flat weave. [FAIL] (lanna-craft)**
- **V2-531 — Body text set in a script or decorative display face. →
  Body face for text. [FAIL] (lanna-craft)**

### Grain Paper (V2-532–V2-535)

- **V2-532 — More than one accent colour. → A single accent does the
  work of five. [FAIL] (grain-paper)**
- **V2-533 — Card borders heavier than a hairline. → Hairlines only;
  texture carries the surface. [FAIL] (grain-paper)**
- **V2-534 — Gradient, glow or second accent added for decoration. →
  Remove it. [FAIL] (grain-paper)**
- **V2-535 — More than one type family. → One type family. [FAIL]
  (grain-paper)**

### Minimal Mono (V2-536–V2-539)

- **V2-536 — Colour used anywhere except for state. → Colour is state
  only. [FAIL] (minimal-mono)**
- **V2-537 — Decorative gradient, glow or second accent. → Monochrome.
  [FAIL] (minimal-mono)**
- **V2-538 — Border heavier than 1px white at 12–15% or radius outside
  6–8px. → 1px white 12–15%, radius 6–8px. [WARN] (minimal-mono)**
- **V2-539 — Code not set in mono. → Mono for code. [WARN]
  (minimal-mono)**

- **V2-540 — A named style is requested and the result uses a generic
  look instead of that style's spec. → Load `themes/<slug>/<slug>.md`
  and use its tokens exactly — never substitute a generic version of the
  style. [FAIL] (Avinash, 2026-11-26 — the real-name rule)**

- **V2-541 — PARTIAL APPLICATION: a user asks for ONE piece of a style
  — only its hover, only its scroll, only its motion — on one button or
  one section, and the agent refuses or forces the whole theme instead.
  → A theme is a kit of separable parts, not an all-or-nothing skin.
  Supply only the requested piece, in the style's own tokens, on the
  named element or section. Nothing else from the theme is applied
  unless the user asks. [FAIL] (Avinash, 2026-11-26 — V2 blocks nothing
  the user asked for)**

### Dark Launcher (V2-542–V2-545)

- **V2-542 — Indigo or purple glow on a Dark Launcher page. → The accent
  is red; glow red only, on keycaps and the diagonal bands. [FAIL]
  (dark-launcher)**
- **V2-543 — Corner brackets, tick rulers, scan lines or uppercase
  wide-tracked labels. → That is HUD, not Dark Launcher; remove them.
  [FAIL] (dark-launcher)**
- **V2-544 — Background grid or tilted 3D screenshot. → That is
  Linear-style dark SaaS; the hero is the palette window, flat. [FAIL]
  (dark-launcher)**
- **V2-545 — Large empty sections or loose, sparse grids. → Section
  padding stays tight and grids stay dense. [FAIL] (dark-launcher)**

### Dark Literary (V2-546–V2-549)

- **V2-546 — Serif headlines set bold or semibold, or italic serif as
  the main headline voice. → Serif weight 400, never bold. [FAIL]
  (dark-literary)**
- **V2-547 — Bright accent colours, coloured gradients, background
  blobs or spotlights. → Pure black canvas, near-identical dark greys,
  hairlines only. [FAIL] (dark-literary)**
- **V2-548 — Large buttons, thick borders or drop shadows. → Tiny 32px
  pill; 1px hairlines at 8–16% white; no shadows. [FAIL]
  (dark-literary)**
- **V2-549 — Dense multi-column grids or logo walls. → One idea per
  section, essay rhythm, 96–176px vertical padding. [FAIL]
  (dark-literary)**


### Almanac (V2-753–V2-756)

- **V2-753 — Hot pink or violet used as the accent. → The magenta holds
  at L 44, hue 350, deep enough to read as a chart's print. [FAIL]
  (almanac)**
- **V2-754 — Warm or white paper. → Slate at hue 245, always tinted.
  [FAIL] (almanac)**
- **V2-755 — Boxed card or drop shadow. → Two rule weights carry every
  surface. [FAIL] (almanac)**
- **V2-756 — Giant count as the hero, a page of small charts, or one mark
  for each day or port. → One chart, set large, carries the data. [FAIL]
  (almanac)**

### Arcade (V2-757–V2-760)

- **V2-757 — Magenta and cyan as the pair, or a starfield. → The screen
  is the texture. [FAIL] (arcade)**
- **V2-758 — Soft shadow, phosphor glow or gradient on a button. → Hard
  offset shadow only. [FAIL] (arcade)**
- **V2-759 — Drawn sprite, joystick, controller or pixel character. →
  The night is photographed. [FAIL] (arcade)**
- **V2-760 — Tinted photographs back to back. → An ember picture beside
  an ember picture is one orange wall. [FAIL] (arcade)**

### Atelier (V2-761–V2-764)

- **V2-761 — Warm accent. → The signal is cool slate under chroma 0.09.
  [FAIL] (atelier)**
- **V2-762 — Bold or high-contrast head. → Sentient light carries the
  voice. [FAIL] (atelier)**
- **V2-763 — Serif running text. → Serif for heads and statements only;
  Hanken Grotesk reads. [FAIL] (atelier)**
- **V2-764 — Flat white card or blurred glass panel. → Card stock has
  fibre, a lit edge and one light from the top left. [FAIL] (atelier)**

### Bloom (V2-765–V2-768)

- **V2-765 — Dark canvas, neon glow or third bloom. → Warm paper, two
  quiet blooms only. [FAIL] (bloom)**
- **V2-766 — Terracotta field or card. → Terracotta is rubber, a link, a
  lane. [FAIL] (bloom)**
- **V2-767 — Grid at full strength across a whole section. → The grid
  fades from the stage. [FAIL] (bloom)**
- **V2-768 — Italic serif, or the serif in a head or in two places. →
  One roman Gambarino moment per page. [FAIL] (bloom)**

### Blueprint (V2-769–V2-772)

- **V2-769 — Filled card, blur or lifted panel. → The sheet has lines,
  not layers. [FAIL] (blueprint)**
- **V2-770 — Second colour on the cyanotype, in type or in a photograph.
  → The white line is the only signal; the red pencil belongs to the
  brownline sheet. [FAIL] (blueprint)**
- **V2-771 — Drawn building, frame or section standing in for a project,
  or a dimension string with an invented value. → A drawing is real
  project data or it is absent. [FAIL] (blueprint)**
- **V2-772 — Grid as wallpaper behind prose, or a lowercase h1 or h2. →
  Grid only under real data; h1 and h2 uppercase. [FAIL] (blueprint)**

### Broadside (V2-773–V2-776)

- **V2-773 — Ragged big line. → A Six Caps line that does not fill its
  measure is fitted or cut. [FAIL] (broadside)**
- **V2-774 — Fourth face outside code. → The case is Six Caps, Bevan and
  the narrow. [FAIL] (broadside)**
- **V2-775 — Rounded corner on a frame, control or photograph. → Square
  everywhere. [FAIL] (broadside)**
- **V2-776 — Second colour, in type or in a picture. → Photographs print
  in the ink. [FAIL] (broadside)**

### Brutal (V2-777–V2-780)

- **V2-777 — Rounded corner or shadow, blurred or hard-offset. → Depth
  is border and fill. [FAIL] (brutal)**
- **V2-778 — Ornament, fleuron or layered offset stack. → Brutal is raw,
  not decorated. [FAIL] (brutal)**
- **V2-779 — Black paper. → A light sheet with black structure. [FAIL]
  (brutal)**
- **V2-780 — Second colour, or a doubled 6px seam where cells meet. →
  Photographs print in the ink, the yellow only fills, and cells share
  one 3px rule. [FAIL] (brutal)**

### Carnival (V2-781–V2-784)

- **V2-781 — Soft shadow. → Hard offset or none. [FAIL] (carnival)**
- **V2-782 — Both accents inside one surface. → One accent per surface;
  blending kills the duo-tone read. [FAIL] (carnival)**
- **V2-783 — Sentence-case heads or loose tracking. → Capitals, tight
  tracking. [FAIL] (carnival)**
- **V2-784 — Grey or ghost button, or a drawn mascot, flame, skull or
  doodle. → The secondary is the outlined ink block; the loud thing is
  photographed or set in type. [FAIL] (carnival)**

### Cobalt (V2-785–V2-788)

- **V2-785 — Warm accent. → Cobalt only. [FAIL] (cobalt)**
- **V2-786 — Pill or gradient button. → Keycaps and cut panels only.
  [FAIL] (cobalt)**
- **V2-787 — ASCII field as decoration, or type on its densest cells. →
  The field maps traffic or state the product has. [FAIL] (cobalt)**
- **V2-788 — Fake code that does not compile or return. → A snippet
  compiles or returns; with no host in the prompt, call example.com.
  [FAIL] (cobalt)**

### Console (V2-789–V2-792)

- **V2-789 — Amber and cool meanings swapped. → Amber is a person, cool
  is an instrument. [FAIL] (console)**
- **V2-790 — Floating card with a shadow under it. → Hairline panels cut
  from one surface. [FAIL] (console)**
- **V2-791 — Third signal or a photograph in colour. → Amber and cool
  only; photographs in black and white. [FAIL] (console)**
- **V2-792 — Mono on a label, a head or a button. → Mono is what an
  instrument wrote. [FAIL] (console)**

### Coral (V2-793–V2-796)

- **V2-793 — Cool paper, a blue signal or a second light on a Coral page.
  → Warm paper, one coral signal, one light from the left; every shadow
  falls right. [FAIL] (coral)**
- **V2-794 — Pill button or flat square button on a Coral page. → Controls
  are pressed letterpress cards. [FAIL] (coral)**
- **V2-795 — Photograph of paper on a Coral page. → Stationery is built in
  CSS, never photographed. [FAIL] (coral)**
- **V2-796 — Coral used as a band, a fill behind text or a head. → Coral is
  the pressed ink of one settled state only. [FAIL] (coral)**

### Darkroom (V2-797–V2-800)

- **V2-797 — Amber wash, band, glow or amber head on a Darkroom page. →
  The safelight lights a control or a number, never a section. [FAIL]
  (darkroom)**
- **V2-798 — Sprocket hole, film strip, grease-pencil ring or drawn frame
  on a Darkroom page. → No film-strip costume; prints and type only.
  [FAIL] (darkroom)**
- **V2-799 — Sofia Sans Extra Condensed above 400 for a head, or a figure
  in anything but the 200, on a Darkroom page. → Heads 400 at most;
  figures always 200. [FAIL] (darkroom)**
- **V2-800 — Sepia, duotone or tint on a picture, or flat screen black
  under the prints, on a Darkroom page. → Black-and-white photos; the
  ground stays a step lighter than print black. [FAIL] (darkroom)**

### Dose (V2-801–V2-804)

- **V2-801 — Red or amber for a missed or late state on a Dose page. →
  Missed or due is grey. [FAIL] (dose)**
- **V2-802 — Plastic tint used as a signal or a second brand colour on a
  Dose page. → The green does every signal. [FAIL] (dose)**
- **V2-803 — Clinical stock on a Dose page: spilled pills, blister packs
  in close-up, white coats. → Home daylight, hands and rooms, never a
  clinic. [FAIL] (dose)**
- **V2-804 — Glossy toy plastic on a Dose page. → Tints stay pale, light
  is daylight, no gradients beyond the glint and the shade. [FAIL]
  (dose)**

### Dusk (V2-805–V2-808)

- **V2-805 — Drawn or generated sky, or text on the busy part of a
  photograph, on a Dusk page. → A real photograph; the head sits on its
  palest part only. [FAIL] (dusk)**
- **V2-806 — Gradient button, third signal colour or red debit on a Dusk
  page. → Flat periwinkle pill; two signals only. [FAIL] (dusk)**
- **V2-807 — Grid of stat tiles on a Dusk page. → Figures live in rows,
  lists and one ruled tally. [FAIL] (dusk)**
- **V2-808 — Glass on glass, glow behind glass, or glass without its lit
  edge, on a Dusk page. → One glass layer, lit top edge, no glow. [FAIL]
  (dusk)**

### Editorial (V2-809–V2-812)

- **V2-809 — Serif head on an Editorial page. → Source Serif 4 sets reading
  text, standfirsts and quotations, never an h1 to h3. [FAIL]
  (editorial)**
- **V2-810 — Bricolage Grotesque at its default width on an Editorial
  page. → Heads set with "wdth" 75. [FAIL] (editorial)**
- **V2-811 — Rounded corner, pill, shadow, or rule in green on an Editorial
  page. → Square corners, no shadow, ink rules only. [FAIL] (editorial)**
- **V2-812 — Two picture sections in a row, or an all-caps head, on an
  Editorial page. → Follow each picture section with rows, a standfirst
  or the figures; heads stay sentence case. [FAIL] (editorial)**

### Formwork (V2-813–V2-816)

- **V2-813 — Rounded corner, blurred shadow or second accent on a Formwork
  page. → Square cast edges, hard shadow, one orange. [FAIL] (formwork)**
- **V2-814 — Concrete drawn on a Formwork page: board seams, tie holes,
  cracks, a hazard stripe. → Photograph the concrete, never draw it.
  [FAIL] (formwork)**
- **V2-815 — Colour photograph beside the orange on a Formwork page. →
  Pictures print in black and white. [FAIL] (formwork)**
- **V2-816 — Oswald in lowercase or at a light weight on a Formwork page.
  → Oswald 700 capitals only. [FAIL] (formwork)**

### Furrow (V2-817–V2-820)

- **V2-817 — Tangerine used as type on a Furrow page. → Tangerine is a
  fill with ink on it. [FAIL] (furrow)**
- **V2-818 — Map tile, satellite photograph or pin-drop icon on a Furrow
  page. → The land is a generated survey map. [FAIL] (furrow)**
- **V2-819 — Grain or creases outside the map on a Furrow page. → Grain
  and creases live in the map only. [FAIL] (furrow)**
- **V2-820 — Mono on a label, a chip or a head on a Furrow page. → Mono
  only for figures copied onto a form. [FAIL] (furrow)**

### Garden (V2-821–V2-824)

- **V2-821 — Grey-sage or slate paper on a Garden page. → The ground is
  warm oat, hue 92. [FAIL] (garden)**
- **V2-822 — Cool teal or corporate emerald on a Garden page. → The green
  is chlorophyll, hue 140. [FAIL] (garden)**
- **V2-823 — Italic or faux-bold Vollkorn, or Vollkorn 600 mixed with 700
  on one Garden page. → The real Vollkorn 600 only, never italic, never
  700 on the same page. [FAIL] (garden)**
- **V2-824 — Clay on a control or a head, a gradient on the leaf-green
  pill, or produce styled on white or as a staged picnic, on a Garden
  page. → Clay stays in its tint band, the pill stays flat, and the
  place stays a working one. [FAIL] (garden)**

### Grid (V2-825–V2-828)

- **V2-825 — Rule above a section, black stroke round a control, or boxed
  card on a Grid page. → Sections part by space, paper change or field;
  no strokes, no boxes. [FAIL] (grid)**
- **V2-826 — Red on the ultramarine, two fields touching, or a second blue
  on a Grid page. → One blue, one red; fields never touch; red never
  sits on ultramarine. [FAIL] (grid)**
- **V2-827 — Lowercase, all-capitals or centred head on a Grid page. →
  Sentence case heads, flush left on a column line. [FAIL] (grid)**
- **V2-828 — Photograph in colour, toned in a field colour, framed, or
  under type, on a Grid page. → Photos are objective, duotone in
  blue-black, square, never under type. [FAIL] (grid)**

### Halftone (V2-829–V2-832)

- **V2-829 — Second ink, or a blue link on the cream, on a Halftone page.
  → One spot does dots, buttons and fields. [FAIL] (halftone)**
- **V2-830 — Gradient that is not dots, or dots under or across type or a
  photograph, on a Halftone page. → Fades are dot screens, and the screen
  never crosses type or a photo. [FAIL] (halftone)**
- **V2-831 — Synthesised bold Ultra, soft shadow or rounded well on a
  Halftone page. → Real Ultra 400, no shadow, square wells. [FAIL]
  (halftone)**
- **V2-832 — Spot type smaller than a section head on the cream on a
  Halftone page. → Small spot type takes the deep spot. [FAIL]
  (halftone)**

### Hedgerow (V2-833–V2-836)

- **V2-833 — A second accent, or sold out shown in red. → One accent only; sold out is muted. [FAIL] (hedgerow)**
- **V2-834 — A black or blue-black ground. → The dark is leaf green, or plum on `sloe`. [FAIL] (hedgerow)**
- **V2-835 — A bright, high-key photograph, a berry on white or a sunny meadow. → Low-key photographs in true colour, in shade. [FAIL] (hedgerow)**
- **V2-836 — Chartreuse running text, a chartreuse band, or chartreuse on cream. → Chartreuse marks controls and lines only; moss takes its place on cream. [FAIL] (hedgerow)**

### Hum (V2-837–V2-840)

- **V2-837 — A serif, pure white paper, or a square corner. → Chillax throughout, grained cream paper, round corners everywhere. [FAIL] (hum)**
- **V2-838 — A clean vector edge on a cut sheet, or a shadow that falls up or left. → Torn edges with a pale fibre core; light from the top left, shadows down and right. [FAIL] (hum)**
- **V2-839 — A gradient between two accents, or a rainbow ground. → Three accents that never blend; no gradient, no rainbow. [FAIL] (hum)**
- **V2-840 — Emoji, stock icons, or a drawn character. → Type, paper and the product carry it. [FAIL] (hum)**

### Ink (V2-841–V2-844)

- **V2-841 — A second colour, or out shown in red. → Teal means in; out is an outline, never red. [FAIL] (ink)**
- **V2-842 — A warm black. → The ink has no hue. [FAIL] (ink)**
- **V2-843 — A teal field or teal running text. → Teal is a state, not a surface. [FAIL] (ink)**
- **V2-844 — A resting shadow under a surface. → The paper stays flat; shadow only under something floating over the page. [FAIL] (ink)**

### Kiln (V2-845–V2-848)

- **V2-845 — The heat ramp used as a fill, behind text, on the ground, in a slot or across a band, or a third hue beside the ramp. → The ramp colours a firing curve in steps only. [FAIL] (kiln)**
- **V2-846 — Orange type. → The ember is a fill; every letter stays cream. [FAIL] (kiln)**
- **V2-847 — A brown or warm-lit ground. → The ground stays near black so the heat has somewhere to rise from. [FAIL] (kiln)**
- **V2-848 — A bright, flat-lit photograph, a pot on white seamless, or a photograph on every screen. → Low-lit photographs of the work, and the fire lives in the curve and the figures too. [FAIL] (kiln)**

### Loom (V2-849–V2-852)

- **V2-849 — Indigo as a page wash or a tint on the ecru colourway, or a warm accent (rust, clay, terracotta) next to the ecru. → Indigo is a band, a line or a fill; sand is a paper, not an accent. [FAIL] (loom)**
- **V2-850 — A mono label voice. → Mono only for widths and weights that compare; captions stay in Hanken Grotesk. [FAIL] (loom)**
- **V2-851 — A ruler, a warp or a thread pattern drawn on the page. → The cloth is photographed and the metre priced in type. [FAIL] (loom)**
- **V2-852 — A radius, a shadow or a soft card. → Loom is rules, squares and paper steps. [FAIL] (loom)**

### Lumen (V2-853–V2-856)

- **V2-853 — A drawn or generated light: an orb, lamp, ring, halo or glowing object behind or beside a head. → No drawn light. [FAIL] (lumen)**
- **V2-854 — A violet field, a violet-to-blue gradient, a warm ground, or a third warm colour. → The brass and the rose verb carry all the warmth. [FAIL] (lumen)**
- **V2-855 — A coloured noun, or a second accented word. → One verb, in the hero. [FAIL] (lumen)**
- **V2-856 — Sentence-case heads, or a head at the plain section size. → Lowercase heads, set a step large; this face reads thin at section size. [FAIL] (lumen)**

### Manifesto (V2-857–V2-860)

- **V2-857 — A second accent, or a red flood beyond the one inverted surface. → Red is the only colour and a signal, not a background. [FAIL] (manifesto)**
- **V2-858 — A light ground. → The sheet stays dark. [FAIL] (manifesto)**
- **V2-859 — Ornament: fleurons, stickers, torn edges, hard-offset shadows, or a photograph in colour or toned red. → No ornament; photographs print in the off-white ink. [FAIL] (manifesto)**
- **V2-860 — A serif, lowercase or title-case display, or a timid head under 64px at 1440. → Anton capitals at poster size. [FAIL] (manifesto)**

### Midnight (V2-861–V2-864)

- **V2-861 — A warm accent, or a lamp: a radial glow, a halo, or a lit edge on a card. → The light here is cold; no glow, no halo, no lit edge. [FAIL] (midnight)**
- **V2-862 — A heavy display weight, or a head at the normal width. → The expanded 300 is the face. [FAIL] (midnight)**
- **V2-863 — A rounded corner or a light section. → Dark and square end to end. [FAIL] (midnight)**
- **V2-864 — A photograph in its own colours beside the duotone, or a daylight scene. → Photographs arrive as moonlight; pick night. [FAIL] (midnight)**

### Newsprint (V2-865–V2-868)

- **V2-865 — A sans-serif body or a sans label voice, or Zilla Slab under 700 or in italic. → Spectral does all the small work; Zilla Slab holds one blunt roman weight. [FAIL] (newsprint)**
- **V2-866 — A cool or bright accent. → Dried brick is furniture, not a shout. [FAIL] (newsprint)**
- **V2-867 — Boxed cards, shadows or rounded corners. → Rules carry the structure. [FAIL] (newsprint)**
- **V2-868 — A colour, toned or tinted photograph, or a photograph without its caption. → Black-and-white photographs, every one with a one-line caption beneath it. [FAIL] (newsprint)**

### Overprint (V2-869–V2-872)

- **V2-869 — A third ink, or the moss mixed into a fill, a control or a letter. → Two inks only; the moss is printed by the overlap. [FAIL] (overprint)**
- **V2-870 — Out of register or set apart: an echo, an offset copy, a recoloured word, or a ghosted second head. → All in register, flat and square. [FAIL] (overprint)**
- **V2-871 — A photograph in colour, a photograph printed through both passes, or shapes drawn to show the overprint off. → Photographs print hard through one pass; the passes print surfaces the page already has. [FAIL] (overprint)**
- **V2-872 — Lowercase or narrow display. → The heavy grotesk is shouted and wide. [FAIL] (overprint)**

### Paste-up (V2-873–V2-876)

- **V2-873 — Tape, stickers, stamps or scrawled notes used as paste-up props. → Remove the props; the look lives in the paper, the tilt and the lift. [FAIL] (pasteup)**
- **V2-874 — A word set apart in a head: a cut-out word, a yellow word or an italic word. → Set the head whole; no word apart. [FAIL] (pasteup)**
- **V2-875 — A soft shadow on a control. → Controls sit on a hard ink offset. [FAIL] (pasteup)**
- **V2-876 — A grunge overlay, a torn edge or a photograph in colour. → No grunge, no torn edges; photographs are black and white. [FAIL] (pasteup)**

### Piste (V2-877–V2-880)

- **V2-877 — Lowercase display or a light condensed face. → Barlow Condensed at 800, uppercase. [FAIL] (piste)**
- **V2-878 — A rounded corner, a pill or a soft card. → Radius 0 on everything. [FAIL] (piste)**
- **V2-879 — A second accent hue, or cobalt on running text or as a card fill on snow paper. → One cobalt only; cobalt is signal, field and figures, never running text. [FAIL] (piste)**
- **V2-880 — A sky gradient, a sunset grade, or a drawn mountain, snowflake or piste map. → Remove it; the mountain comes in through photographs. [FAIL] (piste)**

### Refract (V2-881–V2-884)

- **V2-881 — A rainbow on type, a gradient button or a spectral border on more than one object. → The spectrum lives only in the light. [FAIL] (refract)**
- **V2-882 — Frosted glass or a backdrop blur. → Clear surfaces stay clear; no blur. [FAIL] (refract)**
- **V2-883 — The light under running text, or two lit grounds in a row. → Heads sit on plain paper; never two lit grounds in a row. [FAIL] (refract)**
- **V2-884 — A grey drop shadow. → Every shadow carries the light's tint and falls from one sun. [FAIL] (refract)**

### Ribbon (V2-885–V2-888)

- **V2-885 — An italic or heavy head. → The display stays upright at 400 and 500. [FAIL] (ribbon)**
- **V2-886 — A starfield, a moon, a navy-to-violet gradient or a stock sleeper. → The night is drawn light; remove the stars and moons. [FAIL] (ribbon)**
- **V2-887 — A plastic or flat control on the instrument. → Parts are machined, lit from above, one light. [FAIL] (ribbon)**
- **V2-888 — A drawn waveform or equaliser. → Levels live on faders and lines. [FAIL] (ribbon)**

### Rim (V2-889–V2-892)

- **V2-889 — Anything round: a pill, an avatar circle, a rounded button or frame. → Radius 0 on everything. [FAIL] (rim)**
- **V2-890 — A bare time with no zone. → Every time carries its zone, UTC by default. [FAIL] (rim)**
- **V2-891 — Bold display type. → Switzer 500 is the ceiling; the black does the weight. [FAIL] (rim)**
- **V2-892 — The planet from space, a starfield, a glow or an orbit traced round a globe. → The earth is shown straight down; remove the glow and the globe. [FAIL] (rim)**

### Riso (V2-893–V2-896)

- **V2-893 — Black ink or a grey. → The only third colour is the purple the drums make. [FAIL] (riso)**
- **V2-894 — A registered, ungrained flat gradient. → That is vector, not riso; grain the fill. [FAIL] (riso)**
- **V2-895 — Pink as type on the stock. → The pink drum fills; the blue one writes. [FAIL] (riso)**
- **V2-896 — Misregistration on a second head. → One word, then rest. [FAIL] (riso)**

### Solstice (V2-897–V2-900)

- **V2-897 — A second warm colour, including clay or terracotta in place of vermilion. → One vermilion signal; past hue 28 it is a different page. [FAIL] (solstice)**
- **V2-898 — A neutral ink. → A grey-black kills the cream; ink stays warm brown. [FAIL] (solstice)**
- **V2-899 — A rounded card or a soft shadow. → A raised well is square, ruled and hard-shadowed. [FAIL] (solstice)**
- **V2-900 — A cold or flat-lit photograph. → A blue noon sky or a flash turns the cream sickly; shoot in low late light. [FAIL] (solstice)**

### Specimen (V2-901–V2-904)

- **V2-901 — A heavy display head. → Bold turns the Didone into a fashion masthead; heads stay 400. [FAIL] (specimen)**
- **V2-902 — An optical size under 72 on an h1 or h2. → Fat hairlines are this theme's most common failure; set opsz 96. [FAIL] (specimen)**
- **V2-903 — A warm accent or cool paper. → The signal is ink blue; the warmth comes from the oat. [FAIL] (specimen)**
- **V2-904 — A drawn book, page or device used to show text. → Set the text itself at its size. [FAIL] (specimen)**

### Spore (V2-905–V2-908)

- **V2-905 — A second hue, such as green for "in stock". → One pink only. [FAIL] (spore)**
- **V2-906 — Drawn light as the mood: a beam, a pool or a glow behind a head. → The light lives in the photographs. [FAIL] (spore)**
- **V2-907 — A neutral or blue-black ground. → Every dark step tints toward hue 60. [FAIL] (spore)**
- **V2-908 — Pink running text or a pink outline. → Pink is a fill, a price or the focus. [FAIL] (spore)**

### Sport (V2-909–V2-912)

- **V2-909 — Slanted or italicised display type. → The upright condensed cap is the speed. [FAIL] (sport)**
- **V2-910 — Display tracking past zero, or tightened until two capitals touch. → Keep tracking at -0.015em; capitals stay apart. [FAIL] (sport)**
- **V2-911 — Warm paper. → The ground is cool concrete, hue 250. [FAIL] (sport)**
- **V2-912 — Volt type, a volt hairline on paper or a second accent. → Volt is a fill under ink only; photographs print in the ink. [FAIL] (sport)**

### Squeeze (V2-913–V2-916)

- **V2-913 — White or grey ground instead of green. → The page is
  green; white is for the one card only. [FAIL] (squeeze)**
- **V2-914 — Dull or greyed green ground. → Keep the green's chroma.
  [FAIL] (squeeze)**
- **V2-915 — Body or figure type under weight 500, a serif, or a mono
  figure. → Gabarito 800 figures, Manrope 500 minimum. [FAIL]
  (squeeze)**
- **V2-916 — Hairline border on a tile or card. → A 1px rule lives
  only between list rows. [FAIL] (squeeze)**

### Sticker (V2-917–V2-920)

- **V2-917 — Soft blurred drop under a raised surface. → The shadow
  is a hard offset or there is no shadow. [FAIL] (sticker)**
- **V2-918 — Die-cut border thinner than 4px, or in any colour but
  white. → 6px white die-cut. [FAIL] (sticker)**
- **V2-919 — Pink text on the paper. → Pink is a fill with white on
  it. [FAIL] (sticker)**
- **V2-920 — Drawn sticker, mascot or doodle. → The die-cut edges a
  real surface, a fact or a photograph. [FAIL] (sticker)**

### Studio (V2-921–V2-924)

- **V2-921 — Hedvig in running text, or the specimen face outside a
  specimen. → Hedvig for heads only; the specimen face inside
  specimens only. [FAIL] (studio)**
- **V2-922 — Orange flood, orange type, or a second warm colour. →
  Orange is construction lines and the one action fill. [FAIL]
  (studio)**
- **V2-923 — Warm paper ground. → The ground is cool, hue 215.
  [FAIL] (studio)**
- **V2-924 — Guide or dimension that is not the font's real metric.
  → Guides match the font's real metrics. [FAIL] (studio)**

### Terminal (V2-925–V2-928)

- **V2-925 — Proportional typeface, or a box-drawing glyph from a
  fallback font. → Martian Mono only; diagrams in + - |. [FAIL]
  (terminal)**
- **V2-926 — Second hue: amber, cyan, or red for a removed line. →
  One green hue only. [FAIL] (terminal)**
- **V2-927 — Rounded corner, pill, soft card, or light section. →
  Square, flat, dark throughout. [FAIL] (terminal)**
- **V2-928 — More than one photograph, or a photograph where a glyph
  picture could be made. → Glyph pictures first; one photograph at
  most. [FAIL] (terminal)**

### Terrazzo (V2-929–V2-932)

- **V2-929 — Drawn chip, speck or confetti pattern. → A surface's
  colour comes from its photograph. [FAIL] (terrazzo)**
- **V2-930 — Photograph used as a background or with type over it. →
  Photographs live in cards. [FAIL] (terrazzo)**
- **V2-931 — Coloured primary button on off-white paper. → Controls
  are ink. [FAIL] (terrazzo)**
- **V2-932 — Rounded corner on a card, control or photograph. →
  Radius 0 everywhere. [FAIL] (terrazzo)**

### Ultraviolet (V2-933–V2-936)

- **V2-933 — Capital letter in a head, nav link or button. →
  Lowercase throughout. [FAIL] (ultraviolet)**
- **V2-934 — Second chromatic colour, including in a photograph. →
  Violet is the only chromatic colour. [FAIL] (ultraviolet)**
- **V2-935 — Purple-to-pink gradient, mesh behind text, or glow. →
  Flat violet, hairlines only. [FAIL] (ultraviolet)**
- **V2-936 — Square control or 4px radius. → Pills everywhere; 16px
  on surfaces. [FAIL] (ultraviolet)**

### Vantage (V2-937–V2-940)

- **V2-937 — Lines joining points, glow or bloom, or a grid floor
  receding to a horizon. → Points only, no glow, no floor grid.
  [FAIL] (vantage)**
- **V2-938 — Second hue on the point cloud besides lime for found. →
  Points in steel tones; lime only for found. [FAIL] (vantage)**
- **V2-939 — Point cloud under running text or behind a form. → The
  cloud sits beside or behind the head only, fading at the edges.
  [FAIL] (vantage)**
- **V2-940 — Monospace label or figure. → Figures are tabular
  Geologica. [FAIL] (vantage)**

### Vellum (V2-941–V2-944)

- **V2-941 — Clay, terracotta or oxblood used as the pigment on
  parchment. → Ultramarine is the one pigment; oxblood is a ground
  only. [FAIL] (vellum)**
- **V2-942 — Grenze Gotisch below 30px, at paragraph length, or
  opening a head on a capital I. → Gotisch for large heads only;
  Hanken Grotesk below 30px. [FAIL] (vellum)**
- **V2-943 — Deckled edge, vignette, coffee ring, burn, or a second
  texture. → The fibre wash is the only texture. [FAIL] (vellum)**
- **V2-944 — Founding year alone as the hero's head. → The year sits
  in a sentence, a row, or a figure with its label. [FAIL] (vellum)**

### Wayfind (V2-945–V2-948)

- **V2-945 — Proportional typeface anywhere, even for prose. → Chivo
  Mono throughout. [FAIL] (wayfind)**
- **V2-946 — Amber text on the paper. → Amber belongs on ink or under
  ink text. [FAIL] (wayfind)**
- **V2-947 — Third bright colour beyond the network's own line
  colours. → Cobalt live, amber figures; line colours only as small
  squares. [FAIL] (wayfind)**
- **V2-948 — Rounded card or soft shadow on a card. → 2px ink
  borders; square throughout. [FAIL] (wayfind)**

### Werkstatt (V2-949–V2-952)

- **V2-949 — Fourth colour, tint of a primary, primary used as type,
  or a colour photograph. → Three flat primaries as fills;
  photographs black and white. [FAIL] (werkstatt)**
- **V2-950 — Rounded corner on a container, button or image. →
  Square everywhere. [FAIL] (werkstatt)**
- **V2-951 — Mixed-case display head. → Jost heads are capitals.
  [FAIL] (werkstatt)**
- **V2-952 — Primaries used as confetti or decoration. → Each fill
  codes one category. [FAIL] (werkstatt)**

### Charts (ECharts, V2-986–V2-990)

Chart rules from Apache ECharts (Apache-2.0), Avinash supplied
2026-11-26. Written fresh in V2's own words; a project installs
ECharts itself, the repo never vendors it. These are agent checks —
the script cannot know a page uses ECharts without the agent saying
so.

- **V2-986 — Chart that replays its full entrance animation from zero
  on every data update. → Animate the entrance once; updates move the
  marks to their new values without replaying the intro. [WARN]
  (echarts; V2-962 caps routine motion at 500ms, this is the replay
  itself)**
- **V2-987 — Chart series told apart by colour alone, with no pattern,
  label or second channel. → Give each series a second channel: a
  decal pattern, a direct label, or a different dash or shape. [WARN]
  (echarts; V2-126 already fails rainbow bars — this is the general
  form)**
- **V2-988 — Chart tooltip that only appears on hover, with no
  keyboard path to the same data. → Every value a hover tooltip shows
  must also be reachable by keyboard focus or a data table. [WARN]
  (echarts; V2-168 pins tooltip timing, this is the missing keyboard
  path)**
- **V2-989 — Chart with more than about 2000 marks that still animates
  on load. → Past roughly 2000 marks, switch the entrance animation
  off and render the data still. [WARN] (echarts)**
- **V2-990 — Chart with no title and no axis labels, so the data has
  no stated subject or scale. → Every chart names what it shows and
  labels its axes. [WARN] (echarts)**
- **V2-1008 — Map or globe whose dots and pins encode no real data. →
  Bind the marks to real data or remove the map; decoration that
  pretends to be data is invented data. [WARN] (animated-components; V2-142
  invented metrics, V2-516 decorative funnel — the map form is new)**

---

## Part N — Component checks (from The Component Gallery)

These apply when the named component exists on the page. Source:
`staging/references/component-patterns.md`, compiled from
https://component.gallery/ (60 components, 95 design systems, 2,671
examples), fresh V2 words. All 60 components are covered. The last 10
(Progress indicator, Quote, Radio button, Rating, Rich text editor,
Toggle, Tooltip, Tree view, Video, Visually hidden) were added
2026-11-27, after their pages were re-fetched (all 15 returned HTTP
200). Only Quote, Rating, Rich text editor and Tree view carry
written guidance on the gallery — the rest rest on the page
definition or a boundary the page itself states.

### Accordion (V2-600–V2-602)

- **V2-600 — Accordion item with no visible expanded state (icon does
  not change, content visibility is the only cue). → The toggle must
  show its state. [FAIL] (component-gallery accordion)**
- **V2-601 — Accordion used to hold essential information that users
  must see. → Essential content stays visible; accordion is for
  overviews. [FAIL] (component-gallery accordion)**
- **V2-602 — Accordion content unreachable or invisible when JavaScript
  is disabled. → Content must work without JS. [FAIL]
  (component-gallery accordion)**

### Alert (V2-603–V2-605)

- **V2-603 — Alert carrying an important change but styled no more
  prominently than body text. → Important alerts must look important.
  [FAIL] (component-gallery alert)**
- **V2-604 — Alert used for routine or low-importance information, so
  important alerts lose impact. → Reserve alerts for what matters.
  [FAIL] (component-gallery alert)**
- **V2-605 — Alert whose meaning depends on colour alone, with no icon
  or text cue distinguishing its type. → Add an icon or text cue.
  [FAIL] (component-gallery alert)**

### Avatar (V2-606–V2-608)

- **V2-606 — Avatar image with no fallback (initial or placeholder)
  when the photo fails to load. → Add a fallback. [FAIL]
  (component-gallery avatar)**
- **V2-607 — Avatar shown with no accessible name, so assistive
  technology cannot tell whose it is. → Name every avatar. [FAIL]
  (component-gallery avatar)**
- **V2-608 — Avatar group that overflows or overlaps without a visible
  overflow count. → Show the count. [FAIL] (component-gallery avatar)**

### Badge (V2-609–V2-611)

- **V2-609 — Badge conveying a status by colour alone, with no text or
  icon. → Add text or an icon. [FAIL] (component-gallery badge)**
- **V2-610 — Badge text truncated or unreadable at its rendered size. →
  Size it to read. [FAIL] (component-gallery badge)**
- **V2-611 — Badge used as a standalone heading or action instead of as
  metadata on a larger element. → Badges are metadata, not actions.
  [FAIL] (component-gallery badge)**

### Breadcrumbs (V2-612–V2-614)

- **V2-612 — Breadcrumbs with the current page rendered as a link, or
  with no current-page marker. → Current page is plain text, marked.
  [FAIL] (component-gallery breadcrumbs)**
- **V2-613 — Breadcrumbs on a flat site with no hierarchy to show. →
  Remove them. [FAIL] (component-gallery breadcrumbs)**
- **V2-614 — Breadcrumb trail not wrapped in a labelled navigation
  landmark, or not built with an unordered list. → Landmark + list.
  [FAIL] (component-gallery breadcrumbs)**

### Button (V2-615–V2-617)

- **V2-615 — Clickable action built from a div, span, or link without
  an href, or a link with href "#" acting as a button. → Use a real
  button element. [FAIL] (component-gallery button)**
- **V2-616 — Button with no type attribute, or with a generic label such
  as "OK" where a specific action label fits. → Type it; name the
  action. [FAIL] (component-gallery button)**
- **V2-617 — Button with no distinct disabled, hover and focus styles,
  or smaller than 10mm in either dimension. → All three states; ≥10mm.
  [FAIL] (component-gallery button)**

### Button group (V2-618–V2-620)

- **V2-618 — Button group with no grouping role announced to assistive
  technology. → Announce the group. [FAIL] (component-gallery
  button-group)**
- **V2-619 — Primary/secondary button order that changes between groups
  in the same product. → One order, everywhere. [FAIL]
  (component-gallery button-group)**
- **V2-620 — Unrelated actions grouped together as if they belonged to
  one set. → Group only related actions. [FAIL] (component-gallery
  button-group)**

### Card (V2-621–V2-623)

- **V2-621 — Card containing more than one unrelated entity with no
  clear single subject. → One card, one subject. [FAIL]
  (component-gallery card)**
- **V2-622 — Card that looks entirely clickable but only part of it
  responds. → Make the whole card respond, or make only the real target
  look clickable. [FAIL] (component-gallery card)**
- **V2-623 — Card with no clear heading identifying the entity it
  represents. → Give every card a heading. [FAIL] (component-gallery
  card)**

### Carousel (V2-624–V2-626)

- **V2-624 — Carousel with auto-transition and no play/pause control, or
  that keeps transitioning on hover/focus. → Pause control; pause on
  hover/focus. [FAIL] (component-gallery carousel)**
- **V2-625 — Carousel whose controls or progress dots are smaller than
  24px in diameter, or lack contrast over images. → ≥24px, contrasted.
  [FAIL] (component-gallery carousel)**
- **V2-626 — Carousel where inactive slides remain focusable or readable
  by screen readers, or where essential information lives only in a
  later slide. → Hide inactive slides; essentials in the first slide.
  [FAIL] (component-gallery carousel)**

### Checkbox (V2-627–V2-629)

- **V2-627 — Checkbox with no associated label, or a label that cannot
  be clicked to toggle it. → Label it; make the label clickable. [FAIL]
  (component-gallery checkbox)**
- **V2-628 — Checkboxes used where only one option from a list may be
  chosen (a single-choice control fits instead). → Use the single-choice
  control. [FAIL] (component-gallery checkbox)**
- **V2-629 — Checkbox group with no group label, so the options have no
  shared context. → Label the group. [FAIL] (component-gallery
  checkbox)**

### Color picker (V2-630–V2-632)

- **V2-630 — Colour choice offered with no visible selected colour or
  value shown. → Show the selection and its value. [FAIL]
  (component-gallery color-picker)**
- **V2-631 — Colour identified by swatch alone, with no text name or
  value available. → Name every colour. [FAIL] (component-gallery
  color-picker)**
- **V2-632 — Colour picker that cannot be operated or read by keyboard /
  assistive technology. → Keyboard + announced. [FAIL]
  (component-gallery color-picker)**

### Combobox (V2-633–V2-635)

- **V2-633 — Combobox with no visible filtered list after typing. →
  Show the filtered list. [FAIL] (component-gallery combobox)**
- **V2-634 — Typed text accepted with no matching option and no clear
  handling of that case. → Handle the no-match case visibly. [FAIL]
  (component-gallery combobox)**
- **V2-635 — Combobox options not reachable or operable by keyboard. →
  Keyboard-operable options. [FAIL] (component-gallery combobox)**

### Date input (V2-636–V2-638)

- **V2-636 — Date input with no label or format hint for day/month/year
  order. → Label it; show the format. [FAIL] (component-gallery
  date-input)**
- **V2-637 — Date split across fields with no clear grouping or labels
  for each part. → Group and label each part. [FAIL]
  (component-gallery date-input)**
- **V2-638 — Invalid or impossible date accepted with no error shown. →
  Validate and show the error. [FAIL] (component-gallery date-input)**

### Datepicker (V2-639–V2-641)

- **V2-639 — Datepicker with no way to type a date directly as an
  alternative. → Typing must work. [FAIL] (component-gallery
  datepicker)**
- **V2-640 — Calendar with no visible indication of the selected date. →
  Mark the selected date. [FAIL] (component-gallery datepicker)**
- **V2-641 — Calendar days not reachable or operable by keyboard. →
  Keyboard-operable days. [FAIL] (component-gallery datepicker)**

### Drawer (V2-642–V2-644)

- **V2-642 — Drawer with no visible way to close it. → Visible close.
  [FAIL] (component-gallery drawer)**
- **V2-643 — Drawer opened with no focus moved into it or no way to
  return focus. → Move focus in; return it on close. [FAIL]
  (component-gallery drawer)**
- **V2-644 — Drawer covering the page with no way to reach the content
  behind it when that is needed. → Let the user reach behind when
  needed. [FAIL] (component-gallery drawer)**

### Dropdown menu (V2-645–V2-647)

- **V2-645 — Dropdown menu used to collect a form value instead of a
  select. → Use a select for form values. [FAIL] (component-gallery
  dropdown-menu)**
- **V2-646 — Dropdown menu that opens on hover only, with no click or
  keyboard way to open it. → Click + keyboard opening. [FAIL]
  (component-gallery dropdown-menu)**
- **V2-647 — Dropdown menu items not reachable or operable by keyboard.
  → Keyboard-operable items. [FAIL] (component-gallery dropdown-menu)**

### Empty state (V2-648–V2-650)

- **V2-648 — Empty view shown as a blank page with no explanation. →
  Explain what is empty and why. [FAIL] (component-gallery
  empty-state)**
- **V2-649 — Empty state with no next action or way forward offered. →
  Offer the next step. [FAIL] (component-gallery empty-state)**
- **V2-650 — Empty state that looks like an error when nothing is
  actually wrong. → Empty is not an error. [FAIL] (component-gallery
  empty-state)**

### Fieldset (V2-651–V2-653)

- **V2-651 — Group of related fields with no group label or heading. →
  Label the group. [FAIL] (component-gallery fieldset)**
- **V2-652 — Fieldset used only as a visual box, with unrelated fields
  grouped inside it. → Group only related fields. [FAIL]
  (component-gallery fieldset)**
- **V2-653 — Group label present visually but not announced as the group
  name to assistive technology. → Announce the group name. [FAIL]
  (component-gallery fieldset)**

### File (V2-654–V2-656)

- **V2-654 — File shown with no file name visible. → Show the name.
  [FAIL] (component-gallery file)**
- **V2-655 — Downloadable file with no file type or size shown. → Show
  type and size. [FAIL] (component-gallery file)**
- **V2-656 — File link that gives no indication it will download a file.
  → Say it downloads. [FAIL] (component-gallery file)**

### File upload (V2-657–V2-659)

- **V2-657 — File upload with no accepted file types or size limit
  stated. → State types and limit. [FAIL] (component-gallery
  file-upload)**
- **V2-658 — File upload with no confirmation that the file was
  received. → Confirm receipt. [FAIL] (component-gallery file-upload)**
- **V2-659 — Upload failure shown with no reason and no way to try
  again. → Give the reason + retry. [FAIL] (component-gallery
  file-upload)**

### Footer (V2-660–V2-662)

- **V2-660 — Page has no footer at the bottom, or the footer carries no
  copyright, legal or related-link content. → A footer with its job
  done. [FAIL] (component-gallery footer)**
- **V2-661 — Footer links are present but lead nowhere or are not
  recognisable as links. → Working, recognisable links. [FAIL]
  (component-gallery footer)**
- **V2-662 — Footer content that belongs in the main page body is placed
  in the footer instead. → Body content stays in the body. [FAIL]
  (component-gallery footer)**

### Form (V2-663–V2-665)

- **V2-663 — Input controls are grouped with no form wrapper or no
  submit action. → Wrap the form; give it a submit. [FAIL]
  (component-gallery form)**
- **V2-664 — A form collects information but has no way to submit it. →
  A form must submit. [FAIL] (component-gallery form)**
- **V2-665 — Form controls are presented without labels or grouping. →
  Label and group every control. [FAIL] (component-gallery form)**

### Header (V2-666–V2-668)

- **V2-666 — Header is missing from a page, or differs from page to
  page with no consistent site name or navigation. → One consistent
  header. [FAIL] (component-gallery header)**
- **V2-667 — Header contains no site name and no main navigation. →
  Name + nav. [FAIL] (component-gallery header)**
- **V2-668 — Header navigation is present but not usable or not
  reachable from the top of the page. → Reachable, usable nav. [FAIL]
  (component-gallery header)**

### Heading (V2-669–V2-671)

- **V2-669 — A section starts with no heading. → Every section gets a
  heading. [FAIL] (component-gallery heading)**
- **V2-670 — Text styled to look like a heading is used instead of a
  real heading element. → Use a real heading. [FAIL]
  (component-gallery heading)**
- **V2-671 — Headings skip levels or are used out of order so the page
  outline is broken. → Hierarchical headings. [FAIL]
  (component-gallery heading)**

### Hero (V2-672–V2-674)

- **V2-672 — A hero banner appears far down the page instead of near
  the top. → Hero at the top. [FAIL] (component-gallery hero)**
- **V2-673 — Hero has a full-width image with no heading or message. →
  A hero says something. [FAIL] (component-gallery hero)**
- **V2-674 — Hero text is unreadable against its image or background. →
  Contrast or scrim. [FAIL] (component-gallery hero)**

### Icon (V2-675–V2-677)

- **V2-675 — Icon is used with no label or other cue and its meaning
  cannot be understood. → Label or cue the icon. [FAIL]
  (component-gallery icon)**
- **V2-676 — Icon is used purely as decoration but is announced or
  treated as meaningful. → Hide decorative icons. [FAIL]
  (component-gallery icon)**
- **V2-677 — Icon does not match the purpose of the element it sits on.
  → The icon must mean what its element does. [FAIL]
  (component-gallery icon)**

### Image (V2-678–V2-680)

- **V2-678 — Image is embedded with no alternative text or equivalent
  description where one is needed. → Alt text. [FAIL]
  (component-gallery image)**
- **V2-679 — Image fails to load and leaves no fallback or broken-image
  state. → Fallback state. [FAIL] (component-gallery image)**
- **V2-680 — An image is used to convey text that is not available as
  real text. → Real text, not text in an image. [FAIL]
  (component-gallery image)**

### Label (V2-681–V2-683)

- **V2-681 — A form input has no visible text label. → Label every
  input. [FAIL] (component-gallery label)**
- **V2-682 — A label is present but is not associated with its input. →
  Associate it. [FAIL] (component-gallery label)**
- **V2-683 — Placeholder text is used in place of a label. → A label,
  not a placeholder. [FAIL] (component-gallery label)**

### Link (V2-684–V2-686)

- **V2-684 — A link has no destination, or its destination is not the
  resource its text promises. → Honest destinations. [FAIL]
  (component-gallery link)**
- **V2-685 — Link text gives no clue where it leads, for example "click
  here" with no context. → Descriptive link text. [FAIL]
  (component-gallery link)**
- **V2-686 — Something that navigates to another resource is built as a
  button or plain text instead of a link. → Navigation is a link. [FAIL]
  (component-gallery link)**

### List (V2-687–V2-689)

- **V2-687 — Related items are shown as separate loose elements instead
  of a list. → Use a list. [FAIL] (component-gallery list)**
- **V2-688 — An ordered list is used for items with no meaningful order,
  or an unordered list for items whose order matters. → Match the list
  to the order. [FAIL] (component-gallery list)**
- **V2-689 — Key-value pairs are shown as a plain list instead of a
  description list. → Description list for key-values. [FAIL]
  (component-gallery list)**

### Modal (V2-690–V2-692)

- **V2-690 — A modal that lets the user interact with the page behind it
  without responding first. → A modal blocks return until the user acts.
  [FAIL] (component-gallery modal)**
- **V2-691 — A modal with no visible way to dismiss or respond to it. →
  Visible dismiss/respond. [FAIL] (component-gallery modal)**
- **V2-692 — A confirm/alert dialog that uses a plain overlay or popover
  instead of a modal pattern. → Check the pattern fits the dialog.
  [JUDGE] (component-gallery modal)**

### Navigation (V2-693–V2-695)

- **V2-693 — A set of navigation links not grouped inside a navigation
  container/landmark. → Group nav in a landmark. [FAIL]
  (component-gallery navigation)**
- **V2-694 — Navigation built from non-link elements (plain text or
  buttons that go nowhere) where the links lead to pages or page
  sections. → Nav links are links. [FAIL] (component-gallery
  navigation)**
- **V2-695 — In-page navigation (table of contents / jump links) mixed
  into the main site navigation with no distinction. → Separate the two.
  [JUDGE] (component-gallery navigation)**
- **V2-1009 — Floating navbar that hides on scroll-down and only
  returns on scroll-up, with no persistent trigger. → Keep a
  persistent way back to the nav on long pages. [JUDGE] (animated-components;
  common pattern, so judge by page length — short pages may keep it)**

### Pagination (V2-696–V2-698)

- **V2-696 — Pagination not wrapped in a nav element, or with the
  navigation role placed on the list itself. → Nav element, role on the
  nav. [FAIL] (component-gallery pagination)**
- **V2-697 — Pagination nav with no distinguishing accessible label
  (such as "Pagination") when other navigation exists on the page. →
  Label the pagination nav. [FAIL] (component-gallery pagination)**
- **V2-698 — Current page shown as a clickable link, or with no
  current-page marking at all. → Current page is marked, not a link.
  [FAIL] (component-gallery pagination)**

### Popover (V2-699–V2-702)

- **V2-699 — Popover trigger with no aria-expanded state, or
  aria-haspopup that does not match the popover's role. → Correct states.
  [FAIL] (component-gallery popover)**
- **V2-700 — Popover that does not close on Esc, outside click or its
  close button, or that leaves focus stranded instead of returning it to
  the trigger. → Close paths + focus return. [FAIL]
  (component-gallery popover)**
- **V2-701 — Critical information, or long content that overflows on
  small screens, placed inside a popover. → Popovers are for small,
  non-critical content. [FAIL] (component-gallery popover)**
- **V2-702 — A trigger element that both opens the popover and performs
  another action (e.g. follows a link). → One trigger, one job. [FAIL]
  (component-gallery popover)**

### Progress bar (V2-703–V2-705)

- **V2-703 — A progress bar used for progress through discrete steps
  instead of continuous completion. → That is a progress indicator.
  [FAIL] (component-gallery progress-bar)**
- **V2-704 — A progress bar with no indication of how much is done
  (indeterminate wait shown as a bar). → That is a spinner. [FAIL]
  (component-gallery progress-bar)**
- **V2-705 — A progress bar whose fill never updates while the task
  runs. → The fill must move. [FAIL] (component-gallery progress-bar)**

### Progress indicator (V2-1038)

- **V2-1038 — Progress indicator used for continuous completion
  instead of discrete steps. → That is a progress bar; use the bar
  for continuous completion and the indicator for discrete steps.
  [FAIL] (component-gallery progress-indicator)**

### Quote (V2-1039–V2-1042)

- **V2-1039 — `<cite>` holds an author's name instead of the title of
  the creative work. → `<cite>` must hold the title of the work (a
  book, a film, a web page), never the author. [FAIL]
  (component-gallery quote)**
- **V2-1040 — Attribution placed inside the `blockquote` instead of
  in a `figcaption` outside it. → Wrap the blockquote in a `figure`
  and put the attribution in a `figcaption` holding the `<cite>`.
  [FAIL] (component-gallery quote)**
- **V2-1041 — Short quote given a blockquote instead of staying
  inline. → Short quotes go inline; a blockquote is for extended
  quotes. [WARN] (component-gallery quote)**
- **V2-1042 — Pull quotes used on many passages, or pull quotes kept
  visible on narrow screens where they break the column. → Limit pull
  quotes to one or two most impactful snippets, and hide them when
  screen space is scarce. [WARN] (component-gallery quote)**

### Radio button (V2-1043)

- **V2-1043 — Radio buttons used where several options may be chosen
  at once. → Radio buttons select a single option; checkboxes fit
  when several may be chosen. [FAIL] (component-gallery
  radio-button)**

### Rating (V2-1044–V2-1047)

- **V2-1044 — Display rating with no accessible text (no alt, no
  visually-hidden text, no aria-label). → Provide accessible text
  describing the rating. [FAIL] (component-gallery rating)**
- **V2-1045 — Interactive rating not built on radio inputs with
  values 0–5, so it cannot be set by keyboard. → Build the
  interactive rating on radio inputs. [FAIL] (component-gallery
  rating)**
- **V2-1046 — Interactive rating whose arrow keys do not change the
  rating by one star (Tab to focus, →/↓ +1, ←/↑ −1). → Follow the
  arrow-key pattern. [FAIL] (component-gallery rating)**
- **V2-1047 — Star fraction shown as stars alone with no text label.
  → Render the text label visually too, e.g. "4.2/5.0". [WARN]
  (component-gallery rating)**

### Rich text editor (V2-1048–V2-1051)

- **V2-1048 — Editor output stored or shown without sanitising to an
  explicit allow-list of tags and attributes. → Sanitise before
  storing or showing; unsanitised output is an XSS risk. [FAIL]
  (component-gallery rich-text-editor)**
- **V2-1049 — Paste from Word left uncleaned, leaving bloated markup
  full of `&nbsp;` and unnecessary elements. → Clean pasted content
  before it enters the document. [WARN] (component-gallery
  rich-text-editor)**
- **V2-1050 — Every formatting option left on instead of locked to
  the bare minimum, including no enforcement of alt attributes on
  images or ordered heading levels. → Lock formatting options to the
  bare minimum the content needs, and enforce alt text and heading
  order. [WARN] (component-gallery rich-text-editor)**
- **V2-1051 — Rich text editor built from scratch instead of using a
  library (CKEditor, Quill, ProseMirror, Lexical). → Use an existing
  library; do not build one from scratch. [WARN] (component-gallery
  rich-text-editor)**

### Search input (V2-706–V2-708)

- **V2-706 — A search-looking field with no visible search affordance
  (no search icon, button, or label). → Show it is search. [FAIL]
  (component-gallery search-input)**
- **V2-707 — A search field that accepts typing but never shows results,
  feedback, or a submit action. → Results or feedback. [FAIL]
  (component-gallery search-input)**
- **V2-708 — A plain text input used for finding content with nothing
  marking it as search. → Mark it as search. [WARN]
  (component-gallery search-input)**

### Segmented control (V2-709–V2-711)

- **V2-709 — Segmented control with zero segments, or more than one
  segment, shown as selected. → Exactly one selected. [FAIL]
  (component-gallery segmented-control)**
- **V2-710 — Segments that navigate away to different pages instead of
  switching a view in place. → That is tabs/navigation, not a segmented
  control. [FAIL] (component-gallery segmented-control)**
- **V2-711 — Segment labels that do not make the current selection
  obvious at a glance. → Selection must be obvious. [FAIL]
  (component-gallery segmented-control)**

### Select (V2-712–V2-714)

- **V2-712 — A select used to trigger actions or navigate instead of
  submitting a form value. → That is a dropdown menu. [FAIL]
  (component-gallery select)**
- **V2-713 — A collapsed select that shows no current value, or shows
  placeholder text as if it were a chosen value. → Show the real value.
  [FAIL] (component-gallery select)**
- **V2-714 — An expanded option list that is clipped or not scrollable
  so options cannot be reached. → Reachable, scrollable options. [FAIL]
  (component-gallery select)**

### Separator (V2-715–V2-717)

- **V2-715 — A separator used purely as blank spacing with no grouping
  or section boundary behind it. → Use spacing, not a visible rule.
  [WARN] (component-gallery separator)**
- **V2-716 — A decorative divider exposed to assistive technology as if
  it were meaningful content. → Hide decorative dividers. [FAIL]
  (component-gallery separator)**
- **V2-717 — Two sections with no separator and no other visual grouping
  where the boundary is unclear. → Mark the boundary. [WARN]
  (component-gallery separator)**

### Skeleton (V2-718–V2-720)

- **V2-718 — A skeleton that remains visible after the real content has
  loaded. → Remove it when content arrives. [FAIL]
  (component-gallery skeleton)**
- **V2-719 — A skeleton whose grey boxes do not match the shape of the
  content that replaces them. → Skeletons mirror the content shape.
  [FAIL] (component-gallery skeleton)**
- **V2-720 — A skeleton shown for content that loads instantly, or used
  where a spinner/progress indicator fits better. → Right loader for
  the wait. [WARN] (component-gallery skeleton)**

### Skip link (V2-721–V2-723)

- **V2-721 — A page with long repeated navigation and no skip link. →
  Add a skip link. [FAIL] (component-gallery skip-link)**
- **V2-722 — A skip link that never becomes visible when it receives
  keyboard focus. → Visible on focus. [FAIL] (component-gallery
  skip-link)**
- **V2-723 — A skip link whose target does not exist, or that moves
  visual position without moving keyboard focus. → Real target; focus
  moves with it. [FAIL] (component-gallery skip-link)**

### Slider (V2-724–V2-726)

- **V2-724 — A slider with no visible current value anywhere. → Show
  the value. [FAIL] (component-gallery slider)**
- **V2-725 — A slider used where an exact known value is required and
  typing would be more accurate. → Let the user type it. [WARN]
  (component-gallery slider)**
- **V2-726 — A slider thumb that cannot be operated from the keyboard. →
  Keyboard-operable thumb. [FAIL] (component-gallery slider)**

### Spinner (V2-727–V2-729)

- **V2-727 — A spinner shown with no status text or context about what
  is loading. → Say what is loading. [WARN] (component-gallery
  spinner)**
- **V2-728 — A spinner used for a task whose progress is measurable. →
  Use a progress bar. [WARN] (component-gallery spinner)**
- **V2-729 — A spinner that never disappears, or blocks interaction
  after the background work has finished. → Remove it when done. [FAIL]
  (component-gallery spinner)**

### Stack (V2-730–V2-732)

- **V2-730 — Sibling components spaced with uneven, hand-set margins
  instead of a single stack. → One stack, one spacing. [FAIL]
  (component-gallery stack)**
- **V2-731 — A stack used to build a two-dimensional grid layout. →
  That is not its job; use a grid. [WARN] (component-gallery stack)**
- **V2-732 — Nested stacks whose spacing rules fight each other,
  producing inconsistent gaps. → One spacing rule wins. [WARN]
  (component-gallery stack)**

### Stepper (V2-733–V2-735)

- **V2-733 — Stepper buttons that stay enabled past the minimum or
  maximum value. → Disable at the limits. [FAIL] (component-gallery
  stepper)**
- **V2-734 — A stepper whose current value is not visible, or whose
  plus/minus buttons have no accessible label. → Visible value; labelled
  buttons. [FAIL] (component-gallery stepper)**
- **V2-735 — A stepper used for a wide numeric range where typing the
  number directly would be faster. → Let the user type it. [WARN]
  (component-gallery stepper)**

### Table (V2-736–V2-738)

- **V2-736 — Table used to lay out a page rather than to present tabular
  data. → Tables are for data, not layout. [FAIL] (component-gallery
  table)**
- **V2-737 — Data table with no column headers, or with headers not
  associated with their cells. → Headers, associated. [FAIL]
  (component-gallery table)**
- **V2-738 — Table that overflows or becomes unusable at narrow widths
  with no responsive handling. → Responsive table. [FAIL]
  (component-gallery table)**

### Tabs (V2-739–V2-741)

- **V2-739 — Tabs with no visibly distinct active tab. → Mark the active
  tab. [FAIL] (component-gallery tabs)**
- **V2-740 — More than one tab panel visible at the same time, or a tab
  with no linked panel. → One panel; every tab linked. [FAIL]
  (component-gallery tabs)**
- **V2-741 — Tab with no visible focus state, or tab list that cannot be
  operated by keyboard. → Focus state + keyboard operation. [FAIL]
  (component-gallery tabs)**

### Text input (V2-742–V2-744)

- **V2-742 — Text input with no visible label. → Label it. [FAIL]
  (component-gallery text-input)**
- **V2-743 — Placeholder text used as the only label. → A label, not a
  placeholder. [FAIL] (component-gallery text-input)**
- **V2-744 — Multi-line content forced into a single-line input instead
  of a textarea. → Textarea for multi-line. [FAIL] (component-gallery
  text-input)**

### Textarea (V2-745–V2-747)

- **V2-745 — Textarea with no visible label. → Label it. [FAIL]
  (component-gallery textarea)**
- **V2-746 — Textarea used for a short single value that belongs in a
  text input. → Text input for short values. [FAIL]
  (component-gallery textarea)**
- **V2-747 — Textarea fixed at a very small height when a long answer is
  expected. → Size it for the answer. [FAIL] (component-gallery
  textarea)**

### Toast (V2-748–V2-750)

- **V2-748 — Toast used for a critical message that must be acted on or
  must not disappear. → Critical messages are not toasts. [FAIL]
  (component-gallery toast)**
- **V2-749 — Toast with no way to dismiss it, or with no accessible
  announcement. → Dismissible + announced. [FAIL] (component-gallery
  toast)**
- **V2-750 — Toast that covers or blocks the primary action on the page.
  → Toasts never block the primary action. [FAIL] (component-gallery
  toast)**

### Toggle (V2-1052–V2-1053)

- **V2-1052 — Toggle with no visible on/off state. → The switched
  state must be visible at a glance. [FAIL] (component-gallery
  toggle)**
- **V2-1053 — Toggle used where several options may be active at
  once. → A toggle is one binary switch; a checkbox group fits when
  several options may be active. [FAIL] (component-gallery toggle)**

### Tooltip (V2-1054–V2-1055)

- **V2-1054 — Tooltip containing interactive content (links,
  buttons). → Interactive content belongs in a popover, not a
  tooltip. [FAIL] (component-gallery tooltip)**
- **V2-1055 — Tooltip that appears only on hover and is unreachable
  by keyboard or touch. → The tooltip must also work on click or
  tap. [FAIL] (component-gallery tooltip)**

### Tree view (V2-1056–V2-1061)

- **V2-1056 — Tree built without `tree` / `group` / `treeitem` roles
  and `aria-expanded` / `aria-selected` / `aria-checked` state. →
  Add the roles and the state attributes the tree needs, including
  `aria-multiselectable` where more than one node can be selected.
  [FAIL] (component-gallery tree-view)**
- **V2-1057 — Tree view that cannot be navigated or expanded by
  keyboard (↑/↓ move between nodes, ←/→ open and close, Enter/Space
  select). → Follow the keyboard pattern. [FAIL] (component-gallery
  tree-view)**
- **V2-1058 — Interactive tree targets smaller than 24×24 CSS px
  (WCAG 2.2 SC 2.5.8). → Size every target to at least 24×24px.
  [FAIL] (component-gallery tree-view)**
- **V2-1059 — Tree view used for data with no nested hierarchy. →
  Use a List or an Accordion when there is no hierarchy to show.
  [WARN] (component-gallery tree-view)**
- **V2-1060 — Tree node with no clear visual indication of whether
  it is expanded or collapsed. → Always show the state, for example
  with a chevron or plus/minus icons. [FAIL] (component-gallery
  tree-view)**
- **V2-1061 — Selectable parent node with a single clickable area
  doing both expand/collapse and select. → Give selectable parents
  two clickable areas: one to expand or collapse, one to toggle
  selection. [FAIL] (component-gallery tree-view)**

### Video (V2-1062)

- **V2-1062 — Video with no playback controls. → A video player must
  include controls to control playback. [FAIL] (component-gallery
  video)**

### Visually hidden (V2-1063)

- **V2-1063 — Visually hidden text implemented with `display: none`,
  so assistive technology cannot read it either. → Hide it visually
  without removing it from assistive technology. [FAIL]
  (component-gallery visually-hidden)**

### Button & link names (V2-751–V2-752)

- **V2-751 — Button with no accessible name: no visible text, no
  aria-label, and no labelled image inside it. → Give it visible text
  or an aria-label. [FAIL] (V2-original; component-gallery button)**
- **V2-752 — Link with no text: no visible text, no aria-label, and no
  labelled image inside it. → Give it descriptive text or an
  aria-label. [FAIL] (V2-original; component-gallery link)**


### Inputs, gestures, media & tooltips (animated-backgrounds, V2-1111–V2-1120)

- **V2-1111 — One-time code input that takes one digit at a time
  with no way to paste the full code, no SMS autofill, and no
  auto-advance to the next slot. → Pasting a full code fills every
  slot at once, `autocomplete="one-time-code"` offers the SMS
  code, typing a digit moves to the next slot, and Backspace moves
  to the previous one. [FAIL] (animated-backgrounds)**
- **V2-1112 — A destructive action that runs on a single gesture —
  a full swipe deleting a row, a drag into a shredder — with no
  undo and no confirm. → A one-gesture delete always offers undo
  afterwards, or asks first; a swipe must never silently destroy
  data. [WARN] (animated-backgrounds)**
- **V2-1113 — A timed window — an undo window, an auto-dismissing
  toast — that counts down invisibly, so the user cannot tell how
  long they have left. → Show the remaining time visibly (a
  burning fuse, a shrinking bar, a countdown) for the whole
  window. [WARN] (animated-backgrounds)**
- **V2-1114 — A multi-step flow that hides which step the user is
  on, gives no way back, or drops what was entered when the user
  goes back. → Show the current step and the total (step 2 of 4),
  let the user go back a step, and keep everything already
  entered. [WARN] (animated-backgrounds)**
- **V2-1115 — Navigation with no visible mark on the current page
  or section, so the user cannot tell where they are. → The
  current item carries a visible active state and `aria-current`.
  [WARN] (animated-backgrounds)**
- **V2-1116 — A recording control (mic button, dictation) with no
  visible sign it is live, no elapsed time, no obvious stop — or
  one that keeps recording after the page is hidden or loses
  focus. → Show a live indicator plus elapsed time, offer an
  obvious stop, and stop on page hide or blur. [WARN] (animated-backgrounds)**
- **V2-1117 — A component that turns on the camera without asking,
  breaks when access is denied, or holds the stream after it is
  done. → The camera runs only on an explicit opt-in, the
  component still works without it (fallback content), and the
  stream is released when the component unmounts or the feature is
  left. [WARN] (animated-backgrounds)**
- **V2-1118 — Text the user reads or types — an input value, a
  label, a button — bent, warped or distorted along a curve or
  under a pointer effect. → Functional text stays straight and
  readable; bending and warping belong to display text only.
  [WARN] (animated-backgrounds)**
- **V2-1119 — A media frame that swaps its content through loading
  or generation stages and changes size between stages, shifting
  the page. → Fix the frame's size up front (aspect ratio + width)
  and keep it through every stage. [WARN] (animated-backgrounds)**
- **V2-1120 — Tooltips in a group that each charge the full hover
  delay, so moving across a row of labelled controls stutters on
  every item. → Once one tooltip in a group has shown, its
  siblings open at once until the group goes cold again. [WARN]
  (animated-backgrounds)**

---

## Part O — Performance, SEO & forms (mechanical + agent)

These are mechanical checks on weight, fonts, metadata and the small-screen
layout. V2-191–V2-197 run by inspection or script; V2-198 needs an
agent/browser check at 375px, not a script.

- **V2-191 — image file over 300KB → compress it or use a modern format. [WARN] (V2-original)**
- **V2-192 — @font-face without font-display: swap → add font-display: swap. [WARN] (V2-original)**
- **V2-193 — page weight over 2MB (URL mode) → cut the weight. [WARN] (V2-original)**
- **V2-194 — no <title> or empty title → one descriptive title. [FAIL] (V2-original)**
- **V2-195 — no meta description → one description under 160 chars. [WARN] (V2-original)**
- **V2-196 — no OG tags (og:title, og:image) → add them. [WARN] (V2-original)**
- **V2-197 — zero or more than one <h1> → exactly one h1. [WARN] (V2-original)**
- **V2-198 — page unusable at 375px (overflow, clipped CTAs, unreadable text) → fix the 375px layout. [JUDGE — agent/browser check, not script] (V2-original)**

### 3D embeds (Spline, V2-1020–V2-1026)

Embed and wiring checks from Spline (spline.design), Avinash
supplied 2026-11-27. The wiring was proven on our own machine: two
scenes rendered in real headless Chrome with 0 console errors (proof
in `~/workspace/libs/spline/demo/`). All agent checks.

- **V2-1020 — 3D embed with no loading state or poster: a blank area
  while the runtime and scene file download. → Show a spinner or a
  poster image from the first paint until the scene reports loaded.
  [WARN] (spline; Spline's own performance checklist demands a
  loading animation or poster — no existing V2 rule covers an
  embed's loading state)**
- **V2-1021 — 3D embed with no fallback when WebGL/WebGPU is
  unavailable: the page breaks or stays blank for those users. →
  Ship a static image or a message in place of the canvas when no 3D
  backend is available. [WARN] (spline; no existing V2 rule covers a
  WebGL fallback)**
- **V2-1022 — 3D scene below the fold that loads eagerly instead of
  lazily. → Lazy-load anything below the fold (the viewer's default
  loading mode, or an IntersectionObserver gate for the runtime).
  [WARN] (spline; V2-193 covers page weight — this is the loading
  strategy, not the weight itself)**
- **V2-1023 — 3D scene that keeps rendering while off-screen, burning
  GPU and battery for nobody. → Pause or unload the scene when it
  leaves the viewport. [WARN] (spline; V2-162 covers looping motion
  — this is off-screen rendering waste, not the loop itself)**
- **V2-1024 — Spline credit badge hidden with CSS or JS, or a
  watermark removed from a free-plan export. → Keep the credit
  visible; removing it is a licence breach, not a style choice.
  [FAIL] (spline; Spline's docs forbid hiding the badge — no
  existing V2 rule covers attribution)**
- **V2-1025 — Two 3D scenes on one page mixing renderers (one WebGL,
  one WebGPU). → One rendering backend per page. [WARN] (spline;
  Spline's own checklist — no existing V2 rule covers it)**
- **V2-1026 — 3D embed element with no size (no width/height or CSS):
  the element collapses before the scene loads. → Give the embed a
  size up front. [WARN] (spline; Spline's own checklist — no
  existing V2 rule covers an unsized embed)**
- **V2-992 — A full animation runtime loaded for a single small effect
  (one button, one card). → If only one effect needs motion, write it
  in plain CSS; a runtime earns its weight only when several surfaces
  use it. [WARN] (component-lib; Part O performance — V2-193 covers
  page weight, this is the runtime-for-one-effect case)**


### WebGL, image weight & CSS health (taste-skill V2-1094–V2-1096;
design-extract V2-1106)

- **V2-1094 — More than four live WebGL contexts on a page at
  once. → One effect, at most four live contexts in total; still
  grounds are drawn once as pictures and their contexts freed.
  [FAIL] (taste-skill)**
- **V2-1095 — An image served at more than 2.2 times its shown
  width, or a photograph upscaled (natural size under 0.75 times
  shown). → Serve at 2x the shown width at most; never upscale.
  [WARN] (taste-skill)**
- **V2-1096 — All images on the page total over 2400 KiB. → Hero
  under 400 KiB, every other photograph under 250 KiB, images total
  under 2400 KiB. [WARN] (taste-skill)**
- **V2-1106 — The stylesheet leans on `!important` or ever-rising
  specificity to win its own fights: `!important` scattered
  through the file, or selectors that keep growing to outrank each
  other. → Flatten the selectors; `!important` is for utilities
  and third-party overrides only, never for the page's own styles.
  [WARN] (design-extract)**


### Rendered visuals, targets, tokens & drift (taste-skill
V2-1097–V2-1098; design-extract V2-1107–V2-1110)

- **V2-1097 — A visual slot renders empty at any of 1440, 1024,
  768 or 390: a blank canvas, a photograph never loaded, a failed
  effect with no still fallback, a half-drawn picture. → Every
  visual draws at every width; a refused effect shows its still
  fallback. [FAIL] (taste-skill)**
- **V2-1098 — A link or control outside running text is under 44px
  tall, or sits under 8px from another target. → Every link and
  control outside running text 44px tall; 8px clear of the next
  target. [WARN] (taste-skill)**
- **V2-1107 — A token used on only one page that duplicates a
  site-wide token: the same colour, size or radius twice, once
  site-wide and once page-local, differing by a rounding error. →
  Consolidate on the site-wide token; a page-local token earns its
  place only by being visibly different. [WARN] (design-extract)**
- **V2-1108 — The rendered page has drifted from its approved
  token set or brand doc: a colour, font, radius or spacing value
  on the live page that matches neither. → Bring the page back to
  the tokens, or update the tokens and say why. [FAIL]
  (design-extract)**
- **V2-1109 — A rebuild or clone of a reference page with no
  measured fidelity score, or a score below the bar with the top
  correction items still unaddressed. → Measure it (visual
  pixel-diff plus motion fidelity), fix the highest-ranked
  corrections first, and re-run until it clears the bar. [JUDGE]
  (design-extract)**
- **V2-1110 — Motion the stylesheet declares but the live page
  never plays: entrances, transitions or scroll effects that exist
  in CSS and never run on load, scroll or hover in the real
  browser. → Either the motion is dead code, remove it, or wire
  the trigger so it actually plays. [WARN] (design-extract)**

---

## Part P — Rendered checks (deep scan only)

These checks run in the rendered page (real Chromium + axe-core), not
on source text. V2-953 is a catch-all on purpose: axe-core adds rules
over time, and V2 never silently drops a WCAG failure it cannot name.
If a V2 rule is later written for one of these failures, the mapping
in `scripts/deep-scan.mjs` (AXE_MAP) moves it off V2-953.

- **V2-953 — The rendered page fails an axe-core WCAG check that has
  no matching V2 rule (for example duplicate ids, invalid ARIA,
  broken list structure, unnamed frames). → Fix the flagged issue, or
  map it to a V2 rule if one fits. The axe rule id is cited with the
  finding. [FAIL] (axe-core, WCAG 2.2)**
- **V2-954 — A tap target renders under 24x24 CSS px in the browser
  (a button, a non-inline link, or a control with role button). →
  Make the target at least 24px on each side (44px where touch is
  the primary input). Inline text links are excepted, as WCAG
  excepts them. [FAIL] (WCAG 2.2 SC 2.5.8 Target Size Minimum;
  ui-ux-pro-max 44px baseline)**
- **V2-1195 — The page does not load clean: a console error, an
  uncaught page error, or a failed request (a file the page asked
  for and did not get — a script, a stylesheet, a font, an image).
  → Fix the error and the failed files so the page loads with zero
  console errors and zero failed requests. A page that throws on
  load is not shippable even if every other rule passes. [FAIL]
  (deep scan §41; QA checklist)**
- **V2-1196 — A font the page declares does not load: the text
  renders in a fallback face because the font file failed or the
  @font-face rule is wrong. → Fix the font file or the @font-face
  rule so the text renders in the page font. A font that loads late
  but loads is not a failure; a font that never loads is. [FAIL]
  (deep scan §41; QA checklist)**
- **V2-1197 — A video on the page fails to load, or an autoplay video
  never starts. → A video whose file errors is broken media: fix or
  remove it. An autoplay video that stays paused after load is a
  setup problem until the agent confirms it is intentional
  (click-to-play). [FAIL on load error, WARN on stalled autoplay]
  (deep scan §41; QA checklist)**

## Part Q — AI chat interfaces (kokonut-ui)

A new family V2 had no rules for: the interface of an AI-chat product
— tool calls, thinking states, context meters, citations, voice input,
in-chat payment, typing effects, hold-to-confirm. From Kokonut UI
(MIT), Avinash supplied 2026-11-26. Written fresh in V2's own words;
a project installs the components itself. All agent checks.

- **V2-993 — AI reply that ran tools but shows no trace of the call:
  no tool name, no result, no way to inspect what happened. → Show
  the tool call and its result in the reply, collapsible but always
  inspectable. [WARN] (kokonut-ui)**
- **V2-994 — AI thinking state with no time limit, no step log and no
  cancel: a spinner that can run forever while the user waits. → A
  thinking state names the current step, shows elapsed time, and
  always offers cancel. [WARN] (kokonut-ui; V2-970 Doherty — work past
  400ms needs progress)**
- **V2-995 — Token or context meter that stays hidden until the limit
  is nearly hit. → Show the meter from the start of the conversation,
  not only when the user is about to run out. [WARN] (kokonut-ui)**
- **V2-996 — Inline citation marker that links nowhere; the number
  promises a source that does not exist. → Every citation marker opens
  its source; a marker with no destination is decoration, remove it.
  [WARN] (kokonut-ui)**
- **V2-997 — Voice-only input with no typed alternative and no
  transcript of what was heard. → Voice input always ships with a text
  field and a visible transcript of the heard words. [WARN]
  (kokonut-ui)**
- **V2-998 — Payment inside a chat that runs on one tap with no
  confirm step and no amount shown. → A payment always shows the
  amount and asks once before it runs. [WARN] (kokonut-ui)**
- **V2-999 — Typing effect that retypes the headline on every visit,
  holding the real copy hostage until the typing finishes. → The
  headline is readable immediately; a typing effect may run once,
  never on every load. [WARN] (kokonut-ui; V2-161 generic entrances)**
- **V2-1000 — Hold-to-confirm or slide-to-confirm with no visible
  progress while the user holds. → Show the hold filling as it
  happens, so the user sees the confirm building. [WARN] (kokonut-ui;
  V2-970 feedback within 100ms)**

## Part R — Vibe mapping (vibe-map)

A vibe, mood, industry or feeling in the prompt is a direction, not a
decoration. Look it up in `references/vibe-map.md` first — it maps the
words people actually type to one of the repo's own themes, with that
theme's exact palette, fonts and 60-30-10 split. Never invent a
palette for a vibe the map already covers. A vibe with no entry is a
gap to record, not a licence to guess.

- **V2-1027 — A vibe, mood, industry or feeling is given for the
  look, and the palette is picked without looking it up in
  `references/vibe-map.md`. → Look the vibe up in the map first; if
  an entry matches, use its theme and palette exactly. [WARN]
  (vibe-map)**
- **V2-1028 — A vibe-map entry covers the vibe, but the page uses a
  different palette with no reason written down. → Use the mapped
  entry, or write down why the brief pins a different palette.
  [WARN] (vibe-map)**
- **V2-1029 — No vibe-map entry covers the vibe. → Use the nearest
  entry, say which one and why, and add the missing vibe to the
  map's Requested vibes list. Never invent a palette silently.
  [JUDGE] (vibe-map)**

## Part S — Booking flows (V2-original)

A booking page sells a time slot. These checks cover the whole flow:
the form, the calendar, the confirmation, the reminder, and the way
out. A page that takes a booking and then leaves the visitor guessing
has failed, even if every pixel is clean. Avinash's clients are
coaches and clinics — this is the flow they get paid for.

- **V2-1030 — Booking form submits and shows no confirmation state;
  the visitor cannot tell if the booking worked. → After submit,
  show a confirmation with what was booked and what happens next.
  [WARN] (V2-original)**
- **V2-1031 — Calendar shows no real availability; every slot looks
  open, or none does. → Show real availability; booked slots read as
  unavailable. [WARN] (V2-original)**
- **V2-1032 — No reminder goes out before the appointment. → Send a
  reminder 24 hours and 1 hour before, on the channel the visitor
  chose. [WARN] (V2-original)**
- **V2-1033 — No way to cancel or reschedule from the confirmation.
  → Every booking carries cancel and reschedule in the confirmation
  itself. [WARN] (V2-original)**
- **V2-1034 — The same information is asked twice or more across the
  form, the calendar and the confirmation. → Ask once and carry it
  through the whole flow. [WARN] (V2-original)**
- **V2-1035 — The booking page shows no timezone; the coach and the
  visitor can read the same time differently. → Show the time in the
  visitor's timezone and name the business timezone beside it.
  [WARN] (V2-original)**
- **V2-1036 — Two visitors can take the same slot; nothing locks it
  while one person is booking. → Lock the slot while a booking is in
  progress and release it if the booking is abandoned. [FAIL]
  (V2-original)**
- **V2-1037 — No-show, late or cancellation policy is stated only
  after the booking. → State the policy before the confirm button,
  in plain words. [WARN] (V2-original)**

## Part T — Dashboard truth (V2-1123–V2-1127)

A dashboard owes the visitor numbers that are really there, states
that read true, and figures that are recorded, not derived. These five
come from the RM Dental Studio dashboard test (PENDING-CHANGES §23):
the v6 build fetched numbers the visitor could not reach, showed a
no-show in grey, printed workflow-health numbers as if measured, and
displayed pipeline figures from a per-lead formula nobody pinned.
Mechanical checks: V2-1123–V2-1127 run in `scripts/check.mjs`;
V2-1126's check catches a displayed pipeline figure and a revenue
figure derived in page script — a hardcoded invented figure with no
derivation trace still needs the agent's eye.

- **V2-1123 — Dashboard numbers fetched from localhost or any host
  the visitor cannot reach, or shown as "—" placeholders until
  JavaScript runs. → Render the numbers into the HTML itself; a
  same-origin data file the page re-reads at runtime is fine, and
  the baked HTML stays the no-JS fallback. If the data cannot load,
  show a real error state, never a dash. [FAIL] (dashboard)**
- **V2-1124 — A missed, late or no-show state shown in grey (or with
  no red/amber signal) on a care dashboard. → Red or amber; a missed
  visit is an absence that needs action now — grey hides it, and the
  one green does every signal. [FAIL] (dashboard)**
- **V2-1125 — Workflow-health numbers shown with no source — a
  success rate, an execution count, an average time presented as if
  measured. → Label them demo display values or omit them; never
  present them as measured. [FAIL] (dashboard)**
- **V2-1126 — A pipeline or revenue figure computed from a per-lead
  formula the brief did not pin. → Do not display it. A figure the
  brief pinned (the consult value, booked × consult value) may be
  shown as recorded; anything else derived from a per-lead
  multiplier stays out. [FAIL] (dashboard)**
- **V2-1127 — A dashboard nav item that lands nowhere — a link with
  no section, no scroll target, no scrollspy. → Every nav item needs
  a section it lands on, with scroll and scrollspy. [FAIL]
  (dashboard)**

## Part U — Motion tokens & mobile truth (design-engineering ruleset, V2-1128–V2-1137)

Ten motion and mobile values from the design-engineering ruleset
(a design engineer's ten motion and mobile values), written fresh
in V2's own words; the exact numbers are the source's. They sit beside the ux-motion
principles in Part G2: where the two disagree, the note in the rule
says which one wins and why. Mechanical checks: V2-1128–V2-1137 run
in `scripts/check.mjs`; the agent still judges which actions are
done 100+ times a day (V2-1132), the long names, huge counts and
one-letter names (V2-1135), and whether a button has :active
feedback at all (V2-1131).

- **V2-1128 — An element animating from scale(0) — it pops in from
  an invisible point. → Start at scale(0.9–0.97) with opacity: 0.
  Chart bars, funnel fills and progress bars drawing from scaleX(0)
  are content drawing, not a pop, and keep their zero start.
  [FAIL] (design-eng)**
- **V2-1129 — Keyframes on a rapidly-triggered element — a toast, a
  toggle, a switch animating with @keyframes. → Use a transition;
  keyframes restart from the beginning when the element fires again,
  a transition retargets from where it is. See V2-971. [FAIL]
  (design-eng)**
- **V2-1130 — Hover motion — a transform, a transition or an
  animation on :hover — running on touch devices too. → Gate it
  behind @media (hover: hover) and (pointer: fine). An instant
  opacity or colour change is a state, not motion, and needs no
  gate. [FAIL] (design-eng)**
- **V2-1131 — A button whose :active press is missing or wrong — no
  feedback, a scale that is not 0.97, a duration outside 100–160ms.
  → Press to scale(0.97) over 100–160ms. Where the brief pins the
  V2-955 squash (scaleX 1.1/scaleY 0.9, 80–150ms), that press is
  kept instead — the two are alternatives, never mixed on one
  button. [FAIL] (design-eng)**
- **V2-1132 — Animation on a keyboard action or an action done 100+
  times a day — a keypress, a shortcut, a command palette that plays
  a flourish every time. → Never animate it; frequent actions appear
  instantly. Extends V2-974. [FAIL] (design-eng)**
- **V2-1133 — A swipe or sheet dismissed by a distance threshold —
  dragged past N pixels and it goes. → Dismiss by velocity (over
  about 0.11), not distance; a slow long drag stays, a fast short
  flick goes. [FAIL] (design-eng)**
- **V2-1134 — A parent entrance and a child stagger together — a
  container fading in while its children cascade in. → One entrance
  per container: the parent enters or the children stagger, never
  both. See V2-161 (one entrance on the page) and V2-957 (stagger
  timing). [FAIL] (design-eng)**
- **V2-1135 — A data table or list shipped without a worst-case
  check — long names, empty lists, huge counts, one-letter names
  never tried. → Try all four before shipping; an empty list gets an
  empty state ("No leads yet"), not a blank table. [FAIL]
  (design-eng)**
- **V2-1136 — A mobile input that zooms the page on focus — an input
  under 16px — or a viewport that forbids zoom. → Inputs at 16px or
  more; never user-scalable=no or maximum-scale=1. [FAIL]
  (design-eng)**
- **V2-1137 — Ease-in on entering or state-change motion, or easing
  tokens that drift from the pinned values. → Use the exact tokens:
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1); --ease-in-out:
  cubic-bezier(0.77, 0, 0.175, 1); --ease-drawer: cubic-bezier(0.32,
  0.72, 0, 1). Never ease-in on UI entries; exits keep the ease-in
  V2-959 and V2-972 pin. [FAIL] (design-eng)**

## Part V — Store & landing truth (NovaTrend test, V2-1138–V2-1145)

Eight rules from the NovaTrend one-shot solo test (§28, 2026-11-30):
one `v2 generate` run, zero hand-edits, a premium eCommerce
homepage — and the page shipped 7 blocks against a brief of 18
sections, 11 placeholder brackets, 0× #FF6B35, 0 images, no cart,
no filters, no countdown, no mobile nav, while V2 scored itself
98/100 "ship it". The first-impressions gate scored 0/6 on that
page, and the landing branch had never called the gate at all.
Mechanical checks: V2-1138–V2-1142 run in `scripts/check.mjs`;
V2-1143–V2-1145 are generator rules — their checks are the landing
gate and the generate tests, because they are about what the
generator builds, not what a scan can see in a finished file. The
agent still judges whether a bracket is a placeholder the user must
fill (V2-1141) and whether a section set matches the brief
(V2-1145).

- **V2-1138 — Interactive elements with no :focus-visible style —
  a link, button, input or select a keyboard user cannot see. →
  Add :focus-visible (Floor 26a). [FAIL] (NovaTrend)**
- **V2-1139 — No overflow-x: clip on html/body — a page that can
  scroll sideways. → Add it; never hidden, never 100vw (the Floor
  34). [FAIL] (NovaTrend)**
- **V2-1140 — Navigation hidden on mobile with no replacement — the
  nav is display:none under 720px and nothing takes its place. →
  Every page keeps a working nav under 720px: a hamburger button
  (aria-expanded) that opens it. [FAIL] (NovaTrend)**
- **V2-1141 — A store product card without a real image, a real
  name or a real price — a missing photo, an empty src, a bracketed
  name, no price. → Every product renders its own photo, its name
  and its price. A price is never invented: a product without one
  stops the build (V2-142). [FAIL] (NovaTrend)**
- **V2-1142 — A countdown with no live timer — a flash-sale
  countdown that shows a static time. → A countdown counts to a
  real end date (data-ends + a ticking script), never a static
  display. [FAIL] (NovaTrend)**
- **V2-1143 — A landing page that prints "ship it" without passing
  its first-impressions gate. → The gate runs in landing mode after
  `v2 check`, and a FAIL item fails the build. The gate is
  dashboard-only no longer: the NovaTrend page scored 0/6 while
  its own check called it "ship it", because the landing branch
  never called the gate. [FAIL] (NovaTrend, generator rule — check:
  the landing gate + generate tests)**
- **V2-1144 — A --palette colour not rendered verbatim — the user
  pins three exact hex colours and the page re-decides one of them.
  → The three hexes go into :root exactly as given (V2-1064). The
  flag is mutually exclusive with --combo/--color: a page takes one
  colour source. [FAIL] (NovaTrend, generator rule — check:
  generate tests)**
- **V2-1145 — An eCommerce page built on the 7-block services
  scaffold — header, hero, value, features, proof, CTA, footer —
  for a brief that asked for a store. → A store page contains the
  store section set (announcement, store header with cart, hero
  with a featured product, trust bar, categories, shop-all grid
  with filters / sort / search, new arrivals, best sellers,
  trending, flash sale with a live countdown, featured collections,
  brand story, testimonials, newsletter, FAQ, final CTA, premium
  footer). Sections that need data the user did not supply are
  omitted and named out loud — nothing is invented, nothing is
  faked with placeholders. [FAIL] (NovaTrend, generator rule —
  check: generate tests)**

## Part W — Vibe truth & asset fit (NO-GENERIC directive, V2-1146–V2-1159)

Fourteen rules from Avinash's NO-GENERIC directive + ASSETS FIT
RIGHT + REFERENCES FIRST (2026-11-30, §32): never a general/basic design, colour, or
font that is used almost everywhere; font, design, nav bar and hero
are all vibe-driven; first-scroll animation/motion is required work
(three.js, GSAP, Lenis, Motion were included for exactly that); and
a supplied image must fit in the right place. Baseline measured
before wiring: 3 of 27 vibe entries pinned no fonts at all
(premium-boutique, bold-youth-drop, calm-wellness-spa) and silently
fell back to the Anton/Inter repo defaults; Inter was the body font
of 3 entries and the display font of 2 more; Barlow Condensed was
the display of 3 and Barlow the body of 3; nav and hero were one
fixed treatment for every vibe; 0 of 27 entries named a motion
source; Lenis was vendored for dashboards only (landing/store got
CSS smooth scroll); GSAP, Motion and three.js were not wired into
any output; product/featured/collection images carried hardcoded
600×600 / 800×800 / 600×400 dimensions that stretch any non-square
photo. Motion follows the design (Avinash, 2026-11-30): the recipe
is chosen to suit the design/reference, never motion for motion's
sake — the mandatory part is that suitable first-scroll motion
exists; the kind and amount follow the design.

- **V2-1146 — No silent font default: a vibe entry with no display
  or body font falls back to the Anton/Inter repo defaults, and the
  output only notes it in a CSS comment. → Every entry pins its own
  display + body fonts; a generate with an entry missing either
  exits 2 naming the entry and the missing face. Anton/Inter are
  never a fallback and are pinned nowhere. [FAIL] (Avinash,
  NO-GENERIC §32 — check: check.mjs on the repo-default comment +
  generate tests)**
- **V2-1147 — One font does the body work of entry after entry
  (Inter was the body of 3 entries and the display of 2; Barlow
  Condensed the display of 3, Barlow the body of 3). → No family is
  the body font of more than 2 vibe entries, and none is the display
  font of more than 2; Anton/Inter are pinned nowhere. [FAIL]
  (Avinash, NO-GENERIC §32 — check: vibe-map audit in
  vibe.test.mjs)**
- **V2-1148 — One fixed nav for every vibe: the same brand + three
  links + toggle, whatever the vibe. → Nav is a vibe-driven variant
  — edge (brand left, links right), centered (brand and links
  centred), or minimal (wordmark + one action, links behind the
  menu) — keyed to the entry's `nav` field and marked `data-nav` on
  the header. [FAIL] (Avinash, NO-GENERIC §32 — check: generate
  tests + landing gate item 1)**
- **V2-1149 — One fixed hero for every vibe: the same headline +
  lede + button, whatever the vibe. → Hero is a vibe-driven variant
  — standard (left-aligned), centered, split (copy + media), or
  editorial (oversized display type) — keyed to the entry's `hero`
  field and marked `data-hero` on the section. A split hero needs a
  real media asset (theme photo, featured product, or --assets hero);
  without one the build exits 2 instead of faking it. [FAIL]
  (Avinash, NO-GENERIC §32 — check: generate tests + landing gate
  item 5)**
- **V2-1150 — First scroll does nothing: below-fold sections arrive
  still (V2-161 as written in §27). → Every generated landing/store
  page carries suitable first-scroll motion — a hero entrance AND
  first-scroll reveals in the manner the design calls for: one reveal
  per below-fold section, the same 350ms ux-motion curve, no stagger,
  no heading-level entrance. Motion follows the design (Avinash,
  2026-11-30): the recipe — which lib, which entrance manner — is
  chosen to suit the design/reference, never motion for motion's
  sake, never a forced effect that fights the design. The mandatory
  part is that suitable first-scroll motion exists; the kind and
  amount follow the design. V2-161 is reworded to admit this (one
  load entrance + one scroll reveal per section). [FAIL] (Avinash,
  NO-GENERIC §32 — check: landing gate item 3 + generate tests)**
- **V2-1151 — A page claims a motion lib that is not in the output
  (Lenis/GSAP/Motion/three.js named in a comment or plan but no
  script shipped). → A generated page claims a motion lib only if
  the lib's script is in the output; the vibe entry's `motion`
  field names the lib (lenis, lenis+gsap, lenis+motion,
  lenis+three); a lib that cannot be vendored is a named fallback in
  the build output, never a silent claim. [FAIL] (Avinash,
  NO-GENERIC §32 — check: generate tests)**
- **V2-1152 — Smooth scroll is dashboard-only: landing/store pages
  get CSS smooth scroll while the dashboard gets Lenis. → Lenis
  smooth scroll is wired into every generated page (landing, store,
  dashboard); when Lenis cannot be vendored (no local copy, no
  network) the page falls back to native smooth scroll with a
  `no-lenis` class and the build names the omission. [FAIL]
  (Avinash, NO-GENERIC §32 — check: generate tests)**
- **V2-1153 — A supplied image lands in the wrong place: a hero
  photo in a card, a product photo as a background, an image in a
  section it does not belong to. → A supplied image goes to its
  declared section and role — hero image → hero, product image →
  product card, collection image → collection tile, section image →
  its section. [FAIL] (Avinash, ASSETS FIT RIGHT §32 — check:
  generate tests)**
- **V2-1154 — A stretched image: width/height attributes that do
  not match the file (product cards hardcoded 600×600, featured
  800×800, collections 600×400), or a sized box with no object-fit.
  → Aspect ratio is preserved: every image carries its natural
  width/height (or an aspect-ratio box) and object-fit; a box sized
  in both dimensions without object-fit, or dimensions that distort
  the file, fails. [FAIL] (Avinash, ASSETS FIT RIGHT §32 — check:
  check.mjs + generate tests)**
- **V2-1155 — A supplied image replaced by a placeholder: a
  bracketed `[Your image here]` or a placeholder src where a real
  asset was supplied, or an <img> with an empty/missing src. → No
  placeholder where an asset was supplied; no empty image source,
  ever. [FAIL] (Avinash, ASSETS FIT RIGHT §32 — check: check.mjs +
  generate tests)**
- **V2-1156 — A missing supplied image fails silently: an empty slot
  where the file was not found, with nothing said. → A missing
  supplied image file stops the build (exit 2) naming the file — or
  the omission is named out loud in the build output. Never a
  silent empty slot. [FAIL] (Avinash, ASSETS FIT RIGHT §32 — check:
  generate tests; products already do this via loadProducts)**
- **V2-1157 — A supplied asset the output never uses: the file was
  copied but no <img> references it, or an <img> points at a file
  that was never copied. → Every supplied asset file (--products,
  --assets) is referenced by the generated output; every
  supplied-asset <img> src resolves to a file the build copied. (The
  theme's reference photo is the one exception: it is linked by
  relative path for og:image, not copied.) [FAIL] (Avinash, ASSETS
  FIT RIGHT §32 — check: generate tests)**
- **V2-1158 — Reference precedence: a named reference exists for the
  brief/vibe (a design he gave, a screenshot, a dashboard, a
  gallery — e.g. the SaaS dashboard), but the generate used the
  vibe defaults anyway. → The reference's tokens, layout, motion
  and fonts come FIRST; vibe defaults fill only gaps the reference
  does not cover. A reference is applied, never merely stored. When
  a reference is named (--reference), the output's palette and fonts
  are the reference's recorded tokens, and the build names the
  reference and the gaps that fell back to vibe defaults. Where the
  registry records a layout mapping for the reference
  (`layoutAppliesAs`), the layout leads too — the reference's layout
  variant replaces the pattern on that part, references first; where
  no mapping is recorded, the layout stays a named gap, never a
  guessed variant (§41). [FAIL]
  (Avinash, REFERENCES FIRST §32 — check: check.mjs on the
  reference's recorded tokens + generate tests)**
- **V2-1159 — A named reference the build cannot account for: the
  generate names a reference id the registry does not know, or the
  output names a reference but never says which gaps fell back to
  vibe defaults. → An unknown reference id stops the build (exit 2)
  naming the known ids; a generate that follows a reference prints
  which reference it followed and which gaps fell back to vibe
  defaults, and the output carries the reference id. [FAIL]
  (Avinash, REFERENCES FIRST §32 — check: check.mjs + generate
  tests)**

## Part X — Pattern-library industry patterns (§33, V2-1160–V2-1166)

The pattern library (`staging/references/industry-patterns.json`,
with the per-part tables in `staging/references/patterns-*.md`)
records landing, hero, navigation, footer and CTA patterns per industry,
harvested from the library's category galleries. A generate for an industry
follows the recorded patterns for that industry and names them; where the
library has nothing for an industry+part, the vibe defaults fill it and
the build says so. The recorded patterns are search-snippet-only or
third-party-sheet sourced — every one is visual-unverified (a
live-browser pass is still needed) — and a pattern never overrides the
vibe defaults silently.

- **V2-1160 — Industry lookup: `--industry <name>` resolves against
  the industry-patterns index by id or alias; an unknown industry
  stops the build (exit 2) naming the known ids. `--industry` is for
  landing/store pages — with `--dashboard` it exits 2. [FAIL]
  (Avinash, §33 — check: generate tests + `v2 patterns`)**
- **V2-1161 — Brief-detected industry: with no `--industry`, the vibe
  entry's industry maps to the index by an exact match on the index's
  `vibe_industries` list; no match falls back to vibe defaults and
  the build says so out loud. [FAIL] (Avinash, §33 — check: generate
  tests)**
- **V2-1162 — Pattern naming: the build prints and embeds a Patterns
  line naming, for each of the five parts, the pattern id
  followed (or "none recorded"); a named pattern id must exist in
  the index. [FAIL] (Avinash, §33 — check: check.mjs + generate
  tests)**
- **V2-1163 — Hero/nav application: a recorded hero/nav pattern whose
  type is exactly an existing generator variant (hero: standard /
  centered / split / editorial; nav: edge / centered / minimal /
  sidebar / media-dropdown / floating-pill / command-palette) is
  applied to the build; any other type is a named gap ("no template
  variant yet"), never silently remapped. [FAIL] (Avinash, §33,
  extended §34 — check: generate tests)**
- **V2-1164 — Footer/CTA application: footer/CTA patterns are named
  and applied when a template variant exists for them; where no
  variant exists yet, the standard footer/CTA renders and the gap
  is named, never a wrong-industry pattern. [FAIL] (Avinash, §33,
  reworded §34 — check: generate tests)**
- **V2-1165 — `v2 patterns` lookup: `v2 patterns [--industry
  <name>]` lists that industry's patterns (or all industries); an
  unknown industry exits 2. [FAIL] (Avinash, §33 — check: patterns
  tests)**
- **V2-1166 — Never the wrong industry's pattern: when an industry
  has no recorded pattern for a part, the build uses the vibe
  defaults for that part and says so; it never borrows another
  industry's pattern silently. [FAIL] (Avinash, §33 — check:
  generate tests)**

## Part Y — Pattern-library patterns applied (§34, V2-1167–V2-1174)

§33 recorded the patterns and named them; §34 applies them.
Every one of the five parts now has template variants built only from
the recorded design's own layout/distinct fields — structure from the
design, tokens from the page's own palette (never the source design's
colours, never its example prices, stats or percentages). A part with
no recorded pattern keeps vibe defaults and is named as a gap; a
recorded pattern with no template variant yet is a named type gap.
The Patterns line marks each part `<id> → <variant>` when applied,
`<id> (named only)` when a type gap, `none recorded` when a gap.

- **V2-1167 — Landing application: a recorded landing pattern with
  a template variant is applied to the build (full-bleed-frame,
  ribbon-dashboard, illustration-border, panel-hero,
  black-type-hero, waitlist-photo-hero); a recorded landing with no
  verifiable layout is a named gap, never a guessed template.
  [FAIL] (Avinash, §34 — check: generate tests)**
- **V2-1168 — Footer application: a recorded footer pattern with a
  template variant is applied to the build (giant-wordmark,
  newsletter-sitemap, band, landmark-band, cta-sitemap,
  giant-striped-wordmark); a recorded footer with no variant yet is
  a named gap. [FAIL] (Avinash, §34 — check: generate tests)**
- **V2-1169 — CTA application: a recorded CTA pattern with a
  template variant is applied to the build (button-pair,
  pricing-offer, modal, banner-cards, progress-card,
  approval-modal, duo-cards, terminal-hero, app-banner); a recorded
  CTA with no variant yet is a named gap. [FAIL] (Avinash, §34 —
  check: generate tests)**
- **V2-1170 — Markers agree with the Patterns line: every applied
  part carries `data-pattern="<pattern-id>"` and the variant on the
  part's own attribute (`data-landing` on body, `data-hero` on the
  hero section, `data-nav` on the header, `data-footer` on the
  footer, `data-cta` on the CTA section); the line claims no
  application the page does not render, and the page marks no
  application the line does not claim. [FAIL] (Avinash, §34 —
  check: check.mjs)**
- **V2-1171 — Never the wrong industry's pattern (applied): a
  rendered pattern id must belong to the build's industry in the
  index; a rendered pattern from another industry is a FAIL.
  [FAIL] (Avinash, §34 — check: check.mjs)**
- **V2-1172 — No copied example data: a variant renders structure
  only — never the recorded design's example prices, stats,
  percentages or copy (e.g. the recorded $24/$39/$149 tiers, the
  recorded 17% progress, the recorded $200 free credit); prices and
  stats in the page are the client's own or clearly-marked
  placeholders. [FAIL] (Avinash, §34 — check: check.mjs)**
- **V2-1173 — Unverifiable layout is a named gap: where the recorded
  layout cannot be verified from the library (no distinct structural
  recipe), the build names the pattern as a type gap and fills the
  part with vibe defaults — it never guesses a template. [FAIL]
  (Avinash, §34 — check: generate tests)**
- **V2-1174 — Variant templates use the page's own tokens: a
  variant's colours, fonts and spacing come from the page's own
  palette and theme, never from the source design's palette; the
  structure is the design's, the tokens are the page's. [FAIL]
  (Avinash, §34 — check: generate tests + dry runs)**

## Part Z — Supplements patterns applied (§36, V2-1175–V2-1181)

§34 wired the §33 main-file patterns; §36 wires the supplements
file (the 5 supplement fills + the 23 further-live-pass fills and
their 393 alternates). Same model as Part Y: structure from the
recorded design's own layout/distinct fields, tokens from the
page's own palette — never the source design's colours, never its
example prices, stats or copy. The supplements file is overlaid on
the main index at load time (V2-1180); the main file is never
edited by the overlay. Alternates are registered by id so they
apply when promoted, and change no build until then (V2-1181).

- **V2-1175 — Landing application (supplements): a recorded
  supplements landing pattern with a template variant is applied
  to the build (product-grid, product-hero, framed-photo-hero,
  phone-hero, photo-hero); a recorded landing with no verifiable
  layout is a named gap, never a guessed template. [FAIL]
  (Avinash, §36 — check: generate tests)**
- **V2-1176 — Footer application (supplements): a recorded
  supplements footer pattern with a template variant is applied to
  the build (photo-sitemap, sitemap-columns,
  giant-wordmark-newsletter); a recorded footer with no variant
  yet is a named gap. [FAIL] (Avinash, §36 — check: generate
  tests)**
- **V2-1177 — Hero application (supplements): a recorded
  supplements hero pattern with a template variant is applied to
  the build (photo-phones, photo-trio, wireframe, photo); the
  photo hero's overlay text sits on a token-driven scrim (the
  page's dominant token over a secondary-token scrim), never on a
  literal colour or a faked photo; a photo-trio renders the one
  real photo in the first panel and labelled placeholders in the
  other two — one theme photo never fakes three distinct panels.
  [FAIL] (Avinash, §36 — check: generate tests)**
- **V2-1178 — Nav application (supplements): a recorded
  supplements nav pattern with a template variant is applied to
  the build (toc, mega-menu, dual-sidebar, collapsible-sidebar);
  the mega-menu's dropdown links each carry an icon, so the first-
  impressions gate's nav-icons count holds; a recorded nav with no
  verifiable layout is a named gap. [FAIL] (Avinash, §36 —
  check: generate tests + type-map tests)**
- **V2-1179 — CTA application (supplements): a recorded
  supplements CTA pattern with a template variant is applied to
  the build (image-card, newsletter-signup); a recorded CTA with
  no verifiable layout is a named gap. [FAIL] (Avinash, §36 —
  check: generate tests)**
- **V2-1180 — Supplements overlay: the generator and the checker
  read the merged index — the main file overlaid with the
  supplements file. A supplements fill lands only on a null slot
  and never overwrites a main-file pattern; a `supp-` id is a known
  id in the checker the same way a `pat-` id is. [FAIL]
  (Avinash, §36 — check: patterns tests + check tests)**
- **V2-1181 — Alternates registry: an unassigned alternate applies
  only when promoted into a slot. Registering its id in the variant
  maps records the match and changes no build — the variant is
  consulted only for slot patterns, so an unpromoted alternate
  stays a named gap. [FAIL] (Avinash, §36 — check: patterns
  tests)**

## Not yet in the rules (pending verification)

- The design-system guideline pages named by component.gallery
  (GOV.UK, Material Design, Atlassian, Carbon, Polaris, Spectrum)
  and the resource articles it links (Balsamiq guidelines, Sara
  Soueidan on inclusive hiding, Heydon Pickering on blockquotes,
  Kitty Giraudel) are still unread. Deeper rules for Icon, Image,
  Label, Link, List, Progress indicator, Radio button, Video and
  Visually hidden may come from them.
- The appendix items in `staging/component-rules-candidates.md`
  ("Not grounded — left out on purpose": radio group with no label,
  tooltip carrying essential information, video autoplay with sound
  and no captions, progress steps with no labels, and the rest) are
  not page-grounded. Add them only from a stated source, never from
  habit.

## Part AA — UX laws + appeal (§37, V2-1182–V2-1185)

Four principles Avinash named 2026-12-01 that V2 did not have: three UX laws (Postel, Jakob, Miller) and the twelfth animation principle (appeal). Written fresh in V2's own words; the laws themselves are public knowledge, no source text is copied. Two of them have mechanical checks in `scripts/check.mjs` — the primary-nav count (V2-1184) and strict tel patterns (V2-1182) — with fixtures and tests; the other two are agent checks, listed in the deep-scan report's agent-checks section and in `references/scoring.md`. These laws are applied, not stored: the generator already emits booking-form inputs with the right types and autocomplete (V2-1182), builds navigation from recorded patterns instead of inventing it (V2-1183), and the checker enforces the nav count (V2-1184); appeal (V2-1185) is judged by the agent on every build, like identity and taste.

- **V2-1182 — Postel's law: a form that rejects input the system could safely accept — a phone number with spaces, a +91 prefix or brackets; an email with capitals or trailing whitespace; a date in a common format. → Be liberal in what you accept, conservative in what you send: accept the common variants, trim whitespace, normalise case, and reject only what is genuinely unusable — with an error that says what was expected. A `tel` input whose `pattern` only allows bare digits is the same violation in code. The generator's booking form already emits `tel`/`email`/`date` inputs with autocomplete. [WARN] (ux-laws 21)**
- **V2-1183 — Jakob's law: a page that reinvents a familiar pattern — a cart hidden somewhere unusual, a logo that does not link home, an unlabeled icon where every other site uses a word, a checkout flow in a new order. → Users spend most of their time on other sites: use the pattern they already know (logo top-left links home, cart top-right, underlines on links, standard icons with labels). The generator applies this by building navigation and flows from recorded patterns, never inventing them. Novelty is allowed only where it costs no comprehension. [JUDGE] (ux-laws 22)**
- **V2-1184 — Miller's law: an ungrouped set of more than seven items — a nav with nine links, a filter list with twelve options, a form section with no grouping. → Working memory holds about seven items, give or take two: keep any ungrouped set to seven or fewer, and chunk longer lists into named groups. The script checks the primary nav; every other set is agent-checked. [WARN] (ux-laws 23)**
- **V2-1185 — Appeal: a page that is correct on every mechanical rule but still looks assembled from defaults — no character, no pleasing proportion, nothing that makes someone want to keep looking. → Appeal is the twelfth animation principle and the sum of the rest: clear hierarchy, pleasing proportions, consistent character in type, colour and motion. A page that reads as generic fails appeal even if nothing else fails (see NO-GENERIC). [JUDGE] (ux-laws 24)**

## Part AB — Staging + pose to pose (§38, V2-1186–V2-1187)

The last two of Disney's twelve animation principles, named by Avinash 2026-12-01 the same evening the other nine were checked (seven were already rules, two were missing). Written fresh in V2's own words; the principles themselves are public knowledge, no source text is copied. Both are agent checks — a script cannot tell what the focal point should be, or whether poses were planned — listed in the deep-scan report's agent-checks section and in `references/scoring.md`. With these two, all twelve Disney principles are now named rules in V2 (squash V2-955, anticipation V2-956, staging V2-1186, pose to pose V2-1187, follow through V2-958, slow in slow out V2-959, arcs V2-960, secondary action V2-961, timing V2-962, exaggeration V2-963, solid drawing V2-964, appeal V2-1185).

- **V2-1186 — Staging the focus: a view where two things compete for the eye at once — a toast arriving while a carousel auto-advances, a modal opening while the page behind it keeps moving, a success moment firing at the same time as a banner. → Stage one idea at a time: the main action happens where the eye already is, or the eye is led there first and everything else stays still and quiet until it lands. One focal point per beat; the hero is the stage on load (see V2-161). If two things must happen, sequence them — never run them together. [JUDGE] (ux-laws 25)**
- **V2-1187 — Pose to pose: a move with no planned poses — it starts somewhere, wanders, and lands where it lands; or a UI state change animated straight-ahead, frame by frame with no defined end pose, so it overshoots or settles somewhere the layout did not plan. → Plan the key poses first (start pose, end pose, the one or two poses that carry the meaning), then fill the in-betweens; the end pose is exact, never approximate. Straight-ahead action is the alternative, not the default: use it only for fluid, unpredictable motion (smoke, water), never for UI state. A modal that opens from its trigger pose is pose-to-pose (see V2-965). [JUDGE] (ux-laws 26)**

## Part AC — Generate is a complete design, not a scaffold (§39, V2-1188–V2-1192)

Found by the RM Dental test (Avinash, 2026-12-02): `v2 generate clinic` scored 100/100 on its own text check and 6/6 on the gate, yet the rendered page was a placeholder scaffold — duplicate id, a phone-hero panel for a clinic with no app, a hero image linked back into the repo, no wireframe, and a hero that stayed blank in the deep-scan screenshots. A mechanical pass is not a finished design. These five rules close that gap: the generator must ship a wireframe with image slots, fit-check its patterns, keep ids unique, keep images local, and make reveals fail-safe. V2-1188 has a script check in `scripts/check.mjs`; V2-1189–V2-1192 are enforced at generate time and covered by `scripts/generate.test.mjs`.

- **V2-1188 — Duplicate id: a page where the same id appears on two elements — a booking section and a CTA section both id="book", so an anchor, a label or a script lands on the wrong one. → Every id is unique on the page. The generator names the CTA section id="cta", never reuses the booking id, and the checker FAILs any duplicate id at its second occurrence. [FAIL] (generate §39)**
- **V2-1189 — Phone-hero without an app: a landing panel that shows an app on a phone ("Your app, on the phone") for a business that has no app — a clinic, a practice, a service business. → A phone-hero pattern applies only when the business declares an app (--app). Without it the pattern falls back to a photo-hero with the page photo / image slot, and the build names the gap in its output. [FAIL] (generate §39)**
- **V2-1190 — Generated hero image not local to the output dir: a hero or share image whose src points back into the repo (../v2-repo/themes/...) or anywhere outside the output dir, so it breaks the moment the page is deployed alone. → The theme photo is copied into the output dir's assets/ folder and referenced as assets/<slug>.jpg; the og:image uses the same local path. If the theme has no photo, the img is omitted rather than linked out of the dir. [FAIL] (generate §39)**
- **V2-1191 — Missing wireframe for a generate output: a generated page with no wireframe file beside it — no sitemap, no structure, no image slots, so the collaborating agent has nothing to fill the placeholders from. → Every landing/store generate writes <out>-wireframe.md in the workflow order (sitemap → structure → colour → typography → animation → balance → final check), with one image slot per section: subject, size/aspect, alt text, a full generation prompt, and the --assets path it lands at. [FAIL] (generate §39)**
- **V2-1192 — Landing reveal without a failsafe: a .reveal element that stays hidden when IntersectionObserver never fires — the hero renders blank in a screenshot or a slow browser. → The landing script carries the same 3000ms failsafe as the dashboard branch: after 3000ms every .reveal gets .in. Content is visible by default, with JS off, and after the failsafe. The .in rule must beat the hiding rule on specificity — `html.js .reveal.in`, not a bare `.reveal.in` (0,2,0 loses to the hiding rule's 0,2,1, so .in can never reveal anything and the whole page stays invisible). [FAIL] (generate §39)**

## Part AD — Redesign mode: match first, then build, then re-check (§40, V2-1193–V2-1194)

Locked by Avinash 2026-12-02: the repo has two modes. CHECK MODE says what is wrong and fixes those points. REDESIGN MODE builds the new design — and it starts by matching, not by generating. A redesign that never names what it matches is a generic page with the old page's name on it. The match is printed before any HTML is written, the 7-step workflow plan prints before the build, and the slop re-check loop closes the job: check + gate inside generate, then `v2 deep`, fix, re-run until all pass.

- **V2-1193 — Redesign without a reference match first: a redesign built before the repo names what it matches — no reference from the registry, no vibe-map entry, no colour-combo match, and no match line printed before the build. → Match first: a named --reference leads; else the vibe words match a vibe-map entry and the colour words match a colour combo (or a --palette pins exact hexes). The build prints "Redesign match: ..." naming the reference/vibe/theme/palette before it writes any HTML, and layout, hero, sections and motion all follow that match. With --redesign, CHECK MODE runs on the old design first and its score + FAILs are the baseline the redesign removes. [FAIL] (generate §40)**
- **V2-1194 — No final slop re-check after generate: a generated page handed over after its own text check only — no first-impressions gate, no deep scan, no re-run after a fix. → The loop is check, then gate, then deep, then fix, then the loop again until all pass. Generate runs check + gate inside the build and exits 1 on either; the build prints the next step (`v2 deep <file>`) and the agent runs it, fixes any FAIL in the generator or the content — never a silent waiver — and re-runs generate, check, gate, deep until all pass. Anything that still looks like AI slop to a human eye is removed even if no rule fires. [FAIL] (generate §40)**

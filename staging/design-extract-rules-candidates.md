# Candidate V2 rules — design-extract extraction (2026-11-27)

Draft only. Do NOT merge by hand without reading the overlap note on
each rule. IDs are left as `V2-TBD` on purpose — the parent assigns
numbers at merge time (new rules start at V2-1065). Source for every
rule is the extraction in
`staging/references/design-extract-extraction.md` (Manavarya09/
design-extract, `designlang` v13.4.1, MIT); all wording is fresh,
nothing is copied from the repo. Severities follow the rules file:
FAIL is a ship-blocker, WARN is fix-unless-the-brief-pins-it,
JUDGE needs a human eye.

Total: 12 candidates. Placement: Part A ×1, Part B ×1, Part C ×1,
Part D ×2, Part E ×2, Part O ×1, Part P ×4. The four Part P rules
need a rendered run (deep-scan or the design-extract CLI) — they
cannot run on source text alone.

---

## Part A — Identity

- **V2-TBD — The page sits near the middle on every measured axis
  against a corpus of real design systems: no axis where it is an
  outlier, no feature that makes it look the way it does. → Move
  one axis on purpose — colour, type, space, shape or motion —
  until the page has a position it can be recognised by. [JUDGE]
  (design-extract; measured with `designlang dna <url>` against a
  corpus built with `dna-corpus`. Needs the corpus; without one
  the rule cannot run. V2-001 covers falling into a named AI
  cluster — this is the quieter failure of being average on every
  axis at once)**

## Part B — Color & surface

- **V2-TBD — A wide-gamut colour (`display-p3`, `rec2020`, or an
  oklch/oklab value outside the sRGB gamut) with no sRGB fallback,
  so most screens clip it to a different colour than the one the
  designer picked. → Give every wide-gamut colour an sRGB fallback
  the page is designed around, and treat the gamut as an
  enhancement, not the source of truth. [WARN] (design-extract;
  its wide-gamut extractor catalogues oklch, display-p3 and
  rec2020 use. V2-013 and V2-016 mention OKLCH, but no V2 rule
  covers a gamut with no fallback)**

## Part C — Typography

- **V2-TBD — Only a default typeface: every text style uses Inter
  or the system font stack, with no type of its own. → Pick one
  display face and one body face that belong to this page; a
  default face is a placeholder, not a voice. [WARN]
  (design-extract; its `default-face-only` tell. No V2 rule covers
  it — V2-043 caps families at three, which is the opposite
  failure)**

## Part D — Layout & spacing

- **V2-TBD — Nearly all text centred, section after section (70%
  or more of text area centred). → Centre the hero and the closing
  call, left-align the reading copy; centred text is a moment,
  not a layout system. [WARN] (design-extract; its
  `centered-everything` tell, measured as centred-text share. No
  V2 rule measures centred share — V2-075 and V2-081 mention
  centring only as a fix)**

- **V2-TBD — A z-index war: values over 9999, or many distinct
  z-index values crowded into a narrow range, with no z scale
  written down. → One z scale, stated as a rule (base, dropdown,
  overlay, modal, toast); nothing above it, nothing invented
  mid-file. [WARN] (design-extract; its z-index extractor flags
  values over 9999 and crowded ranges. No V2 rule covers
  z-index)**

## Part E — Components & chrome

- **V2-TBD — One radius on everything: a single radius value on
  80% or more of the rounded elements (6–24px), on buttons, cards
  and inputs alike, regardless of hierarchy. → A radius scale by
  size — small controls tighter, large surfaces looser — stated as
  a rule and followed. [WARN] (design-extract; its
  `uniform-radius` tell. V2-127 covers the opposite failure,
  mixed radii with no rule; V2-105 covers every element a pill.
  Neither covers one radius everywhere)**

- **V2-TBD — The same component in three or more visual recipes
  that share no tokens: three button styles, three card styles,
  three input styles, each invented on its own page. → One recipe
  per component, with size and state as variants of it, never a
  fresh recipe. [WARN] (design-extract; its component-anatomy
  extractor emits variant-by-size-by-state matrices, which is
  where the sprawl shows. V2-107 covers this for filled-primary
  buttons only — this generalises it to any component)**

## Part O — Performance, SEO & forms

- **V2-TBD — The stylesheet leans on `!important` or ever-rising
  specificity to win its own fights: `!important` scattered
  through the file, or selectors that keep growing to outrank each
  other. → Flatten the selectors; `!important` is for utilities
  and third-party overrides only, never for the page's own
  styles. [WARN] (design-extract; its CSS-health extractor
  measures specificity, `!important`, unused CSS and keyframes.
  No V2 rule covers it — the word "important" in V2 only appears
  in the alert rule V2-603. Mechanical; check.mjs could run it on
  source text)**

## Part P — Rendered checks (deep scan only)

- **V2-TBD — A token used on only one page that duplicates a
  site-wide token: the same colour, size or radius twice, once
  site-wide and once page-local, differing by a rounding error. →
  Consolidate on the site-wide token; a page-local token earns its
  place only by being visibly different. [WARN] (design-extract;
  its `site` command elects tokens by coverage — site-wide vs
  section vs page-local — and merges near-identical colours in
  OKLCH. No V2 rule covers multi-page token consistency; V2
  checks one page at a time)**

- **V2-TBD — The rendered page has drifted from its approved token
  set or brand doc: a colour, font, radius or spacing value on the
  live page that matches neither. → Bring the page back to the
  tokens, or update the tokens and say why. [FAIL]
  (design-extract; `verify-ui` and `drift` exit non-zero on drift.
  Only applies when an approved token set or brand doc exists.
  V2-027 fails literals outside the token block — this is the
  same family, measured on the rendered page instead of the
  source)**

- **V2-TBD — A rebuild or clone of a reference page with no
  measured fidelity score, or a score below the bar with the top
  correction items still unaddressed. → Measure it (visual
  pixel-diff plus motion fidelity), fix the highest-ranked
  corrections first, and re-run until it clears the bar. [JUDGE]
  (design-extract; `fidelity` returns one 0–100 score plus a
  ranked correction plan. Only applies when the brief is a clone
  or rebuild — a page that is not a clone has no fidelity to
  measure)**

- **V2-TBD — Motion the stylesheet declares but the live page
  never plays: entrances, transitions or scroll effects that
  exist in CSS and never run on load, scroll or hover in the real
  browser. → Either the motion is dead code, remove it, or wire
  the trigger so it actually plays. [WARN] (design-extract; its
  `--motion-runtime` read of `document.getAnimations()` is what
  separates declared motion from played motion. V2's motion
  rules read declared CSS; deep-scan does not probe runtime
  motion)**

---

## Left out

### Dropped duplicates (checked against detection-rules-v1.md)

- `indigo-gradient` tell — dropped. V2-010 (purple-to-blue /
  purple-to-pink / cyan-on-dark gradient) and V2-020 (generic
  gradients as "the visual") cover it.
- `hero-three-cards` tell — dropped. V2-086 (the AI template:
  hero, three features, call to action, footer) covers it; V2-101
  (three equal columns of icon-above-heading tiles) and V2-103
  (three icon cards in a row as the feature section) cover the
  same shape from the component side.
- `glow-shadows` tell — dropped. V2-012 (coloured glow, halo,
  zero-offset coloured glow shadow) covers it, and glow is banned
  outright by the RAW-DESIGN-FIRST rule.
- `left-border-accent` tell — dropped. V2-106 (a bar down one side
  of a rounded box; coloured left borders as the only accent)
  covers it exactly.
- `emoji-icons` tell — dropped. V2-111 (emoji standing in for an
  icon) covers it.
- `default-palette` tell — dropped. V2-016 (a framework's default
  palette — Tailwind indigo-500, violet-600, slate-900 — used as a
  token or utility) covers it.
- `stock-copy` tell — dropped. V2-140 (headline that fits any
  product) and V2-141 (hype words: supercharge, seamless, unlock,
  revolutionize, empower, elevate, unleash, next-generation)
  cover it.
- Dark-mode pair / mechanical inversion — dropped. V2-028 (dark
  mode made by mechanically inverting the light theme) covers it.
- Icon-style mixing (outline + filled + duotone on one page) —
  dropped. V2-111 (two icon libraries on one page → one icon
  library) covers the substance; style mixing inside one library
  is the same failure at a smaller scale.
- Pressed / active state missing — dropped. V2-129 (states
  missing: hover, disabled, loading, error, empty, success) and
  V2-617 (button with no distinct disabled, hover and focus
  styles) cover the state family; a missing pressed state is
  inside it.
- CTA-verb inventory (inconsistent call-to-action verbs) —
  dropped. V2-128 (one label per intent: "Get started", "Start
  now", "Begin" for the same action → one phrasing, everywhere)
  covers it.
- Contrast / accessibility remediation palette — dropped.
  V2-025 (text, icon, focus ring or field edge under contrast
  threshold) and deep-scan's axe mapping cover the check; the
  remediation palette is a fix aid, not a rule.
- Font loading / `@font-face` source — dropped. V2-192
  (`@font-face` without `font-display: swap`) covers the
  checkable part; detecting the font's host is method, not a rule.
- SEO extraction (title, meta description, OG tags) — dropped.
  V2-194, V2-195, V2-196 cover all three.
- Page weight / LCP — dropped. V2-193 (page weight over 2MB) and
  V2-187 (image sizes, lazy loading below the fold, LCP priority)
  cover them.
- Gradient classification — dropped. V2-010 and V2-020 cover
  gradients as a design failure; classifying the type is method.
- Token / DTCG export — dropped. V2-027 (a colour or
  `font-family` literal outside the token block) covers token
  discipline; emitting DTCG files is a format, not a rule.
- Page intent / section roles — dropped. V2-087 (one idea per
  first screen; cards, stat grids or icon stacks in the first
  viewport when they are not the concept) covers the substance of
  a page whose sections do not add up to one job.
- Hover / focus capture — dropped. V2-129, V2-130 and deep-scan's
  hover probe already do this on the rendered page.

### Ideas skipped (not duplicates, but not taken)

- Remix, theme-swap, pair, battle, brand book, pack, studio and
  clone generation: builder features that restyle or rebuild a
  design. Useful on call when Avinash wants a variant or a
  starter, but none of them is a detection rule.
- The 7-category `score` / grade report card / SVG badge: a
  presentation of a score, not a rule. V2 has its own scoring
  proposal.
- Four-breakpoint responsive mapping: method, not a rule.
  V2-198 (page unusable at 375px) is the checkable form of it.
- Unused CSS on its own: no V2 rule covers it, but dead CSS is
  not a visual tell and its symptom (weight) is covered by
  V2-193. Skipped rather than inventing a rule for a smell the
  eye cannot see.
- `watch` / `history` / `sync` (monitoring a site for design
  changes over time): process conveniences. The check itself is
  the drift rule above; the schedule adds no new rule.
- `visual-diff` (staging vs production pixel-diff): same family
  as the drift rule; no separate rule needed.
- `lint` on a token file: same family as V2-027 plus the drift
  rule; no separate rule needed.
- Stack fingerprinting (framework / Tailwind / analytics
  detection): inventory, not a design judgement.
- `dna-corpus` building on its own: method note under the Part A
  candidate, not a rule.

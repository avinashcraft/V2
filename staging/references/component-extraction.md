# Animated component library extraction (2026-11-27)

Avinash sent the animated component library site (see SOURCES.md §5) and said: take everything
useful from this one too. This file is the extraction. It follows the
same shape as the five-library extraction
(`staging/references/free-libs-extraction.md`).

## What it is

A React + Tailwind CSS + Motion component library for landing pages:
118+ free components, built to be copied into your own project with
the shadcn CLI (`npx shadcn@latest add @aceternity/<name>`) or an
agent with MCP. The signature is visual drama: spotlight beams,
aurora washes, 3D tilt cards, beams, globes, text that types or
generates itself, scroll-linked 3D heroes. The full catalog (all 114
free components, one line each) lives in
`~/workspace/libs/aceternity-ui/CATALOG.md`; the fetched code lives in
`~/workspace/libs/aceternity-ui/registry/` (114 registry JSONs, 117
source files, smoke test 10/10 PASS).

## License: proprietary — NOT MIT, NOT open source

Verified firsthand at https://ui.aceternity.com/licence on 2026-11-27.
This is the one library of the six where the license changes what we
may do with the code:

- **Permitted:** create unlimited end products for yourself or your
  clients (websites, web apps, commercial work); sell or distribute
  those end products; modify the components.
- **Prohibited:** re-distribute the Item as source files (regardless
  of modifications); sell/resell/distribute the Item or derivative
  works on any marketplace; create themes/templates to sell.
- **No MIT or open-source license exists** for the components. The
  "MIT" label in some third-party round-ups is wrong — the licence
  page and the terms page are the primary sources and they are
  proprietary.

**What this means for us, in practice:**
- Enma MAY use the components in Avinash's portfolio, client landing
  pages and demos (end products). That is the whole "for Enma
  herself" use below, and it is permitted.
- The fetched code in `~/workspace/libs/aceternity-ui/` is a PRIVATE
  working copy. It must NEVER be copied into the V2 repo (V2 will go
  public — that is redistribution of source), never resold, never
  repackaged as a library or template.
- V2 takes rules + references + install commands only (component
  names and registry URLs, never source). Same rule as the other
  libraries, but here it is a legal line, not a convention.

## Free vs paid — verified by the server

- Free: 114 `registry:ui` components (registry index: 322 items =
  114 ui + 189 blocks + 19 interactions). All fetchable, HTTP 200.
- Paid (All-Access, never fetched): 189 blocks (HTTP 401 without
  login — verified live), 19 micro-interactions, 17 templates, 5 full
  landing pages. The FAQ confirms the same split.

## What V2 can take

Candidate rules are in `staging/component-rules-candidates.md`
(9 drafted). The ideas, in short:

- **Stacked ambient backgrounds:** Aceternity's whole look is one
  glow background per hero — but nothing stops a page stacking
  aurora + beams + grid + noise on the same surface. V2-012 already
  fails each glow on its own; the new check is the stack.
- **Headlines held hostage by JS:** text-generate-effect and the
  typewriter start at opacity-0 / blurred and only appear when the
  animation runs. If JS is slow or off, there is no headline.
  V2-999 covers retyping on every visit; this is the first-load
  version of the same defect.
- **Tilt with no keyboard path:** the 3D card's depth only appears on
  pointer hover. V2-964 covers tilt; V2-980 covers keyboard paths
  for docks — the new check joins them for tilt cards.
- **Infinite content loops with no pause:** infinite-moving-cards
  loops testimonials forever. V2-624 covers auto carousels, V2-977
  covers the aria duplication — the missing piece is the pause.
- **Moving gradient borders:** hover-border-gradient / moving-border
  animate a gradient around a button or card. V2-010 fails gradient
  text, V2-162 fails looping motion — the border itself is new.
- **Scroll-held heroes:** macbook-scroll and container-scroll-animation
  keep their content hidden until the user scrolls the whole
  animation. V2-984 covers scroll traps; this is the hold, not the
  trap.
- **Hover-only content:** evervault-card and text-reveal-card hide
  real content until hover. V2-164 covers hover abuse in general;
  the new check is content (not decoration) hidden from keyboard and
  touch users.
- **Decorative maps:** world-map / github-globe dots that encode no
  real data. V2-142 (invented metrics) and V2-516 (decorative funnel)
  are the same family; the map form is new.
- **Hiding nav:** the floating navbar hides on scroll-down and only
  returns on scroll-up. Common pattern, so JUDGE, not WARN — the
  question is whether the user can always get back to the nav.

Not taken (already covered): looping ambient motion is V2-162
(beams, meteors, vortex, aurora); gradient text is V2-010 (Google
Gemini effect, colourful text); glow behind the hero is V2-012
(lamp, aurora, glowing stars); scramble text on body copy is V2-976
(encrypted text); custom pointer hiding the native one is V2-981
(following-pointer); a multi-step loader with steps but no cancel is
V2-994 (it demands step log + elapsed + cancel); sound without
consent is V2-174 (the keyboard component's key sounds); shimmer on
headlines is V2-162; marquee duplication is V2-977; spotlight as the
only hover signal is V2-978; a "liquid glass" label on a blur-only
surface is V2-006 (Aceternity's own liquid-glass component is the
positive reference for Part L — real refraction, chromatic edges,
curved rim, frosted fallback).

## What Enma can use herself

Web builds only — not Reels (those are video). Best fits, and the
rule each one must respect (V2's own rules apply to Enma's work too):

- **Portfolio v2 experiment:** one spotlight hero (spotlight-new,
  left + right beams), a bento-grid for the work section, a lamp
  section header, text-generate-effect on ONE display line only
  (never body copy, never retyping on every visit), a 3D card for
  one case-study preview. One ambient background per surface — never
  aurora + beams + grid stacked.
- **Client landing pages:** hero-highlight for the headline,
  background-beams for a single hero background, infinite-moving-cards
  for testimonials (with a pause control added — our own rule
  demands it), floating-dock for navigation, stateful-button for the
  CTA (loading → success states are real feedback).
- **Demo #1 (AI receptionist):** multi-step-loader as the thinking
  pattern — steps shown, elapsed time, and a cancel button (V2-994
  demands all three); typewriter-effect for the demo chat reply,
  once, never looping.
- **V2 demo pages:** tracing-beam for the report's progress, timeline
  for the 4-stage process, code-block for showing the checker output.
- Install: `npx shadcn@latest add @aceternity/<name>`; deps are
  `motion`, `clsx`, `tailwind-merge` (+ `@tabler/icons-react`,
  `cobe`, or `react-syntax-highlighter` for a few components). The
  smoke test in `~/workspace/libs/aceternity-ui/` proves the pattern
  works: react 19.3.1 + motion 14.14.0 + esbuild render 3 fetched
  components server-side.

## Gaps and things not verified

- 5 registry names could not be matched to a page title with
  certainty (`globe`, `glowing-stars`, `stars-background`,
  `moving-line`, `parallax-scroll-2`) — marked `*` in CATALOG.md.
- Only 3 of 114 components were rendered (spotlight, 3d-card,
  text-generate-effect). The other 111 are fetched and JSON-valid but
  not individually rendered; no browser render was done (server-side
  only), so Motion animations were not visually checked.
- The 17 templates were not enumerated in full (3 named on the
  homepage) and the 5 pages likewise (2 named) — both paid, not
  fetched.
- The registry index is a snapshot from 2026-11-27; re-fetch it if
  Aceternity adds components later.

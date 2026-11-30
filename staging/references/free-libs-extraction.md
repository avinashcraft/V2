# Free libraries extraction — 5 sources (2026-11-26)

Avinash sent five links and said: keep them for both places (Enma's own
work and the V2 repo), they are free, pull out what is useful and keep it
with us. This file is the extraction. All five check out as free — four
MIT, one Apache-2.0 — with one warning that repeats on two of them: the
paid Pro tier is a separate product with its own terms, and nothing was
taken from any Pro catalog.

Existing motion knowledge in V2 before this round: `references/motion.md`
(at the repo root, not in staging) covers GSAP + Lenis only. These five
add a lighter tweening engine (Anime.js), copy-paste motion components
(Motion Primitives), charts (ECharts), and component patterns (Kokonut
UI, Watermelon UI). Nothing here was copied verbatim; every item below
is written in fresh words, and the candidate rules live in
`free-libs-rules-candidates.md`.

How to use a library from here: install it in the project that needs it
(the repo never vendors library files). The install route per source is
noted in its section.

---

## 1. Motion Primitives — motion-primitives.com

**What it is.** A kit of 33 copy-paste animated React components, built
on the Motion runtime and Tailwind CSS, installed the shadcn way (the
component source lands in your own repo and you own it). The catalog,
counted from the project's own registry file: accordion, animated
background, animated group, animated number, border trail, carousel,
custom cursor, dialog, disclosure, in-view, infinite slider, transition
panel, five text effects (effect, loop, morph, roll, scramble, shimmer,
shimmer wave — seven text pieces in total), magnetic, morphing dialog,
morphing popover, macOS-style dock, glow effect, image comparison, two
dynamic toolbars, progressive blur, scroll progress, sliding number,
spotlight, spinning text, tilt. The strongest pieces are the ones that
carry meaning in their motion: dialogs and popovers that grow out of the
button that opened them, numbers that slide to their new value, and text
that changes without a flash.

**License: MIT — usable.** Repo `ibelick/motion-primitives`, license
file MIT, copyright 2024 ibelick. Commercial use, modification and
redistribution are fine as long as the notice travels with the code.
**Warning:** the Pro tier (about $149 one-time, listed at $299) is a
separate paid catalog of 50+ sections plus a landing template. It is not
MIT. Nothing was taken from Pro, and nothing from Pro should ever be
fetched or vendored. **Health note (honest):** the repo has had no code
push since March 2026, and a few open issues were still unresolved at
last check (morphing dialog hydration errors, broken spotlight
examples). Treat the components as starting points: read the source
before shipping one, and test the dialog and spotlight pieces first.

**What V2 can take.**
- The morphing dialog/popover pattern: a panel that grows out of its
  trigger. V2 already has origin awareness (V2-965); the new check is
  whether the panel morphs at all or only fades in.
- Text-effect discipline: shimmer, scramble and rolling text are display
  effects, not body-copy effects. V2-162 already fails shimmer on
  headlines; the new checks cover the same effects on body copy and on
  more than one line.
- Marquee hygiene: the duplicated copy in an infinite slider must be
  hidden from assistive tech, or a screen reader announces everything
  twice.
- Animated numbers need a static fallback: a value that exists only as
  moving digits is unreadable while it runs and silent to assistive
  tech.
- Dock magnification and custom cursors both need a keyboard/touch
  path; a pointer-only effect with no focus state is a defect, not a
  feature.
- Not taken (already covered): tilt past the usual range is V2-964;
  auto-playing carousels with no pause control are Part N V2-624;
  spotlight-as-decoration is V2-164/V2-012 territory.

**What Enma can use herself.** For React web builds only — not for
Reels (those are video, not web pages). Best fits: the portfolio v2
experiment and client landing pages — one hero text effect (roll or
shimmer on a single display line, never on body copy), a morphing dialog
for case-study previews, and sliding numbers for stats (with the final
value also rendered as plain text). Skip the custom cursor and the dock
on client sites unless the brief asks for playful; both are the kind of
effect that reads as decoration first. Install: `npx motion-primitives
add <component>` or the shadcn CLI; each component arrives as source.

---

## 2. Anime.js — animejs.com

**What it is.** A small, framework-free JavaScript animation engine
for DOM, CSS, SVG and plain JavaScript objects. Version 4 (current
release 4.5.0, June 2026) is a rewrite around named imports — `animate`,
`createTimeline`, `stagger`, `createSpring`, `onScroll`,
`createDraggable`, `createScope` — instead of the old single global
object from v3. What it brings that the current V2 recipes do not:
33 built-in easings (linear plus in/out/inOut across Quad, Cubic,
Quart, Quint, Sine, Expo, Circ, Bounce, Back and Elastic, with
parameterised power, back-overshoot and elastic variants); real spring
physics (mass, stiffness, damping, velocity, bounce); staggering by
time, by value, by grid and from a point (for example from the centre);
scroll-linked animation with a dedicated observer; draggable elements
with spring release; and SVG tools for morphing shapes, drawing lines
and following motion paths. The bundle is small and modular (about
24.5 KB for the full set; the Web Animations API build is about 3 KB),
so a page loads only the pieces it imports.

**License: MIT — usable.** Repo `juliangarnier/anime`, license file
MIT, copyright 2025 Julian Garnier. Free for commercial use at any
scale; keep the copyright and license notice with copies of the code.
**Migration note:** v4 is a hard break from v3 — the global call is
gone, parameter names changed (`easing` is now `ease`), and old v3
tutorials do not work as written. Any recipe taken from v4 must be
labelled v4.

**What V2 can take.**
- Spring discipline: a spring that is still visibly moving a second
  after the interaction is a defect, and springs are not a default ease
  for ordinary state changes. V2-163 and V2-963 already fence
  bounce/overshoot; the new check is the settle time.
- Stagger order: centre-out or grid staggering on a list people read
  top to bottom makes the motion order disagree with the reading
  order. V2-957 already pins stagger timing (30–60ms, under ~300ms
  total); the new check is the direction.
- Scroll pinning: a scroll-scrubbed section that traps the scroll
  until its animation finishes is scroll-jacking, not a reveal.
- Draggable bounds: a draggable with no keyboard path and no boundary
  it springs back to can be lost off-screen. V2-967 already covers
  rubber banding at the edge; the new check is the missing bounds and
  the missing keyboard path.
- Not taken (already covered): `loop: true` on decorative motion is
  V2-162; random values in animation code are V2-171 (determinism);
  linear easing on ordinary moves is V2-959; a timeline that restarts
  when reversed is V2-971.

**What Enma can use herself.** The pick when a page is plain HTML/JS
with no build step, or when GSAP is heavier than the job needs. Best
fits: scroll reveals on landing pages (`onScroll` with sync), staggered
feature grids (reading order, 30–60ms gaps), a spring on one playful
button (quick settle, never the default ease), and SVG line drawing for
a "how it works" diagram on a client page. Also useful for the V2 demo
pages. Install: `npm install animejs`, import only what the page uses.
Do not use v3 snippets found in old tutorials; v4 names only.

---

## 3. Apache ECharts — echarts.apache.org

**What it is.** A charting and data-visualisation library from the
Apache Software Foundation, in plain JavaScript, rendering to Canvas or
SVG. More than 20 chart types out of the box (line, column, scatter,
pie, radar, candlestick, gauge, funnel, heatmap, map and more), each
combinable with a dozen components. The parts that matter for V2: the
animation settings are explicit and numbered (first animation 1000ms,
update animation 500ms, easing cubic in-out, animation switched off
past about 2000 marks, progressive rendering past 3000 marks in chunks
of 400); state changes animate in 300ms with a cubic-out ease;
tooltips carry their own show/hide delays and a 0.4s transition; and
accessibility is built in as options — automatic chart descriptions
plus decal patterns (hatched or dotted fills with a rotation) so a
series can be told apart without colour. The default palette is nine
colours.

**License: Apache License 2.0 — usable.** Top-level Apache project;
the project's own FAQ says it is free to use, and the download page
states the Apache-2.0 license. Commercial use is fine; keep the license
notice with the code. No paid tier, no Pro catalog.

**What V2 can take.**
- Chart animation discipline: the entrance animates once; a data
  update moves the marks without replaying the intro. V2-962 already
  caps routine motion at 500ms; the new check is the replay itself.
- Colour is never the only channel: series told apart by colour alone
  fail when a second channel (decal pattern, direct label, dash or
  shape) is missing. V2-126 already fails rainbow bars; this is the
  general form of it.
- Hover-only chart data: a tooltip that only appears on hover, with no
  keyboard path to the same values, is a defect. V2-168 already pins
  tooltip timing; the new check is the missing keyboard path.
- Scale honesty: past roughly 2000 marks the entrance animation goes
  off and the data renders still — a chart that animates a huge dataset
  on load is burning time for decoration.
- Chart labelling: a chart with no title and no axis labels states
  neither its subject nor its scale.
- Not taken (already covered): rainbow/gradient chart colour is
  V2-126 and V2-504; decorative trapezoids without numbers are
  V2-516; a missing drop-off between funnel steps is V2-517; comparing
  two chart types or more than two periods in one widget is V2-502.

**What Enma can use herself.** The chart library for any client
dashboard or report that shows real numbers: a dental clinic's
bookings by week, a coach's leads funnel (ECharts has a funnel type),
the V2 client report's before/after scores as a bar chart, and Enma's
own Instagram growth tracking (followers and views over time). Rules
for using it well: turn the `aria` options on (labels plus decals) on
every chart, keep the default 1000ms entrance and 500ms update, and
do not use it for a single tiny chart — a hand-built bar is lighter
than a chart runtime when the chart is not the point.

---

## 4. Watermelon UI — ui.watermelon.sh

**What it is.** An open-source React component platform: 800+
source-backed examples across animated components (130+), page blocks,
dashboards and full templates, built on React, Tailwind v4, Radix and
Motion, installed with the shadcn CLI or copied in as source. It also
runs a hosted MCP server and publishes an `llms.txt` and an OpenAPI
spec, so an agent can search the catalog and pull installable source
without an API key. Its own FAQ says everything is free and MIT
licensed with no pro tier — the only source of the five with no paid
half at all.

**License: MIT — usable.** Repo `WatermelonCorp/watermelon-platform`.
The FAQ states all components, blocks, dashboards and templates are
free and MIT licensed. **Health note (honest):** the project is brand
new (repo created February 2026) and the community response is mixed —
some builders praise the volume, others call the quality uneven. Treat
it as a pattern catalog first and a dependency second: read a
component's source before shipping it, and prefer its blocks and
dashboards (realistic page compositions) over isolated animated pieces.

**What V2 can take.**
- Template hygiene: a block shipped with its demo copy or placeholder
  text still in place is a defect. (Flagged for the parent to check
  against the Part F copy rules before merging — it may overlap.)
- Runtime weight: a full animation runtime loaded for a single small
  effect is waste. If only one effect needs motion, plain CSS does it.
- Not taken (already covered): demo data left in a dashboard is
  V2-142 (made-up stats); the same lift/scale effect on every card is
  V2-164; motion that is not the product's is V2-175; a magnet button
  that pulls its target away is V2-164's "takes its pointer target".

**What Enma can use herself.** Best used as a pattern reference and a
starting point for client work: dashboard templates for client demos
(admin, SaaS, finance, health), landing-page blocks (hero, pricing,
testimonials, FAQ, CTA, footer) for client landing pages, and the
animated components as single-effect references. The MCP server is the
practical route for an agent: search the catalog, pull the source of
one component, read it, then adapt it. Do not paste a whole template
into a client site and ship it with the demo words still in it.

---

## 5. Kokonut UI — kokonutui.com

**What it is.** An open-source React component library built for AI
apps, on Tailwind v4, Motion and shadcn/ui, installed as source through
the shadcn CLI or an agent. The free catalog lists 116 components:
AI (27 — prompt inputs, model pickers, tool calls, tool approval,
voice input, thinking/loading states, checkout in chat, order status,
handoff, context meter, inline citations, diff review, token
alternatives, conversation branches, agent lanes, message queue,
redaction, memory, autocomplete), backgrounds (10 — dot fields, path
backgrounds, halftone, ink, caustics, rain glass), cards (17 — activity
rings, throw decks, liquid gauges, receipt printers, boarding passes),
navigation (10 — command palette, tool dock, swipe tabs, smooth drawer,
status island), inputs (16 — file upload, detent dial, wheel picker,
liquid slider, signature pad, seat map, card field), media (5), feedback
(5 — toasts, save status, empty states, ratings), texts (10 — typing,
glitch, split-flap, spoiler), buttons (16 — particle, magnet, hold,
slide-to-confirm, morph popover, undo). Its niche is the AI-chat
interface: the parts of a product people touch when an agent does the
work.

**License: MIT — usable.** Repo `kokonut-labs/kokonutui`, license file
MIT, copyright 2025 kokonutUI. **Warning:** Kokonut UI Pro (about
$119–159 one-time) is a separate paid catalog of heroes, app screens,
pricing and templates with its own terms — including a term that bars
using Pro components in open-source projects without written
permission. Nothing was taken from Pro, and Pro components must never
be treated as MIT. The free catalog alone is what this file covers.

**What V2 can take.**
- AI-chat patterns, which V2 has no rules for yet: tool calls must
  leave a visible, inspectable trace; a thinking state needs a step
  log, elapsed time and a cancel; a token/context meter must be visible
  from the start, not only when the limit is nearly hit; a citation
  marker must open its source; voice input needs a typed alternative
  and a transcript; a payment inside a chat needs the amount shown and
  one confirm step; a hold-to-confirm needs visible progress while
  holding.
- A typing effect that retypes the headline on every visit holds the
  real copy hostage; the headline must be readable immediately.
- Not taken (already covered): a command palette that opens with a
  flourish every time is V2-974 (frequency of use); toasts that
  restate a visible effect are V2-174; a notification stack blocking
  the primary action is Part N V2-750; looping glitch text is V2-162.

**What Enma can use herself.** This is the closest match in the five
to Avinash's actual work: the AI receptionist demo (Demo #1) is an AI
chat product, and these are its parts — a prompt input with a model
picker, tool calls shown in the reply, a thinking state with steps, a
voice input, and checkout inside the chat. Also fits: a chat widget on
the portfolio ("ask me"), activity rings and metric cards for a client
dashboard, and one background treatment (dot field or background paths)
for a hero. Install: add the `@kokonutui` namespace once, then
`npx shadcn@latest add @kokonutui/<component>`; each component arrives
as source. Never install from the Pro catalog.

---

## What was NOT taken (overlap log)

These ideas were considered and left out because V2 already covers
them. They are recorded here so nobody re-proposes them.

- Tilt past the usual range — V2-964 (3D depth, tilt up to 10–15°).
- `loop: true` on decorative motion — V2-162.
- Random values driving animation — V2-171 (determinism).
- Linear easing on ordinary moves — V2-959.
- Timeline restarting when reversed — V2-971 (interruptible motion).
- Rainbow/gradient chart colour — V2-126 and V2-504.
- Decorative funnel trapezoids without numbers — V2-516; missing
  drop-off — V2-517.
- Two chart types or more than two periods in one widget — V2-502.
- Command palette opening with a flourish every time — V2-974.
- Toast restating a visible effect — V2-174; toast blocking the
  primary action — V2-750.
- Auto-playing carousel with no pause — Part N V2-624.
- Demo data left in a dashboard — V2-142 (made-up stats).
- Same lift/scale on every card — V2-164.
- Magnet button pulling its target away — V2-164.
- Looping glitch/shimmer text — V2-162.

## Gaps and things not verified

- Motion Primitives: the docs pages beyond the registry were not read
  line by line; the component list comes from the registry file itself,
  which is the source of truth for the catalog. The Pro price is
  "about $149 one-time, listed at $299" from a third-party audit dated
  September 2026 — re-check before quoting it.
- Anime.js: version 4.5.0 (June 2026) is the newest release named in
  the sources read; re-check at push time. The v3-to-v4 migration
  guide was not read in full.
- ECharts: chart-type list is the set named in the Apache announcement
  plus the option docs; the full 20+ list was not enumerated here.
- Watermelon UI: component counts (800+ examples, 130+ animated) come
  from the project's own `llms.txt`; the repo itself was not cloned.
  The "mixed community response" is from public social posts, not a
  code review.
- Kokonut UI: the 116 count was counted from the component list on the
  homepage as read on 2026-11-26; the Pro price range ($119–159) varies
  between sources and dates — re-check before quoting it.
- No source text was copied anywhere in this file or in the candidates
  file. Component names, option keys (for example
  `animationThreshold`) and license names are identifiers, not prose.

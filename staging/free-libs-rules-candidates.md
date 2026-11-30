# Candidate V2 rules — free libraries extraction (2026-11-26)

Draft only. Do NOT merge by hand without reading the overlap note on
each rule. IDs are left as `V2-TBD` on purpose — the parent assigns
numbers at merge time. Source for every rule is the extraction in
`staging/references/free-libs-extraction.md`; all wording is fresh,
nothing is copied from any source. Severities follow the rules file:
FAIL is a ship-blocker, WARN is fix-unless-the-brief-pins-it, JUDGE
needs a human eye.

Total: 26 candidates — Motion Primitives 7, Anime.js 4, ECharts 5,
Watermelon UI 2, Kokonut UI 8.

---

## Motion Primitives (MIT)

- **V2-TBD — Dialog or popover that opens with a plain fade and no
  morph from its trigger; the panel appears without any shared size or
  position with the button that opened it. → Morph the panel out of its
  trigger (shared layout, size and position carry over); a fade alone
  is not a morph. [WARN] (motion-primitives; overlaps V2-965 origin
  awareness — V2-965 pins where it scales from, this pins whether it
  morphs at all)**
- **V2-TBD — Scramble, shimmer or rolling text effect applied to body
  copy or to more than one line of real text. → Keep text effects to
  one short display line at most; body copy stays still and readable.
  [WARN] (motion-primitives; overlaps V2-162, which already fails
  shimmer on headlines)**
- **V2-TBD — Infinite slider or marquee whose repeated copy is read
  twice by assistive tech. → Mark every duplicated copy aria-hidden so
  a screen reader hears the content once. [WARN] (motion-primitives)**
- **V2-TBD — Cursor-following spotlight or glow used as the only hover
  signal, or a spotlight running on a page with no interactive surface
  under it. → A spotlight is decoration, never the signal: the hovered
  element still needs its own state change; drop the effect where
  nothing is interactive. [WARN] (motion-primitives; overlaps V2-164
  one-signal-per-element and V2-012 coloured glow)**
- **V2-TBD — Animated number with no static text fallback; the value
  exists only as moving digits, so it is unreadable while it runs and
  silent to assistive tech. → Render the final value as plain text and
  animate a copy of it, or give the live value an accessible name.
  [WARN] (motion-primitives)**
- **V2-TBD — Dock or magnifying icon row with no keyboard path; the
  icons only grow for a pointer and cannot be reached or activated from
  a keyboard. → Every dock item is a real button with a visible focus
  state; magnification is pointer-only decoration. [WARN]
  (motion-primitives)**
- **V2-TBD — Custom cursor that hides the native pointer, with no
  fallback on touch devices or for keyboard users. → Keep the native
  pointer visible, or restore it wherever the custom cursor cannot
  track (touch, keyboard focus). [WARN] (motion-primitives)**

---

## Anime.js (MIT)

- **V2-TBD — Spring easing that is still visibly moving more than a
  second after the interaction, or a spring used as the default ease on
  ordinary state changes. → Springs are for playful moments with a
  quick settle; ordinary UI uses a fixed ease-out, and a spring must
  come to rest fast. [WARN] (animejs; overlaps V2-163
  bounce/overshoot and V2-963 exaggeration-only-for-moments)**
- **V2-TBD — Staggered entrance whose motion order disagrees with the
  reading order (centre-out or grid stagger on a list the user reads
  top to bottom). → Stagger in reading order; centre-out and grid
  staggers belong to decorative grids, not to lists people read.
  [JUDGE] (animejs; V2-957 already pins stagger timing 30–60ms and
  under ~300ms total)**
- **V2-TBD — Scroll-scrubbed section that pins content and blocks
  normal scrolling until its animation finishes. → A scrubbed section
  must let the user scroll past it freely; pinning that traps the
  scroll is scroll-jacking. [WARN] (animejs)**
- **V2-TBD — Draggable element with no keyboard alternative and no
  bounds; it can be dragged off-screen and lost. → Every draggable has
  a keyboard path and a boundary it springs back to. [WARN] (animejs;
  overlaps V2-967 rubber banding)**

---

## Apache ECharts (Apache-2.0)

- **V2-TBD — Chart that replays its full entrance animation from zero
  on every data update. → Animate the entrance once; updates move the
  marks to their new values without replaying the intro. [WARN]
  (echarts; overlaps V2-962 routine motion over 500ms)**
- **V2-TBD — Chart series told apart by colour alone, with no pattern,
  label or second channel. → Give each series a second channel: a
  decal pattern, a direct label, or a different dash or shape. [WARN]
  (echarts)**
- **V2-TBD — Chart tooltip that only appears on hover, with no
  keyboard path to the same data. → Every value a hover tooltip shows
  must also be reachable by keyboard focus or a data table. [WARN]
  (echarts; overlaps V2-168 tooltip delay)**
- **V2-TBD — Chart with more than about 2000 marks that still animates
  on load. → Past roughly 2000 marks, switch the entrance animation
  off and render the data still. [WARN] (echarts)**
- **V2-TBD — Chart with no title and no axis labels, so the data has
  no stated subject or scale. → Every chart names what it shows and
  labels its axes. [WARN] (echarts)**

---

## Watermelon UI (MIT)

- **V2-TBD — Template block shipped with its demo copy or placeholder
  text still in place. → Replace every line of demo copy with the
  product's own words before shipping; placeholder text is not content.
  [WARN] (watermelon-ui; verify against the Part F copy rules before
  merging — may overlap)**
- **V2-TBD — A full animation runtime loaded for a single small effect
  (one button, one card). → If only one effect needs motion, write it
  in plain CSS; a runtime earns its weight only when several surfaces
  use it. [WARN] (watermelon-ui; overlaps the Part O performance
  rules)**

---

## Kokonut UI (MIT)

- **V2-TBD — AI reply that ran tools but shows no trace of the call:
  no tool name, no result, no way to inspect what happened. → Show
  the tool call and its result in the reply, collapsible but always
  inspectable. [WARN] (kokonut-ui)**
- **V2-TBD — AI thinking state with no time limit, no step log and no
  cancel: a spinner that can run forever while the user waits. → A
  thinking state names the current step, shows elapsed time, and
  always offers cancel. [WARN] (kokonut-ui; overlaps V2-970 Doherty —
  work past 400ms needs progress)**
- **V2-TBD — Token or context meter that stays hidden until the limit
  is nearly hit. → Show the meter from the start of the conversation,
  not only when the user is about to run out. [WARN] (kokonut-ui)**
- **V2-TBD — Inline citation marker that links nowhere; the number
  promises a source that does not exist. → Every citation marker opens
  its source; a marker with no destination is decoration, remove it.
  [WARN] (kokonut-ui)**
- **V2-TBD — Voice-only input with no typed alternative and no
  transcript of what was heard. → Voice input always ships with a text
  field and a visible transcript of the heard words. [WARN]
  (kokonut-ui)**
- **V2-TBD — Payment inside a chat that runs on one tap with no
  confirm step and no amount shown. → A payment always shows the
  amount and asks once before it runs. [WARN] (kokonut-ui)**
- **V2-TBD — Typing effect that retypes the headline on every visit,
  holding the real copy hostage until the typing finishes. → The
  headline is readable immediately; a typing effect may run once,
  never on every load. [WARN] (kokonut-ui; overlaps V2-161 generic
  entrances)**
- **V2-TBD — Hold-to-confirm or slide-to-confirm with no visible
  progress while the user holds. → Show the hold filling as it
  happens, so the user sees the confirm building. [WARN] (kokonut-ui;
  overlaps V2-970 feedback within 100ms)**

---

## Merge notes for the parent

- Nothing here was merged into `detection-rules-v1.md`, and no numbers
  were assigned. At merge time, check each rule against the overlap
  note first; the ones marked as overlapping an existing rule may fold
  into that rule instead of standing alone.
- The Watermelon demo-copy rule needs a Part F check before merging.
- The Kokonut AI-chat rules are a new family for V2 (no existing part
  covers AI chat UI). If they merge, they likely want their own
  subsection rather than scattering across Parts E and G.
- Mechanical-check potential: the ECharts rules (replay on update,
  marks over 2000, missing title/axes) are the most checkable of this
  batch, but only on pages that actually use ECharts; the rest are
  agent checks.

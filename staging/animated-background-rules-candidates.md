# React Bits — rule candidates for V2

Source: DavidHDev/react-bits, MIT + Commons Clause (see
`references/animated-background-extraction.md`). IDs are NOT assigned here —
the coordinator assigns them (next free: V2-1065+). Rule text is in V2
format: `Check. → Fix. [SEVERITY] (react-bits)`. All text is fresh V2
words, English only. Each candidate was checked against
`detection-rules-v1.md` (805 rules) before being proposed; anything
already covered is in "Left out" below, not here.

## Accepted candidates

### Part N — Component checks

**Candidate N1 — One-time code input**
- Proposed Part: N
- Severity: FAIL
- Rule: One-time code input that takes one digit at a time with no way
  to paste the full code, no SMS autofill, and no auto-advance to the
  next slot. → Pasting a full code fills every slot at once,
  `autocomplete="one-time-code"` offers the SMS code, typing a digit
  moves to the next slot, and Backspace moves to the previous one.
  [FAIL] (react-bits)
- Why it is used on call: a verification-code field is where a client
  flow most often breaks on mobile — paste and autofill are the whole
  interaction, not a nicety. (Grounded in `CodeSlots.jsx`: paste
  handler spreading a pasted code across slots,
  `autoComplete="one-time-code"`, `inputMode="numeric"`, Backspace /
  Delete moving between slots. V2 has no OTP/autofill rule — 0 hits.)

**Candidate N2 — Destructive action on one gesture needs undo or a confirm**
- Proposed Part: N
- Severity: WARN
- Rule: A destructive action that runs on a single gesture — a full
  swipe deleting a row, a drag into a shredder — with no undo and no
  confirm. → A one-gesture delete always offers undo afterwards, or
  asks first; a swipe must never silently destroy data. [WARN]
  (react-bits)
- Why it is used on call: swipe-to-delete is the easiest destructive
  pattern to ship by accident, and the damage is invisible until the
  user notices the row is gone. (Grounded in `SwipeRow.jsx`: full-swipe
  delete with a `Delete` action and an `aria-live="polite"` announcer,
  but no undo in the component; `Shredder.jsx` is the same family.
  V2 has no destructive-action rule — "destructive" 0 hits, "delete"
  hits are unrelated.)

**Candidate N3 — A timed window must show its remaining time**
- Proposed Part: N
- Severity: WARN
- Rule: A timed window — an undo window, an auto-dismissing toast —
  that counts down invisibly, so the user cannot tell how long they
  have left. → Show the remaining time visibly (a burning fuse, a
  shrinking bar, a countdown) for the whole window. [WARN] (react-bits)
- Why it is used on call: an undo nobody can see expiring is the same
  as no undo; a toast that vanishes on a hidden timer teaches users to
  ignore toasts. (Grounded in `FuseButton.jsx`: 4000ms undo window
  with a visible burning fuse; `SwipeToast.jsx`: 4000ms duration with a
  fuse burning linearly. V2-749 covers dismissible + announced, not
  visible remaining time.)

**Candidate N4 — Multi-step flow shows its place and keeps its data**
- Proposed Part: N
- Severity: WARN
- Rule: A multi-step flow that hides which step the user is on, gives
  no way back, or drops what was entered when the user goes back. →
  Show the current step and the total (step 2 of 4), let the user go
  back a step, and keep everything already entered. [WARN] (react-bits)
- Why it is used on call: onboarding and booking flows are the first
  client deliverables; a flow that loses data on "back" loses the
  client. (Grounded in `Stepper.jsx`: multi-step flow with a gliding
  step indicator. V2-733–V2-735 cover the numeric +/- stepper only;
  "multi-step" / "wizard" 0 hits in V2.)

**Candidate N5 — Navigation marks the current page**
- Proposed Part: N
- Severity: WARN
- Rule: Navigation with no visible mark on the current page or section,
  so the user cannot tell where they are. → The current item carries a
  visible active state and `aria-current`. [WARN] (react-bits)
- Why it is used on call: every portfolio and client site has nav; the
  active mark is the cheapest orientation cue on the page, and it is
  routinely forgotten. (Grounded in `PillNav.jsx` sliding active dot
  and `GooeyNav.jsx` active pill. V2-693–V2-695 cover nav landmarks and
  real links, not the active state; "aria-current" 0 hits; V2-612
  covers it only for breadcrumbs.)

**Candidate N6 — A recording control shows it is live and stops itself**
- Proposed Part: N
- Severity: WARN
- Rule: A recording control (mic button, dictation) with no visible
  sign it is live, no elapsed time, no obvious stop — or one that keeps
  recording after the page is hidden or loses focus. → Show a live
  indicator plus elapsed time, offer an obvious stop, and stop on page
  hide or blur. [WARN] (react-bits)
- Why it is used on call: a mic that records silently is a privacy
  failure, not a style miss; voice input is coming to client chat
  surfaces next. (Grounded in `VoicePill.jsx`: live equalizer + timer
  while recording, stops on window blur and `document.hidden`, reports
  duration on stop. "recording" / "microphone" 0 hits in V2; V2-997
  covers voice input needing a typed alternative, not the live state.)

**Candidate N7 — Camera use is opt-in, works without it, and releases the stream**
- Proposed Part: N
- Severity: WARN
- Rule: A component that turns on the camera without asking, breaks
  when access is denied, or holds the stream after it is done. → The
  camera runs only on an explicit opt-in, the component still works
  without it (fallback content), and the stream is released when the
  component unmounts or the feature is left. [WARN] (react-bits)
- Why it is used on call: camera-backed cards and mirrors are the next
  "wow" component clients ask for; denied permission must never mean a
  broken page. (Grounded in `ReflectiveCard.jsx`: camera only when the
  `webcam` prop is set, missing `getUserMedia` and denied requests both
  report through an error callback, tracks stopped and source cleared
  on unmount. V2's "camera" hits are about camera movement in motion,
  not the device camera.)

**Candidate N8 — Functional text is never bent or warped**
- Proposed Part: N
- Severity: WARN
- Rule: Text the user reads or types — an input value, a label, a button
  — bent, warped or distorted along a curve or under a pointer effect.
  → Functional text stays straight and readable; bending and warping
  belong to display text only. [WARN] (react-bits)
- Why it is used on call: decorative text effects keep creeping into
  inputs and labels, where they cost readability for nothing. (Grounded
  in `CurvedInput.jsx`: arc-bent input bar with text, caret and submit
  button all following the curve. Adjacent: V2-976 bans text effects on
  body copy — this is the functional-text version of the same idea.)

**Candidate N9 — A staged media frame keeps one fixed size**
- Proposed Part: N
- Severity: WARN
- Rule: A media frame that swaps its content through loading or
  generation stages and changes size between stages, shifting the page.
  → Fix the frame's size up front (aspect ratio + width) and keep it
  through every stage. [WARN] (react-bits)
- Why it is used on call: AI-generation UIs (the exact thing Avinash
  builds for clients) swap placeholder, progress and result in one
  frame — if the frame moves, the whole page jumps. (Grounded in
  `RefineFrame.jsx`: fixed `aspectRatio` default `4 / 3` and width, no
  layout shift across stages. Adjacent: V2-187 pins width/height for
  `<img>` only — this is the staged/canvas-frame version.)

**Candidate N10 — Tooltips in a group go warm**
- Proposed Part: N
- Severity: WARN
- Rule: Tooltips in a group that each charge the full hover delay, so
  moving across a row of labelled controls stutters on every item. →
  Once one tooltip in a group has shown, its siblings open at once
  until the group goes cold again. [WARN] (react-bits)
- Why it is used on call: icon rows and docks are full of tooltips; a
  fresh delay on every sibling makes the whole row feel broken.
  (Grounded in `WarmTooltip.jsx`: first tooltip waits `delay = 400`,
  the group then stays warm for `warmWindow = 300` after closing and
  siblings open instantly. Refines V2-168, which pins hover 800–1000ms
  and focus 0 but says nothing about the group.)

### Part G — Motion & interaction

**Candidate G1 — A decorative pointer overlay must never take clicks**
- Proposed Part: G
- Severity: WARN
- Rule: A decorative layer that follows the pointer — cursor glow,
  trail, fluid, spark burst — sitting on top of the page and
  intercepting clicks meant for what is underneath. → The overlay is
  `pointer-events: none`; decoration never takes a click. [WARN]
  (react-bits)
- Why it is used on call: pointer effects are the first thing added to
  a hero and the first thing that silently eats CTA clicks. (Grounded
  in `BlobCursor.css`, `GhostCursor.css`, `SplashCursor.css`: the
  overlay layer is `pointer-events: none`. "pointer-events" 0 hits in
  V2.)

### Part G3 — Motion libraries

**Candidate G3-1 — Cycling text exposes one phrase to assistive tech**
- Proposed Part: G3
- Severity: WARN
- Rule: Rotating or cycling text (phrases swapping in one slot) that
  exposes every phrase to assistive tech, or none of them, so a screen
  reader hears the text two or three times or never. → The animated
  copies are `aria-hidden` and one plain-text copy of the current
  phrase sits beside them for assistive tech, so it is heard once.
  [WARN] (react-bits)
- Why it is used on call: rotating hero words are a staple of
  portfolio and client heroes; without the plain-text copy the headline
  is either silent or tripled for screen-reader users. (Grounded in
  `RotatingText.jsx`: animated characters `aria-hidden="true"`, a
  screen-reader-only span holding `texts[activeIndex]`. V2-977 covers
  duplicated marquee copy only; "aria-live" 0 hits in V2.)

## Left out

### Dropped duplicates (already in V2 — not merged, recorded with the covering rule)

Motion and timing — Part G, G2, G3:

- `transition: all`, animating width/height/top/left/margins/padding →
  V2-160.
- Same generic fade-and-rise scroll reveal on every section → V2-161.
- Looping motion with no reason (pulse, ping, floating, parallax,
  shimmer on headlines) → V2-162.
- Bounce/overshoot easing on UI state → V2-163.
- Hover abuse: same lift/scale on every card, >1 effect on one element,
  hover moving a target (covers `DodgeField` — a control fleeing the
  pointer is the V2-164 case) → V2-164.
- Duration tokens (hover 120–180ms, menus 160–220ms, entrances
  300–500ms) → V2-165; routine transitions over 500ms → V2-962; close
  faster than open → V2-972.
- No `prefers-reduced-motion` fallback; content hidden at rest waiting
  for JS → V2-166. React-bits is the reference implementation: JS
  `matchMedia` → final state + `onComplete` (`AnimatedContent`,
  `SplitText`); CSS `transition: none` (`LogoLoop`); WebGL motion
  zeroed to a static frame (`Aurora`, `Particles`).
- Auto-rotating content with no pause; autoplay past 5s with no pause
  control → V2-167 (plus V2-624, V2-1004).
- Tooltip focus delay equal to hover delay → V2-168 (warmth refines it
  — kept as candidate N10, not a duplicate of the delay itself).
- Sound without consent → V2-174 (SplitFlap clacks, sound library).
- Parallax / scroll reveals / hover lifts as the focal moment → V2-175.
- Squash and stretch on press (`SquishSwitch`, `JellyRadio`,
  `PulseHeart`) → V2-955.
- Anticipation wind-up before a big move (`SlingButton` pull-back) →
  V2-956.
- Stagger timing 30–60ms, cascade under ~300ms → V2-957.
- Follow-through lag on children → V2-958.
- Easing directions; linear only for spinners, progress bars, marquees
  → V2-959.
- Arcs on diagonal moves → V2-960.
- Secondary action backing the main one (`PulseHeart` count ticking as
  the heart fills) → V2-961.
- Exaggeration only for moments that matter → V2-963.
- 3D depth and tilt (`TiltedCard`, `HoloCard`, `ProfileCard`) → V2-964.
- Transform origin from the trigger → V2-965.
- Touch targets 44/48 with padded hit areas → V2-966 (V2-954 is the
  24px FAIL floor).
- Rubber banding instead of a hard wall (`ElasticSlider`, `ScrubField`)
  → V2-967.
- Doherty threshold: feedback within 100ms, progress past 400ms →
  V2-970.
- Interruptible motion, animate from the current value → V2-971.
- Peak-end: a real end moment, not a restating toast
  (`SlideCommit` unfurling into a done pill) → V2-973.
- Frequency of use: frequent surfaces open with no flourish → V2-974.
- Dialog morphing from its trigger, not a plain fade → V2-975.
- Scramble/shimmer/rolling text on body copy → V2-976
  (`GlitchText`, `DecryptedText`, `ScrambledText`, `Shuffle`,
  `FuzzyText`, `ASCIIText` and the rest of the text-effect shelf).
- Infinite slider/marquee duplicated copy read twice → V2-977
  (`LogoLoop`, `TextLoop`, `CurvedLoop`).
- Cursor spotlight/glow as the only hover signal → V2-978
  (`SpotlightCard`, `BorderGlow`, `SpecularButton`).
- Animated number with no static text fallback → V2-979 (`CountUp`,
  `Counter`).
- Dock with no keyboard path → V2-980 (`Dock`).
- Custom cursor hiding the native pointer with no touch/keyboard
  fallback → V2-981 (`BlobCursor`, `Crosshair`, `TargetCursor`,
  `TextCursor`).
- Spring still moving a second after the interaction → V2-982
  (`Magnet`, `ElasticMesh`).
- Stagger order disagreeing with reading order → V2-983.
- Scroll-scrubbed section pinning and trapping scroll → V2-984
  (`ScrollStack`, `ScrollExpand`).
- Draggable with no keyboard alternative and no bounds → V2-985
  (`Lanyard`, `Stack`, `CardSwap`, `InfiniteMenu`, `FallingText`).
- Two or more ambient glow backgrounds stacked on one surface →
  V2-1001 (the whole 64-background shelf is one-pick-per-surface).
- Headline words starting invisible/blurred until JS runs → V2-1002
  (`BlurText`, `SplitText`, `StrokeText`, `MaskedHeading`,
  `ParticleText`).
- 3D tilt card with depth only on hover, no focus state → V2-1003.
- Infinite loop of cards/logos with no pause control → V2-1004
  (`LogoLoop` pauses on hover and focus).
- Animated/travelling gradient border → V2-1005 (adjacent:
  `StarBorder` travelling star).
- Scroll-linked hero gating its content behind the scroll → V2-1006.
- Card content only revealing on hover → V2-1007 (`AccordionGallery`,
  `ChromaGrid`).
- Typing effect retyping the headline on every visit → V2-999
  (`TextType`).
- Hold/slide-to-confirm with no visible progress while holding →
  V2-1000 (`HoldButton`, `SlideCommit`).
- Full animation runtime loaded for a single small effect → V2-992
  (react-bits' one-component-at-a-time install is the shape this rule
  asks for).

Component behavior — Part N, Part Q, Part O, Part L:

- Carousel auto-transition with no pause control; inactive slides
  focusable → V2-624–V2-626 (`Carousel`, `DepthCarousel`,
  `CircularCarousel`).
- Checkbox with no associated label → V2-627 (`SpringCheck`).
- Combobox options not reachable by keyboard → V2-633–V2-635
  (`PromptBar` @ sources / commands).
- Dropdown opening on hover only, items not keyboard-operable →
  V2-645–V2-647 (`GlideSelect`, `BranchedMenu`).
- Modal with no visible dismiss; modal letting the page behind stay
  interactive; popover not closing on Esc or stranding focus →
  V2-690–V2-691, V2-700 (`Masonry` lightbox).
- Slider with no visible value; thumb not keyboard-operable; exact
  value needing typing → V2-724–V2-726 (`ElasticSlider`,
  `WakeSlider`, `ScrubField` click-to-type).
- Spinner with no status text → V2-727 (`LatticeLoader`,
  `StatusMark` — also V2-994).
- Numeric stepper buttons enabled past limits, value invisible →
  V2-733–V2-735 (note: react-bits `Stepper` is a flow stepper, not
  numeric — kept as candidate N4).
- Toast for a critical message; toast with no dismiss or announcement;
  toast blocking the primary action → V2-748–V2-750 (`SwipeToast`).
- Toggle with no visible on/off state → V2-1052 (`SquishSwitch`,
  `BellToggle`).
- Tooltip appearing only on hover, unreachable by keyboard/touch →
  V2-1055 (`WarmTooltip`).
- Interactive rating not built on radio inputs / not keyboard-settable
  → V2-1045–V2-1046 (`PeekRating`).
- Segmented control selection not obvious / more than one selected →
  V2-709–V2-711 (`RubberSegment`).
- Select showing placeholder as a value; clipped option list →
  V2-712–V2-714 (`GlideSelect`).
- Radio group allowing several selected → V2-1043 (`JellyRadio`).
- `<img>` with no width/height (layout shift) → V2-187 (adjacent:
  staged-frame size kept as candidate N9).
- AI reply showing no trace of its tool calls → V2-993 (`CallChip`).
- Thinking state with no step log, no elapsed time, no cancel →
  V2-994 (`ThoughtLine`, `LatticeLoader`, `StatusMark`).
- Voice-only input with no typed alternative and no transcript →
  V2-997 (`VoicePill` as a dictation control).
- Typing effect holding copy hostage → V2-999 (see motion list).
- 3D embed with no loading state/poster → V2-1020 (`ModelViewer`,
  `DomeGallery`).
- 3D embed with no fallback when WebGL is unavailable → V2-1021.
- 3D scene below the fold loading eagerly → V2-1022.
- 3D scene rendering while off-screen → V2-1023 (all WebGL
  backgrounds).
- Two 3D scenes mixing renderers on one page → V2-1025.
- 3D embed with no size up front → V2-1026.
- Liquid glass as a flat grey blur; glass stacked too deep; text on
  busy imagery with no slab → Part L V2-322–V2-326 (`FluidGlass`,
  `GlassSurface`, `GlassIcons`).
- Button built from a div/span; button with no accessible name →
  V2-615, V2-751 (`Dock` items, `PromptBar` controls).
- Status conveyed by colour alone → V2-605, V2-609 (`CallChip`
  ending green or shaking red).
- Navigation not grouped in a landmark; nav built from non-links →
  V2-693–V2-694 (`CardNav`, `PillNav`, `GooeyNav` — active-state
  marking kept as candidate N5).

Duplicate count: 78 ideas checked and dropped (48 motion/timing,
30 component behavior). The catalogue itself (221 components) is not
duplicated into V2 — only the 12 candidates above are proposed.

### Skipped as not useful for V2 (no rule proposed, with reason)

- The 64–66 shader/WebGL backgrounds as individual items (Aurora,
  Galaxy, Liquid Chrome, Ballpit, Hyperspeed and the rest): a
  decoration catalogue, not rules. V2 takes only one-background-per-
  surface (V2-1001), reduced motion (V2-166) and the Part O embed
  rules (V2-1020–V2-1026).
- Cursor toys as individual items (BlobCursor variants, GhostCursor,
  SwarmCursor, SplashCursor, PixelTrail, Ribbons): decoration. The
  only portable rules are pointer-events (candidate G1) and reduced
  motion (V2-166).
- Text-effect novelties as individual items (GlitchText,
  DecryptedText, FuzzyText, ASCIIText, ParticleText, FallingText,
  WarpText, TechText, VariableProximity, TextPressure): covered as a
  family by V2-976 / V2-1002 / V2-162. No per-effect rule earns its
  place.
- React Bits Pro (255 components, 400 blocks, 300 app UI, 18
  templates, 35 agent skills): paid, excluded by the free-first rule.
- The five browser tools (Background Studio, Center Stage, Shape
  Magic, Texture Lab, Sound Lab) and the sound library: the Commons
  Clause bars redistributing the tools and sounds themselves, and they
  are asset makers, not design rules.
- Official ports (Vue Bits, Svelte Bits, Solid Bits): other
  frameworks, out of V2's React scope.
- `NeonLogo`, `FlyingButton`, `EvilEye`, `NeonGlyphs`: on disk but
  missing from llms.txt, so no description exists to extract from.
  Not catalogued beyond their names, no rule proposed.
- Per-component colour props: no palette is stated in the source, so
  nothing was taken. Colours stay TBD.
- `PromptBar` composer internals (@ sources, / commands, model
  picker, attachments): no distinct rule beyond V2-993 (tool trace),
  V2-997 (voice alternative) and the generic keyboard/label rules
  (V2-615, V2-633–V2-635). A composer is a form, not a new family.
- `CometDial` flick-by-angle and `OptionWheel` scroll/drag spin:
  covered by the draggable keyboard-path rule V2-985; no separate
  dial rule.
- `SloshGauge` liquid chasing its value: the value-as-text need is
  already V2-724's family; a gauge is not a slider and no separate
  rule earns its place.
- `StatusMark` glyph morphing ring → arc → check: a status shown by
  motion/shape alone is already caught by V2-994 (step log + elapsed
  time) and V2-727 (spinner needs status text).
- `TearTicket`, `PaperCrumple`, `StickerPeel`: playful destruction /
  deformation of decoration. No client page needs a rule for tearing
  a ticket; the destructive-gesture rule (candidate N2) covers the
  real risk.

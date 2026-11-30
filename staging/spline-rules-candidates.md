# Candidate V2 rules — Spline extraction (2026-11-27)

Draft only. Do NOT merge by hand without reading the overlap note on
each rule. IDs are left as `V2-TBD` on purpose — the parent assigns
numbers at merge time (new rules start at V2-1020). Source for every
rule is the extraction in `staging/references/spline-extraction.md`
and the wiring proof in `~/workspace/libs/spline/REPORT.md`; all
wording is fresh, nothing is copied from any source. Severities
follow the rules file: FAIL is a ship-blocker, WARN is
fix-unless-the-brief-pins-it, JUDGE needs a human eye.

Total: 7 candidates. Placement suggestion: a "### 3D embeds (Spline)"
subsection in Part O (Performance, SEO & forms) — these are embed and
wiring checks, not motion rules.

---

- **V2-TBD — 3D embed with no loading state or poster: a blank area
  while the runtime and scene file download. → Show a spinner or a
  poster image from the first paint until the scene reports loaded.
  [WARN] (spline; Spline's own performance checklist demands a
  loading animation or poster — no existing V2 rule covers an
  embed's loading state)**
- **V2-TBD — 3D embed with no fallback when WebGL/WebGPU is
  unavailable: the page breaks or stays blank for those users. →
  Ship a static image or a message in place of the canvas when no 3D
  backend is available. [WARN] (spline; no existing V2 rule covers a
  WebGL fallback)**
- **V2-TBD — 3D scene below the fold that loads eagerly instead of
  lazily. → Lazy-load anything below the fold (the viewer's default
  loading mode, or an IntersectionObserver gate for the runtime).
  [WARN] (spline; overlaps V2-193 page weight — this is the loading
  strategy, not the weight itself)**
- **V2-TBD — 3D scene that keeps rendering while off-screen, burning
  GPU and battery for nobody. → Pause or unload the scene when it
  leaves the viewport. [WARN] (spline; overlaps V2-162 looping
  motion — this is off-screen rendering waste, not the loop itself)**
- **V2-TBD — Spline credit badge hidden with CSS or JS, or a
  watermark removed from a free-plan export. → Keep the credit
  visible; removing it is a licence breach, not a style choice.
  [FAIL] (spline; Spline's docs forbid hiding the badge — no
  existing V2 rule covers attribution)**
- **V2-TBD — Two 3D scenes on one page mixing renderers (one WebGL,
  one WebGPU). → One rendering backend per page. [WARN] (spline;
  Spline's own checklist — no existing V2 rule covers it)**
- **V2-TBD — 3D embed element with no size (no width/height or CSS):
  the element collapses before the scene loads. → Give the embed a
  size up front. [WARN] (spline; Spline's own checklist — no
  existing V2 rule covers an unsized embed)**

---

## Merge notes for the parent

- Nothing here was merged into `detection-rules-v1.md`, and no
  numbers were assigned. At merge time, check each rule against the
  overlap note first.
- Mechanical-check potential: the loading-state rule and the
  unsized-embed rule are the most checkable (both are visible in the
  markup before any render); the fallback and off-screen rules need
  a rendered page; the hidden-badge rule needs a style/JS scan.
- The wiring fact that matters most for V2's checker is not a rule:
  a community scene has no `.splinecode` URL, so any agent that
  starts from a community page URL is broken by design. That belongs
  in the SKILL.md embed guidance, not in the rules list.
- Overlap log (ideas considered, already covered — do not
  re-propose): looping 3D motion is V2-162; timing tokens are
  V2-165; reduced-motion is V2-166; page weight is V2-193;
  auto-playing carousels are V2-624; tap targets are V2-954; linear
  easing is V2-959; routine motion over 500ms is V2-962.

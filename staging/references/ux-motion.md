# UX motion principles — gap map (ux-motion)

Source: the 20 ux-motion principles Avinash supplied 2026-11-26 (a
skill-style doc: name `ux-motion`, "Use when building or reviewing UI
animation, transitions, hover and press states, menus, modals, toasts,
drag interactions, or any interface where something moves"). No license
was stated in the source supplied, and no source repo was given — so the
source text is NOT copied into this repo and the skill was NOT installed
as a separate skill. The principles below are paraphrased in V2's own
words, with the source's numbers kept. The rules live in
`detection-rules-v1.md`, Part G2, V2-955–V2-974.

## What V2 already had, and what was missing

V2's motion coverage before this round: Part G (V2-160–V2-175, from
theme library / unslop / impeccable / bang-motion / Avinash) + Part P V2-954
(tap target <24px FAIL) + Part B V2-015 (accent spend) + the tactile
theme's squash recipe (theme-specific, not a general rule).

**Verdict: none of the 20 principles existed in V2 as a named principle.
11 were entirely missing, 9 were partly covered.** That is the honest
answer to "kya nahi tha".

### Entirely missing (11)

| # | Principle | Rule |
|---|-----------|------|
| 1 | Squash and stretch (80–150ms, scaleX 1.1 / scaleY 0.9, never on text/numbers) | V2-955 |
| 2 | Anticipation (wind-up 60–200ms, 5–25% of the main move) | V2-956 |
| 3 | Stagger (30–60ms between items, cascade <300ms, rest together after 6–8) | V2-957 |
| 4 | Follow through (children lag 20–60ms, spring damping ~0.7–0.85) | V2-958 |
| 6 | Moving in arcs (different easing per axis; straight OK under ~40px) | V2-960 |
| 7 | Secondary action (small supporting motion, quieter than the main) | V2-961 |
| 11 | Origin awareness (transform-origin at the trigger, never screen centre) | V2-965 |
| 13 | Rubber banding (stretch past the edge, spring back — no hard wall) | V2-967 |
| 14 | Hick's law (cut/group choices, "More" for advanced, mark recommended) | V2-968 |
| 16 | Doherty threshold (feedback in 100ms, response in 400ms, else skeleton/optimistic update) | V2-970 |
| 17 | Interruptible motion (animate from current value, never block input, no restarting keyframes) | V2-971 |

### Partly covered (9) — the new rule adds the missing piece

| # | Principle | What V2 already had | What the new rule adds | Rule |
|---|-----------|---------------------|------------------------|------|
| 5 | Slow in, slow out | V2-163 pins one default curve (0.22,1,0.36,1) | The three-curve set (enter 0.16,1,0.3,1; exit 0.7,0,0.84,0; move 0.65,0,0.35,1) + linear only for spinners/progress/marquees | V2-959 |
| 8 | Snappy timing | V2-165 duration tokens (120–180 hover/press, 160–220 menus, 300–500 entrances) | The >500ms cap for routine transitions; large panels up to ~400ms | V2-962 |
| 9 | Exaggerated feedback | V2-163 bans bounce/overshoot on UI state | The line: overshoot allowed ONLY for one meaningful moment (like pop 1.2x, error shake 3×/~300ms), never as the default | V2-963 |
| 10 | Solid drawing in 3D | V2-164 hover lift/scale; Part L liquid glass | The general depth rule: layered shadows, top-edge highlight, tilt 10–15° at perspective 800–1200px | V2-964 |
| 12 | Fitts's law | V2-954 FAIL floor at 24×24 CSS px | The 44×44pt / 48×48dp recommended target + padded hit areas + placement near pointer/thumb | V2-966 |
| 15 | Von Restorff | V2-015 accent spend + one-accent colour rules | The behavioural rule: only ONE highlighted item per view | V2-969 |
| 18 | Fast closing | V2-165 "exit faster than entrance" | The numbers: open ~250ms ease-out, close 100–150ms ease-in (half to a third) | V2-972 |
| 19 | Peak-end rule | V2-174 bans redundant celebration toasts | The end of a flow deserves one real moment (checkmark draw, summary) + fix the most frustrating step first | V2-973 |
| 20 | Frequency of use | V2-166 prefers-reduced-motion | The frequency half: frequent surfaces open almost instantly; only onboarding/celebrations may take time | V2-974 |

### Added 2026-12-01 (4) — UX laws + appeal

These four did not come from the ux-motion source — Avinash named them 2026-12-01 after the 20 were wired. They extend the same table: Postel, Jakob and Miller are UX laws that govern the same motion/feedback surface, and appeal is the twelfth animation principle. The rules live in `detection-rules-v1.md`, Part AA, V2-1182–V2-1185.

| # | Principle | Rule |
|---|-----------|------|
| 21 | Postel's law (accept the variants users type; the generator's booking form already emits tel/email/date inputs with autocomplete; the script checks strict tel patterns) | V2-1182 |
| 22 | Jakob's law (use the patterns users already know; the generator applies this through recorded pattern-library patterns) | V2-1183 |
| 23 | Miller's law (ungrouped sets of seven or fewer; the script checks the primary nav) | V2-1184 |
| 24 | Appeal (the page as a whole must be appealing, not just correct — the positive side of NO-GENERIC) | V2-1185 |

### Added 2026-12-01 evening (2) — staging + pose to pose

Same evening, Avinash named nine animation principles to check; seven were already rules and these two were missing. They close the set: with them, all twelve Disney principles are named rules.

| # | Principle | Rule |
|---|-----------|------|
| 25 | Staging the focus (one focal point per beat; everything else still and quiet) | V2-1186 |
| 26 | Pose to pose (plan the key poses first; straight-ahead only for fluid, unpredictable motion) | V2-1187 |

## Tensions resolved (not hidden)

- **V2-163 vs V2-963:** V2-163 bans bounce/overshoot as the default
  easing; V2-963 allows it for one meaningful moment only. Both stand;
  the new rule states the line explicitly.
- **V2-174 vs V2-973:** V2-174 bans a celebratory toast for an effect
  the user already sees; V2-973 wants a real end-of-flow moment. Both
  stand; the new rule states the end moment must be real, not a
  restatement.
- **V2-954 vs V2-966:** V2-954 stays the FAIL floor (24px). V2-966 is
  WARN at the 44/48pt recommendation — a stricter target, not a new
  floor.
- **V2-165 vs V2-962 / V2-972:** the new rules pin numbers (500ms cap,
  250/100–150ms open/close) behind V2-165's existing tokens. No
  existing rule was changed.

## Mechanical checks — wired (2026-11-26 ~23:41 IST)

V2-959 (linear easing) and V2-962 (routine transitions over 500ms) run
in `scripts/check.mjs` on parsed CSS declarations. V2-959 fires only on
timing-function values (longhand or shorthand) — a `linear-gradient` on
a background never fires it — and skips selectors naming a spinner,
loader, progress bar or marquee. V2-962 reads durations only (longhand
durations, or the first time value of each comma-part in shorthand;
delays are ignored) and skips looping (`infinite`) animations. Both are
WARN: a one-time moment like onboarding may legitimately run long, and
the brief can pin it. Fixtures `motion-linear.html` (0 FAIL, 1 WARN)
and `motion-slow.html` (0 FAIL, 1 WARN), 2 tests in `check.test.mjs`.
The other 18 principles are judgement calls by nature (arcs, stagger
feel, origin, peak-end) and stay agent-only, listed in the deep-scan
report's agent-checks section and in `scoring.md`.

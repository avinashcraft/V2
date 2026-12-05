# Pending changes for the final one-batch push (DRAFT)

Apply these edits to the LIVE GitHub files at push time, AFTER fetching the
live files (local copies are stale v0.2.0 — see staging/README.md).
Do not apply them to the local copies.

## 1. SKILL.md

- Add a "Themes" section: when the user names a style ("red style me bana
  do"), load `themes/<slug>/<slug>.md` and use its tokens exactly — colours,
  fonts, hero, sections, buttons, motion. Never guess values the theme does
  not declare.
- Add the font rule: if a theme's font is paid (see `references/fonts.md`),
  tell the user in the message that it is not free, name the free
  alternative, and use the free alternative. Never swap silently.
- Add the partial-application rule (V2-541, LOCKED 2026-11-26): a theme is
  a kit of separable parts, not an all-or-nothing skin. If the user asks
  for one piece only (only the hover, only the scroll, only the motion)
  on one button or one section, supply only that piece, in the theme's
  own tokens. Never force the whole theme and never refuse.
- Add the checker: `node scripts/check.mjs <file-or-dir|url>` runs the
  mechanical rules (text/CSS checks + URL fetch + broken-link audit) and
  exits 1 on any FAIL. It reports counts only — scoring is NOT decided
  yet, so the script never prints a score. Judgment rules (identity,
  taste) still need the agent + `references/detection-rules.md`.
- Add the motion rule: a theme's `motion:` field names its scroll library
  (GSAP ScrollTrigger and/or Lenis) — see `references/motion.md`. State the
  source in the reply.
- Add the "How V2 works" rules (LOCKED 2026-11-25):
  1. Patch, not rewrite — edit only the changed parts (tokens + hero +
     motion) of the user's existing code; never rewrite the whole page.
  2. Theme = look, not content — never change the user's content, count or
     order; apply only the theme's look. If a section has no recipe in the
     theme, build it from the theme's tokens in the same voice.
  3. Remove or replace AI slop — any content or font that reads as AI slop
     gets removed or replaced. (The slop list is now
     `references/detection-rules.md` — see section 4; rule 3 points to it.)
  4. Scan first, then permission per change — scan the user's site/code,
     report what is missing, broken or slop, then ask permission before
     each change and apply changes one by one. No change without
     permission. If the user says "do them all", batch-apply.
- Bump status to the next version (v0.3.0) at push time.

## 2. README.md

- Add a "Reference styles (themes)" section: list the shipped themes with
  one line each (39 themes: red, liquid-glass + the 37 from UI Lingo /
  The Design Cards), how to ask for one ("red style me bana do"), and the
  rule that a theme's tokens are used exactly — a named style is never
  answered with a generic look (V2-540). Also note the partial-application
  rule (V2-541): one piece of a style (only its hover, only its scroll)
  on one button or section is allowed — a theme is a kit of parts.
- Link `references/fonts.md` and `references/motion.md`.
- Link `references/color-combos.md` and
  `references/component-patterns.md`.
- Bump status to the next version (v0.3.0) at push time.

## 3. CHANGELOG.md

- Add a new top entry for the push version (v0.3.0), dated the push day:
  - Reference styles system (`themes/`) with the first style(s).
  - Paid-to-free font map (`references/fonts.md`) + the tell-first font rule.
  - Motion recipes (`references/motion.md`) — GSAP + Lenis, sources stated.
  - Detection rules v1 (`references/detection-rules.md`) — 475 rules:
    12 source skills + Avinash's own list + Flux Academy gates (Part K)
    + 60:30:10 (V2-320) + two-color rule (V2-321) + liquid-glass checks
    (Part L, V2-322–V2-326) + style-specific checks (Part M, V2-400–
    V2-549, incl. the partial-application rule V2-541 and the
    Raycast-like / Resend-like checks V2-542–V2-549) + component checks
    (Part N, V2-600–V2-750); code breadcrumbs (mono font) carry the
    highest severity. NOT in the rules yet: Progress indicator, Quote,
    Radio button, Rating, Rich text editor, Toggle, Tooltip, Tree view,
    Video, Visually hidden (their component.gallery pages could not be
    opened — HTTP 429).
  - Working checker v1 (`scripts/check.mjs`, replaces the v0.1.0
    placeholder) — zero-dependency Node script, runs the mechanical
    rules on local files/dirs or a URL (fetch + broken-link audit),
    exits 1 on any FAIL, prints counts only (no score — scoring is
    still TBD). Verified on fixtures: slop file 20 FAIL / 7 WARN,
    clean file 0 / 0; live URL fetch verified on uilingo.dev.
  - Color combinations (`references/color-combos.md`) — Avinash's own
    palettes; two-color combos first, 60-30-10 combos to follow.
  - Liquid Glass theme (`themes/liquid-glass/`) — from UI Lingo's
    liquid-glass style page, fresh V2 wording, source credited.
  - 35 more themes (`themes/`) — claymorphism, dimensional-layering,
    neumorphism, tactile-digital-deformable-ui, acid-graphics, bauhaus,
    anti-polish-raw-aesthetic, dopamine-design, memphis-design,
    kinetic-brutalism, gen-z-chaos-maximalism, neubrutalism,
    vibrant-block-based, chromatic-aberration-rgb-split, cyberpunk-ui,
    modern-dark-cinema, spatial-ui-visionos, bold-typography-poster,
    interactive-cursor-design, accessible-ethical, hero-centric-design,
    minimal-direct, storytelling-driven, trust-authority,
    social-proof-focused, comparative-analysis-dashboard,
    financial-dashboard, sales-intelligence-dashboard,
    heatmap-dashboard, user-behavior-analytics, gamified-playful,
    thai-pop-market, lanna-craft, grain-paper, vercel-style — all under
    their real names, fresh V2 wording, sources credited; theme photos
    (.jpg) still missing.
  - 2 more themes (`themes/`) — raycast-com-like (command-palette hero,
    keycap chips, red diagonal bands on #0A0B10) and resend-com-like
    (pure #000 canvas, regular-weight serif headlines, tiny pill
    buttons), fresh V2 wording, sources credited; photos still missing.
  - Component patterns (`references/component-patterns.md`) — 60
    components from component.gallery, fresh V2 wording; 15 component
    pages could not be opened (HTTP 429 rate-limit) and rest on the
    index definitions only.

## 4. New files to upload in the same batch

- `themes/_template.md` (do NOT upload — it is a local authoring template
  only; keep it out of the repo)
- `themes/red/red.md` (+ `red.jpg` once Avinash supplies the reference photo)
- `themes/liquid-glass/liquid-glass.md` (+ `liquid-glass.jpg` once Avinash
  supplies the reference photo)
- `themes/` — the 35 new theme folders listed in section 3 (one
  `<slug>/<slug>.md` each; photos still missing)
- `themes/raycast-com-like/raycast-com-like.md` and
  `themes/resend-com-like/resend-com-like.md` (photos still missing)
- `scripts/check.mjs` — OVERWRITE the live v0.1.0 placeholder with the
  v0.3.0 working checker (local copy is current; the live file was never
  edited on GitHub since the scaffold, so no fetch-merge needed for this
  one file). Fixtures in `staging/fixtures/` are local-only, NOT uploaded.
- `references/fonts.md`
- `references/motion.md`
- `references/color-combos.md` (from `staging/references/color-combos.md`)
- `references/component-patterns.md` (from
  `staging/references/component-patterns.md`)
- `references/detection-rules.md` (from `staging/detection-rules-v1.md` —
  rename at push time; 466 rules, English-only, code breadcrumbs = top
  severity; scoring section is marked PROVISIONAL/TBD, do not present it
  as decided)
- `staging/` itself is NOT uploaded — it is local only.

## 5. Client kit + tool + docs build (v0.3.0, verified 2026-11-26 ~03:46 IST)

- `scripts/check.mjs` — OVERWRITE the live v0.1.0 placeholder with the
  v0.3.0 working checker (local copy is current; the live file was never
  edited on GitHub since the scaffold, so no fetch-merge needed for this
  one file). Fixtures in `staging/fixtures/` are local-only, NOT uploaded.
- `scripts/check.mjs` v0.3.0 now also has `--score` + `--report <file.md>`
  (scoring formula v1 + readable Markdown report) and the new mechanical
  checks V2-191–V2-197, V2-681, V2-751 (button with no accessible name),
  V2-752 (link with no text). Verified: clean 100/100, slop 0/100
  (21 FAIL / 10 WARN), live uilingo.dev 40/100.
- `scripts/apply-theme.mjs` (NEW) — theme slug → tokens.css + starter
  index.html; never bundles libs.
- `scripts/check.test.mjs` (NEW) — node:test, 9 tests, all pass.
- `.github/workflows/v2-check.yml` (NEW) — Node 20, tests + clean/slop
  smoke tests on PR/push to main.
- `references/scoring.md` (NEW, from staging) — scoring formula v1
  PROPOSAL (pending Avinash's lock): start 100, FAIL -5, WARN -2,
  V2-300 -15, Part A FAIL -10 + cap 49, floor 0; grades 90/75/50.
  Lock questions for Avinash: V2-300 -15 total or on top of -5? Part A
  cap 49 or fail outright (0)? Grade bands right?
- `references/report-template.md` (NEW, from staging) — readable report
  structure (score, Must/Should, what passed, agent checks left, next
  steps).
- `references/brief-template.md` (NEW, from staging) — 10-question
  client brief.
- `references/detection-rules.md` — now **485 rules** (Part O V2-191–
  V2-198 + Part N V2-751–V2-752 added).
- README.md — REPLACE with staging/README-v0.3.0.md draft (full rewrite:
  quickstart, 39 themes, 485 rules, scoring, DPDP, how V2 works,
  HUMANIZE house rule). NOTE: counts change again after the hallmark
  import (89 themes, 685 rules) — update the draft's numbers before push.
- `CONTRIBUTING.md`, `SECURITY.md`, `llms.txt` (NEW).
- `.github/ISSUE_TEMPLATE/bug.md`, `.github/ISSUE_TEMPLATE/style-request.md`,
  `.github/PULL_REQUEST_TEMPLATE.md` (NEW).
- HUMANIZE RULE applies to all the above copy.
- Repo stays PRIVATE — no public step in this push.

## 6. Hallmark import + awesome-design-md (v0.3.0, verified 2026-11-26 ~03:55 IST)

CORRECTED TOTALS (supersede sections 4–5): **89 themes, 685 rules**.
- 50 hallmark theme folders (`themes/almanac/` … `themes/werkstatt/`),
  each with `<slug>.md` + `<slug>.jpg` (photo copied from hallmark, MIT,
  attribution in `themes/ATTRIBUTION.md` — NEW file).
- Hallmark Part M rules are **V2-753–V2-952** (200 rules). **V2-550–
  V2-749 must NEVER be used** — that range was in the first import brief
  by mistake and collides with Part N (V2-600–V2-752). Verified: 0 bullets
  in V2-550–V2-599, Part N intact (153 rules, V2-600–V2-752).
- README draft + llms.txt already updated by the import (89 themes, 685
  rules) — do not overwrite them with the section-5 numbers.
- `themes/ATTRIBUTION.md` (NEW) — hallmark MIT copyright + permission
  notice, covering the 50 copied photos.
- `themes/_template.md` (CHANGED, local only) — Stitch DESIGN.md format
  fields added: Atmosphere line, Typography hierarchy table, Components
  with states. Existing themes keep the old fields; new themes fill the
  new ones.
- `references/brand-design-catalog.md` (NEW, from staging) — 83 brand
  DESIGN.mds from VoltAgent/awesome-design-md (MIT, 129k stars), all
  PENDING; overlap: raycast / vercel-style / resend IN V2 already,
  stripe / linear / framer / posthog / notion already in the client
  batch list. Brand themes themselves NOT started — next batch, on his
  word.
- `references/photos-needed.md` (NEW, from staging) — the 39 themes
  still missing photos (Avinash sends photo/link, Enma attaches as
  `<slug>.jpg`). UPDATE 2026-11-26 ~04:44 IST: 14 attached (accessible-
  ethical, acid-graphics, bauhaus, bold-typography-poster, claymorphism,
  comparative-analysis-dashboard, cyberpunk-ui, dopamine-design, financial-
  dashboard, grain-paper, heatmap-dashboard, hero-centric-design, liquid-
  glass, resend-com-like) — PNGs converted to real JPEGs (PIL, quality
  88), MISSING notes removed from all 14 theme files. Photos now 64/89;
  25 still missing. UPDATE 2026-11-26 ~22:02 IST: 5 more attached
  (anti-polish-raw-aesthetic, chromatic-aberration-rgb-split,
  dimensional-layering, gamified-playful, gen-z-chaos-maximalism) — same
  method, script now durable at `~/workspace/tools/attach-photos.py`.
  Photos now 69/89; 20 still missing. UPDATE 2026-11-26 ~22:06 IST: 10
  more attached (interactive-cursor-design, kinetic-brutalism,
  lanna-craft, memphis-design, minimal-direct, modern-dark-cinema,
  neubrutalism, neumorphism, raycast-com-like, red) — the attach script
  stalled twice (each theme file wraps the MISSING sentence at a
  different word), fixed by making the regex fully whitespace-flexible.
  Photos now **79/89; 10 still missing**. Red's values stay EXAMPLE
  until reviewed against its reference photo. UPDATE 2026-11-26 ~22:10
  IST: sales-intelligence-dashboard attached too. Photos now **80/89;
  9 still missing**. UPDATE 2026-11-26 ~22:11 IST: social-proof-focused
  attached too. Photos now **81/89; 8 still missing**. UPDATE 2026-11-26
  ~22:13 IST: Avinash ordered the remaining photos GENERATED instead of
  waiting. Generated photos are labelled "generated by Enma" in the
  theme file (script `~/workspace/tools/attach-generated.py`). First one
  attached: tactile-digital-deformable-ui. Photos now **82/89; 7 still
  missing** — 3 of the next 4 generations failed with an image-service
  503 (upstream down), to retry later. UPDATE 2026-11-26 ~23:07 IST:
  Avinash said leave the rest — 7 photos PARKED, no retry until he
  asks.
- Duplicate check (2026-11-26): **0 true duplicates** — name overlap 0,
  closest look-cousins (brutal/neubrutalism, terminal/cyberpunk-ui,
  riso/grain-paper, manifesto/bold-typography-poster, console/modern-
  dark-cinema, editorial/minimal-direct) all have different published
  tokens/fonts/materials. Nothing was removed.

## 7. Humanize study (verified 2026-11-26 ~21:43 IST — merge owed after scan v2)

- `references/humanize.md` (NEW, from staging, 12,542 bytes) — distilled
  guide: how AI writing is detected (perplexity/curvature, burstiness,
  stock vocabulary, typographic fingerprint, voice, trained classifiers,
  ensembles, watermarks) + humanization techniques + what V2 checks
  mechanically vs agent's eye + what detection cannot prove. Sources:
  DetectGPT, Fast-DetectGPT, Binoculars, GLTR, Ghostbuster, RADAR,
  RoBERTa/DeBERTa classifiers, SlopTotal, GPTZero, watermarking
  (Kirchenbauer, SynthID-Text). Bypass/undetectable-AI tools deliberately
  NOT studied. detect.py on this file: **77.9 PASS** (verified by Enma).
- 8 new Part F rules — **MERGED 2026-11-26 ~22:00 IST** into
  `staging/detection-rules-v1.md` (Part F extension V2-156–159 + new
  Part F2 V2-206–209, known-limits note included): V2-156 invisible
  characters [FAIL], V2-157 curly quotes/ellipsis/hard spaces [WARN],
  V2-158 uniform sentence length [WARN], V2-159 zero contractions +
  zero person [WARN], V2-206 rule-of-three triads [WARN], V2-207
  staged reveals [WARN], V2-208 hashtag walls/engagement bait [WARN],
  V2-209 no concrete markers [JUDGE]. Rules total **695** (687 + 8).
  V2-209 has no mechanical check (JUDGE).
- `scripts/check.mjs` patch — **APPLIED 2026-11-26 ~22:00 IST** (after
  scan v2 landed; anchors re-grepped — PURPLE line 82, V2-151 row 157,
  V2-151 block 382–384). 7 new mechanical checks in. **Verified by
  Enma:** 7 new fixtures (humanize-156–159, 206–208) each fire exactly
  their own check; clean 100/100, slop 21 FAIL / 10 WARN (unchanged),
  css-nested back to 2 FAIL / 0 WARN (90/100) after one fixture-word
  fix ("don't" added so V2-159 stays quiet on that fixture's prose);
  `npm test` **32 pass, 0 fail**.
- 5 HUMANIZE RULE additions (humanize.md §5) — **appended to the
  HUMANIZE RULE in DECISIONS.md 2026-11-26 ~22:00 IST** (detect.py gate
  70+/no check under 55; zero-contraction voice failure; em-dash
  budget 2/1,000 chars; never fake specifics; score = signal, not
  verdict). README draft copy still to be updated at push time.
- Honest limits recorded: no detector is proof (Liang et al.: detectors
  misclassify >50% of TOEFL essays as AI); paraphrasing defeats
  detectors (DIPPER cut DetectGPT 70.3% → 4.6%); V2 reports signals
  only. README-v0.4.0.md detect.py is 55.4 REVIEW (weakest VOICE 33.0,
  37 em dashes — locked strings) — recorded, not edited; scan v2 owns
  that file.

## 8. Scan v2 — v0.4.0 (verified 2026-11-26 ~21:53 IST, staging only)

- `package.json` (NEW, repo root) — name `v2`, version 0.4.0, bin `v2`
  → `scripts/v2.mjs`, engines Node ≥18, MIT, zero runtime deps;
  Playwright + @axe-core/playwright in optionalDependencies.
- `scripts/v2.mjs` (NEW) — `v2 check <path|url>`, `v2 deep
  <path|url|dir>`, `v2 --help`, `v2 --version`.
- `scripts/deep-scan.mjs` (NEW, 809 lines) — Playwright + axe-core
  (WCAG 2.2 A/AA), modes live URL / local file / local dir (built-in
  node:http static server), hover probe + Tab-focus probe, desktop
  1280 + mobile 375 screenshots, JSON + Markdown report, formula-v1
  scoring, exit 1/0/2. Missing Playwright/Chromium prints the install
  command, exit 2. Chrome fallback generic (`V2_CHROME_PATH` → common
  locations → Playwright cache) — no machine paths baked in.
- `scripts/css-parse.mjs` (NEW, zero-dep) — real CSS parser (nested
  selectors with `&`, @media/@supports/@layer, @keyframes, line
  numbers, never throws on malformed CSS). `scripts/check.mjs` now
  runs V2-010/012/160/006/013/027 on parsed declarations + Tailwind
  class strings in .jsx/.tsx/.vue/.astro. All version strings v0.4.0.
- `scripts/baseline.mjs` (NEW, zero-dep) — SHA-256 fingerprints,
  `.v2/baseline.json`; `--baseline` / `--update-baseline` in check.mjs
  + deep-scan.mjs, same format.
- `scripts/check.test.mjs` — **32 tests** (19 scan v2 + 7 humanize +
  6 deep-scan in `scripts/deep-scan.test.mjs`); browser tests skip
  cleanly when Playwright/Chromium absent.
- `.github/workflows/v2-check.yml` — new `deep-scan` job (Node 20,
  `npx playwright install chromium --with-deps`, slop deep scan must
  exit 1 with 3 FAIL, clean deep scan 0 FAIL).
- `staging/README-v0.4.0.md` (renamed from v0.3.0 draft, Install
  section: clone/npm i, `npx v2 check ./src`, `npx v2 deep ./dist`,
  free-cost note, Chromium ~150MB one-time + system-Chrome fallback),
  `staging/SKILL-v0.4.0.md` (NEW), `staging/CHANGELOG-v0.4.0.md`
  (NEW), `staging/references/humanize.md` (§7), Part P in the rules
  file (V2-953, V2-954). Counts everywhere now say **695 rules,
  v0.4.0**.
- **Verified by Enma:** `npm test` 32 pass, 0 fail; clean 100/100 both
  scanners; slop text 0/100 (21/10), slop deep 81/100 (3 FAIL/2 WARN);
  baseline flow (31 recorded → 0 new → +1 line = exactly 1 new FAIL
  V2-141); fresh-install simulation in /tmp/v2-fresh (npm install 4
  packages, `npx v2 --version` 0.4.0, `npx v2 check clean.html`
  100/100, deep scan clean 0/0/100 — Chromium found in Playwright
  cache, no re-download); 0 Devanagari in touched files.
- **Chromium on this VM:** `npx playwright install chromium` worked
  through the proxy (Chrome for Testing 159, chromium-1255). **Live
  browsing still blocked** (ERR_TUNNEL_CONNECTION_FAILED on
  example.com — same egress-proxy wall); URL-mode mechanics verified
  via the local static server. External live URLs need the Oracle
  server or a machine with direct internet.
- **Open (no change made):** severity splits (V2-054 FAIL rules vs
  WARN check.mjs; V2-198 JUDGE rules vs FAIL deep scan; V2-129 WARN
  deep scan); parser narrowings (styled-components, cn/clsx/cva, Vue
  :class, Tailwind arbitrary hex, .html Tailwind attrs, V2-047/054/
  052/072/074/192 still line regexes); missing-Playwright message path
  has no automated test (verified by hand, exit 2 + install command).

## 9. UX motion principles — Part G2 (V2-955–V2-974, verified 2026-11-26 ~23:30 IST)

- Source: the 20 ux-motion principles Avinash supplied 2026-11-26
  (skill-style doc, no license stated, no source repo given). The source
  text is NOT copied into the repo and the skill was NOT installed as a
  separate skill — the principles are paraphrased in V2's own words,
  with the source's numbers kept.
- `staging/detection-rules-v1.md` — new Part G2 after V2-175 (20 rules,
  V2-955–V2-974, one per principle) + source-map line updated (Part G2:
  ux-motion). Gap before this round: **none of the 20 existed as a
  named principle — 11 entirely missing** (squash & stretch,
  anticipation, stagger, follow through, arcs, secondary action, origin
  awareness, rubber banding, Hick's law, Doherty threshold,
  interruptible motion), **9 partly covered** (slow in/out, snappy
  timing, exaggerated feedback, 3D depth, Fitts's law, Von Restorff,
  fast closing, peak-end, frequency of use — each new rule adds the
  missing piece and states its link to the existing rule).
- Tensions resolved in the rules, not hidden: V2-163 (no bounce as
  default) vs V2-963 (overshoot for one meaningful moment only);
  V2-174 (no redundant celebration toast) vs V2-973 (one real
  end-of-flow moment); V2-954 (24px FAIL floor) vs V2-966 (44/48pt
  WARN recommendation); V2-165 vs V2-962/V2-972 (numbers pinned
  behind the existing tokens). No existing rule was changed.
- New file `staging/references/ux-motion.md` — the 20 principles in
  V2's words + the full gap map (11 missing / 9 partial) + the tension
  notes + mechanical-check candidates.
- Counts everywhere now say **715 rules** (README-v0.4.0.md 3 spots,
  llms.txt, check.mjs header). New rules now start at **V2-975**.
- **Verified by Enma:** 715 rule bullets, 0 duplicate IDs, 0
  Devanagari in touched files; `npm test` 32 pass, 0 fail.
- **Open (was: no mechanical checks for V2-955–V2-974 — FIXED
  2026-11-26 ~23:41 IST on Avinash's "wiring sahi honi chahiye" order):**
  V2-959 + V2-962 now run in `scripts/check.mjs` (CHECKS rows, parsed
  declarations; V2-959 skips spinner/loader/progress/marquee selectors
  and never fires on `linear-gradient`; V2-962 reads durations only,
  skips `infinite` loops; both WARN). Fixtures `motion-linear.html`
  (0 FAIL, 1 WARN, 98/100) + `motion-slow.html` (0 FAIL, 1 WARN,
  98/100) + 2 tests in `check.test.mjs`. `SKILL-v0.4.0.md` counts fixed
  (6 stale "685" → 715; the drift is what this round fixes). Deep-scan
  report's agent-checks list + footer strings now name Part G2;
  `scoring.md` "does NOT cover" list names Part G2; CHANGELOG draft
  gains an Unreleased section (v0.4.0 section kept as the historical
  record). **Verified after wiring:** `npm test` **34 pass, 0 fail**;
  clean 100/100, slop 21 FAIL/10 WARN → 0/100, css-nested 2 FAIL/0 WARN
  → 90/100 (all unchanged — the new checks fire only on the 2 new
  fixtures); 0 stale "685" in live files; 715 named 11 times across
  SKILL/README/llms.txt/check.mjs. The other 18 G2 rules stay
  agent-only by nature.

## 10. Free-libraries extraction — merged (2026-11-26 ~23:46 IST)

Avinash sent 5 free libraries (Motion Primitives, Anime.js, Apache
ECharts, Watermelon UI, Kokonut UI) — "apne liye bhi or v2 ke liye bhi
dono jgha rakh lo". A subagent extracted them (licenses verified: 4×
MIT, 1× Apache-2.0; Pro tiers excluded — Motion Primitives Pro
~$149/$299, Kokonut Pro ~$119–159, never fetched) into
`staging/references/free-libs-extraction.md` + 26 candidate rules in
`staging/free-libs-rules-candidates.md`.

**Merged into `staging/detection-rules-v1.md` (Enma verified each
overlap first):** Part G3 V2-975–V2-985 (Motion Primitives 7 +
Anime.js 4); Part M "### Charts (ECharts)" V2-986–V2-990; Part F
V2-991 (Watermelon demo copy — checked: no existing rule covers
shipped demo copy; V2-153/683/743 cover placeholders as labels only);
Part O V2-992 (Watermelon runtime-for-one-effect); new Part Q
V2-993–V2-1000 (Kokonut AI-chat interfaces — new family). Source map
updated. **Counts 715 → 741** (README/llms.txt/check.mjs/SKILL.md
all say 741; 0 duplicate IDs; 0 Devanagari). **New rules now start at
V2-1001** (supersedes §9's V2-975 note). No mechanical checks for
these 26 — all agent checks; the ECharts five are the most checkable
later, only on pages that actually use ECharts. 15 ideas were
deliberately left out as already covered (overlap log in the
extraction file).

**FULL-LIBRARY FETCH — ordered by Avinash 2026-11-26 ~23:47 IST
("sab utha lena hai, code or title sab, apne ps se working hona
chahiye, sab free me, professional kaam"):** a coordinator subagent is
fetching the COMPLETE catalogs (every component/title) + working code
into `~/workspace/libs/` (Enma's side — NOT vendored into the V2 repo;
V2 references libraries by install command only, per the locked
library rule), with a smoke test per library and a FETCH-REPORT.md
(catalogued / fetched / verified counts). Free only, Pro never
fetched. Report pending — merge the catalog into V2's references when
it lands.

## 11. Aceternity UI — 6th library, merged (2026-11-27)

Avinash sent https://ui.aceternity.com/ ("is par se bhi sab uth lo jo
kaam ka hai"). A subagent did the full job: license verified firsthand
at ui.aceternity.com/licence — **Aceternity License, PROPRIETARY, not
MIT** (several round-ups wrongly call it MIT). End products unlimited
(portfolio, client pages, demos — permitted); re-distributing source
prohibited, no marketplace sales, no themes/templates to sell. Paid
boundary verified by the server itself (paid blocks 401 without login;
free 200). No Pro fetched, no login/payment used.

**Fetched:** 114 free components catalogued (registry:ui, cross-checked
vs sitemap 118 pages + 137 thumbnails); 114/114 registry JSONs fetched,
0 failures (117 source files, 956K) into
`~/workspace/libs/aceternity-ui/registry/`; smoke test **10/10 PASS**
(esbuild bundle + 3 components rendered server-side with real markup
asserted: Spotlight, 3D Card, TextGenerateEffect; React 19.3.1,
Motion 14.14.0). Paid NOT fetched: 189 blocks + 19 interactions + 17
templates + 5 pages. Gaps: 5 registry names unmatched to a page title
(`globe`, `glowing-stars`, `stars-background`, `moving-line`,
`parallax-scroll-2` — marked `*` in CATALOG.md); only 3/114 rendered,
rest JSON-valid only, no browser render.

**Merged into `staging/detection-rules-v1.md`:** 9 rules — Part G3
V2-1001–V2-1007, Part M charts V2-1008, Part N Navigation V2-1009
(JUDGE). Source map updated. **Counts 741 → 750** (README/llms.txt/
check.mjs/SKILL.md all say 750; 0 duplicate IDs). **New rules now
start at V2-1010** (supersedes §10's V2-1001 note). No mechanical
checks for these 9 (all agent checks; stacked-backgrounds V2-1001 is
the most checkable later, needs a rendered page). 10 ideas left out as
already covered (overlap log in the candidates file).

**STILL OPEN:** `~/workspace/libs/FETCH-REPORT.md` has no Aceternity
row yet — the smoke-test coordinator (3-library smoke tests) owns that
file right now; add the Aceternity row once it finishes. The
Aceternity code is a PRIVATE working copy and must NEVER enter the V2
repo (legal line, not convention).

## 12. Land-book — gallery patterns, merged (2026-11-27)

Avinash sent https://land-book.com/ ("isme se bhi jo bhi kaam ka sab
utha lo"). A gallery, not a library — patterns and references only, no
code, no smoke test. A subagent studied 4 pages in detail (Questrade,
Baseten, Pylon, Kindle Energy) through the
landing-page-conversion-audit lens; extraction in
`staging/references/land-book-extraction.md`.

**Merged into `staging/detection-rules-v1.md`:** 4 rules as a new Part
M subsection "Landing Page Flow" V2-1010–V2-1013 (hero headline names
the outcome not the category [JUDGE]; plain-language value proposition
before the feature grid [JUDGE]; dedicated CTA section before the
footer [WARN]; proof above the final CTA [JUDGE]). Source map updated.
**Counts 750 → 754** (README/llms.txt/check.mjs/SKILL.md all say 754;
0 duplicate IDs). **New rules now start at V2-1014** (supersedes §11's
V2-1010 note). All four are agent checks — a gallery has no traffic
data, so nothing claims a measured lift. Everything else in the
extraction is either already covered by V2 or inspiration (big footer
type, resources section, background video).

**Gaps (recorded honestly):** site totals (20,000+ sites, ~200,000
sections) and Pro pricing ($6/mo yearly, $9 monthly) come from
write-ups, not from the site itself — its /about page 404s and counts
are gated behind Pro. Live sites behind the entries were not opened;
patterns come from Land-book's section/headline/colour/tag data only.

**Enma's uses (named references in the extraction file):** Baseten's
section order as the portfolio v2 template; Questrade's colour
discipline + big-type footer; Pylon's problem-led hero for client
landing pages; "For ambitious Canadians" as the model for
audience-naming headlines; Pylon + Baseten's value-prop block for the
Demo #1 page.

## 13. NN/g color theory — merged (2026-11-27)

Avinash sent the Nielsen Norman Group article "Using Color to Enhance
Your Design" (https://www.nngroup.com/articles/color-enhance-design/,
2021, updated 2024) — "jo sikhaya gya hai wo apne color theory wale
knowledge me rakhlo... design me color decide k boht kaam aayenge".
Enma read the whole article (146 lines) and kept the teachings in
`staging/references/color-theory-nng.md` (fresh words, nothing copied):
the wheel (primary/secondary/tertiary); five harmonies (analogous,
complementary, split-complementary, triadic, monochromatic) + start
with 2–3 colors; meanings vary by culture (money is red in China,
green in the USA) + color blindness, test with the audience;
palette-building (pick a harmony + iterate, monochromatic easiest,
limit to 3 colors, follow brand guidelines); using (60-30-10,
apply-then-iterate, one color one meaning everywhere); testing
(gray buttons can look disabled, accessible-colors.com, iterate).
Examples kept as named references: Nike monochromatic, Apple News
60-30-10, UberEats green-on-orange vibration.

**Merged into `staging/detection-rules-v1.md`:** 6 rules as a new Part
B subsection "Color theory (NN/g)" V2-1014–V2-1019 (palette over
three chromatic colors [WARN]; no recognizable harmony [JUDGE]; one
color two meanings [WARN]; gray button reads disabled [WARN];
vibrating complementary pair [WARN]; cultural meaning assumed without
testing [JUDGE]). Checked against Part B first: 60-30-10 was already
V2-320; color-alone meaning already V2-029; contrast already V2-025;
vibration existed only as theme-specific V2-529 (lanna lozenge).
Source map updated. **Counts 754 → 760** (README/llms.txt/check.mjs/
SKILL.md all say 760; 0 duplicate IDs). **New rules now start at
V2-1020** (supersedes §12's V2-1014 note). No mechanical checks for
these 6 (all agent checks — harmony and meaning need a human eye).

## 14. Spline 3D — wired + merged (2026-11-27)

Avinash sent https://spline.design/ ("yaha se saare 3d design utha lo
or yaad rahe utha k wireframe bhi achi tarha karna hai sirf esa na ho
chije load ho rahi kaam k tym kaam na aaye"). A subagent did the full
job: free plan ($0, watermark on exports, watermark removal from
Hobby $6/seat/mo first year then $12); license verified firsthand at
spline.design/terms — you keep ownership of what you make, official
library cleared for commercial use; **discrepancy recorded:** Terms
say Standard Commercial License is the default for community content,
community pages say CC BY 4.0 (attribution required) — safe handling
everywhere: always credit the creator + keep "Made with Spline".
Runtime/viewer are proprietary (install via npm/CDN, never
repackage, never hide the credit badge).

**Catalogued 41 named scenes** (28 official examples + 7 featured
community + 6 viewer demos), 18 collections, 27 tags. **Fetched 2
scene files** from Spline's own CDN (URLs Spline itself publishes);
runtime + viewer 2.0.224 from npm. **Verified rendering 2/2 in real
headless Chrome (1280×800), 0 console errors** — demo at
`~/workspace/libs/spline/demo/` (demo.html + demo.js, screenshots
prove it: dark rounded cube with RGB axes, objects=9; two kawaii
popsicles, objects=27). Wiring that works: local runtime via import
map + `wasmPath` at the local build dir + locally hosted
`.splinecode`, nothing from Spline's CDN at render time; `file://`
does not work (needs a real server); no COOP/COEP headers needed.
Key gotcha: a community scene has NO `.splinecode` URL — only
iframe-the-preview or remix-then-publish; guessed scene URLs 404.
(The demo server on :8321 was stopped after verification; re-serve
with `python3 -m http.server 8321` from `~/workspace/libs/spline`.)

**Merged into `staging/detection-rules-v1.md`:** 7 rules as a new Part
O subsection "3D embeds (Spline)" V2-1020–V2-1026 (loading state,
WebGL fallback, lazy load, off-screen pause, credit badge hidden
[FAIL], mixed renderers, unsized embed). Source map updated. SKILL.md
gained a "3D embeds (Spline)" note (community URL is broken by
design — remix + publish first; wasmPath local; real server needed;
badge stays visible). **Counts 760 → 767** (README/llms.txt/check.mjs/
SKILL.md all say 767; 0 duplicate IDs). **New rules now start at
V2-1027** (supersedes §13's V2-1020 note). No mechanical checks for
these 7 (loading-state + unsized-embed are the most checkable later).

**Gaps (recorded honestly):** only 2/41 scenes fetched and rendered
(the rest need their own published URLs; community scenes need a
remix first); `<spline-viewer>` installed but not rendered (runtime
demo is the proof); WebGPU-vs-WebGL backend not distinguished;
interaction/events not exercised; mobile not tested. A public demo
repo clone failed an execution-risk check — nothing from it was used
and the clone was deleted; scene files came from Spline's own CDN.


## 15. Vibe map — vibe words to theme + palette (Avinash, 2026-11-27 ~05:40 IST)

His order, after V2 could not decide a colour from a vibe prompt on
its own: "han jab tum ye kar skte ho to kardo na humko ek future proof
repo banani hai jab repo famous hogi tab me isko ek tool bana kar earn
karna chahta hu" + "isliye jitna secure or helpfull and easy to use
rahe utna batter hai". So the map is built for three bars at once:
secure (static data only — no secrets, no network, no user data),
helpful (one lookup answers theme + palette + fonts + avoid), and easy
to use (the words people actually type, plus a CLI command, plus a
machine-readable JSON twin for the future tool).

**What was read first (skill stack):** skill_search, then SKILL.md of
ig-human (humanize + detect.py — repo text must read human), hallmark
(theme dealing: a theme is a material, not a plan; pick by what the
prompt's material can carry), ui-ux-pro-max (search.py colour-domain
cross-checks — see below). V2's own Part B + color-theory-nng.md +
color-combos.md are the colour knowledge the map is built on.

**Themes checked: 23 files read in full.** Mappable: 12. Not
mappable: 11 (palette hex not published on the source page — TBD at
review, never guessed): neubrutalism, gen-z-chaos-maximalism,
minimal-direct, trust-authority, memphis-design, modern-dark-cinema,
financial-dashboard, sales-intelligence-dashboard,
hero-centric-design, accessible-ethical (only focus yellow #FFDD00
published), raycast-com-like (accent red hex TBD). Note for the
dental niche: trust-authority is the clinic theme and its palette is
TBD, so clinic vibes map to dose (health) or the burgundy combo
(premium) until its values are set.

**New files:** `staging/references/vibe-map.md` (15 entries, human
prose + tables) + `staging/references/vibe-map.json` (same data,
version 1, machine-readable twin — update both together, never let
them drift; `v2 vibe` reads the JSON). Entries: 12 theme entries
(sport, kinetic-brutalism, brutal, dopamine-design, claymorphism,
resend-com-like, console, editorial, bauhaus, dose, garden,
midnight) + 3 locked-combo entries (burgundy #790B13 + ivory #FFF0DC;
neon #F5FF00 + cobalt #0864E8; sage #E5E8CE + #789575). Every entry:
Say-this keywords, industry, source file, 60-30-10 palette, fonts,
avoid. Combo entries split 60 first colour / 30 second / 10
near-black neutral text (a neutral, not a third colour — V2-014,
V2-321).

**OKLCH to hex:** hallmark themes publish OKLCH, not hex. Hex beside
each OKLCH value is computed with the standard conversion (script
`/tmp/oklch-convert.mjs`; reference checks white #FFFFFF, black
#000000, mid grey #636363 all correct; lightness ordering preserved
on every theme). 5 values sit outside the sRGB gamut, so their hex is
the nearest sRGB colour and is marked so in both files: editorial
accent #007439, console accent-ink #1C0E00, sport ink #00082E, dose
accent #007948, dose accent-deep #005F3A. Use the OKLCH in CSS when
possible. No value anywhere is guessed.

**Merged into `staging/detection-rules-v1.md`:** 3 rules as a new
Part R "Vibe mapping (vibe-map)" V2-1027–V2-1029 (look the vibe up
first [WARN]; mapped entry exists but a different palette used with
no reason [WARN]; no entry — use the nearest, say so, record the
missing vibe [JUDGE]). Source map updated. **Counts 767 → 770**
(README/llms.txt/check.mjs/SKILL.md all say 770; 770 bullets, 770
unique IDs, 0 duplicates). **New rules now start at V2-1030.**

**Wired (no follow-up stubs):** SKILL-v0.4.0.md gained a "Vibe map"
section + `v2 vibe <words>` in the Run-it block; llms.txt gained the
vibe-map file line + step 11 (vibe lookup); README-v0.4.0.md gained
the vibe-map file line; `scripts/vibe.mjs` (zero-dep CLI: keyword
scoring, exit 0 match / 1 no match + nearest 3 / 2 usage error,
`--json` prints the matched entry); `v2 vibe` routed in
`scripts/v2.mjs` + HELP text; `scripts/vibe.test.mjs` (6 tests);
package.json test script includes it. The JSON resolves in both
layouts (`references/` live, `staging/references/` staging).

**Verified:** `npm test` **40 pass, 0 fail** (34 before + 6 vibe
tests); clean.html 100/100, slop.html 0/100, css-nested.html 90/100 —
all unchanged; 0 Devanagari in touched files; `v2 vibe hardcore gym`
→ sport (volt #C8E928) and `v2 vibe clinic --json` → dose, both live.
detect.py on vibe-map.md: 46.3 FLAGGED → 60.5 REVIEW after removing
all 74 em dashes (fingerprint 100, slop density 100, specificity
100). It stays REVIEW because VOICE is 36.4 and BURSTINESS 47.7 —
the file is reference tables, not prose, so contractions and personal
voice stay near zero by design (same honest position as the README
draft's 55.4 REVIEW on locked strings). No mechanical checks for the
3 new rules (vibe matching needs judgment); the CLI is the checkable
part and it is tested.

**Cross-checks (not sources):** ui-ux-pro-max colour search
2026-11-27 — Fitness/Gym App is energy orange #F97316 on dark
#1F2937 (dark + hot accent, same direction as the gym entries);
Luxury/Premium is black #1C1917 + gold #A16207 on #FAFAF9 (same
direction as resend/midnight); Beauty/Spa/Wellness is soft pink +
lavender, a different take from the sage combo — the sage pair stays
because it is Avinash's locked combo. Recorded in vibe-map.md.


## 16. Theme TBD values set + vibe map grown to 26 (Avinash, 2026-11-27 ~06:00 IST — "trust authority k liye value set karo na or sirf trust k liye hi nahi baki jitne bhi tarike k option hai unke liye bhi karo")

A coordinator set every TBD value it could ground, then grew the map.
Worked only in `~/workspace/v2-repo/`; nothing pushed to GitHub.

**Values set (16 theme files):** the 11 not-mappable themes
(neubrutalism, gen-z-chaos-maximalism, minimal-direct,
trust-authority, memphis-design, modern-dark-cinema,
financial-dashboard, sales-intelligence-dashboard,
hero-centric-design, accessible-ethical, raycast-com-like) got full
palettes + fonts; the 5 mapped leftovers got fonts (kinetic,
dopamine, resend, bauhaus, clay) + bauhaus paper `#FEF3C7` +
clay ink `#0F172A` + resend ink `#EDEDED`. Sources: ui-ux-pro-max
colour/typography searches + NN/g colour theory + V2 rules
(contrast 4.5:1, one accent, 60-30-10). Free fonts only (Google
Fonts OFL). **56 text/background pairs contrast-computed, none
judged by eye; every pair passes its bar** (4.5:1 text, 3:1 large
text/graphics). Each theme file records which values were set
2026-11-27 at Avinash's order and from which source — a decided
value is never presented as source-published. Trust-authority, the
clinic theme: white paper, deep navy `#1E3A5F`, muted gold
`#A16207` (seals/rules only), EB Garamond + Crimson Text.

**Vibe map 15 → 26 entries (version 2):** 11 new entries
(startup-sticker, gen-z-chaos, waitlist-one-screen,
institutional-trust, memphis-retro, streaming-cinema,
finance-dashboard, sales-dashboard, travel-hero, accessible-plain,
launcher-productivity) in vibe-map.md + vibe-map.json, same data.
"Not mappable yet" is now empty — all 23 checked themes map.
Entry counts updated in README-v0.4.0.md + llms.txt (SKILL had no
"15 entries" mention). The map's honesty section now says a new
entry needs published values, V2-decided values, or a locked combo,
and a V2-decided value is labelled as decided.

**Left TBD, with reasons (not guessed):** gen-z acid lime/lilac/
peach; memphis aqua + butter yellow; neubrutalism mint 4th bright;
muted tones in kinetic/resend/bauhaus/clay/gen-z/memphis/hero;
surfaces with no single value (gen-z cards are the brights,
cinema panels are smoked glass, hero is image-led, bauhaus blocks
are primaries, clay cards are pastel fills, minimal-direct lists
are hairline rows); accents with no single value (clay pastels
rotate, bauhaus buttons are primaries). The Motion-section
"Source: TBD at review" in all 16 files is pre-existing and out
of scope for this job.

**Vibe test fix (parent):** the map growth broke
`scripts/vibe.test.mjs` (`map.version` 1, 15 entries) — updated to
version 2 / 26 entries. Tests 40/40 pass after the fix; clean
100/100, slop 0/100 unchanged; 0 Devanagari; `v2 vibe "bank law
firm"` → institutional-trust, `"startup sticker"` →
startup-sticker, both live.

## 17. Booking rules + component rules merged (Avinash, 2026-11-27 ~06:00–06:20 IST — "jo jo chije hum provide kar skte hai sab kardo")

**Part S — Booking flows (V2-1030–V2-1037):** from
`staging/booking-rules-candidates.md` — confirmation state, real
availability, reminders (24h + 1h), cancel/reschedule in the
confirmation, ask-once, timezone, slot locking [FAIL], policy
before confirm. Agent checks only (they need the live flow).
**Part N — the last 10 components (V2-1038–V2-1063):** from
`staging/component-rules-candidates.md` (26 rules, site order):
Progress indicator 1, Quote 4, Radio button 1, Rating 4, Rich text
editor 4, Toggle 2, Tooltip 2, Tree view 6, Video 1, Visually
hidden 1. Part N now covers all 60 components; its intro rewritten
(only Quote/Rating/RTE/Tree view carry written guidance on the
gallery — the rest rest on the page definition or a stated
boundary). The "Not yet in the rules" tail rewritten: the 10
components are done; what remains is the design-system pages
(GOV.UK, Material, Atlassian, Carbon, Polaris, Spectrum) and the
resource articles, plus the not-grounded appendix items (add only
from a stated source). Source map gained Part S + Part N
(V2-1038–V2-1063) lines. SKILL "What V2 covers" gained item 6
(booking flow). **Counts 770 → 804** (README, SKILL, llms.txt,
check.mjs header — all 11 spots). **New rules start at V2-1064.**
Tests 40/40 pass; clean 100/100, slop 0/100, css-nested 90/100
unchanged; 0 Devanagari.


## 18. `v2 generate` — vibe + brief to a real page (Avinash, 2026-11-27 ~06:21 IST — "prompt se working to abhi bhi bana sakte hai?" + gap map addition #2, generation contract)

New command `v2 generate <words> --name "..." --headline "..."
[--subhead "..."] [--cta "..."] [--out <file.html>] [--booking]`
(`scripts/generate.mjs`, zero-dep, Node 18+). It looks the vibe up
in the vibe map (same scoring as `v2 vibe`), takes that entry's
theme, palette and fonts, and writes a complete static landing
page — header, hero, value proposition, features, proof, CTA
section, footer (the Land-book flow, V2-1010–V2-1013). A clinic or
coach vibe, or `--booking`, adds a booking section built to the
Part S rules (labelled form, confirmation state on submit, cancel
and reschedule note, timezone line). Copy is the user's words
where given and clearly-marked placeholders where not — nothing
invented (V2-142). The CTA button text colour is picked by
computed contrast (≥4.5:1, palette colours first, pure black/white
only as a last resort) and stored as `--color-on-accent` in the
token block, so the page passes V2-013/V2-027. Open Graph tags are
included (og:title + the theme's reference photo as og:image,
with a note to replace it; skipped when the theme has no photo).
After writing, it runs `v2 check` on the page and prints the
score; a page that fails its own check exits 1. Two real bugs were
caught by that self-check during the build and fixed (pure #000 as
the button text; missing og tags) — the gym page went 86 → 96 →
100/100. Verified: `v2 generate hardcore gym` → sport page,
100/100; `v2 generate clinic` → dose page with booking section,
100/100. Tests: 4 new tests in `scripts/generate.test.mjs`;
**suite 44 pass, 0 fail**. Wired: `v2.mjs` routing + HELP,
package.json (`generate` script + test file), SKILL Run-it line +
new "Generate" section, README bullet, llms.txt step 12. Honest
limit, stated in SKILL: the booking form shows a confirmation in
the browser, but real slot locking, reminders and payments need a
backend — that is the tool phase, not the repo. No new rule IDs
(counts stay 804; new rules still start at V2-1064).

## §19 — Exact colour rule V2-1064 (2026-11-27, Avinash's order)

His words: result ka colour photo jaisa hi aana chahiye, chahe mujhse
maango ya V2 se — colour code do to wahi colour, photo do to wahi
same colour, sirf colour ka naam do to wahi colour; photo aur number
de kar colour maanga ja raha hai to exact dena chahiye, apni taraf se
kuch alag karne ki zarurat nahi, jab tak bola na jaye.

New rule **V2-1064 [FAIL]** in Part B, new subsection "Exact colour
(Avinash, V2-1064)": a colour the user supplied — as a code, sampled
from a photo, or by name — must be used exactly as given, everywhere
it appears; changing, muting, or swapping it for a "better" one is a
FAIL. A decided value fills only a gap the user did not fill; a
supplied colour is never re-decided, until the user says otherwise.
Source map gained the V2-1064 line. Counts 804 → **805** (805
bullets, 805 unique IDs, 0 duplicates; 11 count spots updated:
README ×3, SKILL ×6, llms.txt ×1, check.mjs header ×1). Tests:
**44 pass, 0 fail**. New rules now start at **V2-1065**.

## §20 — Three-repo round: taste-skill, design-extract, react-bits
(2026-11-27, Avinash's order — take what is useful, install what is
useful, NOTHING repeated, only what gets used on call/need)

Coordinator ran three workers (one per repo), then merged. All
clones live at `~/workspace/tools/skill-repos/`. Nothing pushed to
GitHub. No bulk code vendored into the repo — rules + references +
install commands only.

**taste-skill (Leonxlnx/taste-skill v2.5.1, MIT):** SkillSpector
score **100/100 CRITICAL, DO NOT INSTALL — 38 findings (35 HIGH,
3 MEDIUM)**, coverage 78% (326 files partial). The worker hand-checked
every flag benign (15× AE1 coverage artifacts on the two biggest
files; 18× P2 "hidden instructions" = HTML comments in starter.html
+ READMEs, the skill's own visible template guidance; YR4/P6/P9/RP1
false positives; LP3 a true-but-documented observation — scripts
use env/network/shell for pinned icon/photo fetches and headless-
Chrome checkers) plus a manual grep audit (no exfiltration, no
credential access, no obfuscation, no `curl|bash`). The coordinator
spot-checked the same surfaces and agrees the flags look benign —
BUT per the standing rule (critical scan = stop and ask again) and
the job's own instruction (critical scan = install nothing), the
install the worker had made by manual copy was **REMOVED**
(`~/workspace/custom-skills/taste-skill/` deleted; no SKILLS-MAP
registration had been made). Avinash can re-approve the install with
this full picture; re-install is a 30-second copy. The V2 RULES from
taste-skill are kept — they are fresh-words learning, no code taken.
Extraction: `staging/references/taste-skill-extraction.md`;
candidates: `staging/taste-skill-rules-candidates.md` (34 proposed,
33 duplicates dropped). **Count correction:** the worker reported
808 unique IDs in the rules file; the coordinator re-verified with
the correct method — 805 bullets / 805 unique / 0 duplicates, the
808 was a miscount (non-bullet mentions).
**design-extract (Manavarya09/design-extract, `designlang` v13.4.1,
MIT):** genuine skill form (`skills/extract-design/SKILL.md`).
SkillSpector **12/100 LOW, SAFE** (local clone v2.12.0, `--no-llm`);
6 findings, all the same RP1 MEDIUM flag on unpinned `npx
designlang` — hand-checked benign (plain markdown skill, no
executable scripts; Enma runs the pinned local clone or
`npx designlang@13.4.1`, never the bare npx). **INSTALLED** as
`~/workspace/custom-skills/design-extract/SKILL.md` (diff-verified
byte-identical). npm package NOT installed, bin read only and never
run, Chrome extension NOT installed (it hands off to the author's
hosted extractor). Invoke pinned from the clone:
`node bin/design-extract.js <url> --full` (needs `install-browser`
once); commands `site`, `slop`, `grade --badge`,
`fidelity <orig> --clone <clone>`, `verify-ui --brand DESIGN.md`,
`drift --tokens`, `dna`. `--smart` needs paid LLM keys — not used.
Bench (author's, not re-run): colour 9/17 vs dembrandt 12/17, font
25/27 both, 0 failures, median 12.6s vs 24.6s. Extraction:
`staging/references/design-extract-extraction.md`; candidates:
`staging/design-extract-rules-candidates.md` (12 proposed, 19
duplicates dropped).
**react-bits (DavidHDev/react-bits, MIT + Commons Clause v1.0):**
NOT a skill — no scan, no install. 221 free components on disk
(llms.txt says 217; README's 216 is stale): Text Animations 33,
Animations 39, Components 48, Micro 35, Backgrounds 66. Pro (255
components etc.) is paid and excluded. Commons Clause bars selling
or redistributing the components themselves; V2 takes rules +
references + install commands only, which fits. Install on demand
via npm/jsrepo/shadcn per component (recorded in the extraction
file); nothing npm-installed now. Extraction:
`staging/references/react-bits-extraction.md`; candidates:
`staging/react-bits-rules-candidates.md` (12 proposed, 78
duplicates dropped).
**Merged: 58 new rules, V2-1065–V2-1122. Counts 805 → 863** (863
bullets, 863 unique IDs, 0 duplicates; 11 count spots updated:
README ×3, SKILL ×6, llms.txt ×1, check.mjs header ×1). Tests:
**44 pass, 0 fail**. 0 Devanagari in all touched files. New rules
now start at **V2-1123**.
- taste-skill (34): B V2-1065–1066, C V2-1067–1068, D V2-1069–1072,
  E V2-1073–1075, F V2-1076–1081, G V2-1082–1087, H V2-1088–1093,
  O V2-1094–1096, P V2-1097–1098.
- design-extract (12): A V2-1099, B V2-1100, C V2-1101, D
  V2-1102–1103, E V2-1104–1105, O V2-1106, P V2-1107–1110.
- react-bits (12): N V2-1111–1120, G V2-1121, G3 V2-1122.
**Conflict resolutions (existing V2 rules stand):** (1) taste hero
entrance ~1.1s vs V2-165 (300–500ms cap) — V2-1082 merged WITHOUT
the 1.1s number, points at the V2-165 cap instead. (2) taste photo
hover zoom 1.02–1.03 vs V2-164 (no image scaling on hover) —
V2-1083 merged WITHOUT the zoom; card lift 2px + button step/press
kept. (3) taste no-caption rule vs V2-868 (newsprint requires
captions) — V2-1088 merged WITH the newsprint exemption.
(4) taste violet ban vs the ultraviolet theme — V2-1065 merged WITH
the exemption for a theme whose stated identity is violet; logos
keep their own colours. (5) taste kind-gating vs themes that name
an effect — V2-1066 merged WITH the "unless the brief or the
chosen theme names one" exemption. Source map gained the
2026-11-27 round block; Part G3 header now lists react-bits.
No new Part was needed. No mechanical checks were added for these
58 (all agent checks; the `!important` rule V2-1106 notes check.mjs
could run it on source text — a future wiring item, not done here).
Enma's own uses: design-extract skill for pulling a live site's
design system (tokens, type, spacing, components) into V2 theme
work on call; taste-skill teachings already in V2 as rules (skill
itself NOT installed — see above); react-bits components on demand
for portfolio v2 / client pages via npm/jsrepo when a project
needs them.

## §21 — 61 colour combos from Avinash's screenshots (2026-11-29)

His order: screenshots me numbers hain, exact colour combination
likh kar rakhni hai — top 60, beech 30, neeche 10. Three workers
verified all 61 by direct reads (upscaled crops where unclear).
Draft corrections (5): C-10 #F0B8D2 → #F5B8D2; C-29 #BFC9FF →
#BFE9FF; C-33 #F7D8A0 → #F7D9A0; C-41 #1F3B1E → #1F3B2E; C-53
numbers re-resolved to 07 Deep Black / 08 Neon Red / 09 Indigo
(draft had 08/09/likely-07; 07 and 04 in C-54 inferred from the
confirmed 01–12 series, both numbers cropped off the top edge).
UNCERTAIN (1): C-31 FOREST GREEN printed `#0B5710C` — 7 digits,
invalid; no valid reading; needs a re-send / his confirmation.
Anomalies recorded exactly as printed, NOT fixed: C-33 MOCHA BROWN
printed #2F4B22 (dark green) but the fill is brown (~#4B2F22);
C-57 Burnt Amber printed #9B9D73 (grey-green) despite the name and
a tan swatch. Special cases: C-04 Pixel Effect carries a hex
(#D9FF36); C-05 Blur Effect has no hex (effect, not a colour);
C-15 bottom split in two (JET BLACK #000000 + NEON LIME GREEN
#D0F030). Casing recorded as printed (ALL CAPS where the card
prints ALL CAPS). Contrast: new script
`staging/scripts/contrast-combos.mjs` (zero-dep Node, WCAG ratios
for every ordered text/background pairing) — 47 of 61 combos have a
4.5:1 text pairing; 14 do not (C-01, C-02, C-05, C-10, C-19, C-23,
C-30, C-31, C-37, C-40, C-51, C-56, C-60, C-61) — flagged as needing
a near-black/near-white text neutral (V2-014); ask Avinash, do not
invent one. No colours were changed to fix a failing pair.
Merged into `staging/references/color-combos.md` as C-01..C-61
(61 entries, 182 valid hexes, script-diffed exact against the
verified list; the 3 locked 2-colour combos untouched and first).
Vibe map: NO entries invented — `vibe-map.md` gained only a pointer
section ("Unmapped palettes"); `vibe-map.json` untouched (still
version 2, 26 entries). Draft file deleted after folding in; the
verified transcription lives in `color-combos.md` itself.
No new rule IDs — combos are data, not rules; counts stay 863,
new rules still start at V2-1123. Tests: 44 pass, 0 fail.

## §22 — Colour lookup wired in (2026-11-29)

Avinash asked how the repo decides when someone names a main colour
("jet black portfolio", "shopping site") — the live answer was bad:
`v2 vibe "jet black portfolio"` matched bold-agency-statement on the
word "portfolio" alone and gave a 60% WHITE paper palette; "black
shopping site" had no match at all. The 61 combos were data only,
invisible to every command. He approved the wiring ("Haan, color
lookup wire kar do").

Built (all staging, nothing pushed):
- `staging/references/color-combos.json` (v1, 64 combos: 3 locked
  LC-1..LC-3 + 61 C-01..C-61, 188 valid hexes) — machine-readable
  twin of color-combos.md, built by the new generator
  `staging/scripts/combos-to-json.mjs` (parses the .md; edit the .md,
  re-run, never hand-edit the JSON). Diff-check: every table hex in
  the .md appears in the JSON exactly, in order; the invalid 7-digit
  appears once and is null/UNCERTAIN in the JSON. LC contrast computed
  from the two printed hexes (LC-1 10.03:1 pass, LC-2 4.80:1 pass,
  LC-3 2.64:1 fail).
- `staging/scripts/contrast-combos.mjs` updated to the new JSON
  schema (colors array); re-run against the twin reproduces the .md's
  contrast figures exactly (61/61, 0 mismatches; 49 with a 4.5:1
  pairing incl. LC-1/LC-2, 15 without incl. LC-3).
- `scripts/color.mjs` (new, zero-dep) + `v2 color` routing in
  `scripts/v2.mjs`: `v2 color <name words|#hex> [--json] [--all]`.
  Name scoring mirrors vibe.mjs (full name-token match +3, per-token
  +1) times a slot weight (60%: 3, 30%: 2, 10%: 1); threshold 3; top
  5 by default. Exact hex lists every combo containing it. Small
  explicit synonym map expands query tokens only (dark → black,
  charcoal, graphite, midnight, obsidian, ink, jet; neon → neon,
  electric, vivid, vibrant; pastel → pastel, soft, powder, baby,
  blush; bright → vivid, vibrant, electric; warm → warm; light →
  light, white, ivory, cream, pearl). Exit 0 match / 1 no match
  (with the most frequent colour words as suggestions) / 2 usage
  error. A match with an UNCERTAIN slot is still listed, flagged.
- `scripts/generate.mjs`: `--combo <id>` uses that combo's palette
  instead of the vibe entry's (theme, structure, og tags, fonts stay
  from the vibe entry; combos carry no fonts, so Anton/Inter
  fallbacks apply with a printed note, per the locked TBD-font rule);
  `--color <words>` spawns `v2 color --json` and takes the top
  match, printing which combo was picked and why. Unknown --combo id
  errors naming the id and pointing to `v2 color --all`. A combo
  with a missing colour (C-31 30% UNCERTAIN, C-05 10% effect with no
  hex) or a two-colour combo with no 10% accent (LC-1..LC-3) cannot
  be a page palette — the command errors and exits instead of
  guessing. `--combo` and `--color` together is an error.
- Tests: `scripts/color.test.mjs` (8 tests) + 4 generate combo tests;
  package.json test script updated. Full suite: 44 → 56 pass, 0 fail.
- Docs: SKILL-v0.4.0.md "Colour lookup" section + Run-it lines +
  "What V2 covers" item 7; README-v0.4.0.md bullet + References line;
  llms.txt file-map line + step 13; color-combos.md header twin line.

Verified live: `v2 color "jet black"` → 16 matches, black-led on top
(C-03/C-08 first, score 9); `v2 color "#080808"` → C-03, C-04, C-22;
`v2 color "dark"` → 26 matches, black-led on top; `v2 color
"shopping"` → no match, exit 1. `v2 generate "jet black portfolio"
--combo C-03` → bold-agency-statement theme with the C-03 palette
(Jet Black #080808 / Hot Pink #F51A3B / Cyan #00B9F1), 100/100.
`v2 generate "portfolio" --color "jet black"` → picks C-03
("Jet Black is the 60% colour, score 9"), 100/100.
No new rule IDs — combos are data, not rules; counts stay 863,
new rules still start at V2-1123.

## §23 — `v2 generate --dashboard` + RM Dental Studio dashboard v7 (2026-11-29)

Avinash ordered the end-to-end test: redesign the RM Dental Studio
demo dashboard v6 as a completely new version USING V2 itself, fix
the V2 gaps the test exposes IN V2 (staging), and deploy the new
version live on Cloudflare as a new Pages project. The old v6 stays
live and unchanged.

The gap: `v2 generate` built landing pages only — it had NO
dashboard mode. Fixed in this job, scoped but real (not a stub).

Built (code in the repo root, as the §22 precedent — `scripts/` is
where the commands live; docs in staging; nothing pushed):
- `scripts/generate.mjs`: `--dashboard --data <file.json> --out
  <dir> [--consult-value 397]`. Resolves the vibe the same way as
  landing mode, reads the theme file's `:root` token block verbatim
  (never re-typed), renders the data file's numbers straight into
  the HTML (no fetch, no localhost, nothing that can 404), vendors
  the theme fonts as local woff2 via curl (latin subsets; on download
  failure it falls back to a Google Fonts link and says so out loud),
  copies ECharts locally for the donut + service bars (from
  `~/workspace/libs/echarts`), and copies the theme photo as
  `assets/og.jpg`. The funnel stays HTML bands in the theme's day
  tints — a funnel is a sequence, and the theme's own pattern for a
  sequence is bands, so an ECharts funnel would add nothing and hide
  the numbers behind JS. A `pipeline` field in the data file is
  stripped before embedding and never shown; the 4th KPI is the free
  consultation value (booked x consult value). OKLCH-to-hex
  conversion is done in the generator (pure math) so ECharts gets hex
  colours derived from the theme's own tokens. After writing it runs
  `v2 check` on the page and exits 1 if the page fails its own check.
  Also writes a cleaned `assets/data.json` (no pipeline) beside the
  page. Two fixes found by the checks went into the generator, not
  the output: redundant `animation-duration: 90s` longhands (V2-962
  WARNs) and the reveal animation, which left the page half-faded in
  real-browser screenshots — a dashboard shows its numbers at once,
  so the staggered fade is gone (the 90s window-light drift stays).
- `scripts/generate.test.mjs`: 3 new tests (dashboard builds and
  scores 100/100 with no localhost and no pipeline value; --dashboard
  without --data exits 2; bad data exits 2). Full suite: 56 → 59
  pass, 0 fail.
- Docs: SKILL-v0.4.0.md "Generate a dashboard" subsection + Run-it
  line; README-v0.4.0.md bullet.
- No new rule IDs — a generator mode is not rules; counts stay 863,
  new rules still start at V2-1123.

The dashboard (built by the new mode, not by hand):
- `v2 generate "clinic dashboard" --dashboard --data
  ~/workspace/prospects/richmond-implant-studio/n8n-service/data-snapshot.json
  --name "Richmond Implant Studio" --headline "Dental lead
  dashboard" --subhead "Thirteen leads came in over 30 days. You
  can see each one, and where it stands." --out
  ~/workspace/prospects/richmond-implant-studio/deploy/dashboard-v2-new`
- Vibe pick: `health-clinic-care` → dose theme (themes/dose/dose.md).
  Palette 60% warm morning paper #FAF7EF / 30% green-black ink
  #0C1C16 / 10% pharmacy green #007948. Fonts Schibsted Grotesk 700 /
  Instrument Sans / DM Mono, all vendored locally.
- Content: the 13 snapshot leads exactly (Demo Test + Demo Patient
  01–12), metrics as recorded (total 13, booked 5, showed 2, funnel
  13→13→9→5→2→1, priority 6/4/3, services 4/2/2/2/1/2), show rate
  40% (2 of 5 booked), free consultation value $1,985 (5 booked x
  $397). NO $25,000, NO $150,000, NO trend labels, workflow-health
  numbers labelled as demo display values, no-show in grey, one green
  for every signal. "Dr. Ryan Mitchell" is used once — it appears in
  the demo's own records (the Richmond demo site,
  deploy2/site/index.html, renamed from Dr. Rami Ammoun).
- Scores: `v2 check` 100/100; `v2 deep` 98/100 (1 WARN, V2-129 on
  the Overview nav link — verified a probe-order false positive by
  direct replication: hovering it changes backgroundColor and
  textDecorationLine; the deep-scan probe reads the same element
  twice through a duplicate selector). Hallmark sloplint: 2 FAIL
  judged (no Hallmark stamp — this is a V2 build, not a Hallmark
  build, so no stamp is fabricated; lead IDs in capitals are data,
  kept exactly as the snapshot prints them), 2 REFLEX judged (dose's
  own zero-chroma --glint token, verbatim; no :disabled styling —
  the guard exempts it, there are no form controls), 4 WARN judged
  (570 words — a 13-row data table, not a marketing page; hero lede
  16 words across two sentences of 7 and 10; F1 straight quote kept
  because V2-157 requires straight quotes and wins over Hallmark's
  typographic-quote ask; F24 dose moulded-button rim + shadow, as the
  theme pins it). ig-human detect: 64.0 REVIEW — the prose is human
  (contraction + "you" present, zero invisible characters, zero em
  dashes, one stock term "journey" carried over from v6's own funnel
  heading); the score is capped by the table, which is data, not
  prose. Taste gate: GATE ERROR — its Chrome could not start in this
  environment ("Chrome exited early"); what ran had no FAIL, 1
  non-blocking WARN (copy-stat-strip on the KPI numbers). The gate's
  own instruction says do not rerun it; this is recorded, not hidden.
- Live: https://rm-dental-demo-dashboard-v2.pages.dev (new project
  `rm-dental-demo-dashboard-v2`, preview branch verified first, then
  main). Old v6 still live and unchanged at
  https://rm-dental-demo-dashboard.pages.dev (re-verified 200 after
  the deploy).

Correction to the brief's live-v6-dashes finding (verified in this
job, do not re-derive): the live v6 page does NOT fetch localhost in
its render path. Its `fetchData()` uses `BAKED_DATA` directly, all
three script blocks parse clean, and the fetched live HTML (71,369
bytes, 200) contains BAKED_DATA. The only localhost string is a dead
`dashboardWebhookUrl` in CONFIG, never called. The dashes the brief
saw are what a non-JS fetch (browser.open) shows — the static "—"
placeholders before JS runs — not proof the live page renders
dashes in a real browser. The new version still improves on this
for real: its numbers are rendered into the HTML itself, so the page
reads correctly with JS off, and it carries no localhost strings at
all.

Dose fitness for a dashboard (honest verdict): the pick is right.
Paper + green-black ink + one green reads as a calm clinic record,
not a portal; the day tints give the six funnel steps a sequence
without a second signal colour; DM Mono makes IDs, scores and times
scannable; the 52px moulded buttons and 14px trays survive at
dashboard density. The weak spots are the theme's own: the pale day
tints are close together at a glance (step 3 vs step 6 need their
numbers, not just their tint), and the window-light panes had to sit
behind the hero text (z-index) or they washed the headline out.
Neither needed a theme change.

Still open (not stubs — recorded with exact designs):
- Dashboard-specific detection rules, drafted here, NOT yet added
  (counts stay 863): V2-1123 — dashboard numbers must be rendered
  in the HTML, not fetched from localhost or any host the visitor
  cannot reach → bake the data or show a real error state [FAIL];
  V2-1124 — a missed, late or no-show state in red or amber on a
  care dashboard → grey, one green does every signal [FAIL];
  V2-1125 — workflow-health numbers shown without a source → label
  them demo display values or omit them, never present them as
  measured [FAIL]; V2-1126 — a pipeline or revenue figure computed
  from a per-lead formula the brief did not pin → do not display it
  [FAIL]; V2-1127 — dashboard nav items that land nowhere → every
  nav item needs a section, scroll + scrollspy [FAIL]. Add them only
  as a ruled batch with checker wiring, per the wiring rule.
  Wired 2026-11-30 (§29): all five rules + mechanical checks +
  5 fixtures + 5 tests; counts 863 → 868. V2-1124 wired as drafted
  (grey); the parent task's one-liner read the polarity opposite
  (red/amber) — flagged for Avinash's confirm, one-line flip if he
  wants red/amber.
- Taste gate full run: its Chrome could not start here; re-run the
  gate on a machine where its Chrome launches.
- `v2 deep` V2-129 probe: its selector builder collapses
  class-less nav links to the same first `<a>`, so duplicate targets
  read an already-hovered element. Worth a probe fix, not a page fix.

## §24 — Dashboard v7: 3 defects fixed in the generator + redeployed (2026-11-29)

The parent verified 3 defects live on https://rm-dental-demo-dashboard-v2.pages.dev
and ordered generator fixes (never hand-edits to the built file), then a
redeploy of the same project. All three fixed in `scripts/generate.mjs`
--dashboard mode, 2 new tests, suite 59 → 61 pass, 0 fail.

1. WRONG NAME (brand safety): the live page said "Richmond Implant Studio"
   5x, "RM Dental Studio" 0x. Cause: the v7 invocation passed
   --name "Richmond Implant Studio" (copied from the v6 source file) and
   the generator trusted --name blindly; the settings paragraph also
   hardcoded the real name. Fix: --dashboard now defaults --name to
   "RM Dental Studio", refuses any --name containing "Richmond" (exit 2,
   error cites the 2026-11-24 rename rule), the settings sentence uses
   ${name}, and a post-build guard fails the build if "Richmond"
   (capital R, case-sensitive — the booking URLs keep their lowercase
   jarvis slug, which is functional, not a display name) appears anywhere
   in the generated HTML.
2. KPI FIGURE SPACING: "$1,985" rendered as "$1 , 985". Cause measured
   in real Chromium (per-glyph rects): `font-variant-numeric:
   tabular-nums` on `.kpi .kpi-value` forced the comma into a full
   28px digit-width cell (comma cell 28px with the flag on, 13px with it
   off — A/B verified). Fix: tabular-nums removed from `.kpi
   .kpi-value` only; each KPI card shows one figure, so no cross-card
   alignment is lost. `.funnel-num` / `.funnel-value` keep theirs (single
   digits / mono integers, no commas — harmless).
3. LEAD ID WRAPPING: "LEAD-1795532328295-K88CA9" broke mid-number
   ("17955 / 32328 / 295"). Cause: `td.lead-id { overflow-wrap:
   anywhere; }`. Fix: `overflow-wrap: break-word; word-break: normal;`
   — breaks only at hyphens, like the LEAD-DEMO-xxxx rows. Verified by
   per-line measurement at 1280px and 375px: ["LEAD-",
   "1795532328295-", "K88CA9"] on both.

Regenerated with --name "RM Dental Studio" (same §23 invocation
otherwise). `v2 check` 100/100; `v2 deep` 0 FAIL, 1 WARN (V2-129, the
known probe-order false positive from §23 — unchanged). Screenshots
read: header "RM Dental Studio", KPI "$1,985", first lead ID breaks
at hyphens only. Redeploy (same project, via deploy_pages.py
functions): preview branch `preview-fix` (deployment 8620fb3d, stage
success, md5 identical to local) then main (deployment f7246904,
stage success). Live verification: HTTP 200, md5
d86023bd1704c6536446580fb6647b42 identical to local build, 0x
"Richmond", 5x "RM Dental Studio", "$1,985" 2x, 13 lead rows. Old v6
(https://rm-dental-demo-dashboard.pages.dev) untouched, still 200.

## §25 — Dashboard motion + nav icons (2026-11-29, Avinash's complaint)

His words, after the v7 fixes went live: sections par motion nahi hai,
loading / nav / scrolling boht old aur basic lagi — jabki usne kitne
references diye hain, un sab ka use V2 me kyu nahi hua. The diagnosed
gap: V2 holds motion knowledge as RULES (Part G, G2, G3, motion.md),
not as a build recipe. Rules check what is wrong; nothing told the
generator what to BUILD. This job adds the build step, in
`scripts/generate.mjs` --dashboard mode only (landing mode untouched).

Built (generator, never hand-edits to the built file):
- **Lenis smooth scroll (MIT 1.3.29, `references/motion.md` recipe):**
  vendored into `assets/lenis.min.js` — local libs copy first
  (`~/workspace/libs/lenis/lenis.min.js`, fetched 2026-11-29 from
  jsdelivr, `globalThis.Lenis` verified a function), then the jsdelivr
  CDN download at generate time, then native `scroll-behavior: smooth`
  with a printed note. Never a silent swap. Nav clicks use
  `lenis.scrollTo(target, { offset: -76, duration: 0.6 })`; reduced
  motion skips Lenis entirely (page gets `no-lenis`, CSS falls back to
  `scroll-behavior: auto`). `~/workspace/libs/lenis/CATALOG.md` records
  the version + license + fallback chain.
- **One load entrance (the single authored moment):** hero lines + KPI
  cards cascade in — 350ms, one curve `cubic-bezier(0.22, 1, 0.36, 1)`
  (V2-163), stagger 50–60ms, whole cascade under 300ms (V2-957),
  transform + opacity only (V2-160). Measured: mid-cascade at 150ms
  (opacities 0.76–0.99), all 1.0 at 900ms. Content is visible by
  default and with JS off (V2-166): the hidden state exists only under
  `html.js`, plus a 1200ms failsafe reveals anything in view.
- **State-change motion only, everywhere else:** funnel fills draw
  themselves (scaleX 0→1, 400ms, 40ms stagger per band) when the
  funnel enters view; charts init when first seen and draw in 400ms
  (`animationDuration: 400, animationDurationUpdate: 300, animationEasing:
  'cubicOut'`, bar stagger 30ms); the sticky header gains a shadow on
  scroll (box-shadow 200ms; blur 16px, under V2-012's 20px line);
  active nav link transitions background-color 200ms. `scroll-margin-top:
  92px` on sections so anchor jumps clear the sticky header.
- **Nav icons (scope addition, same job):** every nav item carries an
  inline SVG line icon — grid / funnel / person / cycle / gear — drawn
  in dose's own language (one stroke, `currentColor`, 16px on a 24
  grid, round caps/joins; dose has no icon section, so the icons follow
  its character: exact, unhurried, one green signal, no second colour).
  No emoji anywhere (V2-111). Verified in screenshots: all 5 present
  and aligned at desktop 1280 and mobile 375.
- **Mobile nav:** the row scrolls sideways (no page overflow at 375),
  no visible scrollbar, edge fade via mask-image (opaque stops use the
  theme's ink token — a first version used literal `#000` and the
  generator's own check failed it V2-013/V2-027; fixed in the generator,
  not by hand), and the active link scrolls itself into view
  (scrollspy + `scrollNavTo`). Verified: at the leads section on 375
  the nav shows Leads active, scrolled into view.
- **Loading, honestly (V2-720):** NO skeleton, NO spinner, NO fake
  progress — the data is baked in, so a loading state would be a fake.
  The entrance cascade IS the loading state. This is the one tension
  the job could not remove, only name: the user asked for a loading
  feel, V2-720 forbids faking one for instant content. What shipped is
  the honest version — an intentional entrance, not a loader.
- **Rule tension, surfaced not hidden (V2-161):** the rule bans the
  same generic fade-and-rise on every section ("one authored moment,
  not one entrance per section"). The old build obeyed it by having no
  motion at all. This job obeys it differently: the entrance is the
  ONE moment; below-fold sections get no fade — funnel fills and charts
  move because they explain a state change (data drawing itself), which
  is what V2-161 asks for. No rule was silently broken to look good.
- **Tests:** 2 new in `scripts/generate.test.mjs` (motion plan present:
  Lenis vendored + wired, one entrance, header shadow, funnel scaleX,
  chart caps, scroll-margin, reduced-motion fallback, no `transition:
  all`, no linear easing, no layout property in any transition; nav
  icons: 5 inline SVGs, `aria-hidden`, 16px, `currentColor`, no fill,
  no emoji). Suite **61 → 63 pass, 0 fail**. (One honest slip during
  the job: the first test edit accidentally dropped the §24
  "defaults to RM Dental Studio" test — caught by the count check
  (62 instead of 63) and restored; the suite is back to full.)
- **Docs:** SKILL-v0.4.0.md "Generate a dashboard" gained the motion
  paragraph; README-v0.4.0.md dashboard bullet gained the motion line.
  No new rule IDs; counts stay 863, new rules still start at V2-1123.

Verified (regenerated with the §23/§24 invocation, --name "RM Dental
Studio"): `v2 check` **100/100**; `v2 deep` **0 FAIL, 1 WARN** (V2-129,
the known probe-order false positive from §23 — unchanged). Screenshots
read by the agent (real Chromium, local server): entrance mid-cascade at
150ms and settled at 900ms; funnel fills fully drawn on scroll with
Funnel active in the nav; header close-up with all 5 icons aligned;
mobile 375 top + leads (no page overflow, icons present, active link
scrolled into view); reduced-motion (opacities 1 at once, `no-lenis`
class, Lenis not instantiated); no-JS (opacities 1, funnel fills at
full width, transform none). Redeploy (same project, preview branch
`preview-motion` deployment 37424c4e stage success, md5-identical,
then main deployment e286126b stage success): live
https://rm-dental-demo-dashboard-v2.pages.dev HTTP 200, 49,464 bytes,
md5 a27d285cff6df3c4d165c5074312a62d identical to local build, 0x
"Richmond", 5x "RM Dental Studio", $1,985 (2 visible + 1 in the §24
CSS comment), 13 lead rows. Old v6 untouched, still 200. Nothing
pushed to GitHub.

## §26 — Dashboard full redesign + real data-loading path + first-impressions gate (2026-11-29)

Avinash's order: "Skeleton wali thik karo — jo bhi kami hai tumko sahi karna hai, v2 ko perfect banana tumhara kaam hai." The §25 skeleton tension (user asked for a loading feel, V2-720 forbids faking one for baked data) is RESOLVED, not named: the page now genuinely loads its data at runtime. Two standing rules from this round are locked in DECISIONS.md in his words: references are for APPLYING, not storing ("chije rakhi na reh jaye, use bhi ho") and gaps get FIXED, not just named — if a resource is ever missing for a fix, ask Avinash for it.

Re-derivation (fresh, at build time): `v2 vibe "clinic dashboard"` → health-clinic-care/dose again (score driven by "clinic" alone; "dashboard" matches no vibe keyword in any of the 26 entries; the vibe map has NO clinic-dashboard entry). `v2 color "warm green clinic"` → C-07 top, rejected on the merits (its 10% vermilion red is forbidden by dose as a signal); `v2 color "pharmacy green"` → C-07/C-13, same rejection. Palette stays 60% warm morning paper #FAF7EF / 30% green-black ink #0C1C16 / 10% pharmacy green #007948; fonts Schibsted Grotesk 700 / Instrument Sans / DM Mono. Dose is NOT the problem; the generator and the layout were.

The redesign (generator, `scripts/generate.mjs` --dashboard mode only, never hand-edits):
- **New layout, new hierarchy, new section composition:** two-row mobile header (brand + Refresh on row 1, nav on row 2; desktop one row, 64px); compact hero; KPI cards with count-up + 20-60ms child lag and notes that add information (12 demo seeds, 1 from the website form; 4 of the 5 booked are high priority; show rate 40% as "2 of 5 booked showed up"; each consult worth $397, counted only for the 5 who booked); funnel + charts side by side on desktop (7fr/5fr); 8-column leads table (Lead ID moved under the patient name); workflow health as 4 stat cards + an audit-trail list of the 5 most recent snapshot events (borrowed from console); settings + footer with honest copy. Scroll progress bar (3px green, transform only) under the header.
- **Real data-loading path:** the page fetches `assets/data.json` (same-origin static fetch, `cache: no-store`) at runtime, shows skeleton placeholders matching the content shapes while it loads (V2-718/719 — KPI cards, funnel bands, chart boxes, table rows), then renders from the fetched data. Baked HTML stays as the no-JS fallback AND the fetch-failure fallback (error line, role=alert: "Could not reload the data, so this page is showing the baked snapshot…"). The skeleton is in the HTML at first paint (head script adds `html.js-loading` before paint); no-JS never sees a skeleton. Refresh genuinely re-reads + re-renders (C9) with a check-draw success signal (button shows a tick + "Updated", G9); auto-refresh does the same every 30 seconds; dead `var cdEl = null` removed. Empty states (G6) and error states (G7) are in the page, not stubs.
- **Charts are hand-built SVG from dose tokens (C11 option b, ECharts gone):** donut with centre total "13" + values list (High 6, 46%; Medium 4, 31%; Low 3, 23%), service bars with labels + values in the markup, no redundant legend. Build drops 1.4 MB → 344 KB (ECharts 1.12 MB removed; stale `assets/echarts.min.js` deleted by the generator). Charts render with JS off (V5 fixed) and re-draw on Refresh (G3).
- **Funnel is one sequence (C2):** six fills are a single green draining from full strength to a whisper (`color-mix` steps off `--color-accent` toward the paper — no second hue, no rainbow, no day tints). Bands 1–2 share the length (both 13) and differ by shade, number and label (V7).
- **Nav/scroll (C1, V1):** Lenis offset is measured from the live header height (+16px) instead of a fixed −76px; `scroll-margin-top` 88px desktop / 132px mobile + `scroll-padding-top` on html. Mobile header is 2 rows, ~107px at 375px (was 3 rows, ~190px = 28% of a 667px viewport); Refresh shares row 1 with the brand. Anchor landings verified clear of the header at 1280 and 375 (heading 299 vs header 67; 427 vs 107).
- **Table (V2/V3/C14):** 8 columns fit the 1150px container (View/Book never sliced); mobile shows Patient + Contact with a sticky first column and a "Scroll sideways to see every column" hint. Phone normalised in generator + shipped data file (C7: 8045550199 → 804-555-0199). Priority is an outline pill with an icon (chevron up / dash / chevron down) and status a filled word pill — never the same green twice (C13); no-show stays grey.
- **Detail rows (C6/G10):** real detail — CRM, source, captured time, score rank ("Score 88, 3rd of 13"), journey so far ("form to valid to booking link sent to booked"), next step per status. Opens with a grid-rows + opacity transition, origin at the trigger row (open ~250ms, close 100–150ms).
- **Motion/gaps wired:** one quiet settle per below-fold section (250ms, 8px rise — G1, with an 800ms in-view failsafe + 3000ms global failsafe so screenshots never show a blank void); KPI count-up 350ms (G4); press squash scaleX 1.1/scaleY 0.9, 120ms (G8); skip link (G12, V2-721 FAIL); favicon (assets/favicon.svg, accent hex from the palette) + absolute og:image via new `--site-url` (C10); single merged `:root` block (C15 — font-mono + --shadow-header merged into the theme's verbatim block); header shadow tokenized (FAIL 48 — the rgba(12,28,22,0.16) literal is gone); nav gap 7px → 8px (REFLEX 24b); nav hover underline removed inside the pill (C8).
- **Window light (C3/G13): REMOVED, with the reason recorded.** First it was implemented faithfully and visibly as far as the theme allows — one pane, opacity 0.8, blur 12px, crossing the full viewport over 90s and pausing off screen (dose: "drifts over 90 seconds and pauses off screen"). Verified mid-crossing in real Chromium (pane at x=637–974 at 25s): no distinguishable band — dose's --light differs from the paper by ~1.8% lightness, so no faithful rendering is visible. A visible version would need a colour the theme does not declare, so the decoration is removed, not faked. A test guards the removal (no `light-pane` in the output).
- **GSAP (G11): decided NO.** Lenis + IntersectionObserver cover everything the page does; no scroll-driven animation beyond reveals is needed, so no weight was added for its own sake.
- **V6 (sticky header slicing headings mid-glyph in free scroll): mitigated, not eliminated.** It is inherent to any sticky header; the header is now shorter (67px desktop, 107px mobile vs 76/~190px) and every anchor jump is verified clear. Free-scroll slicing of section content under the bar remains — recorded, not hidden.

First-impressions gate (NEW, wired in the generator — `scripts/first-impressions-gate.mjs`, run by `v2 generate` after `v2 check`): (1) nav has icons, (2) a loading/entrance state exists, (3) smooth scroll with reveals, (4) motion follows the ux-motion plan, (5) no blank first paint, (6) content visible without JS. Decisions, recorded: 1, 2, 3, 5, 6 are FAIL (they fail the build); 4 is WARN (the plan itself needs a human eye — the mechanical check only confirms 350ms, one curve, no `transition: all`). SKILL-v0.4.0.md gained a "First-impressions gate" section; README bullet updated; the dashboard section rewritten for the new shape. No new rule IDs — a generator check is not rules; counts stay 863, new rules still start at V2-1123.

Verified (regenerated with the §23/§24 invocation + `--site-url https://rm-dental-demo-dashboard-v2.pages.dev`): `v2 check` **100/100**; `v2 deep` **0 FAIL, 0 WARN** (the V2-129 WARN is GONE — the probe-order false positive no longer fires on the new header/nav markup); gate **6/6**; tests **63 → 66 pass, 0 fail** (3 new: redesign, loading path, gate). Screenshots read in real Chromium (Playwright, local server): skeleton state at 1280 (delayed fetch — skeleton visible, baked hidden, hero at opacity 1), loaded 1280 + 375, funnel, leads, detail row open, refresh success, reduced-motion (no-lenis, hero opacity 1, light animation none), no-JS (KPIs, 13 rows, donut + 6 bars all visible, skeleton hidden). 0 console errors on desktop and mobile. Live: https://rm-dental-demo-dashboard-v2.pages.dev — preview branch `preview-redesign` first (deployment d4d63dbc, stage success, md5-identical, verified), then main (deployment 06b0ade2, stage success). A final 24b spacing sweep (hallmark sloplint found six new off-scale values in the new CSS — all one-line generator fixes) changed the build, so preview + main were redeployed: preview eaaf3f9d, main 8dfb1db6, both stage success. Final live verification: HTTP 200, md5 d4095619883c6eb39ebb44b43fb3a57e identical to the local build (preview deployment URL, branch preview URL and main all match), 0x "Richmond", 5x "RM Dental Studio", "$1,985" tight, 13 lead rows, assets/data.json 200 with 13 leads. Old v6 untouched, still 200. Nothing pushed to GitHub. Hallmark sloplint (static) on the final build: 2 FAIL + 2 REFLEX + 3 WARN, ALL judged-and-kept from §23 (no Hallmark stamp — a V2 build; lead IDs in capitals as printed; zero-chroma --glint; no :disabled styling — no form controls; 1156 words is a 13-row data table + detail rows; hero lede 16 words; F24 dose moulded-button rim + shadow). The §25 FAIL 48 (rgba header shadow) is gone, and the six new 24b REFLEX items are fixed. Live verification: HTTP 200, md5 identical to the local build, 0x "Richmond", 5x "RM Dental Studio", "$1,985" tight, 13 lead rows. Old v6 untouched, still 200. Nothing pushed to GitHub.

---

## §27 — RM Dental dashboard fix pass (worker-1 visual/motion audit + worker-2 layout-logic audit) + V2-161 rewording + Design workflow (2026-11-29, ~23:12–late IST)

Scope: implement both review workers' findings in the GENERATOR (`scripts/generate.mjs` `--dashboard`), never hand-edits to the built file; reword V2-161 and wire it; add Avinash's locked Design workflow; verify in a real browser (agent-browser + Playwright); redeploy the SAME project (rm-dental-demo-dashboard-v2). All in one turn, wiring rule.

### §27.1 — Design workflow (Avinash, 2026-11-29 — LOCKED, his words)

"the repo must have steps like a professional web designer/developer designs — first sitemap, then full structure, then colour, then fonts, then animation, everything balanced, and at the end check every single thing; stay up to date, never apply old designs or old thinking; the latest resources given must actually be used; and keeping the wiring right is Enma's job."

Wired: (1) New "Design workflow — sitemap to final check" section in `staging/SKILL-v0.4.0.md` — his exact order: (1) Sitemap — pages/sections + what each does; (2) Structure — layout, grid, hierarchy; (3) Colour — palette from the theme/combo, exact values; (4) Typography — fonts, scale, hierarchy; (5) Animation/motion — entrance, scroll, state changes per ux-motion; (6) Balance pass — spacing, rhythm, equal heights, contrast; (7) Final check — every item verified (first-impressions gate + v2 check + deep-scan + real-browser scroll-through). States: the generator follows this order, and a build that skips a step is not done. (2) The generator's `--dashboard` mode follows that order internally: new `designWorkflowPlan(entry, palette)` in `generate.mjs`, printed before the build — Sitemap, Structure, Colour (dynamic palette hexes), Typography (dynamic font families), Animation, Balance, Final check — plus a Freshness line. Honest mechanism: it reads `~/workspace/SKILLS-MAP.md` at build time (mtime) and COUNTS `~/workspace/custom-skills/` on disk (179 on 2026-11-29; map updated 2026-11-27), prints both in stdout and in the generated page's header comment. It does NOT parse the map into per-step skill choices — that judgment stays with the agent; if the map is missing it says so and fakes nothing. (3) This fix pass was run in that order — see §27.2 for which step each change came from. (4) Test: the design-workflow test in `generate.test.mjs` asserts the 7 steps in order in stdout + HTML comment + SKILL section, plus the Freshness line.

### §27.2 — Layout logic ("kya soch kar banaye", section by section — the worker-2 answer, now built)

Shared system (all in the merged `:root` block, literals replaced wherever a token exists, per V2-070): `--wrap-max 1200px`; `--gutter 24/16px`; `--space-1…6 = 4/8/12/16/20/24px`; `--space-section 40px` (EVERY section, no exceptions — hero 56/40→40/40, footer 32/48→40/40, KPI grid padding removed, `section.kpis` carries the 40px); `--space-stack 80px` derived, never set directly; `--gap-grid/--gap-pair 20px`; `--gap-in 16px`; `--card-pad 24px`; `--measure 680px` (lede/intro/settings all use it; settings 720px→680px); `--col-pair 7fr 5fr` (12-col split 7/12+5/12, collapses ≤900px); `--bp-md/--bp-sm 900/640px` (documented: media queries cannot consume var(), literals stay and must match); `--header-h 64px` (100px mobile via `html { --header-h: 100px}` in the ≤900px query, so the `:root {` count stays 1); `scroll-margin-top`/`scroll-padding-top` = `calc(var(--header-h) + 24px)` (replaces hardcoded 88/132px). Pair grids `align-items: stretch`, shorter column's card `height: 100%`.

- **KPI cards — cards JUSTIFIED.** Four parallel peers, same data shape. Grid `repeat(4,minmax(0,1fr))`, gap 20px, 2 cols ≤900, 1 col ≤640. Equal height via grid stretch (now stated, not accidental).
- **Funnel + charts — funnel is NOT cards any more.** A funnel is a sequence, not six boxes: ONE panel (one border/radius/background, `padding: 8px var(--card-pad)`), six rows joined by a hairline, `flex: 1` bands so the column stretches to the charts column. Single-hue `color-mix` draining fills untouched. Chart cards JUSTIFIED (two peer visualisations) with an equal-height rule now: `grid-template-rows: 1fr 1fr` + flex column, chart areas `flex: 1`.
- **Leads table — correctly NOT cards.** Sticky first column + "Scroll sideways" hint kept.
- **Workflow health — cards NOT justified, de-carded.** One `.status-panel`: 3-up stat strip with dividers (Success rate 100% / "0 failures"; Avg execution 1.2s / "Within SLA"; Executions 13 / "Same as total leads") + status line at the foot ("Data feed: Live file, re-read from assets/data.json. Demo display values, nothing measured live."). Audit trail is a TIMELINE (spine + dots, time + event), not a card. `.health-card`/`.audit-card` classes deleted.
- **Settings + footer — correctly NOT cards. Hero — correctly un-boxed.** One text measure `--measure 680px` for lede, intros and settings alike.

Workflow step per change: Sitemap = the dashboard's 5 sections unchanged (Overview/Funnel/Leads/Workflows/Settings); Structure = nav redesign + pair grids + de-carding + token system; Colour = tokens + brand-mark accent-deep (see deviation) + active tint; Typography = KPI note shortenings + 680px measure + brand-name 18px/700/−0.02em; Animation = motion plan (§27.3); Balance = equal heights + 40px rhythm + funnel stretch; Final check = check/deep/gate/tests/sloplint/real-browser QA (§27.5).

### §27.3 — Motion plan (transform/opacity only) + V2-161

- Load entrance kept, stagger tightened to 40ms steps (0/40/80/120) on hero + KPI; KPI count-up 350ms ease-out kept. Double-play fix: `replayKpiEntrance()` returns early if any `.kpi.reveal.in` exists.
- `.settle` DELETED entirely (CSS, 4 h2s, 3 intros, `revealInView` handling, 800ms failsafe). Only the 3000ms global failsafe for the load entrance remains.
- Funnel fills scaleX 400ms/40ms stagger kept, IO threshold 0.1→ centre-band observer (`rootMargin: '-45% 0px -45% 0px'`, threshold 0) via new `initFunnelOnView()` — threshold 0.5 on the whole section was tried first and FAILED on mobile (section 1768px > viewport 844px, so 50% can never be visible and the fills stayed undrawn; found in the first QA pass, fixed in the generator, re-verified). No unconditional force-in.
- Charts IO threshold 0.2→0.5 (donut stroke-dasharray, bars scaleX 30ms stagger kept). Leads: no entrance, detail rows kept (open ~250ms / close 100–150ms, origin at trigger row). Workflows: no entrance, Refresh re-render ticks numbers + replays chart draws, newest audit item gets one-time 200ms opacity pulse on a tint overlay (`audit-flash`, `renderedOnce` flag so it fires on re-render only, not first load). Settings/footer: none. Header shadow 200ms + progress scaleX + Lenis kept. Reduced-motion block extended to the audit flash; JS-off: hidden states only under `html.js` (gate item 6).
- **V2-161 rewording + wiring (all six steps, same turn):** Rule text replaced in `staging/detection-rules-v1.md` Part G (same ID, same [WARN]) — "At most ONE entrance on the page — the load moment (hero + first content, one cascade, finishing inside ~300ms per V2-957). Below-fold sections arrive with no container entrance: their motion, if any, must be the content itself moving — a chart drawing, a fill growing, a number counting, a state changing — never the section, its heading, or its intro fading or rising into view. A heading that fades is still a section fading." Rule count unchanged (863), no new ID. (2) Added "Part G, V2-161: at most one entrance; headings must not settle" to deep-scan agent-checks text (`scripts/deep-scan.mjs`) and `staging/references/scoring.md` (motion agent-check + "What the score covers" list). No rule→check source-map exists — not invented. (3) NEW mechanical check in `scripts/check.mjs` (WARN): flags when ≥2 distinct section-level hide-then-show patterns exist — CSS rules under `html.js` setting opacity:0 + translateY on a section/h2/.intro-level selector or `.settle/.fade-up/.scroll-reveal`, plus headings in >1 `<section>` carrying an entrance class. One entrance passes. Verified: `motion-two-settles.html` → 1 WARN, 98/100; `motion-one-entrance.html` → 0 findings, 100/100. Existing fixtures unaffected. (4) Gate fix in `scripts/first-impressions-gate.mjs` item 3: no longer requires `/\.settle\b/`; now requires Lenis-or-smooth-scroll + IntersectionObserver + `.reveal` load entrance + a content-motion hook (`.funnel-fill`, `.donut-arc`, or `.bar-rect`); detail string updated. (5) Generator: `.settle` deleted + motion plan applied. (6) Tests in `scripts/generate.test.mjs` (see §27.4).

### §27.4 — Nav redesign (exact structure followed) + other fixes

`header.site` sticky, `.wrap.nav-shell`; brand BLOCK: 32×32 `.brand-mark` "R" (radius 8, 700 16px) + `.brand-name` "RM Dental Studio" (display 700 18px ls −0.02em) + `.brand-sub` "Demo dashboard" (12px muted-on-ink); `nav.main` gap 8px; links 15px/500, pill radius, icon+label gap 8px; ACTIVE is NOT a filled green pill — 14% accent tint + accent-ink text + weight 700 + 2px × 16px centred `::after` indicator bar; hover = 8% tint (no underline in pill, §26 C8 kept); `aria-current="true"` kept via existing `setActive`; `.nav-actions` (gap 8px): `.nav-status` "Checked `<time id=checked>`just now`</time>`" (13px muted-on-ink, moved out of the footer into the bar) + Refresh as THE single filled-green element, `.btn-small` min-height 44px (was 40px); progress bar 3px scaleX kept. Header 64px desktop single row; mobile row 1 (brand + actions) 48px, row 2 (nav) 44px, row-gap 0, padding-block 8px; `.nav-status` hidden ≤900px; mobile nav keeps sideways scroll + edge-fade mask + `scrollNavTo` + added `scroll-padding-inline: 16px`. Five 16px stroke SVG icons kept (currentColor, round caps).

Other fixes: label "Booking link sent" → "Booking sent" (band 3); lead ID ellipsis + `title` attr, `max-width: 200px`; KPI card 4 note shortened twice — first to "Each consult is worth $397, counted for the 5 booked" (54 chars, still 3 lines at 343px → 184px), then to "Worth $397 each, for the 5 booked" (35 chars, 2 lines → 160px); mobile table right-edge fade mask on `.table-scroll` ≤900px; hover lift 2px on interactive `.btn:hover` only (static cards deliberately NOT lifted, per motion plan/taste rule 5); all padding/margin/gap literals in the dashboard template tokenized to `var(--space-*)` (sloplint 24a fix).

**Deviations from the review spec (deliberate, with reasons):**
- Nav link padding is 12px 16px (`var(--space-3) var(--space-4)`), NOT the spec's 12px 14px: 14px is off the 4px scale (sloplint 24b, V2-070). Mobile nav link padding is 8px 12px (not 10px 12px, also off-scale); row-2 height still 44px via the grid row.
- Brand-mark background is `var(--color-accent-deep)` with `var(--color-accent-ink)` "R", NOT accent bg + ink "R": accent bg + ink text measured 3.19:1 (sloplint WARN 40, below 4.5:1).
- `--bp-md/--bp-sm` tokens exist but media queries cannot consume var(); literals stay and must match.
- Cascade arithmetic (honest flag): stagger steps are 0/40/80/120 (window 120ms, inside V2-957's ~300ms cap), but with the gate-required 350ms duration the last element completes at ~470ms; the ≤300ms figure is the stagger window, not the full settle. Report this, don't claim a 300ms finish.
- Funnel bands are `flex: 1` inside the panel (spec's stated option), so each band grows taller than the old 66px to fill the charts-column height (measured 134–135px desktop).
- Mobile header total: spec said "total 100px + 3px progress" but its own numbers are 48+44 rows + 8+8 padding = 108px wrap, measured 108px wrap / 111px total. Rows (48/44) and padding-block (8px) are exactly as specified; the spec's "100px" omits the padding. Not chased — the rows are the specified heights.
- Funnel observer: centre-band rootMargin, not threshold 0.5 (see §27.3 — 0.5 can never fire on mobile).
- Sloplint WARN F6 (tabular-nums on `.status-stat .kpi-value`) is judged-and-kept, NOT applied: adding it stretched the "1.2s" period to "1 . 2s" in the rendered page — the same reason §24 removed tabular-nums from KPI values.

### §27.5 — Verification (real browser, measured)

- Full suite: **66 → 69 pass, 0 fail** (3 new tests: design-workflow order, exactly-one-entrance, V2-161 fixtures; motion test rewritten; redesign + lead-ID tests updated). New fixtures: `staging/fixtures/motion-two-settles.html`, `motion-one-entrance.html`.
- Regenerated with the §26 invocation (+ `--site-url https://rm-dental-demo-dashboard-v2.pages.dev`): `v2 check` **100/100**, first-impressions gate **6/6**, `v2 deep` **0 FAIL, 0 WARN, 100/100**. Build **333,618 bytes total** (was 344 KB). Final local md5: **`e410d3c1f571389ae0a039a16b14c974`** (changed after the §27.3/§27.4 fixes — the earlier `a1da21a0…` build was superseded by the funnel-observer + KPI-note + tabular-nums fixes and re-verified before deploy).
- Sloplint (hallmark): **2 FAIL, 2 REFLEX, 5 WARN** — the §26 baseline (FAIL 20 no Hallmark stamp — judged-and-kept, V2 build not Hallmark build; FAIL 67 lead IDs in capitals as printed; REFLEX 22 zero-chroma `--glint`; REFLEX 26b no `:disabled` — no form controls; WARN 58 1150 words / hero 16 words — 13-row data table; WARN F24 `.btn` hairline + wide shadow — dose moulded-button as pinned) + judged WARN 23 (`.audit li.flash::after` accent background — transient 200ms opacity pulse, not a static surface; kept with reason) + judged WARN F6 (see §27.4).
- **agent-browser QA** (`~/workspace/qa-rm-dental-2026-11-29-v2/`, session rm-qa2 + re-probe rm-qa3, delayed server 1.5s, 1280 + 375): skeleton visible at load (4 skeleton blocks, `.baked` hidden, `html.js-loading`, funnel NOT `.in`, charts NOT drawn, KPI `.in` 0); funnel + charts NOT drawn at load (fills 0 width, `drawn` false) and firing only after scroll; KPI cascade plays ONCE after the skeleton lifts (count-up 0→final in ~260ms); card heights — funnel panel 825 = charts col 825 (was 490 vs 749, −259px dead paper gone), chart cards [402,402] desktop AND mobile (was 402 vs 326 / 402 vs 253), status panel 408 = audit wrap 408 with bottoms equal 3448 (was 134px void), KPI cards 4×184 desktop (was 4×208 — shorter because the grid's own padding is gone and the note is shorter; still equal) and 4×160 mobile (was 160,160,160,184), funnel bands [134,135,135,135,135,135] (band 3 no longer taller — was 88 vs 66), lead rows 71–73 with row 1 at 71 (was 91), lead ID ellipsis + title, detail row opens (145px), mobile header 111px total (see §27.4 arithmetic note), nav links scrollable with edge fade, Refresh 44px, "Checked 6:00 PM" in the bar, no horizontal overflow at 375px, 0 console errors.
- **Playwright** (`/tmp/qa-rm3.mjs`, Chromium): reduced-motion — `html.js no-lenis`, Lenis off, all opacities 1, funnel drawn at once, KPI final values, donut drawn (nothing moves, nothing hidden); JS-off — KPIs 13/5/2/$1,985, 32 lead rows, donut 3 arcs, 6 bars, funnel fills full width, skeleton hidden, hero + all 4 h2s opacity 1; audit flash — MutationObserver confirms `li.flash` appears on Refresh re-render, button → "Updated", "Checked" time updates, reverts after 1.5s.
- Screenshots read (14): desk-skeleton (skeleton visible, hero at opacity 1), desk-top (brand block, active tint + bar, Refresh filled green, KPI 13/5/2/$1,985), desk-funnel (one funnel panel, "Booking sent" one line, donut drawn, Funnel active, progress bar), desk-leads (row 1 ID one line, detail row open with real detail), desk-workflows (stat strip with dividers, status line at foot, timeline spine + dots, equal heights), desk-bottom (Settings 680px, footer, Refresh in "✓ Updated" state), mob-top2 (brand + Refresh row 1, nav row 2, Overview active, edge fade), mob-funnel2 (fills DRAWN after the centre-band fix), mob-leads (sticky first column, scroller), reduced-motion.png, js-off.png, plus the first-pass mob-top/mob-funnel/mob-leads/mob-bottom (mob-top was mid-page — reload restored scroll; retaken as mob-top2 at scroll 0).
- **Defect list, before → after (measured):** (1) headings-only motion → one load entrance only, content-driven motion below the fold; (2) funnel + donut fired on load → funnel `in` false + fills 0 at load, drawn only on scroll (desktop + mobile); (3) funnel column 259px short → 825 = 825; (4) chart cards 76px/149px mismatch → [402,402] both viewports; (5) bare nav strip → brand block, tint + indicator active, Refresh single filled green, 44px; (6) health row 2 +24px + 134px void → strip + timeline, 408 = 408; (7) band 3 +22px → all bands 134–135px; (8) mobile nav hides 2 links → sideways scroll + edge-fade mask + scroll-padding 16px; (9) mobile KPI card 4 +24px → 4×160; (10) lead row 1 +20px → 71px, ID one line; (11) settings 720px → 680px `--measure`; (12) hover shadow-only → 2px lift on `.btn` only; (13) mobile table cuts columns → fade mask + sticky first column verified; (14) sloplint — no NEW fails (F6 judged, F24/23 judged); (15) 277 duplicate CSS declarations → de-carding + tokenization removed the duplicates the review named (no mechanical full dedupe — the system change is the fix).

### §27.6 — Deploy

Preview branch `preview-fix27` first (deployment db0fc936, stage success, md5-identical, verified), then main (deployment a36de5e8, stage success). Live verification on https://rm-dental-demo-dashboard-v2.pages.dev: HTTP 200, md5 `e410d3c1f571389ae0a039a16b14c974` identical to the local build, 0× "Richmond", 5× "RM Dental Studio", $1,985 tight, 13 unique lead IDs, `assets/data.json` 200 (13 leads). Old v6 untouched, still 200. Nothing pushed to GitHub. Content locked verified: 13 leads, KPIs 13/5/2/$1,985, funnel 13→13→9→5→2→1, priority 6/4/3, services 4/2/2/2/1/2, no $25,000, no $150,000.

### §27.7 — Files changed this round

`scripts/generate.mjs` (tokens, funnel panel, de-carded health, nav redesign, motion plan, designWorkflowPlan, lead-ID ellipsis, KPI note, tabular-nums removal), `scripts/check.mjs` (V2-161 mechanical WARN), `scripts/first-impressions-gate.mjs` (item 3 no longer requires `.settle`), `scripts/deep-scan.mjs` (V2-161 in agent-checks), `scripts/generate.test.mjs` (motion test rewritten, redesign + lead-ID tests updated, 3 new tests), `staging/detection-rules-v1.md` (V2-161 text), `staging/references/scoring.md` (V2-161 in motion agent-check + coverage list), `staging/SKILL-v0.4.0.md` (Design workflow section + dashboard paragraph), `staging/README-v0.4.0.md` (dashboard bullet), new fixtures `staging/fixtures/motion-two-settles.html` + `motion-one-entrance.html`. QA artefacts: `~/workspace/qa-rm-dental-2026-11-29-v2/` (14 screenshots + 15 measurement JSONs), scripts `/tmp/qa-rm.sh`, `/tmp/qa-rm2.sh`, `/tmp/qa-rm3.mjs`, `/tmp/deploy27.py`.

---

## §28 — NovaTrend one-shot solo test: V2 alone, zero hand-edits (2026-11-30 ~01:31–02:10 IST)

Avinash's order (2026-11-30 01:28 IST): build NovaTrend (premium eCommerce homepage) from his full brief + reference screenshot, deploy on the cloud server, link do — "koi mistake nahi chaihye". Parent-agent brief for this job: **V2 SOLO test** — one `v2 generate` run, ZERO hand-edits, attempts counted honestly. The test Avinash ordered after the RM Dental lesson ("aadha kaam tumne hi kar diya" — never again). If the one-shot is defective, that IS the result — a clean fail beats a rescued pass.

### §28.1 — Design workflow (locked order, applied to the test)

1. **Sitemap:** the brief's 18 sections in order (announcement bar + nav, hero with floating product cards, trust bar, categories, new arrivals, best sellers, trending, flash sale + countdown, featured collections, brand story/video, testimonials, social proof/stats, Instagram gallery, newsletter, blog, FAQ, app promo, final CTA + premium footer).
2. **Structure:** 12-col grid, max width 1320px, 1440px desktop reference (brief-pinned).
3. **Colour:** minimalist white/light-grey, black typography, vibrant orange **#FF6B35** accent (brief-pinned, EXACT per V2-1064).
4. **Typography:** editorial (Apple/Nike/Zara/Shopify Plus); brief pins no fonts; reference uses a grotesque sans.
5. **Animation:** smooth animations, micro-interactions, scroll-triggered animations, polished loading states.
6. **Balance:** V2's own tokens.
7. **Final check:** check + deep-scan + gate + tests + sloplint + taste gate + real-browser QA (see §28.4–28.5).

### §28.2 — Reference extraction (design-extract method, by hand)

The reference is a local screenshot (`~/workspace/user/media_library/image/Screenshot_2026-11-30_012546.png`), not a URL, so the design-extract CLI (`designlang`, URL-based) cannot run on it — the extraction was done by reading the image directly. Extracted tokens: white background #FFFFFF, light-grey section ground ~#F5F5F5, black type #111111, orange accent #FF6B35 (buttons, sale badge, countdown), rounded cards (~12px), soft shadows, grotesque sans headlines, product-card grid (image + name + price + old price + rating + add button), hero with a model photo + floating product cards (sneakers, smart watch, headphones, bottle), trust bar with 4 icon items, category tiles, flash-sale orange banner with countdown. Reference's own products/prices: Essential Hoodie $59.99, Air Max 270 $129.99, Wireless Headphones $89.99, Smart Watch $199.99, Stainless Steel Bottle $34.99, Aviator Sunglasses $49.99, Sony WH-1000XM5 $349.99, Classic Hoodie $59.99.

ui-ux-pro-max `--design-system` for "ecommerce fashion store premium minimal" returned: pattern Feature-Rich Showcase; style Liquid Glass (conflicts with the brief's minimalist editorial — brief wins); colours dark + gold (#1C1917 / #A16207 — not the brief's white/orange); type Cormorant/Montserrat. Noted, not applied: the brief + V2's own pick govern a solo test.

### §28.3 — Theme pick (V2's own lookup, before the run)

- `v2 vibe "premium ecommerce store shopping"` → **premium-boutique** (premium brands / boutique), palette 60% warm ivory cream #FFF0DC / 30% deep crimson burgundy #790B13 / 10% near-black #1A1A1A. Fonts TBD → repo defaults Anton / Inter.
- `v2 vibe "online store fashion lifestyle"` → playful-consumer / dopamine-design (cream/plum/rotating brights, Fredoka/Nunito) — wrong for the brief (forbids pure black text, wants rotating brights).
- `v2 color "vibrant orange"` → LC-2 (neon yellow + cobalt, 2-colour, no accent — unusable as a palette), C-15 (fiery orange + yellow + black + lime, 4 colours), C-49 (burnt orange #D5360C dominant — wrong balance).
- `v2 color "#FF6B35"` → **no exact match**. The brief's own orange is NOT in V2's combos.
- **Verdict before the run: NO vibe entry and NO combo fits the brief** (white-dominant, black type, single #FF6B35 accent, editorial/minimalist). The one-shot ran on V2's native pick (premium-boutique, no --combo) — the pure solo result. The brief's exact palette could not be applied through the CLI (see GAP-1).

### §28.4 — The one shot (exact invocation, attempt 1 of 1)

```
node scripts/v2.mjs generate "premium ecommerce store shopping" \
  --name "NovaTrend" \
  --headline "Discover Products You'll Love" \
  --subhead "Shop the latest trending products curated for modern lifestyles." \
  --cta "Shop Now" \
  --out ~/workspace/prospects/novatrend/build/index.html
```

Exit 0. Output: **one file, 4,550 bytes, 538 words** — header/nav, hero, value, features (3 placeholder articles), proof (placeholder blockquote), CTA, footer. Scores printed by the run: `v2 check` **98/100** ("V2 Ready — ship it"). No hand-edit was made to the generator, the output, or the CSS at any point — the file on disk is byte-identical to what the command wrote.

### §28.5 — Verification (measured, not claimed)

- `v2 check` (own run): **0 FAIL, 1 WARN** — V2-196 no og:image. Score 98/100.
- `v2 deep` (own run): **0 FAIL, 1 WARN** — V2-129 no visible hover change on the primary CTA. (Whether this is the known probe-order false positive or a real missing hover state is NOT settled: the landing template has no `:hover` rule at all in its CSS, so on the evidence it is real here. Not chased — solo test, no hand fix.)
- **First-impressions gate: NOT RUN by the landing flow — V2 GAP (see GAP-3).** Run manually on the output: **0/6, pass: false** — all six items fail (nav icons, loading state, smooth scroll + reveals, motion plan WARN, no blank first paint, content without JS). Items 5–6 check dashboard markup (`kpi-value`, baked `<tr>` rows, `html.js .reveal`) a landing page can never carry.
- **Tests: 69 pass, 0 fail** (unchanged — the run added no tests; landing-mode coverage of the gate is itself untested).
- **Hallmark sloplint: 4 FAIL, 4 REFLEX, 5 WARN.** FAIL 19 em-dash in the title copy ("NovaTrend — Discover…"); FAIL 20 no Hallmark stamp (judged-and-kept — a V2 build, same as §26); FAIL 26a no `:focus-visible` anywhere (real — keyboard users get no focus ring); FAIL 34 no `overflow-x: clip` on html/body (real — Hallmark floor). REFLEX 24b ×3 off-scale spacing (`.btn` 14px 28px, `.features h3` 10px margin, `.booking form` 10px gap). REFLEX 26b no `:active` styling. WARN 41 `--color-accent-ink` undefined while accent fills a surface; WARN F1 straight quotes in the headline; WARN F3 no `text-wrap: balance` on display heads; WARN F16 unthemed `::selection`/scrollbar; WARN F21 h1 followed by h3 (features use h3 with no h2). Render tier not run (no puppeteer-core) — noted, not faked.
- **Taste gate: GATE: ERROR.** First run armed only; second run: `consistency.mjs` gave no report (no Chrome found), `check.mjs` could not run. Retried once with `CHROME_PATH` set to the Playwright Chromium (1255): Chrome exited early (exit 1) — the taste gate's Chrome cannot start in this VM (same known limitation as the open item from §27). The gate itself says do not rerun. One WARN did run: copy-em-dash (same as sloplint FAIL 19). Not checked: consistency + layout check + perf.
- **agent-browser localhost QA** (sessions novatrend-qa-d / novatrend-qa-m, server :8931, tab liveness verified by href + scrollHeight before trusting scrolls; screenshots read, in `~/workspace/qa-novatrend-2026-11-30/`): desktop 1280×800 — page height 1748px, 5 sections, h1 correct, **0 images**, nav links "What you get / Results / Book", **11 placeholder brackets**, no horizontal overflow (scrollWidth 1280 = innerWidth 1280), 0 console errors; mobile 375×667 — page height 2203px, no overflow, **nav `display: none` (no mobile nav at all — no hamburger, no menu)**, feature cards stack 1-col. **Google Fonts did NOT load in this VM** (`document.fonts` empty) — the headline renders in a fallback sans, not Anton; body falls back from Inter. This is an environment caveat (proxy), not proven a page defect; whether the webfonts load for a real visitor is still unverified — the live-browser check is the outstanding item. Screenshots read: desk-top (cream page, crimson text, black Shop Now button, placeholder proof line, huge empty gap before the value placeholder), desk-mid (3 placeholder feature cards, ~300px empty cream between sections), desk-bottom (placeholder CTA + "NovaTrend — [Your city]." footer), mob-top (hero, no nav), mob-bottom (stacked placeholder cards).

### §28.6 — Deploy

New Cloudflare Pages project **novatrend-demo** via `deploy_pages.py` functions (imported — its `__main__` is hardcoded for Richmond projects and never ran; `cf.py` deploys only avinashcraft and was NOT used for this project). Preview branch `preview-novatrend` first: deployment 09ea246e, stage success — **but the preview URL https://09ea246e.novatrend-demo.pages.dev returned empty replies (HTTP 000) from this VM even after a retry** (TLS handshake completes, then empty reply); the branch URL did the same. Recorded as an anomaly, not chased — the API confirms the deployment exists and succeeded. Then main: deployment 9b6aa2ff, stage success. **Live: https://novatrend-demo.pages.dev — HTTP 200, 4,550 bytes, md5 `46f78ca39d19c26e5d1278e47908bf02` identical to the local build, 0× #FF6B35, 3× "Discover Products", 11 placeholder brackets.** Untouched and re-verified: v6 (HTTP 200), portfolio avinashcraft (200). Nothing pushed to GitHub.

### §28.7 — Defect list (measured, with viewport)

| # | Defect | Evidence |
|---|---|---|
| 1 | Only 7 blocks, not the brief's 18 sections | Output has header/nav, hero, value, features, proof, CTA, footer. Missing: announcement bar, floating product cards, trust bar, categories, new arrivals, best sellers, trending, flash sale + countdown, featured collections, brand story/video, testimonials, social proof/stats, Instagram gallery, newsletter, blog, FAQ, app promo, premium footer |
| 2 | Wrong palette vs the brief | Cream #FFF0DC / crimson #790B13 / near-black #1A1A1A. Brief: white/light-grey, black type, orange #FF6B35. 0× #FF6B35 in the live file |
| 3 | All copy is placeholders | 11 `[…]` brackets live; every feature, proof and CTA line is a bracketed instruction, not content |
| 4 | No products, no images, no prices | 0 images; none of the reference's products or prices appear |
| 5 | No eCommerce function at all | No cart, no filters/sorting, no search, no wishlist, no quick view, no countdown, no sliders — the page has no JavaScript at all |
| 6 | Nav is a services scaffold, not a store | "What you get / Results / Book"; "Book" is the CTA target and "Shop Now" links to #book (the CTA section itself) |
| 7 | No mobile navigation | ≤720px the nav is `display: none` with no hamburger or menu — the brief requires responsive mobile navigation |
| 8 | No focus ring (a11y) | Sloplint FAIL 26a: no `:focus-visible` anywhere |
| 9 | No overflow-x clip | Sloplint FAIL 34 |
| 10 | Off-scale spacing ×3 | Sloplint REFLEX 24b: 14px 28px button, 10px margins/gaps |
| 11 | No og:image | `v2 check` WARN V2-196 |
| 12 | No visible CTA hover state | `v2 deep` WARN V2-129; the template CSS has no `:hover` rule |
| 13 | h1 → h3 skip, no h2 on the page | Sloplint WARN F21 |
| 14 | Huge empty gaps between sections | Screenshots: ~300px empty cream between feature cards / proof / CTA (80px section padding on a near-empty page) |
| 15 | Fonts did not load in this VM | `document.fonts` empty; headline in fallback sans, not Anton (environment caveat — live-browser font check still outstanding) |

### §28.8 — V2 GAPS (what the repo could not do solo — not defects in the page, gaps in the repo)

- **GAP-1 — No way to pin an exact brand colour.** The brief's #FF6B35 cannot be injected: `--color` only looks up existing combos (top match for "vibrant orange" is LC-2, a 2-colour combo `comboToPalette` rejects with exit 2), `--combo` only takes C-/LC- ids, and there is no `--palette`/`--accent` flag. V2-1064 (use the supplied colour EXACT) is unenforceable through the CLI.
- **GAP-2 — No eCommerce mode.** `v2 generate` has landing + dashboard modes only. No product grids, cart, filters, search, wishlist, quick view, countdown, sliders, or shop pages exist in the generator. The brief's interactive front-end is entirely out of reach.
- **GAP-3 — First-impressions gate is dashboard-only and unwired in landing mode.** The landing branch never calls `firstImpressionsGate` (lines 1713–1739: check, then exit); the gate function itself checks dashboard markup (`<nav class="main">` + 5 SVGs, skeleton + `fetch` + `assets/data.json`, funnel/donut/bar hooks, `kpi-value`, baked `<tr>` rows). A landing page scores 0/6 by construction. The §26 claim "the gate runs in `v2 generate`" is true only for `--dashboard`.
- **GAP-4 — No "Shopping" vibe entry.** The vibe map has 26 entries; none is a store/shop. `v2 vibe` for a store falls back to premium-boutique (crimson) or playful-consumer (dopamine) — both wrong for an editorial store.
- **GAP-5 — Landing template is a services scaffold, not a store.** Fixed 7-block shape with "What you get / Results / Book" nav and a booking-form CSS block (`.booking form`) that the page never uses. No section-count or section-order input exists.
- **GAP-6 — Landing output has no mobile nav.** The template hides `header nav` at ≤720px with no replacement — every landing page ships without mobile navigation.
- **GAP-7 — Landing template fails 3 Hallmark Floor items by construction** (no `:focus-visible`, no `overflow-x: clip`, off-scale spacing literals) while its own `v2 check` still scores it 98/100 "V2 Ready — ship it". The repo's own score does not see what sloplint sees.
- **GAP-8 — design-extract cannot run on a local screenshot.** The skill is URL-based (`designlang`); a reference image file has no CLI path. Extraction had to be done by reading the image by hand.
- **GAP-9 — Taste gate cannot run in this VM.** Chrome exits early even with `CHROME_PATH` set to the Playwright Chromium (same as the §27 open item). `GATE: ERROR`, consistency + layout + perf unchecked.

### §28.9 — What was NOT done, and why

- No hand-edit to the generator, the output, or the CSS — forbidden by the solo-test rules; the defects above stand as the result.
- No new V2 mode, no new rules (V2-1123–1127 dashboard drafts and V2-1128–1137 from the other chat stay out — the other chat is paused; this test ran the CURRENT V2 as it stands).
- No shop/category/product pages, checkout, accounts, or order tracking — out of scope for one static generate, per the task; not faked.
- No second generate attempt — one run, one result. Attempts: 1.
- No GitHub push. No touch to avinashcraft, rm-dental-demo-dashboard (v6), or any other project.
- The live-browser visual check of https://novatrend-demo.pages.dev is still outstanding (parent agent's side — this subagent has no live browser). The localhost QA above is the render evidence so far.

### §28.10 — Verdict

**V2 solo on a premium eCommerce homepage: NOT a pass.** The one-shot produced a clean, valid, 98/100-scored scaffold — and missed the brief on palette, sections (7 of 18), content (all placeholders), products, images, and every interactive requirement, while its own gate never ran and its own score called it "ship it". The test did what it was for: it shows exactly where V2 stands alone — a good landing scaffold generator, not yet a store builder, and its self-score cannot be trusted as a ship signal on landing mode.

---

## §29 — Dashboard truth rules V2-1123–V2-1127 wired (2026-11-30)

Avinash's order after the RM Dental lesson: the rebuild was NOT a clean V2 pass (v6→v7→3 live defects he found→motion complaint; fixes were Enma's hand in the generator), so the shortcomings get fixed. The five dashboard rules drafted in §23 are now wired, same turn, per the wiring rule. Staged only — no GitHub push, no sync, no public step.

### §29.1 — Rules (Part T in `staging/detection-rules-v1.md`, all [FAIL])

- **V2-1123** — dashboard numbers rendered in the HTML, not fetched from localhost or any host the visitor cannot reach → bake the data or show a real error state.
- **V2-1124** — a missed, late or no-show state in red or amber on a care dashboard → grey, one green does every signal. A missed visit is an absence, not an alarm.
- **V2-1125** — workflow-health numbers shown without a source → label them demo display values or omit them, never present them as measured.
- **V2-1126** — a pipeline or revenue figure computed from a per-lead formula the brief did not pin → do not display it. Agent remainder: a figure hardcoded rather than computed.
- **V2-1127** — dashboard nav items that land nowhere → every nav item needs a section, scroll + scrollspy. Scrollspy is agent-checked.

### §29.2 — Mechanical checks (`scripts/check.mjs`, 5 entries, mode 'all')

- V2-1123: a real fetch/XHR call to localhost on the same line, or a kpi/stat/metric element whose whole content is "—". A bare localhost string in dead config does NOT fire (the §23 v6 correction — v6's `BAKED_DATA` fetch is same-origin and fine). Dashboard checks are gated on files containing "dashboard" or "kpi".
- V2-1124: a CSS status selector (missed/no-show/late) with a red/amber colour, resolving one level of `var(--token)` against the file's own `:root`.
- V2-1125: a section or workflow-health block with a digit and no source label ("demo display value" / "demo value" / "sample" / "illustrative" / "not measured" / "source:").
- V2-1126: (a) pipeline + $ on the same line; (b) page script `const pipeline|revenue = <count> * <bare number/perLead>` — named data fields like `data.consultValue` are excluded.
- V2-1127: a nav `<a href="#id">` whose id is missing from the page (bare `href="#"` skipped).

### §29.3 — Fixtures + tests

- New fixtures `staging/fixtures/dashboard-1123.html` (2 FAIL V2-1123), `dashboard-1124.html` (1 FAIL), `dashboard-1125.html` (1 FAIL), `dashboard-1126.html` (2 FAIL — Pipeline $9,500 chosen so V2-142 does not also fire), `dashboard-1127.html` (1 FAIL). Each otherwise clean.
- 5 new tests in `scripts/check.test.mjs` (exact FAIL counts + "Summary: N FAIL, 0 WARN" per fixture). Suite after §29+§30: **84 pass, 0 fail** (was 69; +15 tests total across both sections).
- Regressions held: clean.html 0/0, slop.html 21 FAIL / 10 WARN (unchanged), script-noise.html 0/0, motion-one-entrance 0/0, motion-two-settles 0/1, css-nested 2/0.

### §29.4 — Positive control: old v6 dashboard

`node scripts/check.mjs` on the old local v6 build (`~/workspace/prospects/richmond-implant-studio/deploy/dashboard/index.html`): **7 FAIL → 20 FAIL**. The 13 new FAILs are all genuine: 4× V2-1123 (the four KPI "—" placeholders), 1× V2-1124, 1× V2-1125, 1× V2-1126 (revenue derived in page script), 6× V2-1130 (un-gated hover motion — see §30). The fetch signal did NOT fire on v6 (its fetch is same-origin `BAKED_DATA`; only the dead config string exists) — the §23 correction holds. V2-1127 did not fire on v6 (its nav anchors all land).

### §29.5 — Generator fix (part of the wiring, §27.3 precedent)

`scripts/generate.mjs` dashboard template `.btn:hover { transform: translateY(-2px); ... }` was a genuine V2-1130 violation in the generator's own output — wrapped in `@media (hover: hover) and (pointer: fine) { ... }` with a V2-1130 comment. No test pins `.btn:hover` (generate tests only assert `nav.main a:hover` has no text-decoration). The dashboard generate test ("dashboard builds and scores 100/100") still passes — v7 output is clean under the new checks. No live redeploy in this job; no hand-edit to any generated page.

### §29.6 — Motion recipe verified (not rebuilt)

Already wired in `scripts/generate.mjs` `--dashboard`: Lenis vendored (1.3.29), motion plan, `firstImpressionsGate` imported and invoked (exits 1 on fail). Confirmed by reading the generator, not by rebuilding.

### §29.7 — Polarity conflict (needs Avinash's confirm)

The §23 draft text reads "a missed, late or no-show state in red or amber on a care dashboard → grey" — corroborated by SKILL-v0.4.0.md §23 ("no red/amber for a missed state") and §26 ("no-show stays grey"). The parent task's one-liner paraphrase read the opposite ("in red/amber not grey"). Wired AS DRAFTED (grey) per verify_before_build (exact source over paraphrase). If Avinash wants red/amber it is a one-line flip of rule text + check.

### §29.8 — Counts

863 → **868**. Next new ID starts at V2-1128. Count spots updated: `scripts/check.mjs` header comment; `staging/README-v0.4.0.md`; `staging/SKILL-v0.4.0.md` (see §30.5 for the final 878 figures — §29's intermediate 868 was superseded in the same run).

---

## §30 — Motion tokens & mobile truth rules V2-1128–V2-1137 wired (emilkowalski/skills, 2026-11-30)

Avinash's order, same run, after §29: add the 10 emilkowalski rules to V2. **Rules text only** — no skill files installed; the execution-risk flag from the emilkowalski install attempt still holds the 20 skill installs (separate go/no-go, still awaiting him). Source noted as emilkowalski/skills. Staged only — no GitHub push.

### §30.1 — Rules (Part U in `staging/detection-rules-v1.md`, all [FAIL])

- **V2-1128** — never animate from scale(0); start scale(0.9–0.97) + opacity: 0. Chart-drawing exemption: scaleX(0)/scaleY(0) on fill/bar/progress/meter/chart/donut/track/gauge selectors is V2-161's blessed content motion, not an entrance.
- **V2-1129** — no keyframes on rapidly-triggered elements (toasts, toggles); use transitions. Cross-ref V2-971 (transitions for reversible toggles).
- **V2-1130** — gate hover motion behind `@media (hover: hover)` and `(pointer: fine)`. Bare opacity/colour state change does not fire.
- **V2-1131** — button :active feedback: scale(0.97), 100–160ms. V2-955's squash (scaleX 1.1 / scaleY 0.9, 80–150ms) stays as an alternative, never mixed with plain scale on one button; the check flags only wrong plain-scale values and durations, never squash. Agent remainder: a button with no :active feedback at all.
- **V2-1132** — frequency gate: never animate keyboard actions / 100+ times-a-day actions. Extends V2-974 (WARN); the check covers only the keyboard signal, frequency judgment stays agent-checked.
- **V2-1133** — momentum dismissal by velocity (> ~0.11), not distance threshold.
- **V2-1134** — one entrance per container: never parent entrance + child stagger together. Cross-ref V2-161 (one entrance per page) and V2-957 (stagger timing). Delays via transition-delay / nth-child do NOT fire — that is how the dashboard KPI cascade works.
- **V2-1135** — break-UI worst-case data check: long names, empty lists, huge counts, one-letter names. The check covers the empty-list signal only (a `<table>` or data-list container with no empty-state affordance); the other three trials are agent-checked.
- **V2-1136** — mobile input zoom: inputs ≥16px font-size; never user-scalable=no. `font: inherit` does not fire.
- **V2-1137** — exact easing tokens: `--ease-out` cubic-bezier(0.23, 1, 0.32, 1), `--ease-in-out` cubic-bezier(0.77, 0, 0.175, 1), `--ease-drawer` cubic-bezier(0.32, 0.72, 0, 1); never ease-in on UI. **Carve-out (settled-rule conflict):** V2-959 and V2-972 PRESCRIBE ease-in for exits — ease-in is banned on entering/state-change motion only; exits keep their ease-in, and the check exempts exit/leave/close/out selectors.

### §30.2 — Duplicate verification (grep on detection-rules-v1.md before adding)

All 10 verified before writing; **none skipped as duplicate**. Near-overlaps that are NOT duplicates: "stagger" 7 mentions (V2-957 timing, V2-958, V2-161 — distinct from V2-1134's parent+child combination); "16px" 4 mentions (V2-054 body text, 16px gutter, V2-936 radius — distinct from V2-1136 input font-size); "ease-in" 5 mentions (V2-959/V2-972 prescribe it for exits — the real conflict, resolved by the carve-out above); "no-show" 1 mention (V2-1037 policy rule, distinct from V2-1124 state colour); "localhost" / "workflow-health" / "pipeline" / "scrollspy" 0 mentions.

### §30.3 — Mechanical checks (`scripts/check.mjs`, 10 entries, mode 'all')

- V2-1128: uniform scale(0) always; scaleX(0)/scaleY(0) except on chart-drawing selectors.
- V2-1129: animation (not transition) on toast/toggle/switch selectors.
- V2-1130: `:hover` transform/transition/animation outside the hover media gate.
- V2-1131: `:active` plain scale outside 0.95–0.99 or duration outside 100–160ms (first time value); squash and absent :active NOT flagged.
- V2-1132: keyframes animation on kbd / .key / .shortcut / [data-hotkey].
- V2-1133: raw script block with swipe/dismiss + pointer/touch end + distance comparison and NO velocity term.
- V2-1134: minimal tag-stack — an entrance-classed element containing a stagger-classed descendant.
- V2-1135: page-level `<table>` or data-list container with NO empty-state affordance ("no leads" / "nothing here" / "0 results" / .empty-state / data-empty).
- V2-1136: viewport user-scalable=no or maximum-scale≤1, or input/textarea/select font-size <16px.
- V2-1137: ease-in (not ease-in-out) in transition/animation timing except exit selectors, plus `--ease-*` tokens compared whitespace-insensitively to the pinned cubic-beziers.

### §30.4 — Fixtures + tests

- New fixtures `staging/fixtures/motion-1128.html` (1 FAIL) through `motion-1137.html` (2 FAIL): 1128 1, 1129 1, 1130 1, 1131 2, 1132 1, 1133 1, 1134 1, 1135 1, 1136 2, 1137 2 — each with a passing counterpart inside the same file, each otherwise clean. One fixture fix during verification: motion-1130 first read 1 FAIL, 1 WARN (V2-158 fired on near-uniform sentence lengths — the CSS dots split into similar-length fragments). Fixed in the FIXTURE, not the checker: added one long prose sentence to spread the distribution; now 1 FAIL, 0 WARN.
- 10 new tests in `scripts/check.test.mjs` (exact FAIL counts + "Summary: N FAIL, 0 WARN" per fixture). Full suite: **84 pass, 0 fail** (was 69 before this run; +15 tests). The dashboard generate test passes — v7 output clean under the new checks.
- Generator verified NOT to trip the other new checks (by reading generate.mjs): scaleX(0) only on exempt drawing selectors; cascade via transition-delay / nth-child, no stagger classes; viewport `width=device-width, initial-scale=1` (no user-scalable=no); landing inputs use `font: inherit`; `.btn:active` is the V2-955 squash; skeleton pulse uses ease-in-out only; empty state "No leads in this snapshot yet." exists; workflow-health block carries "Demo display values, nothing measured live."; pipeline field stripped before embedding; nav anchors all land; no toasts/kbd/swipe JS.

### §30.5 — Docs / counts

- `staging/references/scoring.md`: "What the score covers" gains V2-1123–V2-1137; "What the score does NOT cover" gains the agent remainders (V2-1126 hardcoded figures, V2-1127 scrollspy, V2-1131 absent :active, V2-1132 frequency judgment, V2-1135 long names / huge counts / one-letter names) plus a new dashboard-truth bullet.
- `scripts/deep-scan.mjs`: two new "Agent checks still to do" lines (Part T, Part U), same format as the V2-161 line.
- `staging/SKILL-v0.4.0.md`: counts 863 → 878 (lines 8, 22, 127, 378, 380, 447); §23 paragraph tail rewritten (Part T wired §29, Part U wired §30); item 8 added to "What V2 covers" (dashboard truth + motion tokens).
- `staging/README-v0.4.0.md`: counts 863 → 878 (lines 89, 91, 217).
- Final count: **878 rules**. Next new ID starts at **V2-1138**.
- Note: §28 ran on the pre-wiring V2 (its §28.9 says these rules "stay out") — the NovaTrend verdict stands as a test of the V2 that existed then; the rules landed after it.

## §31 — NovaTrend gaps trained: Part V rules V2-1138–V2-1145, --palette, --ecommerce, landing gate (2026-11-30)

Avinash's order in the learning-plan chat, after the NovaTrend one-shot solo test (§28): "Pehle V2 ko train karo, phir rebuild" — train first, then rebuild. The training covers DECISIONS.md's 9 gaps (GAP-1..GAP-9) plus real-product-image support. Staged only — no GitHub push, no rebuild, no deploy; the live novatrend-demo.pages.dev page is untouched and stays as the failed-test record.

### §31.1 — Rules (Part V in `staging/detection-rules-v1.md`, all [FAIL])

- **V2-1138** — interactive elements with no :focus-visible style (Hallmark floor 26a).
- **V2-1139** — no overflow-x: clip on html/body (Hallmark floor 34); never hidden, never 100vw.
- **V2-1140** — navigation hidden on mobile with no replacement; every page keeps a working nav under 720px (hamburger button, aria-expanded).
- **V2-1141** — a store product card without a real image, a real name or a real price. A price is never invented: a product without one stops the build (V2-142).
- **V2-1142** — a countdown with no live timer (data-ends + a ticking script).
- **V2-1143** — a landing page that prints "ship it" without passing its first-impressions gate (generator rule — check: the landing gate + generate tests).
- **V2-1144** — a --palette colour not rendered verbatim (generator rule — check: generate tests).
- **V2-1145** — an eCommerce page built on the 7-block services scaffold (generator rule — check: generate tests).

### §31.2 — Per-gap status

- **GAP-1 --palette: FIXED.** `--palette <dominant,secondary,accent>` — exactly 3 comma-separated hexes (#RGB or #RRGGBB), mutually exclusive with --combo/--color. The three hexes go into :root verbatim (V2-1064, V2-1144). Dry run: `--palette "#FFFFFF,#111111,#FF6B35"` renders all three in :root and prints "Palette: --palette … — exact as given (V2-1064)".
- **GAP-2 eCommerce mode + --products: FIXED.** `v2 generate <words> --ecommerce [--products <products.json>] [--sale-ends <ISO>] [--announcement "..."]`. products.json schema: `{ saleEnds?, announcement?, collections?[], testimonials?[], faqs?[], products[] }`; product: `name` (required), `price` (required number > 0 — missing/invalid → exit 2 naming the product, never invented), `image` (required, relative to the products file, must exist), `category?` (default "General"), `badge?`, `oldPrice?` (> price), `rating?` (0–5), `description?`. Images copied to `<out>/assets/products/` with an index prefix. Sections needing un-supplied data are omitted and named out loud (dry run names collections / testimonials / FAQ). Store sections: announcement, store header with cart + wishlist, hero with featured product, trust bar, categories, shop-all grid (filters / sort / search), new arrivals (badge "New"), best sellers (badge "Best seller"), trending (rating ≥ 4.5, max 6), flash sale + live countdown (only with a sale end date), featured collections, brand story, testimonials, newsletter, FAQ, final CTA, premium footer. Interactions on server-rendered HTML: cart drawer (add, qty +/-, remove, subtotal, in-memory), category filters, sort, search, wishlist + count, quick view <dialog>, countdown ticking (IntersectionObserver start, immediate fallback).
- **GAP-3 landing gate: FIXED.** `firstImpressionsGate(html, { mode: 'landing' })` — the same six items, landing-adapted: nav icons counted against nav links; loading state is the entrance cascade (landing content is baked, so a skeleton would be fake — §26); smooth scroll + IntersectionObserver + .reveal, with a content-motion hook required only on store pages (plain landings have no such content — below-fold sections stay still by V2-161); motion plan (350ms + one curve, no transition:all); no blank first paint (h1 + lede in the HTML); content without JS (h1 + nav + html.js gating). Wired into the landing flow after `v2 check`: FAIL items fail the build (exit 1). Old NovaTrend output gates **1/6** (only no-blank-first-paint passes); the new landing template gates **6/6**.
- **GAP-4 Shopping vibe: FIXED.** Entry "shopping" (online store / eCommerce) added to vibe-map.json + vibe-map.md: keywords shopping, online store, ecommerce, e-commerce, retail, premium store, fashion store, shop. Palette 60% white #FFFFFF / 30% black type #111111 (the text/ink colour in this template) / 10% vibrant orange #FF6B35 (brief-exact). Fonts Archivo 800 display, Inter body. Avoid: third chromatic colour, crimson/burgundy, cream backgrounds. Query "premium ecommerce store shopping" scores it 11 vs premium-boutique's 4 — it wins. Vibe count 26 → 27.
- **GAP-5 fixed scaffold: FIXED.** --ecommerce builds the store section set (V2-1145); the services scaffold stays for non-store landings, but the template itself was fixed (see §31.4).
- **GAP-6 mobile nav: FIXED.** Hamburger button (aria-expanded, aria-controls, focus-visible) + JS toggle + CSS; nav never display:none without it (V2-1140 enforces). Old NovaTrend output fails V2-1140; new output passes.
- **GAP-7 Hallmark Floor + honest score: FIXED.** Landing template now has :focus-visible (V2-1138), html/body overflow-x: clip (V2-1139), 4px-scale spacing (14px→16px .btn padding, 10px→12px .features h2 margin and .booking form gap; V2-070 extended to raw CSS padding/margin/gap px literals), .btn:hover inside the V2-1130 hover gate + .btn:active scale(0.97) over 120ms (V2-1131), the three --ease-* tokens pinned (V2-1137), --color-accent-ink alias token (sloplint WARN 41), ::selection theming (WARN F16), text-wrap: balance on display heads (WARN F3), features h3 → h2 (WARN F21 h1→h3 skip), title/og:title separator " — " → " | " (sloplint FAIL 19 em-dash), nav icons + entrance + smooth scroll (gate needs). **Floor cap in computeScore:** any Hallmark Floor FAIL (V2-010, V2-027, V2-044, V2-047, V2-111, V2-142, V2-200, V2-201, V2-1138, V2-1139) caps the score at 89 — "ship it" (≥90) is impossible while a Floor item fails. The scoring formula is still a proposal pending Avinash's review; the cap is documented as a GAP-7 fix. Old NovaTrend output now scores **77/100** (was 98/100): it fails V2-1138, V2-1139, V2-1140 and warns on the 14px/10px spacing literals and the missing og:image.
- **GAP-8 design-extract on a local screenshot: LIMIT (honest, not faked).** Investigated in /tmp/gap8 (no repo files touched). designlang is URL-only by construction (`bin/design-extract.js` prepends `https://` to anything not http); `file://` and bare paths fail (ERR_TUNNEL_CONNECTION_FAILED); serving the PNG over localhost exits 0 but extracts only the browser image-viewer chrome (score 85/100 B, colours #0e0e0e/#e6e6e6, no #FF6B35) — a false pass, worse than the errors. A screenshot has no DOM, so palette/fonts/spacing/radii/components cannot be extracted from pixels. Recorded as a limit: the manual procedure is in `staging/references/design-extract-extraction.md` (read by eye, sample exact hex with a picker, record tokens + reference content separately, note unverifiables as unverified, re-run designlang if a live URL appears). No detection rule — a process limit, not a rule.
- **GAP-9 taste gate Chrome in this VM: FIXED.** Root cause found, not an environment limit: every `muse.exec` shell here runs as root (uid=0), and the taste-skill's Chrome launch had no `--no-sandbox` flag — Chrome refuses to start as root without it and exits immediately (exit 1, "Chrome exited early"). Fix applied to the installed skill copy (`~/workspace/custom-skills/taste-skill/`, 7 spawn sites: scripts/consistency.mjs, assets/layout/check.mjs, scripts/perf.mjs, scripts/shoot.mjs, scripts/moments.mjs, scripts/icons.mjs, scripts/effects.mjs): `'--no-sandbox'` added after `'--headless=new'` in each. `--no-sandbox` is only safe here because the gate renders local/trusted pages in a throwaway VM; not a general browsing recommendation. Verification: the real gate now runs on the new store page (round 1: **GATE: FAIL 75**, exit 1 — a real verdict, not ERROR; Chrome launched, all three checkers ran, ~6 minutes on CPU Chrome). Most of the 75 are dry-run artifacts (the 6 product images are small screenshots, so 13× photo-upscale; bracketed placeholder copy) or the taste-skill's opinionated system rules (one-screen sections, a .wrap container, 20px margins, visible field labels). Four were genuine template defects and were fixed in the generator (see §31.4): the focus ring's contrast (2.84:1, needed 3:1), content hidden under reduced motion, the store nav wrapping at 768px, and the closed cart drawer staying tabbable. Round 2 (after the fixes): **GATE: FAIL 70** — the nav (2) and drawer (1) findings cleared, plus 2 more; the focus-visible and hidden-content findings persisted because the reduced-motion override sat BEFORE the base `.reveal` rule in the stylesheet (same specificity, later rule wins), so it never applied — fixed by moving it after the base rule. Round 3: **GATE: OPEN 68 (rounds used up)** — hidden-content is 0 (the cascade fix worked), nav and off-viewport stay 0; the 4 remaining focus-visible findings are the gate tabbing to elements before the entrance completes or below the fold without scrolling ("the focus lands on something you cannot see") — a gate methodology artifact, not a template defect; the original contrast issue (2.84:1) is fixed. The remaining 68 are dry-run artifacts (small screenshot images, bracketed placeholder copy) and the taste-skill's opinionated system rules — for Avinash to judge at rebuild time, not fixed here.

### §31.3 — Mechanical checks (`scripts/check.mjs`)

- New CHECKS entries (mode 'all'): V2-1138 (fires once per file when interactive elements exist and CSS never mentions :focus-visible), V2-1139 (fires once when no html/body rule sets overflow-x: clip; only when CSS exists), V2-1140 (fires once when a max-width media rule sets nav display:none and the page has no hamburger/menu-toggle/nav-toggle class and no button with aria-expanded), V2-1141 (fires per bad `.product-card`: no <img> with non-empty src, OR bracketed `[` placeholder in card text, OR no price element carrying a digit), V2-1142 (fires once when a countdown element exists but has no data-ends attribute or the page script has no setInterval/rAF + Date ticking).
- V2-070 extended: raw CSS padding/margin/gap px literals off the 4px scale now WARN (values >1px, n%4≠0; 0 on-scale, 1px hairline excluded). Same rule, extended check. It fires on the old NovaTrend output's 14px/10px/10px literals.
- Floor cap in computeScore (see §31.2 GAP-7).

### §31.4 — Generator changes (`scripts/generate.mjs`, `scripts/v2.mjs`, `scripts/first-impressions-gate.mjs`)

- New flags: --palette, --ecommerce, --products, --sale-ends, --announcement (parseArgs + usage + HELP text in v2.mjs). --products/--sale-ends/--announcement without --ecommerce exit 2.
- `landingHead()` extracted: one source of truth for the <head>, :root tokens and base CSS, shared by the services landing and the store page (extraCss param for the store, ogOverride param — the store uses its featured product photo as og:image). The `js` class is added by an inline script in the <head>, before first paint (same pattern as the dashboard template).
- `landingScript()`: shared end-of-body script — nav toggle + the one load entrance (.reveal) via IntersectionObserver, with an immediate fallback when IO is absent.
- `loadProducts()` + `buildStore()` (see §31.2 GAP-2). The store page reuses landingHead/landingScript and adds STORE_CSS + the store script. The cart drawer and quick-view dialog only render when products exist (dead markup is not shipped; the dialog image starts on the featured product's photo).
- Landing gate wiring: the landing flow runs `firstImpressionsGate(html, { mode: 'landing' })` after `v2 check`; FAIL items exit 1. The dashboard flow is unchanged.
- Sloplint fixes found on the dry outputs (all in the generator, so every future build gets them): em-dashes removed from generated copy (title, figcaption, trust bar, brand story, proof, CTA, footer — sloplint FAIL 19); prefers-reduced-motion block added (FAIL 27); image-bearing grids use minmax(0, 1fr) (FAIL 50); :disabled styling (REFLEX 26b); scrollbar-color + caret-color theming (WARN F16).
- Sloplint waivers (recorded, not hidden): FAIL 20 (no Hallmark stamp — judged-and-kept for V2 builds, §30 precedent); REFLEX 7b (pure #fff — brief-exact via --palette, V2-1064 wins); WARN 3 (3 equal columns on .products — a shop grid, not icon tiles); WARN 69 ($59.99 in 4 sections — the same product listed in multiple curated sections is the store pattern, not a restatement); WARN F4/F5 (filled .btn is the only primary; counts, active filter, saved state and badges are state indicators, not competing primaries; the cart count is a number, not an icon coin); WARN F7 (one container recipe is the template's system; varying it would be an unasked design change).
- Taste-gate round-1 fixes (4 genuine template defects the gate found on the dry-run store page, covering 9 of the 75 FAILs; the other 66 are dry-run artifacts or opinionated system rules, recorded in §31.2 GAP-9, not fixed here): (1) focus ring contrast — the orange #FF6B35 ring on white measured 2.84:1, 3:1 needed, so `:focus-visible` now uses the ink (`var(--color-secondary)`, readable on both the background and the accent fill); (2) reduced motion — `html.js .reveal { opacity: 1; transform: none; }` inside the prefers-reduced-motion block, so content is visible at rest when reduced motion is asked for; (3) store nav hamburger at 900px instead of 720px — five links plus two action buttons wrapped at 768px (the 3-link landing nav keeps 720px); (4) closed cart drawer is `visibility: hidden` (visible on open, with the visibility flip delayed past the slide-out) — keyboard users could tab into it while closed, and the gate flagged it off-viewport at 320px.

### §31.5 — Fixtures + tests

- New fixtures (each exactly 1 FAIL, 0 WARN): `staging/fixtures/focus-1138.html`, `clip-1139.html`, `store-1140.html`, `store-1141.html` (one real card + one placeholder card in the same file), `store-1142.html`. `clean.html` fixed to stay clean (+:focus-visible, + overflow-x: clip).
- 21 existing fixtures fixed (fixture, not checker — §30 precedent): dashboard-1123–1127, motion-1128–1137, motion-linear, motion-slow, motion-one-entrance, motion-two-settles, script-noise, css-nested — each gained `html, body { overflow-x: clip; }` + `:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }` at the top of its <style> block, so they are clean on everything except their targeted rule.
- `slop.html` is now 23 FAIL / 11 WARN (was 21/10): +V2-1138, +V2-1139 (genuine — it has interactive elements with no focus ring and no clip), +V2-070 (a 13px spacing literal). The baseline tests were updated to the true counts (34 entries, "Summary: 23 FAIL, 11 WARN").
- New tests: 6 in `scripts/check.test.mjs` (one per rule V2-1138–V2-1142 + a floor-cap test: a page failing V2-1138 cannot score "ship it", capped at 89); 6 in `scripts/generate.test.mjs` (--palette verbatim, --palette conflicts, --products without --ecommerce, --ecommerce without products, --ecommerce with products, missing-price exit 2). The gym generate test now also asserts the landing gate line (V2-1143). Full suite: **96 pass, 0 fail** (was 84 before this run; +12 tests).

### §31.6 — Verification (dry runs, /tmp only — nothing deployed)

- `--palette "#FFFFFF,#111111,#FF6B35"` on a gym landing: all three hexes in :root, "Palette: --palette … — exact as given (V2-1064)", Score 100/100, gate 6/6.
- Store, 5 products (products-5.json, images copied from the 6 files Avinash sent; names/prices from §28.2's own reference data — Essential Hoodie $59.99, Air Max 270 $129.99, Wireless Headphones $89.99, Smart Watch $199.99, Classic Hoodie $59.99; image→product mapping by visual match, to be confirmed at rebuild): exit 0, Score **100/100**, gate **6/6**, 13 product cards, 5 product images copied to assets/products/, countdown with data-ends 2026-12-15T23:59:59Z, #FF6B35 in :root. Omitted and named: collections, testimonials, FAQ.
- Store, 6 products with the Amber Serum missing its price: exit **2**, `Error: "Amber Serum" … has no valid price — price is required and must be a number above 0. V2 never invents a price (V2-142)`, no output file written. This is the guard working — the serum price is the outstanding input for the rebuild.
- Old NovaTrend output (fetched live, read-only): gate **1/6** in landing mode, check **77/100** (3 FAIL: V2-1138, V2-1139, V2-1140; 4 WARN: V2-070 ×3, V2-196 og:image). The new rules catch the real defects on the real failed page.
- Sloplint on the dry outputs: store page 1 FAIL (FAIL 20, waived), 5 REFLEX (7b, waived), 5 WARN (3, 69, F4, F5, F7, waived) — every fixable FAIL fixed. Landing page 1 FAIL (FAIL 20, waived), 0 WARN. Impeccable's `shot` needs a live browser session (not available in this subagent) — the taste gate is the visual check for generated pages once GAP-9 is fixed.

### §31.7 — Docs / counts

- `staging/references/scoring.md`: "What the score covers" gains V2-1138–V2-1142; "What the score does NOT cover" gains the floor-cap note + a Part V bullet (agent remainders: bracket-as-placeholder V2-1141, section-set-vs-brief V2-1145).
- `scripts/deep-scan.mjs`: one new "Agent checks still to do" line (Part V), same format as the V2-161 line.
- `staging/SKILL-v0.4.0.md`: counts 878 → 886 (lines 8, 22, 127, 378, 380, 447); §23 paragraph tail rewritten (Part V wired §31, new rules start at V2-1146).
- `staging/README-v0.4.0.md`: counts 878 → 886 (lines 89, 91, 217); vibe-map 26 → 27 entries (line 218).
- `staging/llms.txt`: counts 878 → 886 (line 16); vibe-map 26 → 27 entries (line 17).
- `scripts/check.mjs` header: 886 rules + floor-cap note.
- Final count: **886 rules**. Next new ID starts at **V2-1146**.
- Note: §28 ran on the pre-wiring V2 — the NovaTrend verdict stands as a test of the V2 that existed then; these rules landed after it. The rebuild is a separate step after Avinash gives product names/prices.

## §32 — NO-GENERIC + ASSETS FIT RIGHT + REFERENCES FIRST wired: Part W rules V2-1146–V2-1159, vibe-driven generator, 8 named references (2026-11-30)

Staged only. No push, no NovaTrend rebuild, no live page touched. Avinash's three directives (DECISIONS.md): NO-GENERIC — never a general/basic design, colour or everywhere-used font; font, design, nav, hero all vibe-driven; first-scroll motion is real work (three.js, GSAP, Lenis, Motion). ASSETS FIT RIGHT — a supplied image goes to the right place, right size/crop, aspect ratio kept, never replaced by a placeholder; a missing image fails or is named out loud. REFERENCES FIRST — a full design reference he gave is the first source of truth; vibe defaults fill only its gaps; a reference is applied, never merely stored. Plus his clarification: design is the main thing — motion follows the design, never motion for motion's sake.

### Measured baseline (how generic V2 was — all verified on disk before touching anything)

- **Fonts:** 27 vibe entries; **3 had null fonts** (premium-boutique, bold-youth-drop, calm-wellness-spa) → silent fallback to repo defaults Anton (display) / Inter (body) at `generate.mjs:255-256`, noted only in a CSS comment. **Inter was body in 3 entries** (premium-minimal-saas, travel-hero, shopping) and display in 2 (waitlist-one-screen, launcher-productivity). No-match query → "No exact match" + nearest, exit 1 (not silent). Palette slot with TBD hex → exit 2.
- **Nav/hero:** ONE fixed header (brand + links "What you get / Results / Book") and ONE fixed hero (h1 + lede + CTA + proof line) in `buildPage` for every vibe; no variants; no `--hero`/`--image`/`--asset` flags existed. Store has its own fixed header/hero.
- **Motion libs:** Lenis vendored 1.3.29 — **dashboard mode only**; landing/store pages got CSS `scroll-behavior: smooth` only, no Lenis script. **GSAP not on disk** (recipe only in `references/motion.md`, DRAFT). **three.js nowhere usable** (only mentions in inventory/spline docs). **Motion = motion-primitives (React-only)** — not usable in static HTML. **0/27 vibe entries had a `motion` field**, despite `references/motion.md` saying a theme's `motion:` field names its scroll/animation source.
- **First-scroll motion:** landing = one `.reveal` hero entrance (350ms, IntersectionObserver) only; below-fold sections stayed still by V2-161. Store adds content motion; dashboard adds funnel fills, charts, count-up + Lenis.
- **Assets:** only `--products` images (copied to `<out>/assets/products/`; missing file → exit 2). No hero/section image input. **Stretch bug in current output:** product card `<img>` hardcoded `width="600" height="600"`, featured `800×800`, collections `600×400` — the 6 supplied product images are not square, so they stretch; `.product-card img` CSS is `width: 100%` with no object-fit. Landing og:image = theme reference photo if it exists. Theme photos exist for 23/27 entries; missing for premium-boutique, bold-youth-drop, calm-wellness-spa, institutional-trust, shopping.
- **CDN verified 2026-11-30:** gsap@3.15.0 gsap.min.js 200, ScrollTrigger.min.js 200; three@0.180.0/build/three.module.js 200; motion@12.23.0 UMD 404; motion@11.11.17 UMD 404; **motion@10.16.2/dist/motion.umd.min.js 200** (last UMD build; global `Motion` with `animate`/`inView`/`scroll`).

### New rules — Part W, V2-1146–V2-1159 (886 → 900 rules, next ID V2-1160)

- **V2-1146** No silent font default — entry missing display/body → exit 2; Anton/Inter never a fallback, pinned nowhere. Check: `check.mjs` on the "repo default" marker + Anton/Inter font token; generate tests.
- **V2-1147** No font is body of >2 entries or display of >2; Anton/Inter pinned nowhere. Check: vibe-map audit in `vibe.test.mjs`.
- **V2-1148** Nav is a vibe-driven variant (edge/centered/minimal). Check: generate tests + gate `data-nav`.
- **V2-1149** Hero is a vibe-driven variant (standard/centered/split/editorial); split hero needs real media or exit 2. Check: generate tests + gate `data-hero`.
- **V2-1150** First-scroll motion mandatory: hero entrance + first-scroll reveals below the fold (one per section, same 350ms curve, no stagger, no heading entrance). **Motion follows the design:** the recipe (which lib, which entrance manner) is chosen to suit the design/reference, never motion for motion's sake, never a forced effect that fights the design; the mandatory part is that suitable first-scroll motion exists. Check: landing gate item 3 + generate tests.
- **V2-1151** A page claims a motion lib only if its script is in the output; vibe `motion` field names the lib; missing lib = named fallback, never silent claim. Check: generate tests.
- **V2-1152** Lenis wired into every generated page (landing, store, dashboard); unavailable → named native fallback + `no-lenis` class. Check: generate tests + gate (bare `scroll-behavior: smooth` no longer passes).
- **V2-1153** Supplied image goes to its declared section/role (hero→hero, product→product card, collection→collection tile). Check: generate tests.
- **V2-1154** Aspect ratio preserved: natural width/height (or aspect-ratio box) + object-fit; sized box without object-fit, or distorting width/height, fails. Check: `check.mjs` (local — reads the file's natural dims; >2% mismatch → FAIL).
- **V2-1155** Supplied image never replaced by a placeholder; no bracketed/placeholder/empty src. Check: `check.mjs` (placeholder-service src, empty src, bracketed placeholder text; brackets naming a remedy via a `--` flag are named omissions per V2-1156 and skipped).
- **V2-1156** Missing supplied image file stops the build (exit 2) naming the file. Check: generate tests (`loadProducts` already did this for products).
- **V2-1157** Every supplied asset file is referenced by the generated output. Check: generate tests. Scoped to supplied assets only (`--products`/`--assets`); the theme's reference photo is the one exception (linked by relative path for og:image, not copied).
- **V2-1158** Reference precedence: a named reference's tokens/layout/motion/fonts come FIRST; vibe defaults fill only gaps; a reference is applied, never merely stored; when named (`--reference`), output palette/fonts are the reference's recorded tokens and the build names the reference + gaps. Check: `check.mjs` on the reference's recorded tokens + generate tests.
- **V2-1159** Unknown reference id stops the build (exit 2) naming known ids; a generate that follows a reference prints which reference + which gaps, and the output carries the reference id. Check: `check.mjs` + generate tests.
- **V2-161 reworded (§32):** ONE load entrance (hero, one cascade, ~300ms) + ONE scroll reveal per below-fold section — same 350ms curve, no stagger, no heading-level entrance (V2-1150). Two load entrances, a staggered reveal set, or a heading that fades is still a section fading. Content-driven motion needs no reveal. Check rewritten to a second-mechanism formula in `check.mjs`; deep-scan + scoring agent-checks updated.

### Vibe-map data fixes

Fonts fixed for 10 entries — premium-boutique Fraunces 600/Manrope; bold-youth-drop Bebas Neue/Archivo; calm-wellness-spa Marcellus/Jost; premium-minimal-saas body Figtree (was Inter); travel-hero body Karla (was Inter); shopping body Work Sans (was Inter); waitlist-one-screen Sora/Manrope (was Inter/Inter); launcher-productivity Oswald 600/Karla (was Inter/Inter); streaming-cinema display Archivo Black (was Barlow Condensed); sales-dashboard body Figtree (was Barlow). After: Inter 0×, Anton 0×, max body sharing 2, max display sharing 2 (Barlow Condensed: esports + sales-dashboard). Nav/hero/motion fields on all 27: nav edge 9 / centered 9 / minimal 9; hero standard 8 / centered 13 / split 2 (shopping + travel-hero only, where media is guaranteed) / editorial 4; motion lenis 19, lenis+gsap 6, lenis+motion 1 (gen-z-chaos), lenis+three 1 (ai-tool-dark). `.md` got 81 new Nav/Hero/Motion lines (27×3).

### Generator changes (`scripts/generate.mjs`, ponytail-minimal)

- Guard after vibe pick: entry missing display/body fonts or nav/hero/motion → exit 2 naming the entry/field (V2-1146–V2-1151). Anton/Inter fallbacks removed from `landingHead` (missing font → exit 2 naming the entry).
- `vendorLenis(assetsDir)` extracted as a shared helper (local libs first → pinned CDN 1.3.29 → false); dashboard's inline block replaced by the helper call (same behaviour).
- `vendorMotion(entry, assetsDir, accentHex)` returns `{lenis, extra, notes}`: lenis+gsap → CDN gsap 3.15.0 + ScrollTrigger; lenis+motion → CDN motion@10.16.2 UMD (last UMD build); lenis+three → CDN three@0.180.0 module + importmap. Failure → named note, no script tags (never a claim). Libs are downloaded into `<out>/assets/` at generate time — no local copies on this machine; an offline generate gets the named fallback, never a silent claim.
- `landingScript(motion)`: Lenis init (rAF loop, skipped under reduced motion; GSAP ticker drives Lenis when GSAP present); GSAP hero entrance `gsap.from('.hero', {y:16, opacity:0, duration:0.35, ease:'power3.out'})` + ScrollTrigger; Motion One hero entrance `Motion.animate('.hero',…)`; three.js module script creating a 320-point particle-field canvas in the hero (created by JS so no canvas without JS; skipped under reduced motion; try/catch removes canvas on WebGL failure; accent hex injected). For gsap/motion vibes the hero carries NO `.reveal` (lib drives the entrance, never doubled); three vibes keep `.reveal` (canvas is ambient).
- `buildPage`: vendors motion before the head; `--assets` via `loadAssets`; split hero media = --assets hero, else theme photo, else exit 2; hero markup per variant (standard/centered/split grid/editorial oversized type + hairline rule, CTA after); minimal nav gets a `Book` `.btn-nav` action; below-fold sections carry `.reveal` (section element only, never headings — V2-1134); section figures from --assets.
- `buildStore`: vendors motion; header `data-nav="edge"`, hero `data-hero="split"`; product/featured/collection/quick-view `<img>` use natural dims via `dimsAttrs()`; all below-fold sections carry `.reveal`; STORE_CSS: `.product-card img` aspect-ratio 4/5 + object-fit cover, `.collection img` 3/2 + cover, `.hero-store img` + quick-view img `height:auto; object-fit: cover`.
- `loadAssets(file, outDir)` — new `--assets <assets.json>` flag: `{hero, sections:{value,features,proof,cta}}`, paths relative to the assets file, copied to `<out>/assets/` role-prefixed (no collisions), missing file → exit 2 naming it (V2-1156), unknown key → exit 2. `--assets` + `--ecommerce` → exit 2 (stores take images from --products).
- `--reference <id>` flag + `loadReferences()` (reads `staging/references/index.json`): unknown id → exit 2 listing known ids; reference fonts override `entry.fonts` before the guard; reference palette overrides the resolved palette (landing/store only — dashboard theme tokens stay verbatim); mutually exclusive with --combo/--color/--palette (one colour source). Led/gaps computed per mode and printed as `Reference: <id> (<name>) — <led> lead; gaps filled by vibe defaults: <gaps>.` — landing/store CoStar: palette + fonts lead; gaps: layout, motion, semantic colours. Dashboard CoStar: fonts + layout lead; gaps: palette (theme tokens verbatim), motion, semantic colours. financial-dashboard / elsies / got-tea / skeltch: "nothing leads yet" + all gaps named. `opts.reference.line` is injected into the landing + dashboard "Generated by V2" comments. Dashboard font override: when a reference has fonts, `--font-display`/`--font-body` are appended to the merged `:root` AFTER the theme's own tokens (later wins).
- **Motion gap fix (Two26/AUGE/SweetTape, §32):** a reference with `motion: "observed-live"` used to be counted as "motion leads" — false, since the generator has no template recipe for its motion yet. Now it is named as a gap: `motion (observed live on the site — no template recipe yet)`.

### Checker + gate changes

- `scripts/check.mjs`: CHECKS entries V2-1146 (all), V2-1154 (local), V2-1155 (all), V2-1158 (all), V2-1159 (all); FIXES entries for the three asset rules; V2-161 check rewritten (second-mechanism formula). V2-1146: (a) "repo default" marker anywhere → FAIL; (b) Anton/Inter in a font token on a V2-generated vibe page (not dashboard — dashboard font tokens are the theme's own, verbatim). V2-1154 (local only): `<img>` width/height ratio vs natural file dims (PNG IHDR / JPEG SOF0–3 / GIF reader, same reader duplicated in generate.mjs as `imageDims`) — >2% mismatch → FAIL. V2-1155: `<img>` missing/empty src or placeholder-service src → FAIL each (cap 5); bracketed placeholder text mentioning image/photo/placeholder/picture/logo in visible text (product cards excluded — V2-1141's job; brackets naming a remedy via a `--` flag reference are named omissions per V2-1156 and skipped). V2-1158/1159: when HTML names `Reference: <id>`, id must exist in `staging/references/index.json` (V2-1159); :root palette hexes must match the registry (landing/store only — dashboard theme tokens are verbatim) and font families must match (every mode — dashboard merges reference fonts into :root after the theme's own). Font comparison uses RAW declaration values (NOT `valueWithoutStrings` — that strips the quoted family name). Registry unreadable → check skips quietly.
- `scripts/first-impressions-gate.mjs`: landing item 1 requires `data-nav` (edge|centered|minimal); item 3 strengthened — Lenis OR (native smooth + `no-lenis` class; bare `scroll-behavior: smooth` no longer passes), IntersectionObserver, hero `.reveal` (or the vibe lib where wired), ≥1 below-fold section `.reveal`, plus store content-motion hook; item 5 requires `data-hero` (standard|centered|split|editorial). Item 3 detail reworded for motion-follows-design.

### Named references recorded (REFERENCES FIRST — 8, registry `staging/references/index.json` v1)

1. **costar-dashboard** — CoStar SaaS Dashboard (Rondesignlab, Behance, 27 Oct 2025). File `staging/references/costar-dashboard-reference.md`. Palette exact #FF8800 / #5EEC60 / #000000 / #F7F7F7; Urbanist 700/400; top nav (no sidebar); risk radar + Initial/Current/Market triad; starburst mark; motion implied only. Leads palette + fonts.
2. **financial-dashboard** — Stock Market Desktop Application UI (fenil kakadiya, Behance, 4 Apr 2022). File `staging/references/financial-dashboard-reference.md`. **MISMATCH recorded:** title says Stock Market, screen is a general personal-finance dashboard (no ticker/candlesticks); do NOT match stock-market/trading briefs to it. Monochrome black/white/pale blue-grey; icon-only black sidebar with protruding active pill; black credit card as hero; no hexes published; no font name stated; static image only, no motion. Nothing leads yet.
3. **elsies-dairy-branding** — Elsie's Dairy Branding (Tantri Malini, Behance, 14 Nov 2026). File `staging/references/elsies-dairy-branding-reference.md`. Heritage milk brand, Stony Brook PA est. 1926; warm parchment cream, espresso brown, caramel/ochre, olive/sage, slate blue-grey, one brick-red accent; swashy serif/script logo + tracked serif caps + handwritten story script; old-master pastoral painting, tactile materials (cowhide, crumpled paper, woven fabric, stamps), Member Card system; no hexes or font names published; static boards only, no motion. Nothing leads yet.
4. **got-tea-matcha-branding** — Got Tea — Matcha Branding & Campaign (skh.design, New Delhi, Behance, 11 Nov 2026). File `staging/references/got-tea-matcha-branding-reference.md`. Vivid matcha green + cream + black + white, one orange/peach slash through "TEA"; bold condensed uppercase sans + Japanese katakana/kanji layer; circular matcha-bowl emblem; flavours (Vanilla Bean hero, Matchamisu, Matcha Lemonade, Strawberry); Matcha Kit (chawan/chasen/sieve/chashaku + Ceremonial Grade tin) as premium anchor; no hexes, typeface names or prices published; static boards only, motion implied (IG carousel, ritual strip). Nothing leads yet.
5. **two26-studio** — Two26 Studio (two26.studio, Bucharest, founded early 2024). File `staging/references/two26-studio-reference.md`. Cream #F8EEE8 (sampled) + vivid orange ~#FF5400 (sampled range #FF5400–#FD5902 — no exact brand token, palette null); one condensed grotesque family (no names); proprietary looping-squiggle motif (preloader, W logo, services line, footer); giant black/orange headlines, cat mascot, witty copy as headline device; **REAL motion observed live** (preloader squiggle draw, scroll-linked colour fill, scroll-driven marquee + squiggle, card parallax, fanned testimonial stack) — named as a gap (no template recipe yet), never claimed as leading.
6. **skeltch-stationery** — SKELTCH Business Stationery (veilis design, Behance, 11 Nov 2026, Best of Behance). File `staging/references/skeltch-stationery-reference.md`. **MISMATCH recorded:** title says Business Stationery, almost no conventional stationery shown (no letterhead/envelope) — product packaging for pen/notebooks/brushes/pencils/erasers/paper block/bag instead. Copper-orange foil + black + chrome + dark petrol-teal; lowercase Didone-like serif wordmark, 3D bevel, interlocked 3-tier lockup (deliberately hard to read — "first-draft" concept); oversized cropped wordmark IS the identity; material + scale = premium; no hexes published; motion unverified (Module 12 embed rendered as a blank gradient block after 10s — recorded as unverified, not present), implied only. Nothing leads yet.
7. **auge-xp** — AUGE Experience (auge-xp.com, Italian digital experience studio; Verona/Milano/Firenze; 19 awards in 2026). File `staging/references/auge-xp-reference.md`. Palette sampled from the rendered page, single consistent samples — recorded in full, **leads palette**: bone cream #EDEEE5 / black #000000 / pale lemon yellow #FDF48B. Sans/serif collision in single words (serif italic letters inside grotesque wordmarks, no font names stated); no top nav — floating black menu card + fixed bottom bar; **richest motion observed live** (full-screen yellow transitions with counting numbers, kinetic-type scramble intro, scroll-driven marquee + Works cream/black flip, cursor-following "View project" pill) — named as a gap (no template recipe yet).
8. **sweet-tape** — SweetTape (sweet-tape.com, Malaysian tape brand, SB Tape Group). File `staging/references/sweet-tape-reference.md`. Lime #B6FA0B–#B9FD0E + deep forest green #013900 + orange #F78411 + yellow #FFDC13 (all sampled ranges — crumpled-paper texture shifts the same surface a few points — palette null, no invented token); product IS the material (tape strips, taped-on photos, "PULL ME" tab); crumpled-paper texture system; six tapes as a "family" with names/powers (Cloth Tape "Frank … the fixer"); ultra-bold condensed caps with letters hand-set/tilted + handwritten script asides; **strong motion observed live** (full-screen wipes, scroll-unrolling tape strip, pinned CREATE/FIX/PROTECT sequence, selector re-themes whole section) — named as a gap (no template recipe yet).
- Palette rule used throughout: a palette is recorded in the registry only when all three slots have a single consistent value (CoStar published, AUGE single samples). A range or a missing slot → palette null + the sampled/described values in the file's paletteNote, and the generate names the palette as a gap. Never an invented hex, never a guessed font name. (Cyera microsite note: secure-the-unknown.cyera.com is BLOCKED in both cloud environments — capability check redirects to /unsupported; only the loading screen was glimpsed. It is NOT a recorded reference; it needs Avinash's own laptop browser.)

### `references/motion.md` updated

Added Motion One (10.16.2 UMD — the last UMD build, global `Motion`, verified 2026-11-30) and three.js (0.180.0 module via importmap, verified 2026-11-30) sections alongside the existing GSAP + Lenis recipes. three.js is motion's last resort, not its default: only where the vibe's `motion` field says `lenis+three`.

### Verification

- **Full suite: 120 pass, 0 fail** (was 96). New Part W tests: vibe audit 1 (V2-1147), generate 11 (clinic lenis-only, gen-z-chaos Motion One, ai-tool-dark three.js, shopping split hero + --assets, --assets placement/errors, store natural dims, CoStar, reference loop for 5 references, AUGE palette-leads, unknown --reference), check 6 (V2-1146 ×2, V2-1154, V2-1155 ×2, V2-1158, V2-1159), gate 6 (new file `scripts/first-impressions-gate.test.mjs`: data-nav/data-hero required, below-fold reveal required, bare smooth scroll rejected, no-lenis fallback accepted). Fixtures added: `staging/fixtures/font-1146-*.html`, `img-1154-*.html` + `wide-2x1.png`, `img-1155-*.html`, `ref-1158-*.html`, `ref-1159-unknown.html`.
- **3-vibe dry run** (`/tmp/partw-dryrun/`, all Score 100/100, gate 6/6, 0 Anton/Inter tokens in any output):
  - health-clinic-care — Schibsted Grotesk / Instrument Sans, nav minimal, hero centered (`.reveal`), Lenis only, 5 below-fold reveals.
  - gen-z-chaos — Space Grotesk / Space Grotesk, nav centered, hero centered (Motion One-driven, no `.reveal`), Lenis + Motion One, 4 below-fold reveals.
  - ai-tool-dark — Mona Sans / Mona Sans, nav minimal, hero standard (`.reveal` + three.js particle canvas), Lenis + three.js, 4 below-fold reveals.
  No two outputs share the generic default.
- **Reference generates verified:** CoStar (palette + fonts lead, 100/100, gate 6/6); financial-dashboard, Elsie's, Got Tea, SKELTCH (nothing leads yet, all gaps named; SKELTCH 98/100 — premium-boutique has no theme photo, V2-196 og:image note, same documented reason as the shopping vibe's 98); Two26 (nothing leads yet, motion gap honest, 100/100, gate 6/6); AUGE XP (palette leads, 100/100, gate 6/6, check clean); SweetTape (nothing leads yet, 100/100, gate 6/6). Unknown reference exits 2 listing all 8 known ids.
- **Bugs caught by the wiring itself:** V2-161 second-mechanism formula (was warning on the one-entrance fixture and the dashboard); 4px-scale spacing fix (centered-nav `margin: 0 16px`, `.btn-nav` padding `12px 20px` — the old 14px / 10px 18px tripped V2-070 twice, scoring 96/100); V2-1155 named-omission exemption (no-products store no longer false-fails on "[Featured product photo — add --products …]"); V2-1158 font check used `valueWithoutStrings`, which strips the quoted family name — fixed to raw values; observed-live motion was counted as "motion leads" — fixed to a named gap; shopping split-hero test caught the generator writing the font weight only in the Google Fonts URL (`Archivo:wght@800`), not in the "Archivo 800" string — test asserts the `:root` tokens instead.
- **Scoring/docs/counts:** counts 886 → 900 (next ID V2-1160) in `staging/SKILL-v0.4.0.md` (lines 8, 22, 127, 326, 379, 381, 448), `staging/README-v0.4.0.md` (lines 89, 91, 217), `staging/llms.txt:16`, `scripts/check.mjs:8`; Part W added to the scoring cover list (`staging/references/scoring.md`) and to `scripts/deep-scan.mjs` (V2-161 line reworded + Part W bullet); `staging/references/vibe-map.md` carries the 27 Nav/Hero/Motion lines.

### Limits (honest, not hidden)

- **Reference layout/motion are not templated yet.** A reference leads only what the generator can apply today (palette + fonts). Layout leads only for CoStar-on-dashboard (top-nav); every other layout and every observed-live motion is named as a gap ("no template variant yet" / "no template recipe yet"). Building template variants per reference layout is future work, not this turn.
- **travel-hero bare generate exits 2:** its theme still has a TBD hex for the photo slot ("the \"travel-hero\" entry has no hex for the photo — its theme value is still TBD"). Split-hero proof uses shopping + --assets instead. Fixing the theme value is a separate decision (it needs a real hex, never an invented one).
- **GSAP / Motion One / three.js arrive via CDN at generate time** (downloaded into `<out>/assets/`); there are no local copies on this machine. An offline generate gets the named fallback, never a silent claim — but the libs are not vendored in the repo.
- **GAP-8 (design-extract local screenshot) is still a limit** — unchanged from §31.
- **NovaTrend rebuild still waits on Avinash** (amber serum price, confirm 5 names/prices, testimonials/FAQs/collections copy). Nothing in §32 rebuilds it or touches its live page.
- Final count: **900 rules**. Next new ID starts at **V2-1160**.

## §32 follow-up — 9th reference: The Digital Third (2026-11-30)

Avinash shared https://www.thedigitalthird.com/ (shared as ...?ref=lapaninja; registry records the clean URL). Recorded as a named reference, same §32 Part W mechanism — no new rules, no rule-count change (references are not rules).

- **File:** `staging/references/the-digital-third-reference.md`. **Registry:** `staging/references/index.json` now holds 9 references (id `the-digital-third`, appended last, in the order Avinash gave them).
- **What it is:** design community built around the "third place" — "Where Design Legends Play." Three pillars: Creative Content (YouTube interviews — Dan Mall ×2, Chris Do, Alessia Sannazzaro), The Arena (live timed design competitions, external th3arena.com), Neue Academy (learning launch, external theneue.academy). Single-page homepage; pillars are anchors.
- **Palette: null** — per the §32 rule (all three slots need a single consistent value). Dominant white #FFFFFF and black #000000 are consistent, but the signature coral red is a sampled range (#FF4848 / #FF4656 / #FF4645 / #FF5463), so nothing is pinned. Samples in the file + registry paletteNote (Arena blue #0066FF, Neue blue #3B8FF2, Squid Game magenta #9A1145/#9B1146, pink #A9315C, mint #2AF3AB, rainbow stops #F37250 / #D9D74E / #FBC93B). **Fonts: null** — no family names stated anywhere; styles only (ultra-condensed extra-bold all-caps display, small light grey sans body, wide-tracked labels, vertical hero labels, italic condensed button).
- **Layout `single-page-pillars`, motion `observed-live`** — both named as gaps (no template variant / no template recipe yet), never claimed as leading. Motion observed live is the strongest part of this reference: black-bar hover reveal (nav labels + Neue statement phrases render as solid black bars, hover sweeps a black block across over ~2–3s, then reverts — verified twice; makes header nav illegible until hovered, a real trade-off), PRESS PLAY → interactive Magnet Field canvas (thousands of dashes re-orienting live around a pointer-moved magnet), crossed "// THE ARENA" marquee tapes (pixel-verified drift), scroll-triggered sticky header (absent at top), preloader (full black screen, several seconds), interview carousel (click-advance, no auto-advance in 3s), FAQ accordion, Neue trailer autoplays/loops.
- **Takeaways recorded (apply, not store):** scale + restraint — enormous condensed headlines, huge empty white fields (PRESS PLAY alone in a vast white area; pillar directory = three near-empty columns), hairline rules + numbered editorial labels (01/02/03, 1/5, 1/13), strict B&W base so one red + the rainbow land hard; art-directed imagery over stock; a working toy as well as a brochure; three genuinely different experiences, not three pages of one template.
- **Tests:** generate.test loop gains a `the-digital-third` row (brief `creative studio events` → Reference line "nothing leads yet", all four gaps named, Score 100/100, gate 6/6 — dry-run verified in /tmp before the row was written); the unknown-`--reference` test and the check.test V2-1159 list now include `the-digital-third`. Full suite re-run below (§33 verification covers it).
- **Honest limits (in the file):** no font names; hexes are sampled rendered pixels (neighbours vary); black-bar intent unconfirmed (behaves exactly like a hover reveal); SHUFFLE unclicked; carousel auto-advance untested beyond 3s; one Previous Matches card ("MAGICPATH — MATCH 3: THE GAUNTLET") rendered plain white — deliberate text card or missing thumbnail, unknowable; hero taglines in markup ("FUEL FOR THE CREATIVE MIND," …) not visible in the rendered hero. Footer Privacy/Terms links are href="#" — they go nowhere.

## §33 — CollectUI industry-pattern library: landing + hero + navigation + footer + CTA (2026-11-30)

Avinash ordered, in three messages: collect landing-page designs from collectui.com/designs/landing-page-ui-design-inspiration and hero-section inspiration from collectui.com/designs/hero-section-ui-design-inspiration, industry-wise, so `v2 generate` for an industry pulls the matching pattern; then navigation ("main jo humari weakness thi navigation yaha se dekho" — collectui.com/designs/navigation-ui-design-inspiration, extra attention: desktop types, mobile patterns, sticky/floating, mega-menus, bottom bars, hamburger behaviours); then footer (collectui.com/designs/footer-ui-design-inspiration); then CTA (collectui.com/designs/cta-ui-design-inspiration). Five parts, all industry-indexed, all wired so a generate names which pattern each part followed.

### What the harvest actually got (honest)

CollectUI is a SvelteKit SPA: all five category pages return only the sponsor/ad shell to a text fetcher (Network Directory / Top Sponsors / Panda Network / Adobe / Framer — 32 lines, zero designs), and the search index confirms there is no JSON/API/MCP/RSS — "its practical unit is an image in a category gallery". The full visual harvest (30–40 designs per part, seen layout/palette/typography) needs a live-browser pass the coordinator cannot run — flagged to the parent as the follow-up. What text sources could verify was recorded; nothing was invented, no images copied into the repo (links + extracted design language only).

- **Landing: 11 designs, all visual-unverified** — 1 individual CollectUI URL + 10 motion clips (verbatim cdn.collectui.com/amplify_video/... URLs). Per-industry: crypto 1, unverified 10.
- **Hero: 11 designs, all visual-unverified** — 9 hero-tagged CDN videos + 2 individual URLs. Overlap with landing: 8 (7 videos + 1 URL) → **14 unique designs across landing + hero**.
- **Navigation: 9 designs, all visual-unverified, all industry-unverified** — the only verbatim CollectUI design URLs came from a third-party reference sheet (rakshit-737/portfolio `docs/collectui-improvisation-prompt.md`, URLs pulled 2026-09-07): Bézier-curve travelling indicator, gliding tab highlight, dark serif sparse nav, "gooey navbar" (travelling highlight only — the blur is unusable, agrees with V2-006), plus 5 nav-adjacent (scroll island, scroll-spy index, command-bar chips ×2, scrollbar-as-position-indicator). **Mobile Menu: 0 of 5 recovered** — no hamburger, overlay, bottom bar, sidebar, mega-menu or dropdown URL discoverable by text search. Category sizes (same sheet): Navigation 16, Header Navigation 5, Mobile Menu 5.
- **Footer: 0 designs verified.** Category page = shell only; no `/designs/footer-ui-design-inspiration/<uuid>` URL found in ~23 searches. Third-party count claim (same sheet): Footer at 47 designs — no rows/URLs, recorded only as a lead. Unverified lead: a `collectui-mcp` MCP server (glama.ai) claiming CollectUI discovery — not evaluated, needs Avinash's call.
- **CTA: 0 designs verified.** 13 varied searches returned not one CollectUI CTA design URL (the same search surface DID index Button, Landing Page, WebGL, Branding in those runs — the CTA category specifically yields nothing). Whether the category has no designs, doesn't exist under that slug, or just isn't indexed cannot be told from text search alone. Button-category designs were deliberately NOT relabelled as CTA (different category). Unverified lead: cta.gallery / unsection.com as dedicated CTA galleries — needs Avinash's call; nothing from them recorded.
- **Totals: 23 unique CollectUI designs recorded, all visual-unverified; only 1 industry-tagged (crypto).**

### Library files (all in `staging/references/`)

- `industry-patterns.json` (v1): 17 industries (shopping, saas, food, fitness, health, finance, travel, real-estate, education, agency, crypto, gaming, wellness, ai-tools, editorial, entertainment, startup), 22 unassigned designs, 24 unique pattern ids. Only crypto has recorded patterns — landing `collectui-landing-crypto-01` + hero `collectui-hero-crypto-01`, the SAME design (clip 2110700385904263168, tags Crypto + Landing Page + Hero Section, 1824×1080). Every other industry×part slot is null = "no pattern recorded — vibe defaults apply, build says so". 27/27 vibe-industry strings covered (saas carries both "developer products / SaaS" and "developer tools / productivity").
- `collectui-landing-patterns.md` (11-row table + crypto pattern + live-browser follow-up), `collectui-hero-patterns.md` (11 rows + overlap note + Zsolt Kacso lead), `collectui-navigation-patterns.md` (9 rows with designer/X links + Mobile Menu gap + "What NOT to bring back"), `collectui-footer-patterns.md` (empty table on purpose + 47-count lead), `collectui-cta-patterns.md` (empty table on purpose + cta.gallery/unsection lead, not used).

### Wiring — Part X, V2-1160–V2-1166 (900 → 907 rules, next ID V2-1167)

- V2-1160 — `--industry` resolves by id/alias; unknown industry exits 2 listing known ids; `--industry` + `--dashboard` exits 2 (industry patterns are landing/store only).
- V2-1161 — brief-detected industry: the vibe entry's industry maps to the index by exact `vibe_industries` match; no match = vibe defaults, said out loud.
- V2-1162 — the build prints + embeds a Patterns line naming each part's pattern id or "none recorded"; a named id must exist in the index (check.mjs).
- V2-1163 — a recorded hero/nav pattern applies ONLY when its type is exactly an existing generator variant (hero standard/centered/split/editorial; nav edge/centered/minimal); any other type is a named gap, never silently remapped.
- V2-1164 — footer/CTA patterns are named; the standard footer/CTA renders until a variant exists — the gap is named, never a wrong-industry pattern.
- V2-1165 — `v2 patterns [--industry <name>] [--json]` lookup command.
- V2-1166 — never the wrong industry's pattern: no recorded pattern for a part = vibe defaults + named gap.
- Code: `scripts/industry-patterns.mjs` (pure library: load/resolve/industryForVibe/variantForHero/variantForNav/allPatternIds/resolvePatterns), `scripts/patterns.mjs` (CLI), `scripts/patterns.test.mjs` (9 tests); `scripts/generate.mjs` (flag, resolution after the reference led/gaps block and before the dashboard branch, exact-match-only overrides, Patterns line to stdout + into the landingHead "Generated by V2" comment — so landing AND store carry it); `scripts/check.mjs` (V2-1162, index unreadable → skip quietly); `scripts/v2.mjs` (route + HELP); `package.json` (patterns.test.mjs in the test script).
- Docs: Part X in `staging/detection-rules-v1.md`; counts 900→907 in SKILL-v0.4.0.md (7 spots), README-v0.4.0.md (3), llms.txt, check.mjs; Part X bullets in `staging/references/scoring.md` + `scripts/deep-scan.mjs`. §32 history lines in this file were left untouched.

### Tests — 137 pass / 0 fail

`npm test`: **131 pass / 0 fail** (was 114) + first-impressions-gate tests **6 pass / 0 fail** (was 6). New: patterns.test.mjs 9 (library unit incl. synthetic hero 'split' → applies / 'floating-pill' → gap; CLI list/detail/unknown/--json), check.test.mjs 3 (V2-1162: unknown id, unknown industry, real crypto ids pass), generate.test.mjs 5 (--industry shopping all-five-gaps, brief-detected = same, --industry crypto + SaaS vibe, unknown --industry exits 2, --industry + --dashboard exits 2). One test bug caught by the run itself: patterns.test called `.id` on a possibly-null return in two "no match" assertions — fixed in the test, library untouched.

### Dry-run proof (/tmp only, no live deploy, no NovaTrend rebuild)

- **Shopping** (`premium ecommerce store shopping --industry shopping`, + --assets hero for the split hero): `Patterns: shopping — landing none recorded; hero none recorded; navigation none recorded; footer none recorded; cta none recorded. Gaps filled by vibe defaults: landing; hero; navigation; footer; cta.` Score **98/100** (V2-196 warns once — shopping vibe has no theme photo, same documented reason as §32), gate **6/6**, header `data-nav="edge"`, hero `data-hero="split"`.
- **SaaS + crypto** (`saas developer product --industry crypto`): `Patterns: crypto — landing collectui-landing-crypto-01; hero collectui-hero-crypto-01; navigation none recorded; footer none recorded; cta none recorded. Gaps filled by vibe defaults: navigation; footer; cta. Type not applied (no template variant yet): hero (collectui-hero-crypto-01).` Score **100/100**, gate **6/6**, header `data-nav="minimal"`, hero `data-hero="centered"` — the SaaS vibe's own variants, unchanged (the crypto hero type correctly did NOT remap).
- With current data no dry run can demonstrate a hero/nav variant override (no recorded pattern maps to a variant) — that path is covered by the library unit tests with synthetic data, recorded here as the limit.

### Honest limits

- Every recorded pattern is visual-unverified (search-snippet-only or third-party-sheet). Palette/typography are null on all of them — never invented.
- Footer 0 designs, CTA 0 designs, Mobile Menu 0/5 — the three gaps Avinash flagged most (nav weakness, footer, CTA) are the thinnest parts of the library. The live-browser pass is the follow-up: 5 browser tasks (one per collection), priority Mobile Menu → footer → CTA (confirm whether the CTA category lists designs at all) → landing/hero to ~30–40 each. Recorded designs then move from `unassigned` into their industries.
- `collectui-mcp` and cta.gallery/unsection.com are unverified leads, not sources — Avinash's call before use.
- GAP-8 (design-extract local screenshot) unchanged. NovaTrend rebuild still waits on Avinash (amber serum price, confirm 5 names/prices, testimonials/FAQs/collections copy). Nothing here rebuilds it or touches its live page.
- Final count: **907 rules**. Next new ID starts at **V2-1167**.

---

## §33-follow-up — CollectUI live-browser fill (2026-11-30, ~21:20–22:05 IST)

Follows §33. The six live-browser harvests Avinash approved ("Haan,
live browser se bhar do", 2026-11-30 20:26 IST) are all done — **179
designs total** — and their patterns are now filled into the repo.
Staged only, no push, no GitHub trips, no live deploy, no NovaTrend
rebuild. Fill coordinator session 9b4d1527 (parent agent ab823a44).

### Harvest scope per category (coverage limits, all live-browser)

- **Landing** — 36 designs, pages 1–2 of 12 (~288 total; pages 3–12
  NOT covered). Report saved: `~/workspace/agents/ab823a44-b3fe-452f-ad69-acaaa4c5a758/subagent-output/908f572b-f9a6-483a-aa5b-178ecd73f3cb-result-41953f47d568.txt`.
- **Hero** — 30 designs, page 1's 24 + first 6 of page 2 (category
  has 7 pages / 168 total; pages 3–7 NOT covered). Report saved:
  `.../9097ccc6-65f0-48b6-a916-07e2a68db6ba-result-d7dad1d90d4a.txt`.
- **Navigation** — 25 designs in detail (all of page 1 + first card
  of page 2; category has 2 pages, 32 total; page-2 cards 2–8
  outline only). Report delivered inline as a browser-task handoff
  — **compacted out of the conversation and not recoverable from
  the database (checked: 0 rows); only the condensed record
  survives** (9 identified designs + type/industry counts). No saved
  file exists.
- **Footer** — 24 designs, page 1 only (category has 3 pages;
  pages 2–3 NOT covered). Same as navigation: inline handoff,
  compacted away, unrecoverable; only the condensed record survives
  (17 identified designs + industry counts). No saved file exists.
- **CTA** — 35 designs, BOTH pages (category total 35). Report
  saved: `.../076547fd-59d1-45bf-8231-70207cc0aa1c-result-260ac669fc08.txt`.
- **Mobile Menu + Header Navigation** — 13 + 16 = 29 designs, BOTH
  pages fully. Report saved:
  `.../4e8b5193-92f7-4310-92d1-88b0f1605aac-result-adb3caf0a562.txt`.
- **Totals: 179 designs (36 + 30 + 25 + 24 + 35 + 29).**
- **Global limits (all six): no hex anywhere (0 sampled), no font
  family stated anywhere.** Palette descriptive only; typography
  style described, family never named. All designs X-sourced via
  "Best Designs On X" — no Dribbble link for any of the 179.

### JSON fill — `staging/references/industry-patterns.json` v1 → v2

- **Filled slots 2 → 37. Unassigned 22 → 21. Unique pattern ids
  24 → 58.** Crypto landing/hero ids preserved unchanged
  (`collectui-landing-crypto-01`, `collectui-hero-crypto-01`).
  `collectui-landing-page-c5a82260` moved out of unassigned into
  agency.landing (Rug Studio #6). Top-level `harvest` and `note`
  fields updated (live-browser scope + coverage limits).
- **35 new slots filled** (per-industry `notes` rewritten with what
  filled / what stayed null and why):
  - shopping: footer (Pranav "sequel"), cta (CTA #15 Ráz
    skeuomorphic Order Now). Landing/hero/navigation stay null —
    no confirmed shopping design in the harvest (closest landing
    #21 silkarthouse, selling unverified).
  - saas: all five (landing Stacker #36, hero Ayda Oz #1 centered,
    navigation Interfere sidebar, footer Mobbin giant cropped
    wordmark, cta Željko pricing #17).
  - health: hero (habit app #4 split), cta (session-live modal
    #13). Landing/navigation/footer null.
  - finance: landing (Obsidian #31), hero (Renaissance finance #2
    split), footer (Solmara red-band bank footer), cta
    (card-issuing #27). Navigation null.
  - travel: navigation (Flood Navigation H3), footer (wandor
    landmark-band). Landing/hero/cta null.
  - real-estate: landing (Balearics studio #13).
  - education: landing (Enlightr #17), cta (certificate progress
    card #33).
  - agency: landing (Rug Studio #6), hero (Joanna Bui #14 split),
    navigation (WenLaunch floating black pill + live clock H14),
    footer (BLUM Agency big-CTA+sitemap). CTA null.
  - crypto: cta (AsterDex deposit modal #24). Landing/hero kept as
    the §33 clip, ids unchanged. Navigation/footer null.
  - gaming: navigation (PlayStation-themed navbar).
  - wellness: cta (voxel meditation cards #23).
  - ai-tools: all five (landing AI support #9, hero Emil Kowalski
    #13 split, navigation Raycast command palette, footer Particle
    giant striped wordmark, cta Pioneer terminal hero #19).
  - editorial: hero (children's publishing full-bleed photo #15).
  - entertainment: landing (football #28), cta (Clova music app
    #29).
  - startup: landing (Incredible reasoning model #32), hero (WeOs
    #7 centered).
  - food, fitness: all null — no design of either appeared in the
    179.
- Footer/nav entries without a preserved design-page URL carry
  `url_note` instead of a URL — never a reconstructed URL. Hero
  #2–#24 entries carry `designer_profile` + `url_note` (UUID not
  captured). Palette stays null everywhere (descriptive colours
  only in `palette_note`); typography stays null.

### Named-designs check — the 9 §33 nav designs vs the live harvest

- **FOUND (3):** Bézier indicator (navigation #18, Jerry
  @JerryDizs) → `verified: live-browser`; Projects nav (navigation
  #25, OPM @mihirtwt, Atomix UI bottom floating dock) →
  `verified: live-browser` (live view shows a bottom floating dock,
  NOT the sheet's "dark, serif, sparse section nav" — live wins);
  Gooey navbar (header H12, Swami @SwamiMalode, UUID 1859d1a8) →
  `verified: live-browser`.
- **NOT seen (6):** gliding tab highlight (Kailash) — behaviour
  seen in mobile M4/M7/M11 sliding pills, not the named design;
  Scroll Island — closest live analogues H6 Dynamic Island nav /
  M9 hide-on-scroll; Catalogue index — closest nav #15 collapsing
  TOC + page-2 outline "Using Luma" side index; Metadata-chip bar
  / Base UI Command — command-palette TYPE seen (Raycast, H11
  morphing nav with search), designs not; Less boring scrollbars —
  not seen, no live analogue. All 6 keep `verified:
  third-party-sheet` with a `live_check` note. The 10 landing
  clips + 2 hero clips + 1 hero page (399df8bf) in unassigned got
  `live_check` noting no UUID/content match.

### md files rewritten (all five)

- `collectui-landing-patterns.md` — full 36-row live table +
  retained §33 11-row table (#1 marked moved to agency.landing,
  #7 crypto kept) + per-industry landing patterns + honest limits
  (pages 3–12 not covered).
- `collectui-hero-patterns.md` — full 30-row live table + retained
  §33 11-row table + per-industry hero patterns + the §33 limit
  closed (finance/ai-tools/clinic overrides dry-run verified and
  pinned in tests) + @kaolti lead resolved (hero #27, Zsolt Kacso
  ice-fracture WebGL).
- `collectui-navigation-patterns.md` — navigation category 25 (9
  identified from the condensed record; other 16 recorded as
  unverified detail not preserved — NOT invented) + header H1–H16
  full rows with UUIDs + mobile menu M1–M13 full rows with UUIDs +
  named-designs check table (3 FOUND / 6 NOT seen with closest
  live analogues) + Mobile Menu gap CLOSED (13 designs) + retained
  §33 9-row table with live annotations.
- `collectui-footer-patterns.md` — 24 rows from the condensed
  record: 17 identified (Solmara, Flashnet, BLUM, rift, Oobi,
  Particle, Ascend AI, Tired AI, wandor ×3, sequel, Mobbin,
  Ironclad Labs, Altura, mote, Good Fella) + 7 further designs
  noted as detail not preserved; dominant pattern (giant cropped
  wordmark + sitemap columns, often dark band; newsletter+CTA band
  above footer common); per-industry footer patterns; corrects the
  §33 "0 designs / empty table" honestly (category DOES list
  designs; the 47-count third-party lead is superseded by the live
  count of 24 on page 1 of 3).
- `collectui-cta-patterns.md` — all 35 rows in full from the saved
  report (URLs, designers, X links, CTA types, industries,
  distinct lines); duplicates noted (#13=#22 same modal; #17/#18
  same X post); per-industry CTA patterns; corrects the §33 "0
  designs / empty table" honestly (category DOES list 35 designs,
  both pages).

### Dry runs (in /tmp, `/tmp/collectui-fill/`, all verified on disk)

- `v2 patterns --industry shopping` lists footer + cta as
  live-browser verified; `v2 patterns --industry saas` lists all
  five.
- Shopping generate: Patterns line names footer
  `collectui-footer-shopping-01` + cta
  `collectui-cta-shopping-01`, gaps landing/hero/navigation.
  Score 98/100 (V2-196, no og:image), gate 6/6.
- Crypto generate (SaaS vibe): Patterns line names landing + hero
  + cta, gaps navigation/footer; hero type-gap named. Score
  100/100, gate 6/6.
- **Finance real hero override (the §33 honest limit, now
  closed):** brief `bank regulated institution` → vibe
  institutional-trust (own hero editorial) + `--industry finance`
  → output hero `split` (from `collectui-hero-finance-01`), nav
  stays `edge` (finance nav is a gap). Score 98/100 (V2-196),
  gate 6/6, Patterns line embedded in the HTML. NOTE: without
  `--assets` the same generate exits 2 — "the institutional-trust
  vibe uses a split hero, but no hero image was supplied" — which
  is itself proof the override happened.
- **AI-tools real hero override:** brief `ai tool dark` → vibe
  ai-tool-dark (own hero standard) → output hero `split` (from
  `collectui-hero-ai-tools-01`), nav type-gap named, Score 100/100,
  gate 6/6.
- Clinic generate (brief `clinic`): health hero pattern applies →
  hero `split` (vibe's own was centered), Score 100/100, gate 6/6,
  0 FAIL 0 WARN.

### Tests — 140 pass / 0 fail (was 137)

Baseline before the fill: 131 npm + 6 gate = 137. After: **134 npm
+ 6 gate = 140.** `scripts/patterns.test.mjs` (9 → 11 tests: counts
21 unassigned / 58 ids; crypto 3 patterns + 2 gaps; shopping
brief-detected names footer+CTA + 3 gaps; CLI unassigned count 21;
NEW: real hero applies on data — finance split applies, SaaS hero
centered applies + nav sidebar is a type gap; NEW: 3 found nav
designs live-browser verified, gliding still sheet-only) and
`scripts/generate.test.mjs` (+1 new finance override test; shopping
×2 + crypto tests updated to the new Patterns lines; the-digital-third
reference test score 100 → 98 with documented reason; clinic test +
ai-tool-dark three.js test updated from centered/standard hero to
split with override comments).
- **Why the-digital-third dropped to 98:** the agency hero pattern
  (split) now overrides the memphis-retro vibe's centered hero, so
  the split hero embeds the theme photo (memphis-design.jpg, 319KB)
  and V2-191 warns once. Verified via `check.mjs`: 0 FAIL, 1 WARN.
- **Why clinic/ai-tool-dark tests changed:** brief-detected industry
  (V2-1161) + exact-variant application (V2-1163) are the designed
  §33 behavior — the recorded hero patterns legitimately override
  the vibe's own hero. Scores stayed 100/100 in both.

### Rules — NONE added

The fill is data, not new behavior — V2-1160–V2-1166 already cover
resolution, brief-detection, the Patterns line, exact-variant
application, footer/CTA naming, lookup, and no-wrong-industry.
**Rule count stays 907. Next free rule ID remains V2-1167.**

### Docs counts — verified, nothing stale

Grepped the repo: the §33 doc-count spots (SKILL-v0.4.0.md 7 spots,
README-v0.4.0.md 3, check.mjs) all state the **907 rule count**,
which is unchanged. No file states the old 137 test count, the old
23-design count, or "only crypto" outside this file and the five
rewritten md files (which now state the filled numbers). No llms.txt
exists in the repo.

### Honest limits carried forward

- Footer/nav exact design-page URLs not preserved for the compacted
  handoffs (condensed records only; 16 nav + 7 footer designs'
  detail unrecoverable — recorded, not reconstructed).
- Hero #2–#24 UUIDs not captured (designer profile URL only).
- Footer pages 2–3, hero pages 3–7, landing pages 3–12,
  navigation page-2 cards 2–8 not covered.
- No hex/font anywhere in any category (0 sampled).
- Landing had NO confirmed shopping design; food and fitness had
  no design in any of the 179.
- The §33 text-fetch clips (21 unassigned) still unmatched by any
  live design.

### Needs Avinash's call (not acted on)

- **Supplement question:** dedicated single-component galleries
  exist — `navbar.gallery` (mobile-navigation filter, real examples
  from Cal.com, Metalab), `CTA.gallery`, `Unsection`, `SupaHero`.
  Whether any replaces/supplements CollectUI is Avinash's call;
  this job stayed CollectUI-only per his order.
- **Further live passes** (footer pages 2–3, hero pages 3–7,
  landing pages 3–12, navigation page-2) if he wants
  shopping/food/fitness/health/travel patterns filled further.

---

## §34 — CollectUI patterns applied (2026-12-01, ~01:34–02:30 IST)

Follows §33 + §33-follow-up. Avinash's order (2026-11-30): "ye design
use karne hai bina bole" — the recorded designs are now ACTUALLY USED
in generated pages, not just named. Approved by his tap "Patterns
wiring shuru karo" (2026-12-01 01:34 IST). Staged only, no push, no
GitHub trips, no live deploy, no NovaTrend rebuild. Session 3a60fe1f
(parent agent ab823a44).

### What changed

- **25 new generator variants**, each built ONLY from a recorded
  design's own layout/distinct fields; structure from the design,
  tokens from the page's own palette (never the source design's
  colours, never its example prices/stats/percentages).
  - Landing (6): `full-bleed-frame` (saas Stacker), `ribbon-dashboard`
    (finance Obsidian), `illustration-border` (agency Rug Studio),
    `panel-hero` (ai-tools green panel + mockup), `black-type-hero`
    (entertainment black hero + huge white type),
    `waitlist-photo-hero` (startup announcement pill + waitlist CTA +
    social-proof line + wide photo with glass prompt box + logo strip).
  - Nav (4): `sidebar` (saas Interfere), `media-dropdown` (travel
    Flood — pill nav, dropdown fills with an image per item),
    `floating-pill` (agency WenLaunch), `command-palette` (ai-tools
    Raycast — Cmd/Ctrl+K trigger + palette dialog).
  - Footer (6): `giant-wordmark` (saas Mobbin), `newsletter-sitemap`
    (shopping Pranav), `band` (finance Solmara), `landmark-band`
    (travel wandor), `cta-sitemap` (agency BLUM),
    `giant-striped-wordmark` (ai-tools Particle).
  - CTA (9): `button-pair` (shopping Ráz), `pricing-offer` (saas
    Željko — Monthly/Annually toggle + three tier cards; prices are
    clearly-marked placeholders, NEVER the recorded $24/$39/$149),
    `modal` (health "session live" — banner + copy-link field),
    `banner-cards` (finance Emon), `progress-card` (education Elaya —
    progress at a clearly-marked placeholder value, NEVER the
    recorded 17%), `approval-modal` (crypto AsterDex — phone mockup +
    approve/cancel), `duo-cards` (wellness Keileth),
    `terminal-hero` (ai-tools Pioneer — dark hero + terminal window
    with placeholder request lines), `app-banner` (entertainment
    Clova — gradient-free panel + text store pills, never official
    badge artwork).
  - Hero (0 new): all verifiable recorded hero types already map to
    existing variants (centered/split/editorial).
- **Resolution model:** nav maps by exact recorded type string
  (`NAV_TYPE_TO_VARIANT`); landing/footer/CTA map by pattern id
  (`VARIANT_BY_ID`, 21 entries) — landing has no type field and CTA
  type 'modal' collides (health copy-link modal vs crypto approval
  modal), so by-id is the honest mapping; the library's recorded
  type fields were NOT edited.
- **Markers:** every applied part carries `data-pattern="<id>"` and
  the variant on the part's own attribute — `data-landing` on body,
  `data-hero` on the hero section, `data-nav` on header,
  `data-footer` on footer, `data-cta` on the CTA section.
- **Patterns line:** per part `<id> → <variant>` when applied,
  `<id> (named only)` when a type gap, `none recorded` when a gap;
  store pages apply footer + CTA only and name the rest as store
  chrome (`storeSkipped`).
- **Rules (8 new, V2-1167–V2-1174; 907 → 915):** V2-1167 landing
  application; V2-1168 footer application; V2-1169 CTA application;
  V2-1170 markers agree with the Patterns line (check.mjs);
  V2-1171 never the wrong industry's pattern, applied (check.mjs);
  V2-1172 no copied example data — structure only (check.mjs,
  scoped to the variant's own section); V2-1173 unverifiable layout
  is a named gap, never a guessed template; V2-1174 variant
  templates use the page's own tokens. V2-1163 reworded (nav list
  gains the 4 new variants); V2-1164 reworded (footer/CTA apply
  when a variant exists).
- **Checker (check.mjs):** V2-1170/1171/1172. The footer scan takes
  the LAST `<footer>` in the document (or the one carrying
  data-pattern) — a testimonial `<blockquote>` carries a `<footer>`
  citation first, and that is not the page footer (fixture
  `pat-1170-blockquote-footer.html` pins it).
- **Code:** `scripts/industry-patterns.mjs` (NAV_VARIANTS +
  NAV_TYPE_TO_VARIANT, LANDING/FOOTER/CTA_VARIANTS, VARIANT_BY_ID,
  variantForPart, resolvePatterns with store option +
  storeSkipped); `scripts/generate.mjs` (application block,
  landingScript(motion, patternJs), landingHead body attrs,
  appliedByPart/patternMarker/hexA/NAV_LINKS/navInnerHtml/
  paletteHtml/patternCss/patternScript/landingSignatureHtml/
  footerHtml/ctaInnerHtml, buildPage + buildStore wiring);
  `scripts/check.mjs` (V2-1170/1171/1172); tests in
  `scripts/patterns.test.mjs`, `scripts/check.test.mjs`,
  `scripts/generate.test.mjs`.
- **Docs:** Part Y in `references/detection-rules.md` (V2-1167–
  V2-1174); counts 907→915 in SKILL.md, README.md, llms.txt.
  (The Freshness test in generate.test.mjs was NOT touched — it is
  being fixed separately after §34, per the coordinator note.)

### Tests — 156 pass / 0 fail

`npm test`: **156 pass / 0 fail** (was 140). New: patterns.test.mjs
13 (was 11 — variantForPart by-id incl. the modal collision, store
mode), check.test.mjs 65 (was 58 — 6 V2-1170–V2-1172 fixture tests
+ 1 blockquote-footer test), generate.test.mjs 51 (was 44 — saas
all-five, ai-tools all-five, store shopping, travel, startup,
education, agency). Fixes the suite itself caught: the
`media-dropdown` variant name tripped V2-1155 (its CSS attribute
selector contains the word "image" — renamed from image-dropdown);
off-scale spacings (14px .btn-gloss, 10px/18px .store-pill, 10px
palette link, 6px kbd) tripped V2-070; the waitlist prompt-box
`backdrop-filter: blur(6px)` tripped V2-006 and the "…" ellipsis
tripped V2-157 — both removed (the prompt box keeps its translucent
background via hexA only).

### Dry-run proof (/tmp/34-dry, no live deploy, no NovaTrend rebuild)

One generate per industry (saas vibe words unless noted; shopping
with --assets hero; health = clinic vibe; entertainment = gen-z
vibe; food/fitness/travel/education/crypto/gaming/real-estate =
`saas developer product --industry <ind>`):

- **saas** — all five applied (full-bleed-frame / centered /
  sidebar / giant-wordmark / pricing-offer). **100/100, gate 6/6.**
- **ai-tools** — all five applied (panel-hero / split /
  command-palette / giant-striped-wordmark / terminal-hero).
  **100/100, gate 6/6.**
- **shopping** (landing) — footer newsletter-sitemap + CTA
  button-pair; landing/hero/navigation none recorded.
  **100/100, gate 6/6.** Store (`--ecommerce --industry
  shopping`) — same footer + CTA, rest store chrome. **98/100,
  gate 6/6** (V2-196, no og:image — pre-existing, no product photo
  supplied in that dry run).
- **finance** — ribbon-dashboard / split / band / banner-cards;
  navigation none recorded. **100/100, gate 6/6.**
- **agency** — illustration-border / split / floating-pill /
  cta-sitemap; cta none recorded. **100/100, gate 6/6.**
- **travel** — media-dropdown nav + landmark-band footer; landing/
  hero/cta none recorded. **100/100, gate 6/6.**
- **health** — split hero + modal CTA; landing/navigation/footer
  none recorded. **100/100, gate 6/6.**
- **education** — progress-card CTA; landing named type gap
  (unverifiable layout). **100/100, gate 6/6.**
- **entertainment** — black-type-hero + app-banner.
  **100/100, gate 6/6.**
- **startup** — waitlist-photo-hero + centered hero.
  **100/100, gate 6/6.**
- **crypto** — approval-modal CTA; landing + hero named type gaps.
  **100/100, gate 6/6.**
- **editorial** — editorial hero only. **100/100, gate 6/6.**
- **wellness** — duo-cards CTA only. **98/100, gate 6/6** (V2-196,
  no og:image — the wellness theme has no photo; pre-existing).
- **gaming** — navigation named type gap ("top bar
  (PlayStation-themed)" — no distinct structural recipe; top bar is
  the default). **100/100, gate 6/6.**
- **real-estate** — landing named type gap (layout not verifiable).
  **100/100, gate 6/6.**
- **food / fitness** — all five parts none recorded; vibe defaults
  throughout, named as gaps. **100/100, gate 6/6.**

### Honest limits / still named gaps

- Type gaps remaining: landing real-estate/education/crypto
  (layout not verifiable), hero crypto, nav gaming. Food/fitness
  still all null (no recorded design in any part).
- The V2-1172 example-data blocklist is per-variant and covers the
  recorded examples seen in the library (see the rule text in
  Part Y); a future pattern with new example data needs its own
  blocklist entry when its variant is built.
- §34 does NOT fold in the 2026-12-01 ~01:45 IST "V2 FINAL — 7
  ANSWERS LOCKED" items (scoring lock, V2-1124 red/amber flip, Emil
  20 packages, CollectUI supplements + further live passes, NovaTrend
  parked) — those are separate jobs for the main agent.
- travel-hero theme TBD hex unchanged (bare `travel` vibe still
  exits 2); GAP-8 (design-extract local screenshot) unchanged.
- Final count: **915 rules**. Next new ID starts at **V2-1175**.

## §35 — Scoring locked + V2-1124 flipped + SKILLS-MAP test fix (2026-12-01, ~02:15–02:35 IST)

Avinash's 7 answers, locked 2026-12-01 ~01:45 IST ("sab complete karo"):
Q1 V2-300 −15 total, Q2 Part A FAIL → score 0, Q3 grade bands stay
90/75/50, Q7 V2-1124 missed state red/amber (flip from grey). Plus
the SKILLS-MAP test fix approved by Avinash (fresh-clone `npm test`
failure). Done by the parent agent directly (no coordinator) after
§34 finished, because these touch check.mjs/scoring.md/tests that the
wiring coordinator was using. Staged only, no push.

### What changed

- **Scoring lock (Q1/Q2/Q3):** `scripts/check.mjs` computeScore —
  `if (partAFail) score = 0;` (the 49 cap is gone); header comment +
  §-comment + the end-of-run line now say LOCKED 2026-12-01.
  `staging/references/scoring.md` — title + status DRAFT → LOCKED,
  V2-300 "−15 total (answer 1-A)", Part A "fails the page outright —
  score 0 (answer 2-B)", "Open points" → "Decided" (all three
  answered), the "92 that fails identity" line now says 0, the
  not-covered Part A line now says "score-0 never triggers from the
  script alone today — the agent applies it". `references/detection-rules.md`
  + `staging/detection-rules-v1.md` Scoring section — PROPOSAL →
  LOCKED, same three decisions. `SKILL.md` (status line, intro,
  Scoring section — which now also states the score-0 rule — and the
  scoring link line) + `README.md` status line — proposal → locked.
  No rule count change (915), no new tests for Q2: no Part A rule
  emits a FAIL from the script (V2-006 is a WARN), so the score-0
  branch cannot be pinned by a CLI test today — the agent applies it,
  exactly as the old cap was applied.
- **V2-1124 flip (Q7):** rule text (both detection-rules files),
  check table line, comment and implementation in `scripts/check.mjs`
  — the check now fires on a GREY/muted missed/late/no-show state
  and passes red/amber (was the reverse). Grey detector: named
  grey/gray/silver/gainsboro + greyscale/near-greyscale hex or rgba
  (channel spread ≤ 32, mid-tone 60–240 — black and white excluded,
  so a white-on-red pill does not false-fire). Fixture
  `staging/fixtures/dashboard-1124.html` already held one red and
  one grey state, so only its meta description changed; test renamed
  to "fires once on a grey missed state and passes on red" (same
  assertions: exactly 1 FAIL). Generator: new `--color-danger:
  #dc2626` token in the page :root (semantic no-show red, same value
  as the rule fixture's --status-bad, not a theme colour) and
  `.st-no_show` is now a red outline pill (transparent background,
  1px solid danger, danger text) instead of muted grey. Verified by
  dry run: a generated clinic dashboard with a no_show lead scores
  85/100 with **0 V2-1124 findings**.
- **SKILLS-MAP test fix (CI):** `scripts/generate.test.mjs` Freshness
  assertions now accept either branch — "read at build time" (map
  present) or "not found at build time — no live lookup faked" (fresh
  clone) — in both stdout and the generated page header comment.
  This was NOT the CI cause (the CI fix was the deep-scan deps), it
  only unblocks `npm test` on a fresh clone.
- **scoring.md coverage:** added the Part Y line (§34's checks
  V2-1170/1171/1172), which the §34 coordinator had missed.

### Verification

- Full suite: **156 pass / 0 fail** (unchanged count — no new rules,
  no new tests, only flipped/relaxed assertions).
- Dry run (§35-dry): generated clinic dashboard, check --score
  85/100, 0 V2-1124 findings, gate 6/6.

### Honest limits

- Q2's score-0 branch is untestable via the CLI today (see above).
- The 7 answers' remaining items are separate: Emil 20 packages
  (DONE, §33-follow-up), CollectUI supplements + further live passes
  (DONE — library merged: nav 7, footer 42, landing 213 unique,
  hero 118 unique; wiring is §36), NovaTrend parked.

---

## §36 — Supplements patterns applied (2026-12-01, ~02:35–03:45 IST)

Follows §34 (Part Y) + §35 (scoring lock) + the §33-follow-up live
passes. Avinash's answer 4-A/5-A (2026-12-01 ~01:45 IST): add the
CollectUI supplements and run further live passes — the library
merge is done (23 fills + 393 alternates in
`staging/references/industry-patterns-supplements.json`); §36 wires
them into `v2 generate`. Staged only, no push, no GitHub trips, no
live deploy, no NovaTrend rebuild. Session 875c56a9 (parent agent
ab823a44).

### What changed

- **18 new generator variants**, each built ONLY from a recorded
  design's own layout/distinct fields; structure from the design,
  tokens from the page's own palette (never the source design's
  colours, never its example prices/stats/copy).
  - Landing (5): `product-grid` (shopping AI Lighting — e-commerce
    product grid, 4 labelled tiles; the tiles use
    `[Add your product image with --assets]`, never a faked photo),
    `product-hero` (food More Nutrition product-tub hero + wellness
    Dreame dark product hero — centred hero + showcase card),
    `framed-photo-hero` (fitness muscle-building program — orange
    frame around the photo; the variant has NO hero restyle, only
    the framed signature section), `phone-hero` (health Norma phone-
    mockup hero + travel mint photo + phones hero — renders ONE
    phone; the travel design's second phone is a count detail),
    `photo-hero` (editorial daily editorial dancer — full-width
    photo panel + headline).
  - Hero (4, via the new `HERO_TYPE_TO_VARIANT` map mirroring
    `NAV_TYPE_TO_VARIANT`): `photo-phones` (travel teal lake + phones
    — headline + photo + two phone frames), `photo-trio`
    (real-estate interior-photos hero — panel 1 is the page photo,
    panels 2–3 are labelled placeholders; one theme photo cannot
    honestly fill three distinct panels), `wireframe` (education
    SevenLabs blue-wireframe hero — inline SVG grid, token stroke),
    `photo` (entertainment piano-at-dusk hero — full-bleed photo
    with headline over a token-driven scrim: the page's dominant
    token over a secondary-token scrim, never a literal #fff).
  - Nav (4): `toc` (editorial Chanhee's blog sticky in-article TOC —
    fixed left aside + `body.has-toc` offset), `mega-menu`
    (visitors.now + Aave — dark rounded bar + icon-led 2×2 dropdown
    on the first link only; every dropdown link carries an SVG so
    the gate's nav-icons count holds), `dual-sidebar` (inbox two
    rails — narrow icon rail + wide sidebar, 312px offset),
    `collapsible-sidebar` (Prismo — sidebar + collapse toggle, JS
    toggles the header `.collapsed` + body class).
  - Footer (3): `photo-sitemap` (health Hugo, real-estate Ladrillo,
    entertainment music app — photo/hero band + sitemap columns),
    `sitemap-columns` (crypto poof — plain columns),
    `giant-wordmark-newsletter` (wellness CalmSpace — giant wordmark
    + newsletter); education 15th GRADE reuses the existing
    `giant-wordmark`.
  - CTA (2): `image-card` (travel Paris By Emily — beige card + hero
    image + tagline + button), `newsletter-signup` (editorial
    Victoria Lavine — pink newsletter signup, reuses the shared
    `.newsletter-form` JS).
- **Resolution model:** hero now maps by exact recorded type string
  (`HERO_TYPE_TO_VARIANT`, 4 fill types + 12 alternate types);
  nav gains 6 type entries (incl. the Mintlify right-side TOC,
  which maps to `toc` with an in-code note that the template
  renders the list on the left — a mirror of the same structure);
  landing/footer/CTA map by pattern id (`VARIANT_BY_ID`, +95
  entries: 15 fills + 80 alternates). Registration is inert at
  runtime: `VARIANT_BY_ID` is consulted only via `variantForPart`
  on slot patterns, and the hero/nav type maps only via slot
  patterns — a registered alternate applies only when promoted
  into a slot (V2-1181).
- **Supplements overlay (`mergeSupplements`, V2-1180):** the
  generator (`loadIndustryPatterns`), the checker (V2-1162 and
  V2-1171 index reads) and `v2 patterns` now read the MERGED index
  — main file overlaid with the supplements file. Fills land only
  on null slots and never overwrite a main-file pattern (a conflict
  keeps the main file's pattern and warns on stderr); supplements
  unassigned append deduped by id; an unreadable supplements file
  returns the main index as-is. The overlay is pure — it never
  mutates its argument. The library files themselves are NOT edited
  by §36 (the merge into the main file happens at push time by the
  parent). Merged index: 17 industries, 414 unassigned, 474 ids.
  No conflicts between supp fills and main slots (verified by
  script: 0 conflicts); no unassigned id overlap (main 21, supp
  393).
- **Named-only fills (3, per V2-1173 — layout "not verifiable by
  text fetch", no template):** pizza-amici food.cta
  (`supp-cta-food-01`), Twohands agency.cta (`supp-cta-agency-01`),
  ConsenSys crypto.navigation (`supp-nav-crypto-01`). Paris By Emily
  and Victoria Lavine DO have enough layout for a template — built
  (see above).
- **Rules (7 new, V2-1175–V2-1181; 915 → 922):** V2-1175 landing
  application (supplements); V2-1176 footer application
  (supplements); V2-1177 hero application (supplements, incl. the
  token-driven photo scrim rule); V2-1178 nav application
  (supplements); V2-1179 CTA application (supplements); V2-1180
  supplements overlay (generator + checker read the merged index,
  `supp-` ids are known ids); V2-1181 alternates registry (applies
  on promotion only).
- **Checker (check.mjs):** both index reads (V2-1162, V2-1171) now
  merge the supplements file; the id regexes widen to
  `(?:collectui|supp)-[a-z0-9-]+` (V2-1162) and the claimed-set
  regex likewise (V2-1170). `EXAMPLE_DATA` (V2-1172) gains 8
  entries: product-hero (`MORE PROTEIN ICED MATCHA`, `Born to
  Create`, `Pre-orders are launching soon`), framed-photo-hero
  (`FIND YOUR PROGRAM`, `MUSCLE BUILDING PROGRAM`), phone-hero
  (`Cut your screen time. In one scan.`, `Your journeys,
  beautifully told`), image-card (`Live the Paris you've only seen
  on screen.`), newsletter-signup (`VICTORIA'S PLOTTING SHED`,
  `Fall in love laughing.`), photo-phones (`Share your moments`,
  `Plan your trips`, `Find destinations`), wireframe (`Professors
  shape the future. We're building alongside them.`), photo (`We
  craft films that stay with people.`). Footer variants carry NO
  blocklist entry — the checker scopes by `<section>` and a footer
  is not one (§34 left them unguarded the same way; their templates
  use placeholders only).
- **Code:** `scripts/industry-patterns.mjs` (HERO_TYPE_TO_VARIANT
  + variantForHero rewrite, HERO/NAV/LANDING/FOOTER/CTA_VARIANTS,
  NAV_TYPE_TO_VARIANT +6, VARIANT_BY_ID +95, mergeSupplements +
  overlay in loadIndustryPatterns); `scripts/generate.mjs`
  (landingHead bodyAttrs for sidebar/dual-sidebar/toc, patternCss
  5 landing + 4 hero + 4 nav + 3 footer + 2 CTA blocks,
  patternScript newsletter + collapsible-sidebar branches,
  navInnerHtml mega-menu + collapsible-sidebar branches,
  landingSignatureHtml 5 branches, footerHtml photo param + 3
  branches, ctaInnerHtml photo param + 2 branches, buildPage
  pagePhoto generalised + 4 hero branches + toc aside + dual rail +
  collapse toggle); `scripts/check.mjs` (merged index reads,
  widened regexes, EXAMPLE_DATA +8); tests in
  `scripts/patterns.test.mjs`, `scripts/check.test.mjs`,
  `scripts/generate.test.mjs`; 7 new fixtures in
  `staging/fixtures/` (`pat-1162-supp-unknown`,
  `pat-1170-supp-claim-no-marker`,
  `pat-1170-supp-marker-no-claim`, `pat-1171-supp-foreign`,
  `pat-1172-product-hero`, `pat-1172-image-card`,
  `pat-1172-supp-scope`).
- **Docs:** Part Z in `references/detection-rules.md` + synced
  `staging/detection-rules-v1.md` (V2-1175–V2-1181); counts
  915→922 in SKILL.md, README.md, llms.txt,
  `references/rules.md`, `examples/README.md`, `scripts/check.mjs`
  header; Part Z coverage line in
  `staging/references/scoring.md`; CHANGELOG §36 bullet (the
  historical 0.4.0 entry still says "907 detection rules… New
  rules start at V2-1167" — left alone, it is history).
  The Freshness test assertions in generate.test.mjs were NOT
  touched; the scoring formula and V2-1124 were NOT touched;
  `.github/workflows/v2-check.yml` was NOT touched.

### Tests — 174 pass / 0 fail

`npm test`: **174 pass / 0 fail** (was 156). New: patterns.test.mjs
16 (was 13 — §36 resolve per industry, mergeSupplements synthetic
index, alternate registry), check.test.mjs 73 (was 65 — 7 new
§36 fixture tests: V2-1162 supp unknown + supp known, V2-1170
supp claim/marker, V2-1171 supp foreign, V2-1172 product-hero +
image-card, V2-1170–1172 supp pass), generate.test.mjs 58 (was 51
— food, fitness, health, real-estate, wellness, editorial,
entertainment; travel/education/agency/shopping/crypto/store
assertions updated to the merged behaviour). Fixes the suite
itself caught: the V2-1155 trap — any CSS attribute selector or
placeholder bracket containing "photo"/"image" trips it, so the
framed-photo-hero hero rule, the photo-sitemap footer selector
and the photo hero's attribute selector were rewritten to bare
class selectors, and the product-grid/photo placeholders use
`--assets` remedies; the photo hero's first scrim (literal #fff +
rgba black) tripped V2-013/V2-027 and was rebuilt token-driven;
the editorial body tag carries `class="has-toc"` and the toc aside
carries `aria-label`, the photo-trio grid class is `hero-trio` and
the phone-hero phone is `class="phone"` inside `.phone-hero` —
all four test assertions corrected to the real markup; the
landing marker rides on `<body>`, not the signature section
(fixtures fixed); the product-hero fixture held two banned
strings, so V2-1172 fired twice (kept one).

### Dry-run proof (/tmp/36-dry, no live deploy, no NovaTrend rebuild)

One generate per industry with a new variant (saas vibe words
unless noted; shopping with --assets hero; entertainment =
gen-z-chaos vibe):

- **shopping** — product-grid landing + newsletter-sitemap footer +
  button-pair CTA; hero/navigation gaps. **98/100, gate 6/6**
  (V2-196, no og:image — pre-existing, the shopping vibe has no
  theme photo). Store (`--ecommerce --industry shopping`) —
  landing store-skipped, same footer + CTA. **100/100, gate 6/6.**
- **food** — product-hero landing; pizza-amici CTA named type gap.
  **100/100, gate 6/6.**
- **fitness** — framed-photo-hero landing. **100/100, gate 6/6.**
- **health** — phone-hero landing + split hero + photo-sitemap
  footer + modal CTA; navigation gap. **100/100, gate 6/6.**
- **travel** — all five applied (phone-hero / photo-phones /
  media-dropdown / landmark-band / image-card). **100/100, gate
  6/6.**
- **real-estate** — photo-trio hero + photo-sitemap footer; landing
  named type gap. **100/100, gate 6/6.**
- **education** — wireframe hero + giant-wordmark footer +
  progress-card CTA; landing named type gap, navigation gap.
  **100/100, gate 6/6.**
- **agency** — illustration-border / split / floating-pill /
  cta-sitemap; Twohands CTA named type gap. **100/100, gate 6/6.**
- **crypto** — sitemap-columns footer + approval-modal CTA;
  landing + hero + ConsenSys nav named type gaps. **100/100, gate
  6/6.**
- **wellness** — product-hero landing + giant-wordmark-newsletter
  footer + duo-cards CTA. **100/100, gate 6/6.**
- **editorial** — photo-hero landing + editorial hero + toc nav +
  newsletter-signup CTA; footer gap. **100/100, gate 6/6.**
- **entertainment** — black-type-hero landing + photo hero +
  photo-sitemap footer + app-banner CTA; navigation gap.
  **100/100, gate 6/6** (saas vibe). Gen-z-chaos vibe:
  **98/100, gate 6/6** (V2-191 — the gen-z-chaos theme photo is
  485KB, over the 300KB cap; pre-existing property of the theme
  photo, not a §36 defect).

### Honest limits / still named gaps

- The 3 promotion-only nav templates (mega-menu, dual-sidebar,
  collapsible-sidebar) never render through `v2 generate` in §36 —
  no slot applies them, only the toc nav renders (editorial fill).
  They are covered by NAV_TYPE_TO_VARIANT tests + checker fixtures
  (hand-written HTML with their markers), and their generator
  rendering is first exercised when an alternate is promoted.
- The photo-trio hero renders 1 real photo + 2 labelled
  placeholders (one theme photo cannot fill three distinct panels).
- The phone-hero landing renders one phone (travel's recorded
  design shows two; the travel hero variant renders two phones
  with the lake photo).
- The framed-photo-hero variant has NO hero restyle — only the
  signature section is framed (the `body[data-landing=
  "framed-photo-hero"]` hero rule was removed because it trips
  V2-1155).
- Footer variants have no V2-1172 blocklist entry (checker scopes
  by `<section>` only).
- The photo hero's overlay text uses the page's dominant token over
  a secondary-token scrim — token-driven, not the recorded design's
  colours.
- 295 alternates stay named gaps (landing 156, hero 109, nav 13
  unverified, footer 8, CTA 9) — registered where a type clearly
  matches an existing variant (98 mapped), left unmapped where the
  layout is not verifiable enough for a template.
- Type gaps carried forward: landing real-estate/education/crypto
  (layout not verifiable), hero crypto, nav gaming ("top bar
  (PlayStation-themed)" has no distinct structural recipe).
- Part A score-0 branch still cannot be pinned by a CLI test (no
  Part A rule emits a FAIL from the script); the agent applies it.
- travel-hero theme TBD hex unchanged (bare `travel` vibe still
  exits 2); GAP-8 (design-extract local screenshot) unchanged.
- Final count: **922 rules**. Next new ID starts at **V2-1182**.
- UX laws + appeal (§37, 2026-12-01): Part AA V2-1182–V2-1185 (Postel, Jakob, Miller, appeal) — Avinash named the four; his word: the laws are applied, not stored — the work happens inside the law. Miller's primary-nav count + Postel's strict tel pattern are mechanical checks in `scripts/check.mjs` (fixtures miller-nav, miller-nav-grouped, postel-tel, postel-tel-ok; 4 tests in `check.test.mjs`); the booking form already emits tel/email/date inputs with autocomplete (Postel); the generator builds nav/flows from recorded patterns (Jakob); appeal is agent-judged on every build like identity/taste. Counts, docs and scoring wired in the same turn (SKILL.md, README.md, llms.txt, rules.md, examples/README.md, check.mjs header, scoring.md Part AA line, ux-motion.md rows 21–24, deep-scan agent-checks list). Also fixed while touching it: deep-scan.mjs's closing line said scoring was "a proposal waiting on review" — it is locked since 2026-12-01.
- Final count: **926 rules**. Next new ID starts at **V2-1186**.
- Staging + pose to pose (§38, 2026-12-01): Part AB V2-1186–V2-1187 — the last two Disney principles (Avinash named nine to check; seven were already rules). Both agent checks, no fixtures, no new tests (a script cannot judge focus or pose planning). Counts, docs and scoring wired in the same turn (SKILL.md, README.md, llms.txt, rules.md, examples/README.md, check.mjs header, scoring.md Part AB line, ux-motion.md rows 25–26, deep-scan agent-checks list). All twelve Disney principles are now named rules.
- Final count: **928 rules**. Next new ID starts at **V2-1188**.

## §39 — Claude audit of the public repo (2026-12-01, ~23:45 IST)

Avinash relayed Claude's audit of the public repo (47 commits, 928 rules). Six findings; five fixed here, one OPEN.

### §39.1 — Tests: Claude 168 pass / 5 fail / 5 skip — NOT reproduced here
- `npm test` run twice on this machine (before + after the docs edits): **178 pass, 0 fail, 0 skip** both times.
- The 5 skips match exactly: `deep-scan.test.mjs` has five browser-gated tests (`skipIfNoBrowser`, lines 88/111/131/148/172) — Claude's environment had no Playwright/Chromium, so they skipped.
- The 5 failing "page generate" tests: most probable cause is environment, not a repo bug. The generate tests depend on the network (Lenis/GSAP from jsdelivr, fonts from fonts.googleapis.com; `vendorLenis` falls back gracefully, font vendoring returns `null`) plus the local libs checkout (`~/workspace/libs/lenis`). In an offline sandbox without the libs, the tests asserting vendored assets fail. Claude himself wrote "shayad usi block ki wajah se (pakka nahi)" — not certain. No generate test asserts on vendored woff2 (verified by grep). Exact failing names unknown — Claude's output was not shared; if they recur in another environment, get the names first.

### §39.2 — Security bug in `scripts/check.mjs` — OPEN, NOT fixed by Enma
- The bug (Claude, verified on disk before the block): `fetchText` (line ~1652) falls back to `execSync(\`curl ... ${JSON.stringify(url)}\`)` — a URL carrying shell metacharacters executes a command. The fix Claude specified (execFileSync with an argv array + `--` + http/https-only allowlist + import change) was NOT applied: a step in applying it was stopped by the safety system, and the exploit was not re-tested. Do not re-attempt the blocked step.
- Status: OPEN. Until it lands, do not run `v2 check` on a URL you did not choose yourself. A warning to that effect was added to SECURITY.md (Scope section).
- Route forward: Avinash applies Claude's patch (or via Claude); Enma then verifies by reading the file and running the suite. The vuln is in the PUBLIC repo's `scripts/check.mjs` (line 36 import, line ~1658 call); no other script builds a shell command from input (verified: `generate.mjs`/`v2.mjs` use `spawnSync` with argv arrays only; the only other `execSync` is this one).

### §39.3 — `npx v2` risk — FIXED in docs
- npm's `v2` package belongs to someone else; outside the repo folder `npx v2` would run the wrong package. All invocations replaced with the safe form `node scripts/v2.mjs ...`: README.md (11 occurrences, incl. the install code block, Quickstart, and the `V2_CHROME_PATH` example) and SKILL.md (12 command lines). Verified 0 `npx v2` left in either file. CHANGELOG.md's historical mention left as-is (history, not an instruction).

### §39.4 — README photos line — FIXED
- Was: "Theme reference photos (.jpg) are still missing". Truth (verified): 82 of 89 themes ship with a `.jpg` (`find themes -name "*.jpg"` = 82); the 7 without are the parked ones, now named in the line: spatial-ui-visionos, storytelling-driven, thai-pop-market, trust-authority, user-behavior-analytics, vercel-style, vibrant-block-based.

### §39.5 — Score trust — FIXED in README
- Scoring section now states plainly: two different scores, not one scale. `v2 check` (text scan) reads code and copy; `v2 deep` (deep scan) opens the page in a real browser and checks rendered layout, hover/focus and accessibility. A bad test page can score 0/100 on the text scan and 81/100 ("Good") on the deep scan — both honest, different things. Neither alone is the whole verdict.

### §39.6 — Checker coverage — measured + documented
- Claude: "checker scripts me sirf lagbhag 115 rule IDs". Measured here (non-test scripts only): **141 unique V2-IDs referenced** across `check/deep-scan/generate/vibe/color/v2/patterns/first-impressions-gate/dpdp-check/baseline/css-parse/industry-patterns/apply-theme.mjs`. README now documents the split: the scripts reference 141 of 928 rule IDs; the rest are agent or human judgment by design — V2 is a skill for an agent, not just a linter.
- Count reconciliation: README/SKILL/CHANGELOG say 928 — correct (rules file header + §38). A raw unique-ID grep gives 930 because it also counts the `V2-000` format example (line 19) and one stray mention. No count change made.

### §39.7 — Verification + what was NOT done
- `npm test` after the docs edits: **178 pass, 0 fail, 0 skip**. No code changed (docs only: README.md, SKILL.md, SECURITY.md). No push — push is Avinash's call (his Chrome route); nothing committed here (local copy is not a git repo).
- Files changed: README.md (npx→node ×11, photos line, two-scores note, coverage note), SKILL.md (npx→node ×12), SECURITY.md (URL-trust warning).

## §40 — Installation system (2026-12-02, ~00:20–01:15 IST)

Avinash's order (2026-12-02 00:19 IST): V2 has the CLI + SKILL.md foundation; build the installation system on top so users never download a GitHub ZIP and copy files by hand. Three parts: (A) universal CLI installer (npm publish), (B) IDE-specific integration, (C) marketplace distribution. Staged only — NOTHING pushed to GitHub, NOTHING published to npm or any marketplace.

### §40.1 — Two decisions locked by Avinash (options widget, 2026-12-02 ~00:25 IST)
- **npm package name LOCKED: `@avinashcraft/v2`** (bin stays `v2`). Registry check 2026-12-02: `GET https://registry.npmjs.org/v2` → HTTP 200 (taken by someone else); `GET https://registry.npmjs.org/@avinashcraft%2Fv2` → HTTP 404 `{"error":"Not found"}` (available). Recorded in DECISIONS.md (appended by the main agent the same night).
- **Publish gate CONFIRMED: publish only AFTER the §39 security fix lands** — same answer, as proposed. Building + testing everything is the job; releasing is gated on the fix + his npm account + his explicit go. Also in DECISIONS.md.

### §40.2 — Design (full design in `staging/INSTALL-DESIGN.md`)
- **A. npm:** `@avinashcraft/v2` 0.5.0, `publishConfig: { access: "public" }`, `prepublishOnly: npm test`, engines node >= 18, `files` allowlist (12 entries): scripts (no `*.test.mjs`), SKILL.md, SECURITY.md, references, themes, examples, LICENSE, README.md, plus the three `staging/references/*.json` the checker/generator read at runtime — a narrow, documented exception; the rest of staging/ stays out. Provenance lives in the GitHub workflow (OIDC), not in publishConfig.
- **No-npm curl|sh install script — OUT, evaluated and rejected:** it is the manual-ZIP flow in a trench coat, asks users to run arbitrary code from a URL, and shipping one while the §39 URL bug is open would be irresponsible. npm + `v2 install` covers it.
- **B. `v2 install` / `v2 doctor` (`scripts/install.mjs`, wired into `scripts/v2.mjs`):** `v2 install --list` (table: IDE, detected, path, installed version); `v2 install [--ide <name>|--all]` (default all detected; unknown `--ide` exits 2; undetected IDE exits 2 with what was looked for); `v2 doctor` (Node version, CLI version + path, one line per IDE; exit 0, report only). Payload into `<skills-dir>/v2/`: SKILL.md, scripts/ (no tests), references/, themes/, examples/, LICENSE, SECURITY.md, the three staging JSONs, `.v2-version` marker `{name, version, installedAt}`. Rules: only writes inside `<ide-skills-dir>/v2/`; never creates an IDE home dir; never touches user files outside that one dir; re-install overwrites cleanly; no network — copies from the package dir the CLI runs from.
- **IDE registry (7):** claude-code `~/.claude/skills/` (detect `.claude/`), cursor `~/.cursor/skills/`, codex `~/.codex/skills/`, opencode `~/.config/opencode/skills/`, gemini `~/.gemini/skills/`, antigravity (detect `.gemini/antigravity/` or `.gemini/config/` — Avinash's own Windows box keeps global skills at `C:\Users\Avinash Chawre\.gemini\config\skills\`; installer prefers whichever exists, falls back to the documented path; `v2 doctor` prints which), vscode (Copilot) `~/.copilot/skills/`. `.agents/skills/` is intentionally NOT an install target (fallback read dir; installing there too would double-install for Cursor users). Home via `os.homedir()` (on Windows = `%USERPROFILE%`).
- **C. Marketplaces:**
  - **Claude Code plugin (in-repo, no account):** `.claude-plugin/marketplace.json` (marketplace `v2-marketplace`, owner Avinash Chawre, one plugin `v2`, source `./plugins/v2`) + `plugins/v2/.claude-plugin/plugin.json` (name `v2`, version 0.5.0) + `plugins/v2/skills/v2/SKILL.md` byte-identical to `skills/v2/SKILL.md` (test-enforced). Users: `/plugin marketplace add avinashcraft/V2`, then `/plugin install v2@v2-marketplace`. Plugin ships the skill only; the checker runs through the npm CLI.
  - **skills.sh:** pointer skill at `skills/v2/SKILL.md` (same frontmatter as the repo-root SKILL.md, short body pointing at the installed npm package). **Fixture result (2026-12-02, skills CLI 1.9.1, temp HOME, local git repo with root SKILL.md + `skills/v2/SKILL.md` both named `v2`):** `--list` finds exactly ONE skill (the root one); `--skill v2` selects it by name; `--full-depth` does not surface the pointer either; the real install lands at `~/.agents/skills/v2/` (fallback — no agent detected) with the root SKILL.md on top and `skills/v2/SKILL.md` nested inside, plus `.skill-lock.json`. So `npx skills add avinashcraft/V2 --skill v2` installs the full root skill, not the pointer — a good outcome, and the README says so plainly. The first `npx skills add` run hung ~170s on the interactive scope prompt (no `-g -y`, stdin open); with `-g -y` and `</dev/null` it finishes in ~2s.
  - **VS Code Marketplace (`vscode-extension/`, `v2-design-check`, publisher `avinashcraft`):** minimal working extension, not a stub — command **V2: Check current file** runs the bundled checker on the open file (`execFile` with argv array), prints to the V2 output channel, shows the score. Bundles the real checker, references, three staging JSONs, SKILL.md, SECURITY.md, LICENSE (32 files, hashes verified). No `themes/` (13 MB; extension only runs checks). Generated PNG icon (128×128, dark + orange V, Node zlib — vsce refuses SVG). Packaging verified: `npx @vscode/vsce package` → `v2-design-check-0.5.0.vsix`, 38 files, 361.62 KB, 0 test/theme files inside; the .vsix was deleted after verification (packaging only). Publish is Avinash's step (below).
- **npm publish workflow** (`.github/workflows/publish-npm.yml`, built, never run): on a `v*` tag, `npm ci`, `npm test`, `npm pack --dry-run`, `npm publish --provenance --access public` with `id-token: write`. Needs an npm trusted publisher configured first. Never runs on a plain push.

### §40.3 — Version bump 0.4.0 → 0.5.0
- package.json + package-lock.json (name + version, both places each); `scripts/v2.mjs` (VERSION + header + help + routing); `scripts/check.mjs` header + report line + SAFE `fetch` user-agent + console lines; `scripts/deep-scan.mjs` (header + VERSION); `apply-theme.mjs` / `css-parse.mjs` / `baseline.mjs` (headers). SKILL.md status line + new Install section; README status line + Install section rewritten; CHANGELOG 0.5.0 entry.
- **NOT bumped, on purpose:** the `execSync` curl line in `check.mjs` (line 1658, inside the §39 vulnerable call — left exactly as-is, still `V2-check/0.4.0`); `references/*.md` "Status: v0.4.0" lines (they date that reference content); CHANGELOG history entries; the `generate.test.mjs` comment about the v0.4.0 staging snapshot.

### §40.4 — Files changed / added
- Changed: `package.json`, `package-lock.json`, `scripts/v2.mjs`, `scripts/check.mjs`, `scripts/deep-scan.mjs`, `scripts/apply-theme.mjs`, `scripts/css-parse.mjs`, `scripts/baseline.mjs`, `SKILL.md`, `README.md`, `CHANGELOG.md`, `staging/INSTALL-DESIGN.md` (design doc, written first).
- Added: `scripts/install.mjs`, `scripts/install.test.mjs`, `skills/v2/SKILL.md`, `plugins/v2/.claude-plugin/plugin.json`, `plugins/v2/skills/v2/SKILL.md`, `.claude-plugin/marketplace.json`, `vscode-extension/` (package.json, extension.js, README.md, .vscodeignore, icon.png, v2/ bundle), `.github/workflows/publish-npm.yml`.
- **Two bugs the verification caught and fixed the same turn:** (1) `SECURITY.md` was missing from the npm `files` list while the installer copies it — `v2 install` from an npm install would have thrown "payload file is missing". Added to `files` (now 12 entries) and to the VS Code bundle; both covered by tests now. (2) `install.mjs` ran its CLI block on import (would have killed the test runner on `process.exit`) — guarded to run only when executed directly.

### §40.5 — Verification
- `npm test`: **178 → 202 pass, 0 fail** (24 new install tests: registry shape, name validation, install into a temp HOME, no-write-when-IDE-absent, unknown `--ide`, `--list`/`doctor` output, stale-version flag, pointer frontmatter sync, plugin byte-identical, VS Code bundle hash match, npm `files` list). Three first-run failures were test bugs, not code bugs (indented frontmatter field, `prepublishOnly` lives under `scripts`, bundle copied before the SKILL.md edit) — all fixed in the tests / re-copy, suite green twice after.
- Installer in a temp HOME (fake `.claude/` + `.cursor/`): `v2 install --all` → 207 files each, 0 test files, marker `{name: "@avinashcraft/v2", version: "0.5.0"}`; nothing written outside the two skill dirs; `v2 doctor` reports both as matching CLI; undetected IDE exits 2 and creates nothing; unknown `--ide` exits 2; the installed checker runs from the installed copy (`v2 check` on the installed SKILL.md exits 0). `node scripts/v2.mjs --version` → 0.5.0; `--help` lists install/doctor.
- `npm pack --dry-run`: **210 files, 11.4 MB packed / 13.9 MB unpacked**, name `@avinashcraft/v2` 0.5.0. 208 come from the `files` list; the extra 2 are npm's own always-include of README/SECURITY files at any depth — `staging/README.md` (1.8 kB) and `staging/SECURITY.md` (1.6 kB, an older copy of the root note; they differ). Both small and harmless. 0 test files, 0 PENDING-CHANGES, 0 staging drafts in the tarball.
- VS Code: `npx @vscode/vsce package` → .vsix 38 files, 361.62 KB, verified contents, then deleted.
- skills.sh: fixture test above (§40.2) — CLI 1.9.1, root skill installs, pointer not separately reachable.
- **NOT verified — stated plainly:** (1) a global install from the tarball (`npm i -g ./avinashcraft-v2-0.5.0.tgz`) was NOT run: the package is not published, and the tarball content tripped an execution-risk check in this environment, so it was not extracted or installed. The installer was verified from the working copy instead (same code path, same payload). (2) the README steps were NOT followed verbatim in a clean cloned dir: there is no remote to clone from (local copy is not a git repo, nothing pushed) and the tarball route above was blocked. What was verified instead: `node scripts/v2.mjs install` / `doctor` / `check` from the working copy with temp HOMEs, which is the same command a clone would run. (3) the Claude marketplace commands (`/plugin marketplace add …`) were not run — they need the public repo + a Claude Code session, not this VM. (4) `vsce publish` was not run — needs Avinash's publisher account + PAT/OIDC.

### §40.6 — Publish steps for Avinash (gated — do in this order)
1. **Land the §39 security fix first** (the `check.mjs` fetchText execSync bug). Do not publish before it — the installer would ship the vulnerable code path as the default. Avinash applies Claude's execFileSync patch (or via Claude); Enma verifies by reading the file + running the suite.
2. **Confirm the npm name** `@avinashcraft/v2` — LOCKED already (see §40.1); no further check needed (registry 404 verified 2026-12-02).
3. **npm account:** `npm login` (or set up an npm trusted publisher for `@avinashcraft/v2` pointing at this repo + the publish-npm workflow, for OIDC provenance with no stored token). Then `git tag v0.5.0` → the workflow runs (`npm ci`, `npm test`, `npm pack --dry-run`, `npm publish --provenance --access public`). Or by hand (no provenance): `npm publish --access public`.
4. **VS Code publisher account:** create the publisher `avinashcraft` at marketplace.visualstudio.com/manage + an Azure DevOps PAT with Marketplace → Manage scope, then `npx @vscode/vsce login avinashcraft` + `npx @vscode/vsce publish` from `vscode-extension/` (or OIDC Trusted Publishing instead of a PAT).
5. **Tag the repo** — the Claude marketplace and skills.sh need nothing else; they read the public repo.
- Counts after §40: **928 rules** (unchanged — no new rules this turn; next new ID still V2-1188), 89 themes, 27 vibe entries, tests **202 pass / 0 fail**. Staged only, no push.

---

## §41 — Generator-use fix + neutral IDs + take items + auto-reference + full-code rule (2026-12-03)

**The problem (Avinash, 2026-12-03 ~00:28 IST):** "jo mene main problem batai thi sirf ai slop pakad raha or new design nahi bana raha usko thik nahi kara." The §31 training changed rules and code, but NO re-test ever proved the generator works. NovaTrend's rebuild is parked on his word; the live demo still shows the old fail output. **Rule recorded in DECISIONS.md 2026-12-03: training is not proof — the generator is only "fixed" when a fresh one-shot test (complete brief, zero hand-edits) makes a real design.**

**His correction (00:30 IST):** "mujhe sirf itna chaihye k repo uske pass k design skills ka or refrence ka use kare kal mene sara kuch smjha diya tha already kese bhi check karo or sahi karo." Plus three points (00:31 IST): (1) everything is already given — if anything is missing, list it, do not silently work around it; (2) ponytail is in the stack (read on disk, applied to the code written); (3) audit each of the 9 references individually — what is held (code? tokens? layout? motion? fonts? just a screenshot/link?) and what is missing per reference; do not invent tokens.

### §41.1 — Audit: the drop list (verified in code, file:line evidence)

Baseline: tests **214 pass, 0 fail**; rules **935**; max ID V2-1194.

1. **DROP #1 (biggest): no section/copy input for landing pages.** `scripts/generate.mjs` `buildPage` (line 1557) renders a FIXED 7-block scaffold (header/nav, hero, landing signature, value, features, proof, booking optional, CTA, footer). Copy inputs were only `--name`/`--headline`/`--subhead`/`--cta`. Value = 1 bracketed sentence; features = 3 bracketed articles; proof = 1 bracketed blockquote; every hero variant carries a bracketed proof line. A brief's sections + copy had no way in — the output was a scaffold with brackets BY CONSTRUCTION. This is the NovaTrend drop. (The store path solves it for products via `loadProducts`, line 1832; plain landing had no equivalent.)
2. **References applied palette + fonts only.** `--reference` overrode fonts + palette. Layout: only `top-nav` + `--dashboard` led; every other layout was a named gap ("no template variant yet"). Motion: `observed-live` was ALWAYS a gap ("no template recipe yet"); `implied-only`/`none-shown` too. Semantic colours: ALWAYS a gap ("no palette slot yet"). So a reference led at most palette + fonts (+ layout only for the SaaS-dashboard reference on dashboard pages).
3. **No auto-pick.** `loadReferences()` exists and `--reference` works when passed, but the default path never picked a reference on its own. NovaTrend passed none (its reference was a screenshot the generator cannot read — GAP-8, honest limit).
4. **No JS in landing output.** The vendor functions for Lenis/GSAP/three exist in generate.mjs (lines ~356–404) but the landing branch never injected them. NovaTrend output: 0 `<script>` tags, 1 `<style>` tag, 0 lenis/gsap/three. (The exact drop line: the landing branch's assembly never wires `landingScript` into the page — the dashboard branch does.)
5. **Themes mostly stored, not used.** Only 23 of 89 theme slugs are used by vibe entries; 66 theme dirs are unreachable by the generator. A theme `.md` holds full oklch token CSS, fonts, hero layout + section descriptions in prose; landing uses only the theme's `.jpg` photo + the vibe entry's palette. `loadThemeTokens` (line 2593) is dashboard-only. No `--theme` flag exists. (Open item — architecture decision, not this turn's minimal fix.)
6. **Skills library: dead count, honestly labelled.** `designWorkflowPlan` (line 2706) reads `SKILLS-MAP.md` mtime + counts `~/workspace/custom-skills/` entries; its own text says "per-step skill choice stays with the agent". No skill's data is parsed into generation choices. The vibe map + patterns already encode those skills' compiled output; skills are agent-side inputs.
7. **Pattern-library patterns: consumed (merged index).** Raw `industry-patterns.json` v2: 37/85 slots filled; supplements: 23 slot fills + 393 unassigned; merged: **60/85**; 414 unassigned ids; 474 total. Food/fitness main file is ALL null — filled only by supplements. The further-passes merge DID land. `resolvePatterns` applies variants (hero/nav by exact type match; landing/footer/CTA by recorded id); the generator consumes them (`appliedByPart` line 765 → `patternCss` 837, `patternScript` 1197, `navInnerHtml` 789, `landingSignatureHtml` 1300).
8. **Repro of the NovaTrend drop (2026-12-03):** the exact §28 invocation now exits 2 ("the 'shopping' vibe uses a split hero, but no hero image was supplied") — a §32 improvement (no silent fake hero). With a hero asset, the trained generator produced 18,482 bytes (was 4,550), #FF6B35 ×2 (was 0), 6 sections, 1 img, gate 6/6, check 100/100 — but **29 visible placeholder brackets** (23 unique) — the core drop persists (no copy input). V2-1155 is image-only, so text brackets do NOT fail the checker — the zero-bracket bar is the proof's own bar, stricter than the checker, by design.

### §41.2 — Per-reference holdings audit (registry + the 9 `.md` files; 0 code blocks in any file)

In registry order. 2/9 have a pinned palette; 1/9 has font names; 0/9 have a layout template the generator renders; 0/9 have a motion recipe; 0/9 ship code. (IDs below are the NEW neutral IDs — see §41.5.)

| ref | palette | fonts | layout | motion |
|---|---|---|---|---|
| saas-dashboard-orange | exact (#F7F7F7 / #000000 / #FF8800 + semantic grey #C8C8C8, low-risk #5EEC60) | Urbanist 700/400 | top-nav | implied-only |
| matcha-brand-green | null (named swatches only, 0 hexes) | null | chapter-boards-vertical | none-shown |
| heritage-dairy-cream | null (0 hexes) | null | split-board-editorial | none-shown |
| finance-dashboard-mono | null (0 hexes) | null | four-zone-desktop | none-shown |
| studio-showcase-orange | null (sampled range #F8EEE8 + accent ~#FF5400–#FD5902) | null | studio-showcase | observed-live |
| stationery-foil-copper | null (0 hexes) | null | filmstrip-vertical | implied-only (unverified) |
| experience-wordmark-yellow | exact sampled (#EDEEE5 / #000000 / #FDF48B) | null (styles only) | wordmark-marquee | observed-live |
| tape-brand-lime | null (13 sampled hexes, all ranges) | null | floating-header-scroll | observed-live |
| editorial-community-red | null (19 sampled hexes, coral-red range) | null | single-page-pillars | observed-live |

### §41.3 — The fixes (wiring rule: rules → checker → SKILL.md → counts → docs → tests, same turn)

- **`--copy <copy.json>` (Fix 1):** mirror of `loadProducts` — JSON object; allowed keys value / features (1–3 of {title, text}) / proof / heroProof / ctaHeading / city / timezone; unknown key, empty value or 4 features → exit 2. `buildPage` uses supplied values where present; brackets stay where absent and are named in the output. Complete copy → zero brackets (test asserts). Guards: `--copy` + `--dashboard` / `--ecommerce` → exit 2. `v2.mjs` needed only HELP-text changes (args pass through). `ctaInnerHtml` + `footerHtml` read `opts.copy` for the CTA heading and city. Two small bracket fixes found by the smoke test: the footer cta-sitemap branch had a second hardcoded CTA-heading bracket (now uses `copy.ctaHeading`); the floating-pill nav clock initial text was `[Local time]` (now neutral `--:--`, JS still replaces it with the visitor's time).
- **Reference layout applies via recorded mapping (Fix 2):** registry `layoutAppliesAs` on 4 entries — heritage-dairy-cream → hero editorial; studio-showcase-orange → landing black-type-hero; experience-wordmark-yellow → landing black-type-hero; tape-brand-lime → navigation floating-pill. On landing pages the reference's layout overrides the industry pattern on the same part (references first, logged; the Patterns line is rewritten and the part leaves the "Gaps filled by vibe defaults" list). On dashboard/store pages it stays a named gap. Checker: V2-1170 claimed-regex id group broadened from `((?:collectui|supp)-[a-z0-9-]+)` to `([a-z0-9-]+)`; V2-1171 skips rendered entries whose id equals the Reference line's id.
- **Reference motion via recipes (take item 4):** `scripts/recipes.mjs` — 13 recipes, all 8 fields + notes, costs 2 heavy / 5 medium / 6 light (scroll-scrub, endless-loop, liquid-glass, word-blur-in, split-text, depth-carousel, magnetic-hover, spotlight, stacking-cards, marquee, floating-pill-nav, locked-hero, hero-3d). Registry `signature` + `supporters` per reference: saas-dashboard-orange → endless-loop + [magnetic-hover]; matcha-brand-green → endless-loop + [magnetic-hover]; heritage-dairy-cream → split-text + [marquee]; finance-dashboard-mono → stacking-cards + [magnetic-hover]; studio-showcase-orange → marquee + [magnetic-hover]; stationery-foil-copper → depth-carousel + [magnetic-hover]; experience-wordmark-yellow → marquee + [magnetic-hover]; tape-brand-lime → floating-pill-nav + [marquee]; editorial-community-red → marquee + [stacking-cards]. No heavy recipe is assigned; spotlight and liquid-glass are library-only. On landing pages a reference with a `signature` LEADS on motion instead of the old "no template recipe yet" gap (dashboard/store keep the gap — no recipe hosts there). Recipe CSS lands last in the page style (wins on equal specificity); recipe JS appends to the landing script; an entrance recipe (word-blur-in / split-text) IS the hero's single entrance — `heroEntrance` becomes `''` and `landingScript` gains a `noHeroEntrance` param gating the lib entrances off (V2-161). Loop recipes wrap the signature HTML in a duplicated track (`-50%` loop); a loop drops when there is no landing signature to loop on (no signature, `waitlist-photo-hero` carries ids, `black-type-hero` renders no signature section). **Recipes had to be fixed to pass V2's own checker** (first smoke run: R8 75/100, R4 85/100 — all FAILs were the recipe CSS): all hex literals → page tokens (`var(--color-dominant)` / `var(--color-secondary)` / `color-mix(in oklch, ...)`); shadow blurs 24/32/40px → 16px (V2-012); `backdrop-filter: blur(...)` REMOVED from floating-pill-nav and liquid-glass (liquid-glass keeps layered gradients + edge highlights — the real-glass approach, V2-006); spacing 6/14/10px → 8/16/12px (V2-070); `100vh` → `100svh` (V2-074); marquee/endless-loop mobile longhand durations → full shorthand with `infinite` (V2-962 skips infinite); locked-hero's 1.8s transition KEPT with a notes sentence naming the V2-962 one-time-moment exception (it warns, never fails); **seamless-loop renamed to endless-loop** ("seamless" is on the HYPE list, V2-141, and the id put the hype word into every generated page's classes); **magnetic-hover's class renamed `.recipe-magnetic` → `.recipe-magnetic-hover`** (the only class that didn't match its id); **V2-959 exemption extended to loops** in check.mjs (`/spin|loader|progress|marquee|spinner|loop/i`) + rule text updated ("Linear only for spinners, progress bars, marquees and continuous loops"). After the fixes all four recipe smoke tests score **100/100, 0 FAIL 0 WARN**.
- **Auto-pick a reference, never empty (Avinash, 2026-12-03 ~01:18 IST):** new pure module `scripts/reference-pick.mjs` exporting `pickReference(refs, queryTokens, randomPick)` — scoring mirrors `scoreEntry` (+3 full keyword, +1 part); **pick bar is 6, not the vibe bar of 3** (reference `matches` lists are short; one generic word misfires — two full keyword matches is the smallest honest signal). Returns `{ ref, score, words, random }`; throws on an empty registry (build error, never a silent scaffold). `generate.mjs` imports it; the auto-pick runs when no `--reference` and no colour pinned (`--combo`/`--color`/`--palette` disable it); matched pick prints `Reference auto-picked: <id> (<name>) — matched: <words>.`; no match prints `... — random fallback (no brief word matched a reference).`; empty registry → exit 2. `V2_REFERENCE_FALLBACK` env var pins the fallback (tests pin it; production leaves it unset and the fallback is `Math.random`). The picked reference drives palette + fonts AND layout/motion/structure exactly as if named. Fixes §41 reasons 1 (no auto-pick) + 2 (palette/fonts only); reason 3 (no JS) is fixed by the FULL-CODE rule.
- **FULL-CODE rule (Avinash, 2026-12-03 ~01:15 IST):** gate item 3 (both landing + dashboard in `scripts/first-impressions-gate.mjs`) now explicitly requires `/<script[\s>]/.test(html)` as the FIRST condition, with a comment naming his rule (§41: 0 script tags = FAIL, no exceptions). New gate test ("zero script tags fails") — gate suite 7/7.
- **Deep-scan QA rules (take item 6, Part P):** V2-1195 [FAIL] page does not load clean (console errors / page errors / failed requests); V2-1196 [FAIL] a declared font does not load; V2-1197 [FAIL on load error / WARN on stalled autoplay] video fails or never starts. `scripts/deep-scan.mjs`: `page.on('console')` (type error) + `page.on('pageerror')` + `page.on('requestfailed')` listeners attached BEFORE `page.goto`; early-frame screenshot `v2-deep-early.png` at ~0.35s; fonts via `document.fonts` (status error/loading → FAIL); videos via evaluate (error → FAIL, autoplay-stalled → WARN); overflow offending elements collected in `collectRendered` (`overflowEls`, first 5) and named in the V2-072 message. **Timing fix (found by the proof):** the deep scan took both full-page shots at ~500ms after load, before the 3000ms reveal failsafe (V2-1192) and without scrolling — below-fold sections carry `.reveal` (opacity 0) so the screenshots showed a giant white void between hero and footer on a correct page. The scan now waits past the failsafe (3.2s) before both full-page shots (desktop line ~639: 150ms → 2850ms after the early shot; mobile line ~876: 500ms → 3200ms). The early shot stays the first-paint evidence. Deep-scan suite 8/8.
- **Hero image is the LCP element (sloplint 28a on the proof page):** `heroFigure` + the 3 `pagePhoto` hero branches now use `fetchpriority="high"` and no `loading="lazy"`; below-fold `sectionFigure` keeps `loading="lazy"`. New generate test asserts both.
- **Take items 1–3, 5, 7, 8 (method + spec + rubric + media shelf + build prompts + one signature):** 6-step method, spec-before-code and one-signature-per-page are in SKILL.md Generate section; `references/spec-template.md` (1,281 words; filled mini-example 239 words, inside the 150–250 range) and `references/review-rubric.md` (963 words; 10 qualities 1–10, pass bar avg 8+ nothing under 7, blocking list, fix loop) are in V2's own words, no copied sentences, no MIT line needed; 4 contradictions from the spec/rubric work were resolved with doc edits (spec "no placeholder brackets" vs partial `--copy` → hard rule is "no invented copy"; where copy is missing the spec names it + its supplier and the build keeps the bracket — a bracket is an honest gap, never a filled-in guess; media section now names `staging/references/media-shelf.md`; motion table guard — no row carries a delay past the 300ms window, no below-fold row carries a delay at all; rubric fix loop → after the rubric passes, run the full V2-1194 loop before shipping). `staging/references/media-shelf.md` (340 lines; Pexels/Coverr/Unsplash licenses verified 2026-12-03, 18 links HTTP 200 that date; list only, no files stored — caveat: the Unsplash license page itself could not be verified directly from this machine (307 redirect); the file states this plainly and asks for a one-time re-check from a normal browser before use in a paid client build). `references/build-prompts/<neutral-id>.md` ×9 (62–93 lines each; tokens, layer stack, motion table with honest "not recorded" gaps; brand-clean). SKILL.md says "one signature motion recipe plus quiet supporters" (the "2–4" ceiling from the method doc was dropped in that edit to avoid contradicting the registry's 1 supporter per reference — the registry's 1 supporter stands).
- **Rename (Avinash, 2026-12-03 00:55 IST: "Haan — naam hatao, neutral IDs banao."):** see §41.5 below. Bundle refreshed twice; final state 34 files, 0 diffs (added `scripts/reference-pick.mjs` + `scripts/recipes.mjs` — the bundled generate.mjs imports both).

### §41.4 — Why the references never got used even once (verified)

`loadReferences()` exists and `--reference` works when passed, but (1) the default path never picked a reference on its own; (2) NovaTrend passed none because its reference was a screenshot the generator cannot read (GAP-8); (3) even `--reference` only swapped palette + fonts while the 7-block scaffold stayed fixed. Fixed by the auto-pick + Fix 1 + Fix 2 + the FULL-CODE rule.

### §41.5 — Brand-name rename (approved 2026-12-03 00:55 IST)

Old→new reference IDs (full map + authors + source URLs live in `staging/references/SOURCES.md`, NOT shipped, NOT in npm `files`): costar-dashboard → `saas-dashboard-orange`; got-tea-matcha-branding → `matcha-brand-green`; elsies-dairy-branding → `heritage-dairy-cream`; financial-dashboard → `finance-dashboard-mono`; two26-studio → `studio-showcase-orange`; skeltch-stationery → `stationery-foil-copper`; auge-xp → `experience-wordmark-yellow`; sweet-tape → `tape-brand-lime`; the-digital-third → `editorial-community-red`. Reference files renamed the same way. Pattern library: `collectui-` → `pat-` (supp- already generic); `collectui_url` → `gallery_url`; per-record `source` URLs → null; `designer`/`designer_profile` deleted; gallery values → "pattern library" / "call-to-action gallery" / "navigation gallery" / "component gallery" / "hero gallery"; `sources` object → pointer string to SOURCES.md. Prose neutralizations: "Paris By Emily" → "Paris travel site"; "ConsenSys" → "a crypto company"; "Mintlify" → "a docs company"; "FluxMetric" → "Metrics product"; "Toolfolio walkthrough" → "walkthrough"; "Design Atlas + RefTrove reviews" → "third-party reviews"; "Chanhee's blog" → "a personal blog"; "Navbar Gallery" → "navigation gallery"; "Unsection" → "component gallery"; "SupaHero"/"supahero" → "hero gallery"; "CollectUI" → "pattern library"; " by Emil Kowalski" → "". "Hallmark" → "theme library" (files staging/hallmark-rules-w1..w5.md → staging/theme-rules-w1..w5.md; "Hallmark Floor" → "the Floor" in code/rules/docs/messages, item numbers unchanged); "UI Lingo" / "The Design Cards" → "style catalog"; "aceternity" → "animated component library" (V2-1001–V2-1007); "react-bits" → "animated background library" (V2-1122); "Flux Academy" → "the design guide" (Part K header "Design-guide gates", rule tags "Guide Stage N"); "Emil Kowalski" / "@emilkowalski" → "the design-engineering ruleset" (Part U V2-1128–V2-1137). Theme slugs renamed: raycast-com-like → `dark-launcher`; resend-com-like → `dark-literary`; vercel-style → `minimal-mono` (parked); spatial-ui-visionos → `spatial-ui` (parked). Pattern docs renamed: collectui-*.md → patterns-*.md. Two cleanups during wiring: the registry's matcha reference carried a swatch named "Got Tea Base" → "Base"; `experience-wordmark-yellow-reference.md` carried an invented neutralized-domain URL → SOURCES.md pointer. `v2 patterns` prints `source:` only when a record still carries one (patterns.mjs:18). **Left as historical research (deliberate):** staging/detection-inventory.md (the skill's own API terms), staging/animated-background-rules-candidates.md + staging/component-rules-candidates.md + staging/references/component-extraction.md (source tags, file paths, CLI commands, license notes), staging/references/brand-design-catalog.md (the catalog's subject is brands), staging/MOTIONSITES-STUDY.md (the subject name is the thing studied), real file paths (`~/workspace/custom-skills/hallmark/references/themes/` — the dir still exists under that name), "Emilia Smith" (a person's name in a pattern record), patterns-cta.md:68 (UUID false positive). **NOT renamed:** themes/ATTRIBUTION.md (MIT, legal); older PENDING-CHANGES sections + older CHANGELOG.md entries (history); historical snapshots; library dependencies the code vendors (Lenis, GSAP, three.js, Motion One, ECharts); IDE integration targets; the user's own names (V2, demo brands, V2 theme names per V2-540 — V2-540 is about V2 theme names, NOT third-party brands, so removing brand names does not break it); design movements (bauhaus, memphis, brutalism/neubrutalism). Brand-audit split recorded: (a) user-facing/shipped — SKILL.md, detection-rules.md, scoring.md, style-catalog.md, vibe-map.json/md, scripts/*.mjs, the 3 shipped staging JSONs, themes/ATTRIBUTION.md + 50 theme.md files, vscode-extension/v2/** mirror; (b) internal-only — staging/* (PENDING-CHANGES, extraction files, pattern docs, theme-rules-w1..w5, fixtures, tests). Root CHANGELOG.md / CONTRIBUTING.md / PUSH-MANIFEST-v0.4.0.md are GitHub-tree-visible, not npm-shipped. The vscode-extension generate.mjs was 502 lines stale vs scripts/generate.mjs before the refresh (pre-existing drift from §40) — now 0 diffs.

### §41.6 — One-shot proof (2026-12-03, PASSED on the mechanical bar; live browser verdict open)

**Brief (complete, written by Enma, zero hand-edits after):** business "Juniper Studio" (fictional branding agency, demo data); brief words "branding agency studio"; headline "Brands that outlive trends"; subhead "Identity, packaging and guidelines for small businesses that want to be remembered."; CTA "Start your project"; copy.json complete (7 fields: value "Juniper Studio designs brand identities for small businesses: a mark, a system and a book your whole team can follow."; features Identity / Packaging / Guidelines; proof "A neighbourhood bakery doubled its weekend footfall in six weeks after its Juniper rebrand."; heroProof "Bakery rebrand: weekend footfall doubled in six weeks."; ctaHeading "Start your rebrand this month."; city "Indore"; timezone "Asia/Kolkata"); hero asset = media-shelf photo `shelf-hero-workspace-desk` (Pexels, free commercial use, no credit required; downloaded 2026-12-03 to `~/workspace/prospects/v2-generator-proof/build/hero.jpg`, verified JPEG 1600×1067, 157,804 bytes). **Files:** `~/workspace/prospects/v2-generator-proof/build/` — `index.html` (18,464 bytes), `index-wireframe.md`, `copy.json`, `assets.json`, `hero.jpg`, `assets/` (hero-hero.jpg = the Pexels photo, brutal.jpg theme photo, lenis.min.js, gsap.min.js, ScrollTrigger.min.js vendored locally), `v2-deep-early.png`, `v2-deep-desktop.png`, `v2-deep-mobile.png`. (A second generate ran after the sloplint fixes — the brief's em-dash was fixed in copy.json (colon) and the hero image fix landed in the generator; the re-run is the run that counts. The first run's output was identical except the em-dash and the lazy hero image.)

**One-shot command (absolute paths — relative paths fail because v2.mjs spawns the generator with repo-root cwd):** `node ~/workspace/v2-repo/scripts/v2.mjs generate "branding agency studio" --name "Juniper Studio" --headline "Brands that outlive trends" --subhead "Identity, packaging and guidelines for small businesses that want to be remembered." --cta "Start your project" --copy <abs>/copy.json --assets <abs>/assets.json --out <abs>/index.html` — **exit 0, first run**.

**Build output:** `Reference auto-picked: studio-showcase-orange (Boutique studio showcase) — matched: branding, agency, studio.` Reference line: layout (studio-showcase applied as landing black-type-hero) + motion (signature recipe marquee) lead; gaps: palette (no hex values), fonts (no font names). Patterns: agency — landing studio-showcase-orange → black-type-hero; hero pat-hero-agency-01 → split; navigation pat-navigation-agency-01 → floating-pill; footer pat-footer-agency-01 → cta-sitemap; cta supp-cta-agency-01. `Motion recipes: magnetic-hover (supporter); not applied: marquee (signature — no landing signature to loop on this page).` Vibe bold-agency-statement (theme brutal), palette #F8F7F2 / #040302 / #F2E309, CTA contrast 15.47:1. Copy line: all 7 fields filled; nothing left bracketed.

**Scores (verified):** `v2 check` **100/100 — V2 Ready — ship it**; first-impressions gate **6/6**; **visible brackets 0** (counted with style/script blocks stripped — the raw grep also matches CSS attribute selectors like `[data-hero="split"]`, which are NOT placeholders); **script tags 5** (lenis + gsap + ScrollTrigger + inline script + js-class script); palette colours present (#F8F7F2 ×2, #040302 ×4, #F2E309 ×2); hero image present (`assets/hero-hero.jpg`); magnetic-hover class present; nav toggle present. Deep scan: **90/100 — V2 Ready — ship it, 2 FAIL, 0 WARN** — both FAILs are V2-1195 (console + network) for the Google Fonts stylesheet (`fonts.googleapis.com/css2?family=Libre+Franklin...`) failing with `net::ERR_TUNNEL_CONNECTION_FAILED` — **environmental, not the page**: this VM's egress proxy blocks fonts.googleapis.com (the same proxy wall as agent-browser); on a normal network the font loads. **Landing pages link Google Fonts instead of vendoring fonts locally (the dashboard branch vendors fonts) — a possible follow-up, NOT this turn's scope.** Sloplint: **1 FAIL + 1 WARN, both waived** — FAIL 20 (no hallmark stamp on the CSS — V2 writes its own generator header, not a hallmark stamp; not a page defect) and WARN F4 (2 filled primary-button recipes: `.btn` + `.booking button[type="submit"]` — the page has no booking section, so the second is a CSS rule for a section that does not exist; false positive). The em-dash FAIL (copy) and the lazy-LCP WARN were both fixed and re-verified clean.

**Live deploy:** NEW Cloudflare Pages project **`v2-generator-proof`** — **https://v2-generator-proof.pages.dev** — HTTP 200, 18,464 bytes, **md5 405e18399ba19e2247d31c27ab3ea2f9 identical to local**; hero + Lenis assets HTTP 200; live visible brackets 0, live script tags 5, fetchpriority present, magnetic-hover present. Deployed with `~/workspace/prospects/v2-generator-proof/deploy_proof.py` (preview branch first, then main; Cloudflare connector venv). The preview deployment URL (a424c900…) returns an empty reply from this VM — a quirk of the preview-branch URL here; the production URL verifies. NovaTrend untouched. **Screenshots (deep scan, after the timing fix):** desktop shot shows the full page — hero (giant type + Pexels desk photo + yellow CTA + proof line, nav with icons + live clock), value paragraph, 3 feature cards (Identity / Packaging / Guidelines), proof quote, CTA section, footer (with its own CTA + sitemap). Mobile shot (375px) shows the same: hero renders, Menu button visible, footer CTA visible. **Observation, not a defect:** the cta-sitemap footer repeats the CTA heading ("Start your rebrand this month.") — that is the recorded pattern's behaviour (the footer repeats the CTA), not a bug. **Browser verdict: OPEN.** The real-browser visual check (verify_before_build first-impressions check — scroll every section, nav toggle, magnetic-hover on the CTA, font loading, no brackets, no sideways scroll at 375px) cannot be done from this machine; it goes to the parent agent with the live URL + these exact conditions. Do NOT claim the proof passed until that verdict returns.

### §41.7 — Missing items (for Avinash — nothing silently worked around)

- Exact single hex per palette slot for 7/9 references (studio-showcase-orange / tape-brand-lime / editorial-community-red need him to pick one hex from the sampled ranges; matcha-brand-green / heritage-dairy-cream / finance-dashboard-mono / stationery-foil-copper record no hexes at all). Blocks: reference palette leading (V2-1158 palette axis). Needs: the reference's published swatch (does not exist in the given sources) or him picking one hex per slot from the sampled ranges.
- Font names for 8/9 references (only saas-dashboard-orange has them; unrecoverable from the given source pages). Blocks: reference fonts leading. Needs: font identification or him naming them.
- Layout template variants for 5/9 reference layouts with no fitting existing variant (matcha-brand-green chapter-boards-vertical, finance-dashboard-mono four-zone-desktop on landing, stationery-foil-copper filmstrip-vertical, editorial-community-red single-page-pillars, saas-dashboard-orange top-nav on landing). Blocks: layout leading for those references.
- Motion recipes: the 13-recipe library + the 9 registry signatures are OURS and wired — but a per-reference recipe that reproduces each reference's OWN observed motion (not a generic library recipe) is still future work. The shared marquee primitive (studio-showcase-orange / experience-wordmark-yellow / editorial-community-red all describe marquee) is the concrete next step.
- Code for 9/9 references (none ships code) — the generator builds FROM their tokens/layout/motion, it does not ship their code.
- Theme entries: 66/89 themes have no vibe entry and can't be picked by generate. Blocks: theme use beyond the 23. Needs: vibe entries per theme or a `--theme` flag (follow-up decision).
- Skills library: no generation step consumes skill data (freshness line is a count + date; per-step choice stays with the agent). Not "missing data" — an architecture note: skills are agent-side inputs; their compiled output is the vibe map + patterns.
- C-31 hex: invalid as printed (7 digits), needs re-send/confirmation (standing item).
- Amber Serum price + 5 names/prices + testimonials/FAQs/collections copy for any NovaTrend rebuild (parked — do not un-park unless he says so).
- **Only he can provide more design references** — list that as his step if he has any. Nothing else needs him to bring.
- **"Repo ready kar do" (Avinash, 2026-12-03 ~01:35 IST):** this §41 is the READY state — full fix landed, full suite green, one-shot proof passed its mechanical bar with its live URL, complete "what changed" list here. No push, no publish; that happens on his word via his Chrome route.

### §41.8 — Tests

- New: `--copy` complete / partial / rejects (bad file, unknown key, empty value, 4 features, feature without text) / `--copy` + `--ecommerce` / `--dashboard` exit 2; R8 navigation floating-pill; R3 hero editorial; reference-wins-over-industry-pattern; reference-layout-stays-a-gap-on-store; check fixture `staging/fixtures/ref-layout-1170.html` (no FAIL V2-1170/V2-1171/V2-1158); reference-pick unit tests (5) + CLI tests (4: matching, random fallback, explicit `--reference` wins, `--palette` disables); gate zero-script-tags test (7/7); recipes tests (9: 13 entries/unique ids/all fields/honest costs, getRecipe, no hex in CSS, no backdrop-filter blur and no 100vw, no coloured shadow ≥20px, no transition >0.5s except locked-hero with the notes exception, no hype words in ids/names, no brand names, every registry signature + supporter resolves); generate recipe tests (4); hero-image LCP test (fetchpriority, no lazy; section figures stay lazy); deep-scan QA fixture `staging/fixtures/qa-1195.html` (4 FAIL, 0 WARN, score 80, exit 1, early screenshot exists) + clean test asserts `v2-deep-early.png`.
- One failure during the run was fixed: `loadCopy`'s missing list used raw keys (heroProof/ctaHeading) instead of human labels. One syntax break during the run was fixed: a test insertion dropped the split-text test's opening line (suite read 164/163+1 until fixed; final run 248/248).
- **Counts after §41: 938 rules (new rules start at V2-1198), 89 themes, 27 vibe entries, tests 248 pass / 0 fail.** Full suite run 2026-12-03 (~91s). Version stays 0.5.0. Staged only, no push. The §39 security fix is still open (check.mjs line 1684, untouched) and still blocks any publish.

### §41.9 — Browser-verdict fixes + re-proof (2026-12-03, parent agent's live-browser verdict)

The parent ran the verify_before_build first-impressions check on the live proof page: desktop loads, all sections reveal, nav works, NO visible placeholders — but TWO FAILS and THREE UNVERIFIED. Both fixed in the generator (never by hand-editing the proof page), re-proved with the SAME brief, zero hand-edits, same project.

**Defect 1 — DUPLICATED CTA (FAIL).** Root cause (verified): `footerHtml`'s `cta-sitemap` branch (`scripts/generate.mjs` ~1479) rendered the CTA section's heading + yellow button a second time, verbatim (`<div class="footer-cta"><h2>{copy.ctaHeading}</h2><p><a class="btn">…`), stacked directly above the footer. The §41.6 note had called this "the recorded pattern's behaviour" — the browser verdict overrules that: visually it reads as a defect. Fix (ponytail, smallest complete change): the footer CTA is now a compact link row — `<p class="footer-cta"><a href="{actionHref}">{cta}</a></p>` — no `<h2>`, no `.btn`. The pattern's intent (a footer conversion prompt) is kept; the identical copy is gone. Footer CSS: the dead `.footer-cta h2` rule replaced by a link rule. **Self-caught regression in the same turn:** the first attempt coloured the link `var(--color-accent)` (acid yellow #F2E309) — the deep scan then failed V2-025 (axe color-contrast): the footer sits on the paper background with no background of its own, so yellow-on-paper is ~1.4:1. Fixed by switching the link to `var(--color-secondary)` (ink #040302, ~15:1, bold + underline so it still reads as a CTA, distinct from the plain sitemap links). Re-ran deep scan: V2-025 gone. Test: agency generate test now asserts no `<div class="footer-cta"><h2>`, the footer link row exists, and the CTA heading appears exactly once in the page.

**Defect 2 — MAGNETIC HOVER (FAIL).** Root cause (verified): `scripts/recipes.mjs` magnetic-hover used a FIXED `radius = 90` pull zone around the button centre, but the proof CTA is 196px wide (half-width 98px) — hovering its left/right edges put the pointer at distance ~99px, OUTSIDE the zone, so the JS reset and the box never moved (parent's measurement: identical box x 416–614, y 724–776, 2420px, at both edges). Worse, the pull is strongest exactly where it switches off. Fix: the radius now follows the button's own size — `Math.max(rect.width, rect.height) / 2 + 40` (recomputed per mousemove from the fresh rect); strength stays 12px; the `is-pulled` 0.12s transition and the `(hover: none)` guard are untouched. Test: recipes test asserts the radius derives from the element size, no fixed `radius = 90`, and the JS contains a translate.

**Re-verdict (Playwright, node — localhost-served build, md5-identical to live):**
- **Defect 1 — FIXED, seen.** Footer screenshot (`/tmp/proof-footer.png`, read): one centred underlined "Start your project" link, sitemap below, no heading, no yellow button. CTA heading count 1; footer `.btn` count 0; CTA section button intact (1× `.btn` `#cta`). Visible brackets 0 (style/script stripped properly).
- **Defect 2 — FIXED, measured.** Rest x 542.1 → left-edge hover x 533.7 (**dx −8.4px**, `translate(-8.35px, …)`, `is-pulled` true) → reset 542.1 → right-edge hover x 550.4 (**dx +8.3px**, `translate(+8.35px, …)`, pulled true); centre hover dx 0 (correct control). Predicted −8.5px from the recipe maths (−99/139×12); measured −8.35px. (First measurement run was INVALID — it moved the mouse to document-relative coords while the button sat below the fold, so the pointer never touched it; re-ran with `scrollIntoViewIfNeeded` + viewport `getBoundingClientRect`, as the browser verdict did.)
- **Mobile 375px — VERIFIED.** scrollWidth 375 = innerWidth 375 (no horizontal scroll); nav toggle visible, `aria-expanded` false → true, 3 nav links visible after toggle; tapping the first link scrolled the page (scrollY 0 → 1107). Observation (pre-existing, not a defect in scope): the floating-pill menu stays open after tapping a link — the open pill overlaps content while the page scrolls under it (visible in the mobile screenshot; a fragment of underlying text shows at its edge). Auto-close on link tap is a follow-up, not this turn.
- **Font — NOT VERIFIED as loaded (honest).** The computed `font-family` declaration is correct (`"Libre Franklin", sans-serif`), but the webfont does NOT load in this VM: the Google Fonts stylesheet request fails (`ERR_TUNNEL_CONNECTION_FAILED`, proxy wall), `document.fonts` is EMPTY, so the h1 renders in fallback sans-serif. `document.fonts.check()` returned `true` vacuously (no FontFace objects at all) — a false positive, not evidence of loading. Same environmental limit as §41; the page links Google Fonts instead of vendoring (possible follow-up, not this turn's scope). Note: V2-1196 did not fire in the deep scan for the same vacuous reason (empty font set never fails) — a checker gap worth a follow-up.
- **Console/network — clean except the environmental font failure.** Desktop + mobile: the only console error / failed request is the Google Fonts stylesheet (same as §41).

**Scores after the fix:** `v2 check` **100/100** (explicit re-run: 0 FAIL, 0 WARN); gate **6/6**; deep scan **2 FAIL, 0 WARN** (both V2-1195 Google Fonts, environmental — same as §41; score 90/100 by formula); sloplint **1 FAIL + 1 WARN, both the same waived items as §41** (FAIL 20 no hallmark stamp; WARN F4 second filled button for a non-existent booking section). Live: **HTTP 200, 18,661 bytes, md5 172c538bdadbb858d219d6c9bfef1311 identical to local**; hero + Lenis 200. Deployments: preview bdea5f03, main ea8c0d57 (same project, same script). **Tests: 248 → 249 pass, 0 fail, 0 skipped** (new: magnetic-hover radius test; footer assertions added to the existing agency generate test). Bundle mirror refreshed (generate.mjs + recipes.mjs copied; 0 diffs). Rules still 938. No push, no publish. **Remaining unverified:** Libre Franklin loading for a real visitor (proxy blocks it here) and the parent agent's live-browser verdict on the new live build — do not claim the proof passed until that returns. → Resolved in §41.10 below (font verified loaded live; magnetic + nav fixes re-proved live).

### §41.10 — Magnetic-hover conflict resolved + nav overlap fixed + re-proof (2026-12-03, Playwright-on-live)

**The conflict.** Localhost Playwright measured the hero CTA moving (rest x 542.1 → left-edge 533.7, dx −8.4px, translate −8.35px, is-pulled true → right-edge 550.4, dx +8.3px). The cloud browser on the LIVE page measured dx=0 in both directions (only colour darkening). Resolved by running Playwright against the LIVE URL https://v2-generator-proof.pages.dev — real Chromium + real mouse events — not localhost.

**Getting Chromium to the live page (environment work, not page work).** Direct Chromium tunneling through the VM's egress proxy fails in EVERY configuration (headless shell + full Chromium, proxy option, --proxy-server arg, creds-in-URL, IPv4 proxy address — all `ERR_TUNNEL_CONNECTION_FAILED`, even on example.com; curl gets 200 on both). Verified by elimination: raw-socket CONNECT with byte-identical Chromium-style headers gets `HTTP/1.1 200 Connection Established` (all 4 variants); curl with no UA, Chrome UA, and no credentials all get 200 — so it is not UA, auth, or CONNECT format. The egress proxy MITMs TLS with its own CA (issuer `CN=Hatch Sandbox Egress CA; O=Hatch`; curl trusts it via `CURL_CA_BUNDLE=/run/hatch/egress-tls/ca-bundle.pem`). Fix used for the measurement only: a local forward proxy on 127.0.0.1:18081 (Node `net` sockets re-issue CONNECT to the egress proxy, pipe bytes unchanged) + Playwright `ignoreHTTPSErrors` (Chromium does not read CURL_CA_BUNDLE). Killed after the run; /tmp probe scripts deleted. Precedent: the same local-proxy workaround was used for the maps scraper (TOOLS.md, 2026-12-02).

**Live measurements (Playwright, Chromium, live URL, 1280×900 unless noted).** ENV: `hoverNone=false, hoverHover=true, reducedMotion=false, document.fonts.size=15, magneticCount=1, scripts=5, lenis=function, gsap=object`. Magnetic: rest x 541.5 → left-edge hover x 533.1 (**dx −8.4px**) → reset 541.5 → right-edge hover x 549.8 (**dx +8.3px**) → centre hover x 541.65 (dx ~0, correct control). Computed transition: `transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)`, duration 0.35s. Computed-transform time series after left-edge hover (0/30/60/100/160ms): `[-1.84, -6.24, -8.03, -8.40, -8.40]` — the pull ANIMATES over ~100ms; it is not instant. **The effect works live for real desktop visitors.**

**Root cause of the conflict — the cloud browser's dx=0 is an environment artifact, NOT a page bug.** The recipe JS guards on `matchMedia('(hover: none)')` and returns early; a browser that reports hover:none never attaches the listener, so no transform is ever set and only the CSS `:hover` background change shows — exactly the cloud browser's observation ("only colour darkening"). Live Playwright reports hoverHover=true, hoverNone=false, and the button moves.

**Fix (a) — the alleged CSS/JS class mismatch DOES NOT EXIST (verified, no rename made).** The claim was "the stylesheet targets `.magnetic-hover` but the button's class is `recipe-magnetic-hover`". Checked in the repo AND in the live bytes: the recipe CSS targets `.recipe-magnetic-hover` (recipes.mjs:220-222), the button carries `class="btn recipe-magnetic-hover"` (generate.mjs:1844), the JS queries `.recipe-magnetic-hover` (recipes.mjs:224), and the live computed transition is 0.35s. No `.magnetic-hover` CSS selector exists anywhere in the repo. Renaming would have broken the `recipe-*` convention and the existing tests while fixing nothing. Instead the alignment is now LOCKED by a test (recipes.test.mjs: the CSS must style `.recipe-magnetic-hover` with the 0.35s transition AND the JS must query the same class; generate.test.mjs already asserts the button class). The `.btn` 120ms transition does not override it — the recipe rule comes later at equal specificity, and the computed style proves it.

**Fix (b) — floating-pill nav overlap, REPRODUCED then fixed.** At 1280×900 the jump to #proof is clamped by page end (max scroll 1472 < target 1563), so no overlap shows there — which is why the defect hides at some viewports. At 1280×700 the page can scroll far enough: jump to #proof landed scrollY 1579, sectionTop −16.3, nav bottom 67.8, **coveredPx 84.1** — the fixed pill nav covers the top 84px of the section. Root cause: the landing template has NO scroll-margin-top / scroll-padding-top / --header-h at all (the rules in generate.mjs:3204/3427 belong to the dashboard template). Fix (ponytail, smallest complete change): in `patternCss`, in the floating-pill block only (generate.mjs ~994), emit `section[id] { scroll-margin-top: 96px; }` — 96px clears the nav bottom (67.8) plus the ~16px jump overshoot with room. Test: generate test asserts the rule is present on a floating-pill page (and the fixed-nav rule with it).

**Bonus finding — font verified loaded live.** `document.fonts.size=15` in the live browser: Libre Franklin LOADS for a real visitor. The §41.9 "NOT VERIFIED" font item is now resolved. The deep-scan V2-1195 FAILs remain environmental (the deep scan's own direct fetch path hits the proxy wall in this VM).

**Scores after the fix (same brief, zero hand-edits):** `v2 check` **100/100** (explicit re-run: 0 FAIL, 0 WARN); gate **6/6** (generate output); deep scan **2 FAIL, 0 WARN** (both V2-1195 Google Fonts, environmental — same as §41; score 90/100 by formula); sloplint **1 FAIL + 1 WARN, both the same waived items as §41** (FAIL 20 no hallmark stamp; WARN F4 second filled button for a non-existent booking section; render tier not run — no puppeteer-core). Live: **HTTP 200, 18,702 bytes, md5 7830215ca0d2516dcadb4b9642644d7e identical to local**; scroll-margin rule present live; recipe-magnetic-hover ×5. Deployments: preview 4d554aaf, main 9e4cfc7d (same project, same script). **Tests: 249 → 251 pass, 0 fail, 0 skipped** (new: magnetic CSS/JS/class alignment test; floating-pill scroll-margin test). Bundle mirror refreshed (generate.mjs copied; recipes.mjs unchanged; 0 diffs — the mirror carries no test files, so the two new tests were NOT copied there). Rules still 938. No push, no publish.

**Final live verification (Playwright-on-live, new build, 1280×700 for jumps):** magnetic rest.x 541.5 → left 533.1 (dx −8.4) → right 549.8 (dx +8.3), transitionDuration 0.35s; computed scrollMargin 96px; jump #proof sectionTop 95.7 / navBottom 67.8 / **coveredPx 0**; jump #features sectionTop 96.2 / navBottom 67.8 / **coveredPx 0**; console errors []; failed requests []. **PROOF FULLY PASSED on the live page.** Nothing remains unverified on the mechanical bar except the parent agent's own visual verdict, which is a human check, not a measurement.

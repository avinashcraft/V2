# design-extract extraction (2026-11-27)

Repo: Manavarya09/design-extract (package name `designlang`, v13.4.1).
Clone on disk: `~/workspace/tools/skill-repos/design-extract` — verified
complete (git log reads, HEAD `25fa810`, 46 MB, all of `src/`,
`commands/`, `skills/`, `bench/`, `chrome-extension/`, `bin/` present).

This file is the extraction: what the tool is, what it measures, how
Enma invokes it, what its own bench proves, and how it compares with
V2's `check.mjs` (text scan) and `deep-scan.mjs` (rendered scan).
Rule candidates taken from it live in
`staging/design-extract-rules-candidates.md`. All wording here is
fresh; nothing is copied from the repo.

## What it is

designlang points a headless browser at a live URL and reads the
design system off the rendered DOM — computed styles, not source
text. One command emits 17+ files: a 19-section markdown design
brief, W3C DTCG tokens (primitive + semantic + composite layers),
a Tailwind config, shadcn theme CSS, Figma Variables import, CSS
variables, a React theme object, typed component anatomy stubs,
motion tokens, a brand-voice file, and paste-ready prompts for
v0 / Lovable / Cursor / Claude Artifacts. It also grades the design
(A–F), scores how generic it looks (0–100), and can rebuild a page
from its own tokens and pixel-diff the rebuild against the live site.

It is a tool plus a Claude Code plugin plus an agent skill — not a
rulebook. It measures; it does not judge taste. V2 stays the judge.

## License: MIT

Verified firsthand in the repo root (`LICENSE`, copyright Manavarya
Singh, 2024) and in `package.json` (`"license": "MIT"`). MIT allows
use, copying, modification and distribution with the copyright notice
kept. V2 takes ideas in fresh words, as with the theme library and stop-slop,
so the licence is a non-issue. The repo also carries sponsor banners
(Atlas Cloud, Bloome, Infistar) in its README — advertising, not a
licence condition; Enma ignores them.

## Skill form and scan

The repo ships a genuine agent skill at `skills/extract-design/
SKILL.md` (name `extract-design`, tools Bash/Read/Write/Glob). It
tells the agent to run `npx designlang <url> --screenshots`, read
the generated markdown, and present palette, fonts, spacing,
accessibility score, components and notable decisions.

SkillSpector scan (local clone v2.12.0, `--no-llm`, static only)
on the skill folder: **score 12/100, LOW, recommendation SAFE**.
Six findings, all the same flag: **RP1 "MCP Rug Pull", MEDIUM**,
on the unpinned `npx designlang` invocations at SKILL.md lines
22, 30, 33, 34, 74, 75. Hand-check of each: the skill file is plain
markdown with no executable scripts (scan metadata confirms
`has_executable_scripts: false`), no network exfiltration, no
prompt injection, no credential handling. The flag is a real but
narrow supply-chain caveat — an unpinned `npx` fetch could pull a
compromised future publish of the `designlang` npm package. It is
benign for the install because Enma never runs the skill's bare
`npx designlang`: she runs the pinned local clone (see "How Enma
invokes it") or `npx designlang@13.4.1`. Full report at
`/tmp/design-extract-scan.json`.

## Installed: yes, as a skill (CLI not installed)

Installed `skills/extract-design/SKILL.md` to
`~/workspace/custom-skills/design-extract/SKILL.md` (copy verified
byte-identical with `diff`). Nothing else was installed:

- The npm package itself was NOT installed (`npm i -g designlang`
  was never run). Enma runs the local clone instead.
- `bin/design-extract.js` was READ ONLY, never executed.
- The Chrome extension was NOT installed and never will be — it is
  a one-click handoff to the author's hosted extractor, and Enma
  has no use for a browser handoff.
- The VS Code extension, Raycast extension, Figma plugin and GitHub
  Action in the repo were not installed either; they are other
  people's surfaces, not Enma's.
- No install script was run. The repo has no install script to run:
  `npm install` only fetches dependencies, and the browser comes
  from a separate `designlang install-browser` step.

## How Enma invokes it

Prerequisite, once, from the clone (Node 20+ required; Playwright
Chromium is fetched by this step, ~150 MB):

```bash
cd ~/workspace/tools/skill-repos/design-extract
node bin/design-extract.js install-browser
```

Day-to-day, from the clone, pinned to the version on disk (v13.4.1):

```bash
# Full extraction of one page (tokens, Tailwind, Figma, motion, voice)
node ~/workspace/tools/skill-repos/design-extract/bin/design-extract.js <url> --full
# Whole site: one canonical system + consistency grade
node ~/workspace/tools/skill-repos/design-extract/bin/design-extract.js site <url> --max-pages 8
# How generic does it look? 0-100 with every tell named
node ~/workspace/tools/skill-repos/design-extract/bin/design-extract.js slop <url>
# Grade card + badge
node ~/workspace/tools/skill-repos/design-extract/bin/design-extract.js grade <url> --badge
# Score a rebuild against the original (visual pixel-diff + motion)
node ~/workspace/tools/skill-repos/design-extract/bin/design-extract.js fidelity <original-url> --clone <clone-url>
# Check a build against the approved tokens / brand doc (exits 1 on drift)
node ~/workspace/tools/skill-repos/design-extract/bin/design-extract.js verify-ui <url> --brand DESIGN.md
# Token drift against a local token file
node ~/workspace/tools/skill-repos/design-extract/bin/design-extract.js drift <url> --tokens ./src/tokens.json
# Place a design among real systems (needs a corpus; build one first)
node ~/workspace/tools/skill-repos/design-extract/bin/design-extract.js dna <url>
```

Outputs land in `./design-extract-output/` by default (`--out` to
move them). The file to read first is always
`*-design-language.md`. No account, no API key for the core runs.
Two exceptions: `--smart` routes low-confidence classifiers to an
LLM and needs `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` or
`ATLASCLOUD_API_KEY` — Enma does not use `--smart` (paid keys stay
off until a paying client demands them). `--cookie` /
`--cookie-file` extracts authenticated pages — only ever with
Avinash's own session, never a client's credentials.

When it is used: on call, not by default. Use it when Avinash asks
what a live site is built from, when V2 needs a real site's tokens
as evidence for a redesign, when a rebuild must be measured against
its original, or when a multi-page site needs a consistency check.
It is an evidence tool for V2's judgement, never a replacement for
it — a page can score well here and still fail V2's identity rules.

## What it captures from a live site

Read from `src/extractors/` (44 modules) and `src/formatters/`
(40+ modules), plus the README's feature table:

- **Colour:** full palette with usage counts, primary / secondary /
  accent roles, neutrals, colour ramps, gradients (type, direction,
  stops, classification), wide-gamut use (oklch, display-p3,
  rec2020), dark-mode scheme plus a light/dark diff.
- **Type:** families with heading/body/mono usage, weights, a
  measured type scale, font-file sources (Google / self-hosted /
  CDN / system), `@font-face` output.
- **Spacing & layout:** spacing base unit (2/4/6/8) and scale fit,
  grid and flex patterns, container widths, gaps, breakpoints and
  what changes at each of 4 viewports.
- **Shape & surface:** border radii, shadows (with a coloured-glow
  read), z-index map with war detection, background patterns,
  material language, surface accents (side borders, centred-text
  share).
- **Components:** detected components with slot trees and
  variant-by-size-by-state matrices, emitted as typed `.tsx`
  stubs; reusable-component clustering; component screenshots.
- **Motion:** durations, easing families, spring detection,
  scroll-linked flag, a "feel" fingerprint (springy / smooth /
  mechanical / mixed); with `--motion-runtime` it drives the page
  and reads `document.getAnimations()` for real durations,
  stagger/choreography sequences and scroll recipes.
- **Interaction states:** hovers and focuses captured
  programmatically, with the computed deltas; `--deep-interact`
  also opens menus, modals and accordions before extracting.
- **Accessibility:** WCAG contrast for every foreground/background
  pair, with a remediation palette naming the nearest passing
  colour for each failing pair.
- **Brand & voice:** tone, pronoun posture, heading style, CTA
  verb inventory, page intent (landing / pricing / docs) and
  semantic section roles (hero, feature-grid, pricing-table, CTA).
- **Whole-site:** `site` crawls canonical pages and elects tokens
  by coverage — site-wide vs section vs page-local — merging
  near-identical colours in OKLCH, with a 0–100 consistency grade
  and the off-system outliers listed for consolidation.
- **Health & stack:** CSS health (specificity, `!important`,
  unused CSS, keyframes), framework + Tailwind + analytics
  fingerprint, Core Web Vitals, image styles, icon system
  (deduplicated, size/style classified), extracted SVG logo, SEO.
- **Generics score (`slop`):** 10 deterministic tells over an
  extraction — indigo gradient, default typeface only, hero then
  three equal cards, coloured glow shadows, side-border accents,
  emoji as icons, one radius everywhere, stock marketing copy,
  framework default palette, everything centred. Weighted, bands
  distinct 0–34 / mixed 35–64 / generic 65–100.
- **Design DNA (`dna`):** 30 deterministic features across colour,
  type, space, shape and motion, ranked against a corpus of real
  design systems — nearest neighbours, per-axis percentiles, and
  the outlier features that make the design look the way it does.
  Missing measurements stay missing (never a substituted
  midpoint); every number names its evidence and corpus size.

## Bench findings (the tool's own numbers)

`bench/` is a head-to-head extraction benchmark against a pinned
dembrandt 0.33.0, on a fixed site list with hand-checked ground
truth (primary colour within Delta-E 10, body font family).
It is the author's own bench, not an independent test — read it
as the tool's self-reported accuracy, not as proof.

- `bench/results/2026-09-15-baseline.md` — designlang 13.3.0 vs
  dembrandt 0.33.0, 27 sites, Node v22.16.0: primary colour
  correct **9/17 (53%)** for designlang vs **12/17 (71%)** for
  dembrandt; body font correct **25/27 (93%)** both; **0 failed
  runs** both; median time **12.6s** vs 24.6s. Colour misses on
  linear.app, gov.uk, slack.com, duolingo.com, hubspot.com,
  supabase.com, framer.com and paypal.com — the tool's own table
  shows it picks the wrong "primary" (often a vivid secondary or a
  dark background) on brand-heavy pages. Font detection is the
  strong suit; colour election is the weak one. Enma treats an
  extracted "primary" as a claim to verify, never as ground truth.
- `bench/results/slop-2026-11-04.md` — slop-score calibration
  (`bench/slop-calibrate.mjs`): hand-made sites in the generic band
  **0% of 40** (bar: 5% or less); AI-built pages in the generic band
  **3% of 30** (1 of 30, castbandit.com at 96); AI-built pages in
  mixed-or-generic **27%**. So the slop score almost never
  false-alarms on real sites, but it also catches only a minority
  of AI-built pages outright — most score "distinct" or "mixed".
  It is a supporting signal, not a verdict: V2's own rules remain
  the judgement, and a low slop score proves nothing on its own.
- `bench/holdout.json` exists as a held-out site set (no tuning
  on it), but no holdout results file was in `bench/results/` —
  only the 2026-09-15 baseline and the slop calibration. No
  holdout numbers could be verified.

## Overlap and difference vs V2's check + deep-scan

V2's `scripts/check.mjs` is a **text scan**: it reads source files
(HTML/CSS/JS text) and runs mechanical rules on declarations and
class attributes. V2's `scripts/deep-scan.mjs` is a **rendered
scan**: real Chromium via Playwright plus axe-core (WCAG 2.2 A/AA),
computed-style checks (contrast, gradient text, glow, tap targets,
horizontal overflow), a hover probe and a 375px pass.

design-extract is a third thing: a **rendered extraction**. It does
not check rules — it pulls a design system out of a live page and
hands it back as tokens, files and scores. The overlap and the gaps:

**What design-extract does that neither V2 script does:**

- Extracts tokens at all. Neither V2 script emits a token set; they
  only flag violations. design-extract gives Enma the site's real
  palette, type scale, spacing base and radii as measured values —
  evidence for a redesign or a V2 judgement.
- Measures across a whole site (`site`): coverage-weighted canonical
  tokens, page-local vs site-wide split, consistency grade. V2
  checks one page at a time and has no multi-page rule at all.
- Drift and fidelity as gates: `drift` / `verify-ui` fail a build
  when the live page moves away from approved tokens; `fidelity`
  scores a rebuild against its original (visual pixel-diff plus
  motion fidelity) with a ranked correction plan. V2 has no
  drift, no clone-fidelity and no pixel-diff rule.
- Real runtime motion: `--motion-runtime` reads
  `document.getAnimations()` for what actually animates —
  durations, stagger, scroll recipes. V2's motion rules read
  declared CSS; deep-scan does not probe runtime motion.
- Comparative measurement (`dna`): a page ranked against a corpus
  of real systems, with per-axis percentiles and outlier features.
  Every V2 rule is absolute; none is comparative.
- A genericness score (`slop`) with named, evidenced tells. V2
  has the same tells as individual rules, but no combined score.

**What V2 already does that design-extract does not:**

- Judges identity (Part A): the four AI clusters, a page with no
  type voice / spacing system / colour logic of its own. design-
  extract will happily extract a generic page's tokens and grade
  it — it has no identity layer.
- Checks taste and craft at rule level: 805 rules across colour,
  type, layout, components, copy, motion principles, images,
  eyebrows, style themes, performance, rendered checks. design-
  extract's `grade` is 7–8 scored dimensions, not a rulebook.
- Runs on source text without a browser (check.mjs): fast, offline,
  CI-friendly. design-extract always needs a live URL and a
  browser (12.6s median per site in its own bench).
- axe-core WCAG 2.2 with a catch-all (V2-953): design-extract
  scores contrast pairs but does not run the full axe rule set
  (duplicate ids, ARIA, list structure, frames).

**Where they measure the same thing (and V2 already rules it):**

- Seven of the ten slop tells are already V2 rules (see the
  candidates file "Left out" section): indigo gradient (V2-010,
  V2-020), hero-three-cards (V2-086, V2-101, V2-103), glow shadows
  (V2-012), side-border accents (V2-106), emoji icons (V2-111),
  framework default palette (V2-016), stock copy (V2-140, V2-141).
  The three tells V2 did not have became candidates.
- Contrast scoring overlaps V2-025 / deep-scan's axe mapping;
  hover/focus state capture overlaps V2-129 / V2-130 and the
  deep-scan hover probe; font-display overlaps V2-192; title /
  meta / OG overlap V2-194–V2-196; dark-mode inversion overlaps
  V2-028; one-label-per-intent (V2-128) covers the CTA-verb
  inventory angle.

**Method note for V2's scripts:** design-extract's extraction
pipeline (one `page.evaluate()` walking up to 5,000 DOM elements,
25+ computed properties each) is the pattern deep-scan could borrow
if it ever needs measured values rather than pass/fail — e.g. the
centred-text share, the radius distribution, or the runtime-motion
read. That is a future script change, not a rule; nothing is
proposed for the scripts in this job.

## What was NOT taken

- The Claude Code plugin (`.claude-plugin/`, 14 slash commands)
  and the marketplace file: a Claude Code surface, not a Muse
  skill. The commands were read (all 14) — they are thin wrappers
  over the CLI and added no rule ideas beyond the extractors.
- The Chrome extension: read only (README + PRIVACY). It only
  hands the tab URL to the author's hosted extractor; `activeTab`
  only, no tracking, no content scripts. Not installed.
- Remix / theme-swap / pair / battle / brand book / pack / studio /
  clone generation: builder features that restyle or rebuild a
  design. They are useful when Avinash wants a variant or a
  starter, but they are not detection rules and contributed none.
- The `score` 7-category grade and the report-card/badge output:
  presentation, not rules; V2 has its own scoring proposal.

## Could not verify

- The bench was not re-run (it needs live network fetches of 27
  sites plus a dembrandt install, ~10+ minutes of browser runs).
  The numbers above are the author's published results files,
  read as-is. The holdout set has no results file, so no holdout
  accuracy could be quoted.
- `designlang doctor`, the MCP server and `install-browser` were
  not executed. The install-browser step is a prerequisite Enma
  runs on first real use, not something this extraction needed.
- The hosted badge endpoint (`designlang.app/badge/<host>.svg`)
  and the hosted extractor site were not visited.

## Reference extraction from a local screenshot (GAP-8 — designlang has no file path, §31)

Verified 2026-11-30 (tests in /tmp/gap8, pinned local clone v13.4.1; no repo files touched):

1. designlang accepts only `http(s)` URLs (`bin/design-extract.js` prepends `https://` to anything else); `file://` and bare paths fail, and serving the PNG over localhost exits 0 but extracts only the browser's image-viewer chrome (score 85/100, colours `#0e0e0e`/`#e6e6e6`, no `#FF6B35`) — never trust that output.
2. Open the image and read it by eye; sample colours with a picker (record exact hex, never approximate a brand colour).
3. Record: background(s), type colour(s), accent colour + where it is used, card radius (px, estimated), shadow (soft/hard/none), headline/body font character (grotesque/geometric/serif — name the feel, not a guessed family), layout pattern (grid columns, hero shape, trust bar, banners).
4. Record the reference's own content (product names, prices, section list) separately from the tokens — content is evidence, not to be copied into the build.
5. Note anything the image cannot prove (e.g. hover states, fonts, exact radii) as unverified, not as fact.
6. If the reference later gets a live URL, re-run `designlang <url>` and replace the hand-read tokens with the measured ones.

# V2 v0.4.0 — Push manifest

**Source:** `~/workspace/v2-repo` (local, NOT a git repo — no git history to push)
**Target:** `github.com/avinashcraft/V2`, branch `main`
**Version:** v0.4.0 — 907 rules, 89 themes, 27 vibe entries, tests 140 pass / 0 fail
**Prepared:** 2026-11-30 (local finalize; counts and tests verified on disk this run)
**Name:** V2 — no rename. **Visibility: PUBLIC with this push** (Avinash ordered it 2026-11-30).

## Read first — verify the live tree before uploading

GitHub is at **v0.2.2**. What v0.2.2 is KNOWN to hold (from memory — the 8 scaffold
files + later updates): `README.md`, `LICENSE`, `SKILL.md`, `.gitignore`,
`CHANGELOG.md`, `scripts/check.mjs`, `references/rules.md`, `examples/README.md`,
`references/dpdp-checklist.md`, `scripts/dpdp-check.mjs`.

This manifest is the LOCAL side of the comparison. **Before uploading, open the
live repo tree in the browser and check it against this manifest.** If the live
tree holds a file this manifest marks SKIP, leave the live copy alone. If it
holds a file this manifest does not list at all, STOP and reconcile before
uploading — do not overwrite something unknown. If a REPLACE file is identical
on GitHub, re-uploading it is harmless.

**Deletions: NONE required.** Every file GitHub v0.2.2 is known to hold still
belongs in v0.4.0 (only `references/rules.md` changes role — it becomes a
pointer to `references/detection-rules.md`; see REPLACE below).

**Counts:** 349 files in the local tree (excluding `node_modules/` and this
manifest) — **319 NEW, 7 REPLACE, 23 SKIP**. This manifest itself is file 350
and is NOT uploaded (local push aid).

## REPLACE — exists on GitHub v0.2.2, content changed (7)

Upload over the live copy (GitHub web upload "replace" per file, same path).

| File | Why it changes |
|------|----------------|
| `SKILL.md` | v0.4.0 rewrite (was v0.2.0 scaffold): scan v2 flow, 907 rules, themes, vibe map, generate, scoring, design workflow, first-impressions gate. Frontmatter YAML fixed — the staging draft had unquoted `description:` / `status:` values with colons, which do NOT parse (the same bug v0.2.2 fixed on GitHub). Both values are now double-quoted and the file parses. |
| `README.md` | v0.4.0 rewrite (was v0.2.0 scaffold): install, quickstart, scoring, 89-theme table, DPDP, references. Status line changed to public (was "staging DRAFT — private for now"). |
| `CHANGELOG.md` | Merged: staging 0.4.0 history (685 → 907 rules, §§29–33) + new final 0.4.0 entry + the live 0.2.1 / 0.2.0 / 0.1.0 entries from the root file (the staging draft lacked them — full replacement would have erased them). |
| `scripts/check.mjs` | Was the v0.2.0 placeholder; now the full mechanical checker (907-rule header, Parts T/U/V/W/X checks, floor score cap 89). |
| `scripts/dpdp-check.mjs` | v0.2.1 C1 fix (children/parental-consent conditional) — that fix may be local-only; verify against GitHub's copy in the browser. |
| `references/rules.md` | Was the empty v0.2.0 scaffold ("no rules are locked yet" — false now). Replaced with a 3-line pointer to `references/detection-rules.md`. |
| `examples/README.md` | One stale line fixed: "once the rules are locked" → "Rules are locked (907 rules, v0.4.0)". |

## NEW — not on GitHub v0.2.2 (319)

### Root (5)

- `CONTRIBUTING.md`
- `SECURITY.md`
- `llms.txt`
- `package.json` (name `v2`, version `0.4.0`; test script now runs all 7 test files incl. the first-impressions-gate tests — `npm test` = 140 pass)
- `package-lock.json`

### .github (4)

- `.github/workflows/v2-check.yml`
- `.github/ISSUE_TEMPLATE/bug.md`
- `.github/ISSUE_TEMPLATE/style-request.md`
- `.github/PULL_REQUEST_TEMPLATE.md`

### generated (3) — sample `v2 generate` outputs

- `generated/bold-agency-statement.html`
- `generated/hardcore-gym.html`
- `generated/health-clinic-care.html`

### references (10) — promoted from staging

- `references/detection-rules.md` (from `staging/detection-rules-v1.md`; header fixed to "v0.4.0 — published 2026-11-30"; 907 rules counted)
- `references/vibe-map.md` + `references/vibe-map.json` (27 entries)
- `references/color-combos.md` + `references/color-combos.json` (61 + 3 combos)
- `references/component-patterns.md`
- `references/style-catalog.md`
- `references/scoring.md` (formula v1 — still a proposal pending the owner's review)
- `references/fonts.md`
- `references/motion.md`

### scripts (18)

- `scripts/apply-theme.mjs`
- `scripts/baseline.mjs`
- `scripts/check.test.mjs`
- `scripts/color.mjs`
- `scripts/color.test.mjs`
- `scripts/css-parse.mjs`
- `scripts/deep-scan.mjs`
- `scripts/deep-scan.test.mjs`
- `scripts/first-impressions-gate.mjs`
- `scripts/first-impressions-gate.test.mjs`
- `scripts/generate.mjs`
- `scripts/generate.test.mjs`
- `scripts/industry-patterns.mjs`
- `scripts/patterns.mjs`
- `scripts/patterns.test.mjs`
- `scripts/v2.mjs`
- `scripts/vibe.mjs`
- `scripts/vibe.test.mjs`

### staging (107) — working library, fixtures, dev log

`staging/CONTRIBUTING.md`, `staging/PENDING-CHANGES.md`,
`staging/SECURITY.md`, `staging/aceternity-rules-candidates.md`,
`staging/booking-rules-candidates.md`,
`staging/component-rules-candidates.md`,
`staging/design-extract-rules-candidates.md`,
`staging/detection-inventory.md`, `staging/detection-rules-v1.md`,
`staging/free-libs-rules-candidates.md`,
`staging/hallmark-rules-w1.md`, `staging/hallmark-rules-w2.md`,
`staging/hallmark-rules-w3.md`, `staging/hallmark-rules-w4.md`,
`staging/hallmark-rules-w5.md`, `staging/humanize-check-patch.md`,
`staging/humanize-rules-candidates.md`,
`staging/land-book-rules-candidates.md`,
`staging/lovable-emergent-gap.md`, `staging/part-p-candidates.md`,
`staging/react-bits-rules-candidates.md`,
`staging/spline-rules-candidates.md`,
`staging/style-batch-candidates.md`,
`staging/taste-skill-rules-candidates.md`,
`staging/scripts/combos-to-json.mjs`, `staging/scripts/contrast-combos.mjs`

Fixtures (45 — the test suite loads them from `staging/fixtures/`, so they
must ship or `npm test` cannot run from a fresh clone):
`staging/fixtures/clean.html`, `staging/fixtures/clip-1139.html`,
`staging/fixtures/css-nested.html`, `staging/fixtures/dashboard-1123.html`,
`staging/fixtures/dashboard-1124.html`,
`staging/fixtures/dashboard-1125.html`,
`staging/fixtures/dashboard-1126.html`,
`staging/fixtures/dashboard-1127.html`,
`staging/fixtures/focus-1138.html`,
`staging/fixtures/font-1146-default.html`,
`staging/fixtures/font-1146-inter.html`,
`staging/fixtures/humanize-156.html`, `staging/fixtures/humanize-157.html`,
`staging/fixtures/humanize-158.html`, `staging/fixtures/humanize-159.html`,
`staging/fixtures/humanize-206.html`, `staging/fixtures/humanize-207.html`,
`staging/fixtures/humanize-208.html`,
`staging/fixtures/img-1154-natural.html`,
`staging/fixtures/img-1155-named-omission.html`,
`staging/fixtures/img-1155-placeholder.html`,
`staging/fixtures/img-1154-stretch.html`,
`staging/fixtures/motion-1128.html`, `staging/fixtures/motion-1129.html`,
`staging/fixtures/motion-1130.html`, `staging/fixtures/motion-1131.html`,
`staging/fixtures/motion-1132.html`, `staging/fixtures/motion-1133.html`,
`staging/fixtures/motion-1134.html`, `staging/fixtures/motion-1135.html`,
`staging/fixtures/motion-1136.html`, `staging/fixtures/motion-1137.html`,
`staging/fixtures/motion-linear.html`,
`staging/fixtures/motion-one-entrance.html`,
`staging/fixtures/motion-slow.html`,
`staging/fixtures/motion-two-settles.html`,
`staging/fixtures/pat-1162-crypto.html`,
`staging/fixtures/pat-1162-unknown-id.html`,
`staging/fixtures/pat-1162-unknown-industry.html`,
`staging/fixtures/ref-1158-right.html`,
`staging/fixtures/ref-1158-wrong.html`,
`staging/fixtures/ref-1159-unknown.html`,
`staging/fixtures/script-noise.html`, `staging/fixtures/slop.html`,
`staging/fixtures/store-1140.html`, `staging/fixtures/store-1141.html`,
`staging/fixtures/store-1142.html`, `staging/fixtures/tailwind.jsx`,
`staging/fixtures/wide-2x1.png`

Working references (29 — the generator reads the registry + patterns from
here; the CollectUI library lives here):
`staging/references/aceternity-extraction.md`,
`staging/references/auge-xp-reference.md`,
`staging/references/brand-design-catalog.md`,
`staging/references/brief-template.md`,
`staging/references/collectui-cta-patterns.md`,
`staging/references/collectui-footer-patterns.md`,
`staging/references/collectui-hero-patterns.md`,
`staging/references/collectui-landing-patterns.md`,
`staging/references/collectui-navigation-patterns.md`,
`staging/references/color-theory-nng.md`,
`staging/references/costar-dashboard-reference.md`,
`staging/references/design-extract-extraction.md`,
`staging/references/elsies-dairy-branding-reference.md`,
`staging/references/financial-dashboard-reference.md`,
`staging/references/free-libs-extraction.md`,
`staging/references/got-tea-matcha-branding-reference.md`,
`staging/references/humanize.md`, `staging/references/index.json`
(9 named references), `staging/references/industry-patterns.json`
(v2 — 37 of 85 slots filled, 21 unassigned, 17 industries),
`staging/references/land-book-extraction.md`,
`staging/references/photos-needed.md`,
`staging/references/react-bits-extraction.md`,
`staging/references/report-template.md`,
`staging/references/scoring-explanation-draft.md`,
`staging/references/skeltch-stationery-reference.md`,
`staging/references/spline-extraction.md`,
`staging/references/sweet-tape-reference.md`,
`staging/references/taste-skill-extraction.md`,
`staging/references/the-digital-third-reference.md`,
`staging/references/theme-comparison-hallmark.md`,
`staging/references/two26-studio-reference.md`,
`staging/references/ux-motion.md`

### themes (172) — 89 theme files + 82 photos + attribution

`themes/ATTRIBUTION.md` + one folder per theme (`<slug>/<slug>.md`, plus
`<slug>.jpg` where a reference photo exists — 82 of 89 have one; the 7
marked `jpg=-` have no photo yet, per the README).

| Theme slug | .md | .jpg |
|------------|-----|------|
| accessible-ethical | Y | Y |
| acid-graphics | Y | Y |
| almanac | Y | Y |
| anti-polish-raw-aesthetic | Y | Y |
| arcade | Y | Y |
| atelier | Y | Y |
| bauhaus | Y | Y |
| bloom | Y | Y |
| blueprint | Y | Y |
| bold-typography-poster | Y | Y |
| broadside | Y | Y |
| brutal | Y | Y |
| carnival | Y | Y |
| chromatic-aberration-rgb-split | Y | Y |
| claymorphism | Y | Y |
| cobalt | Y | Y |
| comparative-analysis-dashboard | Y | Y |
| console | Y | Y |
| coral | Y | Y |
| cyberpunk-ui | Y | Y |
| darkroom | Y | Y |
| dimensional-layering | Y | Y |
| dopamine-design | Y | Y |
| dose | Y | Y |
| dusk | Y | Y |
| editorial | Y | Y |
| financial-dashboard | Y | Y |
| formwork | Y | Y |
| furrow | Y | Y |
| gamified-playful | Y | Y |
| garden | Y | Y |
| gen-z-chaos-maximalism | Y | Y |
| grain-paper | Y | Y |
| grid | Y | Y |
| halftone | Y | Y |
| heatmap-dashboard | Y | Y |
| hedgerow | Y | Y |
| hero-centric-design | Y | Y |
| hum | Y | Y |
| ink | Y | Y |
| interactive-cursor-design | Y | Y |
| kiln | Y | Y |
| kinetic-brutalism | Y | Y |
| lanna-craft | Y | Y |
| liquid-glass | Y | Y |
| loom | Y | Y |
| lumen | Y | Y |
| manifesto | Y | Y |
| memphis-design | Y | Y |
| midnight | Y | Y |
| minimal-direct | Y | Y |
| modern-dark-cinema | Y | Y |
| neubrutalism | Y | Y |
| neumorphism | Y | Y |
| newsprint | Y | Y |
| overprint | Y | Y |
| pasteup | Y | Y |
| piste | Y | Y |
| raycast-com-like | Y | Y |
| red | Y | Y |
| refract | Y | Y |
| resend-com-like | Y | Y |
| ribbon | Y | Y |
| rim | Y | Y |
| riso | Y | Y |
| sales-intelligence-dashboard | Y | Y |
| social-proof-focused | Y | Y |
| solstice | Y | Y |
| spatial-ui-visionos | Y | - |
| specimen | Y | Y |
| spore | Y | Y |
| sport | Y | Y |
| squeeze | Y | Y |
| sticker | Y | Y |
| storytelling-driven | Y | - |
| studio | Y | Y |
| tactile-digital-deformable-ui | Y | Y |
| terminal | Y | Y |
| terrazzo | Y | Y |
| thai-pop-market | Y | - |
| trust-authority | Y | - |
| ultraviolet | Y | Y |
| user-behavior-analytics | Y | - |
| vantage | Y | Y |
| vellum | Y | Y |
| vercel-style | Y | - |
| vibrant-block-based | Y | - |
| wayfind | Y | Y |
| werkstatt | Y | Y |

## SKIP — do not upload (23 files + this manifest)

### Presumed unchanged on GitHub v0.2.2 (3) — verify in the browser, leave alone

- `.gitignore` (`node_modules/`, `.DS_Store`, `*.log`)
- `LICENSE` (MIT, unchanged since creation)
- `references/dpdp-checklist.md` (no change since v0.2.0)

### Promoted twins — content now lives at root (15)

The staging draft is superseded by the promoted root file. Do not upload
the draft — its "DRAFT / not on GitHub" wording would be false on GitHub.

- `staging/SKILL-v0.4.0.md` → `SKILL.md`
- `staging/README-v0.4.0.md` → `README.md`
- `staging/CHANGELOG-v0.4.0.md` → `CHANGELOG.md` (merged, not copied)
- `staging/llms.txt` → `llms.txt`
- `staging/references/vibe-map.md` → `references/vibe-map.md`
- `staging/references/vibe-map.json` → `references/vibe-map.json`
- `staging/references/color-combos.md` → `references/color-combos.md`
- `staging/references/color-combos.json` → `references/color-combos.json`
- `staging/references/component-patterns.md` → `references/component-patterns.md`
- `staging/references/style-catalog.md` → `references/style-catalog.md`
- `staging/references/scoring.md` → `references/scoring.md`
- `staging/.github/ISSUE_TEMPLATE/bug.md` → `.github/ISSUE_TEMPLATE/bug.md`
- `staging/.github/ISSUE_TEMPLATE/style-request.md` → `.github/ISSUE_TEMPLATE/style-request.md`
- `staging/.github/PULL_REQUEST_TEMPLATE.md` → `.github/PULL_REQUEST_TEMPLATE.md`

### Local-only working notes (5)

- `staging/README.md` — the local staging manifest; its "Nothing in this folder is on GitHub yet" claim inverts on push. Stays local.
- `staging/generated-photos/media-generation-tactile-digital-deformable-ui-0-08143267-9496-4aa1-9b41-3d6fa256b3b6.jpg` — raw generation artifact (binary; the finished theme photo is already at `themes/tactile-digital-deformable-ui/tactile-digital-deformable-ui.jpg`)
- `staging/generated-photos/media-generation-spatial-ui-visionos-1795711434.json` — generation metadata, not repo content
- `staging/generated-photos/media-generation-tactile-digital-deformable-ui-1795711441.json` — generation metadata, not repo content
- `staging/generated-photos/media-generation-thai-pop-market-1795711493.json` — generation metadata, not repo content
- `themes/_template.md` — local authoring template only (per `llms.txt`: "not uploaded to the repo")
- `PUSH-MANIFEST-v0.4.0.md` (this file) — local push aid, not repo content

Also never upload: `node_modules/` (excluded by `.gitignore`), any `*.log`, `.DS_Store`.

## Binary / non-UTF-8 files

**To upload (83):** the 82 `themes/*/*.jpg` photos listed in the themes table
above + `staging/fixtures/wide-2x1.png` (2×1 test image the checker tests use).
The browser web upload carries images — upload them into their folders like
the text files.

**NOT uploaded (1 binary):** `staging/generated-photos/*.jpg` (listed under
SKIP above). All other files in the tree are UTF-8 text.

## Visibility — separate step, not part of the file upload

Uploading files does NOT change visibility. After the push, in the browser:
**Settings → Danger Zone → Change visibility → Make public.** The repo is
currently private; Avinash ordered it public with this push.

Also check while there: the repo **description** on GitHub may still read
"V2 — AI design ka Version 2. ..." (Hinglish "ka", from creation). If so,
change it to the v0.2.1 English tagline: "V2 — AI design, Version 2. Better
performance, better UI, no AI slop." (Could not verify from here — no GitHub
access in this session.)

## Post-upload verification checklist (browser)

1. `SKILL.md` on GitHub shows `status: "v0.4.0 — scan v2: ... 907 rules ..."` and the frontmatter parses (no YAML error banner).
2. `README.md` shows the public status line and the 89-row theme table.
3. `CHANGELOG.md` has the 0.4.0 entry on top and the 0.2.1 / 0.2.0 / 0.1.0 entries below.
4. `references/detection-rules.md` exists (907 rules) and `references/rules.md` is the pointer.
5. `themes/` has 89 folders; `staging/fixtures/` has the 45 fixtures (the GitHub Actions workflow `v2-check.yml` runs against them).
6. `package.json` version reads `0.4.0`.
7. Repo visibility reads **Public**.
8. Nothing in the uploaded tree still says "private for now", "DRAFT — not on GitHub", or "staging only" (the only intentional "staging" mentions left are the `staging/` working directory itself and its history file `staging/PENDING-CHANGES.md`).

## What did NOT change in this finalize

- No rename: the repo, the command and the skill stay **V2**.
- No new rules, no rule IDs changed, no redesigns, no generator changes.
- No live page touched (`novatrend-demo.pages.dev` untouched — the failed one-shot test record stays as it is).
- Nothing deleted from `staging/`.
- No git / gh / GitHub API calls were made in this session (no credentials on this VM; the push is the browser job).
- Still awaiting Avinash's input (NOT blockers for this push): NovaTrend rebuild (amber serum price, confirm 5 names/prices, testimonials/FAQs/collections copy); Emil 20 skill packages go/no-go (rules text already in, installs still blocked); V2-1124 polarity (grey as wired vs red/amber); CollectUI supplements (navbar.gallery / CTA.gallery / Unsection / SupaHero) and further live passes; the 3 scoring questions (breadcrumbs penalty, Part A identity cap, grade bands).

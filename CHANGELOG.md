# Changelog

## 0.4.0 — 2026-11-30

- Scan v2: the checker runs in two steps. `v2 check` runs the text scan first (code and copy, zero dependencies), then `v2 deep` runs the deep scan in a real browser (rendered layout, hover and focus states, accessibility). Judgment rules (identity, taste) still need the agent plus the full rules file.
- **907 detection rules, 89 themes, 27 vibe entries.** New rules start at **V2-1167**.
- Part T dashboard truth rules (V2-1123–V2-1127) and Part U motion tokens (V2-1128–V2-1137) wired with mechanical checks, fixtures and tests.
- Part V NovaTrend training (V2-1138–V2-1145): `--palette` pins an exact brand colour; `--ecommerce` + `--products` builds a real store (cart, filters, sort, search, wishlist, quick view, live countdown); the first-impressions gate runs on landing pages too; "shopping" vibe added (27 entries); mobile nav on every page; any Hallmark Floor FAIL caps the score at 89, so "ship it" is impossible while a Floor item fails. A product without a price stops the build instead of being invented (V2-142).
- Part W (V2-1146–V2-1159): no silent font default, vibe-driven nav (edge/centered/minimal) and hero (standard/centered/split/editorial), first-scroll motion mandatory with motion following the design, Lenis on every generated page, `--assets` for supplied images (aspect ratio preserved, never replaced by a placeholder), `--reference` so a named design reference leads first (9 references recorded: CoStar, financial-dashboard, Elsie's Dairy, Got Tea, Two26, SKELTCH, AUGE XP, SweetTape, The Digital Third).
- Part X (V2-1160–V2-1166): CollectUI industry-pattern library — landing, hero, navigation, footer and CTA patterns for 17 industries, `--industry` flag, `v2 patterns` lookup, brief-detected industry. Live-browser fill: 179 designs recorded, 37 of 85 industry×part slots filled (SaaS and AI tools complete on all five parts). No hex or font family was published by the source anywhere — palettes stay descriptive, never invented.
- New `v2` command line (`scripts/v2.mjs`, zero dependencies): `v2 check <path|url> [--score] [--report <file.md>]`, `v2 deep <path|url|dir> [--score] [--report <file.md>]`, `v2 vibe <words>`, `v2 color <name|#hex>`, `v2 patterns [--industry <name>]`, `v2 generate <words> --name "..." --headline "..." [--booking] [--combo <id>] [--color <words>] [--palette <hex,hex,hex>] [--assets <assets.json>] [--reference <id>] [--industry <name>] [--ecommerce --products <products.json> --sale-ends <ISO> --announcement "..."]`, `v2 --help`, `v2 --version`. It passes the real script's exit code back. Unknown commands print the help and exit 2.
- New `package.json`: name `v2`, version `0.4.0`, `bin` entry for the `v2` command, Node 18+, MIT, zero runtime dependencies. Playwright and @axe-core/playwright are optional dependencies (deep scan only), so the core `npm install` stays light. Scripts: `check`, `deep`, `test`.
- New `scripts/deep-scan.mjs`: browser-based deep scan with `--score` and `--report <file.md>`, same exit-code contract as the text scan. First run downloads Chromium once (about 150 MB); `V2_CHROME_PATH` points V2 at a system Chrome instead.
- README rewritten for v0.4.0: new Install section (`git clone`, `npm install`, `npx v2 check ./src`, `npx v2 deep ./dist`), free-cost note, Chromium download note, and the `V2_CHROME_PATH` fallback.
- SKILL.md rewritten for v0.4.0: scan v2 flow wired in (text scan first, deep scan second, judgment rules, permission workflow, scoring). Everything from v0.3.0 is kept: themes, font rule, partial application (V2-541), motion rule, the four locked working rules, and the DPDP options-first flow.
- Counts at the 0.4.0 cut (2026-11-26): 89 themes, 685 rules. Part M hallmark rules are V2-753–V2-952; V2-550–V2-749 must never be used. No rule ID changed.
- Scoring formula v1 is unchanged and still a proposal pending the owner's review (see `references/scoring.md`).
- Tests: **140 pass, 0 fail** (134 in `npm test` + 6 first-impressions-gate tests). The clean fixture still scores 100/100 while the slop fixture still scores 0/100.

### Rules added after the 0.4.0 cut (2026-11-26–2026-11-30)

- UX motion principles (Part G2, V2-955–V2-974): 20 rules from the ux-motion principles Avinash supplied, in V2's own words. Two of them now have mechanical checks in `scripts/check.mjs`: linear easing (V2-959) and routine transitions over 500ms (V2-962), with fixtures and tests. The other 18 are agent checks, listed in the deep-scan report's agent-checks section and in `references/scoring.md`.
- Counts then: 89 themes, **715 rules**.
- Free-libraries extraction merged (2026-11-26 ~23:46 IST): 26 rules from Motion Primitives (MIT), Anime.js (MIT), Apache ECharts (Apache-2.0), Watermelon UI (MIT), Kokonut UI (MIT) — Part G3 V2-975–V2-985 (motion libraries), Part M charts V2-986–V2-990 (ECharts), Part F V2-991 (shipped demo copy), Part O V2-992 (runtime for one effect), new Part Q V2-993–V2-1000 (AI chat interfaces). Counts then: 89 themes, **741 rules**. New rules then started at **V2-1001**. No mechanical checks for these 26 (all agent checks; ECharts ones are the most checkable later, only on pages that use ECharts).
- Aceternity UI merged (2026-11-27): 9 rules from the 6th library — Part G3 V2-1001–V2-1007 (stacked glow backgrounds, invisible-until-JS headlines, tilt keyboard path, loop pause, moving gradient border, scroll-held hero, hover-only content), Part M charts V2-1008 (decorative map with no data), Part N Navigation V2-1009 (hiding navbar, JUDGE). Counts then: 89 themes, **750 rules**. New rules then started at **V2-1010**. LICENSE CORRECTION (verified firsthand at ui.aceternity.com/licence): Aceternity is PROPRIETARY, not MIT — end products unlimited, but re-distributing source is prohibited. Its code stays a private working copy in `~/workspace/libs/aceternity-ui/` and NEVER enters the V2 repo; V2 takes rules + references + install commands only.
- Land-book merged (2026-11-27): 4 page-flow rules from the landing-page gallery — new Part M subsection "Landing Page Flow" V2-1010–V2-1013 (outcome headline, value proposition before the feature grid, final CTA section, proof before the final ask). Counts then: 89 themes, **754 rules**. New rules then started at **V2-1014**. All four are agent checks (a gallery has no traffic data, so nothing claims a measured lift).
- NN/g color theory merged (2026-11-27): 6 rules from the Nielsen Norman Group article "Using Color to Enhance Your Design" — Part B V2-1014–V2-1019 (palette over three chromatic colors, no recognizable harmony, one color two meanings, gray button that reads disabled, vibrating complementary pair, cultural meaning assumed without testing). Counts then: 89 themes, **760 rules**. New rules then started at **V2-1020**. Teachings kept in `staging/references/color-theory-nng.md`.
- Spline 3D embeds merged (2026-11-27): 7 rules from Spline — Part O V2-1020–V2-1026 (loading state, WebGL fallback, lazy load, off-screen pause, credit badge [FAIL], one backend, sized embed). Counts then: 89 themes, **767 rules**. New rules then started at **V2-1027**. Wiring proven on our machine (2 scenes rendered, 0 console errors); SKILL.md carries the embed guidance.
- Dashboard truth + motion tokens merged (2026-11-30, §§29–30): Part T V2-1123–V2-1127 (dashboard numbers rendered not fetched, missed state grey not red/amber, demo values labelled, no unpinned pipeline math, every nav item lands somewhere) and Part U V2-1128–V2-1137 (Emil Kowalski motion rules as text: no scale(0), no keyframes on rapid elements, gated hover, 0.97 press, velocity dismissal, one entrance per container, worst-case data, 16px inputs, pinned easing). Counts then: 89 themes, **878 rules**. New rules then started at **V2-1138**.
- NovaTrend gaps trained (2026-11-30, §31): Part V V2-1138–V2-1145 (see the 0.4.0 entry above). Counts then: 89 themes, **886 rules**. New rules then started at **V2-1146**.
- NO-GENERIC + assets fit right + references first (2026-11-30, §32): Part W V2-1146–V2-1159 (see the 0.4.0 entry above). Counts then: 89 themes, **900 rules**. New rules then started at **V2-1160**.
- CollectUI industry patterns (2026-11-30, §33 + live-browser fill): Part X V2-1160–V2-1166 (see the 0.4.0 entry above). Counts final: 89 themes, **907 rules**. New rules start at **V2-1167**.

## 0.2.1 — 2026-11-25

- Tagline fixed to full English in README.md and SKILL.md ("AI design ka Version 2" → "AI design, Version 2").
- `scripts/dpdp-check.mjs`: C1 (children / parental consent) is now conditional — it is skipped as not applicable when the page shows no child-directed signals, instead of wrongly reporting it missing on sites that do not serve children. Checklist C1 row updated to match. The child-signal test reads visible text only (scripts/styles/tags stripped), so React's `children` prop in Next.js flight data no longer false-fires C1. Verified: portfolio + RM dental demo no longer list C1, a child-serving test page without parental-consent wording still does, and a fully-covered test page prints "Everything is OK — All safe."

## 0.2.0 — 2026-11-25

- DPDP checklist added: `references/dpdp-checklist.md` (Act 2023 + Rules 2025, digest-sourced, English only).
- New `scripts/dpdp-check.mjs`: observable website checks, `--list` options, `--area` filter, reports only missing items, "Everything is OK — All safe." when nothing is missing.
- SKILL.md + README.md: trigger words (`checklist`, `guidelines`, `security`, `safe`, also Hinglish "checklist check karo"), options-first flow, only-missing report rule. Repo fully in English.
- Design detection rules: still to be decided.

## 0.1.0 — 2026-11-25

- Private scaffold created to claim the name V2.
- MIT license, README, SKILL.md stub, placeholder `scripts/check.mjs`, empty `references/rules.md`, examples folder.
- Detection rules: not decided yet — to be discussed in detail next.

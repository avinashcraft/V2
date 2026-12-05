# Changelog

## Unreleased

- UX motion principles (Part G2, V2-955–V2-974): 20 rules from the
  ux-motion principles Avinash supplied, in V2's own words. Two of
  them now have mechanical checks in `scripts/check.mjs`: linear easing
  (V2-959) and routine transitions over 500ms (V2-962), with fixtures
  and tests. The other 18 are agent checks, listed in the deep-scan
  report's agent-checks section and in `staging/references/scoring.md`.
- Counts now: 89 themes, **715 rules**. `SKILL.md` counts fixed (they
  still said 685 after the rules were added — that drift is what this
  wiring round fixes: every count lives in the same batch now).
- Free-libraries extraction merged (2026-11-26 ~23:46 IST): 26 rules
  from Motion Primitives (MIT), Anime.js (MIT), Apache ECharts
  (Apache-2.0), Watermelon UI (MIT), Kokonut UI (MIT) — Part G3
  V2-975–V2-985 (motion libraries), Part M charts V2-986–V2-990
  (ECharts), Part F V2-991 (shipped demo copy), Part O V2-992 (runtime
  for one effect), new Part Q V2-993–V2-1000 (AI chat interfaces).
  Counts now: 89 themes, **741 rules**. New rules now start at
  **V2-1001**. No mechanical checks for these 26 (all agent checks;
  ECharts ones are the most checkable later, only on pages that use
  ECharts).
- Aceternity UI merged (2026-11-27): 9 rules from the 6th library —
  Part G3 V2-1001–V2-1007 (stacked glow backgrounds, invisible-until-JS
  headlines, tilt keyboard path, loop pause, moving gradient border,
  scroll-held hero, hover-only content), Part M charts V2-1008
  (decorative map with no data), Part N Navigation V2-1009 (hiding
  navbar, JUDGE). Counts now: 89 themes, **750 rules**. New rules now
  start at **V2-1010**. LICENSE CORRECTION (verified firsthand at
  ui.aceternity.com/licence): Aceternity is PROPRIETARY, not MIT —
  end products unlimited, but re-distributing source is prohibited.
  Its code stays a private working copy in `~/workspace/libs/
  aceternity-ui/` and NEVER enters the V2 repo; V2 takes rules +
  references + install commands only.
- Land-book merged (2026-11-27): 4 page-flow rules from the landing-
  page gallery — new Part M subsection "Landing Page Flow"
  V2-1010–V2-1013 (outcome headline, value proposition before the
  feature grid, final CTA section, proof before the final ask).
  Counts now: 89 themes, **754 rules**. New rules now start at
  **V2-1014**. All four are agent checks (a gallery has no traffic
  data, so nothing claims a measured lift).
- NN/g color theory merged (2026-11-27): 6 rules from the Nielsen
  Norman Group article "Using Color to Enhance Your Design" — Part B
  V2-1014–V2-1019 (palette over three chromatic colors, no
  recognizable harmony, one color two meanings, gray button that
  reads disabled, vibrating complementary pair, cultural meaning
  assumed without testing). Counts now: 89 themes, **760 rules**.
  New rules now start at **V2-1020**. Teachings kept in
  `staging/references/color-theory-nng.md`.
- Spline 3D embeds merged (2026-11-27): 7 rules from Spline — Part O
  V2-1020–V2-1026 (loading state, WebGL fallback, lazy load,
  off-screen pause, credit badge [FAIL], one backend, sized embed).
  Counts now: 89 themes, **767 rules**. New rules now start at
  **V2-1027**. Wiring proven on our machine (2 scenes rendered, 0
  console errors); SKILL.md carries the embed guidance.

## 0.4.0 — 2026-11-26

- Scan v2: the checker now runs in two steps. `v2 check` runs the text
  scan first (code and copy, zero dependencies), then `v2 deep` runs the
  deep scan in a real browser (rendered layout, hover and focus states,
  accessibility). Judgment rules (identity, taste) still need the agent
  plus the full rules file.
- New `v2` command line (`scripts/v2.mjs`, zero dependencies):
  `v2 check <path|url> [--score] [--report <file.md>]`,
  `v2 deep <path|url|dir> [--score] [--report <file.md>]`,
  `v2 --help`, `v2 --version`. It passes the real script's exit code
  back, so `v2 check` behaves exactly like `node scripts/check.mjs`.
  Unknown commands print the help and exit 2.
- New `package.json`: name `v2`, version `0.4.0`, `bin` entry for the
  `v2` command, Node 18+, MIT, zero runtime dependencies. Playwright
  and @axe-core/playwright are optional dependencies (deep scan only),
  so the core `npm install` stays light. Scripts: `check`, `deep`,
  `test`.
- New `scripts/deep-scan.mjs` (built in the same batch): browser-based
  deep scan with `--score` and `--report <file.md>`, same exit-code
  contract as the text scan. First run downloads Chromium once (about
  150 MB); `V2_CHROME_PATH` points V2 at a system Chrome instead.
- README rewritten for v0.4.0: new Install section (`git clone`,
  `npm install`, `npx v2 check ./src`, `npx v2 deep ./dist`), free-cost
  note, Chromium download note, and the `V2_CHROME_PATH` fallback.
- SKILL.md rewritten for v0.4.0: scan v2 flow wired in (text scan first,
  deep scan second, judgment rules, permission workflow, scoring).
  Everything from v0.3.0 is kept: themes, font rule, partial
  application (V2-541), motion rule, the four locked working rules,
  and the DPDP options-first flow.
- Counts unchanged: 89 themes, 685 rules. Part M hallmark rules are
  V2-753–V2-952; V2-550–V2-749 must never be used. No rule ID changed.
- Scoring formula v1 is unchanged and still a proposal pending the
  owner's review (see `staging/references/scoring.md`).
- The 9 checker tests still pass, and the clean fixture still scores
  100/100 while the slop fixture still scores 0/100.

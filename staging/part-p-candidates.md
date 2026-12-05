# Part P candidates — deep scan (v0.4.0)

Status: v0.4.0 — published 2026-11-30. These rules are
candidates proposed by the deep scan (`scripts/deep-scan.mjs`,
v0.4.0). They are NOT in `staging/detection-rules-v1.md` yet. The
coordinator merges them (or rejects them); nothing here is decided
until Avinash locks it.

Why a new part: the deep scan renders the page in real Chromium and
runs axe-core against it. Some rendered failures have no matching V2
rule. Rule IDs start at V2-953 because Part M imported-theme rules end at
V2-952. V2-550–V2-749 must never be used. Max 10 new rules for this
part; only 2 are proposed here. Each rule follows the file format:
`V2-NNN — Check. → Fix. [FAIL|WARN|JUDGE] (source)`.

---

## Part P — Rendered checks (deep scan only)

- **V2-953 — The rendered page fails an axe-core WCAG check that has
  no matching V2 rule (for example duplicate ids, invalid ARIA,
  broken list structure, unnamed frames). → Fix the flagged issue, or
  map it to a V2 rule if one fits. The axe rule id is cited with the
  finding. [FAIL] (axe-core, WCAG 2.2)**
- **V2-954 — A tap target renders under 24x24 CSS px in the browser
  (a button, a non-inline link, or a control with role button). →
  Make the target at least 24px on each side (44px where touch is
  the primary input). Inline text links are excepted, as WCAG
  excepts them. [FAIL] (WCAG 2.2 SC 2.5.8 Target Size Minimum;
  ui-ux-pro-max 44px baseline)**

## Notes for the merge

- V2-953 is a catch-all on purpose: axe-core adds rules over time,
  and V2 should never silently drop a WCAG failure it cannot name.
  If a V2 rule is later written for one of these failures, the
  mapping in `scripts/deep-scan.mjs` (AXE_MAP) moves it off V2-953.
- V2-954: no existing V2 rule numbers a tap-target size. The
  44px baseline is mentioned in the source map of
  `staging/detection-rules-v1.md` ("touch >=44px") but has no
  numbered rule of its own. The 24px bar is the WCAG 2.2 AA
  minimum; 44px stays the recommendation, not the fail line.
- Severity questions for Avinash: V2-054 (body text under 16px) is
  FAIL in `staging/detection-rules-v1.md` but WARN in
  `scripts/check.mjs`. The deep scan follows the rules file (FAIL).
  If he wants WARN, both scripts change together.
- The deep scan deliberately does NOT report V2-010/V2-012 from
  unused CSS rules (a purple gradient in a stylesheet no element
  uses is invisible in the render). That stays the text scanner's
  job in `scripts/check.mjs`.

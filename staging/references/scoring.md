# V2 scoring — formula v1 (LOCKED 2026-12-01)

Status: LOCKED 2026-12-01 by Avinash (his 7 answers, v0.4.0 final).
The script (`scripts/check.mjs`) implements exactly this formula
behind the `--score` flag, so the formula and the script change
together.

Sources: the severity of every rule (FAIL / WARN) is locked in
`staging/detection-rules-v1.md` (Part A identity, Part J V2-300, Part O
V2-191–V2-198, Part N components). The scoring shape borrows from the
source skills without copying their text: theme library (nothing ships with
an open FAIL), impeccable (P0–P3), stop-slop (revise below 35/50),
motionsites (target average 8/10 with no score under 7).

## The formula

Start at **100**.

- Each FAIL: **−5**
- Each WARN: **−2**
- A V2-300 FAIL (code breadcrumbs, the strongest slop signal Avinash
  named): **−15** instead of −5. The 15 replaces the usual 5, it is
  not added on top. (Locked 2026-12-01: −15 total, Avinash's answer 1-A.)
- A Part A identity FAIL (V2-001–V2-007): **−10** instead of −5, and
  **any** Part A FAIL fails the page outright — final score **0**,
  whatever the arithmetic says. Identity is the first test: a page
  with no type voice, spacing system or colour logic of its own is a
  fail, even if every mechanical check passes. (Locked 2026-12-01:
  score 0, Avinash's answer 2-B; the old 49 cap is removed.)
- Floor: **0**. The score never goes below zero.

Worked example (verified 2026-11-26, `staging/fixtures/slop.html`):
21 FAILs including one V2-300, 10 WARNs. 20 × 5 + 1 × 15 + 10 × 2 =
135 points off 100, floored at **0**.

## Grades

| Score | Grade (exact words the script prints) |
| --- | --- |
| 90–100 | V2 Ready — ship it |
| 75–89 | Good — fix the FAILs |
| 50–74 | Needs work |
| 0–49 | Slop — rebuild the identity first |

## What the score is

A **mechanical score**. It counts only what the script checked. Every
score the script prints carries this label:

> Mechanical score — agent checks (identity, taste, live-link hover,
> mobile 375px) can lower it further.

## What the score covers

- Every mechanical rule the script runs: the text/CSS checks
  (V2-010, V2-012, V2-044, V2-047, V2-052, V2-054, V2-070, V2-072,
  V2-074, V2-108, V2-109, V2-111, V2-112, V2-141, V2-142, V2-144,
  V2-151, V2-160, V2-161, V2-200, V2-201, V2-300, V2-013, V2-027, V2-006),
  the dashboard-truth checks (V2-1123–V2-1127), the motion-token
  checks (V2-1128–V2-1137), the store & landing-truth checks
  (V2-1138–V2-1142), the metadata checks (V2-194, V2-195, V2-196, V2-197), the font
  check (V2-192), the form checks (V2-681, button name, link text),
  the local image-weight check (V2-191), and in URL mode the page
  weight check (V2-193), the image checks (V2-678, V2-187) and the
  broken-link audit (V2-LINK).

## What the score does NOT cover

- Identity (Part A, V2-001–V2-007): type voice, spacing system,
  colour logic, the swap test. The script checks V2-006 only as a
  WARN (CSS blur passed off as glass), so the Part A score-0 never
  triggers from the script alone today — the agent applies it.
- Taste: whether the page feels generic.
- Live-link hover: hover and focus states on real links and buttons,
  dead buttons.
- Mobile 375px (V2-198): overflow, clipped CTAs, unreadable text at
  375px. Agent/browser check only, never the script.
- Style-specific checks (Part M) unless the page claims a named style.
- Motion principles (Part G2, V2-955–V2-974): the script checks linear
  easing (V2-959) and long durations (V2-962) only — the rest (squash,
  stagger, arcs, origins, timing feel, interruptible motion) need the
  agent's eye. Part G, V2-161: at most one entrance; headings must not settle.
- UX laws + appeal (Part AA, V2-1182–V2-1185): the script checks the
  primary nav count (V2-1184) and strict tel patterns (V2-1182) only —
  familiar patterns (V2-1183), ungrouped sets elsewhere (V2-1184) and
  appeal as a whole (V2-1185) need the agent's eye.
- Staging + pose to pose (Part AB, V2-1186–V2-1187): no script check
  covers either — which thing is focal, and whether poses were planned,
  need the agent's eye. With these two, all twelve Disney principles
  are named rules.
  Part U (V2-1128–V2-1137) is mechanical except the agent remainders:
  a button with no :active feedback at all (V2-1131), whether an
  animated action is a frequent one (V2-1132), and the worst-case data
  the script cannot see — long names, huge counts, one-letter names
  (V2-1135).
- Dashboard truth (Part T, V2-1123–V2-1127): the script checks the
  mechanical signals — localhost fetch, dash placeholders, unsourced
  workflow numbers, pipeline figures, dead nav anchors. The agent
  still checks scrollspy behaviour (V2-1127) and whether a pipeline
  figure was hardcoded rather than computed (V2-1126).
- the Floor cap (GAP-7, §31): a page failing any Floor item
  with a V2 FAIL rule (V2-010, V2-027, V2-044, V2-047, V2-111,
  V2-142, V2-200, V2-201, V2-1138, V2-1139) cannot score "ship it" —
  the score caps at 89. The NovaTrend page proved the gap: 98/100
  while failing :focus-visible and overflow-x: clip, because no V2
  rule covered them yet.
- Store & landing truth (Part V, V2-1138–V2-1145): the script checks
  V2-1138–V2-1142. V2-1143–V2-1145 are generator rules — the landing
  gate (V2-1143) and the generate tests (V2-1144, V2-1145) check
  them, not the score. The agent still judges whether a bracket is
  a placeholder the user must fill (V2-1141) and whether a section
  set matches the brief (V2-1145).
- Vibe truth + asset fit + references first (Part W, V2-1146–
  V2-1159): the script checks V2-1146, V2-1154, V2-1155, V2-1158,
  V2-1159. V2-1147 is a vibe-map audit (vibe.test.mjs); V2-1148–
  V2-1153, V2-1156 and V2-1157 are generator rules — the landing
  gate (V2-1148–V2-1150) and the generate tests (V2-1148–V2-1159)
  check them, not the score. The agent still judges whether a
  motion recipe suits the design (V2-1150 — motion follows the
- pattern-library industry patterns (Part X, V2-1160–V2-1166): the script
  checks V2-1162 (a named pattern id must exist in the index).
  V2-1160, V2-1161, V2-1163, V2-1164 and V2-1166 are generator
  rules — the generate tests check them; V2-1165 is the `v2
  patterns` command, checked by patterns tests. The agent still
  judges whether a recorded pattern's layout actually suits the
  brief (the recorded patterns are visual-unverified).
  design, never motion for motion's sake) and whether a supplied
  image is cropped right for its slot (V2-1154 — the script checks
  the ratio, not the crop).
- pattern-library patterns application (Part Y, V2-1167–V2-1174): the script
  checks V2-1170 (markers agree with the Patterns line), V2-1171
  (never the wrong industry's pattern) and V2-1172 (no copied example
  data). V2-1167–V2-1169 and V2-1173–V2-1174 are generator rules —
  the generate tests check them, not the score. The agent still
  judges whether a recorded pattern's layout actually suits the
  brief (the recorded patterns are visual-unverified).
- Supplements patterns application (Part Z, V2-1175–V2-1181): the
  same split as Part Y — V2-1170–V2-1172 are script checks (the
  checker reads the merged index, so `supp-` ids are known ids),
  V2-1175–V2-1179 and V2-1180–V2-1181 are generator/registry rules,
  checked by generate + patterns tests. The photo hero's token-
  driven scrim (V2-1177) is a generator choice, not a score input.
- Full page weight: in URL mode V2-193 measures the fetched HTML
  only, not images, fonts or scripts. Full asset weight needs the
  agent.
- CSS background images for V2-191: the script checks `<img>` `src`
  and `srcset` only.

Any of these can lower the score further. A 92 that fails identity is
not a 92 — it is 0 by the Part A rule, and the agent says so
in the report.

## How to run it

```sh
node scripts/check.mjs <file-or-dir|url> --score
node scripts/check.mjs <file-or-dir|url> --score --report <file.md>
```

Exit code is 1 on any FAIL, 0 otherwise (2 when a URL cannot be
fetched at all). The score never changes the exit code.

## Verified examples (2026-11-26)

| Target | FAIL | WARN | Score | Grade |
| --- | --- | --- | --- | --- |
| `staging/fixtures/slop.html` | 21 | 10 | 0/100 | Slop — rebuild the identity first |
| `staging/fixtures/clean.html` | 0 | 0 | 100/100 | V2 Ready — ship it |
| `staging/fixtures/script-noise.html` | 0 | 0 | 100/100 | V2 Ready — ship it |
| `https://uilingo.dev/styles/raycast-com-like/` | 10 | 0 | 40/100 | Slop — rebuild the identity first |

Notes on these numbers:

- The clean and script-noise fixtures score 100: minimal metadata
  (`<title>`, meta description, OG tags) was added to both after the
  V2-194–V2-196 rules landed, so they are clean under formula v1
  again. The script-noise fixture still produces no false positives
  from the JavaScript strings it contains.
- The live Raycast-like page scores 40: 10 FAILs including one
  V2-300 (9 × 5 + 15 = 60 off). The two font-service false positives
  from the first run are gone — the link audit skips preconnect /
  dns-prefetch hints since 2026-11-26. The remaining V2-LINK FAIL
  (a GitHub release tag URL) returns 404 on a real GET as well and
  looks genuinely dead.

## Decided (Avinash, 2026-12-01 — the 7 answers)

- V2-300 is −15 total (answer 1-A), not −20.
- A Part A FAIL fails the page outright — score 0 (answer 2-B). The
  49 cap is removed.
- Grade bands stay 90 / 75 / 50 (answer 3-A).

The remaining notes are unchanged mechanics, not open questions:
- Numbered since 2026-11-26: button with no accessible name is V2-751
  and link with no text is V2-752 (both FAIL, Part N). The broken-link
  check still reports as `V2-LINK` (no numbered rule).
- V2-196 counts per missing tag: a page with neither `og:title` nor
  `og:image` gets two WARNs (−4), not one.
- V2-681 covers `<input>` only. `<textarea>` and `<select>` without
  labels (V2-745 covers textareas) are not checked by the script yet.
- The button check covers `<button>` elements only, not
  `<input type="submit">` without a value.

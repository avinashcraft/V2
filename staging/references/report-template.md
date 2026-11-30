# V2 report template

Status: v0.4.0 — published 2026-11-30. This documents the
report `scripts/check.mjs --report <file.md>` writes, so an agent can
write the same report by hand when the script is not used (for example
after the agent-only checks, or on a page the script cannot fetch).
The structure, the section order and the grade words are the same
either way. Scoring follows `staging/references/scoring.md` (formula
v1, a proposal pending Avinash's review).

Report format follows ponytail-review: every finding needs a concrete
case (rule + where + what), the smallest fix, and a Must / Should
split. Must fix = FAILs (ship-blockers). Should fix = WARNs (fix
unless the brief pins one on purpose and the reason is written down).

## Structure (in this order)

1. **Title + header lines** — `# V2 check report`, then:
   - Target: the file, directory or URL that was checked
   - Date: `YYYY-MM-DD`
   - V2 version: script v0.3.0, detection rules v1
   - Findings: `N FAIL, M WARN`
2. **Score** — `**N/100 — <Grade>**` on its own line, then the label:
   `Mechanical score — agent checks (identity, taste, live-link hover,
   mobile 375px) can lower it further.`
   Grades, exact words: `V2 Ready — ship it` (90–100),
   `Good — fix the FAILs` (75–89), `Needs work` (50–74),
   `Slop — rebuild the identity first` (0–49).
3. **What this means** — one plain-English paragraph for the grade:
   - 90–100: the page passes the mechanical checks V2 can run on its
     own. Fix any WARNs below if they are quick, then run the agent
     checks before shipping.
   - 75–89: close — fix every Must-fix item, then re-run the check.
   - 50–74: real problems — work through Must-fix, then Should-fix;
     do not ship yet.
   - 0–49: reads as slop — rebuild the identity first (type voice,
     spacing system, colour logic, a hero only this product could
     have), then fix the mechanical items and re-run.
   Every paragraph ends with the mechanical-score label: this is a
   mechanical score only, and agent checks can lower it further.
4. **Must fix (FAILs)** — table with columns `Rule | Where | What |
   Fix`. One row per FAIL, in the order the script found them. If
   there are no FAILs, write `None — no FAILs.` instead of a table.
   `What` is the finding in one sentence; `Fix` is the smallest fix,
   starting with a capital letter.
5. **Should fix (WARNs)** — same table, one row per WARN. If there
   are none, write `None.`
6. **What passed** — a bullet list of every mechanical check the
   script ran that produced zero findings, as `Rule — short name`
   (for example `V2-010 — Purple/blue gradients`). Checks that do
   not apply to the run are left out (V2-191 is local-only, V2-193 /
   V2-678 / V2-187 / V2-LINK are URL-mode only). If nothing passed,
   write `No mechanical check passed with zero findings.`
7. **Agent checks still to do** — always these five:
   - Identity (Part A, V2-001–V2-007): type voice, spacing system,
     colour logic, or one of the four AI clusters?
   - Taste: does it feel generic — headline, hero visual, section
     order?
   - Live-link hover: hover and focus states on real links and
     buttons; dead buttons.
   - Mobile 375px (V2-198): overflow, clipped CTAs, unreadable text
     at 375px.
   - Style-specific checks (Part M) if the page claims a named style.
8. **Next steps** — exactly three, in this order:
   1. Fix every Must-fix item, then re-run
      `node scripts/check.mjs <target> --score` until there are
      0 FAILs.
   2. Fix the Should-fix items, or write down why the brief pins any
      of them on purpose.
   3. Run the agent checks listed above — they can lower the score
      further — and only then ship.

## Short example

Based on a real run (`staging/fixtures/clean.html`, 2026-11-25:
1 FAIL, 3 WARN, 89/100). The full generated report for that run is
the reference for the exact wording; this is the shape, shortened.

```markdown
# V2 check report

- Target: staging/fixtures/clean.html
- Date: 2026-11-25
- V2 version: script v0.3.0, detection rules v1
- Findings: 1 FAIL, 3 WARN

## Score

**89/100 — Good — fix the FAILs**

Mechanical score — agent checks (identity, taste, live-link hover,
mobile 375px) can lower it further.

## What this means

This page is close. Fix every Must-fix item below, then run the check
again. The WARNs left are worth fixing too, unless the brief pins one
of them on purpose and the reason is written down. This is a
mechanical score only — agent checks (identity, taste, live-link
hover, mobile 375px) can lower it further.

## Must fix (FAILs)

| Rule | Where | What | Fix |
| --- | --- | --- | --- |
| V2-194 | staging/fixtures/clean.html | No <title> or an empty title | Add one descriptive title. |

## Should fix (WARNs)

| Rule | Where | What | Fix |
| --- | --- | --- | --- |
| V2-195 | staging/fixtures/clean.html | No meta description | Add one description under 160 characters. |
| V2-196 | staging/fixtures/clean.html | No og:title tag | Add Open Graph tags (og:title, og:image). |
| V2-196 | staging/fixtures/clean.html | No og:image tag | Add Open Graph tags (og:title, og:image). |

## What passed

- V2-010 — Purple/blue gradients
- V2-141 — Hype words
- V2-300 — Code breadcrumbs
- ... (every other mechanical check with zero findings)

## Agent checks still to do

- Identity (Part A, V2-001–V2-007): does the page have a type voice,
  a spacing system and a colour logic of its own, or does it fall
  into one of the four AI clusters?
- Taste: does it feel generic — headline, hero visual, section order?
- Live-link hover: hover and focus states on real links and buttons;
  dead buttons.
- Mobile 375px (V2-198): overflow, clipped CTAs, unreadable text at
  375px.
- Style-specific checks (Part M) if the page claims a named style.

## Next steps

1. Fix every Must-fix item above, then re-run
   `node scripts/check.mjs staging/fixtures/clean.html --score`
   until there are 0 FAILs.
2. Fix the Should-fix items, or write down why the brief pins any of
   them on purpose.
3. Run the agent checks listed above — they can lower the score
   further — and only then ship.
```

## Writing the report by hand

When the script cannot produce the report, write the same sections in
the same order and count the score the same way (start at 100, FAIL
−5, WARN −2, V2-300 FAIL −15, Part A FAIL −10 with a cap at 49,
floor 0 — see `staging/references/scoring.md`). State in the header
what the script did not cover, and put anything the agent could not
verify under "Agent checks still to do" instead of under "What
passed". Never list a check as passed that was not actually run.

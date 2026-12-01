---
name: v2
description: "Check a design or a website — copy, layout, colour, type, motion, live links — and turn it into its Version 2: better performance, better UI, AI slop removed. Also runs a DPDP checklist, guidelines, security or safe check on a website when the user asks for a checklist, guidelines, security or safe check. Use when the user asks to check, audit or unslop a design, a page or a link, or says checklist, guidelines, security or safe."
license: MIT
metadata:
  author: Avinash Chawre
  repo: https://github.com/avinashcraft/V2
  status: "v0.4.0 — scan v2: text scan plus deep scan, 89 themes, 928 rules, scoring formula v1 (locked 2026-12-01)"
---

# V2

V2 — AI design, Version 2. Better performance, better UI, no AI slop.

All files in this repo are in English. A user may trigger V2 in Hinglish
(for example, by saying "checklist check karo") — V2 understands the
trigger and answers in English.

## Status

Scan v2 (v0.4.0). The checker runs in two steps: a text scan first, a
deep scan second. The repo holds 89 reference styles and 928 detection
rules. Scoring follows formula v1, locked 2026-12-01 by the owner —
see `references/scoring.md`.

## How V2 writes

V2 holds its own copy to one rule: write like a person, not like a
template. Plain words, short sentences mixed with longer ones,
contractions where they sound natural. No corporate buzzwords, no
throat-clearing openers, no em-dash spam, no hype words. Words like
delve, unlock, seamless, and elevate don't belong here. If a sentence
sounds like it came from a template, rewrite it. That rule covers every
line of repo copy: the README, descriptions, docs, CONTRIBUTING,
llms.txt, issue and PR templates, and report wording. The checker flags
that kind of copy in other people's pages, so V2 holds itself to the
same bar.

## What V2 covers

1. **Text** — copy slop signals.
2. **Design** — glow, gradients, spacing, typography, colour, icons, layout.
3. **Live link** — URL up or not, broken links/images, dead buttons,
   hover/focus/transition states.
4. **Fix** — exact values for colour, type and layout, not just a guide.
5. **DPDP check** — India's DPDP Act 2023 + Rules 2025 checklist on a
   website. See [references/dpdp-checklist.md](references/dpdp-checklist.md).
6. **Booking flow** — the form, the calendar, the confirmation, the
   reminder and the way out (Part S, V2-1030–V2-1037): the flow coaches
   and clinics get paid for.
7. **Colour lookup** — name a colour (or a hex) and V2 lists the
   combos that use it, exact as printed (V2-1064). See
   [references/color-combos.md](references/color-combos.md).
8. **Dashboard truth + motion tokens** — dashboard numbers rendered,
   not fetched (Part T, V2-1123–V2-1127), and exact motion tokens
   (Part U, V2-1128–V2-1137): no scale(0), no keyframes on rapid
   elements, gated hover, 0.97 press, velocity dismissal, one
   entrance per container, worst-case data, 16px inputs, pinned
   easing.

## Scan v2 — the flow

Every check runs in this order. Never skip step 1, and never present a
deep-scan result as if the text scan ran too.

### Step 1 — Text scan first

```
npx v2 check <file-or-dir|url>
npx v2 check <file-or-dir|url> --score
npx v2 check <file-or-dir|url> --score --report <file.md>
```

`v2 check` runs `scripts/check.mjs`: a zero-dependency Node script
that runs the mechanical rules on local files, a directory, or a live
URL (fetch plus broken-link audit). It exits 1 on any FAIL, 0 when
nothing fails, 2 when a URL cannot be fetched at all.

What it checks: the mechanical rules the script can verify — slop copy,
purple/blue gradients, glow shadows, emoji used as icons, made-up stats,
`transition: all`, `100vw` widths, hero sized in vh, CSS blur passed
off as glass, pill badges above the headline, buttons with no accessible
name, links with no text, and the other mechanical checks listed in the
script. `--score` prints the V2 score and grade. `--report <file.md>`
writes the findings to a Markdown report.

The text scan cannot see the rendered page. A page can pass every
mechanical check and still look wrong in a browser. That is what step 2
is for.

### Step 2 — Deep scan second

```
npx v2 deep <path|url|dir>
npx v2 deep <path|url|dir> --score
npx v2 deep <path|url|dir> --score --report <file.md>
```

`v2 deep` runs `scripts/deep-scan.mjs`. It opens the target in a real
browser and checks what the text scan cannot see: the rendered layout,
hover and focus states, and accessibility. It needs Playwright, which
ships as an optional dependency — the core `npm install` stays light.
The first deep run downloads Chromium once (about 150 MB). If the user
already has Chrome installed, set `V2_CHROME_PATH` to its path and V2
uses that Chrome instead, with no download.

Run the deep scan on the built site (`./dist`) or a live URL, not on
raw source. If `scripts/deep-scan.mjs` is missing, `v2 deep` says so
plainly and exits 2 — it never pretends the deep scan ran.

### 3D embeds (Spline)

A Spline embed starts from a published `.splinecode` scene URL, never
from a community page URL — a community scene has no `.splinecode`
URL, so remix it in Spline and publish first. Self-hosting means the
runtime via npm plus `wasmPath` pointed at the local build dir; the
wasm loads from Spline's CDN by default. `file://` does not work — the
page needs a real server. The "Made with Spline" credit badge stays
visible (V2-1024: hiding it is a licence breach). Embed checks are
Part O V2-1020–V2-1026.

### Step 3 — Judgment rules (agent only)

Judgment rules (identity, taste, "does it feel generic") are NOT run by
either script. They need the agent plus the full rules file:
`references/detection-rules.md` (928 rules). After both scans, read the
findings against the judgment rules and flag what the scripts could not
decide. A page with no type voice, no spacing system, and no colour
logic of its own fails V2 on identity even if every mechanical check
passes.

## Scoring

Formula v1 (locked 2026-12-01 — see
`references/scoring.md`): start at 100. Each FAIL costs 5, each
WARN costs 2. A V2-300 FAIL (code breadcrumbs) costs 15 instead of 5.
Any Part A identity FAIL fails the page outright (score 0).
A Part A identity FAIL (V2-001–V2-007) costs 10 instead of 5, and any
Part A FAIL caps the final score at 49. Floor 0.

| Score | Grade | Meaning |
|------:|-------|---------|
| 90–100 | V2 Ready — ship it | The design is ready. |
| 75–89 | Good — fix the FAILs | Good, with FAILs still to fix. |
| 50–74 | Needs work | Real work left before it ships. |
| 0–49 | Slop — rebuild the identity first | No strong identity of its own; rebuild the identity before polishing details. |

Per-rule severity is locked (FAIL / WARN / JUDGE). Every score the
script prints is a mechanical score only: it counts what the script
checked. Agent checks (identity, taste, live-link hover, mobile 375px)
can lower it further. Never present a mechanical score as a full
verdict.

## How V2 works

Four rules, locked:

1. **Patch, not rewrite** — edit only the changed parts (tokens, hero,
   motion) of the existing code. Never rewrite the whole page.
2. **Theme = look, not content** — never change the content, count, or
   order. Apply only the theme's look. If a section has no recipe in
   the theme, build it from the theme's tokens in the same voice.
3. **Remove or replace AI slop** — any content or font that reads as AI
   slop gets removed or replaced. The slop list is
   `references/detection-rules.md`.
4. **Scan first, then permission per change** — scan the site or code,
   report what is missing, broken, or slop, then ask permission before
   each change and apply changes one by one. No change without
   permission. If the user says "do them all", batch-apply.

## Themes

When the user names a style ("red style me bana do"), load
`themes/<slug>/<slug>.md` and use its tokens exactly — colours, fonts,
hero, sections, buttons, motion. Never guess values the theme does not
declare. A named style is never answered with a generic look (V2-540).

**Partial application (V2-541).** A theme is a kit of separable parts,
not an all-or-nothing skin. If the user asks for one piece only (only
the hover, only the scroll, only the motion) on one button or one
section, supply only that piece, in the theme's own tokens. Never force
the whole theme and never refuse.

**Fonts:** if a theme's font is paid (see `references/fonts.md`), tell
the user first that it is not free, name the free alternative, and use
the free alternative. Never swap silently.

**Motion:** a theme's `motion:` field names its scroll library (GSAP
ScrollTrigger and/or Lenis) — see `references/motion.md`. State the
source in the reply.

**Apply a theme:** `node scripts/apply-theme.mjs <slug>` writes the
theme's tokens as CSS plus a starter page. It never bundles libraries.

## Vibe map — a vibe word to a theme and a palette

When the user gives a vibe, a mood, an industry or a feeling for the
look ("hardcore gym", "calm wellness", "premium SaaS"), look it up in
`references/vibe-map.md` first — or run `v2 vibe <words>`, which reads
the machine-readable twin (`references/vibe-map.json`) and prints the
match. If an entry matches, use its theme and palette exactly
(V2-1027, V2-1028). If nothing matches, use the nearest entry, say
which one and why, and add the missing vibe to the map's Requested
vibes list (V2-1029). Never invent a palette for a vibe the map
already covers, and never guess a hex value a theme leaves TBD.

## Colour lookup — a colour name to the combos that use it

When the user names a colour — a main colour, a primary colour, or
something related ("jet black", "dark", "neon lime") — look it up
with `v2 color <words>`, which reads the machine-readable twin
(`references/color-combos.json`) and prints the matching combos:
the 61 screenshot combos (C-01..C-61) and the 3 locked 2-colour
combos (LC-1..LC-3). A colour named in full, or a token in a 60%
slot, scores a match; the top 5 print by default, `--all` prints
every match. An exact hex ("#080808", with or without the #) lists
every combo containing it. "Dark" also finds the black family
(black, charcoal, graphite, midnight, obsidian, ink, jet); "neon"
finds the loud brights; "pastel" finds the soft ones. Colours are
matched exactly as Avinash printed them (V2-1064) — never
re-decided. A combo with a missing colour is still listed, flagged
(C-31's 30% is UNCERTAIN, C-05's 10% is an effect with no hex) —
never filled in by guessing.

To use a combo in a page: `v2 generate <vibe> --combo <id>` swaps
the palette for that combo's (theme, structure, og tags and fonts
stay from the vibe entry); `v2 generate <vibe> --color <words>`
looks the colour up and takes the top match. A combo with a missing
colour, or a two-colour combo with no 10% accent, cannot be a page
palette — the command says so and exits instead of guessing.

## Generate — a vibe and a brief to a real page

`v2 generate <words> --name "..." --headline "..." [--subhead "..."]
[--cta "..."] [--out <file.html>] [--booking]` writes a complete
static landing page: header, hero, value proposition, features,
proof, CTA section, footer — the section order the Land-book flow
rules ask for (V2-1010–V2-1013). It uses the matched vibe-map
entry's theme, palette and fonts, so the page starts from V2 tokens
instead of a builder's defaults. A clinic or coach vibe, or
`--booking`, adds a booking section built to the Part S rules (form
with labels, confirmation state, cancel and reschedule, timezone
line). Copy is the user's words where given and clearly-marked
placeholders where not — never invent metrics, testimonials or
client names (V2-142). After writing, it runs `v2 check` on the
page and prints the score; if the page fails its own check, the
command exits 1. The page is a scaffold to fill in, not a finished
page: the booking form shows a confirmation in the browser, but
real slot locking, reminders and payments need a backend — that is
the tool phase, not the repo.

### Generate a dashboard — a vibe and a data file to a real dashboard

`v2 generate <words> --dashboard --data <data.json> --out <dir>
[--consult-value 397] [--site-url <origin>]` builds a dashboard instead of a landing
page: sticky header with working nav (scroll + scrollspy + scroll
progress), compact hero, KPI cards with count-up, a funnel beside
hand-built SVG charts, a leads table, workflow health with an
audit-trail list, settings and a footer. It uses the matched vibe-map
entry's theme tokens verbatim (read from the theme file, not
re-typed — the font vars are merged into that one `:root` block, never
a second one), the data file's numbers baked into the HTML as the
no-JS fallback, the theme's fonts vendored as local woff2 (curl; if
the download fails the page falls back to a Google Fonts link and says
so), and a favicon + absolute og:image when `--site-url` is passed.
The data file must hold `{ leads: [...], metrics: { total, booked,
showed, funnel, priorityDist, serviceDist }, generatedAt }`; a
`pipeline` field in it is stripped before embedding and never shown,
and the 4th KPI is the free consultation value (booked x
`--consult-value`, default $397). After writing, it runs `v2 check`
on the page and then the first-impressions gate (below); if either
fails, the command exits 1. The dashboard has a real data-loading
path, not a baked-only page: the page fetches `assets/data.json`
(same-origin static fetch) at runtime, shows skeleton placeholders
matching the content shapes while it loads, then re-renders from the
fetched data. The baked HTML is the no-JS fallback and the
fetch-failure fallback (an error line appears and the baked snapshot
stays on screen). Refresh genuinely re-reads and re-renders, with a
check-draw success signal; auto-refresh does the same every 30
seconds. The funnel is one sequence in a single hue (the fills drain
from full accent to a whisper via `color-mix`, no second hue). The
charts are hand-built SVG from the theme tokens — a donut with a
centre total and a values list, service bars with labels and values in
the markup — so they render with JS off and no chart library ships.
The layout runs on one shared system, not one grid per section:
`--wrap-max` 1200px, `--gutter` 24px (16px ≤640px), spacing
`--space-1…6` (4/8/12/16/20/24px), `--space-section` 40px on every
section (no exceptions — inner grids carry zero vertical padding),
`--gap-grid`/`--gap-pair` 20px, `--gap-in` 16px inside a component,
`--card-pad` 24px, one text measure `--measure` 680px, and the pair
ratio `--col-pair` 7fr/5fr (the 12-col split 7/12 + 5/12, one column
≤900px). Paired columns stretch only where the shorter column's
content earns the height (the funnel pair: bands flex to fill); the
health pair aligns by tops and is never stretched — equal heights are
never bought with empty space (§28). The
funnel is one panel with six rows joined by a hairline (a funnel is a
sequence, not six boxes); workflow health is one status panel (a 3-up
stat strip with dividers, the data feed as a status line) beside an
audit-trail timeline, not four cards. Motion is built in, not bolted
on: Lenis smooth scroll (MIT 1.3.29, vendored into `assets/`, with a
native scroll fallback if the file is missing — the page says so);
one load entrance, hero lines + KPI cards in a single 350ms cascade
(stagger 40ms steps, 0/40/80/120 — V2-957); NO settle on any
below-fold section (V2-161, reworded 2026-11-29: a heading that fades
is still a section fading — below-fold motion is the content itself:
funnel fills draw when the funnel crosses the viewport centre, charts draw at threshold 0.5,
numbers count up, detail rows open, the audit list's newest item gets
a one-time 200ms tint flash on re-render only); the KPI cascade replays
after data load only if the first play never ran, so it never animates
twice; a sticky header that gains a shadow on scroll; a scroll
progress bar; a brand block in the header (32×32 "R" mark + name +
"Demo dashboard" sub-line), nav links with inline SVG icons (line
icons in the theme's language, `currentColor`, no emoji — V2-111),
the active link a 14% accent tint + 2px indicator bar (not a filled
green pill — Refresh is the single filled-green element, 44px), the
"Checked just now" status in the bar where refresh lives, and a
scrolling nav row on mobile (48px brand row + 44px nav row) that keeps
the active link in view with an edge fade.
Content is visible by default and with JS off (V2-166); reduced motion
turns all of it off, Lenis included. The window-light pane is gone:
dose's `--light` differs from the paper by ~1.8% lightness, so a
faithful drift is invisible at any opacity (verified mid-crossing in
real Chromium) — the decoration was removed, not faked. Dashboard
detection rules (Part T, V2-1123–V2-1127) and motion tokens (Part U,
V2-1128–V2-1137) were wired in §29 and §30; store & landing truth
(Part V, V2-1138–V2-1145) was wired in §31; vibe truth + asset fit +
references first (Part W, V2-1146–V2-1159) was wired in §32; CollectUI
industry patterns (Part X, V2-1160–V2-1166) were wired in §33;
CollectUI patterns applied (Part Y, V2-1167–V2-1174) were wired in
§34; Supplements patterns applied (Part Z, V2-1175–V2-1181) were wired
in §36; UX laws + appeal (Part AA, V2-1182–V2-1185) were wired in
§37; counts are 926, new rules start at V2-1186; staging + pose to
pose (Part AB, V2-1186–V2-1187) were wired in §38; counts are 928,
new rules start at V2-1188.

## Design workflow — sitemap to final check (Avinash, 2026-11-29)

His words, locked as a standing workflow rule: the repo must have
steps like a professional web designer/developer designs — first
sitemap, then full structure, then colour, then fonts, then animation,
everything balanced, and at the end check every single thing; stay up
to date, never apply old designs or old thinking; the latest resources
given must actually be used; and keeping the wiring right is Enma's
job. The order is: (1) Sitemap — pages/sections + what each does;
(2) Structure — layout, grid, hierarchy; (3) Colour — palette from
the theme/combo, exact values; (4) Typography — fonts, scale,
hierarchy; (5) Animation — entrance, scroll, state changes per
ux-motion; (6) Balance pass — spacing, rhythm, equal heights only where content
earns them, contrast; (7) Final check — every item verified (the first-impressions
gate + `v2 check` + deep-scan + real-browser scroll-through). The
generator follows this order — `v2 generate --dashboard` prints the
seven steps as its plan (sitemap → structure → colour → typography →
animation → balance → final check) before it builds — and a build that
skips a step is not done. Freshness: the plan step consults the newest
installed skills/references instead of cached habits — the generator
reads `~/workspace/SKILLS-MAP.md` at build time (its update date) and
counts `~/workspace/custom-skills/` on disk, and prints both in the
plan output and the generated page's header comment. What it does and
does not do, honestly: it reads the map's date + the on-disk skill
count (a real lookup, not a cached number); it does NOT parse the map
into per-step skill choices — that judgment stays with the agent. If
the map is missing, the plan says so and does not fake a lookup. Old
thinking does not get applied: a step whose reference changed since
the last build is re-read from the reference, never from memory.

## First-impressions gate — every generated page must pass before it ships

`scripts/first-impressions-gate.mjs` runs inside `v2 generate` after
`v2 check` (landing and dashboard pages alike — the gate reads the
generated HTML). Six named items: (1) nav has icons; (2) a
loading/entrance state exists; (3) scroll behaviour is smooth with
reveals; (4) motion follows the ux-motion plan; (5) no blank first
paint; (6) content visible without JS. Items 1, 2, 3, 5 and 6 are
FAIL — any of them failing fails the build. Item 4 is WARN — the
mechanical check only confirms the 350ms entrance, the one curve and
no `transition: all`; whether the motion actually follows the plan
still needs a human eye, so it prints a named warning and lets the
build through. The gate prints one line per item plus a `6/6` score.
It is unit-tested on its own (a page with its nav icons stripped fails
on that item). Avinash's standing rule behind it, in his words:
references are for APPLYING, not storing — "chije rakhi na reh jaye,
use bhi ho". And the rule behind the whole round: gaps get FIXED, not
just named — if a resource is ever missing for a fix, ask Avinash for
it.

## Detection rules — 928 rules

`references/detection-rules.md` holds **928 rules**, each in the form:

`V2-000 — Check. → Fix. [FAIL|WARN|JUDGE] (source)`

- **FAIL** — the page or design is slop until fixed. Ship-blocker.
- **WARN** — flag it; fix unless the brief pins it on purpose and the
  reason is written down.
- **JUDGE** — needs a human eye or the brief; V2 flags it with the
  question to ask, never auto-fails it.

Rule ID ranges: Part M hallmark rules are V2-753–V2-952.
**V2-550–V2-749 must never be used** — that range collides with Part N
(V2-600–V2-752) and holds no rules. Never invent a rule ID, and never
change one.

## DPDP check — trigger words

Run the DPDP check when the user says any of these:

`checklist`, `guidelines`, `security`, `safe`
(also works when the user says `checklist check karo` in Hinglish)

### Step 1 — Put the options in front of the user

Do not run the whole list silently. First show these options and let the
user choose what to apply to their website:

- **All** — the full checklist
- **Notice & Consent** — A1–A5
- **Withdrawal & Rights** — B1–B4
- **Children** — C1–C3
- **Security & Breach** — D1–D4
- **Retention & Erasure** — E1–E2
- **Contact & Grievance** — F1–F2
- **SDF extras** — G1–G3 (only if the site is a Significant Data Fiduciary)
- **Cross-border & Consent Manager** — H1–H2

Check only what the user picked. It is their choice which items go on
their website.

### Step 2 — Check, then report only what is missing

- Run the checks for the picked areas. Observable items are checked on
  the live website (`scripts/dpdp-check.mjs`). Self-declare items cannot
  be verified from outside — ask the owner to confirm them.
- Report **only the items that are missing or failing**. Do not list
  items that already pass.
- If nothing is missing in the picked areas, say:
  **"Everything is OK — All safe."**
- If observable items pass but self-declare items are unconfirmed, say:
  **"All observable checks passed — everything visible is OK. [N] backend
  items still need owner confirmation before a full 'All safe'."**

## Run it

```
npx v2 check <url-or-path> [--score] [--report <file.md>]
npx v2 deep <url-or-path> [--score] [--report <file.md>]
npx v2 vibe <words> [--json]
npx v2 color <name|#hex> [--json] [--all]
npx v2 generate <words> --name "..." --headline "..." [--out <file.html>] [--booking] [--combo <id>] [--color <words>]
npx v2 generate <words> --dashboard --data <data.json> --out <dir> [--consult-value 397]
node scripts/apply-theme.mjs <slug>
node scripts/dpdp-check.mjs <url> [--list] [--area A|B|C|F]
```

See [references/detection-rules.md](references/detection-rules.md) for
the 928 detection rules,
[references/scoring.md](references/scoring.md) for the locked scoring formula,
and [references/dpdp-checklist.md](references/dpdp-checklist.md) for the
full DPDP checklist.

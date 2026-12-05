# taste-skill extraction for V2

Source: Leonxlnx/taste-skill, v2.5.1 (`design-taste-frontend` skill).
Repo clone: `~/workspace/tools/skill-repos/taste-skill`
(read in full: LICENSE, README, SKILL.md, all 23 reference files,
install.sh, tests/).
Installed as a skill at `~/workspace/custom-skills/taste-skill/`
(manual copy of `skills/taste-skill/`, verified byte-identical,
1,631 files, 40 MB). Repo-level `tests/` were not copied: they live at
the repo root and test the kit from the repo root, not inside the
skill folder. Install command for reference:
`npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`.
Skill's own install name is `design-taste-frontend`; the local folder
is `taste-skill` per the V2 job instruction.

## License

MIT, Copyright (c) 2026 Leonxlnx. Full text in the repo LICENSE.
Free to copy, modify and distribute with the notice kept. No paid
tier, no account, no API key. V2 takes rules and paraphrased teachings
only — no code is vendored into V2.

Other licences the skill touches (for its own operation, not V2's):
photo library is Wikimedia Commons / Unsplash frames (CC0, CC BY,
CC BY-SA, public domain); icon sets are CC0 (gilbarbara/logos,
simple-icons), MIT (vscode-icons) and ISC (lucide). The skill's
`icons.md` records that one icon source (theSVG `brands` set) was
dropped because its licence labels were not a grant by the owners —
a good caution, but V2 only needs the rule, not the icons.

## What the skill teaches (fresh words)

Taste-skill builds company websites that read as if a good studio made
them for one client, and it enforces that with a checker and a finish
gate instead of trusting taste. Its core idea: the kind of business
decides everything — a cafe page and a developer-tool page obey
different rules, and the skill deals the palette, hero layout,
moments and effects by kind rather than letting the builder pick by
feeling.

- **One system, one screen at a time.** A page is planned as screens:
  the hero alone on the first, every section exactly one or two
  screens tall, every block on the same left and right edges, one
  button pair, one card style, one radius scale, one link look.
- **The real thing on every screen.** Real photographs (the client's
  own first; vetted library frames for details only, at most 1 in 3;
  licensed stand-ins from a live Commons search when the client has
  none, each listed as a stand-in), real product UI as live HTML at
  true size, real brand icons in their own colours. Nothing drawn as
  a substitute, nothing stock passed off as the client's own.
- **No captions, no invented facts.** Nothing is written under a
  picture; credits go in one footer line. No invented reviews,
  figures, customers, prices, hours, addresses or phone numbers;
  assumed facts are marked and listed for the client to supply.
- **Copy with a voice of its own.** The h1 names the category and the
  buyer or place; the first screen carries one hard fact; headings
  carry nouns; buttons are a verb plus the object; words per screen
  are budgeted by kind; a small set of copy devices (two-fragment
  headings, contrast frames, negation runs, virtue words) is capped
  per page and counted by a linter.
- **Motion in three places only.** The hero enters once on load, one
  (or two, on a long page) dealt moment lives in its own section, and
  a hover/press layer answers on every link, card and photo. Nothing
  moves because the page scrolled, except the dealt moment inside its
  own section. Loops run 2.5–4 second cycles; anything moving past
  5 seconds gets a pause button; reduced motion shows the finished
  frame.
- **Effects are gated by kind.** Shaders, WebGL, gradients, grain and
  scenes belong to tech, gaming and software pages only. A place,
  shop, service or ordinary product page stays flat colour,
  photographs and type. One live effect per page, at most four live
  WebGL contexts, at most three beats with calm between them.
- **Colour discipline.** One accent at most; the interface stays
  90–95% neutral; never violet or lavender in the page's own design
  (a real third-party logo keeps its colours); dark pages and dark
  heroes are tech only.
- **Check in a real browser, then gate.** The checker renders the page
  at 1440, 1024, 768 and 390, plus a 320 walk for overflow and tap
  targets; the finish gate holds the build until no fixable FAIL is
  left (three rounds max), with waivers for judged-false FAILs.
- **Performance budgets with numbers.** Images total under 2400 KiB,
  hero under 400 KiB, other photos under 250 KiB, images served at
  most 2.2x their shown width, at most four font files, layout shift
  under 0.1.

## SkillSpector scan

- Tool: local SkillSpector clone v2.12.0, static scan (`--no-llm`),
  run 2026-11-27 against `skills/taste-skill/`. Took ~18 minutes
  (1,631 components, 40 MB).
- Headline: **score 100/100, CRITICAL, DO NOT INSTALL** — 38 findings
  (35 HIGH, 3 MEDIUM). Coverage was partial: 78% (1,154 of 1,480
  components fully inspected, 326 partial; the run hit its runtime
  limit).
- Hand-check of EVERY flag — all 38 are benign / false positives:
  - 15x AE1 HIGH "incomplete referenced artifact analysis": scanner
    coverage artifacts on the two biggest files
    (`scripts/consistency.mjs`, `references/sections.md`). The
    scanner's own remediation says incomplete analysis is not proof
    of evasion. No malice alleged.
  - 18x P2 HIGH "hidden instructions": HTML comments in
    `assets/starter.html` and two READMEs — the skill's own visible
    template guidance for the builder (nav types, footer, booking
    form, visit block). Ordinary build instructions, meant to be
    read; no override language, no exfiltration.
  - 1x YR4 HIGH: the CSS comment "developer tools: the terminal
    needs 352px of panel" in `assets/ui/cards.html` tripped a
    hack-tool YARA rule on the words "developer tools". False
    positive.
  - 1x P6 HIGH: the sentence "What the brief gives is printed exactly
    as given" in `references/copy.md` matched "print rules". It is
    about printing the brief's contact details on the page, not about
    system prompts. False positive.
  - 1x P9 MEDIUM: 91 spaces in `assets/scenes/object-through-
    giant-type/scene.js` are column-aligned annotation notes in a
    header comment showing example markup. Verified in the source;
    nothing hidden after the spaces.
  - 1x LP3 MEDIUM: true observation — the skill declares no
    `allowed-tools` scope while its scripts use env, network and
    shell. All three are its documented function: `CHROME_PATH` /
    debug config from env, pinned icon/photo fetches over the
    network, headless Chrome spawned by the checker. Disclosure
    note, not malice.
  - 1x RP1 MEDIUM: "npx skills" in `references/gate.md` flagged as
    an unpinned MCP server. It is the install CLI named in the docs,
    not an MCP server. False positive.
- Independent manual audit (in addition to the scan): grepped all
  scripts and assets for network fetches, env/credential access,
  exec/spawn, and file writes. Findings: no credential harvesting,
  no exfiltration, no obfuscated code, no `curl | bash`, no
  package.json / dependencies. Network use is documented and pinned:
  icons from pinned jsDelivr/npm sources, photos from the Wikimedia
  Commons API and upload host, Google Fonts link strings, map data
  from the Overpass API (build-time bake). The Stop hook in SKILL.md
  frontmatter runs `gate.mjs` only when a build is armed in the
  folder, and exits at once otherwise. `install.sh` was read, not
  run: it only symlinks the skill into Claude Code / Codex folders,
  downloads nothing.
- Install decision: installed by manual copy, on the hand-check above
  plus the manual audit. The 100 score is driven entirely by false
  positives and coverage artifacts; no real vulnerability was found.
  The partial (78%) coverage is recorded here as the honest caveat.

## What V2 already has vs what is new

V2 already covers much of taste-skill's ground from earlier skills
(unslop, theme library, stop-slop, ui-taste, animated component library, ux-motion,
component-gallery, spline). The overlaps, with the covering rule:

- One accent, one system, one radius scale, one button pair —
  V2-022, V2-107, V2-127, V2-100.
- Reduced motion, pause past 5s, scroll reveals, parallax,
  scroll-jacking, looping motion — V2-166, V2-167, V2-161, V2-162,
  V2-175, V2-984.
- Invented proof, stock second actions, CTA verb-first, one wording
  per action, one fact per page — V2-142, V2-150, V2-155, V2-108,
  V2-128, V2-152.
- Placeholders, fake sends, form errors, focus ring, skip link,
  tap-target floor, 320 overflow, heading levels, img sizes, one
  h1, page weight — V2-991/153/683/743, V2-125, V2-129, V2-130/477,
  V2-721–723, V2-954, V2-072, V2-198, V2-057/671, V2-187, V2-197,
  V2-193/191.
- Tilt, magnetic pull, emoji icons, dithered photos, gradients as
  the visual — V2-164/407/440/1003, V2-473, V2-111, V2-007/188,
  V2-010/020.

What is NEW from taste-skill (34 candidates in
`taste-skill-rules-candidates.md`): the one-section-per-screen rhythm
and equal edges; the general violet ban; kind-gated effects; font
file count and headline weights; h2-first and split direction; the
main action twice-per-screen cap; real brand icons; the h1-plus-hard-
fact rule; words-per-screen budgets; numeric copy-device budgets;
noun headings; contact honesty (no invented address/phone); assumed
facts marked; hero entrance once; exact hover numbers; loop cycle
2.5–4s; one effect / three beats; no carousels; one count per page;
no captions with one-line credits; stock pass-off; product whole and
big; different picture per section; swatch changes the picture; the
app-frame rule; the 4-WebGL-context cap; the 2.2x image rule; the
images-total budget; every-visual-renders; the 44px + 8px tap rule.

Two conflicts for the coordinator (do not merge blindly): the hero
entrance is ~1.1s in taste-skill but V2-165 caps entrances at
300–500ms; the linked-photo hover zoom of 1.02–1.03 is required by
taste-skill but V2-164 flags image scaling on hover. One theme-scope
note: the no-caption rule clashes with V2-868 (newsprint theme
requires captions).

## What was left out (and why)

- Builder method, not detection: randomised dealing of palettes,
  heroes, moments and effects; copy registers / voice card / fact
  sheet; photo-library curation caps; palettes by trade and section
  plans per kind; the finish-gate and waiver mechanism; product-
  render specs and map baking; checker internals.
- Full dropped-duplicate list (33 items with covering V2 IDs) and
  skipped-idea list are in `taste-skill-rules-candidates.md`,
  "Left out" section.

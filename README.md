# V2

**V2 — AI design, Version 2. Better performance, better UI, no AI slop.**

V2 looks at a design, copy through layout, and turns it into its Version 2: faster, cleaner UI, AI slop gone.

> Status: **v0.5.0 — install system staged, not published yet.** 938 detection rules, 89 reference styles, 27 vibe entries. Scoring formula v1 is locked (2026-12-01). The npm package, the VS Code extension and the Claude Code plugin are built and tested in this repo but not published: publishing waits for the security fix in SECURITY.md plus Avinash's go.

Every file in this repo is in English. You can trigger V2 in Hinglish, for example by saying "checklist check karo". V2 understands the trigger and answers in English.

## How V2 writes

V2 holds its own copy to one rule: write like a person, not like a template. Plain words, short sentences mixed with longer ones, contractions where they sound natural. No corporate buzzwords, no throat-clearing openers, no em-dash spam, no hype words. Words like delve, unlock, seamless, and elevate don't belong here. If a sentence sounds like it came from a template, rewrite it.

That rule covers every line of repo copy: the README, descriptions, docs, CONTRIBUTING, llms.txt, issue and PR templates, and report wording. The checker flags that kind of copy in other people's pages, so V2 holds itself to the same bar.

## What V2 is

V2 is a design checker and a style library in one repo. It reads a website or a piece of code, flags what reads as AI slop (generic copy, purple-blue gradients, glow shadows, emoji used as icons, made-up stats, layouts with no identity of their own), and rebuilds the look from a named reference style, using that style's exact colours, fonts, hero, sections, buttons, and motion. It patches what's there. It doesn't throw the page away and start over.

One honest limit: V2 spots slop signals and audits quality. It can't prove with 100% certainty that a design was made by AI. No tool can.

## Install

The easy way — no ZIP download, no copying files by hand:

```bash
npm i -g @avinashcraft/v2
v2 install
v2 doctor
```

`v2 install` copies the skill into every IDE it finds on your machine (Claude Code, Cursor, Codex, OpenCode, Gemini CLI, Antigravity, VS Code Copilot). It only writes inside `<ide-skills-dir>/v2/` and never creates an IDE directory that is not already there. `v2 doctor` reports what it found and which skill version each IDE has. To install into one IDE only: `v2 install --ide cursor`. To see every supported IDE and path first: `v2 install --list`.

That is all it costs: nothing. No server, no API key, no paid plan. The text scan runs on plain Node and needs nothing else.

```bash
v2 check ./src
v2 deep ./dist
```

The deep scan needs Playwright, which `npm install` adds as an optional extra. The first deep run downloads Chromium once (about 150 MB). If you already have Chrome on your machine, set `V2_CHROME_PATH` to its path and V2 uses your Chrome instead, with no download.

### Other ways in

- **From the repo (no npm):** `git clone https://github.com/avinashcraft/V2.git`, `cd V2`, `npm install`, then `node scripts/v2.mjs install` to put the skill into your IDEs, or `node scripts/v2.mjs check ./src` to run it straight from the clone.
- **Claude Code plugin:** `/plugin marketplace add avinashcraft/V2`, then `/plugin install v2@v2-marketplace`. The plugin ships the skill; the checker runs through the npm CLI above.
- **skills.sh:** `npx skills add avinashcraft/V2 --skill v2`. What lands is the repo-root SKILL.md — the full skill — copied with the whole repo tree into the agent's skills dir. Verified 2026-12-02 with a fixture repo and skills CLI 1.9.1: the CLI finds exactly one skill, the root one, and `--skill v2` selects it by name; the `skills/v2/` pointer is not a separate installable skill while the root SKILL.md exists, and `--full-depth` does not surface it either. If no agent is detected the CLI falls back to `~/.agents/skills/v2/`.
- **VS Code extension:** install `v2-design-check` from the VS Code Marketplace (publisher `avinashcraft`) and run **V2: Check current file** from the Command Palette. It bundles the checker and works on the open file only.

### One rule that is not optional

Only run `v2 check` on URLs you trust. A URL you did not choose yourself can carry shell metacharacters, and the URL fetch path is being fixed — see SECURITY.md. When in doubt, download the page yourself first and check the local file.

- `node scripts/v2.mjs check ./src` runs the text scan on your source files. It reads the code and the copy, flags AI slop, and exits 1 when anything fails. Add `--score` to print the V2 score and grade, or `--report <file.md>` to save the findings as a Markdown report. You can point it at a folder, a file, or a live URL.
- `node scripts/v2.mjs deep ./dist` runs the deep scan on your built site. It opens the page in a real browser and checks what the text scan cannot see: the rendered layout, hover and focus states, and accessibility. Point it at a folder, a file, or a live URL.
- `node scripts/v2.mjs generate hardcore gym --name "Iron Works" --headline "Train hard. Leave stronger."` writes a complete landing page from a vibe and a brief, in that vibe's theme and palette, to `generated/hardcore-gym.html`, plus a wireframe (`generated/hardcore-gym-wireframe.md`) — the complete design brief for the collaborating agent, with one image slot per section (subject, size, alt, generation prompt, `--assets` path). A clinic or coach vibe, or `--booking`, adds a booking section built to the Part S rules. Copy is your words where given and clearly-marked placeholders where not — nothing is invented. Pass `--copy <copy.json>` to supply the page's real copy (`value`, `features`, `proof`, `heroProof`, `ctaHeading`, `city`, `timezone`) — a complete copy file leaves no placeholder brackets. It then runs `v2 check` on the page and prints the score. A reference always leads: `--reference <id>` names one, otherwise the brief's words pick the best match (and the build names the matched words), or a random one when nothing matches — never an empty build. `--app` declares the business has an app (only then may a phone-hero pattern apply); the theme photo is copied into the output `assets/` and referenced locally.
- `node scripts/v2.mjs color "jet black"` looks a colour up in the colour-combos map and prints the combos that use it — the 61 screenshot combos (C-01..C-61) and the 3 locked 2-colour combos (LC-1..LC-3). Give a name ("jet black", "dark", "neon lime") or an exact hex ("#080808"). `node scripts/v2.mjs generate <vibe> --combo C-03` builds the page with that combo's palette instead of the vibe entry's.
- `node scripts/v2.mjs generate clinic dashboard --dashboard --data data-snapshot.json --out dashboard-v2-new` builds a dashboard from a vibe and a JSON data file: theme tokens verbatim, numbers baked into the HTML as the no-JS fallback, fonts vendored locally, hand-built SVG charts (no chart library — ECharts is gone, build 1.4 MB to 344 KB). A `pipeline` field in the data is stripped, never shown; the 4th KPI is the free consultation value (booked x $397). The page genuinely loads its data: it fetches `assets/data.json` at runtime with skeleton placeholders while it loads, then re-renders; Refresh re-reads it with a check-draw success signal. Motion is built in: Lenis smooth scroll (vendored, native fallback), one 350ms load entrance (no settle on any below-fold section — V2-161, reworded 2026-11-29), funnel fills and charts that draw on view only when actually in view (threshold 0.5), a header that gains a shadow on scroll, a scroll progress bar, inline SVG nav icons, and a reduced-motion path that turns it all off. It then runs `v2 check` plus the first-impressions gate (nav icons, loading state, smooth scroll with reveals, motion plan, no blank first paint, content without JS — 6/6 or the build fails) and prints both scores. Every dashboard build follows the locked design workflow (sitemap → structure → colour → typography → animation → balance → final check), printed as its plan.

The deep scan needs Playwright, which `npm install` adds as an optional extra. The first deep run downloads Chromium once (about 150 MB). If you already have Chrome on your machine, set `V2_CHROME_PATH` to its path and V2 uses your Chrome instead, with no download.

```bash
V2_CHROME_PATH=/usr/bin/google-chrome node scripts/v2.mjs deep ./dist
```

Give the folder to any agent (Claude Code, Cursor, Codex, OpenCode) and ask it to check a design with V2. The agent you already use does the work.

## Quickstart

- `node scripts/v2.mjs check <url-or-path>` (or `node scripts/check.mjs <url-or-path>`) runs the mechanical rules on local files, a directory, or a live URL (fetch plus broken-link audit). It exits 1 on any FAIL.
- `node scripts/v2.mjs deep <url-or-path>` (or `node scripts/deep-scan.mjs <url-or-path>`) runs the deep scan in a real browser: rendered layout, hover and focus states, accessibility. Needs Playwright; see [Install](#install).
- `--score` prints the V2 score and grade for the target. See [Scoring](#scoring).
- `--report <file.md>` writes the findings to a Markdown report file.
- `node scripts/apply-theme.mjs <slug>` applies a theme from `themes/<slug>/` to the target. A theme is a kit of separable parts: ask for one piece only (for example, only the hover) and only that piece is applied. See [How V2 works](#how-v2-works).

## How V2 works

Four rules, locked:

1. **Patch, not rewrite** — edit only the changed parts (tokens, hero, motion) of the existing code. Never rewrite the whole page.
2. **Theme = look, not content** — never change the content, count, or order. Apply only the theme's look. If a section has no recipe in the theme, build it from the theme's tokens in the same voice.
3. **Remove or replace AI slop** — any content or font that reads as AI slop gets removed or replaced. The slop list is `references/detection-rules.md`.
4. **Scan first, then permission per change** — scan the site or code, report what is missing, broken, or slop, then ask permission before each change and apply changes one by one. No change without permission. If the user says "do them all", batch-apply.

Two more rules that shape every theme:

- **A named style is never answered with a generic look (V2-540).** When a style is named, load `themes/<slug>/<slug>.md` and use its tokens exactly — colours, fonts, hero, sections, buttons, motion. Never guess values the theme does not declare.
- **Partial application (V2-541).** A theme is a kit of separable parts, not an all-or-nothing skin. If the user asks for one piece only — only the hover, only the scroll, only the motion — on one button or one section, supply only that piece, in the theme's own tokens. Never force the whole theme and never refuse.

**Fonts:** if a theme's font is paid (see `references/fonts.md`), the agent tells the user first that it is not free, names the free alternative, and uses the free alternative. Never swap silently.

**Motion:** a theme's `motion:` field names its scroll library (GSAP ScrollTrigger and/or Lenis) — see `references/motion.md`. The agent states the source in its reply.

## Scoring

| Score | Grade | Meaning |
|------:|-------|---------|
| 90–100 | V2 Ready — ship it | The design is ready. |
| 75–89 | Good — fix the FAILs | Good, with FAILs still to fix. |
| 50–74 | Needs work | Real work left before it ships. |
| 0–49 | Slop — rebuild the identity first | No strong identity of its own; rebuild the identity before polishing details. |

Per-rule severity is locked (FAIL / WARN / JUDGE). V2 judges strong visual identity first: typography, spacing, and colour theory carry the score. A page can pass every mechanical check and still fail V2 if it has no identity — no chosen type voice, no spacing system, no colour logic of its own.

Two different scores, not one scale: `v2 check` (text scan) reads code and copy; `v2 deep` (deep scan) opens the page in a real browser and checks rendered layout, hover and focus states, and accessibility. A bad test page can score 0/100 on the text scan and 81/100 ("Good") on the deep scan — both are honest, they measure different things. Read each score with its own meaning; neither alone is the whole verdict.

## Detection rules — 938 rules

`references/detection-rules.md` holds **938 rules** in v0.4.0, written fresh in V2's own words, each in the form:

`V2-000 — Check. → Fix. [FAIL|WARN|JUDGE] (source)`

- **FAIL** — the page or design is slop until fixed. Ship-blocker.
- **WARN** — flag it; fix unless the brief pins it on purpose and the reason is written down.
- **JUDGE** — needs a human eye or the brief; V2 flags it with the question to ask, never auto-fails it.

The rules cover identity, colour and surface, typography, layout, text, motion, components, and style-specific checks. Code breadcrumbs (a mono-font breadcrumb trail) carry the highest severity. Judgment rules (identity, taste, "does it feel generic") are not run by the script — they need the agent plus the full rules file. The scripts reference 151 of the 938 rule IDs; the rest are applied by the agent or a human from the full file. That is the design, not a gap: V2 is a skill for an agent, not just a linter — a rule the script cannot see is still a rule.

## Reference styles (themes) — 89 themes

Ask for one by name, for example "red style me bana do". The agent loads `themes/<slug>/<slug>.md` and uses its tokens exactly. One piece of a style (only its hover, only its scroll) on one button or section is allowed — a theme is a kit of parts (V2-541).

| Theme | Slug | What it is |
|-------|------|------------|
| Accessible & Ethical | `accessible-ethical` | Legibility and honesty are the aesthetic. |
| Acid Graphics | `acid-graphics` | Late-80s/90s rave flyers through a neo-acid lens. |
| Almanac | `almanac` | A reference book's register: slate stock, ruled tables, one magenta. |
| Anti-Polish / Raw Aesthetic | `anti-polish-raw-aesthetic` | Rejects the smooth, gradient-perfect product look. |
| Arcade | `arcade` | An aubergine CRT ground with pixel type and hard offset shadows. |
| Atelier | `atelier` | Limewash paper, deep umber ink; a fashion atelier's calm. |
| Bauhaus | `bauhaus` | The Weimar/Dessau poster toolkit, applied to UI. |
| Bloom | `bloom` | Warm off-white paper with grain and two quiet terracotta blooms. |
| Blueprint | `blueprint` | A prussian-blue sheet with white line ink and mono measurements. |
| Bold Typography (Poster) | `bold-typography-poster` | The page is a wall of letterpress posters. |
| Broadside | `broadside` | Grained buff stock with wood-capital poster type. |
| Brutal | `brutal` | Near-white poster stock, 3px rules, boxed cells, solid fills. |
| Carnival | `carnival` | Tinted paper with poster-large display capitals, full palette. |
| Chromatic Aberration / RGB Split | `chromatic-aberration-rgb-split` | A lens that cannot focus all colours at once. |
| Claymorphism | `claymorphism` | Cards and buttons like soft lumps of modelling clay. |
| Cobalt | `cobalt` | Cool near-white paper, blue-grey ink and hairlines. |
| Comparative Analysis Dashboard | `comparative-analysis-dashboard` | Answers one question everywhere: better or worse than what? |
| Console | `console` | A graphite ground in three lightness steps, hairline panels. |
| Coral | `coral` | Warm grey paper and a felt desk; General Sans throughout. |
| Cyberpunk UI | `cyberpunk-ui` | Neon-soaked sci-fi cities, loud and aggressive. |
| Darkroom | `darkroom` | Warm print-black ground, fine grain, fibre-white ink. |
| Dimensional Layering | `dimensional-layering` | Hierarchy built out of depth and elevation. |
| Dopamine Design | `dopamine-design` | A mood-first style. |
| Dose | `dose` | Warm morning paper, translucent tinted plastic, green-black ink. |
| Dusk | `dusk` | A real landscape at the turn of the light behind the hero. |
| Editorial | `editorial` | Warm white uncoated stock, condensed display over serif body. |
| Financial Dashboard | `financial-dashboard` | Reads like an annual report that updates itself. |
| Formwork | `formwork` | Warm grey concrete paper, Oswald capitals, square cast edges. |
| Furrow | `furrow` | Warm manila paper with a survey map in sienna contours. |
| Gamified Playful | `gamified-playful` | Every task becomes a level. |
| Garden | `garden` | Warm oat paper, deep green ink, Vollkorn heads. |
| Gen Z Chaos / Maximalism | `gen-z-chaos-maximalism` | The page as a phone-screen scrapbook. |
| Grain Paper | `grain-paper` | A warm, tactile surface from fine noise over off-white. |
| Grid | `grid` | White poster stock, Radio Canada Big, flat fields of colour. |
| Halftone | `halftone` | Butter-cream stock, Ultra display, three-pixel ink rules. |
| Heatmap Dashboard | `heatmap-dashboard` | A heatmap-first analytics style; one big grid leads. |
| Hedgerow | `hedgerow` | Deep leaf-green paper, cream ink, Prata heads. |
| Hero-Centric Design | `hero-centric-design` | The first viewport does almost all the selling. |
| Hum | `hum` | Grained cream paper toward pear-yellow, torn paper edges. |
| Ink | `ink` | White paper, a black with no hue, hairline rules and state pills. |
| Interactive Cursor Design | `interactive-cursor-design` | The cursor becomes a large inverting blob. |
| Kiln | `kiln` | Near-black ground, cream ink, photographs lit by the work. |
| Kinetic Brutalism | `kinetic-brutalism` | Brutalism's thick rules and square boxes, set in motion. |
| Lanna Craft | `lanna-craft` | From the hand looms of Chiang Mai; unbleached cotton ground. |
| Liquid Glass | `liquid-glass` | Thick, clear glass slabs, not CSS blur. |
| Loom | `loom` | Ecru paper with sand steps, Libre Caslon Display heads. |
| Lumen | `lumen` | Violet-black ground, lowercase Instrument Serif heads. |
| Manifesto | `manifesto` | Warm near-black ground, Anton capitals at poster size. |
| Memphis Design | `memphis-design` | Playful, decorative, unapologetically 80s. |
| Midnight | `midnight` | Midnight-blue ground to every edge, expanded Mona Sans. |
| Minimal Direct | `minimal-direct` | Trusts the product to speak for itself. |
| Modern Dark Cinema | `modern-dark-cinema` | Every screen treated like a streaming billboard. |
| Neubrutalism | `neubrutalism` | Brutalism's honesty: visible structure, no gradients, no blur. |
| Neumorphism | `neumorphism` | The screen is one single soft plastic surface. |
| Newsprint | `newsprint` | Pale newsprint stock, Zilla Slab heads, Spectral body. |
| Overprint | `overprint` | Grey newsprint stock, heavy Anybody capitals, a teal pass. |
| Pasteup | `pasteup` | Kraft board, League Gothic capitals, white copy paper. |
| Piste | `piste` | Snow-white paper, Barlow Condensed 800 caps, square edges. |
| Dark Launcher | `dark-launcher` | A launcher-style dark look built around the command palette. |
| Red | `red` | Bold and dark with one strong red. |
| Refract | `refract` | Sunlit white plaster with water caustics and prism light. |
| Dark Literary | `dark-literary` | Quiet and literary; a pure black canvas. |
| Ribbon | `ribbon` | Warm off-white or blue-black night, machined parts lit from above. |
| Rim | `rim` | Warm black paper, Switzer 500, Geist Mono measurements. |
| Riso | `riso` | Bright uncoated stock, blue and fluorescent pink drums, no black. |
| Sales Intelligence Dashboard | `sales-intelligence-dashboard` | Motivates as much as it informs. |
| Social Proof-Focused | `social-proof-focused` | Evidence replaces the product screenshot. |
| Solstice | `solstice` | Cream paper, warm brown ink, Yeseva One, gold hairlines. |
| Spatial UI | `spatial-ui` | Neutral grey glass windows floating in space. |
| Specimen | `specimen` | Warm oat paper, razor-hairline Bodoni Moda, one ink-blue signal. |
| Spore | `spore` | Coffee-ground black, parchment ink, Young Serif. |
| Sport | `sport` | Cool concrete paper, uppercase Saira Condensed, mono figures. |
| Squeeze | `squeeze` | Forest-green paper with real chroma, Gabarito 800 heads. |
| Sticker | `sticker` | Warm off-white paper, Bowlby One SC, white die-cut borders. |
| Storytelling-Driven | `storytelling-driven` | A page built as a narrative arc, not a feature grid. |
| Studio | `studio` | Cool studio-white proof paper with an ink dot grid. |
| Tactile Digital / Deformable UI | `tactile-digital-deformable-ui` | Controls like soft, glossy objects. |
| Terminal | `terminal` | Near-black ground with a green cast, pale phosphor ink. |
| Terrazzo | `terrazzo` | Off-white paper, wide Syne heads, hard offset rules. |
| Thai Pop Market | `thai-pop-market` | Borrowed from the stalls of Bangkok's street and night markets. |
| Trust & Authority | `trust-authority` | The visual language of institutions. |
| Ultraviolet | `ultraviolet` | Lavender paper or a violet-black night, lowercase Outfit. |
| User Behavior Analytics | `user-behavior-analytics` | Sequences, not totals. |
| Vantage | `vantage` | Blue-black ground, a live point cloud as the hero's light. |
| Vellum | `vellum` | Parchment paper, Grenze Gotisch heads, a tan fibre wash. |
| Minimal Mono | `minimal-mono` | Monochrome to its logical end: true black, true white. |
| Vibrant & Block-based | `vibrant-block-based` | Full-width bands of solid, saturated colour, one per section. |
| Wayfind | `wayfind` | Cool grey paper, Chivo Mono throughout, cobalt signals. |
| Werkstatt | `werkstatt` | Warm putty ground, Jost 700 capitals over Karla. |

Theme names and one-line descriptions come from the theme files themselves (`themes/<slug>/<slug>.md`). 82 of the 89 themes ship with a reference photo (`.jpg`). The 7 without one — spatial-ui, storytelling-driven, thai-pop-market, trust-authority, user-behavior-analytics, minimal-mono, vibrant-block-based — are parked until their photos are supplied. See [CONTRIBUTING.md](CONTRIBUTING.md) for the photo rule.

## DPDP check

V2 checks a website against India's DPDP Act 2023 + Rules 2025. Full checklist: [references/dpdp-checklist.md](references/dpdp-checklist.md).

Trigger words: `checklist`, `guidelines`, `security`, `safe` (also works when you say `checklist check karo` in Hinglish).

When triggered, V2 first shows the option areas (All, Notice & Consent, Withdrawal & Rights, Children, Security & Breach, Retention & Erasure, Contact & Grievance, SDF extras, Cross-border & Consent Manager). You pick what to apply to your website — it is your choice which items go on it.

V2 then reports **only the items that are missing**. If nothing is missing, it says: **"Everything is OK — All safe."**

```bash
node scripts/dpdp-check.mjs <url> [--list] [--area A|B|C|F]
```

Honest limit: V2 can check what is visible on the website (notice, consent, withdrawal link, grievance contact). Backend items (encryption, logs, breach plan, DPIA, processor contracts) cannot be verified from outside — the site owner must confirm them. V2 never claims full compliance from the website alone.

## References

- [references/detection-rules.md](references/detection-rules.md) — 938 detection rules.
- [references/vibe-map.md](references/vibe-map.md) + [references/vibe-map.json](references/vibe-map.json) — vibe words to a theme and a palette (27 entries). `v2 vibe <words>` looks one up.
- [references/fonts.md](references/fonts.md) — paid font to free font map, plus the tell-first font rule.
- [references/motion.md](references/motion.md) — GSAP and Lenis motion recipes.
- [references/color-combos.md](references/color-combos.md) + [references/color-combos.json](references/color-combos.json) — colour combinations (61 screenshot combos + 3 locked 2-colour combos). `v2 color <name|#hex>` looks one up.
- [references/component-patterns.md](references/component-patterns.md) — component patterns.
- [references/style-catalog.md](references/style-catalog.md) — where V2's styles come from, and what is still pending.
- [references/dpdp-checklist.md](references/dpdp-checklist.md) — DPDP checklist (DPDP Act 2023 + Rules 2025).
- [SKILL.md](SKILL.md) — the agent instructions for using V2.
- [CONTRIBUTING.md](CONTRIBUTING.md) — how to add a theme or a rule.
- [SECURITY.md](SECURITY.md) — how to report a vulnerability.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). All contributions are in English, in fresh words, with sources credited — never copy source text.

## License

MIT. See [LICENSE](LICENSE).

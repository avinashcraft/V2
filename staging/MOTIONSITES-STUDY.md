# MotionSites claude-skill — study for V2

**Studied:** 2026-12-03. Clone at `~/workspace/tools/motionsites-claude-skill/` (read-only; nothing copied into v2-repo, nothing edited here).
**Repo:** https://github.com/Motionsites-AI/claude-skill — created 2026-10-26, last push 2026-11-23, 2,800 stars, 298 forks, ~9 MB (GitHub API, 2026-12-03). Plugin version 2.0.0.
**How this was checked:** every claim below comes from reading their files, not their README. README claims were counted against the code: 16 designs (16 example files, verified), 76 hero videos (76 `background video` rows in MEDIA.md, verified), 58 technique recipes (58 `##` headings across the 7 technique files, verified). The repo is real, alive, and small: 47 files.
**V2 state for comparison:** 928 rules, 89 themes, 27 vibe entries, 61 colour combos, 9 references (neutral IDs — the rename is in flight), CollectUI patterns. NovaTrend one-shot fail 2026-11-30 (§28). §31 training fixed 8 of 9 gaps. Generator problem still open (DECISIONS.md, 2026-12-03).

## At a glance

One Claude Code plugin (`motionsites-web-builder`) with one skill. The skill is a builder, not a judge: it has no checker, no scorer, no tests, no rules file. Its whole method is: start from a finished design, make it yours, build it, look at a screenshot, fix it. The free repo is a sample — the full library (500+ prompts, the MCP) is paid ("Unlimited"). The skill funnels toward that; that is the business model, and it is stated openly in the README.

Files: `SKILL.md` (the workflow) · `references/craft.md` (taste rules) · `references/spec-template.md` (build spec) · `references/review.md` (look-and-fix rubric) · `references/assets.md` (media) · `references/builders.md` (other-builder prompts) · `references/techniques/` (58 recipes) · `examples/` (16 full build prompts) · `media/MEDIA.md` + 7 contact sheets (166 media entries) · `scripts/shoot.py` (screenshots + QA) · `.claude-plugin/marketplace.json` + `plugins/.../plugin.json`.

## 1. How it puts in design

Six steps, from `SKILL.md`. Each step has a concrete artefact; nothing is left to vibes.

**Step 1 — Read the brief, decide, don't interrogate.** Settle the what, the who, and a mood in three words. Output: build inside the existing project, or one self-contained `index.html`. Scope is a hero by default; a full landing page only if asked. Ask only when truly stuck (e.g. the real company name).

**Step 2 — Pick ONE reference design.** Open `examples/INDEX.md`: 16 designs, each with one line ("what it is and how it feels"), traits (video/3d/images/single-html/react), and length. Pick the one closest in feel *and structure*; a second one only to borrow a single idea. Read it in full. Tell the user in one line which design and why, with its source link. If the paid MCP is connected, pick from the full library instead.

**Step 3 — Make it theirs.** Keep the reference's structure, layout, motion and level of detail. Change everything that makes it someone else's page: new copy (headline, subline, nav, CTA, stats — sharp, short, specific, never the example's brand names or text), palette and type adapted to this brand's mood (same discipline: one accent, 1–2 families), media in a fixed preference order (user's own assets → generated → the media shelf, picked by eye from contact sheets → none, type-led). Keep the reference's signature idea — its one memorable interaction or media moment — and tune it. Never invent media URLs. No fake image boxes.

**Step 4 — Build.** Build from the reference's structure with the changes applied. The technique library fills gaps the reference doesn't cover. First CSS rule sets the page background on `html, body` (no white flash). Semantic HTML, real `<title>`, alt text, visible focus, `prefers-reduced-motion`. No lorem ipsum, no placeholder boxes, no emoji as icons.

**Step 5 — Look once, fix what matters.** Run `scripts/shoot.py` (Playwright; falls back to headless Chrome): desktop 1440×900 + mobile 390×844 after entrances settle, plus an early desktop frame at 0.35s to catch the first paint. It prints a QA report as JSON: console errors, failed requests, horizontal overflow (with the offending elements), fonts loaded, videos (readyState/paused/error), broken images, the H1 text/size/font. Open the PNGs and look at them. Score 1–10 on ten named qualities (first glance, signature, typography, composition, colour and light, media integration, motion, mobile, copy, polish). Aim for an average of 8+, nothing under 7. Fix every blocking problem, then the two weakest scores — each as a specific value change ("H1 from 64px to clamp(56px, 8vw, 128px), tracking −0.04em") — then shoot once more. One round is normal; a second only if something blocking remains. If no screenshots are possible, say so plainly instead of claiming a check.

**Step 6 — Deliver.** The files, how to open them, the final desktop screenshot, two lines on the reference and what changed, and what is worth swapping. The credit line goes in the chat message on first delivery only — never in the user's code, files, prompts or specs.

**The artefacts that carry the method:**

| Artefact | File | What it is |
|---|---|---|
| Full build prompts | `examples/*.md` (16, 5–29 KB each, 262 KB total) | A complete design as a prompt: exact fonts with `@font-face` + Google Fonts URL, exact media URLs, token tables, layer stack, per-element style lines, entrance motion table with delays, responsive tiers, JS in numbered steps, acceptance check. E.g. `agent-wave.md` (16 KB) pins H1 at 48px/64px/76px/88px across breakpoints, 15 entrance delays from 0.08s to 1.44s, and 7 responsive tiers including max-height rules. `reelmark-v2.md` (5 KB) gives the card curve as maths (`d = |x − 720| / 706`, width `170 + 48·d²`) and a 5×2 video tile grid. |
| Taste rules | `references/craft.md` | Composition, type, colour, surfaces, motion, copy — with real numbers (H1 72–96px desktop, tracking −0.02 to −0.05em, entrance 0.6–1.1s, easing `cubic-bezier(0.22,1,0.36,1)`), plus an "extra craft details" values section (tracking by size, button shadows, nav patterns, stat formats, mobile rules). Defaults, not laws — break one only on purpose and say why in the spec. |
| Build spec | `references/spec-template.md` | The spec is the deliverable for prompt-only requests: 600–1,200 words for a hero, 1,200–2,500 for a page. Precision rules: no adjective stands alone ("cinematic" must be followed by the values that produce it); every visible element gets a full style line; motion per element (trigger, delay, duration, easing, from→to); media with exact URL, fit and focal point; a consistency pass before building. |
| Technique library | `references/techniques/` (7 files, 58 recipes) | Each recipe: what/when, premium parameter values, a vanilla single-file implementation with working code, a React/Framer variant where it differs, reduced-motion and mobile notes, and a cost label (light / medium / heavy). One signature technique per page + 2–4 quiet supporters; never stack five effects; at most one heavy technique per page. |
| Look-and-fix rubric | `references/review.md` | Blocking list (console errors, broken media, mobile overflow, white flash, unreadable text, fonts not loaded, layout broken, placeholder copy) + the 1–10 rubric + the fix loop. |
| Media | `references/assets.md` + `media/MEDIA.md` | Sourcing order, what makes hero media work (one subject, loopable, edges fall to one flat colour, defined empty zone, 2–3 hues), generation formulas for stills and motion, ffmpeg prep commands. The shelf: 166 numbered entries — 76 background videos, 36 images, 23 alpha images, 19 alpha site previews, 10 videos, 1 3D model, 1 site preview — each described by mood and text space, with contact sheets to pick by eye. |
| Other builders | `references/builders.md` | How to format the same spec for Lovable, Bolt, v0, Cursor/Claude Code, Manus/Kimi/AI Studio. Rules: exact media URLs, exact copy, numbers not adjectives, constraints last. |
| Screenshot + QA | `scripts/shoot.py` | Desktop + mobile + early frame, QA JSON (see step 5). Notes that Playwright's bundled Chromium can't play H.264 and prefers real Chrome. |

## 2. What designs does it have — and does V2 have them?

Verdicts are by CONTENT (tokens, layout, motion), not by name. HAVE = working code or a complete record in V2. PARTIAL = V2 has rules or fragments, not the working thing. DON'T HAVE = no recipe, no template, no working code.

### 2a. The 16 example designs

| # | Design (what it is) | V2 has it? |
|---|---|---|
| 1 | Shelf Hero — VHS shelf portfolio, active tape turns in 3D | DON'T HAVE. No 3D shelf/tape build. |
| 2 | Honey Bee — scroll-driven 3D bee (three.js) through the page | PARTIAL. three.js wiring exists in `landingScript` (generate.mjs:653) + Spline rules V2-1020–1026; no scroll-driven 3D character recipe. |
| 3 | Reelmark — arched row of 7 video cards, hand-drawn notes | DON'T HAVE. Carousel rules only (detection-rules.md). |
| 4 | Runway Lookbook — looks walk toward you in depth | DON'T HAVE. |
| 5 | Orvante Agency — B&W photo hero, manifesto words fill grey→white, stat cards, 3 sections | PARTIAL. Stat cards exist as patterns; scroll word-fill has no recipe. |
| 6 | AXON — GPU particle logo stirred by cursor, video cards | DON'T HAVE. |
| 7 | Facet Glass — real-time WebGL glass object refracting light | PARTIAL. Part L rules (V2-322–326, real refraction, never CSS blur) — rules only, no recipe or code. |
| 8 | Moss Island — scroll flies you to a floating moss island (video + cut-outs) | DON'T HAVE. |
| 9 | Solar Fog — house sinks into fog, returns in morning/night light | DON'T HAVE. |
| 10 | Freight Scroll Hero — scroll scrubs aerial video, train → cloud | DON'T HAVE. `motion.md` is a DRAFT that mentions scroll; no scrub recipe. |
| 11 | Laptop Portfolio — scroll dives into a laptop screen | DON'T HAVE. |
| 12 | Agent Wave — black viewport, huge type, animated wave, 3 stats | PARTIAL. Big type + stats exist in themes/dashboards; the wave + single-viewport lock do not. |
| 13 | Wild Pil — hairline between letters opens into a pill video window | DON'T HAVE. |
| 14 | Bookshop — giant serif wordmark, 32 3D books wave near cursor | PARTIAL. Mega type exists in themes; 3D books + cursor wave do not. |
| 15 | Smoothie Slider — flavour slider, pastel floods, giant word behind bottle | DON'T HAVE. Slider rules only. |
| 16 | 3D Jack Portfolio — React, magnetic 3D portrait, floating 3D objects | DON'T HAVE. Magnetic hover is a rule mention only. |

No complete-content match for any of the 16. V2's themes cover many of the same vibes as tokens and prose, but a theme file is not a build prompt: it does not give the per-element values, the media, the motion table and the acceptance check that make these designs buildable in one pass.

### 2b. The 58 technique recipes

Grouped by file. "Rules only" means the idea appears in `references/detection-rules.md` as a judgment rule, with no working code in the generator.

**Video & media (9):** cinematic background video layer — DON'T HAVE (generator handles no video; `--assets` is images only). Seamless video loop (rAF fades) — DON'T HAVE. Background-video framing/art direction — DON'T HAVE. Edge-blend scrims — DON'T HAVE. Progressive bottom blur — DON'T HAVE. Cursor-scrubbed video — DON'T HAVE. Scroll-scrubbed video with canvas frame cache — DON'T HAVE. Boomerang loop — DON'T HAVE. Crossfading multi-video switcher — DON'T HAVE.

**Surfaces & buttons (8):** liquid-glass surface — PARTIAL (Part L rules, no recipe). Frosted glass UI kit — PARTIAL (rules mention frosted/glass; no kit). Premium button finishes (liquid metal, halo, jewel) — DON'T HAVE. Text-roll button — DON'T HAVE. Sliding-fill buttons — DON'T HAVE. Animated gradient border ring — DON'T HAVE (rule mention only). Media card hover — PARTIAL (hover rules exist; no shared recipe). Texture overlays (grain, noise, halftone, dot grid) — PARTIAL (grain in rules + theme prose, e.g. dose; no shared grain utility in the generator).

**Type & text motion (13):** staggered blur-rise entrance — PARTIAL (the generator's one fixed reveal is a blur-rise cascade, but it is the same for every page, not a chosen treatment). Fail-safe entrance system — PARTIAL (V2 has the 3s failsafe + `.reveal.in` + baked no-JS content; the "motion vocabulary" part is missing). Word-by-word blur-in headline — DON'T HAVE. Split-text entrances — DON'T HAVE. Serif-italic accent words — PARTIAL (themes use italic serif accents as tokens; no recipe). Gradient-clipped text — DON'T HAVE (rule mention only). Scramble/decode text — DON'T HAVE (rule mention only). Typewriter — DON'T HAVE (rule mention only). Rotating word slot — DON'T HAVE. Scroll-linked word/char reveal — DON'T HAVE. Giant display type as image (ghost word, wordmark, watermark) — PARTIAL (mega type in themes; no ghost-word/cut-out layering recipe). Geometric SVG wordmark — DON'T HAVE. Count-up stats — PARTIAL (count-up code exists in generate.mjs; landing use not verified in this study).

**Depth & interaction (8):** depth carousel — DON'T HAVE. Magnetic hover — DON'T HAVE (rule mention only). Pointer parallax layers — DON'T HAVE (rule mention only). Cursor spotlight reveal — DON'T HAVE (rule mention only). Cursor image trail — DON'T HAVE. Exclusion-blend overlay UI + custom cursor — DON'T HAVE. Orbit rings — DON'T HAVE. Sand-dissolve transition — DON'T HAVE.

**Scroll (7):** viewport-triggered staggered reveal — HAVE (the generator's reveal system: IntersectionObserver, `.reveal`, stagger, 3s failsafe — this is V2's one fixed motion, and it does this). Sticky cinematic stage — DON'T HAVE. Panel slide-over + scattered gallery — DON'T HAVE. Pinned heading + counter-drifting columns — DON'T HAVE. Sticky stacking cards — DON'T HAVE (`motion.md` DRAFT mentions them; no recipe). Scroll-linked opposing marquees — DON'T HAVE (rule mention only). 3D tilted text crawl — DON'T HAVE.

**Layout & UI (11):** hero composition patterns — PARTIAL (vibe entries pin hero variants: standard/photo/wireframe/photo-trio/photo-phones; not their four anchor patterns + inset-frame). Viewport-locked single-frame hero — DON'T HAVE. Floating pill nav — PARTIAL (vibe-driven nav variants exist; their floating split-pill / hanging-tab / bottom-pill set with values is not among them). Expanding glass capsule menu — DON'T HAVE. Mobile menu — HAVE (hamburger nav ≤720px, V2-1140, wired in §31; burger toggle in `landingScript`). Overlapping avatar trust cluster — PARTIAL (avatar/social-proof rules exist; no shared cluster recipe). Selectable chip group — DON'T HAVE. In-page product UI mockup — HAVE (SaaS mockup is a recorded pattern in `industry-patterns.mjs` + generate.mjs). Desktop grid → mobile scroll-snap rail — DON'T HAVE. Seamless infinite marquee — DON'T HAVE (rule mention only). Infinite looping card slider — DON'T HAVE (rule mention only).

**3D & WebGL (2):** real 3D model hero (Three.js + GLB) — PARTIAL (three.js wiring in `landingScript` + Spline rules; no GLB recipe). Animated shader backdrop — DON'T HAVE.

Count: HAVE 3 (staggered reveal, mobile menu, product mockup) · PARTIAL ~12 · DON'T HAVE ~43.

### 2c. The supporting docs

| Their artefact | V2 equivalent? |
|---|---|
| craft.md (taste rules with numbers) | HAVE as rules — 928 rules carry the same kind of values, spread across the rules file and 89 theme files. DON'T HAVE as one craft doc; their "extra craft details" values list is denser than any single V2 file. |
| spec-template.md (pre-build spec) | DON'T HAVE. V2's `staging/references/brief-template.md` is a client questionnaire (10 questions), not a build spec. The §39 wireframe is a post-build brief for a collaborating agent — the opposite order. |
| review.md (1–10 visual rubric + fix loop) | PARTIAL. The first-impressions gate (6 code checks), deep-scan (browser probes), sloplint and taste gate exist as mechanical checks. None of them opens a screenshot, scores the design by eye, or feeds fixes back into the generate. |
| assets.md (media sourcing + generation formulas + ffmpeg) | DON'T HAVE. |
| builders.md (prompts for Lovable/Bolt/v0/Cursor) | DON'T HAVE. V2 produces pages, not prompts for other builders. |
| shoot.py (screenshots + QA JSON) | PARTIAL. Deep-scan takes screenshots and probes, but there is no QA report script (console errors, failed requests, overflow, fonts, videos, early frame) and no look step inside generate. |
| Media shelf (166 entries, mood notes, contact sheets) | DON'T HAVE. V2 has 82 theme photos (local stills) and `--assets` (user-supplied). No browsable video shelf, no mood descriptions, no contact sheets. |
| Plugin + marketplace manifests | HAVE (same mechanism — V2 §40 ships its own `.claude-plugin/marketplace.json` + `plugins/v2/`). Different content, same pattern. |

## 3. Can we take them? License first

Read the LICENSE file in full before anything else. It has two parts, and they split exactly along the line that matters.

**Part 1 — MIT.** "Skill instructions, references and scripts (everything except the folders `examples` and `media`) are released under the MIT License. Copyright (c) 2026 MotionSites." MIT permits use, copy, modify, merge, publish, distribute, sublicense and sell, provided the copyright notice and permission notice are included in all copies or substantial portions. This covers: `SKILL.md`, `references/` (craft, spec-template, review, assets, builders, techniques), `scripts/shoot.py`, the plugin and marketplace JSON. Note: the GitHub API reports the repo license as NOASSERTION, because this is a custom two-part license text, not a standard SPDX identifier. The file itself is the authority, and it is unambiguous.

**Part 2 — © MotionSites, all rights reserved except one use.** "The example prompts (folder `examples`) and the media they reference (folder `media` and the linked videos and images) are © MotionSites. You may use them to build websites, including for clients, with this skill. You may not resell or redistribute them as a prompt or media collection." So the 16 prompts and the 166 media entries may be *used* to build sites with the skill — they may not be copied into another collection, repo, or product.

**Classification, item by item:**

| Item | Verdict | Basis |
|---|---|---|
| SKILL.md workflow (6 steps), spec-template shape, review rubric shape, technique recipe format, shoot.py QA checklist, builders.md rules | Takeable as-is with attribution — but rewrite into V2's own words | MIT. The mechanism is free; the words should become ours anyway, because the NO BRAND NAMES rule governs what goes into V2, and pasting their voice in would put their name and style on our work. Keep the MIT notice wherever a substantial portion is copied verbatim. |
| Technique ideas (scroll-scrub, seamless loop, liquid glass, word blur-in, depth carousel, marquee, etc.) | Inspiration-only for the idea; the code we write must be ours | Ideas and general techniques are not what MIT covers — the *text* is. Their recipe text is MIT (takeable with notice), but V2's recipes should be written fresh against V2's own rules and tokens, using their recipe format as the shape. |
| The 16 example prompts | Inspiration-only — do not copy | © MotionSites. Using them to build a site with the skill is allowed; redistributing them as a prompt collection is not. Copying them (or their exact values) into V2 would be redistribution as a prompt collection. Learn the structure and the idea; write our own build prompts with our own values. |
| MEDIA.md + contact sheets + video/image URLs as a shelf | Not takeable as a shelf | © MotionSites; redistribution as a media collection is forbidden. V2 must not ship their URL list. |
| Individual media URLs in a built site | Allowed by their license, not recommended | The license permits using the media in sites built with the skill. But it is their CDN — they can change or remove the files, and every V2 page would hotlink their bandwidth. Build our own shelf instead. |
| Full library (500+ prompts, MCP, "Unlimited") | Not takeable — paid, not in this repo | Not present in the clone; it is a separate paid product. |
| demo.gif, preview-media.jpg | ©, same as media | Do not copy. |

## 4. Why theirs works and ours doesn't

The difference is method, not taste. Seven precise points. Each one maps to a named failure in our NovaTrend test.

**1. The reference is the whole design, not a colour swatch.** They pick ONE finished design and the agent reads its full 5–29 KB build prompt — every value, every coordinate, every motion delay — then adapts it. Our `--reference` only swaps palette + fonts (generate.mjs:58–71: "the reference's palette and fonts override the vibe"); layout leads "where the template already renders it", and where no template exists it is a named gap. In NovaTrend the brief asked for 18 sections + `#FF6B35`; we had no reference design to build from — the reference screenshot could not even be read (design-extract is URL-only, GAP-8) — so the generator fell back to its fixed 7-block scaffold and the vibe's own palette (cream/crimson). Result: 0× `#FF6B35`, 7 blocks instead of 18.

**2. Spec before code; ours is code before spec.** They decide quality in the spec (600–2,500 words, every element with a full style line, a motion table, an acceptance paragraph) before any code exists. We go vibe → template directly, and our "spec" — the §39 wireframe — is written *after* the HTML, as instructions for a second agent to finish the page. So our generate output is unfinished by design: a scaffold plus a to-do list. Theirs is a finished page. NovaTrend's 11 placeholder brackets are the visible form of this: placeholders are how our template says "someone else will fill this in later".

**3. Real media first, chosen by eye.** Their media shelf (166 entries, mood notes, contact sheets) plus the rule "choose media before you design the layout around it" plus exact URLs in the spec. We have no media: `--assets` is user-supplied, otherwise the wireframe lists image slots for a later agent. NovaTrend: 0 images.

**4. Look-and-fix with eyes; ours checks strings.** Their review step opens the screenshots, scores 1–10 on ten named qualities, fixes blocking problems plus the two weakest scores as specific value changes, and re-shoots. Our gate is 6 string checks on HTML (it never opens a screenshot), deep-scan is probes, and neither feeds back into the generate — the generator never sees its own output. That is why our check scored the NovaTrend scaffold 98/100 "ship it" while it was visibly empty: the checker measures rule compliance, not design quality.

**5. One signature per page, picked from a recipe library.** 58 working-code recipes, pick 1 signature + 2–4 quiet supporters, cost labels, reduced-motion and mobile branches included. We have ONE fixed motion template for every page (`landingScript`: reveal + Lenis + optional GSAP/three) and 928 rules *about* motion — judgment without a palette of moves to choose from. Their pages differ because the signature differs; ours differ only in tokens.

**6. Copy is written, not bracketed.** Their spec requires every headline, nav label and CTA written in full, specific, with a point of view; placeholders are banned. Our template emits `[bracketed]` placeholders by design when copy isn't supplied (generate.mjs:103) and the wireframe tells a later agent to fill them. NovaTrend: all copy bracketed.

**7. Scope discipline: hero by default.** They build a hero unless a full page is asked; fewer, stronger sections. Our landing template always emits the same 7 blocks whatever the brief says; the 18-section brief got 7 blocks because the template cannot grow sections from a brief (the store set is the only alternative, and only for ecommerce). Their scope rule is what keeps one reference design buildable in one pass.

**What V2 has that they lack — the gap is one-directional.** They have no checker, no scorer, no rules file, no tests, no theme system (89 themes), no vibe map (27 entries), no colour combos (61), no booking flows, no compliance (DPDP), no dashboards, no ecommerce with real cart logic, no install system. Their quality depends entirely on the agent reading the files. Our strength is judgment; theirs is building. The fix for V2 is to add their build method, not to replace our judgment. Nothing here suggests dropping the rules — it suggests giving the generator something to build *with*.

## Take list (proposal only — Avinash decides; nothing taken yet)

1. **The 6-step method** (brief → one reference → make it theirs → build → look-and-fix → deliver). MIT. Take the structure; write V2's own version in V2's voice.
2. **The spec-before-code step.** MIT (spec-template shape). Add a pre-build spec to `v2 generate`: every element with a full style line, a motion table, an acceptance paragraph. Our wireframe is post-build; this is the missing first half.
3. **The review rubric shape** (10 scores + blocking list + fix-the-two-weakest). MIT. Adapt it: the mechanical gate stays; add a visual rubric for the collaborating agent or a human to score from screenshots.
4. **The technique recipe format** (what/when, premium parameters, vanilla + React variants, cost label, reduced-motion + mobile notes). MIT. Write V2's own recipes in this format — starting with the ones we lack and use most: scroll-scrubbed video, seamless loop, liquid glass (Part L already has the rules), word-by-word blur-in, split-text entrances, depth carousel, magnetic hover, spotlight reveal, sticky stacking cards, marquee, floating pill nav, viewport-locked hero, 3D model hero.
5. **The media-shelf idea — not their media.** Build our own shelf: user-supplied and generated media with mood notes and contact sheets, so the generator picks by eye instead of leaving image slots for later. Do not copy their URLs.
6. **The QA checklist from shoot.py** (console errors, failed requests, overflow, fonts, videos, early frame). MIT. Fold it into deep-scan reporting.
7. **The example-prompt format** (tokens table, layer stack, motion table, responsive tiers, acceptance check). The format lives in the MIT-licensed SKILL + spec-template; the 16 prompts themselves are ©. Use the format to write full build prompts for our own 9 references, with our own values.
8. **The "one signature per page" rule.** A method rule, not a file: one signature technique + 2–4 quiet supporters, at most one heavy technique per page.

## Do not take

- The 16 example files, or their exact values (©; redistribution as a prompt collection is forbidden).
- MEDIA.md, the contact sheets, or their video/image URLs as a shelf (©; redistribution as a media collection is forbidden).
- Their brand name or voice into V2 (NO BRAND NAMES rule).
- The paid library / MCP (not in this repo).

## Limits of this study

- I read code and docs only. I did not run their skill, did not build a page with it, did not open demo.gif, and did not check whether the media URLs are alive. A build test would be the next proof step, and it needs a Claude session, not this study.
- The examples' `Source:` links point at motionsites.ai (live site, not in the repo). The MCP tools (`find_designs`, `get_prompt`) are a separate paid product, not in this repo.
- V2-side "PARTIAL" verdicts rest on grep + file reads listed above; a few (count-up on landing, media-card hover, avatar cluster) were marked partial because the string exists but the scope was not verified line by line. Treat those as "check before using", not as confirmed.
- The other agent's generator fix + neutral-ID rename was in flight during this study; the registry already shows neutral IDs (`saas-dashboard-orange`, `SOURCES.md`). Comparisons here are by content, as briefed, so the rename does not change any verdict.

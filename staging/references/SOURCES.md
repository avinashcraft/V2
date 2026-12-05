# Sources — internal provenance record (NOT shipped)

This file is the repo's only record of where its design material came
from. It exists so the rename of 2026-12-03 (neutral descriptive IDs,
no third-party brand names anywhere else) does not erase provenance.
It is INTERNAL ONLY: it is not in the npm `files` list, it does not
ship in the package, and it is not user-facing documentation. Do not
quote it in user-facing docs, CLI output, or generated pages.

The rule, from Avinash (2026-12-03): V2 takes skills and design from
its references — not their names. Everything else in the repo uses the
neutral IDs below. The MIT attribution for the 50 themes stays in
`themes/ATTRIBUTION.md` (legally required); this file does not replace
it.

Per-record source URLs for the pattern library were removed from the
shipped JSONs in the rename (they carried the library's domain). The
originals remain in the public repo's git history (everything pushed
before the rename). The collection-level sources below are enough to
trace any record: a `pat-` id maps back to its original `collectui-`
id by prefix, and the library base is given.

## 1. The 9 design references — old ID → new ID

Registry order (the order Avinash gave them). The `name` is now a
neutral description; the old name, author and source URL are recorded
here and nowhere else in the repo.

| Old ID | New ID | Old name | New name | Author | Source |
|---|---|---|---|---|---|
| costar-dashboard | saas-dashboard-orange | CoStar SaaS Dashboard | SaaS dashboard, orange risk radar | Rondesignlab | https://www.behance.net/gallery/232793477/CoStar-SaaS-Dashboard-UX-UI-Design |
| got-tea-matcha-branding | matcha-brand-green | Got Tea — Matcha Branding & Campaign | Matcha branding and campaign | skh.design | https://www.behance.net/gallery/258350175/Got-Tea-Matcha-Branding-Campaign |
| elsies-dairy-branding | heritage-dairy-cream | Elsie's Dairy Branding | Heritage dairy branding | Tantri Malini | https://www.behance.net/gallery/258486761/Elsies-Branding |
| financial-dashboard | finance-dashboard-mono | Stock Market Desktop Application UI (a Financial Dashboard) | Personal finance dashboard | fenil kakadiya | https://www.behance.net/gallery/140921729/Stock-Market-Desktop-Application-User-interface |
| two26-studio | studio-showcase-orange | Two26 Studio | Boutique studio showcase | Bogdan and Diana Apalaghiei | https://two26.studio/ |
| skeltch-stationery | stationery-foil-copper | SKELTCH Business Stationery | Business stationery, copper foil | veilis design | https://www.behance.net/gallery/258006511/SKELTCH-Business-Stationery |
| auge-xp | experience-wordmark-yellow | AUGE Experience | Digital experience, giant wordmark | AUGE XP | https://auge-xp.com/ |
| sweet-tape | tape-brand-lime | SweetTape | Tape brand, lime and forest green | SB Tape Group Sdn Bhd | https://sweet-tape.com/ |
| the-digital-third | editorial-community-red | The Digital Third | Design community, editorial pillars | The Digital Third | https://www.thedigitalthird.com/ |

Reference files renamed the same way (`staging/references/`):
`costar-dashboard-reference.md` → `saas-dashboard-orange-reference.md`;
`got-tea-matcha-branding-reference.md` → `matcha-brand-green-reference.md`;
`elsies-dairy-branding-reference.md` → `heritage-dairy-cream-reference.md`;
`financial-dashboard-reference.md` → `finance-dashboard-mono-reference.md`;
`two26-studio-reference.md` → `studio-showcase-orange-reference.md`;
`skeltch-stationery-reference.md` → `stationery-foil-copper-reference.md`;
`auge-xp-reference.md` → `experience-wordmark-yellow-reference.md`;
`sweet-tape-reference.md` → `tape-brand-lime-reference.md`;
`the-digital-third-reference.md` → `editorial-community-red-reference.md`.

Layout mappings recorded in the registry (unchanged by the rename,
only the IDs changed): `heritage-dairy-cream` → hero editorial;
`studio-showcase-orange` → landing black-type-hero;
`experience-wordmark-yellow` → landing black-type-hero;
`tape-brand-lime` → navigation floating-pill.

## 2. The pattern library — IDs, galleries, sources

- Library: CollectUI (https://collectui.com) — the pattern library
  the 17-industry patterns were harvested from (live-browser fill,
  2026-11-30; supplements + further passes). Pattern IDs were
  `collectui-<part>-<industry>-<n>`; they are now `pat-<part>-<industry>-<n>`.
  The `supp-` prefix (supplements file) was already generic and is unchanged.
- Per-record `source` URLs and `collectui_url` values were removed
  from the shipped JSONs in the rename (the values carried the
  library's domain). The `source` field is now null on those records;
  `v2 patterns` prints no source line for them. The `gallery` field
  now holds a neutral descriptor instead of a gallery brand:
  `collectui.com` → "pattern library"; `cta.gallery` → "call-to-action
  gallery"; `navbar.gallery` → "navigation gallery"; `unsection` →
  "component gallery"; `supahero` → "hero gallery".
- Other galleries named in the records: Toolfolio (a portfolio
  walkthrough cited in a note); the design-subject sites whose own
  pages were recorded (among them pizza-amici.nl, twohands.studio,
  tines.com, bannerbear.com, wastetide.ai, trevornoah.com, and others
  — the full list is the pre-rename `source` values in git history).
- Design names neutralised in the records' prose: "ConsenSys" → a
  crypto company; "Mintlify" → a docs company; "Paris By Emily" → a
  Paris travel site; the "Human, meet Agent" design's designer
  attribution (Emil Kowalski, @emilkowalski) removed from the record.
- Pattern docs renamed (`staging/references/`): `collectui-landing-patterns.md`
  → `patterns-landing.md`; `collectui-hero-patterns.md` → `patterns-hero.md`;
  `collectui-navigation-patterns.md` → `patterns-navigation.md`;
  `collectui-footer-patterns.md` → `patterns-footer.md`;
  `collectui-cta-patterns.md` → `patterns-cta.md`;
  `collectui-supplements.md` → `patterns-supplements.md`;
  `collectui-further-passes.md` → `patterns-further-passes.md`.

## 3. The 50 themes — theme set + MIT attribution

- Theme set: Hallmark (the design system the 50 themes were adapted
  from, MIT License). The full license text and attribution stay in
  `themes/ATTRIBUTION.md` — that file is legally required and was NOT
  renamed. Elsewhere the set is called the "theme library".
- The 50 theme files (`themes/<slug>/<slug>.md`) now say
  `source: "Reference: theme library (MIT), inspired by"`.
- Rule files renamed: `staging/hallmark-rules-w1.md` … `w5.md` →
  `staging/theme-rules-w1.md` … `w5.md`;
  `staging/references/theme-comparison-hallmark.md` →
  `staging/references/theme-comparison.md`.
- The "Hallmark Floor" (the theme set's floor checklist behind
  V2-1138/V2-1139) is now called "the Floor" in code, rules and docs;
  its item numbers (26a, 34) are unchanged.

## 4. Style catalogs — the other theme sources

- UI Lingo (https://uilingo.dev) — 39 themes cite its style pages.
  Theme files now say `source: "Reference: style catalog, inspired by"`;
  the vibe map license `UI Lingo (inspired by)` is now
  `style catalog (inspired by)`.
- The Design Cards (https://www.thedesign.cards) — 2 themes cite its
  style pages. Same neutral source line.
- Theme slugs renamed (the slugs named the source's brands):
  `raycast-com-like` → `dark-launcher` ("Dark Launcher");
  `resend-com-like` → `dark-literary` ("Dark Literary");
  `vercel-style` → `minimal-mono` ("Minimal Mono", parked);
  `spatial-ui-visionos` → `spatial-ui` ("Spatial UI", parked).
  Vibe entries updated: `premium-minimal-saas` → `dark-literary`;
  `launcher-productivity` → `dark-launcher`.

## 5. Component libraries — rules only, no code in the repo

- Aceternity UI (proprietary — code is a PRIVATE working copy outside
  this repo, never shipped here; V2 takes rules + install commands
  only). Now called the "animated component library" (rules
  V2-1001–V2-1007). Files renamed:
  `staging/aceternity-rules-candidates.md` →
  `staging/component-rules-candidates.md`;
  `staging/references/aceternity-extraction.md` →
  `staging/references/component-extraction.md`.
- React Bits (animated background components). Now called the
  "animated background library" (rule V2-1122). Files renamed:
  `staging/react-bits-rules-candidates.md` →
  `staging/animated-background-rules-candidates.md`;
  `staging/references/react-bits-extraction.md` →
  `staging/references/animated-background-extraction.md`.

## 6. The design guide — process gates (Part K)

- Flux Academy, "The Web Designer's Guide to AI" (15 pages) — the
  process guide behind Part K (V2-1050–V2-1063 approx.). Now called
  "the design guide"; rule tags "Flux Stage N" are now "Guide Stage N".
  Local copy renamed: `~/workspace/design-reference/flux-academy-ai-guide.md`
  → `~/workspace/design-reference/design-guide-ai.md`;
  `~/workspace/design-reference/flux-topics/` →
  `~/workspace/design-reference/guide-topics/`.

## 7. The design-engineering ruleset — motion rules (Part U)

- Emil Kowalski's 10 rules (emilkowalski/skills) — the motion rules
  behind Part U (V2-1128–V2-1137). Now called "the design-engineering
  ruleset". The skill itself lives outside this repo
  (`~/workspace/custom-skills/emil-design-eng/`); only the in-repo
  mentions were renamed.

## 8. What was NOT renamed (and why)

- `themes/ATTRIBUTION.md` — MIT attribution, legally required.
- Older `staging/PENDING-CHANGES.md` sections (§1–§40) and older
  `CHANGELOG.md` entries — history, not rewritten (Avinash's word).
  They still carry the old names; that is the record of what was done
  then, not the current repo.
- Historical snapshots (`staging/SKILL-v0.4.0.md`,
  `staging/CHANGELOG-v0.4.0.md`, `staging/detection-rules-v1.md`,
  `PUSH-MANIFEST-v0.4.0.md`, `staging/README-v0.4.0.md`) — same reason.
- Library dependencies the code vendors (Lenis, GSAP, three.js,
  Motion One, ECharts) — named as imports, not as design sources.
  IDE integration targets (Claude Code, Cursor, VS Code, and the rest)
  — product integrations, not design sources. The user's own names
  (V2, the demo brands, the theme names V2-540 covers) — V2's own.
- Design-style words that are movements, not brands: bauhaus, memphis,
  brutalism/neubrutalism, and the like.

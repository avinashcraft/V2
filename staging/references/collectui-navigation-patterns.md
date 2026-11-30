# CollectUI — Navigation Patterns (§33 + live-browser fill)

Source: https://collectui.com/designs/navigation-ui-design-inspiration
("Navigation UI Design Inspiration")
Harvested: 2026-11-30 (text fetch, §33) + live-browser fill 2026-11-30.
Machine-readable index: `industry-patterns.json` (v2).

## Why this one matters most

Avinash's words: "main jo humari weakness thi navigation yaha se
dekho." Navigation IS a known V2 weakness — mobile nav was NovaTrend
GAP-6 (fixed in §31 with a hamburger), nav variants per vibe came in
§32 (edge / centered / minimal), and the generator still has exactly
three nav variants. This file is the start of the pattern library that
grows it.

## Live-browser harvest (2026-11-30) — 54 designs

Three category pages, all opened in a live browser and recorded in
detail view:

- **Navigation category** — 25 designs (all of page 1 + first card of
  page 2; the category has 2 pages, 32 designs total). The remaining
  page-2 cards were scanned in outline only (Features/Why/Blog/Docs
  mega-menu, Quno Tasks dashboard sidebar, Korean blog, email-app
  sidebar, "Using Luma" side index). All 25 sourced from X via "Best
  Designs On X" — no Dribbble link for any. No hex codes and no
  font-family names published for any; palette visual-descriptive
  only where the design was actually seen.
- **Header Navigation category** — 16 designs, both pages fully (see
  H1–H16 below). All are short looping videos; 1–3 frames observed
  each.
- **Mobile Menu category** — 13 designs, fully (see M1–M13 below).
  All are short looping videos; 1–3 frames observed each.

**Honest limit on the navigation category:** the full per-design
detail of the navigation-category handoff was compacted out of the
conversation before the fill, and it is not recoverable from the
database (checked: no stored copy). What survives is the 9 designs
identified by name below + the type/industry counts. The other 16 of
the 25 are recorded here as "unverified (detail not preserved)" —
never reconstructed or guessed. Their design-page URLs are likewise
not preserved. The header-navigation and mobile-menu designs below
are complete (their reports were saved as files).

### Navigation category — identified designs (9 of 25)

| # | Design | Designer | Industry | Nav type | Distinct |
|---|---|---|---|---|---|
| 1 | "Floo" — polar image mega-menu | kev @koppkev | travel | top bar + mega-menu over a polar image | Same design as header H1 (5 nav experiments in one video) |
| 2 | "Flood Navigation" — menu floods with a new image per item | @details_so | travel | top pill nav + image-filling dropdown | Same design as header H3 — RECORDED as the travel navigation pattern (`collectui-navigation-travel-01`) |
| 15 | Collapsing table-of-contents | Noe | editorial/blog | sticky side index / collapsing TOC | Closest live analogue to the §33 "Catalogue index" (not named that) |
| 18 | Navbar indicator on a Bézier curve | Jerry @JerryDizs | unverified (nav demo) | top bar with travelling active indicator (Bézier curve path) | FOUND live — the §33 Bézier design, confirmed by the live view (`collectui-nav-bezier-9f343652`, now `verified: live-browser`) |
| 25 | Projects nav — Atomix UI bottom floating dock, Projects selected | OPM @mihirtwt | unverified (UI product) | bottom floating dock | FOUND live — the §33 Projects nav (`collectui-nav-projects-67e80690`, now `verified: live-browser`). NOTE: the live view shows a bottom floating dock, not the sheet's "dark, serif, sparse section nav" — live wins. |
| — | Floating black pill nav | Matt | agency/portfolio | floating pill (top) | — |
| — | Raycast command-palette search | (not recorded) | AI tools / productivity | command palette (Cmd+K wayfinding) | RECORDED as the ai-tools navigation pattern (`collectui-navigation-ai-tools-01`) |
| — | PlayStation-themed navbar | (not recorded) | gaming | top bar (PlayStation-themed) | RECORDED as the gaming navigation pattern (`collectui-navigation-gaming-01`) |
| — | Interfere sidebar | Jakub Krehel | SaaS | sidebar | RECORDED as the saas navigation pattern (`collectui-navigation-saas-01`) |

The other 16 of the 25: industry unverified, per-design detail not
preserved (see honest limit above). Nav types seen across the 25: top
bar, mega-menu, floating pill (top and bottom dock), bottom bar/tab
bar, sidebar, command palette, sticky side index.

### Header Navigation — 16 designs (H1–H16, complete)

Base URL: `https://collectui.com/designs/header-navigation-ui-design-inspiration/<uuid>`.
All "Spotted by Best Designs On X". No font family stated anywhere; no
hex sampled — palettes are colour descriptions only. X links are the
"View on X" URLs from the detail pages (x.com itself returned 403 in
the cloud browser, so the posts were not independently viewed).

| # | Design (uuid) | Designer | Industry | Nav type | Distinct / motion observed |
|---|---|---|---|---|---|
| H1 | 0d9a04c3-df46-452a-ba9e-a302a8c0eb8f | kev @koppkev | travel ("Floe" — Voyages, Activities, Journal) | top pill header nav; video cycles 5 hover/morph experiments (01 Glass Card, 02 Poured Glass, 03 Growing Bar, 04 Tile Morph, 05 Unfold) | Five nav treatments in one video; only the "Poured Glass" state captured in the observed frames |
| H2 | ce40138a-74a9-4d57-94e9-8176251c9c85 | Sean Galt @seanaiux | unverified (dark desktop/dashboard demo) | bottom dock (macOS-style), glowing | The dock glows — orange light follows the hovered icon |
| H3 | 2dd33f30-ff82-49c9-a79d-b80daac7ae9c | Details @details_so | travel (surf — Stay / Surf / Explore) | top pill nav; dropdown fills with a new image per item | The dropdown is a photograph that changes per menu item — RECORDED as the travel navigation pattern |
| H4 | 86c49361-d794-4f21-ae48-f3cd4a61fc72 | Matt @Matthias_Oel | agency (architecture/design studio — Projects, Studio, Journal) | top bar + image-card mega-menu | The mega menu is a row of editorial image cards, not a link list |
| H5 | 733e9ab8-c15c-415c-8003-f4b194c85fef | Eduard Bodak @eduardbodak | unverified (minimal Service / Work / Connect site) | minimal text header nav, stays in place during Swup JS page transitions | The feedback is a loading circle next to the nav + a loading cursor state — the nav never moves |
| H6 | 0b50c98b-05c0-436a-8900-eb10b06ade3b | Matt @Matthias_Oel | unverified (Framer component demo) | floating "Dynamic Island" pill nav, tucks away on scroll | Hovering an icon expands it into a labelled pill ("Lab") |
| H7 | 3af54624-d7a0-4b51-b185-1e88b7d5246e | kev @koppkev | travel (Explore / Experiences / Destinations; canyon/mountain site) | top nav + morphing dropdown (list + photo panel) | The dropdown morphs into a combined list + photography panel |
| H8 | 485b9abd-ca08-4480-b023-ed07c37fe67d | Kopp @koppxo | travel (same Inspo/Vault travel site as H7) | top nav + dropdown (motion fine-tuned) | Presented as a screen recording inside the Inspo app with a rainbow-gradient frame; dropdown closed in the observed frame |
| H9 | e82e5f0c-5ac8-4fea-b0b1-f9c6648bd699 | Mona @mona_biasia | AI tools / SaaS (Offloop — AI agents for teams) | top header nav + dark frosted-glass mega menu | The mega menu pairs a feature list with a live integration-icon grid |
| H10 | 94559fca-52a8-46ad-bb69-d4f2b87e3d8b | Jesse @jesse_vermeulen | unverified (generic corporate site) | centred top nav + liquid-glass dropdown | The dropdown's glass visibly distorts/refracts the photograph behind it |
| H11 | ec9b087e8-59ea-499d-bd0c-33c9d811c365 | Renzo Bianchi @renzobianchi_ | unverified | one morphing pill (icon bar ↔ search field in place) | The craft is explicitly in duration, easing and stagger ("Design engineering is often just taste + timing") |
| H12 | 1859d1a8-7cda-4d8b-9755-fcd8a605dceb | Swami @SwamiMalode | unverified (Home / Changelog / Career / About tabs) | floating pill tab bar; vivid orange-red "gooey" active pill slides and stretches between tabs | FOUND live — the §33 Gooey navbar (`collectui-nav-gooey-1859d1a8`, now `verified: live-browser`). Take the travelling highlight only — the goo is a blur filter, banned (V2-006). |
| H13 | 8fad9538-6302-4a4a-9ca8-feab02f73887 | Christina @Suupercharged ("Post by") | SaaS (DOSS — manufacturing/ERP) | top nav + large multi-column mega menus | Two different mega menus on one dark nav (link-column Resources menu + product-card Products menu) |
| H14 | 1c117c9f-eabe-4793-86ce-3f4051a870fe | Mason Price @masonwenlaunch | agency (WenLaunch design studio) | fixed floating black pill nav | The pill nav carries a live local-time clock ("LA, USA") next to the call-to-action — RECORDED as the agency navigation pattern (`collectui-navigation-agency-01`) |
| H15 | bed96e06-5afa-487a-bef8-e29daae5e1bc | Widya Bayu W @RalconStudio | AI tools / agency (Sanjaya — AI automation) | top nav bar; hover animates a vertical divider + hairline | The hover interaction is a moving divider, not a colour change |
| H16 | 4fbe8637-bcfc-4cb4-a591-0af60cf1a19f | Hamza A. @HamzaInstantly | AI tools / SaaS (Highframe — B2B AI automation) | top nav + mega-menu dropdown (2×3 solution grid) | The mega menu's headline plays on the word "boring" in italic serif against a dark, green-accented hero |

### Mobile Menu — 13 designs (M1–M13, complete)

Base URL: `https://collectui.com/designs/mobile-menu-ui-design-inspiration/<uuid>`.
All short looping videos; 1–3 frames observed each. No font family
stated; no hex sampled. **The §33 Mobile Menu gap (0/5) is now
closed.**

| # | Design (uuid) | Designer | Industry | Nav type | Distinct / motion observed |
|---|---|---|---|---|---|
| M1 | 5dbeab78-e4e4-4837-9d4a-71f049ee8591 | CatsJuice @cats_juice | AI tools (CommaAgents AI-agents app) | bottom tab bar whose overflow expands into a menu card | Real-device recording; the tab bar grows a "Needs review" pill instead of a static bar |
| M2 | 94288185-a9d8-46f9-9ebc-023b6041b08e | longjohn @orevbajohn_ | unverified | circular "+" button morphs/expands into a full grid menu | "Menu Morph" — the whole menu is one morphing shape; button becomes menu (and the close control) |
| M3 | 16d7fba5-4600-466a-9459-ce99a47760ed | Shiro @pakashiro | unverified | bottom tab bar whose mesh bends (CAMeshTransform) | "Bendable bottom tab bar" — the bar warps like rubber; the selected segment lifts and tilts |
| M4 | 784c73f0-9667-4ed6-a9c5-d00b30a1a23c | Miru @MiruDaws | unverified ("Zuri" app) | floating pill tab bar; grey highlight pill slides between tabs, icons animate outline ↔ filled | Hand-drawn-style custom icons (house with door, list, smiley) |
| M5 | 1fcc7fd0-dcea-4eac-8150-2578c530407c | Edo @edo_lunardi | unverified | floating liquid-glass pill tab bar | The refraction — a wider glass rim bends the fluid behind it with chromatic dispersion at its edge |
| M6 | b0a5fdb2-cf90-49b9-bffd-48d170d32de6 | Abhishek Bariya @abhishekbariyaa | unverified | circular floating action button; opens into a fan of items (per grid preview) | The whole nav is one glowing dot at the screen corner |
| M7 | 00f461ac-7c78-4d72-a272-eb57d7e5c6d1 | Elia @eliakuratli | unverified | pill tab bar; white pill indicator slides and expands to the selected tab | "Switching tabs should feel this clean" — the white pill grows to wrap icon + label |
| M8 | f63b81f4-592f-432d-921a-12d7d8d12e5b | Jordan Amblin @JordanAmblin | unverified (quicklinks/snippets productivity app) | bottom tab bar + one unified search sheet | One search replaces two confusing searches; real-device recording |
| M9 | 851ceaa2-1a6b-4c5b-9574-f7089a253d13 | prosku.a @proskuaaa ("Post by") | unverified | navbar that hides while scrolling, reappears on scroll up | The nav disappears entirely on scroll, leaving just an avatar floating button |
| M10 | 161e7c28-db8b-4a19-a474-cc0ac83e77bc | Adam KP @AdamKPx | unverified (calendar/journal app) | floating liquid-glass toolbar at the bottom (pill + round "+" button) | The toolbar is two separate glass pieces rather than one bar |
| M11 | 0f1ab84a-5efa-48db-81eb-30ebc2acbb1b | Adam KP @AdamKPx | unverified (AI-assistant app) | floating pill tab bar; grey pill highlight slides to the selected tab | A soft, airy, light glassy pill bar — the post itself asks what the style is called |
| M12 | 8e2209db-c834-4c0d-8244-8f5e3e91dbc4 | Will Thomson @willthomson__ | agency (Over-Stimulated, design-engineering studio) | "Menu" button top-right opens a full-screen overlay (toggles to "Close") | The menu is a complete studio dossier (services, philosophy, contact, live NZT clock), not just links |
| M13 | 22d976b2-4252-4108-b965-98b78595369b | Ali @HeyAliux | entertainment (video editor) | bottom pill tab bar + circular "+" expands it into a tool grid | "Expandable Tab Bar" — a tab bar that becomes a full video-editing toolbar (Trim, Crop, Enhance, Text, Audio, Speed…) |

## Named-designs check — the 9 §33 nav designs vs the live harvest

| §33 design | Live result |
|---|---|
| Bézier indicator (Jerry @JerryDizs, `9f343652`) | **FOUND** — navigation #18. `verified: live-browser`. |
| Gliding tab highlight (Kailash @kail_designs, `bf71a0fa`) | NOT seen as the named design. The behaviour (a highlight pill sliding between tabs) WAS observed in mobile-menu M4, M7, M11 — recorded as a pattern behaviour, not as this design. |
| Projects nav (OPM @mihirtwt, `67e80690`) | **FOUND** — navigation #25 (Atomix UI bottom floating dock). `verified: live-browser`. Live description differs from the sheet — live wins. |
| Gooey navbar (Swami @SwamiMalode, `1859d1a8`) | **FOUND** — header H12. `verified: live-browser`. Take the travelling highlight only (V2-006). |
| Scroll Island (SHARIAR @shariar_design, `370324eb`) | NOT seen as the named design. Closest live analogues: H6 Dynamic Island nav (tucks away on scroll) and M9 hide-on-scroll nav. |
| Catalogue index (Bema @bemiiis, `d12510a3`) | NOT seen as the named design. Closest live analogue: navigation #15 (Noe's collapsing table-of-contents) and the page-2 outline "Using Luma" side index. |
| Metadata-chip bar (Ilya Miskov @ilyamiskov, `cbefe0d1`) | NOT seen as the named design. The command-palette TYPE was seen (Raycast in the navigation category; H11 morphing nav with search). |
| Base UI Command (Pasquale Vitiello @pacovitiello, `31f84a41`) | NOT seen as the named design. Same note as above. |
| Less boring scrollbars (Lucas Jin @lucashjin, `905e2d60`) | NOT seen. No live analogue observed. |

**3 of 9 found, 6 not seen.** The 3 found are marked `verified:
live-browser` in `unassigned`; the 6 keep `verified:
third-party-sheet` with a `live_check` note. In
`industry-patterns.json` each design's id embeds its UUID
(`collectui-nav-<name>-<uuid-first-8>`), so the UUIDs in the tables
below are the JSON keys.

## Industry patterns recorded (navigation)

- **travel** — `collectui-navigation-travel-01` (Flood Navigation, H3 / nav #2).
- **agency** — `collectui-navigation-agency-01` (WenLaunch floating black pill, H14).
- **saas** — `collectui-navigation-saas-01` (Interfere sidebar, Jakub Krehel).
- **ai-tools** — `collectui-navigation-ai-tools-01` (Raycast command palette).
- **gaming** — `collectui-navigation-gaming-01` (PlayStation-themed navbar).
- Every other industry — no recorded navigation pattern yet. All five
  recorded nav patterns are type gaps (V2-1163): none is exactly
  edge / centered / minimal, so the generate names them and keeps the
  vibe's nav variant.

## §33 text-fetch record (retained — 9 designs, all visual-unverified at the time)

Same SPA wall: every category page and every individual design URL
returns only the sponsor shell to a text fetcher, and `site:` searches
return zero individual design pages. The ONLY source that yielded
verbatim CollectUI design URLs was an external reference sheet —
rakshit-737/portfolio `docs/collectui-improvisation-prompt.md`, whose
author pulled the URLs from collectui.com on 2026-09-07. Titles,
designers and X links below are as cited in that sheet. Category sizes
as of 2026-09-07 (same sheet): Navigation 16, Header Navigation 5,
Mobile Menu 5 — 26 core nav designs total.

| # | Source (verbatim CollectUI URL) | Title — designer | Nav type (as described) | Industry | Live status |
|---|---|---|---|---|---|
| 1 | https://collectui.com/designs/navigation-ui-design-inspiration/9f343652-7a1e-487e-b5ff-278ef0da84b6 | Navbar indicator on a Bézier curve — Jerry @JerryDizs ([X](https://x.com/JerryDizs/status/2092359439793705232)) | top bar with travelling active indicator (Bézier curve path) | unverified | FOUND live (nav #18) |
| 2 | https://collectui.com/designs/navigation-ui-design-inspiration/bf71a0fa-3cd9-45f2-93e1-8322a43e2863 | Gliding tab highlight — Kailash @kail_designs ([X](https://x.com/kail_designs/status/2060051529835688054)) | tab bar with one gliding highlight under the active item | unverified | NOT seen live |
| 3 | https://collectui.com/designs/navigation-ui-design-inspiration/67e80690-2ed1-4482-b0af-119f3cb25883 | Projects nav — OPM @mihirtwt ([X](https://x.com/mihirtwt/status/2016164301329871130)) | section nav (portfolio projects nav); "dark, serif, sparse" | unverified | FOUND live (nav #25) — live shows a bottom floating dock, not the sheet's description |
| 4 | https://collectui.com/designs/header-navigation-ui-design-inspiration/1859d1a8-7cda-4d8b-9755-fcd8a605dceb | Gooey navbar — Swami @SwamiMalode ([X](https://x.com/SwamiMalode/status/2094065656648134690)) | header nav with morphing/travelling highlight between tabs | unverified | FOUND live (H12) |
| 5 | https://collectui.com/designs/scroll-animation-ui-design-inspiration/370324eb-683d-497d-879d-012a7b594e79 | Scroll Island — SHARIAR @shariar_design ([X](https://x.com/shariar_design/status/2046252889447039253)) | floating pill/chip nav showing the current heading (scroll-driven) | unverified | NOT seen live |
| 6 | https://collectui.com/designs/scroll-animation-ui-design-inspiration/d12510a3-8ec5-4f8a-8142-b859053589f8 | Catalogue index — Bema @bemiiis ([X](https://x.com/bemiiis/status/2088828952944988464)) | sticky side index / scroll-spy rail | unverified | NOT seen live |
| 7 | https://collectui.com/designs/command-bar-ui-design-inspiration/cbefe0d1-9a34-4e5c-b3db-15dfec02264a | Metadata-chip bar — Ilya Miskov @ilyamiskov ([X](https://x.com/ilyamiskov/status/2087550129976787173)) | command bar / command palette (keyboard wayfinding) | unverified | NOT seen live |
| 8 | https://collectui.com/designs/command-bar-ui-design-inspiration/31f84a41-5e56-44ca-a09d-3175e9fcd0dd | Base UI Command — Pasquale Vitiello @pacovitiello ([X](https://x.com/pacovitiello/status/2001972145413656601)) | command bar / command palette; masked overflow fade at list edges | unverified | NOT seen live |
| 9 | https://collectui.com/designs/scroll-animation-ui-design-inspiration/905e2d60-4c25-4a4b-825b-182498f0f872 | Less boring scrollbars — Lucas Jin @lucashjin ([X](https://x.com/lucashjin/status/2091183304506507434)) | scrollbar as position/section indicator (wayfinding chrome) | unverified | NOT seen live |

## What NOT to bring back (from the same reference sheet)

The sheet's own "What NOT to bring back" list agrees with V2's rules
and is recorded here so a later wiring pass does not re-import it:

- Gooey / blurred navbars — take the travelling highlight only; the
  goo is a blur filter, and blur-as-glass is banned (V2-006).
- Liquid-glass nav, photo navbars — rejected in that portfolio's
  rules; same stance here (no invented-glass nav, no photo-as-nav).
  (Note: the live harvest shows liquid-glass navs are a real, common
  pattern — M5, M10, H10, H11 — but V2's stance stands until Avinash
  says otherwise; they are recorded as seen, not as templates.)

## What to take from it (apply, not store)

- Nav types the library is built to recognise (once seen, not
  before): top bar with travelling indicator, gliding tab highlight,
  floating pill / scroll island, sticky side index / scroll-spy,
  command palette, mega-menu, hamburger + full-screen overlay, bottom
  bar, sidebar. Only a type that is exactly an existing generator
  variant (edge / centered / minimal) is applied by the generate
  (V2-1163); every other type is a named gap ("no template variant
  yet") — a floating pill is never silently remapped to "edge".
- The travelling-highlight behaviour is now confirmed by live
  observation in three places (Bézier #18, Gooey H12, mobile sliding
  pills M4/M7/M11): the active item is shown by a highlight that
  moves, not by a static colour swap. Whether it becomes a generator
  variant is a later decision — not from these descriptions alone.
- The Mobile Menu gap is closed (13 designs). The remaining coverage
  gaps: navigation category page-2 cards 2–8 (outline only), and the
  16 unverified navigation-category designs whose detail did not
  survive compaction (see honest limit above).

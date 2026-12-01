# CollectUI supplements — navbar.gallery, CTA.gallery, Unsection, SupaHero (2026-12-01)

The four galleries below are SEPARATE sites, not CollectUI categories.
Approved by Avinash 2026-12-01 (answers 4-A + 5-A). Harvested by text
fetch + third-party reviews — **no design in this file was seen live in
a browser by this harvest**. Machine-readable index:
`industry-patterns-supplements.json` (new slots only; the merge into
`industry-patterns.json` happens in the later wiring job — neither this
file nor its JSON is read by the generator).

## 1. navbar.gallery — navigation only

- URL: https://navbar.gallery/ — sponsored by Mobbin; "the footer.design
  of navbars".
- 9 types: static/sticky, dropdown/flyout, mega menu, side bar menu,
  search bar, announcement bar, full screen menu, breadcrumbs, tabs.
  Dedicated mobile route: navbar.gallery/mobile-navigation.
- Agent channels: an `llms.txt` maps core pages, types, styles and blog
  guides; no MCP, no export.
- Text-fetch result: the homepage returns the Mobbin sponsor shell only
  (10 lines) — no gallery content to a text fetcher. Names below come
  from the Design Atlas review (2026-09-25) + the @tranmautritam
  niche-galleries wiki (2026-05-18).
- Named examples (desktop): Supaste, Chesapeake Plywood, Velt, Clonix,
  Aveon, Orchid, Cloudflare, ConsenSys. Mobile navigation: Cal.com,
  Metalab, Butterly, RRE, GoFundMe-like layouts.
- **New slot fill: crypto.navigation — ConsenSys** (the Ethereum/web3
  company; its navbar is the crypto navigation pattern). `nav_type`
  unverified — no review states which of the 9 types it is; needs a
  live view.

## 2. CTA.gallery — CTAs only

- URL: https://cta.gallery/ — curated CTA gallery, 500+ examples (per a
  2026-11-15 walkthrough). Categories: Button, Call-to-Buy, Download,
  Form, Modal/Pop-up, Navigation, Newsletter, Pricing/Subscription.
  Filters by industry + light/dark mode.
- Agent channels: none (no MCP, no export). Mixes sponsored Webestica
  templates with the organic gallery — the 4 sponsor templates seen
  (Overtake, Kraftline, Draftr, Pixera) are EXCLUDED from the designs
  below.
- Text-fetch result: the homepage IS server-rendered — the full
  "Freshly added CTA's" list (36 organic names + live-site URLs) was
  read directly on 2026-12-01. The CTA TYPE per card is NOT shown in
  the text fetch — types below come only from the Toolfolio Threads
  walkthrough (2026-06-20), for 5 designs.
- Walkthrough-typed designs: **Paris By Emily** (Button, travel — beige
  card, hero image, "Live the Paris you've only seen on screen."),
  **Moremud** (Call-to-Buy, pet-care D2C — dog holding a bottle, "WE
  DON'T MESS WITH THEIR NOSE"), **Cursor** (Download, AI devtools —
  "Download for macOS"), **Victoria Lavine** (Newsletter, romance
  author — pink "VICTORIA'S PLOTTING SHED", "Fall in love laughing"),
  **Droplette** (Pricing/Subscription, AI design tool — $9 one-time,
  minimalist dark UI).
- **New slot fills: food.cta — pizza-amici; agency.cta — Twohands;
  travel.cta — Paris By Emily (Button); editorial.cta — Victoria
  Lavine (Newsletter).**

### CTA.gallery "Freshly added" — all 36 organic names (text-fetch, 2026-12-01)

Type + industry unverified for every row except the 5 walkthrough
designs above — they need a live view for type/industry assignment.
Names + live-site URLs are verbatim from the homepage fetch.

| Design | Live site |
|---|---|
| Safds | https://safds.com/ |
| Tryclucky | https://tryclucky.com/ |
| plnty | https://plnty.app/ |
| Aya | https://aya.nl/ |
| Augustus | https://augustus.com/ |
| Get-ripe | https://www.get-ripe.com/ |
| Jemini | https://jemini.co/ |
| Lockerland | https://www.lockerland.com.au/ |
| Eatsnackish | https://eatsnackish.com/ |
| Hello World Studio | https://www.hello-world.studio/ |
| SVZ | https://www.svz.io/ |
| Hiartem | https://hiartem.com/ |
| counterpublic | https://counterpublic.org/ |
| Bannerbear | https://www.bannerbear.com/ |
| pizza-amici | https://www.pizza-amici.nl/ |
| Northeasttomato | https://northeasttomato.com/ |
| Thenavia | https://www.thenavia.com/ |
| Heronaiapp | https://heronaiapp.com/ |
| Eternalblue | https://eternalblue.co.nz/ |
| Native Security | https://www.native.security/ |
| Twohands | https://www.twohands.studio/ |
| Wastetide | https://www.wastetide.ai/ |
| Sapphicindex | https://sapphicindex.com/ |
| Fctrylab | https://fctrylab.com/ |
| Builderstable | https://builderstable.net/ |
| Lxlcreative | https://www.lxlcreative.co.uk/ |
| Journey digital | https://journey-digital.com/ |
| Designbomb | https://www.designbomb.it/ |
| Kronborg | https://kronborg.dk/ |
| Tines | https://www.tines.com/ |
| Numa | https://numa.uprock.pro/ |
| Animos | https://animos.app/ |
| Trevornoah | https://www.trevornoah.com/ |
| Studioloop | https://www.studioloop.com.br/ |
| Wearedirect | https://www.wearedirect.co/ |
| Quatrecentquatre | https://quatrecentquatre.com/en |

## 3. Unsection — every section type

- URL: https://www.unsection.com/ — 5,680 sections + 90 community
  (RefTrove review 2026-11-21). Categories: hero (823), feature
  (2,203), pricing (178), testimonial, CTA, FAQ, footer, team,
  portfolio, blog, contact, logo, navbar, newsletter.
- **The only supplement that publishes hex colours + fonts per section
  page** (each section page lists its hex values + font names; a Fonts
  tab indexes 350+ typefaces). MCP server:
  https://www.unsection.com/mcp (streamable HTTP, OAuth, 4 read-only
  tools: search_sections, get_section, build_section, list_filters;
  search needs Pro). Free tier: 30 sections/category, 5 builds/week;
  Pro $9/month, Lifetime $99 once. Browsing past the first screen
  needs a free account.
- Text-fetch result: the homepage returns ads only (16 lines) — no
  gallery content. The one named section below comes from the RefTrove
  review (the reviewer opened the section page).
- Named section: **Privy pricing section** (crypto — tagged by style,
  industry, type, layout and elements; TWO hex colours listed on the
  section page, values NOT captured in the review; fonts **FFF Acid
  Grotesk Normal + Source Sans Pro**; added 2026-11-18; link to the
  live page). crypto.cta is already filled in the main library, so
  Privy is recorded as an alternate in `unassigned`.
- **No new slot fills from Unsection in this pass** (only one named
  section, and its slot is filled). It is the richest future source:
  a live-browser or MCP pass over its hero/CTA/navbar/footer
  categories could fill the food/fitness/travel/shopping gaps — needs
  a Pro account for MCP search or a live-browser pass (NOT done here).

## 4. SupaHero — hero sections only

- Site: supahero.io (spelled S-U-P-A-H-E-R-O; now part of
  ScreensDesign). ~573 hero pages in one grid, no filters/tags,
  searchable by name only. Each entry page: site name, one-line
  description, date, Visit Website link. NO font or colour details
  anywhere. Mixes live company sites with Framer template demos (21
  templates) — templates are listed, never recorded as shipped heroes.
- Text-fetch result: supahero.io was NOT fetched directly in this pass
  (no verbatim URL available to the harvester) — recorded via the
  RefTrove review (2026-11-21), which counted 573 entry links in the
  homepage HTML.
- Named heroes: **Stripe, Linear, Figma** (saas — slots filled →
  alternates), **Better Stack, Zed** (saas/devtools → alternates),
  **Dribbble, Zenblog** (industry unverified).
- Framer template demos among the entries (NOT patterns): Nollie,
  Futureblox, Arpeggio, Dashfolio Neo, Prestige, Captured, Fabrica,
  Hypeblox, Gallereee, Folioblox (×3).
- **No new slot fills** (every named hero maps to an already-filled
  slot or an unverified industry).

## New slot fills (5) — for the later merge

| Slot | Pattern id | Design | Gallery |
|---|---|---|---|
| food.cta | supp-cta-food-01 | pizza-amici | CTA.gallery |
| agency.cta | supp-cta-agency-01 | Twohands | CTA.gallery |
| travel.cta | supp-cta-travel-01 | Paris By Emily (Button) | CTA.gallery |
| editorial.cta | supp-cta-editorial-01 | Victoria Lavine (Newsletter) | CTA.gallery |
| crypto.navigation | supp-nav-crypto-01 | ConsenSys | navbar.gallery |

## Honest limits

- Nothing here was seen live in a browser by this harvest.
  `verified` is "text-fetch" (name + live-site URL read from the
  gallery homepage) or "third-party-review" (described in a review /
  walkthrough) — never "live-browser".
- No hex sampled anywhere in this pass; the only fonts recorded are
  Unsection's Privy section fonts (FFF Acid Grotesk Normal, Source
  Sans Pro) from the RefTrove review. Palette stays null on every
  supplement entry.
- CTA.gallery card types are unverified except the 5
  walkthrough-typed designs. navbar.gallery nav types are unverified
  for every named example. SupaHero hero types are unverified (no
  layout notes on entry pages).
- The 22 unmapped CTA.gallery names are listed with live URLs only —
  type + industry need a live view.

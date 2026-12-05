# Pattern library — further passes over the known gaps (2026-12-01)

Approved by Avinash 2026-12-01 (answer 5-A). This file records what the
text-only pass attempted and what still needs a live browser. **0 new
pattern library designs were verified by text in this pass** — nothing was
invented to fill the tables.

## What was attempted by text (this pass)

- the pattern-library site hero-section search → designer profile
  pages + category shells only; no individual design URLs for hero
  pages 3–7.
- `"the pattern-library CDN" amplify_video` search → zero CDN video URLs
  returned (the §33 clips came from general search; no new clips
  surfaced for the gap pages).
- Designer profile pages are indexed (kaolti, keithdavisyoung,
  Yogesh13, lanDAOdao, estudiosantarita) but return the SPA shell to
  a text fetcher; only tag lists show in search snippets.

## Why text cannot do these passes

pattern library is a client-rendered SvelteKit SPA: every content route
returns the sponsor/ad shell to a non-JS fetch, and
`/categories/__data.json` returns `{"type":"data","nodes":[null,null]}`
(confirmed by an independent harvest, LoudFace 2026-11). Even
known-good individual design URLs return the shell (§33 controls).
Pagination, card opening and design detail all need a JS-executing
browser.

## Remaining live-browser passes (0 — all done)

| Pass | Pages | Remaining designs |
|---|---|---|
| Footer pages 2–3 | **DONE 2026-12-01 — 42 designs (24 + 18), see below** | 0 |
| Hero page 2 remainder + pages 3–7 | **DONE 2026-12-01 — 119 designs (site total 149, not 168), see below** | 0 |
| Landing pages 3–12 | **DONE 2026-12-01 — 232 cards, 213 unique, see below** | 0 |
| Navigation page 2, cards 2–8 (detail) | **DONE 2026-12-01 — 7/7, see below** | 0 |

Total: **0 designs remaining.** All further passes are harvested and
merged into `industry-patterns-supplements.json`. Next step is wiring
the new patterns into the generator (§36), then the final push.

## Live-browser results — hero pages 2–7 (2026-12-01, 119 designs, cloud browser Env 1)

The site has 149 hero designs in total, not 168 — pages 1–6 have 24
each, page 7 has 5 (Next disabled). Skipping the first 30 (page 1 +
page 2 items 1–6), the remainder was 119 (numbered 31–149). One
duplicate deduped: "Automated Interaction That Drives Results" in
light (p5 #98) and dark mode (p6 #130) — one entry, both modes noted.
A few thumbnail-only wordmarks may be misread by a letter (e.g. Fy…,
Safened, PixMetrics) — noted on the entries. Recorded in
`industry-patterns-supplements.json`: **118 unique designs — 4 new
fills + 114 alternates in `unassigned`**. Fills: travel → nature
travel app (teal lake + phones), real-estate → interior-design studio
(three warm interior photos), education → SevenLabs (professors, blue
wireframe), entertainment → film hero ("We craft films that stay with
people"). No hex, no font names anywhere. Cards were listed, not
opened — no per-design detail URLs.

Page 2 remainder (18): Studio Pond · [halftone portrait] · [floating
app-screens studio] · unroot · [one street, one storm, two prices] ·
[Attribution AI] · AIQ · [The set, on a phone screen] · [design
partner AI/SaaS/Web3] · [hiring platform] · Relay · [AI agents] ·
[content / organic traffic] · [From Manual to Magical] ·
[compliance workflow] · clean june / that25 · [Solutions Claude] ·
[Structure Your Compute Requirement]. Page 3 (24): Prismatic ·
[community workspace Fy…] · [SaaS creation] · [inference API] ·
Museum · Denver · Market & Runway · [music library] · prime EV
charging · [task workflow] · [security] · Bridgetown Research ·
[precision globe] · Conduit · Safened · Highform · Jamstack · [all your
tools] · [Design with ease] · Fontin · SevenLabs · [Framer nature
frame] · [Mac app integrations] · NetCard. Page 4 (24): Scratch ·
[Rebooting the Creative Connection] · The Signal · Tiro.ai · [Craft in
3D] · Openward · [January design recap] · [terminal-to-agent toolkit] ·
Eighty Seven · [Security & Safety Agentic AI] · [Generate Better Data] ·
[Natural AI interaction] · Minto · [full-stack design/dev partner] ·
ExpressGrow · Endox · [Future guided Humans/machine] · REAM · [custom
onboarding] · [stop chasing approvals] · Canton Foundation · aindesk ·
[pipelines platform] · [work in progress +40K]. Page 5 (24): DawniFy ·
[Automated Interaction That Drives Results] · Templatoria · [gradient
maker] · [See Ideas Take Shape] · Fluid · [payment network] · Sevio ·
[vintage objects] · [AI chat] · [AI Suite Small Teams] · Sigtal
Software Solutions · PixMetrics · [outcome hero] · [Where Intelligence
Ventures] · [human relationships in the age of AI] · Street Style ·
[recruitment gateway] · [AI-Powered Cybersecurity] · [navigate with
smarter data] · VIBE · Swift Payments · [crypto payments] · [Live
More. Do More Now]. Page 6 (24): wantex · Nolan Barrett · Ümit ·
[Echoes of the Concrete Wave] · [film hero] · [delegate work coding
agent] · [future of energy] · [black silk waves] · [nature travel app] ·
Descent · [forecasting WebGL] · Voyrd · [Optimizing Photons] · Open ·
[eye/software] · Flow · [first email provider AI Agents] · [browser
engine autonomous AI] · Norex Studio · AI Native Fleet Tracking ·
[Layer for All Chains] · [interior design studio] · [master your
edits]. Page 7 (5): [studio design engine] · [transform fleet control
AI] · Alexandria / Value Override · Bulkpack · [harness the power of
the sun].

## Live-browser results — landing pages 3–12 (2026-12-01, 232 cards, cloud browser Env 1)

Two tasks: pages 3–7 (120 cards) and pages 8–12 (112 cards; page 12
is the last page). 12 cards were blank video previews with nothing
readable (p3: 3.2, 3.8, 3.11; p4: 4.2; p5: 5.2; p8: 8.8; p9: 9.4,
9.6; p10: 10.1; p11: 11.1, 11.4, 11.9) — recorded here only, not in
the JSON. 7 duplicate appearances deduped to one entry each
(Vercel ×2 p4; Renance p6+p7; Spektrum ×2 p8; Coordination Layer
p9+p11; studio design engine p11+p12; agentmail p11+p12; browser
engine p11+p12). Recorded in `industry-patterns-supplements.json`:
**213 unique designs — 7 new fills + 206 alternates in
`unassigned`**. Fills: shopping → AI Lighting (e-commerce lamps),
food → More Nutrition (protein iced matcha), fitness → muscle-building
program (brand not legible), health → Norma (screen-time app),
travel → travel app ("Your journeys, beautifully told"),
wellness → Dreame (sleep), editorial → daily editorial exploration
(dancer photo). Industries marked "inferred" are best-fit guesses
from the name/copy — confirm at merge time. No hex, no font names
anywhere. Cards were listed, not opened — no per-design detail URLs.

Page 3 (21): hellohello · Norma · [phone chart] · [design partner
AI/SaaS/Web3] · DEXO · [blurry yellow photo] · [serverless] · [Global
Reach mobile] · Tiny Computer Co. · [manifesto] · [scribbled
lettering] · [packaging carousel] · Silicon Mania · Lofi Cinema ·
[orange mountain 100%] · Iridescent Foil · [cream scroll] · [design
partner] · The Interface Company · reunimos / Hong · [image slider].
Page 4 (22): [manifesto/studio] · Opacity · offline · [audio stems] ·
[doorbell] · [UK portfolio] · Vercel · [social collage] · [studio
Dept] · [photo cards 3D] · Glauber · KEI · [pixelated grid] · Aave
Labs · [..C..F..] · [red beam robot] · Shopify Design · [finance safe
money] · Matthew Yu · NEWYORKOVER · [language app parrot] · JB
Eudeline. Page 5 (23): [performer photos] · Rubi · [garden scroll] ·
[think-space] · Trajectory · [gallery tour] · [Clarity Today prism] ·
[laptop mountain] · [Mac app David] · Pukkel · [SaaS One creation] ·
Terminal / inference API · Denver · clipper / token site · [task app] ·
Acctual · Bridgetown Research · [recent work] · [bright green] ·
[Design faster] · Conduit · Safenet · Together Interface. Page 6
(24): [logistics truck] · [email modern tech] · Dreame · Renance ·
[revenue-first analytics] · [Gmail client] · [GOD IS IN THE DETAILS] ·
[dark B2B] · [voice AI] · [scattered data] · [community 90
champions] · STACKED · [high-converting websites studio] · [Svelte
GPU] · Noa Valenti · [wealth building] · [AI acquisition] · [$850
landing pages] · [AI presentations] · [browser globe map] ·
ElevenLabs · [AI SaaS dashboard] · [mural geisha Godzilla] · [network
management]. Page 7 (23): Quno · [loading diagrams] · [fashion
portfolio] · Marqo · TrustedStake (invest wave) · [$200M site] ·
[dotted 92/55/87] · [aurora loading] · Locomotive Scroll · [album
ELEVEN] · [app builder equity] · Cluster · [AI/tech branding] · [AI
apps tulips] · Elsa · [Framer Smart Actions] · [email helpers] · Paper
Roadmap · superlocal · [advisor legacy systems] · [fitness muscle
building] · TrustedStake (due diligence) · [AI notetaker].

Page 8 (22): [testimonial orange] · [Regional Integration grid] ·
[Select Assignment] · [wildflower coaching] · [Security APIs AI] ·
Alora · Nori Studio · [influencer marketing movie] · CogniStatck ·
[Welcome back Sarah] · [workflows confidence] · [Data that thinks] ·
[Future guided Humans/machine] · Savo · [Intelligence refined] · Allo ·
Spektrum · [product page space ship] · [Mint-card patches AI] · [AI
Suite Small Teams vintage] · [dark-mode finance] · FluxMetric. Page 9
(22): [real estate Dream Home] · Solena · Data Frame · Humble ·
[daily editorial dancer] · [Today's best mind] · [Cybersecurity AI] ·
[Terminal 3D] · VIBE · Swift Payments / Stroll · [Bravo productivity
hub] · Typewriter · [Map internet] · Synthea · [coding agent Tembo] ·
Sidekick · The Coordination Layer for All Chains · Ballpark · [Finance
clarity] · [Framer agency testimonial] · [Framer template reviews] ·
[Framer integrations forest]. Page 10 (23): ASCII Motion · [Automation
Built in Stealth] · [Studio Design Award 2025] · [design studio photo
hero] · [travel app journeys] · [journey abroad] · Storyhouse ·
[photo-grid studio portfolio] · [Blueprint code tutorial] · EchelonAI ·
Synx · [blue-gradient landing] · [Save Hours] · Visto · [Great teams
strategy] · Aurion · Google Antigravity · VOQ · [team grid] · [pink
dots creativity] · OH Architecture · [software agency magenta] · More
Nutrition. Page 11 (20): agentmail · RYBitten · [browser engine
autonomous AI] · [payment app] · HiEnergy · [loading rainbow] ·
[Framer scroll animation drum] · [Automate Your Trading] · [image
slider OTHERDAYS] · a Paris travel site · [blue bubbles Join Us] · LeLamp ·
[Framer studio Projects 75] · VisaFlow · [Reveal What Matters] ·
[sidebar landing] · [Master your edits Browser] · [studio design
engine] · Foundation · Strawberry Perfection. Page 12 (13):
[fleet-control AI] · Alexandria / Value Override · CloudGuard · AI
Lighting · [Hamilton/Terra studio] · [Studio Webflow photo grid] ·
ASCIIConverter · [GSAP stamp] · Aside · Superonik · [autonomous
builder] · [Real value Real charts] · Kintsugi.

## Live-browser results — footer pages 2–3 (2026-12-01, 42 designs, cloud browser Env 1)

Page 3 is the last page (Next disabled); total is 42, not the estimated
48. Cards were listed, not opened — so no per-design detail URLs and
no designers recorded (honest: `url_note` on each entry). Recorded in
`industry-patterns-supplements.json`: 6 new fills (health → Hugo,
real-estate → Ladrillo, entertainment → music app, crypto → poof,
education → 15th GRADE, wellness → CalmSpace) + 36 alternates in
`unassigned`. Industries marked "inferred" are best-fit guesses from
the name/copy — confirm at merge time.

Page 2 (24): rivet (giant cropped red wordmark, cream) · Design Vault
#03 "Archived" (orange-brown framed sitemap) · Velora (black, "Let's
build something great") · Settings Page — Gestures phone mockup (not a
site footer) · ciao (giant cropped blue wordmark) · AutoMagic (AI
support, newsletter) · [Thanks for rolling by! — brand not legible,
dog illustration] · [Mentally I'm still here — brand not legible,
space/research] · Conductor (giant cropped wordmark) · PROØUX (tan
"Strategy matters" band) · Cotool ("AI for the blue team", giant
dotted wordmark) · SuperrBook (rounded orange band, learning toys) ·
HONKI (white card over desert dunes) · Ladrillo (A-frame house,
"Spaces designed to feel like home") · [January design recap — brand
not legible, cities + subcontractor links] · [CRM blog, Framer
template — brand not legible] · ZELLIFY (newsletter band, wealth) ·
FORMED (large white wordmark, London address) · Blum Agency ("Ready
when you are. Let's Talk") · Hugo (dog photo, pet health) · Funneled
(dark green, "Funnels as fast as ads") · [Step Beyond the Known —
brand not legible, mint hero] · VANTAGE (space hero, "The Future is
Beyond Earth") · Convox (black, hand illustration).

Page 3 (18): Upscale (giraffe illustration) · [Music app — brand not
legible, "Dont Just Listen"] · [Money-transfer site — brand not
legible, "Ready to Transfer Without Borders?"] · CloudFlow (bright
red footer, black frame) · Flexfolio (orange hero, AI busywork) ·
NimbusEdge ("Stay ahead without the noise") · Funneled (second,
different footer) · poof ("Where speed meets crypto") · 15th GRADE
(lavender, giant cropped wordmark) · CalmSpace (lavender-green
landscape, giant pale wordmark) · Neurospark (FAQ accordion + blue
band) · waabi (pink-magenta, giant white wordmark) · [Framer
template, WIP — brand not legible] · Convex (first — dark mountain
hero) · Convex (second — hands reaching up) · BranditScan ("Try a
free scan...") · Gigcep (purple download banner, +460B / +2M / +45M /
+100M) · Fuse (pink-lavender gradient, giant dotted "FUSE" wordmark).

## Live-browser results — navigation page 2 (2026-12-01, 7/7, cloud browser Env 1)

All 7 cards opened in detail, all loaded (images for cards 4, 6, 8
rendered only on a second observation — noted, not treated as a
failure). No hex, no font names anywhere (same as §33). Recorded in
`industry-patterns-supplements.json`: 1 new fill
(editorial.navigation → a personal blog) + 6 alternates in `unassigned`
(5 saas, 1 crypto). Card 1 of page 2 was already covered in the §33
navigation pass.

| # | Design | Designer | Nav type | Distinct |
|---|---|---|---|---|
| 2 | visitors.now | Daryl Ginn (@darylginn) | top header, dropdown mega-menu | Dark rounded top bar; Features opens a 2×2 grid panel (Analytics, Realtime, Performance, Profiles) with coloured icon tiles |
| 3 | Quno | Adarsh (@AdarshSingh_in) | left sidebar | Light sidebar, Tasks active boxed, Notifications badge 7, grouped Favorites / Your Spaces / Folders |
| 4 | a personal blog | a personal blogger | sticky in-article TOC | Minimal left-hand contents list beside a Korean long-form article; soft gradient panel at far left |
| 5 | Unnamed inbox / email app | Aman Ansari (@HeyAnsariUX) | dual sidebar | Narrow icon rail + wider sidebar (Compose button, Inbox/Sent/Drafts, AI features); Unread (48) / Others (6) tabs |
| 6 | a docs company | James (@jmsbaduor) | right-side docs TOC | Minimal white docs page; Imprints current in orange with a dot; Integrations in rounded outline box on hover |
| 7 | Prismo | Michael Nowak (@mnowakdesign) | collapsible sidebar | Same sidebar side by side: icon-only collapsed vs. expanded with labels; active row in light grey pill |
| 8 | Aave | Christina (@Suupercharged) | top header, dropdown mega-menu | White header, black "Aave for Web" pill; Resources opens icon-led list beside a large teal/green geometric panel |

Detail URLs (all `the pattern library/designs/navigation-ui-design-inspiration/<uuid>`):
visitors.now `ff738e1c-6011-4d62-bfde-c4a1ccea465b`; Quno
`2df700f9-7e3e-42e0-9dca-2d919ce0cd51`; a personal blog
`d1ddc815-7a24-476d-bf05-7345628544cc`; inbox
`f06a209b-659b-4030-92f2-4489572e5908`; a docs company
`3c08acdc-4bfd-4cd3-aa25-582fe89fff05`; Prismo
`85edb0a4-baf4-4b49-88d7-30d1ff66ad7a`; Aave
`d9931019-8049-434d-ab64-57ef9cfae8bd`.

## Notes for the live passes

- Food / fitness are the thinnest industries (all null) — flag any
  food/fitness design seen.
- Shopping landing / hero / navigation are still unrecorded — flag any
  confirmed shopping design.
- The 21 unassigned §33 clips (search-snippet-only) should be
  live-checked against the new pages for UUID matches.

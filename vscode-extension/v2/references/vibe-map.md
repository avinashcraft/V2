# Vibe map: vibe words to a theme and a palette

A vibe, mood, industry or feeling in the prompt is a direction, not a
decoration. This file maps the words people actually type to one of the
repo's own themes (or one of its locked colour combos), with that
theme's exact palette, fonts and 60-30-10 split. The agent looks a vibe
up here first, then builds from the entry. It never invents a palette
for a vibe this map already covers (V2-1027, V2-1028).

## How to use it

1. Match the user's words against the `Say this` line of each entry.
   The closest match wins. If two entries fit, pick the one whose
   `Best for` line names the user's industry, and say so.
2. Load the theme file in `Source` and use its tokens exactly
   (V2-540). The palette below is a summary, not a replacement for
   the theme file.
3. If no entry covers the vibe, use the nearest entry, say which one
   and why, and add the missing vibe to `Requested vibes` at the
   bottom (V2-1029). Never invent a palette silently.

## The split, and the rules that hold it

Every entry splits 60-30-10: 60% dominant ground, 30% secondary
(surfaces, text, rules), 10% accent. The accent is 10% of the page,
never more than 5% of one screen (V2-015). In the themes that say so
in their own words (sport, brutal, editorial), the accent stays under
5% of a screen by the theme's own rule too.

In a 2-colour combo entry, the 10% is a near-black neutral for text.
That is a neutral, not a third colour (V2-014, V2-321). Adding a third
chromatic colour to a locked pair is still a FAIL.

## Hex, OKLCH, and TBD

The theme library publishes its tokens in OKLCH, not hex. The OKLCH
value below is the published one; the hex beside it is computed from
it with the standard OKLCH to sRGB conversion (script at
`/tmp/oklch-convert.mjs`, reference checks white `#FFFFFF`, black
`#000000`, mid grey `#636363`). Five values sit outside the sRGB
gamut, so their hex is the nearest sRGB colour and is marked so. Use
the OKLCH in CSS when you can; the hex is there for stacks that need
it. Nothing here is guessed. Where a theme leaves a value TBD, the
entry says so, and the agent sets it at review. When a theme's font
name is TBD, the repo's locked headline default applies (Anton or
Inter Tight, per the font decision) and the agent says so when it
picks one.

## Entries

### 1. hardcore-gym: sport

Say this: gym, hardcore gym, fitness, training, workout, sports,
athletics, running, marathon, race, scoreboard, league, club.

- Industry: fitness / sports.
- Source: `themes/sport/sport.md` (theme library, MIT).
- 60%: cool concrete paper, `oklch(98% 0.005 250)`, hex `#F6F9FC`.
- 30%: blue-black ink, `oklch(16% 0.080 260)`, hex `#00082E`
  (nearest sRGB; the OKLCH sits outside the sRGB gamut).
- 10%: volt, `oklch(88% 0.200 120)`, hex `#C8E928`. Fill only, under
  5% of one screen. Ink sits on it; it never sets a letter on paper.
- Fonts: Saira Condensed 800 (display), Albert Sans (body),
  JetBrains Mono (times and splits).
- Nav: edge — brand left, links right, one action — the default chrome.
- Hero: standard — left-aligned headline + lede + one action (the house hero).
- Motion: lenis+gsap — Lenis + GSAP ScrollTrigger reveals (gsap 3.15.0, CDN-pinned; IO fallback).
- Avoid: no slant or italic on the display; no warm paper; no volt
  type; no volt hairline on paper; no medal, trophy, podium or
  jersey texture.

### 2. esports-streetwear-drop: kinetic-brutalism

Say this: esports, streetwear, drop, festival, game launch,
tournament, music, hype page.

- Industry: gaming / streetwear / events.
- Source: `themes/kinetic-brutalism/kinetic-brutalism.md` (style catalog).
- 60%: concrete, hex `#F0F0EB`.
- 30%: black ink, hex `#000000`.
- 10%: acid, hex `#D9FF00`, plus signal orange, hex `#FF3B00`.
  Fills only, behind black text. Never acid text on a light
  background, never orange text on concrete.
- Fonts: Barlow Condensed 700 (display), JetBrains Mono 500 (labels).
  Set 2026-11-27, ui-ux-pro-max typography search.
- Nav: edge — brand left, links right, one action — the default chrome.
- Hero: standard — left-aligned headline + lede + one action (the house hero).
- Motion: lenis+gsap — Lenis + GSAP ScrollTrigger reveals (gsap 3.15.0, CDN-pinned; IO fallback).
- Avoid: no rounded corners, no soft shadows, no gradients; no
  eased, springy or bouncy motion (linear or stepped only); no
  orange as text.

### 3. bold-agency-statement: brutal

Say this: agency, brutalist, bold statement, portfolio, streetwear,
zine, poster, design studio, type-forward.

- Industry: agencies / studios / portfolios.
- Source: `themes/brutal/brutal.md` (theme library, MIT).
- 60%: near-white paper, `oklch(97.5% 0.006 95)`, hex `#F8F7F2`.
- 30%: near-black ink, `oklch(10% 0.006 95)`, hex `#040302`
  (3px rules, boxed cells, solid fills).
- 10%: acid yellow, `oklch(90% 0.19 105)`, hex `#F2E309`. Fill
  only, under 5% of one screen, always under ink.
- Fonts: Libre Franklin (display and body).
- Nav: edge — brand left, links right, one action — the default chrome.
- Hero: editorial — oversized display type, lede below, hairline rule — no button-first layout.
- Motion: lenis+gsap — Lenis + GSAP ScrollTrigger reveals (gsap 3.15.0, CDN-pinned; IO fallback).
- Avoid: no rounded corners, no shadows, no second colour, no black
  paper, no doubled 6px seams where cells meet.

### 4. playful-consumer: dopamine-design

Say this: playful, happy, wellness app, habit, mood, kids, family,
food delivery, snack brand, D2C, lifestyle.

- Industry: consumer / lifestyle / wellness apps.
- Source: `themes/dopamine-design/dopamine-design.md` (style catalog).
- 60%: warm cream, hex `#FFF5EA`.
- 30%: deep plum text, hex `#2A1238`. Never pure black text.
- 10%: one bright per card, rotated from `#FF8A4C`, `#FF7EB3`,
  `#C9F55B`, `#9D86FF`, `#FFD84D`, `#6FD3FF`. Never two brights on
  one card.
- Fonts: Fredoka 600 (display), Nunito 400 (body). Set 2026-11-27,
  ui-ux-pro-max typography search.
- Nav: centered — brand centred, links centred below it.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no black outlines or hard offset shadows; no muted pastels;
  no pure black text and no grey UI chrome; no continuous animation
  behind reading text.

### 5. learning-kids: claymorphism

Say this: learning, kids, course app, casual game, habit tracker,
friendly app, onboarding, rewards.

- Industry: learning / kids / casual consumer.
- Source: `themes/claymorphism/claymorphism.md` (style catalog).
- 60%: lilac page, hex `#E9E0FF` (clay-lilac, the page ground).
- 30%: pastel cards, rotated from `#D3F5E8`, `#FFE2D2`, `#DAEDFF`,
  `#FFF1BF`, `#FFE0EC`.
- 10%: dark ink text, hex `#0F172A`. Set 2026-11-27, ui-ux-pro-max
  colour search.
- Fonts: Varela Round 400 (display), Nunito Sans 400 (body). Set
  2026-11-27, ui-ux-pro-max typography search; never thin or
  condensed type here.
- Nav: centered — brand centred, links centred below it.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no thin outlines or hairline borders; no grey or black drop
  shadows (tint them with the surface colour); no multi-line body
  text on saturated fills.

### 6. dark-literary: dark-literary

Say this: premium SaaS, minimal SaaS, dev API, developer product,
calm launch, open source tool, SDK, changelog.

- Industry: developer products / SaaS.
- Source: `themes/dark-literary/dark-literary.md` (style catalog).
- 60%: pure black canvas, hex `#000000`.
- 30%: dark greys, hex `#0A0A0A`, `#101010`, `#161616`, with
  1px hairlines at 8–16% white.
- 10%: light. The white pill and the text are the only bright fill;
  this style has no bright accent at all.
- Fonts: Cormorant Garamond 400 (display), Figtree 400 (body),
  JetBrains Mono 400 (code card). Set 2026-11-27, ui-ux-pro-max
  typography search. Headlines are never bold.
- Nav: minimal — wordmark + one action only; links live behind the menu toggle.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no bright accent colours, no coloured gradients, no
  background blobs or spotlights; no large buttons, thick borders
  or drop shadows.

### 7. devtool-observability: console

Say this: devtool, developer tool, observability, monitoring, lab,
science, research, audit, compliance, data, engineering, telemetry,
version control, operations.

- Industry: devtools / data / labs.
- Source: `themes/console/console.md` (theme library, MIT).
- 60%: graphite ground, `oklch(17% 0.008 250)`, hex `#0D1013`.
- 30%: cool white ink, `oklch(95% 0.005 250)`, hex `#ECEFF2`,
  in hairline panels (radius 10px).
- 10%: amber, `oklch(82% 0.15 80)`, hex `#F7B83D`, for a person;
  plus cool blue, `oklch(77% 0.12 245)`, hex `#6EBCFC`, for an
  instrument. Never swap the meanings.
- Fonts: Host Grotesk (display and body), Atkinson Hyperlegible Mono
  (measured values only, never a label, head or button).
- Nav: edge — brand left, links right, one action — the default chrome.
- Hero: standard — left-aligned headline + lede + one action (the house hero).
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no floating card with a shadow; no third signal; no colour
  photographs; no mono on a label, a head or a button.

### 8. magazine-editorial: editorial

Say this: magazine, editorial, culture, fashion, lookbook, brand
story, journal, interview, longform, city guide.

- Industry: publishing / editorial / culture.
- Source: `themes/editorial/editorial.md` (theme library, MIT).
- 60%: warm white paper, `oklch(97% 0.007 86)`, hex `#F7F5F0`.
- 30%: printed black ink, `oklch(16% 0.012 280)`, hex `#0C0D12`.
- 10%: printer's green, `oklch(49% 0.130 152)`, hex `#007439`
  (nearest sRGB; the OKLCH sits outside the sRGB gamut, so use the
  OKLCH in CSS). Under 5% of one screen.
- Fonts: Bricolage Grotesque 800 at width 75 (display), Source
  Serif 4 (body and standfirst).
- Nav: centered — brand centred, links centred below it.
- Hero: editorial — oversized display type, lede below, hairline rule — no button-first layout.
- Motion: lenis+gsap — Lenis + GSAP ScrollTrigger reveals (gsap 3.15.0, CDN-pinned; IO fallback).
- Avoid: no serif heads; no rounded corners, pills or shadows; no
  all-caps shout; no two picture sections in a row.

### 9. school-course-museum: bauhaus

Say this: school, course, learning platform, museum, gallery,
design studio, architecture, kids structure.

- Industry: education / culture / studios.
- Source: `themes/bauhaus/bauhaus.md` (style catalog).
- 60%: paper ground, hex `#FEF3C7`. Set 2026-11-27, ui-ux-pro-max
  colour search.
- 30%: black, hex `#000000`.
- 10%: primaries, rotated in order: red `#D42A20`, yellow
  `#F2C21B`, blue `#1F4E9C`.
- Fonts: Outfit 700 (display), Outfit 400 (body). Set 2026-11-27,
  ui-ux-pro-max typography search; never a humanist or serif
  headline font.
- Nav: centered — brand centred, links centred below it.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no gradients, blur or soft shadows; no pastel or secondary
  colours as brand colours; no rounded rectangle corners.

### 10. health-clinic-care: dose

Say this: clinic, health, pharmacy, medication, care, carer,
prescription, tracking, routine, elderly, family reminders.

- Industry: health / care / pharmacy.
- Source: `themes/dose/dose.md` (theme library, MIT).
- 60%: warm morning paper, `oklch(97.6% 0.011 88)`, hex `#FAF7EF`.
- 30%: green-black ink, `oklch(21% 0.025 170)`, hex `#0C1C16`,
  with soft plastic tints.
- 10%: pharmacy green, `oklch(50% 0.13 160)`, hex `#007948`
  (nearest sRGB; the OKLCH sits outside the sRGB gamut, so use the
  OKLCH in CSS). The green does every signal.
- Fonts: Schibsted Grotesk 700 (display), Instrument Sans (body),
  DM Mono (times and doses).
- Nav: minimal — wordmark + one action only; links live behind the menu toggle.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no red or amber for a missed or late state (grey instead);
  no clinical blue portal; no clinical stock photos (spilled pills,
  blister packs, white coats).

### 11. organic-farm-eco: garden

Say this: organic, farm, garden, tea, honey, orchard, nursery,
seasonal, harvest, eco, small maker, provenance.

- Industry: food / farm / makers.
- Source: `themes/garden/garden.md` (theme library, MIT).
- 60%: warm oat paper, `oklch(95.8% 0.024 90)`, hex `#F7F1DF`.
- 30%: green-black ink, `oklch(23% 0.050 152)`, hex `#072311`.
- 10%: leaf green, `oklch(46% 0.135 142)`, hex `#1F6A19`.
- Fonts: Vollkorn 600 (display, never italic, never 700 on the same
  page), Hanken Grotesk (body), Newsreader (captions).
- Nav: centered — brand centred, links centred below it.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no grey-sage or slate paper; no cool teal or corporate
  emerald; no clay on a control or a head; no gradient on the
  leaf-green pill.

### 12. ai-tool-dark: midnight

Say this: AI tool, 3D, render, animation, VFX, film, video, dark
mode, nocturnal, after hours, model playground, generative work.

- Industry: AI / 3D / film / creative tools.
- Source: `themes/midnight/midnight.md` (theme library, MIT).
- 60%: midnight blue ground, `oklch(14% 0.048 264)`, hex `#02071D`.
- 30%: lighter blue steps, `oklch(18.5% 0.052 264)`, hex `#071129`,
  and `oklch(23% 0.055 264)`, hex `#0F1C37`, with cool white ink,
  `oklch(95% 0.016 250)`, hex `#E7F0F9`.
- 10%: azure, `oklch(80% 0.11 230)`, hex `#6BCBF7`.
- Fonts: Mona Sans 300 at the expanded width (heads), Mona Sans 400
  at the normal width (reading). One family at two widths.
- Nav: minimal — wordmark + one action only; links live behind the menu toggle.
- Hero: standard — left-aligned headline + lede + one action (the house hero).
- Motion: lenis+three — Lenis + three.js particle-field hero canvas (three 0.180.0 module, CDN-pinned; canvas absent without JS).
- Avoid: no warm accent; no rounded corners; no glow, halo or lamp;
  no light section; no daylight photography.

### 13. premium-boutique: combo burgundy + ivory

Say this: premium, boutique, luxury brand, premium clinic,
elegant, classic.

- Industry: premium brands / boutique.
- Source: `references/color-combos.md` (locked 2-colour pair).
- 60%: warm ivory cream, hex `#FFF0DC`.
- 30%: deep crimson burgundy, hex `#790B13`.
- 10%: near-black neutral text. A neutral, not a third colour.
- Fonts: Fraunces 600 (display), Manrope (body). Set 2026-11-30, §32 no-generic — was null, fell back to the Anton/Inter repo defaults.
- Nav: centered — brand centred, links centred below it.
- Hero: editorial — oversized display type, lede below, hairline rule — no button-first layout.
- Motion: lenis+gsap — Lenis + GSAP ScrollTrigger reveals (gsap 3.15.0, CDN-pinned; IO fallback).
- Avoid: adding a third chromatic colour anyway is a FAIL (V2-321).
  Check contrast on the built page (V2-025).

### 14. bold-youth-drop: combo neon yellow + cobalt

Say this: bold, loud, youth, neon, drop, hype, rave.

- Industry: youth / drops / hype.
- Source: `references/color-combos.md` (locked 2-colour pair).
- 60%: vibrant neon yellow, hex `#F5FF00`.
- 30%: electric cobalt blue, hex `#0864E8`.
- 10%: near-black neutral text. A neutral, not a third colour.
- Fonts: Bebas Neue (display), Archivo (body). Set 2026-11-30, §32 no-generic — was null, fell back to the Anton/Inter repo defaults.
- Nav: edge — brand left, links right, one action — the default chrome.
- Hero: standard — left-aligned headline + lede + one action (the house hero).
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: never for reading-heavy pages; a neon ground is loud. Keep
  cobalt areas flat and apart, the pair can vibrate at full
  saturation (V2-1018). No third chromatic colour.

### 15. calm-wellness-spa: combo sage

Say this: calm, wellness, spa, yoga, meditation, eco calm, soft.

- Industry: wellness / spa / calm brands.
- Source: `references/color-combos.md` (locked 2-colour pair).
- 60%: pale sage ivory, hex `#E5E8CE`.
- 30%: muted forest sage, hex `#789575`.
- 10%: near-black neutral text. A neutral, not a third colour.
- Fonts: Marcellus (display), Jost (body). Set 2026-11-30, §32 no-generic — was null, fell back to the Anton/Inter repo defaults.
- Nav: minimal — wordmark + one action only; links live behind the menu toggle.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no third chromatic colour. Forest sage as body text fails
  contrast on its own, so text stays near-black and sage carries
  surfaces and accents only (V2-025).

### 16. startup-sticker: neubrutalism

Say this: startup, indie, creator tool, newsletter, dev blog, sticker,
playful brutalist, launch.

- Industry: startups / creator tools / indie products.
- Source: `themes/neubrutalism/neubrutalism.md` (style catalog).
- 60%: warm cream ground, hex `#FFFBEB`.
- 30%: near-black ink, hex `#0F172A`, with 3px black outlines.
- 10%: one loud flat bright at a time, lead pink `#EC4899`, rotated
  from yellow `#F59E0B` and blue `#2563EB`. A mint 4th bright is
  still TBD.
- Fonts: Lexend Mega 800 (display), Public Sans 400 (body). Set
  2026-11-27, ui-ux-pro-max typography search.
- Nav: centered — brand centred, links centred below it.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no gradients, blur or soft shadows; no border radius above
  18px; no thin hairlines; no muted palette.

### 17. gen-z-chaos: gen-z-chaos-maximalism

Say this: gen z, chaos, collage, music, streaming, creator media,
youth ecommerce, social, under-25.

- Industry: music / creator media / youth ecommerce.
- Source: `themes/gen-z-chaos-maximalism/gen-z-chaos-maximalism.md` (style catalog).
- 60%: white graph-paper ground, hex `#FFFFFF`.
- 30%: near-black ink, hex `#0F172A`.
- 10%: hot pink `#EC4899` and electric blue `#2563EB`. Acid lime,
  lilac and peach are still TBD.
- Fonts: Space Grotesk 700 (display), Playfair Display Italic 500
  (accents), JetBrains Mono 500 (stickers and labels). Set
  2026-11-27, ui-ux-pro-max typography search.
- Nav: centered — brand centred, links centred below it.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis+motion — Lenis + Motion One spring reveals (motion 10.16.2 UMD, CDN-pinned; IO fallback).
- Avoid: do not tilt inputs, tables or long paragraphs; body text on
  solid white or a flat colour only; no muted or pastel palette; no
  tidy grid.

### 18. waitlist-one-screen: minimal-direct

Say this: waitlist, pre-launch, one screen, one sentence, one
button, landing, tiny utility, personal site.

- Industry: pre-launch / waitlists / personal sites.
- Source: `themes/minimal-direct/minimal-direct.md` (style catalog).
- 60%: warm white ground, hex `#FFFBEB`.
- 30%: near-black, hex `#18181B`, the single sentence and the one
  black pill.
- 10%: warm grey, hex `#78716C`, hairlines and secondary text only.
  This style has no accent colour by design.
- Fonts: Sora 500 (the single sentence), Manrope 400 (body). Set
  2026-11-27, ui-ux-pro-max typography search.
- Nav: minimal — wordmark + one action only; links live behind the menu toggle.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no feature grids, logo strips, testimonials or footer; one
  filled pill per screen only; no second button, no accent colour.

### 19. institutional-trust: trust-authority

Say this: bank, law, government, insurance, accredited, official,
regulated, institution, audit, consulting.

- Industry: finance / legal / government / institutions.
- Source: `themes/trust-authority/trust-authority.md` (style catalog).
- 60%: white paper, hex `#FFFFFF`.
- 30%: deep navy, hex `#1E3A5F`, headlines, brand and body text.
- 10%: muted gold, hex `#A16207`, seals, rules and guarantees only.
  Never gold buttons, links or FAQ icons.
- Fonts: EB Garamond 500 (display), Crimson Text 400 (body). Set
  2026-11-27, ui-ux-pro-max typography search.
- Nav: edge — brand left, links right, one action — the default chrome.
- Hero: editorial — oversized display type, lede below, hairline rule — no button-first layout.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no gold buttons, links or FAQ icons; no gradients, glows,
  emoji or rotated elements; no invented awards or regulator claims.
  Clinics that need an official look can use this; health and care
  routines stay with dose (entry 10).

### 20. memphis-retro: memphis-design

Say this: memphis, 80s, retro, confetti, terrazzo, design festival,
creative studio, kids toys, fashion campaign.

- Industry: creative studios / events / fashion / toys.
- Source: `themes/memphis-design/memphis-design.md` (style catalog).
- 60%: cream ground, hex `#FFFBEB`.
- 30%: black, hex `#0F172A`, type and lines.
- 10%: pastels, lead pink `#EC4899`, plus light pink `#F9A8D4` and
  lavender `#8B5CF6`. Aqua and butter yellow are still TBD.
- Fonts: Nunito 900 (display), DM Sans 400 (body). Set 2026-11-27,
  ui-ux-pro-max typography search.
- Nav: centered — brand centred, links centred below it.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no gradients, blur or realistic shadows; no body text over
  the squiggle pattern; no saturated neon; do not round card corners.

### 21. streaming-cinema: modern-dark-cinema

Say this: streaming, cinema, movie, trailer, premiere, key art, OTT,
video platform, film poster.

- Industry: streaming / film / video platforms.
- Source: `themes/modern-dark-cinema/modern-dark-cinema.md` (style catalog).
- 60%: near-black, hex `#0F0F23`.
- 30%: near-white text, hex `#F8FAFC`, on smoked glass panels.
- 10%: image grading only, teal `#0891B2` and orange `#EA580C`, plus
  the one small red marker `#EF4444` (tag bar, count-up dot). Never
  saturated UI colour competing with the imagery.
- Fonts: Archivo Black 600 (display), Barlow 400 (body). Set
  2026-11-27, ui-ux-pro-max typography search.
- Nav: edge — brand left, links right, one action — the default chrome.
- Hero: standard — left-aligned headline + lede + one action (the house hero).
- Motion: lenis+gsap — Lenis + GSAP ScrollTrigger reveals (gsap 3.15.0, CDN-pinned; IO fallback).
- Avoid: no saturated UI colour competing with imagery; no flat pure
  black with no light; no big radii. "Film" or "video" alone still
  maps to midnight (entry 12); "streaming", "cinema" or "trailer"
  maps here.

### 22. finance-dashboard: financial-dashboard

Say this: finance, accounting, bookkeeping, treasury, investor, FP&A,
banking dashboard, P&L, ledger.

- Industry: finance / accounting / banking.
- Source: `themes/financial-dashboard/financial-dashboard.md` (style catalog).
- 60%: pale ledger canvas, hex `#F8FAFC`.
- 30%: near-black figures and text, hex `#020617`, with a deep navy
  sidebar, hex `#1E3A8A`.
- 10%: muted gold, hex `#A16207`, the single highlight. Semantics
  only: favourable green `#16A34A`, unfavourable red `#DC2626`.
  Green figures read 3.15:1 on the canvas, so green is large and
  bold figures only.
- Fonts: IBM Plex Serif 600 (display), IBM Plex Sans 400 (body),
  IBM Plex Mono 500 (figures). Set 2026-11-27, ui-ux-pro-max
  typography search.
- Nav: minimal — wordmark + one action only; links live behind the menu toggle.
- Hero: standard — left-aligned headline + lede + one action (the house hero).
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no gradients, no rainbow charts; never mix currency
  formats; colour is never decoration; never colour alone for a
  figure's sign.

### 23. sales-dashboard: sales-intelligence-dashboard

Say this: sales, CRM, revenue, quota, pipeline, leaderboard,
forecast, deals.

- Industry: sales / CRM / revenue teams.
- Source: `themes/sales-intelligence-dashboard/sales-intelligence-dashboard.md` (style catalog).
- 60%: warm paper, hex `#FFFBEB`.
- 30%: heavy ink, hex `#0F172A`.
- 10%: signal orange, hex `#EA580C`, the only loud colour, plus
  attainment green `#16A34A` at or above 100% only. Green reads
  3.18:1 on the paper, so green is large text only.
- Fonts: Barlow Condensed 600 (display), Figtree 400 (body), Fira
  Code 500 (figures). Set 2026-11-27, ui-ux-pro-max typography
  search.
- Nav: minimal — wordmark + one action only; links live behind the menu toggle.
- Hero: standard — left-aligned headline + lede + one action (the house hero).
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no second loud colour; never show losers in red; rank at
  most about 8 reps on one screen.

### 24. travel-hero: hero-centric-design

Say this: travel, hotel, destination, real estate, architecture
showcase, event page, campaign, launch visual.

- Industry: travel / hospitality / real estate / events.
- Source: `themes/hero-centric-design/hero-centric-design.md` (style catalog).
- 60%: the photo. The image carries the colour; nothing else
  competes with it.
- 30%: near-black scrim, hex `#000000`, 35–70% dark over the photo.
- 10%: white, hex `#FFFFFF`, the single filled CTA and the headline,
  with a dark label on the pill.
- Fonts: Playfair Display 700 (display), Karla 400 (body). Set
  2026-11-27, ui-ux-pro-max typography search.
- Nav: edge — brand left, links right, one action — the default chrome.
- Hero: split — copy left, media right — needs a media asset (theme photo, featured product, or --assets hero).
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no product screenshot, form or carousel in the hero; no
  white text on a bright image without a scrim; keep sections to
  3–4 only.

### 25. accessible-plain: accessible-ethical

Say this: accessible, accessibility, government form, public service,
older users, plain language, WCAG, AAA, healthcare booking.

- Industry: government / public services / healthcare booking.
- Source: `themes/accessible-ethical/accessible-ethical.md` (style catalog).
- 60%: pure white, hex `#FFFFFF`.
- 30%: near-black ink, hex `#020617`, 20.17:1 on white, past the
  7:1 AAA bar.
- 10%: link blue `#0369A1` (always underlined), error red `#EF4444`
  (a thick red side bar plus text, never colour alone), focus
  yellow `#FFDD00` (3px focus bar, the only published value).
- Fonts: Atkinson Hyperlegible 700 (display), Atkinson Hyperlegible
  400 (body). Set 2026-11-27, ui-ux-pro-max typography search.
- Nav: minimal — wordmark + one action only; links live behind the menu toggle.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no pre-ticked boxes, no countdown timers, no
  confirm-shaming copy; never convey status by colour alone; no dark
  patterns.

### 26. dark-launcher: dark-launcher

Say this: launcher, command palette, keyboard-first, productivity,
speed, shortcuts, dev tool, utility.

- Industry: developer tools / productivity.
- Source: `themes/dark-launcher/dark-launcher.md` (style catalog).
- 60%: near-black blue-tinted canvas, hex `#0A0B10`.
- 30%: cool grey-white ink, hex `#F8FAFC`, on panels one step up,
  hex `#0F172A`, with 1px hairlines at 8% white.
- 10%: red, hex `#DC2626`, bands, caret, primary button and chart
  line. Chosen over `#EF4444` because white text on it reads
  4.83:1.
- Fonts: Oswald 600 (display), Karla 400 (body), JetBrains Mono (shortcut
  badges). Set 2026-11-27, ui-ux-pro-max typography search.
- Nav: minimal — wordmark + one action only; links live behind the menu toggle.
- Hero: centered — centred headline, lede and actions.
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no indigo or purple glow; no corner brackets, tick rulers
  or scan lines; no background grid; no large empty sections.

### 27. shopping: online store

Say this: shopping, online store, ecommerce, e-commerce, retail,
premium store, fashion store, shop.

- Industry: online store / eCommerce.
- Source: the NovaTrend brief (`staging/PENDING-CHANGES.md` §28) —
  white/light-grey, black type, vibrant orange `#FF6B35` exact.
- 60%: white, hex `#FFFFFF`.
- 30%: black type, hex `#111111`. In this template the 30% slot is
  the text/ink colour, not a background.
- 10%: vibrant orange, hex `#FF6B35`, brief-exact (V2-1064 — used
  verbatim, never re-decided).
- Fonts: Archivo 800 (display, grotesque sans), Work Sans (body).
- Nav: edge — brand left, links right, one action — the default chrome.
- Hero: split — copy left, media right — needs a media asset (theme photo, featured product, or --assets hero).
- Motion: lenis — Lenis smooth scroll + IntersectionObserver reveals (vendored 1.3.29).
- Avoid: no third chromatic colour; no crimson/burgundy; no cream
  backgrounds. A store page renders real products with real prices —
  never placeholders (V2-1141, V2-1145).

## Not mappable yet

None. Every theme checked so far now maps: the 11 themes listed here
in version 1 had their values set on 2026-11-27 at Avinash's order,
from the ui-ux-pro-max colour and typography searches, and each one
gained an entry above. A few values are still TBD inside individual
theme files (gen-z acid lime, lilac and peach; memphis aqua and butter
yellow; neubrutalism mint; the muted tone in several themes). Those
values stay TBD in their entries too, and V2 never guesses them.

## Requested vibes

Vibes users asked for that no entry covers yet. One line each, newest
last: vibe words, date, nearest entry used. This list is how the map
grows (V2-1029).

- (none yet)

## Unmapped palettes — 61 colour combos (2026-11-29)

Avinash's 61 screenshot combos live in `references/color-combos.md`
as C-01..C-61 (60 / 30 / 10, every hex exactly as printed, verified
by direct reads). No vibe labels came with them, so no vibe-map
entries were invented from them — they wait here as unmapped
palettes. When Avinash names a vibe for a combo, it becomes an entry
here and in `vibe-map.json` (both together, per the rule below).
One combo is incomplete until he confirms it: C-31 FOREST GREEN
was printed with 7 digits (`#0B5710C`), which is not a valid hex.

## Cross-checks

These agree with the map from outside V2. They are checks, not
sources; no value below entered an entry.

- ui-ux-pro-max colour search (2026-11-27): Fitness/Gym App is
  energy orange `#F97316` on dark `#1F2937`: dark plus a hot accent,
  the same direction as entries 1 and 2. Luxury/Premium is black
  `#1C1917` with a gold `#A16207` accent on `#FAFAF9`: dark premium,
  the same direction as entries 6 and 12. Beauty/Spa/Wellness is soft
  pink plus lavender, a different take from the sage combo in entry
  15; the sage pair stays because it is Avinash's locked combo, not
  because the search agrees.
- The 11 new entries (16–26) are grounded in the ui-ux-pro-max colour
  and typography searches run 2026-11-27. Every text and background
  pair in them was contrast-computed with a script, none judged by
  eye; the pairs and their ratios are listed in the theme files.
- NN/g colour theory (`references/color-theory-nng.md`): start with
  2–3 colours, follow one harmony, one colour one meaning, test with
  the real audience. Every entry above follows that: one accent, one
  meaning each, three colours at most.

## Keeping this file honest

- `references/vibe-map.json` is the machine-readable twin of this
  file: same entries, same values, versioned. Update both together;
  never let them drift. `v2 vibe <words>` reads the JSON.
- A new entry needs a theme with published values, V2-decided values,
  or a locked combo. A TBD value stays TBD in the entry until it is
  set at review. Guessed hex is never added. A V2-decided value is
  labelled as decided, never as source-published.
- Version: 2. Entries: 26 (23 theme entries, 3 combo entries).
  Themes checked for this version: 23. Mappable: 23. Not mappable: 0.
  Two entries still carry TBD values: gen-z (acid lime, lilac,
  peach) and memphis (aqua, butter yellow), listed in their theme
  files.

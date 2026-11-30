# taste-skill rule candidates for V2

Source: Leonxlnx/taste-skill, v2.5.1 (`design-taste-frontend`), MIT.
Skill read in full: SKILL.md + all 23 reference files + install.sh + tests/.
Every candidate below was grepped against `staging/detection-rules-v1.md`
(808 unique IDs at time of writing) and is new — no duplicate of an
existing V2 rule. Duplicates dropped and ideas skipped are in "Left out"
at the end. IDs are NOT assigned here; the coordinator assigns from
V2-1065. Rule text is in V2 format: `Check. → Fix. [SEVERITY] (taste-skill)`.

Two candidates carry a CONFLICT note: they contradict an existing V2
rule, so the coordinator must pick a side rather than merge blindly.

---

## Part B — Color & surface (2)

- **Proposed Part B — Violet or lavender anywhere in the page's own
  design: accent, ground, gradient, effect colour or tint. → Deal again
  or re-tint to the nearest blue (255) or rose (345); a real
  third-party logo keeps its own colours. [FAIL] (taste-skill)**
  - Why on call: the violet ban is taste-skill's sharpest colour tell —
    a page that reaches for violet reads as a template default, not a
    client choice. Use when a page's palette needs a yes/no verdict.
  - Note: V2-753 covers violet as the accent only; V2-854 and V2-886
    are theme-specific (lumen, ribbon). No general rule covers violet
    in grounds, gradients or effects.

- **Proposed Part B — Shader, WebGL, gradient, glass, grain, pattern or
  print effects on a page whose kind is not tech (software, gaming or
  tech hardware): a place, shop, service firm, agency or ordinary
  product page. → Flat colour, photographs and type carry the page;
  effects stay on tech pages only. [FAIL] (taste-skill)**
  - Why on call: kind-gating is the fastest way to tell a calm local
    business page from a tech page wearing effects as costume. Use
    when a non-tech page leans on glow, grain or gradients for
    personality it should get from photographs.
  - Note: V2-010/V2-020 cover purple and generic gradients as "the
    visual"; no V2 rule gates effects by page kind.

## Part C — Typography (2)

- **Proposed Part C — More than four font files loaded on the page. →
  One family, or a display face plus a text face with fixed jobs;
  four files at most. [WARN] (taste-skill)**
  - Why on call: a page loading five-plus font files is buying
    variety it does not use. Use on weight/perf passes.
  - Note: V2-043 caps families at three; no V2 rule caps file count.

- **Proposed Part C — Headlines set at weight 700 or 800, bold-and-big
  carrying the headline instead of size and tight tracking. → Headline
  weights 400 (product, service, place) or 500 (tech); size and
  tracking do the work, never bold. [WARN] (taste-skill)**
  - Why on call: heavy bold display type is a template shortcut; real
    display faces earn presence from size and spacing. Use when a
    headline shouts instead of speaking.
  - Note: no V2 rule covers headline weight.

## Part D — Layout & spacing (4)

- **Proposed Part D — A section is not exactly one or two screens tall
  at 1440x900, or the hero shares the first screen with the next
  section, or a neighbour's heading or picture shows in a section's
  tile. → Plan the page as screens: hero alone first, every section
  one or two screens, content merged or given its picture when short.
  [FAIL] (taste-skill)**
  - Why on call: the one-section-per-screen rhythm is the single
    biggest structural difference between a professional company site
    and a stacked template. Use on every layout review.
  - Note: V2-074 covers hero fit, V2-076 gaps, V2-079 thin sections;
    none states the one-or-two-screens rule.

- **Proposed Part D — Content edges are not equal left and right: blocks
  start or end off the wrap lines or the grid columns, or visuals stop
  short of the right line on one side only. → Every block starts on the
  left line or a column start and ends on a column end, the last on
  the right line. [FAIL] (taste-skill)**
  - Why on call: unequal edges are the tell of a page assembled, not
    laid out. Use when a page looks slightly off but no single element
    is wrong.
  - Note: V2-075 covers container width/gutters; no V2 rule states
    equal left/right content edges.

- **Proposed Part D — A section's h2 is not its first content, or a
  section holds a second h2. → One h2 per section, first, top-aligned
  under the section top padding; a two-screen section's second group
  carries no second h2. [WARN] (taste-skill)**
  - Why on call: a second h2 inside one section means two ideas are
    sharing a screen. Use when a section feels crowded.
  - Note: V2-057/V2-671 cover skipped heading levels, not a second h2
    in one section.

- **Proposed Part D — Split sections mirror or alternate (visual left
  one section, right the next), or body text is centred wider than half
  the wrap. → Splits are text left, visual right, top-aligned, every
  time; centred text only for the centred hero. [WARN] (taste-skill)**
  - Why on call: alternating splits are the template's way of faking
    variety; a fixed split direction reads as a decision. Use when a
    page zig-zags down the screen.
  - Note: no V2 rule covers split direction or centred wide text.

## Part E — Components & chrome (3)

- **Proposed Part E — The main action appears more than twice on one
  screen: nav button plus hero button plus phone bar, or a third copy
  anywhere in the same viewport. → The main action reads the same word
  for word in nav, hero, close and phone bar, and shows at most twice
  on any one screen. [FAIL] (taste-skill)**
  - Why on call: a repeated action on one screen reads as the page
    shouting at the visitor. Use on hero and phone-bar reviews.
  - Note: V2-128 covers one phrasing for one intent, not the
    twice-per-screen cap.

- **Proposed Part E — A named tool or product shows a drawn look-alike
  icon, a letter in a circle, a generic glyph or a grey stand-in where
  its real brand icon exists. → The real icon in its own full colours,
  fetched as a local file; a fictional client's own mark is designed,
  never borrowed. [FAIL] (taste-skill)**
  - Why on call: real brand marks are what make a page look official;
    drawn substitutes are the clearest "we faked it" signal. Use when
    a page names tools it works with.
  - Note: V2-111/V2-113 cover emoji icons and icon sizing, not icon
    authenticity.

- **Proposed Part E — The fixed header changes with scroll: it shrinks,
  hides, turns transparent or blurred, gains a shadow, or flips colour
  as the page moves. → One fixed opaque bar, same height, same ground,
  same hairline at every scroll depth. [WARN] (taste-skill)**
  - Why on call: a header that performs on scroll is motion spent on
    chrome instead of content. Use when the header feels busy.
  - Note: V2-1009 covers hide-on-scroll only; shrink, blur,
    transparency, shadow and colour flip are uncovered.

## Part F — Copy & text slop (6)

- **Proposed Part F — The h1 does not name the category and the buyer
  or the place in 2 to 8 words, or the first screen holds no hard fact
  (a number, a place, a price or a date). → H1 names what is sold and
  for whom or where; the first screen carries one hard fact.
  [FAIL] (taste-skill)**
  - Why on call: a headline that could belong to any business plus a
    fact-free first screen is the generic landing page in miniature.
    Use on every hero read.
  - Note: V2-140 covers generic headlines; no V2 rule pairs the
    category h1 with a first-screen hard fact.

- **Proposed Part F — Words per screen over budget: tech over 80, product
  over 47, place over 44, service over 34, or the page over about 900
  words outside UI mocks, diagrams and code. → Cut in this order: a
  second sentence under a heading, card bodies to one sentence of 12
  to 18 words, a fourth card; the UI says the rest. [WARN] (taste-skill)**
  - Why on call: word count per screen is the most objective density
    check a reviewer has — a wordy page reads wordy before any line
    is read. Use when a page feels heavy.
  - Note: no V2 rule sets a words-per-screen budget.

- **Proposed Part F — Copy devices over budget on one page: headings in
  two fragments ("X. Y.") more than once; contrast frames ("X, not Y",
  "rather than", "instead of", "without the") more than twice in total;
  negation runs ("No X. No Y.") more than once; virtue words about the
  client (honest, calm, quiet, actually, simply, genuinely) at all. →
  Each device once at most, where it lands hardest; the fix is facts,
  never synonyms. [WARN] (taste-skill)**
  - Why on call: these four devices, counted, are the fingerprint of
    model-written copy — one is fine, a cluster is the tell. Use on
    every copy pass; a lint count makes it mechanical.
  - Note: V2-145/V2-146 cover the shapes (staccato sentences, binary
    contrasts) qualitatively, not the numeric caps.

- **Proposed Part F — A heading has no noun naming a thing (the product,
  a part of it, the place, or a section noun such as prices, rooms,
  menu, hours), or a heading is a question outside the FAQ, or a
  heading's grey second half runs on as a phrase instead of its own
  sentence. → Every heading names a thing; questions live in the FAQ;
  a grey half ends with a full stop before the muted span.
  [WARN] (taste-skill)**
  - Why on call: noun-less headings ("Get started", "Continuity slips")
    say nothing about this client; they fit any page. Use when
    headings feel like decoration.
  - Note: no V2 rule requires a noun in every heading.

- **Proposed Part F — Contact details the brief does not give: a street
  address with a house number, postcode or map coordinates; a phone
  number or tel: link the brief never gave; an invented street, or a
  "Get directions" link with no street behind it. → Street and district
  only (district only when no street is given); no phone unless the
  brief gives one; directions only with a street. [FAIL] (taste-skill)**
  - Why on call: invented contact details are the quietest lie on a
    page — a real address and phone are facts, not decoration. Use on
    every contact/visit block.
  - Note: no V2 rule covers invented addresses or phone numbers.

- **Proposed Part F — An assumed price, hour, date or place is shown as
  fact with no marker, or an open-now line is driven by assumed hours.
  → Assumed facts carry their marker and are listed for the client to
  supply; assumed hours never drive an open-now line.
  [JUDGE] (taste-skill)**
  - Why on call: a page that presents guesses as facts will be caught
    by the first visitor who checks. Use when prices or hours look too
    neat to be real.
  - Note: taste-skill's marker is `data-assumed`; V2 would need its own
    marker convention — this rule states the check, not the mechanism.

## Part G — Motion & interaction (6)

- **Proposed Part G — The hero enters more than once, or never settles:
  a second entrance on scroll, an entrance longer than about 1.1
  seconds, or a loader or gate hiding words before they can be read. →
  The hero arrives once on load in about 1.1 seconds, then stands;
  without script or under reduced motion it stands as written.
  [WARN] (taste-skill)**
  - Why on call: a hero that keeps performing is a page that does not
    trust its own words. Use when the first screen feels like a show.
  - CONFLICT: V2-165 caps entrances at 300–500ms; taste-skill's hero
    entrance is ~1.1s. Coordinator must pick a side — do not merge
    both numbers.

- **Proposed Part G — Hover answers are missing or wrong: a linked card
  does not lift 2px, a linked photograph does not zoom 1.02–1.03 inside
  its frame, a button does not step 1px on hover and press 1px down, or
  anything tilts, glows, follows the pointer or uses a magnetic pull. →
  Card lifts 2px, photo zooms 1.02–1.03, button steps and presses; no
  tilt, glow or magnet. [WARN] (taste-skill)**
  - Why on call: exact hover numbers turn "does it feel alive?" from
    taste into a check — shoot a hovered card and a hovered photo and
    see them change. Use on interaction passes.
  - CONFLICT: V2-164 flags image scaling on hover; taste-skill
    requires the 1.02–1.03 zoom on linked photos. Coordinator must
    pick a side — do not merge both.

- **Proposed Part G — A looping card visual runs a cycle outside 2.5–4
  seconds, or does not restart when the pointer or keyboard focus enters
  its card, or more than one loop runs in a card group. → One cycle of
  2.5–4s, repeating, restarting on pointer/focus entry; one loop per
  card group, the rest holding their finished picture.
  [WARN] (taste-skill)**
  - Why on call: loop timing is where "alive" tips into "distracting";
    a fixed cycle budget keeps motion calm. Use when a page's cards
    feel busy.
  - Note: V2-167 covers the pause control past 5s only; no V2 rule
    sets a loop cycle length or a restart rule.

- **Proposed Part G — More than one live effect on a page, or more than
  three beats (effect, scene, moments) in total, or two beats in one
  section or in neighbouring sections, or the back third of the page
  not calm before the close. → One effect; at most three beats with a
  calm section between them; the back third calm. [WARN] (taste-skill)**
  - Why on call: effects are spice — two in a row is a light show, not
    a page. Use when a page feels like a demo reel.
  - Note: V2-1001 covers stacked ambient glows on one surface; no V2
    rule caps beats per page or their spacing.

- **Proposed Part G — A carousel, auto-advancing slider or timed tabs
  anywhere on the page. → No carousels, no sliders that advance by
  themselves, no timed tabs; content sits still until the visitor
  acts. [WARN] (taste-skill)**
  - Why on call: a carousel is the page deciding the visitor is too
    bored to read. Use whenever one appears.
  - Note: V2-624 covers auto-transition carousels with no pause
    control; this bans the pattern outright, including manual ones.

- **Proposed Part G — More than one animated count or number roll on a
  page (a counter moment plus a data-count, or two counters), or a
  count used for a year, a price or a phone number. → One count a
  page, on open ground, never in a card; its final figure in the HTML.
  [WARN] (taste-skill)**
  - Why on call: two rolling numbers compete for the same attention and
    read as decoration. Use on pages with stat rows.
  - Note: no V2 rule caps counts per page.

## Part H — Images, visuals & media (6)

- **Proposed Part H — A caption, label or description sits under or on
  any visual — explaining it, apologising for it, or naming it — or
  photo credits appear as one link per photograph in the footer. → No
  caption under any image; credits go in one footer line naming only
  the sources used. [FAIL] (taste-skill)**
  - Why on call: a caption under a picture is the page narrating its
    own images; a wall of credit links is the same failure in the
    footer. Use on every visual pass.
  - Note: V2-868 (newsprint theme) requires a one-line caption under
    every black-and-white photograph — theme-scope only; the general
    rule is new. Coordinator call if newsprint stays.

- **Proposed Part H — A stock or library photograph stands in for the
  client's own product, staff, room or place with nothing marking it
  as a stand-in. → Show the real thing, or list the frame as a
  stand-in to replace; never pass another maker's room, staff or
  product off as the client's. [JUDGE] (taste-skill)**
  - Why on call: passing stock off as the client's own is the one
    photo failure a visitor can feel but a pixel check cannot catch —
    it needs a human asking "is this theirs?". Use on photo reviews.
  - Note: V2-184 covers stock-as-visual and V2-185 covers credit;
    neither covers the pass-off case.

- **Proposed Part H — The product never appears whole and big at true
  size: it shows only as small fragments, panels or a generic
  dashboard, or never appears at all. → The product whole leads the
  hero and at most two more sections, big in its frame, never mid-size
  in a grey rounded panel. [FAIL] (taste-skill)**
  - Why on call: a product page that never shows the product is the
    most expensive failure a product page can have. Use on every
    product page first.
  - Note: V2-118 covers drawn interfaces where a screenshot belonged;
    the fragments-only case is new.

- **Proposed Part H — The same picture or view of the product appears
  twice on the page, or the product whole appears in more than three
  sections. → A different picture each section; the product whole in
  three sections at most; every headline promise pictured.
  [WARN] (taste-skill)**
  - Why on call: repeating the one good shot down the page reads as a
    page with one photograph. Use when a product page feels thin.
  - Note: no V2 rule covers repeated product views.

- **Proposed Part H — A colour swatch does not change the picture, or a
  colour offered is never shown on the page. → The swatch swaps the
  picture to that colour; every colour offered is shown once.
  [WARN] (taste-skill)**
  - Why on call: a swatch that changes nothing is a control that lies.
    Use on product pages with colour options.
  - Note: V2-631 covers colour identified by swatch alone; the
    swatch-must-change-the-picture check is new.

- **Proposed Part H — Software shows its product only as small fragments
  on coloured panels, never whole and at true size in one app-frame. →
  The product whole, big, in one app-frame with its list beside the
  open item; fragments show parts, never stand in for the whole.
  [FAIL] (taste-skill)**
  - Why on call: fragments-only software pages read as mockups, not
    as a working product. Use on every software page first.
  - Note: V2-118 covers drawn interfaces; the fragments-only
    software case is new.

## Part O — Performance, SEO & forms (3)

- **Proposed Part O — More than four live WebGL contexts on a page at
  once. → One effect, at most four live contexts in total; still
  grounds are drawn once as pictures and their contexts freed.
  [FAIL] (taste-skill)**
  - Why on call: live-context count is the hard number behind "this
    page will stutter on a laptop". Use on any page with 3D, shaders
    or canvas effects.
  - Note: V2-1025 covers two 3D scenes mixing renderers; no V2 rule
    caps live WebGL contexts.

- **Proposed Part O — An image served at more than 2.2 times its shown
  width, or a photograph upscaled (natural size under 0.75 times
  shown). → Serve at 2x the shown width at most; never upscale.
  [WARN] (taste-skill)**
  - Why on call: oversized images are invisible waste; upscaled ones
    are visible softness. Both are mechanical to check. Use on
    weight passes.
  - Note: V2-187 covers width/height and lazy loading, not served
    size vs shown size.

- **Proposed Part O — All images on the page total over 2400 KiB. → Hero
  under 400 KiB, every other photograph under 250 KiB, images total
  under 2400 KiB. [WARN] (taste-skill)**
  - Why on call: a per-image cap alone misses a page with twenty
    medium photos; the total is the budget that matters. Use on
    weight passes.
  - Note: V2-191 caps single images at 300KB and V2-193 caps page
    weight at 2MB; the images-total budget is new.

## Part P — Rendered checks (2)

- **Proposed Part P — A visual slot renders empty at any of 1440, 1024,
  768 or 390: a blank canvas, a photograph never loaded, a failed
  effect with no still fallback, a half-drawn picture. → Every visual
  draws at every width; a refused effect shows its still fallback.
  [FAIL] (taste-skill)**
  - Why on call: an empty visual is the one failure a screenshot
    catches instantly and a source read never will. Use on every
    rendered pass.
  - Note: V2-1020/V2-1021 cover loading state and fallback for 3D
    embeds only; V2-185 covers broken img src only. Deep-scan only.

- **Proposed Part P — A link or control outside running text is under
  44px tall, or sits under 8px from another target. → Every link and
  control outside running text 44px tall; 8px clear of the next
  target. [WARN] (taste-skill)**
  - Why on call: small crowded targets are the phone failure visitors
    feel in their thumbs. Use on phone passes.
  - Note: V2-954 sets the 24px floor; this adds the 44px bar and the
    8px gap (taste-skill's own checker FAILs under 32px tall / 24px
    wide when another target is under 8px away, WARNs under 44px).
    Deep-scan only.

---

## Left out

### Dropped duplicates (covered by an existing V2 rule — NOT proposed)

- One accent only — V2-022 (also V2-495, V2-532, V2-782, V2-833).
- Reduced-motion fallback; content hidden at rest depending on JS —
  V2-166.
- Pause control for motion past 5 seconds — V2-167.
- Scroll reveals / generic fade-and-rise on every section — V2-161;
  parallax and scroll reveals as the focal moment — V2-175;
  looping motion with no reason — V2-162; scroll-jacking (pinned
  scrubbed section blocking scroll) — V2-984.
- Invented proof: made-up stats, testimonials, logo walls, fake
  figures — V2-142 (also V2-494, V2-516).
- Stock second actions (Learn more, Get started, Book a demo);
  CTA verb-first — V2-150, V2-155, V2-108.
- Main action, one wording everywhere — V2-128.
- One fact printed in many sections — V2-152.
- One system: one button pair, one card style, one radius scale —
  V2-107, V2-127, V2-100.
- Placeholder text / shipped demo copy — V2-991, V2-153, V2-683,
  V2-743.
- Fake send (success with no request behind it) — V2-125.
- Form errors inline under fields, first error focused — V2-129.
- Focus ring missing/thin/colour-only — V2-130, V2-477.
- Skip link missing/invisible/broken target — V2-721–V2-723.
- Tap target 24px floor — V2-954 (stricter 44px + 8px-gap variant
  proposed above in Part P).
- Horizontal scroll at 320–1920 — V2-072; page unusable at 375px —
  V2-198.
- Heading levels skipped — V2-057, V2-671.
- img width/height + lazy loading — V2-187.
- One authored moment per page — V2-161.
- Dithered photos by default — V2-007, V2-188.
- Emoji standing in for an icon — V2-111.
- One h1 — V2-197.
- Page weight over 2MB — V2-193; single image over 300KB — V2-191.
- Tilt on hover / tilted cards and text — V2-164, V2-407, V2-440,
  V2-1003.
- Magnetic pull — V2-473.
- Floating navbar hiding on scroll — V2-1009 (broader header-change
  rule proposed above in Part E).
- Sentence-case labels; no tracked capitals — V2-047 area, V2-812,
  V2-850.
- WebGL fallback for 3D embeds — V2-1021 (generalised to every
  visual in the Part P candidate above).
- Drawn interface where a screenshot belonged — V2-118 (fragments-only
  cases proposed above in Part H).
- Colour identified by swatch alone — V2-631 (swatch-must-change-the-
  picture proposed above in Part H).
- Gradient as the visual / purple gradients — V2-010, V2-020
  (kind-gating proposed above in Part B).
- Auto-transition carousel with no pause control — V2-624 (outright
  ban proposed above in Part G).
- One effect needing motion written in plain CSS, not a runtime —
  V2-992.
- Real screenshot in a figure, no fake chrome — V2-119.

### Skipped as not useful for V2 (not detection rules)

- Deal, never choose by taste (randomised palette / hero / moment /
  effect dealing with history files) — a builder method for variety
  across pages, not something a finished page can be checked for.
- Copy registers, voice card and fact sheet — a writing method; V2
  checks the words on the page, not how they were drafted.
- Photo-library curation caps (library frames detail-only, at most 1
  in 3 pictures, ratings 7+, per-trade frame caps) — kit-internal
  curation, not page checks.
- Palettes by trade, type pairings, hero dealing, section plans per
  kind — builder method and page-plan templates, not detection.
- The finish gate and waiver mechanism, checker widths, round counts —
  process; Part K already holds process gates.
- Product-render specs, fx-map baking, moment/scene mounting markup —
  implementation details of the kit, not checks.
- Hero long-headline stress tests, empty-area percentages, checker
  internals — checker mechanics, not V2 rules.
- "Never violet" applied to third-party logos — explicitly exempted by
  the skill itself; logos keep their own colours.

### Counts

- Candidates proposed: 34 (B 2, C 2, D 4, E 3, F 6, G 6, H 6, O 3, P 2).
- Severities: FAIL 13, WARN 19, JUDGE 2.
- Duplicates dropped: 33 (listed above).
- Ideas skipped as not useful: 8 groups (listed above).
- Conflicts flagged for the coordinator: 2 (hero-entrance duration
  vs V2-165; hover photo zoom vs V2-164). One theme-scope note:
  no-caption rule vs V2-868 (newsprint).

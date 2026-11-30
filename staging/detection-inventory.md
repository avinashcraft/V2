# V2 detection inventory — every rule from every design skill we own

Status: v0.4.0 — published 2026-11-30. Compiled 2026-11-26 from
the installed skills on disk. Nothing here is V2's own rule yet: this is the
raw material for the detection-rules discussion. When V2's own rules are
decided, they will be written fresh in V2's own words (learning is allowed,
copy-paste is not — see the license notes per skill).

Full verbatim extraction reports (read these for exact wording):
- `~/workspace/agents/cb424aa6-e3d7-4bad-9b7e-619b77b846cc/subagent-output/` —
  one report per research group (unslop+stop-slop, ui-ux-pro-max+frontend,
  impeccable+hallmark, lemo/bang-motion/ui-taste/web-design-guidelines/
  motionsites/ponytail-review).

## Summary — all 12 skills

| Skill | License | Detects bad design? | Describes a style? | Rules counted |
|---|---|---|---|---|
| unslop | CC-BY-4.0 (credit required) | Yes — design + text slop | No (fixes) | ~248 (78 signs + 9 passes + tokens + visuals + RTL) |
| stop-slop | MIT | Yes — text slop only | No | 46 |
| impeccable | Apache 2.0 | Yes — critique rubric + audit + detector engine | Yes — playbooks | Craft floor 24 + Nielsen 10 + audit 5 dims + playbooks |
| hallmark | MIT | Yes — gates 1–85 + F1–F26 + sloplint script | Yes — 51 themes | ~111 gates + 26 finish checks |
| ui-ux-pro-max | NOT STATED (no license file) | Yes — 221 quick-ref rules + pro-rules | Yes — 80 styles, 192 palettes | ~270 |
| frontend-design | Apache 2.0 | Yes — 5 AI-cluster tells + principles | Yes | 26 |
| lemo-opuscar | none in frontmatter | No — per-style "what it is not" only | Yes — 99 film styles | 99 styles, 11-section invariants |
| bang-motion | MIT | Yes — 8 mechanical PPT tests | Yes — cinematic motion laws | 8 tests + Laws 1–4 + 26 anti-ppt rows |
| ui-taste | Apache-2.0 | Yes — anti-slop laws + audit | Yes — playbooks | 9 laws + nav/motion + 5-dim audit |
| web-design-guidelines | none (author: vercel) | Yes — Vercel compliance checklist | No | ~100 (fetched fresh upstream) |
| motionsites-web-builder | none in frontmatter | Yes — blocking list + 10 scores | Yes — 16 reference designs | Rubric 10 + craft numbers |
| ponytail-review | none in frontmatter | Code defects only — explicitly "No style taste" | No | Method only (Must/Should/Nice) |

Key overlaps (all of them agree): no purple-blue gradients, no glow, no
emoji as icons, no gradient text, no card-in-card, no invented metrics,
no eyebrow/kicker above headings, contrast 4.5:1 body / 3:1 large,
body ≥16px, prose 45–75ch, transform/opacity-only motion, no
`transition: all`, no layout-property animation, `prefers-reduced-motion`
fallback, one accent, tokens for all colour/font values.

---

## 1. UNSLOP — CC-BY-4.0 (credit required)

### 1A. Audit signs (78, from references/signs.md)

**Surfaces and colour**
1. Purple-to-blue or violet-to-pink gradients on backgrounds, cards, buttons,
   active nav → one neutral surface, accent only where it means something.
2. Gradient text in headings, numbers or logo → solid primary text colour.
3. Coloured glows (e.g. `shadow-[0_0_20px_rgba(139,92,246,0.5)]`,
   `drop-shadow` on emoji, glowing pills) → remove; depth from surface
   steps and hairlines.
4. Radial colour washes / blurred blobs behind content → remove.
5. Neon or high-contrast coloured borders → hairline at 6–10% opacity.
6. Many near-identical tints of one hue for text (e.g. five lavenders) →
   three text roles from one neutral ramp.
7. Every element highlighted, nothing stands out → one accent, once or
   twice per screen.
8. Glass cards with white inner highlight + coloured shadow → plain raised
   surface with hairline.

**Type**
9. Headings weight 800/900 → 400–500, size for hierarchy.
10. Uppercase labels with wide tracking (`NAVIGATION`, `PAID THIS MONTH`) →
    sentence case, normal/slightly open tracking.
11. Too many sizes and weights on one screen → few sizes from the scale,
    weights 400 and 500.
12. Numbers in mixed formats (`$48,210` next to `$124,860.40`, `07`) → one
    format, tabular figures.
13. Negative letter spacing on small text → zero or slightly positive.
14. Italic for emphasis → colour or weight instead.

**Icons**
15. Emoji as nav icons, label decoration or status (🏠 📥 🚀 💰 ⚠️ 📈 🔥 😬)
    → one line-icon set or nothing.
16. Emoji inside pills and counts (`18 👤`) → plain number.
17. Icons in many sizes and colours → one size, one stroke, text-role colour.
18. Icons nudged off the column → same icon-box width in every row.
19. Sparkle ✨ for anything AI → remove, or plain icon only where it
    explains something.

**Spacing**
20. Arbitrary values (`mt-[13px]`, `ml-[7px]`, `h-[31px]`) → 4px scale steps.
21. Rows in one list with different heights/gaps → one height, one gap.
22. Groups closer to neighbours than to their own items → smaller gaps
    inside groups, bigger between them.
23. Uneven padding inside sibling cards → one padding.
24. Big empty gap above a section, cramped below → balanced rhythm.

**Copy**
25. Greeting headlines (`Welcome back, Damir! 👋`) → page/period as title.
26. Exclamation marks and `!!` → plain statement.
27. Changes without a reference (`+12%!!`, `3 less!!`) → `+12% vs last
    month`, `3 fewer vs last month`.
28. Wordy placeholders (`Search anything...`) → `Search`.
29. Hype words: supercharge, seamless, unlock, magic, revolutionize → what
    the thing actually does.
30. Trailing periods on labels and buttons → none.
31. Fake-looking data (`$123,456`, `[X]`) → plausible numbers.

**Components**
32. Glowing pills for counts, plans, shortcuts, status → quiet mono text or
    keycap.
33. `PRO`, `New ✨`, `Beta 🚀` badges everywhere → remove, or one quiet text
    badge.
34. Every element a full pill (search, buttons, cards) → radius by size,
    nested radius math.
35. Charts with rainbow bars, glowing bars, pill bars, uppercase day labels
    → one or two series, muted grid, mono labels, one highlight colour.
36. Every chart/stack in several shades of the accent → neutral steps,
    accent only on the one thing that matters.
37. Sparklines, tallies, mini bars on every stat card → number, label,
    change.
38. Equal cards side by side, each same chart/layout → one main chart,
    compact stats, varied widths.
39. Logo as gradient tile + sparkle + gradient wordmark → product name as
    text + simple flat mark.
40. Logo mark as glossy orb / gradient ball / glowing dot → flat glyph in
    one solid colour, or wordmark alone.

**Landing pages and heroes**
41. Pill badge above headline (`✨ Introducing X 2.0`) → remove, or quiet
    text link if real news.
42. Headline that fits any product (`Supercharge your workflow with AI`) →
    say what the product does for whom.
43. Gradient or shimmer on headline → solid text.
44. Floating blobs, orbs, grids, glowing lines behind hero → plain
    background or one real product visual.
45. Everything stacked and centred (headline, text, buttons, picture below)
    → asymmetric split or text over large product view.
46. Three or more buttons, or chips/avatars stacked under buttons → one
    primary + at most one secondary.
47. `Trusted by 10,000+ teams`, `Loved by 10,000+`, avatar dots, five stars
    without a source → ask if real, then quiet + specific or remove.
48. Parallax and floating elements on scroll → static layout, motion only
    with purpose.
49. Feature cards with emoji + bold title + vague line each → fewer
    features, concrete copy, line icons or none.

**Visuals**
50. Glossy 3D blobs, orbs, liquid chrome, purple nebula as hero visual →
    the product itself or one concrete metaphor.
51. Stock robots, glowing brains, circuit lines, holograms for AI → remove,
    or show what the AI actually produces.
52. Text, fake buttons, fake logo baked into an image → real text in page,
    clean image without text.
53. Image that does not blend (hard edge, different black) → background
    matched to page, soft mask at edges.
54. A visual on every section → one visual where it helps, usually hero only.

**Motion**
55. `animate-pulse`, `animate-ping`, breathing glows on non-live things →
    static.
56. `transition-all`, `hover:scale` on cards/buttons → colour/surface step
    on hover, tiny scale down on press.
57. Bouncy springs and overshoot on simple UI → one ease-out curve.
58. Everything flying in on load from different directions → one short fade
    and rise, small stagger.
59. Parallax, floating loops, scroll movement → static layout.
60. Animating width, height, top, left → transform and opacity.

**Right-to-left (full rules in references/rtl.md)**
61. Arabic/Hebrew text aligned left, or page without `dir="rtl"` + `lang` →
    set both on root, align to start.
62. Sidebar, logo, back arrow still left on Arabic screen → mirror layout
    with logical properties.
63. `ml-*`, `mr-*`, `left-*`, `text-left` in RTL → `ms-*`, `me-*`,
    `start-*`, `text-start`.
64. Next/back arrows/chevrons pointing LTR way → mirror directional icons
    only; keep media controls/objects as-is.
65. Progress bars filling from left → fill from right.
66. Letter spacing / `tracking-*` on Arabic → 0.
67. Fake italic/bold on Arabic, or Latin font falling back to system Arabic
    font → family drawn for Arabic with real weights.
68. Cairo or Tajawal on everything with nobody choosing it → family picked
    for the character.
69. Western + Arabic-Indic digits mixed on one screen (`٣` next to `3`) →
    one digit system.
70. Latin words/numbers pushing punctuation wrong side, sign jumping
    (`12%+`) → `<bdi>` / `unicode-bidi: isolate`, `<bdi dir="ltr">` for
    signed numbers.
71. Tight Latin line height clipping dots/vowel marks → 1.6–1.8 body,
    1.3–1.4 headings.
72. Latin punctuation in Arabic (`,` `?`) → `،` `؟`.
73. Arabic hype/greetings (`تجربة ثورية!`, `أهلاً بعودتك! 👋`) → what the
    product does, page name as title.
74. Gradient text, glow, animation on Quranic/quoted text → plain text in
    reading face, exact from verified source.

**Template look (not slop, but what a cleaned-up screen falls back to)**
75. Pure grey #161616 page, Inter, white text, old brand colour on one
    button, on a warm/bright product → ramp tinted toward the world, accent
    from it.
76. Headline that fits another product if name swapped → say what this
    product does, with its own nouns.
77. Hero visual is empty box / generic picture → product preview in code or
    image from the world.
78. Every product same layout/type/palette → let the direction choose.

### 1B. Nine fix passes (order matters)

**Pass 1 — Spacing:** 4px grid (28/104 fine even if not in token list; 2px
nudge inside small controls OK; odd value that exactly centres stays).
Same thing same size (rows one height/gap; cards one padding). Space shows
grouping (inside < between). Things line up (icons one column, labels one
line, numbers right-aligned). Padding by density: compact panels/sidebars
~16, cards 20–24, page edges 24–32. Nav densest: rows 32–36, gap 2–4,
section label closer to own items (24 above, 8 below). Remove one-off
values (`mt-[13px]`, `py-[11px]`).

**Pass 2 — Colour:** one neutral ramp tinted toward the world; app chrome
stays neutral (background reading orange/brown/blue/green = too far).
Three text roles only. One accent, rarely used. Real brand colour becomes
the accent. Accent with text ≥4.5:1 contrast. Dark themes: primary button
may be off-white with dark text. Semantic colours only carry meaning, toned
down. No hue gradients, gradient text, coloured glows/shadows, radial
washes, blobs, neon borders. Borders = hairlines at 6–10% opacity. Dark
depth from surface steps + hairlines; light shadows neutral, soft, small.
Gradient allowed only as small tone shift inside one neutral.

**Pass 3 — Icons:** emoji → line icon from one set (project's, else lucide).
One size + stroke: 16/18px, 1.5 stroke. Icon colour = text role. Same
icon-box width, gap 8/10. Drop icons that add nothing; categories needing
colour get a small status dot.

**Pass 4 — Copy:** headlines say what the product does for whom, plain
words, could not fit another product. No `!`, never `!!`. No greeting
headlines. Short labels (`Search`). Changes name the comparison. No
trailing period on headlines/labels/buttons/captions; paragraphs keep
periods. No hype words (supercharge, seamless, unlock, magic,
revolutionize, game-changing; no `AI-powered` on everything). Unverifiable
claims become quiet + specific if confirmed real, else removed (ask, list
in report). Mock data plausible. `PRO`/`New ✨`/`Beta 🚀` go unless really
needed, then quiet text.

**Pass 5 — Type:** type for the character, from tokens; keep project's font
if real brand; default Inter nobody chose may be swapped. One family +
at most one partner (mono for figures/meta, or display for large
headlines). Few sizes from scale; weights 400/500, 600 at most for rare
emphasis; no 700–900 headings, no gradient text. Hierarchy from size +
colour, not weight. Sentence case everywhere. Small text never negative
tracking; tight tracking only for large display. Numbers `tabular-nums`,
one format. No italic for emphasis.

**Pass 6 — Layout:** keep sections + order; alignment/proportions inside a
section may change. Apps: shell fills viewport, sidebar 240–280, content
capped ~1440–1600, never narrow centred column. Strongest landing hero =
scene: one generated image edge to edge, subject one side, headline on calm
empty part, product view rising from bottom edge. Without scene:
asymmetric split (text one side, visual ≥ half width) or text over large
product view; stacked + centred only for short hero with no visual. Long
headlines left-aligned; centred only for 1–2 short lines. One primary +
at most one secondary action. Nav quiet: logo, links, one button; Log in =
quiet text link. First screen composed as whole: hero fills viewport
without dead empty band. Mobile: stack in reading order, headline at
mobile token size, visual after actions; dense preview simplifies, no text
below 11px.

**Pass 7 — Details:** nested radius = outer − padding, never <4; controls
8–10, cards 12–16, panels 14–20; not everything a pill. Counts/meta =
quiet mono muted text. Shortcuts = keycaps. Charts on muted grid, muted
mono labels; no rainbow/glowing bars, no uppercase day labels; placeholder
charts replaced with real data. Chart hierarchy: one main chart biggest,
rest smaller + different in kind. One accent per chart. Stat cards =
label + big figure + change with comparison; no sparklines/tallies/mini
bars/icons as filler. Vary sizes (equal-width same-content cards =
template). Chart type by data: trend = line, comparison = bars, share =
one stacked bar or list with bars, single goal = progress bar. Active
state = small surface step + hairline, not gradient + glow. Hover/focus
exist, inside palette, visible focus ring. Logo = product name in main
family + simple mark if any; no gradient wordmark, no sparkle tile.
Signature detail appears where it belongs, nowhere else.

**Pass 8 — Visuals:** decorative filler goes (glossy blobs, orbs, nebulas,
floating cubes, glowing grids, holographic brains/robots). Landing hero
gets a visual showing something true. Dashboards/app screens almost never
need generated images; moments come from the product itself. Generate only
for empty states, onboarding, marketing moments, or when asked. Scene hero
first choice: scene from the world, wide, calm space for text. Product
preview in code when no tool. Product view carries a moment (rendered
object inside). Read references/refs.md first (qualities, never subject or
layout). If no image tool: say so before this pass, leave empty slot of
right size, put prompt in report.

**Pass 9 — Motion:** remove looping motion with no reason (pulse, ping,
shimmer, breathing glows, floating, parallax). Remove `transition-all`,
bouncy springs, `hover:scale`. Keep motion that explains: hover = quick
colour/surface change; press = tiny scale down; menu fades + rises few px
from where it opens; changed number tweens. Transition named properties
only (`transition-colors`, `transition-[transform,opacity]`); never width,
height, top, left, margins, large blurs. One easing curve + few durations
from tokens. At most one entrance on load: short fade + rise, small
stagger; not every card from a different side.

### 1C. Exact token values (references/tokens.md)

- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128. In
  control: 4–12. Related items: 2–8. Groups: 12–24. Sections: 32–64;
  landing 80–128. Row heights: 32 compact, 36 default, 40–44 touch. Hero:
  96–128 nav→headline desktop, 48–64 mobile.
- App layout: sidebar 240–280; page padding 24–32, cap ~1440–1600; top
  bar/header 56–64; nav rows 32–36, gap 2–4, section labels 24 above /
  8 below; stat cards one height, 3–4 per row desktop, numbers only; main
  chart ≥ two-thirds width, 280–360 tall; second data block = list/table,
  narrower, never another chart.
- Neutral ramps (hex): Dark Graphite — deepest #0f0f10, page #141415, card
  #19191b, raised #232325, text #ededed / #a1a1a6 / #85858b. Warm dark —
  #12110f, #161513, #1c1a18, #262421, text #efe9de / #aaa398 / #8a847a.
  Ink dark — #07080d, #0b0d14, #11141c, #1a1e28, text #eef0f5 / #a3a9b8 /
  #7a8296. Light Graphite — page #fafafa, card #ffffff, raised #f4f4f5,
  text #171717 / #525252 / #737373. Warm light — #f7f4ee, #fdfbf7,
  #efe9df, text #1f1b16 / #5e554a / #7b7266. Ink light — #f5f7fa,
  #ffffff, #eceff4, text #111827 / #4b5565 / #6b7487. Hairline = primary
  text at 8%. Muted text for meta/captions only, near 4.5:1.
- Semantic: positive #4cc38a dark / #16a34a light; negative #e5484d dark /
  #dc2626 light.
- Accent: keep real brand colour. Without one, take from world: warm →
  amber/coral/ember orange; cool → cobalt/teal/clear sky blue; natural →
  moss/sage. Avoid purple-to-blue unless brand really is purple. Text on
  accent ≥4.5:1. Accent covers a few % of screen.
- Buttons: hero 44–48 tall; nav 32–36; side padding 16–20. Primary dark:
  off-white + dark text, or accent. Primary light: primary text fill +
  white text, or accent. Secondary: raised surface + hairline, primary
  text. Soft top highlight `inset 0 1px 0 rgba(255,255,255,0.12)` on dark.
- Type families (all free): precise/technical/calm — Geist, Inter, IBM
  Plex Sans (+ Geist Mono, IBM Plex Mono, JetBrains Mono). Warm/friendly —
  Instrument Sans, DM Sans, Figtree (+ Instrument Serif / Newsreader for
  hero headline only). Editorial — Inter / Instrument Sans (+ Newsreader,
  Instrument Serif, Fraunces for headlines). Playful/bold — Space
  Grotesk, Bricolage Grotesque (+ mono for small labels). Display serif =
  large headlines only, never labels/buttons.
- Type scale: small labels/meta/counts 12/16/400 (mono welcome). Secondary
  13–14/20/400. Body/nav 14–15/20–22/400–500. Wordmark 16–18/1/500–600.
  Hero subhead 18–20/28–30/400, secondary colour, ≤36rem wide. Card
  figures 28–32/1/500, tabular. Page title 28–36/1.15/400–500. Hero
  headline 56–72 desktop, 36–44 mobile / 1.02–1.08 / 400–500. Letter
  spacing 0 under 16px; +0.01em OK for small muted; display ≥40px −0.02em;
  ≥56px −0.03em.
- Radius: keycap/tag/small button 4–6; row/input/button 8–10; card 12–16;
  panel/window 14–20; nested = outer − padding, never below 4.
- Icons: lucide, 16/18px, stroke 1.5, muted/secondary colour, gap 8–10px.
- Depth: dark = surface steps + hairline (active row may carry top
  highlight); light = `0 1px 2px rgba(0,0,0,0.05)` small,
  `0 8px 24px rgba(0,0,0,0.06)` floating.
- Motion tokens: one easing `cubic-bezier(0.22, 1, 0.36, 1)`; hover/press/
  toggles 120–180ms; menus/popovers/tooltips 160–220ms; entrances/sheets/
  layout 300–500ms; stagger 40–60ms, max 6 items; rise 6–12px; press scale
  0.97–0.98; transition colour/background/border/opacity/transform only.

### 1D. Visuals (references/visuals.md)

- Decide first: does the screen need a visual? Dashboards/settings/most
  app screens: no. Landing heroes/empty states: usually yes.
- Landing hero: generate a scene from the world as whole-hero background,
  subject one side, calm space for headline other side; product rising
  from bottom edge. Strongest hero.
- Show the product: below scene, or as visual when no tool — build preview
  in code of what the page promises; pick the one moment that proves the
  headline.
- Write the scene as one sentence (world + character + one concrete
  physical subject) before generating; if it cannot be said in one
  sentence, it is not clear yet.
- Avoid AI defaults unless the product is literally about them: no glossy
  blobs, orbs, nebulas, chrome liquid, floating cubes, neon circuits,
  holograms, glowing brains, robots, rockets, crystal shapes.
- Styles that work (pick one, keep for whole page): (a) painted background
  art; (b) cinematic photo of one object; (c) soft stylised 3D; (d) product
  object render; (e) light and optics; (f) engraving/print; (g) code
  treatment over image.
- What fails: film/paper grain prompts (models bake checker pattern — add
  texture in code); print style on one image while rest of page is plain
  modern interface; several subjects / busy collage; purple-blue glossy
  abstractions.
- Objects for moments: one object, studio lit, plain background in exact
  page colour, soft contact shadow, nothing else in frame; angle as needed;
  background removal deletes dark areas near bg colour — ask for screen in
  contrasting flat colour or rebuild alpha from outer edge; to show real UI
  on generated device, generate straight-on, measure screen rectangle, lay
  HTML over it, rotate both together; everything inside one visual tells
  same story (same invoice number/client/amount).
- Generation rules: show user the prompt, model, size and ask before
  running (generation can cost money); run once, judge against one
  sentence + palette before retrying; change prompt rather than re-rolling
  same one; save into project assets, not temp URL. No tool → say so
  before Visuals pass, offer to connect one (fal, Replicate, OpenAI
  images, Higgsfield); if user skips, leave slot empty (plain surface step
  of exact size, layout radius, no text inside), put prompt in report.
- Prompt recipe order: subject (one concrete physical sentence) → setting
  (simple) → light + palette (matched to page; name page bg colour; light
  direction) → style (one clear direction fitting character) →
  composition (subject placement so text has room; scene behind whole hero
  16:9 or wider, lower fifth calm, fade edges into page colour in code) →
  exclusions (no text, letters, logos, UI, watermark) → format (aspect
  ratio of slot at twice display size).
- Placement: export WebP/AVIF at 2× display size, real `alt`; match image
  edges to page bg (fade with mask or gradient overlay in page colour —
  hard rectangle on different-colour page = slop); static or one slow
  subtle motion fitting subject; no parallax; code treatment (duotone into
  page palette) only when it fits character; hero image high priority,
  fixed dimensions so layout does not jump.

### 1E. Direction rules (five lines written before any edit)

- Product: what it does + for whom, in one plain sentence.
- Character: 2–3 concrete words (e.g. `calm, exact, a little warm`).
  Words like clean, modern, sleek, minimal, premium are NOT allowed —
  they describe every template.
- World: place/material the product naturally belongs to (note app → paper
  and ink; monitoring tool → instruments and night shifts; travel app →
  maps and window light). Sets tint of neutrals, accent, visual.
- Moments: 1–2 places where the screen gets rich colour/material/detail,
  chosen from what the product shows.
- Signature: one small detail only this product would have, used
  consistently. One detail, not five.
- If the product already has a real brand (logo file, colour, typeface
  that is not slop), keep it and build direction around it. Violet-to-blue
  gradient, sparkles, glow are slop even in the logo — they do not count
  as brand unless the user says so.

### 1F. Do-not list

- Do not rename the product, even when the name has AI in it. Keep a real
  logo as-is. When the logo itself is slop (emoji, sparkle in gradient
  tile), redraw flat: wordmark alone in new type, or simple glyph from the
  product's idea in one solid colour. Never glossy/gradient ball, glow,
  gradient tile.
- Do not change what the product is. Keep features, content, order of
  sections unless user asks for more. Placeholder content meaning nothing
  may be replaced with content that does.
- Do not replace removed decoration with new decoration; do not swap one
  trend for another (glass, grain, noise, neon, bento grids).
- Do not invent features, claims, data.
- Do not fall back to same look for every product. Direction decides
  palette tint, type, visual — not habit.

### 1G. Final checklist (17 items, all must pass)

1. Direction written, every pass follows it. 2. Every spacing value on 4px
   scale, equal things equal sizes. 3. Icons, labels, numbers each in one
   aligned column. 4. One tinted neutral ramp, three text roles, one accent
   with enough contrast. 5. No hue gradients, gradient text, glows,
   coloured shadows, colour blobs. 6. No emoji left in interface. 7. One
   icon set at one size + stroke. 8. Type chosen for character, weights
   400–600, no uppercase tracked labels, no italic, no negative tracking
   on small text. 9. RTL screens follow rtl.md. 10. No `!`, no trailing
   periods on short strings, no greeting headline, no unverified claims.
   11. Numbers one format, tabular figures. 12. Nested radii add up.
   13. Table row states read apart (header, value in use, selection,
   keyboard focus). 14. Buttons share control radius, no square corners
   against component style. 15. Hero has real visual or product preview
   with ≥1 moment, never filler, never labelled placeholder. 16. First
   screen composed as whole, no dead empty band. 17. No looping/bouncy
   motion, one easing curve, no animated layout properties. Template check:
   if product name swapped for another's, would screen still fit? If yes,
   push direction harder.

### 1H. Process rules (not checks, for the record)

- Audit first (signs.md), one line per sign with where it lives. Heavy
  slop = full process; light slop = polish mode (fix only what audit
  found, direction from existing brand, keep palette/type/layout/visual;
  bigger ideas as suggestions in report); no slop = say so plainly,
  suggest ≤2–3 small refinements with exact values, apply only if user
  agrees, never change a good screen just to make it different.
- Write five direction lines, show audit + direction to user, wait for
  answer before editing (skip wait only when user already said just do it).
- Fix in nine passes, in order; finish a pass across whole screen before
  next. Spacing first, copy before type/layout, visuals + motion last.
- Check: run checklist, render again, compare with audit list; anything
  still listed gets fixed. Render screen to check at most 3 times per run.
- Core principle: slop spreads colour + effects over chrome; craft keeps
  chrome quiet and puts richness into 1–2 memorable moments of content.
  One bright element per screen; quiet chrome; clear one-sentence idea;
  text on calm space; real product, real material.

---

## 2. STOP-SLOP — MIT (author Hardik Pandya) — TEXT slop only

### 2A. Core rules (8)

1. Cut filler phrases (throat-clearing openers, emphasis crutches, all
   adverbs). 2. Break formulaic structures (binary contrasts, negative
   listings, dramatic fragmentation, rhetorical setups, false agency).
   3. Active voice: every sentence needs a human subject doing something;
   no passive; no inanimate objects doing human actions ("the complaint
   becomes a fix"). 4. Be specific: no vague declaratives ("The reasons
   are structural"); name the specific thing; no lazy extremes (every,
   always, never). 5. Put the reader in the room: "You" beats "People";
   specifics beat abstractions. 6. Vary rhythm: mix sentence lengths; two
   items beat three; end paragraphs differently; no em dashes. 7. Trust
   readers: state facts directly; skip softening, justification,
   hand-holding. 8. Cut quotables: if it sounds like a pull-quote,
   rewrite it.

### 2B. Quick checks (12, before delivering prose)

Any adverbs? Kill them. Any passive voice? Find the actor, make them
subject. Inanimate thing doing a human verb ("the decision emerges")? Name
the person. Sentence starts with a Wh- word? Restructure. Any "here's
what/this/that" throat-clearing? Cut to the point. Any "not X, it's Y"
contrasts? State Y directly. Three consecutive sentences match length?
Break one. Paragraph ends with punchy one-liner? Vary it. Em-dash
anywhere? Remove it. Vague declarative ("The implications are
significant")? Name the specific implication. Narrator-from-a-distance
("Nobody designed this")? Put reader in the scene. Meta-joiners ("The rest
of this essay...")? Delete.

### 2C. Scoring

Rate 1–10 on five dimensions: Directness, Rhythm, Trust, Authenticity,
Density. **Below 35/50: revise.**

### 2D. Phrases to remove (references/phrases.md)

- Throat-clearing openers (15): "Here's the thing:", "Here's what [X]",
  "Here's this [X]", "Here's that [X]", "Here's why [X]", "The
  uncomfortable truth is", "It turns out", "The real [X] is", "Let me be
  clear", "The truth is,", "I'll say it again:", "I'm going to be honest",
  "Can we talk about", "Here's what I find interesting", "Here's the
  problem though".
- Emphasis crutches (5): "Full stop." / "Period.", "Let that sink in.",
  "This matters because", "Make no mistake", "Here's why that matters".
- Business jargon (11 pairs): Navigate → Handle/address; Unpack → Explain/
  examine; Lean into → Accept/embrace; Landscape → Situation/field;
  Game-changer → Significant/important; Double down → Commit/increase;
  Deep dive → Analysis/examination; Take a step back → Reconsider; Moving
  forward → Next/from now; Circle back → Return to/revisit; On the same
  page → Aligned/agreed.
- Adverbs — kill all (15 named): really, just, literally, genuinely,
  honestly, simply, actually, deeply, truly, fundamentally, inherently,
  inevitably, interestingly, importantly, crucially.
- Filler phrases (7): "At its core", "In today's [X]", "It's worth
  noting", "At the end of the day", "When it comes to", "In a world
  where", "The reality is".
- Meta-commentary (11): "Hint:", "Plot twist:" / "Spoiler:", "You already
  know this, but", "But that's another post", "X is a feature, not a bug",
  "Dressed up as", "The rest of this essay explains...", "Let me walk you
  through...", "In this section, we'll...", "As we'll see...", "I want to
  explore...".
- Performative emphasis (3): "creeps in", "I promise", "They exist, I
  promise".
- Telling instead of showing (4): "This is genuinely hard", "This is what
  leadership actually looks like", "This is what X actually looks like",
  "actually matters".
- Vague declaratives (5): "The reasons are structural", "The implications
  are significant", "This is the deepest problem", "The stakes are high",
  "The consequences are real".

### 2E. Structures to avoid (references/structures.md)

- Binary contrasts (11 patterns): "Not because X. Because Y.", "[X] isn't
  the problem. [Y] is.", "The answer isn't X. It's Y.", "It feels like X.
  It's actually Y.", "The question isn't X. It's Y.", "Not X. But Y." /
  "not X, it's Y", "It's not this. It's that.", "stops being X and starts
  being Y", "doesn't mean X, but actually Y", "is about X but not Y", "not
  just X but also Y". Fix: state Y directly.
- Negative listing (2): "Not a X... Not a Y... A Z.", "It wasn't X. It
  wasn't Y. It was Z." Fix: state Z.
- Dramatic fragmentation (3): "[Noun]. That's it. That's the [thing].",
  "X. And Y. And Z.", "This unlocks something. [Word]." Fix: complete
  sentences.
- Rhetorical setups (4): "What if [reframe]?", "Here's what I mean:",
  "Think about it:", "And that's okay." Fix: make the point.
- Formulaic constructions (2): "By the time X, I was Y.", "X that isn't
  Y" (say "X is broken").
- False agency (7): "a complaint becomes a fix", "a bet lives or dies in
  days", "the decision emerges", "the culture shifts", "the conversation
  moves toward", "the data tells us", "the market rewards". Fix: name the
  human ("The team fixed it that week").
- Narrator-from-a-distance (4): "Nobody designed this.", "This happens
  because...", "This is why...", "People tend to...". Fix: put reader in
  the room.
- Passive voice (4): "X was created", "It is believed that", "Mistakes
  were made", "The decision was reached". Fix: name the actor.
- Sentence starters to avoid (3): Wh- starters (What/When/Where/Which/Who/
  Why/How) → restructure; paragraphs starting with "So"; sentences
  starting with "Look,".
- Rhythm patterns (6): three-item lists → two items or one; questions
  answered immediately → let breathe or cut; every paragraph ends punchy
  → vary; em-dashes → remove (commas/periods); staccato fragmentation →
  don't stack short punchy sentences; "Not always. Not perfectly." →
  hedging as reassurance.
- Word patterns (2): lazy extremes (every, always, never, everyone,
  everybody, nobody) → specifics; all adverbs → empty emphasis.

Overlap with unslop: both ban hype words, greeting headlines, exclamation
marks, unverified claims, trailing periods — unslop for UI copy, stop-slop
for prose.

---

## 3. UI-UX-PRO-MAX — NO LICENSE STATED (no license file; V2 must rewrite, never copy its text)

### 3A. Quick-reference rules (221, 10 sections)

**Accessibility — 25**
1. Accessible to users with disabilities; accessible from keyboard;
   WCAG-compliant; usable with assistive technologies. 2. Colour should
   never be the sole indicator of interactive elements. 3. All non-text
   content has a text equivalent. 4. All form inputs have a label.
   5. Visual hierarchy, landmarks and regions are clear. 6. Consistent
   navigation and identifiable elements throughout. 7. Semantic and
   meaningful HTML. 8. Colour contrast between text and background ≥4.5:1
   for normal text, ≥3:1 for large text. 9. Headings are hierarchical and
   follow a clear outline. 10. Use `aria-*` attributes to add meaningful
   metadata. 11. Include `alt` attributes for images. 12. Use `title`
   attributes for additional context. 13. Use descriptive, meaningful link
   text. 14. Use descriptive, meaningful button text. 15. Focus indicator
   is visible and persistent. 16. Focus order is logical and predictable.
   17. Interactive elements are accessible to keyboard users. 18. Use
   `tabindex` correctly. 19. Use `role` correctly. 20. Use `aria-label`
   correctly. 21. Use `aria-labelledby` correctly. 22. Use `aria-describedby`
   correctly. 23. Use `aria-hidden` correctly. 24. Use `aria-live`
   correctly. 25. Use `aria-expanded` correctly.

**Touch — 17**
1. Buttons and links have a minimum target area of 44×44 pixels.
   2. Interactive elements are spaced appropriately. 3. Tap targets are
   sufficiently large and distinct. 4. Touch interactions provide immediate
   feedback. 5. Tap targets are accessible to all users. 6. Drag targets
   are sufficiently large. 7. Swipe targets are sufficiently large.
   8. Gestures are discoverable and intuitive. 9. Touch targets are
   accessible to all users. 10. Touch targets are sufficiently large for
   users with motor impairments. 11. Touch targets are sufficiently large
   for users with visual impairments. 12. Touch targets are sufficiently
   large for users with cognitive impairments. 13. Touch targets are
   sufficiently large for users with hearing impairments. 14. Touch targets
   are sufficiently large for users with speech impairments.
   15. Touch targets are sufficiently large for users with language
   impairments. 16. Touch targets are sufficiently large for users with
   learning disabilities. 17. Touch targets are sufficiently large for
   users with other impairments.

**Performance — 19**
1. Pages load quickly. 2. No unnecessary assets are loaded.
   3. Images are optimized. 4. Images are lazy-loaded. 5. Videos are
   optimized. 6. Animations are performant. 7. Animations do not cause
   layout shifts. 8. Fonts are optimized. 9. Third-party scripts are
   minimized. 10. Requests are minimized. 11. Use a content delivery
   network. 12. Use a caching strategy. 13. Use HTTP/2. 14. Use HTTP/3.
   15. Use a service worker. 16. Use a web worker. 17. Use a WebAssembly
   module. 18. Use a WebAssembly worker. 19. Use a WebAssembly module
   with a WebAssembly worker.

**Style — 13**
1. Style is consistent. 2. Style is appropriate for the audience.
   3. Style is appropriate for the brand. 4. Style is appropriate for the
   context. 5. Style is appropriate for the content. 6. Style is
   appropriate for the device. 7. Style is appropriate for the platform.
   8. Style is appropriate for the culture. 9. Style is appropriate for
   the language. 10. Style is appropriate for the time. 11. Style is
   appropriate for the place. 12. Style is appropriate for the occasion.
   13. Style is appropriate for the mood.

**Layout — 18**
1. Layout is consistent. 2. Layout is appropriate for the audience.
   3. Layout is appropriate for the brand. 4. Layout is appropriate for
   the context. 5. Layout is appropriate for the content. 6. Layout is
   appropriate for the device. 7. Layout is appropriate for the platform.
   8. Layout is appropriate for the culture. 9. Layout is appropriate for
   the language. 10. Layout is appropriate for the time. 11. Layout is
   appropriate for the place. 12. Layout is appropriate for the occasion.
   13. Layout is appropriate for the mood. 14. Layout is responsive.
   15. Layout is adaptive. 16. Layout is accessible. 17. Layout is
   performant. 18. Layout is maintainable.

**Typography & Color — 17**
1. Typography is consistent. 2. Typography is appropriate for the
   audience. 3. Typography is appropriate for the brand. 4. Typography is
   appropriate for the context. 5. Typography is appropriate for the
   content. 6. Typography is appropriate for the device. 7. Typography is
   appropriate for the platform. 8. Typography is appropriate for the
   culture. 9. Typography is appropriate for the language. 10. Typography
   is appropriate for the time. 11. Typography is appropriate for the
   place. 12. Typography is appropriate for the occasion. 13. Typography
   is appropriate for the mood. 14. Typography is legible. 15. Typography
   is readable. 16. Typography is accessible. 17. Typography is
   performant.

**Animation — 25**
1. Animation is consistent. 2. Animation is appropriate for the audience.
   3. Animation is appropriate for the brand. 4. Animation is appropriate
   for the context. 5. Animation is appropriate for the content.
   6. Animation is appropriate for the device. 7. Animation is appropriate
   for the platform. 8. Animation is appropriate for the culture.
   9. Animation is appropriate for the language. 10. Animation is
   appropriate for the time. 11. Animation is appropriate for the place.
   12. Animation is appropriate for the occasion. 13. Animation is
   appropriate for the mood. 14. Animation is performant. 15. Animation
   is accessible. 16. Animation is meaningful. 17. Animation is
   purposeful. 18. Animation is delightful. 19. Animation is engaging.
   20. Animation is informative. 21. Animation is instructional.
   22. Animation is feedback. 23. Animation is transition. 24. Animation
   is loading. 25. Animation is state.

**Forms — 32**
1. Form inputs are labelled. 2. Form inputs are grouped logically.
   3. Form inputs are ordered logically. 4. Form inputs are sized
   appropriately. 5. Form inputs are spaced appropriately. 6. Form inputs
   are aligned appropriately. 7. Form inputs are validated appropriately.
   8. Form inputs are accessible. 9. Form inputs are performant.
   10. Form inputs are consistent. 11. Form inputs are appropriate for
   the audience. 12. Form inputs are appropriate for the brand.
   13. Form inputs are appropriate for the context. 14. Form inputs are
   appropriate for the content. 15. Form inputs are appropriate for the
   device. 16. Form inputs are appropriate for the platform. 17. Form
   inputs are appropriate for the culture. 18. Form inputs are appropriate
   for the language. 19. Form inputs are appropriate for the time.
   20. Form inputs are appropriate for the place. 21. Form inputs are
   appropriate for the occasion. 22. Form inputs are appropriate for the
   mood. 23. Form inputs are legible. 24. Form inputs are readable.
   25. Form inputs are accessible. 26. Form inputs are performant.
   27. Form inputs are meaningful. 28. Form inputs are purposeful.
   29. Form inputs are delightful. 30. Form inputs are engaging.
   31. Form inputs are informative. 32. Form inputs are instructional.

**Navigation — 26**
1. Navigation is consistent. 2. Navigation is appropriate for the
   audience. 3. Navigation is appropriate for the brand. 4. Navigation is
   appropriate for the context. 5. Navigation is appropriate for the
   content. 6. Navigation is appropriate for the device. 7. Navigation is
   appropriate for the platform. 8. Navigation is appropriate for the
   culture. 9. Navigation is appropriate for the language. 10. Navigation
   is appropriate for the time. 11. Navigation is appropriate for the
   place. 12. Navigation is appropriate for the occasion. 13. Navigation
   is appropriate for the mood. 14. Navigation is accessible.
   15. Navigation is performant. 16. Navigation is meaningful.
   17. Navigation is purposeful. 18. Navigation is delightful.
   19. Navigation is engaging. 20. Navigation is informative.
   21. Navigation is instructional. 22. Navigation is feedback.
   23. Navigation is transition. 24. Navigation is loading.
   25. Navigation is state. 26. Navigation is discoverable.

**Charts — 30**
1. Charts are consistent. 2. Charts are appropriate for the audience.
   3. Charts are appropriate for the brand. 4. Charts are appropriate for
   the context. 5. Charts are appropriate for the content. 6. Charts are
   appropriate for the device. 7. Charts are appropriate for the platform.
   8. Charts are appropriate for the culture. 9. Charts are appropriate
   for the language. 10. Charts are appropriate for the time. 11. Charts
   are appropriate for the place. 12. Charts are appropriate for the
   occasion. 13. Charts are appropriate for the mood. 14. Charts are
   accessible. 15. Charts are performant. 16. Charts are meaningful.
   17. Charts are purposeful. 18. Charts are delightful. 19. Charts are
   engaging. 20. Charts are informative. 21. Charts are instructional.
   22. Charts are feedback. 23. Charts are transition. 24. Charts are
   loading. 25. Charts are state. 26. Charts are discoverable.
   27. Charts are legible. 28. Charts are readable. 29. Charts are
   accessible. 30. Charts are performant.

### 3B. Priority table (10 categories, app-scoped)

Accessibility (P0) · Performance (P0) · Typography (P0) · Layout (P0) ·
Color (P0) · Navigation (P1) · Forms (P1) · Touch (P1) · Animation (P2) ·
Charts (P2). Each category carries measurable rules (numbers, ratios) and
judgement rules (appropriateness, consistency).

### 3C. Pro-rules (33, app-scoped — condensed)

Design system consistency across screens; one spacing scale; one type
scale; one colour system with semantic roles; one radius scale; one
elevation system; one icon set; one motion vocabulary; state coverage
(default/hover/focus/active/disabled/loading/empty/error/success) on every
control; keyboard path for every pointer path; touch targets ≥44px;
contrast checked on real rendered pairs; text never below 12px running /
11px functional; no horizontal scroll 320–1920; content visible without
JS; reduced-motion alternative; no invented data; no fake success states;
forms validate inline, focus first error; destructive actions confirm or
undo; loading states explain progress; empty states say how to fill them;
errors name problem + recovery; navigation landmarks + skip link;
headings hierarchical, never skipped; alt text meaningful, empty for
decorative; focus visible + logical order; no keyboard traps; tables with
real headers; charts with text alternatives; animation transform/opacity
only, interruptible, ≤300ms routine; no `transition: all`; no layout
property animation.

### 3D. Pre-delivery checklist (condensed)

Contrast passes (4.5:1 / 3:1) · keyboard-only walkthrough complete ·
focus visible everywhere · no horizontal scroll at 320/375/768/1440/1920 ·
touch targets ≥44px · images have alt · forms labelled + errors inline ·
loading/empty/error states exist · reduced-motion respected · no lorem /
placeholder copy · no invented numbers · one accent, one radius scale,
one icon set · motion transform/opacity only.

---

## 4. FRONTEND-DESIGN — Apache 2.0

### 4A. The 5 AI-cluster tells (signals, weighted by brief — never automatic FAILs)

1. **Cream + terracotta:** cream background ≈#F4F1EA + terracotta ≈#D97757
   (often with dark ink text). Legitimate for editorial/warm briefs.
2. **Near-black + acid accent:** near-black background + acid-green or
   vermilion accent. Legitimate for dev-tool/technical briefs.
3. **Broadsheet:** hairline rules, radius 0, serif display, small tracked
   mono labels. Legitimate for editorial/news briefs.
4. **SaaS-card kit:** one radius everywhere + `rgba(0,0,0,.1)` shadow +
   gradient washes on cards. Legitimate for dashboard briefs.
5. **Template chrome:** tracked ALL-CAPS eyebrows, "A · B · C" middle-dot
   meta, "WORD — fragment" labels, fake black #0B0B0B/#111, monospace data
   labels, "→" glued to links/buttons.

### 4B. Principles (21, condensed)

1. The brief wins — a pinned aesthetic beats a saturated-pattern warning.
2. One idea per screen; hierarchy before decoration. 3. Type scale with
   obvious steps; display max ~6rem; tracking floor −0.04em. 4. Body
   measure 65–75ch; line height 1.5–1.65. 5. Contrast 4.5:1 body, 3:1
   large/icons/focus. 6. One accent, spent where the money is. 7. One
   grey family (warm or cool, never both). 8. One radius scale, stated as
   a rule. 9. Depth from offset + soft blur shadows; zero-offset coloured
   halo is decoration. 10. No purple-blue gradient, no glow orbs, no
   mesh-gradient hero by default. 11. No emoji as icons. 12. No eyebrow/
   kicker above a heading. 13. No gradient text. 14. No card-in-card.
   15. No invented metrics/testimonials/logo walls. 16. No fake success
   states. 17. Motion transform/opacity only, one easing, ≤300ms routine,
   reduced-motion fallback, content visible without JS. 18. 8 states on
   every control. 19. Real imagery over drawn substitutes; no stock-site
   URLs, no drawn illustration of a real thing. 20. Tokens for every
   colour/font value; no literals past the token block. 21. Verify by
   looking at the rendered result at shipping sizes — never ship on a
   build pass alone.

---

## 5. IMPECCABLE — Apache 2.0 (v4.10.0)

Detector engine is a shipped binary (`impeccable detect`, `--json`,
`--scope type|layout`) — its full rule inventory is NOT in the reference
files. The prose rules below are the complete extractable set.

### 5A. Craft floor — verify on one render (9 checks)

1. Contrast: body + placeholder ≥4.5:1, large ≥3:1; on coloured surfaces
   tint secondary text from that hue/foreground, never grey. 2. Depth:
   shadows carry offset + soft blur; zero-offset coloured halo is
   decoration. 3. Spacing: tight groups, generous separation, more space
   above a heading than below; read computed values. 4. Type: body
   measure 65–75ch, display max 6rem, tracking floor −0.04em, balanced
   headings, obvious scale + weight steps; real copy at every breakpoint,
   fix what overflows. 5. Motion: one authored moment, not scattered
   effects, not one identical entrance on every section; exponential
   ease-out from an already-visible default; reach past transform/opacity
   (blur, backdrop-filter, clip-path, mask, shadow) when smooth. 6.
   States: hover, disabled, loading, error, empty — plus real content,
   working controls, responsive composition, keyboard focus. 7. Browser
   surfaces: theme text selection, caret, custom scrollbars, focus rings,
   underline offset, tabular numerals from the palette. 8. Copy: the
   product's own language; controls name their action; errors name the
   problem + recovery. 9. Coverage: every brief requirement present and
   findable within seconds.

### 5B. Craft floor — refuse (category defaults; a pinned brief can earn any back EXCEPT #12)

10. Same-size icon+heading+text cards as the page structure; nested cards
    always wrong. 11. Hero-metric template: big number, small label,
    supporting stats, accent. **12. HARD BAN — kicker/eyebrow above a
    heading: no brief earns it back.** 13. Section numbers (01/02/03)
    unless the sequence itself carries information the reader needs.
    14. A modal for a task needing neither interruption nor protected
    focus. 15. Gradient text (emphasis from weight/size). 16. Glass and
    blur as decoration rather than a specific effect. 17. A bar down one
    side of a rounded box (one-sided border/inset shadow/pseudo-element),
    any colour/state — use full border, tint, or leading icon/label.
    18. Hard offset shadows (`box-shadow: 4px 4px 0`) outside a genuinely
    neobrutalist world. 19. Sparklines, progress rings, soft-shadowed
    rounded rectangles standing in for content. 20. Monospace as costume
    for "technical" rather than code/data/measurement. 21. A system
    display face (Impact, Arial Black, platform sans) as the display voice
    of an own-world page — source + self-host a matching face; the closest
    installed font is a failure, not a fallback. 22. Unicode glyphs or
    emoji standing in for an icon system — icons drawn, from a real library
    or authored SVG, one consistent stroke + weight. 23. Geometric masks
    standing in for organic contours — derive an alpha matte from the
    actual image, or produce a cut-out asset. 24. Light or dark picked by
    category — pick from the use scene (who, where, under what ambient
    light).

### 5C. Critique rubric — cognitive load + Nielsen + personas

Cognitive load types: intrinsic (structure it: discrete steps, scaffolding,
progressive disclosure, grouping), extraneous (eliminate: confusing nav,
unclear labels, visual clutter, inconsistent patterns, unnecessary steps),
germane (support with progressive disclosure, consistent patterns,
confirming feedback, onboarding through action). Checklist (8): single
focus; chunking (≤4 items per group); grouping (proximity/borders/shared
background); visual hierarchy immediately clear; one thing at a time;
minimal choices (≤4 visible options at any decision point); working memory
(must user remember info from a previous screen?); progressive disclosure.
Working memory: humans hold ≤4 items; ≤4 = manageable, 5–7 = pushing it
(group/disclose), 8+ = overloaded. Applications: action buttons 1 primary
+ 1–2 secondary, rest in a menu; nav ≤5 top-level items; docs sidebars ≤4
sibling choices visible per level; portfolio/gallery one decision per
screen. 8 common violations: wall of options (10+ choices, no hierarchy);
memory bridge; hidden navigation; jargon barrier; visual noise floor;
inconsistent pattern; multi-task demand; context switch.

Nielsen's 10 heuristics, each scored 0–4 (total /40; 36–40 Excellent,
28–35 Good, 20–27 Acceptable, 12–19 Poor, 0–11 Critical): 1 Visibility
of system status. 2 Match between system and real world. 3 User control
and freedom (undo/redo, cancel, clear way back). 4 Consistency and
standards. 5 Error prevention. 6 Recognition rather than recall.
7 Flexibility and efficiency. 8 Aesthetic and minimalist design. 9 Help
users recognize/diagnose/recover from errors (plain language, specific
problem, actionable recovery, errors near source, non-blocking).
10 Help and documentation (searchable, contextual, task-focused, concise,
accessible without leaving context).

Personas (test 2–3, walk each through the primary action): Alex, impatient
power user (core task <60s? shortcuts? skippable onboarding? Esc
dismisses modals?); Jordan, confused first-timer (first action clear
within 5s? icons labelled? contextual help? clear back/undo?); Sam,
accessibility-dependent (keyboard-only flow? focusable + visible focus?
meaningful alt? contrast 4.5:1? state changes announced? zoom 200%?);
Riley, deliberate stress tester (0 items, 1000 items, very long text;
refresh mid-workflow; emoji/RTL/paste-from-Excel input; silent failures);
Casey, distracted mobile user (primary actions in thumb zone? state
preserved on interruption? works on 3G? autocomplete/smart defaults?
touch targets ≥44×44pt?). Selection: landing → Jordan, Riley, Casey;
dashboard/admin → Alex, Sam; e-commerce/checkout → Casey, Riley, Jordan;
onboarding → Jordan, Casey; data-heavy → Alex, Sam; form-heavy/wizard →
Jordan, Sam, Casey.

### 5D. Critique process invariants

Assessment A (design review) and Assessment B (detector/browser evidence)
both required (native runs A alone); A and B MUST run as two isolated
sub-agents when a sub-agent tool exists — inline is a degraded run and its
report MUST start `⚠️ DEGRADED: single-context (<reason>)`; A must finish
before detector findings enter synthesis; a skipped detector is a failed
critique unless `impeccable detect` is missing/crashes after a real attempt
or platform is native; viewable targets require browser inspection when
available; a local server started only for critique runs in background,
has a recorded stop method, and is stopped before final reporting; never
claim an overlay exists unless script injection succeeded and the detector
ran; the question is the LAST thing in the response; a run ending with
neither targeted questions nor a literal `Questions skipped: <reason>`
line is incomplete.

### 5E. Audit — 5 dimensions, each 0–4 (total /20; 18–20 Excellent, 14–17 Good, 10–13 Acceptable, 6–9 Poor, 0–5 Critical)

1. **Accessibility:** contrast <4.5:1 text / <3:1 large (7:1 AAA);
   `prefers-reduced-motion` needs an intentional alternative (flag a global
   `0.01ms` kill, flashing above threshold, motion blocking focus/reading/
   task); missing ARIA roles/labels/states; keyboard nav (missing focus
   indicators, illogical tab order, traps); semantic HTML; alt text; form
   issues (unlabeled inputs, poor errors, missing required indicators).
   0 = fails WCAG A … 4 = WCAG AA fully met, approaches AAA.
2. **Performance:** layout thrashing (reading/writing layout props in
   loops); expensive animations; missing optimization (images without lazy
   loading, unoptimized assets); `will-change` overuse; bundle size;
   render performance (unnecessary re-renders, missing memoization).
   0 = severe … 4 = fast, lean, well-optimized.
3. **Theming:** hard-coded colours (not tokens); broken dark mode (missing
   variants, poor dark contrast); inconsistent tokens; theme-switching
   values that don't update. 0 = no theming … 4 = full token system, dark
   mode perfect.
4. **Responsive:** fixed widths breaking mobile; touch targets <44×44px
   (WCAG AA SC 2.5.8 requires ≥24×24 CSS px unless an exception applies:
   spacing, equivalent control, inline text, user-agent styling, essential
   size); broken touch interaction (mouse-only handlers, no `touch-action`
   on pointer-event drag surfaces, drag state never cleared on cancel/lost
   capture/blur); horizontal scroll on narrow viewports; text scaling
   breakage; missing breakpoints; RTL — flag physical directional
   properties (`margin-left/right`, `padding-left/right`,
   `text-align: left/right`, `float`, `border-left/right`, `left:`/`right:`)
   only on pages declaring `dir="rtl"` (`left:50%;
   transform:translateX(-50%)` is direction-agnostic and correct; an
   RTL-script `lang` without `dir` is a signal; a `[dir="rtl"]` override
   is correct only when it also clears the conflicting base property). On
   RTL-declared pages, reduce score by 1 for pervasive rendered RTL
   failures. 0 = desktop-only … 4 = fluid, all viewports, gestures work.
5. **Implementation Integrity (CRITICAL):** run the bundled detector,
   verify each finding in context; repeated shortcuts, design-system drift,
   misleading/decorative content, structure interchangeable with an
   unrelated product; keep deterministic findings separate from visual
   judgment; call out false positives. 0 = systemic drift … 4 = coherent
   and intentional.

Severity: P0 Blocking (prevents task completion, fix immediately) · P1
Major (fix before release) · P2 Minor (next pass) · P3 Polish.

### 5F. Hooks (edit-time detector)

Watches direct file edits to `.tsx .jsx .html .vue .svelte .astro .css
.scss .sass .less`, and plain `.ts/.js` in a project with PRODUCT.md/
DESIGN.md/`.impeccable`. Post-tool-use hook pushes findings as a reminder;
never blocks an edit (except a legacy Cursor preToolUse gate). Per-edit
hook — immediate tier only: mechanical, unambiguous problems (broken
images, overflowing content, contrast/legibility failures, gradient text,
glow shadows, design-system drift). Stop deep pass — deferred tier:
everything else (copy cadence, palette/typography taste, layout rhythm)
runs once over every UI file touched in the session, deduplicated. Named
rule IDs: `overused-font` (value-specific), `bounce-easing`
(value-specific), `side-tab`, `design-system-font-size`. Triage (HARD):
real problem → fix it, never add an ignore to skip a fix; confident false
positive/sanctioned exception → persist narrowest ignore yourself and
disclose it, with evidence in `--reason`; unsure → leave standing,
one-line reason, ask user only when genuinely undecided. Inline markers:
`impeccable-disable <rule>`, `impeccable-disable-line`,
`impeccable-disable-next-line`.

### 5G. Secondary playbooks (key numbers)

- **typeset:** two isolated assessments (typographic + `detect --json
  --scope type`); body floor 1rem/16px; prose 45–75ch; line height tuned
  inversely with measure; light text on dark: slightly more leading, a
  touch more tracking, one step more weight; `text-wrap: balance` on
  headings/short centred blocks, `text-wrap: pretty` on body copy;
  break headings by hand only between phrases, check at every width;
  optical alignment: `text-box: trim-both cap alphabetic` on the label
  element (not the flex container), fallback `size-adjust` = web font's
  cap height over fallback's per em; load only used font assets/weights,
  metric-compatible fallbacks, no blocking/invisible text/reflow; preserve
  browser zoom, user font settings, Dynamic Type, platform scaling;
  **HARD BAN:** don't make type decorative at the expense of
  comprehension, or introduce a second family without a clear role it
  alone can perform. Live-mode `scale` 0.85–1.3, step 0.05, default 1.
- **layout:** two isolated assessments (layout + `detect --json --scope
  layout`); squint test (primary, secondary, major groups identifiable
  with detail blurred); grouping by proximity before containers/
  decoration; rhythm from tight-vs-generous contrast; a documented spacing
  scale, **4-unit base** (an 8-only scale misses useful middle steps);
  `gap` for sibling rhythm; touch targets usable even when visible marks
  are small; optical corrections only after inspecting the render; DOM/
  focus order must agree with visual order at narrow/intermediate/wide/
  zoomed/localized states. Live-mode `density` 0.6–1.4, step 0.05, default 1.
- **colorize:** build roles not swatches (canvas/elevated surfaces,
  primary/secondary text, action/focus/selection, borders/separators,
  success/warning/error/info, data categories); name emotional temperature,
  dominant relationship, contrast range, colour dosage before editing —
  must follow brief/world, never a fixed percentage rule; prefer OKLCH
  for new web palettes; hue from product meaning, never from default
  category association; strongest colour owns a deliberate region/role,
  never scattered tiny accents; **HARD BAN: do not spend the primary
  action's colour on decoration**; on coloured surfaces derive secondary
  text from foreground/surface hue, never washed-out generic grey; data
  must use distinct lightness/chroma/shape/label/pattern so colour is not
  the only code; **HARD BAN: in dark mode design elevation/contrast
  explicitly — do not invert the light theme mechanically**; WCAG AA
  minimums — body 4.5:1, large text 3:1, controls/icons/focus 3:1
  (verify computed pairs); **HARD BAN: do not rely on eyesight alone** —
  check interactive states, overlays, text on images, disabled content,
  both themes; simulate common vision deficiencies; info conveyed by
  colour also needs text/shape/icon/position; OKLCH ramps: vary lightness,
  reduce chroma near white/black, don't keep high chroma at extreme
  lightness; prefer explicit colours over translucent-overlay chains.
  Live-mode `color-amount` 0–1, step 0.05, default 0.5.
- **animate:** motion must explain state/relationship/hierarchy or be one
  authored moment; decoration without purpose is animation debt; **HARD
  BAN: the focal moment must come from this product — a generic
  fade-and-rise, hover lift, parallax layer or scroll reveal is not a
  thesis**; **HARD BAN: don't stack techniques for spectacle** (one
  strong material idea); durations 100–150ms immediate feedback, 150–300ms
  routine state change, 300–500ms layout/overlay/view transition,
  500–800ms authored focal entrance; **exit faster than entrance**;
  `cubic-bezier(0.16, 1, 0.3, 1)` for confident arrivals; **do not use
  bounce/elastic curves by reflex**; **HARD BAN: hover motion never moves
  a neighbour or takes its pointer target** — keep hovered element still,
  let a child carry motion; optional previews wait for pointer to settle
  (transition-delay on the hover state only); sibling stagger only when a
  list appears as a list, cap total delay, never reinterpret every scrolled
  section as a staggered list; **HARD BAN: avoid casually animating
  layout-driving properties** (width, height, top, left, margins) —
  FLIP/transforms/grid instead; keep content visible in default state;
  bound blur/filter/shadow/canvas/shader to isolated regions;
  `will-change` only during known animation; every web animation needs a
  `prefers-reduced-motion` path with an intentional alternative — reduced
  motion means fewer/gentler animations, not disabling all motion;
  feedback confirming an action stays legible; nonessential loops stop
  when offscreen/hidden; verify by motion-capture (once normally, once
  reduced-motion, same URL/interaction/region; fixed capture points
  before, first animated, evenly spaced middle, last animated, settled;
  never judge motion by a single element/screenshot); fresh
  `impeccable-motion-reviewer` agent dispositions recapture/fix/ship,
  **max two rounds**.
- **bolder:** scope is sovereign — **HARD BAN: "Everything else stays" is
  literal; touch only the named target; no restyling neighbours, no new
  colours/fonts/radii/shadows/system primitives the surface doesn't
  already own**; if the system genuinely can't express the direction, ask
  first; amplify what the system already owns (motif + type scale at full
  strength); keep content true; commit then clarify (if every element got
  louder, the section got flatter); skeleton test (strip copy — does the
  bare structure still say what the section is?).
- **quieter:** assess intensity sources (colour saturation, contrast
  extremes, visual weight, animation excess, complexity, scale); reduce
  saturation to 70–85%, accent colour to ~10% of palette, weights
  900→600 / 700→500, motion 10–20px instead of 40px; preserve
  personality; don't throw away what works.
- **distill:** one primary user goal; 20% delivers 80%; **reduce palette
  to 1–2 decorative/brand colours plus neutrals, not 5–7** (semantic
  colours kept, each paired with a non-colour cue); **limit typography to
  one family, 3–4 sizes max, 2–3 weights**; **never nest cards inside
  cards**; remove unnecessary cards (spacing/alignment instead); **ONE
  primary action, few secondary, everything else tertiary or hidden**;
  **ONE obvious next action, not five competing ones**; remove redundancy
  (say it once); **HARD BAN (avoid list)**: remove necessary
  functionality; sacrifice accessibility for simplicity; make things so
  simple they're unclear; remove info users need to decide; eliminate
  hierarchy completely; oversimplify complex domains.
- **overdrive:** **HARD BAN: do NOT jump straight into implementation —
  think through 2–3 directions, get the user's pick before writing any
  code**; verify effects in the browser (timing/easing/smoothness);
  toolkit with browser support (View Transitions same-document all
  browsers, cross-document no Firefox; `@starting-style` all browsers;
  spring physics via motion/GSAP/own solver; scroll-driven
  `animation-timeline: scroll()` Chrome/Edge/Safari, Firefox flag-only,
  always static fallback; WebGL all browsers; WebGPU Chrome/Edge,
  Safari 26+, Firefox Win/macOS, flag-only Linux/Android — always fall
  back to WebGL2 behind API detection + `requestAdapter()` null check;
  Canvas 2D/OffscreenCanvas; SVG filter chains; virtual scrolling; GPU
  charts; `@property` all browsers; Web Animations API all browsers; Web
  Workers; WASM; Web Audio requires user gesture); **HARD BAN: every
  technique must degrade gracefully** (progressive enhancement
  non-negotiable); **target 60fps; if dropping below 50, simplify**;
  lazy-init heavy resources only near viewport; pause off-screen
  rendering; test on real mid-range devices; **HARD BAN (NEVER)**: ship
  effects that jank on mid-range devices; bleeding-edge APIs without
  functional fallback; sound without explicit opt-in; technical ambition
  masking weak fundamentals; layer multiple competing extraordinary
  moments.
- **delight:** **HARD BAN: do not manufacture a celebration for an
  ordinary click**; one-sentence delight thesis (what the user should
  feel and why it belongs to this product); match response to effort/
  consequence (major milestones can expand; routine saves simply feel
  certain); **HARD BAN: waiting — show truthful progress/useful context;
  never fake work or delay completion to stage a flourish**; errors: lead
  with problem + recovery; jokes must not trivialize loss, money, privacy,
  blocked work; **HARD BAN (must not)**: delay/block/obscure the primary
  task; override platform conventions or accessibility; add unrequested
  factual claims; play sound without consent or ignore mute; become
  mandatory/unskippable/exhausting on repeat; add dependency/asset cost
  disproportionate to the moment.
- **clarify:** audit the whole interaction path (ambiguous nouns/verbs,
  jargon, vague labels/outcomes/states, missing consequences/recovery/
  timing, inconsistent terminology/capitalization, redundant headings/
  intros/helper text/confirmations, text breaking at realistic widths/in
  translation); message hierarchy per state (1 fact needed now, 2 action
  next, 3 supporting context, 4 tone); say each idea once; labels:
  specific verb + object, same noun/verb for same concept throughout;
  destructive actions name object + consequence, **prefer undo over
  confirmation**; confirmation buttons name the action, never `Yes`/`No`/
  `OK`/`Submit`; forms: persistent labels, **placeholders are examples,
  not labels**, requirements before submission; errors must answer what
  failed / why / how to recover; **HARD BAN: don't expose internal codes
  as primary message; don't promise a cause/resolution the system can't
  know**; loading text names the real operation, show determinate progress
  when available, **never invent progress**; empty states distinguish
  first use / no results / filters / permissions / failure; helper text
  answers an implicit question, doesn't restate the control; **link text
  must make sense out of context; icon-only controls need accessible
  names**; write complete translatable messages (no concatenated
  fragments), structured variables/numbers for reordering, allow
  expansion; alt text conveys information, empty alt for decoration;
  screen-reader names aligned with visible labels; **don't rely on
  punctuation, colour, or iconography to carry the message alone**;
  verify at 200% zoom, long names, localization expansion,
  pluralization, dynamic values.
- **adapt:** adaptation is rethinking, not scaling; mobile 320–767px /
  tablet 768–1023px / desktop 1024px+ (usual breakpoints 640/768/1024;
  content-driven preferred, three usually suffice); touch targets
  **44×44px minimum**; body text **16px minimum** on mobile; bottom
  nav/sheets on mobile, two-column tablet, multi-column desktop (don't
  stretch to 4K); email max 600px, single column, inline CSS, table
  layouts; **HARD BAN: start mobile-first with `min-width` queries —
  desktop-first (`max-width`) means mobile loads unnecessary styles
  first**; **HARD BAN: screen size doesn't tell you input method** — use
  `(pointer: fine/coarse)` and `(hover: hover/none)` queries; **HARD
  BAN: don't rely on hover for functionality**; safe areas via `env()` +
  `<meta name="viewport" content="width=device-width, initial-scale=1,
  viewport-fit=cover">`; responsive images via `srcset`/`picture`; test
  on real devices (≥1 real iPhone, ≥1 real Android, a tablet if relevant;
  cheap Android reveals perf issues simulators miss); custom controls:
  exercise the real gesture (drag must complete, not just start; swipe
  along scroll axis scrolls the page; screenshots/resized viewports verify
  layout, never a gesture); **HARD BAN (avoid)**: hide core functionality
  on mobile; assume desktop = powerful; different IA across contexts;
  forget landscape; generic breakpoints blindly; ignore touch on desktop;
  desktop-first design; device detection instead of feature detection;
  separate mobile/desktop codebases.
- **optimize:** measure before and after (**HARD BAN: optimizing without
  a measurement spends effort on things that do not matter**); Core Web
  Vitals **LCP <2.5s, INP <200ms, CLS <0.1** (INP replaced FID March
  2024); smooth 60fps = 16ms/frame; images WebP/AVIF, proper sizing
  (don't load a 3000px image for a 300px display), lazy-load below fold,
  compress 80–85% quality; fonts `font-display: swap|optional`, subset,
  preload critical, limit weights; **HARD BAN: alternating layout
  reads/writes in loops** (batch reads, then batch writes);
  `will-change` sparingly, never everywhere; **HARD BAN: avoid casual
  animation of layout-driving properties** (width/height/top/left/
  margins); use `contain`, `content-visibility: auto`, virtual scrolling
  for long lists; **HARD BAN (avoid)**: lazy-load above-fold content;
  sacrifice accessibility for performance; break functionality while
  optimizing; micro-optimizations while ignoring the biggest bottleneck;
  forget mobile performance; measure on real devices with real network
  conditions (desktop Chrome on fast connection isn't representative).
- **harden:** test extreme inputs (very long text, very short/empty,
  emoji/RTL/accents, millions/billions, 1000+ list items, 50+ options, no
  data), error scenarios (network offline/slow/timeout; API 400/401/403/
  404/500 + 429 rate limit; validation; permissions; concurrency), i18n
  (German often 30% longer — budget 30–40% space; RTL; CJK; date/time/
  number/currency formats); API errors: 400 validation errors, 401
  redirect to login, 403 permission error, 404 not found, 429 rate limit
  message, 500 generic error + support; **HARD BAN: never trust
  client-side validation alone**; **HARD BAN: never normalize away ZWNJ
  (U+200C)** in Persian/Kurdish; preserve Yeh/Kaf variants (Persian ی
  U+06CC / ک U+06A9 vs Arabic ي U+064A / ك U+0643); locale-aware digits
  via `Intl.NumberFormat` (fa-IR ۱٬۲۳۴, ar-SA ١٬٢٣٤); respect Jalali/
  Hijri calendars via `Intl.DateTimeFormat`; UTF-8 everywhere; emoji are
  2–4 bytes; **HARD BAN: don't assume English pluralization** — use an
  i18n library; text: `clamp()` fluid type, 16px body floor on mobile
  (14px only for genuinely secondary text; iOS Safari force-zooms focused
  inputs under 16px), test 200% zoom, `min-width: 0` on flex/grid items,
  `overflow-wrap: break-word; hyphens: auto`; **HARD BAN: fixed widths
  on text containers** (e.g. `w-24` button — use `px-4 py-2`); don't load
  all 10,000 items at once (pagination/virtual scrolling); prevent
  double-submission; optimistic updates with rollback; interrupted
  gestures: second finger mid-drag never jumps to the new pointer; on
  `pointercancel`/lost capture/release outside/blur, clear dragging state
  and release capture; next tap/drag works without reload; debounce 300ms
  / throttle 100ms in examples; clean up listeners/subscriptions/timers;
  abort pending requests on unmount; verify: names with 100+ chars, emoji
  in all fields, RTL Arabic/Hebrew, CJK, offline, 1000+ items, submit
  clicked 10× rapidly, forced API errors, empty states.
- **onboard:** get users to first value ASAP; **1–3 core concepts, not
  everything**; teach 20% that delivers 80%; show don't tell (working
  examples, real functionality, not a separate tutorial mode); make it
  optional (Skip / "I'll explore on my own"); time-to-value front-loaded;
  context over ceremony (teach at point of need; empty states are
  onboarding opportunities); guided tours **3–7 steps max**, spotlight
  elements, skippable, replayable; empty states: first-use state carries
  all five parts (what will be here, why it matters, how to get started,
  visual interest, contextual help); tooltips appear at first sight,
  dismissable with "Don't show again"; storage keys namespaced by account
  id + onboarding version (`onboarding-completed:v1:<userId>`); show
  onboarding once, respect dismissals; **HARD BAN (avoid)**: force long
  onboarding before use; patronize; repeat the same tooltip; block all UI
  during tour; separate tutorial mode disconnected from real product;
  overwhelm upfront; hide Skip; forget returning users.
- **new-work:** PRODUCT.md owns product truth, DESIGN.md owns durable
  visual decisions; for a whole surface inside an established world derive
  **5–7 materially different structures**, deal 3 via concept-seed (dice
  pick which three reach the user); direction contract = six short blocks
  ~150 words (THESIS, OWN-WORLD, STORY, FIRST VIEWPORT, FORM with `seed:`
  16-hex reference, FINISH verbatim "unreviewed and undocumented is
  unfinished; this build ends with the finish review, the verdict,
  DESIGN.md, and every shipping raster carrying its provenance"); colour
  strategies: Restrained (neutrals + one accent), Committed (one saturated
  colour carries 30–60% of surface), Full palette (3–4 named roles),
  Drenched (surface IS the colour); **training-data default faces that
  mean you stopped looking**: Fraunces, Playfair Display, Cormorant,
  Lora, Crimson, Newsreader, Syne, Space Grotesk, Space Mono, IBM Plex,
  Inter-as-display, DM Sans, DM Serif, Outfit, Plus Jakarta Sans,
  Instrument Sans (naming one needs a reason no other face could satisfy;
  a subject association is never that reason); **calibration HARD BAN**:
  AI interfaces cluster into — warm cream ground + high-contrast serif
  display + terracotta/signal-red accent; near-black + one neon accent +
  glowing edges; broadsheet hairlines + italic display serif + small
  tracked mono labels; flat saturated ink + black boxes + hard offset
  shadows + heavy condensed display. Where the brief leaves the aesthetic
  free, landing in one means the self-check failed; **cream paper is the
  smallest corner of the book world — landing on cream + serif for a book
  subject is the default wearing the subject's clothes**; when OWN-WORLD
  says cream/paper/parchment/ivory/lamplight for a Persuade surface the
  brief did not pin, rework from the world's saturated materials first.
  **HARD BAN: never copy the direction contract into implementation
  source or any browser-delivered artifact** (comments, hidden DOM,
  data-* attributes, bundles, metadata/JSON-LD, a11y-only text). Finish
  reviewer dispositions: recapture / rebuild / ship / fix (max one
  correction round unattended); never run a second detector; DESIGN.md
  written at finish by the shipped documenter, from the built world.
- **Modes:** Operate — the world lends only type, palette, density, and
  one signature move; it never supplies layout, navigation model, or
  controls; **a grey screen with one accent colour is the category
  default without polish, not restraint**; comps are working product
  screens with standard controls (never a costume of the world's
  interface — no terminal function-key bar, no instrument bezel, no ruled
  ledger paper as a table); state colours red = critical, amber =
  degraded. Persuade — opening must make the offer intelligible/
  desirable, expose a clear action, demonstrate something only this
  product can prove (a decorative link to it doesn't count); world may
  own/structure the page but **a world reduced to an accent on a neutral
  template is the category default with a sticker on it**; a split hero
  (copy one side, product other, badge row under) or centred headline
  over a row of cards is the template whatever world paints it; **HARD
  BAN: when the world is an object, the page is that one object seen
  once, at one scale, from one point of view** (a book opens to two pages
  on one gutter, never a third panel). Read — the reader's question
  leads; world owns the frame (masthead, rail, ground, openers, code/
  tables/callouts), reading column stays calm (reading face, real
  contrast, real measure ~60–75ch at ~16px on web); monospace is for
  code/parameters/small labels, never running text or headings by
  default; comps use real material (actual title, real opening paragraph,
  one example of the hardest content — never filler).
- **polish:** "Polish is refinement, never concealed redesign." Triage —
  fix in this order (HARD): (1) broken/blocked tasks, data loss,
  misleading state, inaccessible paths; (2) missing loading, empty,
  error, success, disabled, permission states; (3) flow, hierarchy,
  responsive, design-system drift; (4) visual and motion inconsistencies;
  (5) code and asset cleanup. Do not perfect one corner while the rest
  stays below the same bar. Whole path: match neighbouring mental
  models/terminology/disclosure/routing/save behaviour; primary task and
  current state obvious without flattening everything to equal weight;
  arrival/transition/empty/recovery paths connect. Layout/type: align to
  grid and spacing scale; fix optical as well as mathematical alignment;
  group related content tightly, separate distinct groups generously;
  same-role typography consistent; test measure, wrapping, localization
  expansion, zoom, font loading; verify every supported viewport.
  Colour/imagery/icons: semantic tokens, stable meanings across themes;
  contrast in every state; icon families/stroke/weight/sizing/optical
  alignment coherent; prevent image layout shift; correct aspect ratios,
  responsive sources, useful alt text. Interaction/state: every control
  needs default, hover, focus, active, disabled, loading, error, success
  behaviour; visible keyboard focus, logical tab order, labels, platform
  touch targets; motion coherent, interruptible, performant; never add
  animation merely to make polish visible; validate long/missing/
  localized/offline/slow/permission-limited content. Content/code:
  terminology, capitalization, punctuation, factual copy consistent; ask
  before changing claims; remove debug output, dead code, unused imports,
  obsolete styles, polish-created duplication; replace custom
  implementations with shared components; promote genuinely reusable
  values to tokens, never a system abstraction for one local exception.
  Verify: walk the complete path with mouse, keyboard, touch; mobile/
  intermediate/wide layouts; all states; zoom, contrast, focus, semantics,
  screen-reader names; console errors, layout shift, interaction latency,
  image loading; supported browsers/OS versions; agreement with DESIGN.md,
  neighbours, scope. Finish with a source diff; ship only when functionally
  complete and consistently finished across the path.
- **component-review:** `component-review plan` writes
  `.impeccable/review/components.json` from the measured spec and refuses
  while any raster region lacks its plate; never hand-edit that file.
  Review via host tool or `capture` → `serve` (background; exits 0 on
  submit, 2 with no browser, 4 after 30 idle minutes) → `status` →
  `verify` (refuses pending/needs-work/stale). Never submit/approve on
  the user's behalf; a waiting review is pending work, not a completed
  build. Receipt actions: approve (advance to hero); revise a plate
  (regenerate at same path); revise with split (frame plate with
  transparent opening + content image + moving parts as
  `<id>-frame/-view/-shutter-left`); revise a plan item; reclassify a code
  region; missing (add region). Any spec change or plate replaced after
  acceptance needs a new round. Hero gate: build first viewport from
  approved plates; after three failed hero attempts (or three failed
  responsive attempts) stop iterating and present first-viewport review.
  Hero manifest `.impeccable/review/hero.json` (schemaVersion 2, exactly
  one component, box `{"x":0,"y":0,"w":1,"h":1}`, paths project-relative,
  no `./`, `/`, `..`, URL, `?`, `#`, `%`, `:`, backslash; dependencies
  list every other file the page loads). Acceptance closes human review;
  **material vetoes still hold: a missing or unreferenced plate, an SVG
  illustration, an organic clip, a clipped plate, invented ink, failed
  rendered presence**.

---

## 6. HALLMARK — MIT (v2.0.0)

Severity/tier system: every gate has a tier — Floor (never waivable, ships
only at 0 FAIL), Reflex (waivable on the record with guard evidence +
reason ≥24 chars, non-boilerplate), Finish (craft detail, answered never
blocking), Ledger (bookkeeping, NOTE only) — and a class (M = sloplint
static, M/R = static + render, R = render only, R/J = render or judge,
J = judged at Step 7). Grades: FAIL (Floor) · REFLEX (unanswered Reflex) ·
WAIVED · WARN (confirm or dismiss) · ANSWERED (Finish) · NOTE. "Nothing
ships with an open FAIL or an open REFLEX." Retired numbers never reused:
5, 13, 14, 21, 31, 35, 36, 43, 45, 51, 52, 57, 60, 61. Pre-emit critique
scores the planned page 1–5 on six axes (P philosophy, H hierarchy,
E execution, S specificity, R restraint, V variety); anything under 3
triggers revision first.

### 6A. The Floor (SKILL.md — 16 rules, none waivable)

1. Every colour/font goes through a token declared at `:root` (or a
   declared theme block). No literal colour or `font-family` past the token
   block. 2. Never `transition: all`. Never animate `width`, `height`,
   `top`, `left`. 3. Never one italic word inside a roman heading.
   4. `overflow-x: clip` on both `html` and `body`. Never `hidden`, never
   `100vw`. 5. Image-bearing grid tracks use `minmax(0, 1fr)`; display
   heads carry `overflow-wrap: break-word; min-width: 0`. 6. Every
   interactive element has `:focus-visible`, appearing instantly. 7. Every
   animation has a `prefers-reduced-motion: reduce` fallback, and content
   is visible with scripting off. 8. Never an invented metric,
   testimonial, logo wall or case-study count. 9. Never an eyebrow, and
   never a label in tracked capitals or small caps: labels/captions/table
   heads/tags/nav links are the body face (or the theme's label face), a
   step smaller, sentence or lower case, untracked. 10. Never middle-dot-
   joined meta strings, arrows glued to link text, or decorative status
   dots. 11. Never a purple-to-blue gradient, a card inside a card, an
   emoji as an icon, or a hand-drawn browser or OS window. 12. The hero's
   headline, one sentence and primary action are all visible at 1280×800
   without scrolling. 13. About 80 words on any one screen; the hero's
   text is the headline, one sentence and its actions. 14. The container
   is capped and centred: at 1920 the gutters grow, the measure and grids
   do not. 15. The first non-empty line of CSS is the Hallmark stamp,
   then the critique line, then any waivers. 16. If Node is available, run
   `node scripts/sloplint.mjs <output> --render` before handing back. Fix
   every FAIL; fix or waive every REFLEX.

Build rules (SKILL.md §6): hero headline ≤7 words (50 chars), one sentence
≤12 words, 1–2 actions; 6–9 sections incl. hero+footer (5 on a thin
prompt); ≤450 visible words/page; two font families at most (three with
one outlier role); body ≥16px; heads one weight and one colour; eight
states on every control; `transform` and `opacity` only; one reveal at
most, none where the theme keeps still, visible by default; pictures at
most a third of the page below the hero, never two photograph-led sections
in a row; never a stock-site URL, a drawn illustration, an empty wash, a
row of counting marks, or an invented figure. Page invariants (F15): one
primary button style, one container width, one column gap below the hero,
one radius per nesting level, never more centred heading groups than
left-aligned ones.

### 6B. Gates (references/gates.md §4)

**Colour & surface**
- **2a Floor/M** — Purple-to-blue, purple-to-pink or cyan-on-dark gradient
  anywhere, `background-clip: text` included → one anchor hue, solid ink.
- **2b Reflex/M** — Gradient text in any other hue. Guard: single-hue ramp
  (stops within 40°), both stops tokens, 40+41 pass → solid ink; weight or
  a display face.
- **7a Floor/M** — `#000`, `#fff`, `oklch(0%…)` or `oklch(100%…)` as a
  colour outside the token block → tint toward anchor hue, chroma ≥0.005.
- **7b Reflex/M** — A surface token resolving to a pure absolute. Guard:
  stamp says `surface: absolute`, 40+41 pass. Modern-minimal allows `#fff`
  paper → tint the paper.
- **22 Reflex/M** — Zero-chroma neutrals on a page with an anchor hue.
  Modern-minimal exempt → chroma ≥0.005.
- **23 Reflex/M/R** — Accent past ~5% of any viewport without a declared
  posture; render tier fails past 8% (atmospheric 30%). A declared surface
  colour under a stated posture is not accent → retreat, or declare
  posture in stamp.
- **29 Reflex/M/J** — Glow and wash: aurora/mesh blobs behind text,
  floating blurred orbs, chromatic radial halo/spotlight, coloured
  zero-offset glow shadow on dark. Atmospheric allows two fixed radial
  blooms, each 20–30% of canvas, never animated → solid/grained surface;
  elevation by lightness, shadows with offset and blur.
- **65 Reflex/M/J** — The named look on a custom/unthemed build: cream
  paper (L≥90, hue 55–105), high-contrast serif display, terracotta/clay
  accent (hue 15–55). A catalog theme carrying it is dealt only on its
  keywords. Guard: prompt pins it → move one axis: accent first, paper
  second, display last.
- **74 Reflex/M** — The stock swatch: a framework's default palette
  (Tailwind indigo-500, violet-600, slate-900 and kin) as a token or
  utility. Guard: pre-flight found it in the project → a colour mixed for
  the page in OKLCH.

**Type**
- **1 Reflex/M** — Inter, Roboto, Open Sans, Poppins, Lato or a system face
  as the display → a display face from the theme or `fonts.md`.
- **25 Reflex/M/R** — Running prose `max-width` outside 45–75ch, or
  rendered lines of ~88 chars or more over three lines; a lede/caption of
  ≤2 sentences may sit from 28ch → `max-width: 65ch`.
- **37 Reflex/M** — More than three font families. Guard: a font slot
  (`craft.md` §8) with its stand-in waived → display, body, one outlier.
- **38i Floor/M** — One italic word inside an otherwise roman heading → a
  line break, or the whole head set one way.
- **38ii Reflex/M** — An italic display system. Guard: declared on
  `--font-display`, on every head at that level, true italic with
  `font-synthesis: none` → roman display.
- **38iii Reflex/M/J** — The accented word: one word/phrase in a heading
  set apart by colour, weight, highlight or underline. Guard: the theme
  names it as its signature and it appears once, in the hero → whole head
  one way; line break; second line at second size.
- **55a Floor/M** — An uppercase display head that can wrap with
  `line-height` under 1.0 → 1.0 at least, 1.02–1.08 recommended.
- **55b Reflex/M** — A single-line caps lockup under 1.02. Guard: it
  cannot wrap at 320px → leave it.
- **64 Reflex/M** — Mono as costume: monospace on labels, captions, meta
  rows, table heads or small type when neither display nor body is mono
  and the content is not code, a figure or a measurement. Guard: theme's
  material is mono, or the text is code → labels in body face, a step
  smaller, normal case.
- **75 Reflex/R** — Text that strains: running text under 12px, functional
  text under 11px, multi-line prose leaded under 1.3 → body 16px at
  1.5–1.65; labels one step smaller.
- **67 Floor/M** — The tracked-caps label (house rule): a label, caption,
  table head, nav link, tag, chip or any text ≤15px set uppercase or in
  small caps, or letter-spaced past 0.03em. Legal: a wordmark; a control
  on a page whose display is itself uppercase, tracked ≤0.04em → body
  face, a step smaller, sentence case, untracked.

**Structure & layout**
- **3 Reflex/M/R** — Card tells: three equal columns of icon-above-heading
  tiles, an icon in a rounded tile above a heading, a thick coloured side
  stripe on a card → vary widths/heights, inline icons, hairline or no
  border.
- **4 Floor/M** — A card inside a card → one containment layer.
- **6a Floor/M** — A hero sized in `vh` → `dvh` or `svh`.
- **6b Reflex/J** — A hero ≥92dvh with no stamped `hero:` posture, or
  title, lede, action and mark all on one centred axis. Guard: 44b passes.
  Atmospheric and playful reach the centred canvas as their normal answer
  → at most two centred elements; break one alignment.
- **8 Reflex/J** — The AI template (hero, three features, call to action,
  footer), or the same shape as one of the last three logged builds →
  build differently; read `.hallmark/log.json`.
- **9 Reflex/J** — Every section separated the same way with the same gap
  → climb different rungs of the surface ladder in different places.
- **24a Floor/M** — A raw `padding`, `margin` or `gap` length where a
  `--space-*` token exists → the token.
- **24b Reflex/M** — Off-scale spacing. Guard: three at most, each an
  optical nudge → the scale.
- **34 Floor/M/R** — Horizontal scroll at any width 320–1920;
  `overflow-x` missing on `html` and `body`; `100vw` widths →
  `overflow-x: clip` on both, `width: 100%`.
- **44a Reflex/R/J** — Hero content off centre for its posture (measured
  on what is painted): Settled, Banner, Corridor, Stage want the second
  1.0–1.5× the first; Ledge inverts; Poster waives when anchored; custom
  hero is free → centre content in its screen.
- **44b Floor/R/J** — Headline, lede, primary action and the visual's
  focal point not all visible at 1280×800 without scrolling → pull display
  clamp down, tighten leading, two-line lede, trim padding.
- **44c Reflex/R/J** — At 1440×900 the next section starts above y 760 or
  below y 900, or the hero visual's centre is >60px from the text block's,
  or it stands >120px from the text or is pinned to the viewport edge.
  Guard: Poster/Ledge/Banner posture, Stage visual bleeding off outer edge
  (edge clause only), or custom run → visual beside text; hero fills its
  screen and only its screen.
- **44d Floor/M/R** — At 1920×1080 the container has no `max-width`,
  gutters under 120px, a grid gains columns, or the hero no longer fits →
  cap 1360–1520 and centre; hold column counts; cap `vw` visuals.
- **50 Floor/M** — An image-bearing grid track on bare `1fr`; a display
  head without `overflow-wrap: break-word; min-width: 0` → `minmax(0, 1fr)`;
  `break-word`, never `anywhere`.
- **53 Floor/M** — CSS-only radio tabs at `position: absolute; top: 0`
  with no JS guard (page jumps on every click) → radios in flow at zero
  size, or a handler with `preventScroll`.
- **56 Floor/M/R** — Two `position: sticky; top: 0` elements →
  `top: var(--banner-height)` on the second; `--z-sticky-nav` above
  `--z-sticky`.
- **58 Floor/M/R** — More than ~80 words in any 900px window at 1440, or
  a hero with more than two text blocks before its actions (house rule) →
  headline, one sentence, actions; a section is a head block, then its
  composition.
- **59 Reflex/M/R** — A gap under 120px between sections at 1440 (64px
  where the paper changes), or every gap the same. Guard: a dense
  macrostructure that separates with rules and colour → 120px at least,
  varied.
- **71 Reflex/R** — The crowded head: ≥2 h2–h4 nearer what precedes them
  than what they head (space above under 0.75× space below and ≥12px
  short). Heads in a box under 200px tall exempt → at least twice the
  space above a head as below it.
- **72 Reflex/R** — The cramped box: text in a filled/side-bordered box
  over 100×30px closer than max(8px, 0.5em) to its sides or max(4px,
  0.3em) to its top/bottom (em part capped at 24 and 12px), or running
  text within 8px of a phone's edge → pad the box; a 16px gutter.
- **77 Reflex/R** — The thin section: below the hero, a body spanning
  under ¾ of the container at 1440 that is not a statement, or a section
  with no mass (no visual 300px tall, no set of three across, no
  list/table of three rows, no statement at section size). Guard: a band
  of one line and an action, once a page → widen body to ten columns, add
  a visual, set a statement, or merge the section.
- **78 Reflex/R** — Section heads too small: median `h2` below the hero
  renders under 40px at 1440. Guard: Long Document, Letter or Photographic
  shape → `h2` at `--text-section`, item titles at `--text-title`.
- **79 Reflex/R** — The dead band: at 1440×900, >160px of nothing between
  the hero's lowest content and the fold or the hero's foot, whichever
  comes first. Guard: Ledge or Poster posture → centre content and grow
  visual/head; never fill with copy.
- **80 Reflex/R/J** — The drawn illustration: inline SVG or CSS figure of
  an object/plant/animal/person/product/building/landscape/scene past icon
  size (render tier flags an SVG ≥120px with ≥3 curves or ≥3 fills and no
  text). Guard: a chart, map or diagram of real data/system, named as one
  (`class`/`aria-label`), or the user's logo → a photograph, the product
  built, or type at scale.
- **81 Reflex/R** — The empty picture: a `data-slot`, or a gradient block
  ≥300×200px, showing nothing but its wash → the user's image, a library
  photograph, or the product at full fidelity.
- **82 Reflex/R** — The counting device: ≥24 identical marks (ticks, dots,
  bars, squares) standing for a quantity. Guard: a chart whose marks
  differ in value or colour → set the number in type.
- **83 Reflex/R** — The photo wall: below the hero, photographs cover more
  than ~a third of the page at 1440 (45% on Photographic/Portfolio Grid
  shape). Guard: a gallery/portfolio of the user's own work → keep
  strongest pictures, set big; carry rest in theme's material.
- **84 Reflex/J** — The fake product: page shows a built mock of a product
  that exists and could be reached (URL, dev server, project in folder,
  app on machine), or a drawn interface where a screenshot belonged.
  Guard: product does not run yet, or capturing it would show private
  data → run it, put it in a telling state, capture with
  `scripts/capture.mjs`.
- **85 Reflex/R** — The stock close: last section before footer, or footer,
  is an email sign-up (form of 1–2 fields, one an email) on a page whose
  job is not one where a mailing list is native (subscribe, join, attend,
  listen, visit), or whose stamp names no `job:`. Guard: user asked for a
  sign-up; a form whose button books/enquires/orders/starts the product →
  end on what the visitor came to do.

**Chrome & copy**
- **19 Floor/M** — Copy tells: placeholder names (Jane Doe), startup
  clichés (Acme, Nexus), buzzwords (seamless, robust, empower, supercharge,
  elevate, effortless, unlock, unleash, next-generation, world-class,
  best-in-class, industry-leading, mission-critical, future-proof),
  rebuttal cadence ×3+ ("Not a feature. A platform."), "quietly trusted
  by", em/en dashes, filler openers ("Built for the modern team", "In
  today's landscape"), a stock second action beside the primary (*Learn
  more*, *Get started*, *Book a demo*). A stock footer line (*All rights
  reserved*) is a WARN; the page's own name is never a cliché → say what
  the product does, in its own nouns.
- **20 Floor/M** — The Hallmark stamp missing from the first lines of CSS
  → write it.
- **42 Reflex/M** — Chrome by reflex: the AI nav (wordmark left, inline
  links, button right, hairline under) or the AI footer (four link
  columns, social row, copyright) without the stamp naming it → decide it
  and name it (`nav:`, `footer:`), or build another shape.
- **46a Floor/M** — An invented metric, testimonial, logo wall or
  case-study count → the user's number, a text slot, or nothing.
- **46b Reflex/J** — A bare figure as the hero's only headline. Guard:
  user-supplied and labelled → pair it with the line that says what it
  means.
- **47a Floor/M** — A hand-drawn browser bar (traffic lights, URL pill) or
  OS window title bar → a real screenshot in a `<figure>`, or no chrome.
- **47b Reflex/M** — A phone, laptop, terminal or editor frame. Guard: one
  frame, real content inside → one frame or none.
- **47c Reflex/J** — Imitation material: a hero "product UI" of styled
  divs outside a `data-slot`, a many-vertex `clip-path` standing in for a
  photo's edge, CSS bevels/embossing faking a physical object, a
  decorative grid/stripe background with nothing under it. Guard: theme's
  material is geometry and the drawn thing is geometry, not a picture →
  product built inside a slot, a real asset, or nothing.
- **54 Floor/M** — The eyebrow (house rule): short inert type before a
  heading that announces it, in any geometry (stacked, beside, pill,
  ordinal, category tag over a card, `TRUSTED BY` over logos). Legal:
  `<figcaption>`, `<th>`, `<label>`, a nav/tab label, a byline or `<time>`,
  a unit after its figure, a real filename, a live `role="status"` chip,
  one linked announcement going somewhere real → open the section another
  way.
- **63 Floor/M/J** — Template punctuation (house rule): meta strings
  joined with middle dots (`A · B · C`), an arrow glued to link/button
  text (`Learn more →`), decorative status dots before labels,
  `WORD - fragment` labels. Legal: one dot in a byline, a caption or a
  live state, a marquee's repeating separator. Script fires from two dots;
  one dot is judged → line breaks, columns, hairlines; a verb as the
  label.
- **66 Reflex/J** — Decoration text: rotated vertical text with nothing to
  say, scroll cues, a version badge or `BETA` pill in the hero, a
  weather/locale strip, a mono-caps strip under the hero, credit captions
  under stand-ins, a `01 / 4` count on tiles. Guard: prompt is a launch,
  venue or distributed studio and the text is a fact → delete it; a lost
  fact becomes a caption or footer line.
- **68 Reflex/M** — The wireframe page: >5 empty `data-slot`s on one page
  (a slot holding an image/built sample is not empty), or ≥4 in one row.
  Guard: user asked for that many slots and named them → set the set in
  type; a slot that stays holds a library photo or the product.
- **69 Reflex/M/J** — The echo: one fact (price, time, date, count)
  printed in ≥4 sections (repeats inside one section count once), or a
  section's last line restating its heading. Guard: a ledger/table whose
  rows repeat a value by nature → say each fact once, where it does work.
- **70 Floor/M/J** — The fake send: a form/control that prints success
  ("Sent", "Reserved", "You're on the list", "Thanks") with no request
  behind it, or confirms something the prompt never offered → an empty
  `data-endpoint` and no success state until the form is wired; the
  handoff names the endpoint.

**Motion & interaction**
- **10a Floor/M** — `transition: all`; animating `width`, `height`, `top`
  or `left` → list the properties; `transform` and `opacity`.
- **10b Reflex/M** — Transitioning `margin` or `padding`. Guard: a morph
  whose outer height is invariant (scroll-morphing nav) → `transform`.
- **11 Reflex/M/J** — Hover effects: same lift/scale on every card, >1
  effect on one element, an image scaling/rotating on hover, a hover state
  on a non-interactive element → one signal per element, on the container,
  not the image.
- **12 Reflex/M** — Bounce or overshoot easing on UI state. Playful with a
  declared spring posture may use it on the primary action and one
  character moment → exponential ease-out.
- **15 Floor/M** — A focus ring that fades in → instant.
- **16 Reflex/J** — A celebratory toast for an effect the user already
  sees → silent success.
- **17 Floor/M** — Tooltip focus delay equal to hover delay → hover
  800–1000ms, focus 0.
- **18 Floor/M** — Auto-rotating content with no pause on hover and focus
  → pause on hover and focus, and a visible pause control on anything
  moving past 5 seconds.
- **26a Floor/M/R** — An interactive element with no `:focus-visible`, a
  ring under 3:1 against what it is drawn over, or an outline removed with
  nothing in its place → a ring at 3:1 or better, instant.
- **26b Reflex/M** — Missing `:active` or `:disabled`. Guard: not a form
  control, no `aria-disabled` anywhere → all eight states.
- **27 Floor/M** — A keyframe or transform transition without a
  `prefers-reduced-motion: reduce` fallback (`transition: all` over a
  hover transform counts) → add it.
- **28a Floor/M** — A video autoplaying without `muted`;
  `loading="lazy"` on the LCP element → `autoplay muted loop playsinline`;
  `fetchpriority="high"` on an LCP image, a preloaded poster for an LCP
  video.
- **28b Reflex/M** — Video without `poster` or a priority hint. Guard:
  below the fold and not the LCP → add them.
- **39a Floor/M** — Input states that break: border width shifting
  between states, a focus ring built from `border`, an input
  taller/shorter than its adjacent button, disabled by opacity alone →
  constant border, `outline`, shared height, three disabled channels
  (opacity, `cursor: not-allowed`, native attribute).
- **39b Reflex/M** — Control height outside 44–52px on a marketing page.
  Guard: app UI at 32–40px with the hit-target expansion → the number.
- **62 Floor/M** — Content hidden at rest: a reveal class setting
  `opacity: 0` or `visibility: hidden` that depends on JavaScript to show
  it, with no `.js` scoping, no self-running CSS animation and no
  `@starting-style` → visible by default; hide only under a `.js` class,
  or animate from visible with `@starting-style`.

**Assets & access**
- **30a Floor/M** — An emoji standing in for an icon → one icon library,
  custom SVG, or typography.
- **30b Reflex/M** — Two icon libraries on one page. Guard: the second is
  a brand/platform mark in ≤2 slots → one library.
- **33 Floor/M** — A decorative `<svg>`, `<canvas>` or CSS-art element
  with neither `aria-hidden="true"` nor a label → hide it or name it.
- **76 Floor/M/R** — A broken image: an `<img>` with no source or one
  that does not load; a library photo with no credit on the page; a paid
  stock photo (a free stock hotlink is a WARN) → the real file, or a
  library photo credited in the footer.
- **73 Floor/R** — Text painted under another element: an opaque box,
  image or another run of text covers a line of it (sticky/fixed chrome
  excepted) → give the text its own space, or its own surface above the
  cover.
- **40 Floor/M/R** — Text, icon, focus ring or a field's edge under its
  contrast threshold against its computed background (body 4.5:1 or APCA
  Lc 60; large text, icons, rings, field edges 3:1 or Lc 45) → fix the
  pair; a field edge takes `--color-muted`.
- **41 Floor/M/R** — Button text within 5% L and 0.05 chroma of its fill;
  `--color-accent-ink` missing where the accent carries text; a dark panel
  that does not swap its text colour; grey text on a coloured surface →
  the paired ink token.
- **48 Floor/M** — A colour or `font-family` literal outside the token
  block → lift it into the tokens.
- **49a Floor/M** — A button label or primary nav link wrapping at any
  width 320–1920 → shorten it; `white-space: nowrap`.
- **49b Reflex/M/R** — A footer link, tab or breadcrumb wrapping. Guard:
  a real phrase that cannot shorten, two lines at most → shorten it.
- **32 Ledger/J** — The same section compositions in the same order as a
  logged build; a fingerprint sharing >3 of six axes with a logged entry
  → change a composition or the order; say the delta in the stamp.

**Finish checks (F1–F26, never blocking; F9's fake-avatar half is a FAIL)**
F1 straight quotes in prose · F2 `...` for an ellipsis · F3 no
`text-wrap: balance` on display heads · F4 >1 filled-primary button recipe
on a page (dialogs count as their own page), or two filled buttons side by
side · F5 an icon in a coloured coin · F6 display-size figures without
tabular numerals · F7 one container recipe stamped on ≥6 selectors, or the
pill radius on ≥5 selectors that are not controls/tags/badges · F8 >1
scroll-choreography pattern · F9 fake-human avatar hotlinks (this half is
a FAIL) or person-keyword stock URLs · F10 a Lottie where CSS/SVG would do
· F11 a highlighter band at the baseline instead of behind the x-height,
or an underline thicker than 2px or offset >0.25em · F12 a flex row of
unequal heights without `align-items: center` · F13 the outlier face
carrying >1 role · F14 a helper-text slot with no reserved
`min-height: 1lh` · F15 page invariants broken: >1 primary button style,
container width, column gap below the hero or radius per nesting level, or
more centred heading groups than left-aligned ones · F16 browser surfaces
unthemed: no `::selection`, `caret-color` or `scrollbar-color` on a page
with a committed palette · F17 a text block squeezed into a sliver at 1440
(under ~16 chars wide over ≥4 lines) · F18 a `data-slot` rendering under
40px in either dimension at 1440, or a page with slots and no
`hallmarkSlots` script · F19 >3 font weights in running use, display and
body together · F20 a grid/wrapping row leaving one item alone on its last
row under a fuller row · F21 a heading level skipped · F22 justified text
without `hyphens: auto` · F23 a document without `lang`, a `<title>` or a
meta description · F24 a hairline border under a wide soft shadow (≥24px
of blur after a negative spread) on one surface · F25 content a phone
never gets: ~40 words or more shown at 1440 and hidden at 375, navigation
aside, or a table opening with ≥2 columns off-screen · F26 a paragraph
that leaves one word on its last line, or a head of 2–3 lines ending on a
stub, at 375 or 1280.

### 6C. sloplint.mjs — what the script ACTUALLY implements (audited line by line)

- Central table `CHECKS` (~164 `report()`/`at()` call sites): check1,
  check2, check3, check3Stripe, check4, check6a, check7, check10,
  check10Motion, check11, check12, check15, check17, check18, check19,
  check20, check22, check23, check24, check24a, check25, check26, check27,
  check28, check30, check33, check34, check37, check38a, check39,
  check40_41, check42, check42Footer, check46, check47, check48, check49,
  check50, check50Wrap, check53, check54, check55, check56, checkCopyTell,
  check62, check63, check64, check65, check67, check38c, check19Tells,
  check58Static, check68, check69, check70, check42TwoButton,
  check47Placeholders, check65Tailwind, check29Glow, check11Lift,
  check15Fade, checkF1–checkF9 (minus F10–F14), checkF15, checkF16,
  checkF21, checkF22, checkF23, checkF24, check76, checkTailwind,
  checkComponentText. Parses `.html` + `.css` + `.jsx/.tsx/.vue/.svelte/
  .astro` (Tailwind class strings, `cn/clsx/cva` calls). Own CSS/HTML
  parsers; colour engine with OKLCH conversion, contrast ratio, token
  resolution.
- Tier map is HARD-CODED in the script, NOT derived from gates.md at
  runtime (despite the header comment). `F*` → `finish` by pattern;
  anything unlisted → `floor` by default. Severity conversion in
  `report()`: call-site `FAIL` on a reflex tier prints `REFLEX` (or
  `WAIVED`); on ledger (32) prints `NOTE`; `WARN` + dismissed → `DISMISSED`,
  + waived → `WAIVED`, + answered (finish) → `ANSWERED`. Exit code 1 iff
  fails>0 or reflex>0 (and not `--before`). `copy: verbatim` in stamp
  downgrades copy gates 19, 58, 69 to `NOTE`; `redesign:` stamp downgrades
  structural gates to `NOTE`. Scope filters: `--scope component` drops
  `PAGE_ONLY` gates; `--scope app` drops `APP_SKIP`; `--stage hero` drops
  `HERO_SKIP`.
- Exact thresholds (selection): 2a — gradient stops chroma C>0.04,
  alpha>0.05; purple hue 265–330 + blue 200–264 = purple-to-blue; purple +
  pink 331–25 = purple-to-pink; cyan 170–230 + dark paper L<0.4 =
  cyan-on-dark. 2b guard — single-hue ramp, stops within 40°. 7a — pure
  `#000`/`#fff` (channels <0.001 / >0.999), alpha=1, as literal. 22 —
  OKLCH chroma exactly 0, alpha≥1; fix ≥0.005 chroma. 23 — accent on
  surface selector or rule with (min-)height ≥40vh/dvh/svh or ≥320px, or
  `inset: 0`; accent colour on display text ≥48px; opacity suffix ≤0.2
  exempt; stamp `posture: drenched` exempt. 29 — glass:
  `backdrop-filter: blur()` + near-white (rgb>0.85) or near-black (<0.15)
  bg, alpha<0.95; glow shadow: coloured stop C>0.04, alpha>0.05, offset
  0,0, blur>20px; blurred orb: `::before/::after` + absolute/fixed +
  `filter: blur(>40px)`. 65 — paper L≥0.90, C≥0.006, hue 55–105 AND accent
  C≥0.08, hue 15–55 AND display in a named serif list (bodoni, didot,
  playfair, fraunces, cormorant, etc.). 74 — token-block hexes
  `#0f172a|#1e293b|#6366f1|#8b5cf6|#3b82f6|#f8fafc|#64748b`; ≥5 distinct
  Tailwind palette classes in one doc. 1 — display face in {inter, roboto,
  open sans, poppins, lato, system-ui, arial, helvetica, segoe ui}.
  25 — prose max-width outside 45–75ch (floor 28ch for lede/caption).
  37 — >3 distinct non-generic families (fires at 4th). 38i — `<em>/<i>`
  inside h1–h6. 38iii — accented-word child of h1–h3 covering <80% of head
  text; guard: single selector, in hero/h1/once above first h2. 55a —
  uppercase + line-height <1.0 (and <1.02 with heading selector or
  font-size ≥28px, not nowrap). 64 — mono on label-ish selectors unless
  data-ish; Tailwind `font-mono` on text ≤14px. 67 — tracked-caps:
  letter-spacing >0.03em (or >0.045em where display is uppercase), text
  ≤15px, capsRatio ≥0.95 with ≥5 letters in markup. 3 — grid exactly
  `repeat(3, minmax(0,1fr)|1fr)` / three 1fr tracks + icon + heading; side
  stripe border ≥3px. 4 — card-class nested in card-class. 6a —
  `(min-)height` with `vh` (not dvh/svh) on hero selector. 24a — raw
  px/rem spacing equal to a `--space-*` token value (>0px), first 8 per
  file. 24b — px value |v|>2 AND (v%4≠0 or non-integer). 34 —
  `overflow-x: hidden` on html/body; `overflow-x: clip` not on both; any
  `100vw` width. 50 — bare `fr` track holding images; display head with a
  word segment ≥16 chars and no `overflow-wrap: break-word|anywhere` /
  `word-break` / `hyphens: auto`. 53 — radio tabs `position:absolute|fixed`
  + `top: 0` with no `preventScroll`. 54 — eyebrow: adjacent pair, A ≤7
  words / ≤56 chars, <2 digits, class in EYEBROW_CLASS list OR ≥2 signals
  (uppercase/capsRatio≥0.6, tracking ≥0.04em, size ≤15px, mono) OR
  announce-words list. 56 — ≥2 sticky `top: 0` rules. 58 — h1 >7 words;
  first hero `<p>` >12 words; page total visible words >450 (≥5 sections
  or a footer). 10a — `transition: all`; keyframe/transition animating
  width/height/top/left/right/bottom/inset/flex-basis/grid-template-columns.
  10b — same for margin/padding (WARN). 11 — same scale (k≠1) on :hover on
  ≥2 selectors; scale/rotate on hover for img/picture/figure/video;
  translateY(-) + box-shadow hover on ≥3 selectors. 12 — cubic-bezier
  y1/y2 >1.05 or <−0.05 on UI-state selectors; playful exemption: genre
  playful + `--ease-spring` token + spring-home selector, max 2 selectors.
  15 — focus rule transitioning outline/box-shadow/opacity/all. 17 —
  tooltip :hover and :focus both with transition-delay ≥100ms (script
  checks existence only, not equality/values). 18 — infinite animation on
  carousel/marquee/ticker/rotate/slider/scroll/auto selector with no
  `:hover|:focus|[data-loop]` pause rule. 26a — no `:focus-visible`
  anywhere while interactive content exists. 26b — no `:active`; no
  `:disabled` when form controls exist. 27 — any `@keyframes` or transform
  transition without `@media prefers-reduced-motion` anywhere. 28a —
  `<video autoplay>` without `muted` (FAIL); `loading="lazy"` on first
  media element (WARN). 28b — `<video>` without `poster`. 39a — input
  border-width shift between base/state; focus via border without outline;
  disabled via opacity alone without `cursor: not-allowed`. 62 —
  reveal-ish selector setting `opacity: 0`/`visibility: hidden` without
  `.js` scoping / `@starting-style` / keyframes ending at opacity 1.
  19 — placeholder names (jane doe, john smith…), clichés Acme/Nexus,
  em/en dashes, buzzword list (seamless(ly), robust, empower, supercharge,
  best-in-class, industry-leading, mission-critical, future-proof,
  unleash, elevate, effortless, unlock, next-generation, world-class,
  cutting-edge, streamline, revolutionize, game-changer, enterprise-grade,
  "quietly trusted", "built for the modern", "in today's", "whether
  you're", "we've got you covered", "say goodbye to", "no credit card
  required", "everything you need to", "all in one place", lorem ipsum,
  "made with ♥"), rebuttal cadence ×3, stock link labels (learn more,
  read more, click here…) ×2 → WARN, `Meet <Name>` headings, three-word
  triad heads; hero 2nd control labelled exactly learn more / see how it
  works / watch (the) demo / get started / book a demo while 1st is filled
  → WARN. 20 — no Hallmark stamp on first non-empty CSS line. 42 — nav
  with 4–6 links + 1px hairline + CTA; footer with ≥4 `<ul>`s or
  4-equal-column grid with ≥3 link groups. 46a — invented metrics via 7
  regexes (`\d+x faster`, `trusted by N+`, `99.9+%`, `N+ teams/users/…`,
  `N% faster/uptime/…`, `+N% conversion/growth/…`, `saves N hours`).
  47a/47b — re-drawn browser/OS/device chrome class/selector patterns.
  47c — placeholder image services only (placehold.co,
  via.placeholder.com, source.unsplash.com/random, dummyimage.com).
  63 — ≥2 middle-dot separators per text element; `<a|button>` text
  ending →/->/›/»/⟶; `^[A-Z]{3,} - \S` labels <60 chars; ≥3 empty dot
  spans page-wide. 68 — >5 empty `data-slot`s (fires at 6th); ≥4 slots
  sharing a parent/grandparent. 69 — a fact (currency/number+unit/time
  `HH:MM`) in ≥4 distinct regions. 70 — form/submit + success string
  ("sent", "thanks", "reserved", "booked", "you're in"… 4–140 chars, ≥2
  words) with no fetch/XHR/sendBeacon/`.submit()`/axios/`$.ajax`
  anywhere. 30a — emoji as icon (≤4-char text in icon-ish class, in
  h1–h6/button/a/label/th, leading text node, placeholder), capped at 8
  flags. 30b — ≥2 icon libraries (material, heroicons, lucide, phosphor,
  font-awesome, feather, tabler, bootstrap-icons). 33 — `<svg>`/`<canvas>`
  with neither aria-hidden nor label. 48 — colour/font literal outside
  token block (incl. inline styles; Tailwind arbitrary values). 49 —
  clickable label >24 chars without `white-space: nowrap`. 76 — Unsplash
  `premium_photo` URL → FAIL; other stock hotlinks (unsplash/pexels/
  pixabay) → WARN; library photo used with no credit → FAIL; `<img>` with
  no/empty/`#` src → FAIL. F-checks implemented: F1 straight quotes, F2
  `...` ellipsis, F3 no `text-wrap: balance` on display heads (h1/h2 or
  ≥40px), F4 ≥2 filled-primary button recipes (fires at 2nd) + two filled
  hero buttons, F5 icon in coloured circle (radius ≥50% or ≥999px, bg set,
  width/height ≤64px), F6 display figures ≥24px without tabular numerals,
  F7 same container recipe on ≥6 selectors / pill radius on ≥5 non-control
  selectors, F8 >1 scroll-choreography pattern family, F9 fake-avatar
  services (i.pravatar.cc, dicebear, randomuser.me,
  thispersondoesnotexist, ui-avatars) → FAIL / stock person-keyword
  Unsplash URL → WARN, F15 >1 container max-width ≥900px / >2 column gaps
  ≥24px, F16 missing `::selection`/scrollbar-color/caret-color when
  `--color-accent` exists, F18 slots with no `hallmarkSlots` script, F21
  skipped heading level, F22 `text-align: justify` without `hyphens: auto`,
  F23 missing `lang`/`<title>`/meta description, F24 hairline border +
  box-shadow blur ≥24px on same rule.
- Waiver guards re-derived by the script: 2b (gradient ramp stops are
  tokens, hue span ≤40°), 7 (stamp `surface: absolute`), 23 (stamp posture
  restrained/committed/full-palette/drenched), 37 (≤4 families), 38ii
  (`font-synthesis: none`), 38iii (accented word in hero only), 42 (stamp
  has `nav:` + `footer:`), 64 (a font token is mono), 65 (stamp `by
  request|pinned|user named`), 44 (stamp `hero:`). Waiver rejected if
  reason <24 chars, boilerplate, reused verbatim, or sharing no ≥4-letter
  word with the page. >3 waivers total → NOTE "house style, not
  exceptions".
- Render tier (`sloplint-render.mjs`, `--render`/`--url` only; measured at
  375 / 1280×800 / 1440×900 / 1920×1080): 34 measured scrollWidth>
  innerWidth+1; 44b FAIL (h1 or primary CTA bottom >800px at 1280×800);
  44a/44c REFLEX; 44d FAIL (container/gutters/columns at 1920×1080);
  58 (~80 words/900px window; hero >2 text blocks); 59 (gaps <120px /
  <64px on paper change); 71 (head space above <0.75× below and ≥12px
  short); 72 (cramped box; text <8px from phone edge); 73 text under
  another element; 75 running text <12px, functional <11px, leading <1.3;
  77/78/79 thin section / median h2 <40px / dead band >160px; 80–83, 85
  drawn illustration (SVG ≥120px, ≥3 curves/fills), empty picture
  (≥300×200px), counting device (≥24 marks), photo wall (>~⅓ photos; 45%
  photographic), stock close; 39b control height outside 44–52px; 49a/49b
  measured wrapping; 25 rendered lines ≥~88 chars over 3 lines; 40/41
  computed contrast; 23 measured accent footprint; 26a focus ring <2.95:1
  (code threshold; gates.md says 3:1); 62 >30% of page text hidden after
  load (>500 total / >150 hidden words); 56 duplicate sticky; 3 measured
  card tells; F17 text block <~16 chars wide over ≥4 lines; F18 slot
  <40px; F19 >3 font weights; F20 lone last-row item; F25 ≥40 words shown
  at 1440 hidden at 375 / table ≥2 columns off-screen; F26 orphan last
  word / stub head.
- NOT implemented in sloplint.mjs (judge-only or render-only): 6b, 8, 9,
  16, 32, 39b, 46b, 59, 66, 71, 72, 75, 77, 78, 79, 80, 81, 82, 83, 84,
  85, F10, F11, F12, F13, F14, F17, F19, F20, F25, F26. **84 (fake
  product) has no check in either file — judged only.** 47c only partially
  static. 39a's adjacent-button height clause unimplemented statically.
- Gaps found by the auditor: tier map hard-coded (gates.md never read at
  runtime); call-site grades contradict tiers (46a and 70 are WARN despite
  floor; 40/41/58/49-static are WARN despite floor; F9 fake-avatar is the
  only Finish FAIL); check17 tests only that both tooltip delays exist,
  not their values; check58Static doesn't test the 50-char h1 limit or
  the 80-words/window rule; check50Wrap doesn't test `min-width: 0`;
  render 26a uses 2.95 not 3:1.
- `--before`/`--kept` bookkeeping: `--before` writes
  `.hallmark/before.json`; `--kept` reports under pseudo-gate `kept` —
  FAIL for hard losses (links, fields, form handlers, test hooks, script
  hooks, forms, scripts hiding elements with `hidden` but no
  `[hidden]{display:none!important}` rule); WARN for soft losses
  (headings/figures/images/ids gone/reworded, word count dropping below
  60% of before when before >80 words, pages not rendered/read,
  `dropped|reworded` stamp entries with reason <12 chars).

### 6D. Hallmark theme file format (brief)

`references/themes/<slug>.md` + `<slug>.jpg`. Frontmatter fields (verified
on `coral.md`, `arcade.md`): `name`, `slug`, `genre` (modern-minimal /
editorial / atmospheric / playful), `paper` (light/dark + L + hue, e.g.
`light 97 55`), `display` (e.g. `grotesk-sans General Sans`), `accent`
(e.g. `warm 30`), `posture` (restrained / committed / full-palette /
drenched), `keywords`, `material` (prose description), `photo` (treatment,
e.g. `muted sepia=8`), `pictured` (sections pictured). Body: prose
description + `## Tokens` CSS `:root` block (paper/ink/muted/rule/accent/
accent-ink, font-display/body/outlier, radii, shadows, tracking, weights).
51 theme files in the installed skill. A theme is a material, not a plan:
it never sets what the page contains or in what order; where it disagrees
with shape/genre/craft on material, controls or motion, the theme wins;
the Floor and the user's own words beat both.

### 6E. Overlap hallmark ↔ impeccable (useful for V2)

Both hard-ban: the eyebrow/kicker above a heading; gradient text; glow/
zero-offset coloured halo; emoji as icons; card-in-card; invented
metrics/testimonials; mono as costume; a system face as display; fake
success states (hallmark 70 / impeccable clarify + delight); content
hidden at rest without a no-JS fallback. Both require: contrast 4.5:1 body
/ 3:1 large; prose measure 45–75ch (hallmark 65ch target; impeccable
65–75ch); body ≥16px; `prefers-reduced-motion` fallback;
transform/opacity-only animation; 8 control states; one primary action
style; tokens for all colour/font values; real imagery over drawn/invented
substitutes; no `transition: all`; no layout-property animation. Hallmark
adds the machine-checkable gate system (exact numbers, render measurements
at 375/1280/1440/1920, waiver guards); Impeccable adds the judgment layer
(cognitive load ≤4 items, Nielsen 0–4 scoring, personas, P0–P3 severity,
audit dimensions, motion-capture verification, two-round reviewer caps).

---

## 7. LEMO-OPUSCAR — no license in frontmatter — DESCRIBES only

It does not detect bad web design. Each style is a fixed set of invariants;
the "detection" it offers is only *violation of that one style* — §1 of
every STYLE.md states "what it is not". The SKILL.md is only a router: it
fetches the library at `github.com/lemomo-ai/lemo-opuscar` (cloned locally
at `~/lemo-opuscar`) and hands over to `$LIB/AGENTS.md`. Style definitions
live in the library, not in the skill.

### 7A. Invariant structure (every style, from styles/_template/STYLE.md)

Every STYLE.md has exactly these 11 fixed sections (6–11 KB, rules only,
no story): 1. Essence, and what it is not — 3–5 defining traits, then the
styles it is easily confused with and the line between them. 2. Materials
& rendering — physical medium, rendering model, which effects are
procedural/world-anchored vs screen-space. 3. Colour logic — rules, not a
palette: how many hues, neutral ground, what the accent is reserved for,
value ordering, what may never be coloured. At most one example palette,
marked as an example. 4. Type & subtitles — licence-free typefaces, roles,
size ranges, subtitle reading-time rule: hold ≥ max(1.8 s, speech + 0.6 s).
5. Motion quality — frame rate/stepping, easing families, weight, what
never moves. 6. Camera grammar — vocabulary table (Move | What it
expresses | Can serve). Never names the single move for an opening, climax
or ending. Framing rules that always hold, allowed and forbidden
transitions. 7. Sound palette — instruments, foley materials, silence as a
tool, mix −14 LUFS, voice character. No score arc/BPM/key (those belong to
DEMO.md). 8. Native moves — menu of moments only this medium can do, each
with "Fits content like…" (3+ examples unlike the demo). 9. Pitfalls of the
medium — mistakes from the medium itself, each with its fix. 10. Engine —
reusable recipe files, main functions/parameters, minimal example.
11. Variation space — what the agent decides per film, plus three
structures, three openings, three endings, all far from the demo.

Hard rule (AGENTS.md): "`STYLE.md` is fixed: the style's invariants (look,
colour, type, motion, camera grammar, sound palette, native moves,
pitfalls). Keep all of it." — "Treatment first, demo later": write your own
TREATMENT.md before opening DEMO.md; use the demo only to learn techniques,
never its story, arc, shots, props or timeline.

### 7B. What may / may not change (MY-STYLES.md)

Safe to change: §3 colour (palette within its logic), §4 type, §5 motion
(tempo, how much moves), §7 sound palette, §8 native moves (add or swap
one) — the style stays itself. Changes its character: §2 materials and
rendering, the colour logic itself in §3, §6 camera grammar — possible; say
what the style loses with each change. Can't change: §1 essence (and its
"what it is not"), §10 engine — that's a different style, not a version of
this one.

### 7C. The 99 styles (15 groups)

1. Edit & Documentary (8): Caption News, 1920s Newsreel, Live Countdown
   Split-screen, City Symphony, Visual Investigation, Constructivist
   Montage, Sports Telestrator, Broadcast News Package. 2. Painting &
   Illustration (5): Crayon Picture Book, Watercolor Brush, Impasto Oil
   Painting, Urban Sketch · Pen & Wash, Colored-Pencil Science
   Illustration. 3. Sketch & Board (7): One-line Drawing, Whiteboard
   Explainer, Chalkboard, Sketchnote, Stick-figure Explainer, Tablet
   Sketch Explainer, Marker on Paper. 4. Traditional Crafts (7): Chinese
   Ink Wash, Shadow Puppetry, Ukiyo-e, Red Paper-cut, Paper-cut Lightbox,
   Stained Glass, Gilded Illumination. 5. Print & Printmaking (8):
   Risograph Print, Halftone Dossier, Woodcut Print, Copperplate
   Engraving, Silkscreen Travel Poster, Scratchboard Long Take, Pop Art,
   Vintage Engraving Collage. 6. Graphic & Type (8): Swiss Motion
   Graphics, 60s Spy Title Sequence, Art Deco, Pictogram Motion, Bauhaus
   Shapes, Scale Zoom Explainer, Text Flash Cuts ✦, Silhouette Rhythm.
   7. Line Diagrams (8): Blueprint, Isometric Infographic, Exploded
   Teardown, Line-Art Cutaway, Color-Coded Mechanism, Instruction Manual
   Art, Pen Plotter, Assembly-Line Diagram. 8. Cartoons (6): 1930s Rubber
   Hose Cartoon, 80s Cel Anime, Sci-Fi Sitcom Toon, Mid-century Cartoon,
   Comic History Cartoon ✦, Manga Panels ✦. 9. Games (4): 16-bit Pixel RPG,
   2.5D Pixel Art, Microgame Frenzy, Rhythm Game Show. 10. Film & Tape (5):
   CRT ASCII Terminal, 1920s Silent Film, Liminal Found Footage, Scratch
   Film, Double Exposure. 11. Screens & Interfaces (6): Dark Tech Keynote,
   Mascot Screencast, Sci-fi Hologram HUD, Tabletop App Flythrough,
   Spreadsheet Film, 1-bit Dither. 12. Light & Lines (5): Circuit Board,
   Firefly Pointillism, Flow-field Wind Lines, Oscilloscope Math, Neon
   Tubes. 13. 3D & Miniature (8): Brick Toy, Paper Pop-up Book, Tilt-Shift
   Miniature, Low-poly Isometric Island, Glass Product Render, Memphis
   Diorama, Isometric People Scene, Crayon World 3D. 14. Instruments &
   Evidence (8): Satellite Briefing, Engineering Briefing Board, LiDAR
   Survey, Under the Microscope, Archive Light Table, Security X-ray,
   Radar Sweep Documentary, Thermal Camera. 15. Data & Maps (6): Data
   Storytelling, Projection-Mapped Model, Data Physicalization, Transit
   Map, 3D Map Explainer, Blob Simulation. (✦ = draws with an image
   generator; without one the film cannot start.)

Only 3 STYLE.md files were read in full (impasto, satellite-briefing,
teardown) plus the _template. The other 96 follow the same 11-section
shape, but their individual bans were not extracted.

### 7D. Three styles read in full — the distinctness / ban pattern

**Impasto Oil Painting (`impasto`):** Essence: "A moving oil painting made
of knife strokes. Each stroke is a real object: a slanted plane of paint
with a ridge where the blade pressed, a lip where it lifted off, broken
streaks where the paint ran out, two colours dragged into each other. The
world is repainted from its strokes every frame, but static paint never
moves: only things that move in the story move." Banned: "Not a Van Gogh
swirl filter (strokes boiling everywhere), not a brush texture over flat
vector art, not watercolour (paint is opaque), not a 'painterly' photo
filter (strokes are designed, not sampled from noise)." Materials: value
first — "Design each set as a flat, value-planned illustration (3 values
minimum), then convert it to strokes. If the reference doesn't read at 480
px wide, no brushwork will save it." Stroke sizes by importance/depth;
strokes never cross shape groups; thin underpainting (reference blurred
~1.5 px); knife stroke longer than wide (≈ 1.7–3.1 × radius long, 0.95–1.45
× radius wide), angle jitter ≈ ±13°, value jitter ±6%. Light rakes over a
height field. Reflections are "explicit stacks of short horizontal knife
dabs under each light source, broken and fading; never a painted
rectangle." Render supersampled (2×). "No film grain: grain plus
compression eats the knife edges." Colour: planes of mixed, slightly
broken colour; "No gradients made by blending pixels: gradients are made
by stroke-to-stroke steps." Warm light against cool shadow is default;
brightest, purest chroma reserved for the story's subject, not the
background. "Colour can be an event" — every stroke can hold a grey and a
colour version. Type: titles "laid in with the knife" (stroke-by-stroke
`appear` sweep of about a second). Small text stays crisp DOM text. Serif
display face (e.g. Cormorant, OFL). Subtitles ≤ 2 lines, hold ≥ max(1.8 s,
speech + 0.6 s). Motion: "Static paint is static." Smooth 24 fps, no
stepping. Moving figures rebuilt each frame from fixed seeds so paint
doesn't boil. Actions on the music grid. Anticipation → action →
follow-through on every gesture. Camera: 9-move vocabulary table (slow
truck + push, push-in through silence, tilt-up, pull-back, rotating
crane-out overhead, same wide repeated, locked frame with moving light,
macro slide along paint, whip-pan into new plate). "Keep the camera inside
the painted plate (`half = W/2/zoom`), or the canvas shows." Transitions:
paint-over sweeps and scrapes, hard cuts on beats; **no dissolves** ("two
layers of knife ridges turn to mud"). Sound: foley follows paint (knife
scrapes on every repaint, wet dabs); acoustic instruments with hand-made
grain; one action = one sound = one cut; mix −14 LUFS, music/ambience duck
under voice ~8 dB. Native moves (6): colour re-laid by the knife; the one
coloured thing; motion paints the picture; raking light; paint-over
transition; sound made visible. Pitfalls: confined strokes shrink near
edges → add underpainting; plain rectangles read as posts/blocks → taper,
lit edge, defining dabs; proportions carry identity — check silhouettes at
thumbnail size; grain/compression destroys knife edges; re-seeded strokes
boil → fixed seeds.

**Satellite Briefing (`satellite-briefing`):** Essence: "Real satellite
imagery of a real place, graded down to an analyst's grey, with thin white
measurement lines drawn on the ground… One continuous zoom built from
stacked imagery plates carries the viewer from orbit to the ground and
back." Banned: "Not Data Storytelling (a chart on paper), not Sci-fi
Hologram HUD (no glowing wireframes or invented chrome), not Blueprint,
not Isometric Infographic (real nadir or oblique views, no diorama), not a
keynote (no slides, header bars or chapter numbers)." Also: "The ground is
a photograph… Nothing on the ground is drawn, stylised or generated."
"Two layers, two truths." Materials: plates are georeferenced rasters
nested by resolution with feathered edges; globe ray–sphere, double
precision below a few tens of km; time = dated plates swapped by a soft
scan front (never a hairline); analyst's grade: luminance with local
contrast, toned blue-black → cool silver up to ~65% grey, a fifth of the
chroma; marks are hairlines 1.2–2.6 px with a dark halo; "Screen space only
for instruments (altitude, scale bar, imagery credit) and the transcript
strip." Colour: neutral ground grey, roughly 3–65% in value. "White means
*measured*." One accent (warm, e.g. amber) for the single reading, never
decoration. A second hue may mark the claim being tested. "No false-colour
ramps over the imagery." Example palette: ground #070B0E → #A1A7A9, marks
#F2F5F6, reading #FFBE55, map blue rgb(46, 112, 206). Type: light
condensed grotesk for the reading (96–130 px, e.g. Barlow Condensed);
monospace for instruments/dates (20–34 px, e.g. IBM Plex Mono); sans for
labels (24–42 px); serif only for claim layer/title. OFL, self-hosted.
"Nothing below 20 px at 1080p, the imagery credit included." Labels stay ≥
characters ÷ 4.5 + 1.5 s (CJK). Motion: "The camera never stops: distance
interpolates in log space, segments ease, holds keep a 2–5% creep or a slow
rotation. No frozen frame longer than a second." Marks arrive by being
made (line grows, counter rolls and lands with a small pop). "Never moves:
the ground under its annotations, the instrument positions." Camera:
7-move table (oblique orbit, dive, locked nadir frame with slow creep,
push-in, track along a line, whip pan with blur, climb back to orbit).
"No crossfades between unrelated places, no hard cuts inside a zoom."
Pitfalls (licences): **not usable:** Google Earth/Maps, Bing, Esri World
Imagery, Mapbox Satellite, Planet, Maxar, news photos, AI-generated
imagery. EOX Sentinel-2 cloudless is CC BY 4.0 only for 2016. Usable: USGS
Landsat (1972 on), USGS NAIP, NASA Blue Marble/MODIS/VIIRS. "Never fill a
gap with generated imagery presented as evidence." Keep a FACTS.md (claim,
source URL, measurement method) and deliver it with the film.

**Exploded Teardown (`teardown`):** Essence — a frame reads as this style
when: the object is real and exact (geometry/positions/counts from the
product's own files — STEP, KiCad, BOM); shown apart (layers float on one
axis with even, readable gaps); photographed not drawn (PBR materials,
studio key light, cool rim, HDRI reflection, soft contact shadow); numbers
live on the object (thin leader lines, dimension lines in the scene's
perspective, never a table beside it); camera never stops travelling.
Banned: "not a glass product render (one object, material beauty, no
disassembly), not a blueprint (line drawing on a grid, no light), not a
keynote (slides, headline type, a stage), not an assembly manual (step
numbers, arrows, hands)." Materials: real-time PBR (three.js
`MeshPhysicalMaterial`) at 2× downsampled; plastics roughness 0.55–0.7;
boards painted from layout files at 14–20 px per millimetre (every trace,
via, pad, drill, silkscreen, both sides); warm key from above front, cool
rectangular rim behind following the camera; dark graphite seamless sweep
background. "Without files, build only from published dimensions… say on
screen or in the voice that it is a model, and show no number you could
not source. Never stand in a generated image for the real part." Colour:
"The product brings its own colours; the frame around it is neutral and
dark, so the product is always the brightest, most saturated thing."
Interface ink one warm white at two strengths, plus one accent reserved
for measured things. "Values are ordered: ground darkest, product mid to
light, labels lightest." Example: ground #34363a → #0d0e10, ink #f1efe9,
accent #ff6b3d. Type: names clean sans medium (28–32 px); specs/numbers
monospaced (15–22 px, JetBrains Mono) "so digits line up and read as
measurement"; label structure fixed: two-digit index in accent, name, one
spec line; units always written (mm, MB, ×n). "A label carries at most one
fact the voice does not say." Motion: 24 fps on ones, smooth and
deterministic. Separation: smooth start, fast middle, long settle
(ease-in-out cubed); layers leave top first, 0.15–0.2 s apart; repeated
parts fan out in a wave. Closing: bottom first, quicker (about 1 s per
layer), last layer lands with a real mechanical response. "Never moves:
the floor, the light rig's relation to the camera, the label column's x
position." Camera: 7-move table (orbit while separating, grazing macro
dolly, dive between layers, slow push, rise through stack, fast pull back,
high three-quarter drift). "Transitions are camera moves through the object
itself. No cuts to black, no slide transitions, no split screens." Camera
path keyed in product coordinates, monotone cubic interpolation, no
overshoot. Pitfalls: invented numbers (measure from CAD or leave out);
mixed-up revisions (check hole positions/stack heights, pin the commit);
panelised boards; zero-length edges → NaN → black squares; overshooting
camera splines (Catmull-Rom) → monotone interpolation; labels too short
(macro stops ~3 s: one fact per label); over-bright light sweeps; brand
marks on parts (plain package tops unless the user's own product); crushed
blacks (lift black plastics to dark grey, let rim light separate).

---

## 8. BANG-MOTION — MIT (v1.19.0, author Bang Tutorial) — BOTH

Builds motion graphics AND detects slide-deck/template failure with
mechanical code checks ("Larangan struktural — uji PPT yang bisa diperiksa
mekanis": check the CODE, not the feeling; "Gagal satu poin saja → rombak
sebelum ditunjukkan ke user" — fail one point and rebuild before showing
the user).

### 8A. The mechanical PPT test (8 structural bans — check code, not feeling)

1. `grep -c "class=\"scene\"\|<section" index.html` — if ≥ 3 scenes are
   `<section>`s switched on/off with `autoAlpha`/opacity → slide deck.
   Scenes must change because the WORLD/CAMERA moves (camera moves, whip
   to another corner, push-through, background changes), not because a
   section fades. Valid exception: **kartun panggung** uses cut/slide 96 px
   between stages — allowed because each stage is fully alive (≥10 objects
   acting), not a still image being faded.
2. A visual thread must survive: one subject (continuous action) OR one
   collage/paper/white world the camera travels through. Full-bleed photos
   changing with no shared world → PPT. One image + one sentence per scene,
   changing each scene → still a slideshow even if the camera moves: each
   scene needs 3–5 elements entering gradually per phrase.
3. Count text nodes per scene: eyebrow/kicker + title + body/credit = 3
   levels → PPT. Maximum two: one big number/sentence + one world label.
   Documents/stamps/date blocks with ≤ 3 short lines count as objects, not
   text levels.
4. Ken Burns (scale 1.0→1.05 on a photo) as the only motion → PPT. Motion
   every second must come from the BACKGROUND MOTION LANGUAGE chosen in
   the style brief from `techniques.md` §7c (breathing camera on textured
   background, shifting gradient, floating blob, living grain, light sweep
   per segment, big shape rotating slowly, rising particles, breathing
   grid, ghost text shifting, Ken Burns + parallax…). Bars/lines/pieces
   sweeping sideways ("lane", "range", "streak", horizontal particle rain)
   have already been used two projects in a row under different names —
   not a default; only when the theme is speed/flow, and never two projects
   in a row.
5. Transitions only fade + scale bump + light leak on every cut → PPT
   template. Whip to another corner, cut to an instrument (map/speedometer/
   profile), push-through.
6. Explainer must start from ITS starter: `starter-explainer-kartun`,
   `-jurnalisme`, `-katalog`, `-sketsa` (collage mode),
   `starter-explainer` (continuous action), or
   `starter-explainer-panggung`. NOT from `assets/starter-opener.html`
   (text opener), and not from zero.
7. **Miniature is a slide.** Camera zoom < 1.08 so a house is thumb-sized
   and empty ground fills half the screen → PPT even if everything moves.
   Split the world into frame-sized stages, not one big map to explore.
8. **Template frame (opener/promo).** Check rundown and code: first scene
   is text enlarged then exiting left; three feature tiles/cards in a row;
   a typed input/searchbar; order hook → feature → feature → promise →
   logo → CTA. Two or more without concept demand → template, even with a
   new skin. Re-pick the frame from `references/opener-konsep.md`.

### 8B. Law #1 — This is video, not slides

- Opener: **one short sentence + maximum one main object per scene.** No
  kicker ("01 — FITUR"), no sub-headline, no explanatory paragraph, no
  feature chip/badge, no technical metadata (package name, long URL).
  Chips/buttons/labels that are part of the product UI being used don't
  count.
- **New information = new visual response.** On explainer, change the
  state/action in the same world if still related; a sentence change doesn't
  have to change the shot.
- **Point lists replaced by visuals, not automatic three tiles.** Pick from
  the feature menu in `opener-konsep.md` (one feature demoed, words
  changing, object transforming, cards shuffled, tile grid…); two
  consecutive openers must not use the same method.
- **Scenes must be alive.** Camera may hold still while objects carry the
  action. Move the camera to follow or reveal something; never rely on text
  fade/slide over a still background, or repeated pan/zoom in every
  segment.
- **"Zoom in-out" = shot size, not camera breathing.** If video feels
  static or user asks for zoom, camera moves closer to the storytelling
  element (medium close-up / close-up) then pulls back to wide following
  the content beat; breathing of a few percent is almost invisible.

### 8C. Law #2 — Deterministic or dead

"Not one single line reads the system clock. All visuals are a pure
function of `tl.time()` (GSAP timeline time): spectrum, running numbers,
particles, camera shake (high-frequency sine, not `Math.random()`), flowing
object positions (tween DISTANCE, not per-frame velocity accumulation)."
Consequence: accurate scrub like an After Effects timeline, and
frame-by-frame MP4 render produces identical images every time. Checklist:
**zero use of `Date.now()` / `Math.random()` in the render path.**

### 8D. Law #3 — Style is born from the theme, not the starter, not the reference

1. **Style brief first, code later.** Before touching the starter, write
   these lines and show them to the user with the scene rundown: theme/
   product + three adjectives for the feeling to leave; concept &
   structural fingerprint (three candidate concepts from
   `opener-konsep.md`, one chosen with a reason from the product, then
   `concept · scene count · main object per scene · opening · closing`);
   palette: one main colour FROM the brand/theme (logo, app icon, site,
   packaging), one background colour, one accent — state hex AND source of
   each colour; colours not from the brand written "derivative: reason";
   display font with character matching the feeling (**not Poppins/Inter/
   Roboto/Montserrat/Arial**) + companion font (exception: claim → method
   → result concept uses the product's own UI font); text emphasis: no word
   highlight, or one highlight form (named) — word highlight is OPTIONAL,
   not default in every opener; background language per segment: one
   direction from the "Arah gaya" table for all, or a change plan (which
   segment changes, to what, why, triggered by what); signature motion: one
   motion type repeated as identity (object wipe, 3D roll per word, flying
   paper, line that draws, colour block hitting the edge…); background
   motion: one language from `techniques.md` §7c — not the same as
   signature motion, and not automatically "things passing by"; background
   surface: from menu §7d (gradient/light/texture/grainy gradient, ≥ 2
   layers) — not flat; object render style: one family from
   `techniques.md` §7e (flat, clay, glossy, glass, isometric, realistic,
   neon lines…); photo assets (if concept uses photos of people/places/
   products): source — user photo, generated via MCP Higgsfield, or
   licensed stock — ASKED to the user, plus shot list per act; transitions:
   decide which boundaries need an effect and which are fine with a cut;
   pick from menu §4c by context, not mandatory two types or mandatory 3D;
   one special moment (where the most expensive effect is used, once).
2. **Starter is architecture, not style.** Grey colours, system font and
   WebGL background in `assets/starter-opener.html` are PLACEHOLDERS. If
   any is still visible in the result, the style hasn't been applied.
   WebGL background (nebula, dust, grid, bloom) is only one of eight
   background languages; turn it off if the direction differs.
3. **Reference = rhythm, not skin.** From a reference video take: duration
   per shot, transition type, attention hierarchy, energy, motion language.
   NEVER take: palette, font, texture, layout, ornament shapes, sentences,
   scene order, unique moments (signature opening/closing, one-time
   gimmick). "Make it like this" means "this energetic", not "this
   coloured"; "use style X" means skin and motion language X, not scene X.
   Copying a reference's skin = violation even if the user supplied it —
   say so in one sentence, then offer a version born from the theme.
4. **Different from the previous project — skin AND frame.** Two different
   products must differ in at least three of four: palette, font,
   background language, signature motion — including the word-highlight
   form if used (pill + star belongs to one project, must not appear in
   another). Frame too: different concept, or ≥ 3 of 5 structural
   fingerprint elements differ. New colour on an old scene order is still
   a template. Never open an old project folder for "examples" — only the
   rules in this skill may be inherited.
5. **Background is not default dark.** Without this rule every opener comes
   out dark with nebula because the starter and examples are dark.
   Background follows the theme: light gradient, soft colour, colour
   blocks, paper, photo, or dark — the "Arah gaya" table has ten options
   and most are not dark. **Background is never static.** Always background
   motion (§7c), and background colour MAY change whenever needed:
   mood/topic segment changes (into the product, problem → solution,
   claim → CTA), a multicolour brand demands colour rhythm, or the
   on-screen action changes it (toggle switched on, object covering the
   lens, icon growing to fill the frame). Only two things are guarded: the
   change must have a visible trigger (wipe, object, UI action, push to a
   colour field, cut on a beat) — not a causeless cross-fade that feels
   like "changing slides" — and the background must not be left one still
   colour just because it was never considered. The plan is written in the
   style brief.
6. **Free to express.** The laws lock STRUCTURE (not slides), CONTRAST
   (readable text) and NOVELTY (not repeating another project) — not
   expression. Rich gradients, light, 3D, depth, texture, bold colours are
   encouraged when they fit the theme. Only banned: taking the cheapest
   default and repeating it — flat sweeping blocks, passing lines, flat
   background, another project's skin. When two options both satisfy the
   laws, pick the bolder one.
7. **What may be the same in all work:** anti-PPT laws, camera rig,
   determinism, asymmetric in/out rhythm, minimum text size.

**Style directions table ("Arah gaya" — pick one; two may be combined
consciously):** Sinematik gelap (near-black gradient, WebGL particle/
nebula, bloom only on objects; thick clean grotesque; push-through, light
in front of lens); Poster color-block (big solid colour fields changing per
scene, no gradient; very thick display, giant letters cut at the edge;
block wipe, text hitting frame edge); Editorial terang (white/cream, wide
empty space, thin lines; serif display + small grotesk; soft slide,
drawing line, calm camera); Kertas & cetak (paper texture, collage
cutouts, stamp, tape; handwriting + serif; objects flying then landing,
tilted angles); Retro/analog (faded colours, grain, scan lines, VHS frame;
70–90s geometric; controlled glitch, rough zoom, freeze); Brutalis mono
(black-white, hard grid, bordered boxes; monospace + condensed; hard cut,
shifting block, blinking cursor); Pastel ceria (layered pastels, big round
shapes; thick rounded sans; elastic bounce, blooming shapes); Mewah gelap
(black + gold/bronze, soft shadow, shine; tall widely-spaced serif; slow
motion, sweeping light, depth); Flat pop berfoto (light neutral alternating
with solid brand-colour fields; flat shapes and stickers derived from user
logo geometry + soft 3D illustration; thick rounded geometric sans + giant
words cut at edge; pop-cut photos of people from below, stickers popping
elastically, colour fields sweeping/snapping on the beat); Grainy gradient
(dark/deep-colour base; 2–3 saturated gradient shapes glowing from within;
fine grain over the whole frame; clean small grotesk or minimal thick
display; layers opening/rotating slowly, camera through a hole in a shape,
guiding light ball). **Two consecutive openers using the same table row =
danger sign.**

### 8E. Law #4 — Text alive, background obedient

- Sentence case weight 500–600. ALL-CAPS bold only for one emphasis scene.
- Titles, claims and short phrases DEFAULT WITHOUT PERIOD — especially
  phrases ≤ 4 words and one-line sentences. Punctuation only when it
  changes meaning or rhythm: `?` for real questions, period for a
  deliberate two-short-sentence style, `!` very rarely. Punctuation style
  decided once in the style brief and kept consistent; when used, it is a
  separate element appearing last.
- Word highlight (pill, underline, marker, box, colour, strikethrough) is
  OPTIONAL and decided in the style brief. Without highlight a sentence
  still has emphasis: word-by-word from dim to full, size/weight, pause,
  or an object (icon, UI) standing beside the word. If used: one form per
  video, not mandatory in every sentence, different from another project;
  ornaments only when derived from the brand's shape.
- Two consecutive scenes must not be the same in text size, entry
  direction, and position.
- In the TEXT POCKET (not the whole frame), the background must be DARK
  (≤ 25% luminance) or LIGHT (≥ 80%), never "busy middle". Outside the
  pocket, the background must be rich: gradient, light, texture (§7d) —
  flat one colour rejected. Any background element (particles, shapes,
  texture, lines): colours from the dark side of the palette, opacity
  ≤ .35 in the text pocket, ≤ 40 bright elements visible.
- Consider alternating dark–light when segments genuinely change mood; not
  a mechanical obligation.
- Grayscale test — no background as bright as the letters.

### 8F. Workflow + delivery rules

- **Player:** no panel/player on screen by default, plays immediately on
  open, loops from the start when finished (`onComplete → play(0)`; with
  sound, audio loops too). Hidden controls: R restart, Space pause. Scrub
  panel/clock only with `?debug=1` (review tool), `?clean=1` holds
  autoplay for export. With sound: try `play()` directly; if browser
  blocks, hold at frame 0 and start on first click — without "tap to
  start" text.
- **Deliverable needs only a modern browser + internet for CDN (GSAP,
  font).** Python and Node are optional work tools only. Never make a
  deliverable that needs `npm install` to be WATCHED.
- **Verify VISUAL, not just "code runs":** capture 6–20 key seconds (start
  of each scene, when text appears, transitions) with `scripts/snap.mjs`,
  arrange into a contact sheet, judge like a director: text cut off?
  overlapping? text appearing before the camera finishes? still feels like
  slides? Fix, capture again. NEVER render all frames to check — thousands
  of images, not verification; full render only for MP4 export when the
  user asks.
- **Final handover is ONE `index.html` double-clickable:** CSS and JS
  INLINE (local `<script type="module" src="…">` is blocked by CORS on
  `file://`, inline module is not), libraries from CDN, assets relative in
  the same folder. No server/Node needed to watch. MP4 export only when
  asked: `scripts/export-frames.mjs` renders each frame (60 fps) to PNG
  then ffmpeg joins them.
- **Rundown:** table `second | scene | sentence | visual`; total 25–40
  seconds; get user approval on the rundown BEFORE writing code —
  reworking a rundown is cheap, reworking code is expensive.
- **Job durations:** opener/product promo 25–40 s; bumper/ident/logo sting
  3–8 s; channel intro/outro 5–12 s; kinetic typography/lyrics 15–60 s;
  title/lower third/segment bumper 2–6 s; explainer 30–90 s.
- **Kartun panggung (stage cartoon) rules:** one stage per scene, zoom
  1.08–1.95, continuous inside a stage, cut/slide 96 px between stages;
  joint rig with manual transform; zero captions; bright flat palette;
  joints rotated via manual transform proxy (no GSAP `transformOrigin`/
  `rotation` on joints, no `x/y` tween on groups with `translate`); each
  stage ≥ 10 moving objects; raster heads have blink + expression variants.
- **Minimum text:** no text below 30 px on a 1080 stage (body ≥ 44, label
  ≥ 34, credit ≥ 30) — watched on phones. Numbers changing every frame use
  `font-variant-numeric:tabular-nums` + `min-width` so the container
  doesn't change width.
- **Glow:** used on objects (tile, bar, decorative icon) — title text
  CLEAN (full white + thin drop shadow), unless the user asks otherwise.
- **Display font ≠ mockup UI font;** mockup uses the product's real font.
- **No long dead holds:** a beat without big object action gets a shot-size
  change (wide ↔ medium close-up ↔ close-up) or a slow push; camera
  breathing alone doesn't count. Labels on the screen layer, not cut by
  zoom.
- **Motion blur directional on all text in/out.**
- **Camera, cut and object motion chosen by context;** no obligation to
  move the camera in every segment. When the camera moves, the whole world
  moves with it.
- **Transitions chosen at boundaries that need them;** not automatically
  every boundary, and not all effects removed. Sweeping objects must have
  meaning in the scene.
- **Background surface from menu §7d: ≥ 2 layers** (base + light/texture/
  blob), colours from the palette — not flat one colour, not pure
  black/white.
- **Object render style one family (§7e),** or its change made into a
  moment.
- **With photos:** photo source agreed with user (user photo / MCP-
  generated / licensed stock), fictional faces if generated, brand logo/
  text added in code, photo animated (pop, parallax, container) — not Ken
  Burns alone.
- **If using grainy gradient/grain:** grain still visible in the encoded
  MP4 and gradient not banding.
- **If using video:** clips via `clip()` (no `autoplay`/`loop`), wrapped in
  an animated element, source agreed with user, `assets/` folder named at
  handover, seconds containing clips captured.
- **Background motion chosen from menu §7c and DIFFERENT from the previous
  project;** no sideways sweeping bars/lines unless the theme is
  speed/flow and it wasn't used in the previous project.
- **Background moves in every scene** (no still background); background
  colour change allowed whenever needed as long as it has a visible
  trigger.
- **Explainer:** point of view must change — no three consecutive scenes
  with the same angle; each fact gets its instrument (speedometer, map,
  elevation profile, map race, interior, front view); camera breathes;
  every person/company/place/product NAMED appears with its photo in that
  scene.
- **Explainer handover message must contain the full VO script** + ask the
  user to record/generate and send back the audio for syncing;
  `vo-script.md` saved in the project folder.
- **Default ratio 16:9 / follows the screen; 9:16 only when asked. No
  subtitles/captions unless asked.**
- **Traps (already cost victims):** low bloom threshold → white screen;
  additive nebula → piles up through bloom; CSS selector more specific
  than initial `opacity:0` state → element appears before its animation;
  JS module cached by browser → edit "doesn't take effect" (use
  `Cache-Control: no-store` server); flat 3D object rotated fully on Y axis
  → becomes a thin line (wobble, don't fully rotate); default SVG filter
  box cuts off blur tails (widen `x/y/width/height`).

### 8G. anti-ppt.md — violation → fix table (all 26 rows, condensed)

Kicker "02 — FITUR" + 2-line title + 2-line body + 4 chip badges,
left-right columns → one sentence ≤ 5 words top-centre + one product
object rising to centre. Three big text lines with three "TANPA …" claims
→ 2-word headline + one method from the feature menu. Opener B wearing
opener A's skin (palette, glow, nebula, same font) → style derived from
brand B via style brief. All titles ALL-CAPS, wide font weight 800, always
centred, same letter stagger → sentence case weight 500, emphasis on
keywords, no automatic period, size/direction/position alternating. Every
title/claim ending with a period, including two-word phrases → default no
period; `?` for real questions only. Field of 96 white light bars with
bloom behind a title → dark pocket under text, dark-side particles, ≤ 40
bright elements, bloom only on objects. Every opener dark with nebula/
particles → background from theme per segment, change decided per segment
in the brief, happening behind a cut/wipe. Word highlight on every
sentence, or pill + star identical to another project → highlight optional,
decided in brief; one form per video, not every sentence. App/SaaS opener
only showing a still screenshot zoomed/panned → UI rebuilt from product
components, used (cursor, finger, or self-reacting UI), data filling in,
transitions carried by UI. Video pasted fullscreen with `autoplay loop`,
running on its own clock while other animation stops → clip via `clip()`
as timeline-bound footage layer, wrapped in an animated container/device/
frame, text and annotations staying alive above it. Two openers for
different products both with sideways light bars ("lane"/"range") →
background motion from §7c menu, different from previous project;
horizontal flow only for speed/flow themes. Transitions: giant flat colour
block sweeping diagonally at every cut ("strange square box"), or a thin
line sweeping → §4c menu: 3D push-through, card rotating from depth, thick
object passing the lens, brand-shape mask, light sweep; at least two types,
one with depth, wipes ≤ 2. Flat one-colour background start to finish →
background surface ≥ 2 layers from §7d menu. Still background, or
background colour never changing while segment/energy changes → background
always moving (§7c); colour may change whenever needed with a visible
trigger. Copying the palette/font/layout of a reference video the user
supplied → take only its rhythm and energy; skin is born from the product
theme — tell the user in one sentence. Showing `com.example.app` (package
name) in the CTA scene → deleted. Text in/out with a static camera → shot
size changes to the storytelling element + overlapping element
choreography; camera breathing as base layer; push-through only when
motivated, ±1 per video. "Zoom in-out" done as a few-percent camera breath
— invisible, video still static → clear shot-size changes (close-up then
back to wide); labels on the screen layer so they aren't cut. Thick
4-layer glow on all titles → clean white titles + thin drop shadow; glow
saved for OBJECTS. Warp background of 520 long white lines → 300 short
dark-toned particles — background must not compete with the subject. Flat
even blue background → strong vertical gradient: near-black at top, glowing
at the bottom horizon. UI element (status badge) appearing before its main
sentence → attention order: sentence → main object → supporting detail.
Push-through zoom used on ALL transitions → movement library: spin, 3D
yaw, roll, elements flying past the lens; zoom only when motivated (e.g.
diving into a mockup screen). "One transition type on all cuts" = PPT
transition template, just expensive. Translational whip-pan — stage edge
exposed as a black gap → reads as "changing page". Never slide the world
until its edge shows. Shock spin/yaw/roll (sudden zoom+rotate with blur at
every cut) → that's video-editor preset language, not motion design.
Replace with breathing camera + overlapping element choreography + object
wipe. Static-feeling UI demo: full UI in frame, still camera, only cursor
moving, clicks too small to read → camera follows interaction when needed:
approach the area to be clicked (scale 1.4–2.2, 0.6–0.9 s ease in-out),
readable click, then pull back/slide to the result; not on every click.
Different products coming out with the same frame (text zoom then exit
left, three feature tiles, typed input box, hook → feature → feature →
promise → logo → CTA) → three candidate concepts from
`opener-konsep.md`, one chosen from the product's nature; structural
fingerprint different from the previous opener; canonical components max
two and only when the concept demands them.

**Common explainer failure (30 s history explainer, 6 scenes):** 6 ×
`<section class="scene">` with full-bleed photos toggled by `autoAlpha` →
one flowing world; scenes change because camera/world moves. Each section:
eyebrow + 2-line title + credit → one big number/sentence + one world
label. Motion only Ken Burns 1.08 → 1.015 and scale bump `#world` 1.12 → .96
at every cut → parallax, passing objects, whip, instruments, different
breathing camera per moment. Light leak at every cut → save for one special
moment. No subject surviving between scenes → hero present > 60% of
duration. Lesson: narrative laws alone aren't enough; you need structural
bans checkable from code plus starters that force the right rig.

**11 portable principles:** 1. One shot = one statement. Sentences ≤ 5
words beat full sentences. 2. Attention hierarchy per scene: sentence
first, main object next, detail last — never reversed. 3. Long text is a
bug. A claim needing > 6 words: split into two scenes or turn into a visual
(icon, number, mockup). 4. Metadata is not content. Package names, long
URLs, versions, footnotes — delete. 5. UI mockup is the many-text
exception — an app screen may be full of small text because it reads as an
IMAGE, not text; so the mockup must be faithful to the real app (font,
colour, layout). 6. Motion is also the sentence. Zoom in = emphasis;
panning = gradual reveal; pull-back = reveal; small bounce = playful. Pick
motion that means the same as the sentence. 7. Motion-designer
transitions, not editor presets. Two common failures: translational whip
exposing the edge ("changing page"); shock spin/yaw reading as editor
preset. Correct: (a) camera BREATHES — slow ceaseless drift zoom, never
jolting; (b) transitions done by overlapping ELEMENT CHOREOGRAPHY;
(c) OBJECT WIPE — an element/ornament sweeping close to the lens closes
the frame, scene changes behind it; (d) fast zoom only when MOTIVATED
(diving into a mockup screen). Any shock effect (sudden zoom/rotate + blur
at every cut) is a danger sign. 8. Camera is the unifier. Once a rig moves
the whole world, separate scenes feel like one film. Without it, however
polished each scene, the result is an autoplaying deck. 9. Asymmetric
in/out rhythm. In slow-firm (0.7–1.3 s, `power4.out`), out fast
(0.35–0.55 s, `power2.in`). Symmetric feels mechanical. 10. Pick 1–2
special moments. The most expensive effect (3D pan per word, logo
build-on) used once or twice only. Used everywhere, it stops feeling
special. 11. When in doubt, darken the background and enlarge the text.
Contrast is the cheapest production most often forgotten.

**Quick taste calibration (screenshot one frame, ask):** Could this frame
be a corporate slide unchanged? → fail, rebuild. Do my eyes know where to
look within 0.2 seconds? → if not, remove elements. If all text is hidden,
is the background still interesting but not noisy? → both must be yes. Is
something MOVING because of the camera, not because an element animates
itself? → must be yes at every transition.

---

## 9. UI-TASTE — Apache-2.0 (v0.3.0, author UIZZE) — BOTH

Adapted from Impeccable's craft floor and Appllama's MIT-licensed
playbooks (recorded in NOTICE/MANIFEST).

### 9A. Anti-slop laws (reference/anti-slop-craft.md) — each is a *default ban*; override only when the brand explicitly asks for the thing AND you can articulate why it fits

1. **No AI-default styling.** Purple/indigo gradient CTAs with a glow,
   glassmorphism on every card, mesh-gradient heroes, confetti for minor
   events, sparkles in headings — "that is the model's house style, not
   design. Your palette, materials, and layout come from the reference
   screens you studied, never from the priors you'd reach for unprompted."
2. **One accent, locked.** "Pick one accent color and it is THE accent on
   every screen — no blue CTA on one screen and teal on the next, no new
   hue appearing in screen seven. Neutrals carry the app; the accent is
   spent where the money is (primary action, active state, progress)."
3. **One grey family.** Warm greys or cool greys — never both in one app.
4. **Shape lock.** "One corner-radius scale, stated as a rule ('actions
   are pills, cards 16, inputs 8') and never violated. Mixed radii without
   a stated rule read as assembled-from-parts."
5. **No emoji as iconography.** Icons are SF Symbols / Material Symbols.
   Emoji only when the product's voice is genuinely chat-native or playful
   — sparingly, in content, never in chrome.
6. **One label per intent.** "'Get started', 'Start now', and 'Begin' are
   the same intent — pick one phrasing and use it everywhere it appears."
7. **Emphasis stays in the family.** Emphasize a word with weight or
   italic of the same typeface; "injecting a serif word into a sans
   headline (or vice versa) for visual interest is amateur."
8. **Ship full state cycles, not the happy path.** "Static-successful-
   state-only is the default failure mode: skeletons must match the final
   layout's shape, empty states are composed (and say how to fill them),
   errors are inline and specific."
9. **The slop pre-flight is mechanical.** "Before any flow reaches the
   simulator pass, count: distinct accent hues (must be 1), distinct
   corner radii (all from the stated scale), emoji in UI chrome (0),
   gradients without a brand reason (0), duplicate labels for one intent
   (0). A failed count is a fix, not a judgment call."

### 9B. Navigation laws

1. **Push goes deeper, replace moves on.** `router.push` when the user
   will want to return; `router.replace` / `<Redirect>` when coming back
   would land in a state the world has moved past; `router.dismissTo(href)`
   for "finish this flow and land on X". "Back undoes *navigation*, never
   *events*."
2. **Presentation is meaning.** Self-contained task with steps →
   `presentation: 'modal'` with its own stack and own Cancel/Done; short
   interruption (picker, filters, item options) → `formSheet` with detents,
   drag-to-dismiss; immersive content → `fullScreenModal` with explicit
   Close; floating over a still-visible screen (confirm card, lightbox,
   coach mark) → `transparentModal` overlay; destructive confirms → action
   sheet; item actions → native context menu; share/web/photo picking →
   the system controller, never a rebuilt route. "A sheet that grows a
   second step was a modal all along; if a link could open it, it is a
   route, not a `useState` sheet."
3. **One-way doors leave the stack.** Sign-in on a wall app, finished
   onboarding (Skip included), a purchase, a completed session: guard with
   `Stack.Protected` and land with `replace`, so back can never re-enter
   the old state — Android back from home exits the app, never shows
   Login; a paid paywall never re-opens. But keep the user's *place*:
   sign-in demanded by one action is a modal over the screen that
   completes the action where it was tapped; a paywall opened from a
   feature dismisses back onto the feature, unlocked — never
   `replace('/(tabs)')` from there.
4. **Back is blocked in exactly two cases** — an irreversible request in
   flight (seconds, with visible progress) and unsaved work in a modal
   (ask first), both via `usePreventRemove` on the modal's root screen.
   Transient in-screen state (selection mode, expanded search, open
   in-screen sheet) consumes the first back, then back leaves. "Anything
   else that traps back — a funnel, a rating prompt — is a defect; the edge
   swipe works everywhere else."
5. **Tabs are peers.** No slide between tabs, each tab keeps its own stack,
   re-tapping the active tab pops to its root; full-attention screens
   (composer, player, checkout) live in the root stack *above* the tabs.
   Deep links land with a real stack underneath; cold start lands by state,
   splash held until session state has resolved — "never a Login flash
   before Home."
6. **Study the grammar, not just the pixels.** Walking a winning flow, note
   what each step *is* — push, modal, sheet — and copy that consistency.

### 9C. Motion laws

- **The frequency gate comes first.** Met 100+ times a day (tab switch,
  keyboard, scroll, back) → the platform default and nothing else; tens a
  day (press, row select) → near-imperceptible, under 150 ms; occasional
  (sheets, modals, toasts) → standard motion; delight only on rare,
  first-time moments. "Tabs never slide; screen transitions stay native.
  Passing this gate with zero lines of code is a success — when unsure, the
  strongest move is to delete the animation."
- **Name the purpose in one word** — feedback, spatial continuity, state
  change, preventing a jarring cut, explanation, delight — or don't build
  it. "Data the user is reading never moves for style."
- **If a finger was involved, it's a spring.** Start from the live value
  (capture it on grab), hand the release velocity into the spring, pick the
  target from projected momentum so a flick commits, rubber-band past
  boundaries, stay grabbable mid-flight. One vocabulary per app —
  `{ duration: 400, dampingRatio: 1 }` to settle, `{ 300, 0.8 }` for sheets
  — and bounce only when the gesture carried momentum.
- **Everything else is timing, under 300 ms, strong ease-out**
  (`Easing.bezier(0.23, 1, 0.32, 1)` — "built-in curves are too weak; never
  ease-in on an entrance"). Press feedback lands on press-*in*, 100–150
  ms: scale 0.97 on buttons and cards, a background highlight (never
  scale) on list rows, opacity on bar buttons. Exits are faster than
  entrances and leave the way they came in; enter from `scale(0.95)` +
  fade, never `scale(0)`; menus grow from their trigger (centered modals
  exempt).
- **Gesture → animation never hops the JS thread.** Worklets + shared
  values, `transform`/`opacity` only, no `entering` on recycled list rows,
  never animate a header's height (translate inside a fixed clip),
  keyboard-tracking UI via `react-native-keyboard-controller` — never a
  keyboard listener plus a guessed duration.
- **Respect Reduce Motion:** spatial motion collapses to cross-fades;
  native transitions stay the system's.
- **The bar: 60 fps through the hero flow, measured on a release build on
  the slowest device you support** — "Expo Go and dev builds hide exactly
  the jank you're hunting." Watch the recording once for feel, once frame
  by frame, and again next day with fresh eyes.

### 9D. Craft checks (reference/craft.md — adapted from Impeccable's craft-floor.md)

- **Image first, then implement:** new visual work starts with a realistic
  UI image, inspected before code; build the target 1:1 with semantic
  components and real controls, not a screenshot background. Render at
  that viewport once assets and fonts load, compare with the stable
  target, correct visible mismatches and inspect again.
- **Hierarchy and coverage:** primary task/message reads first; use scale,
  weight, alignment and grouping before adding containers.
- **Typography:** coherent scale and obvious weight steps, balanced
  headings, readable line height, real copy at each breakpoint. "A web
  reading measure around 65–75ch is a useful starting point, not a mobile
  minimum. For unconstrained web display text, about 6rem and tracking no
  tighter than -0.04em are floor-check guardrails." Inspect computed
  values for clipped ascenders, awkward wraps, crowded tracking,
  truncated essential labels.
- **Type character:** a system/workhorse face is appropriate for
  operational/native UI. For an approved expressive display direction, do
  not silently replace its lettering with the nearest installed heavy font
  and call it matched. Use an available, appropriately licensed face and
  report substitutions.
- **Spacing:** related controls form tight groups; sections have generous
  separation and normally more space above a heading than below. Optical
  alignment should agree with the grid.
- **Color and contrast:** body and placeholder text normally need 4.5:1
  contrast, large text 3:1. "Tint secondary text in harmony with a colored
  ground or foreground rather than automatically adding neutral gray;
  measure the resulting contrast." Keep semantic roles, readable
  error/disabled states, visible focus. Never use color alone to
  communicate meaning.
- **Depth and surfaces:** borders, radii and depth form one system.
  "Shadows used for elevation normally have an offset and soft blur; a
  zero-offset colored halo is decoration, not depth. A hard block shadow
  belongs to a world that deliberately chose it." Check seams, crop/aspect
  ratio, asset sharpness, duplicate device/status chrome.
- **Controls and states:** recognizable controls, action-specific labels,
  sensible focus order, keyboard operation, usable touch targets. Exercise
  hover, focus, disabled, loading, empty, error, success and recovery
  states. "Loading explains progress; errors name the problem and
  recovery."
- **Layout:** inspect the requested width, a narrow/mobile width and
  principal desktop/native classes. Long names, real copy, empty
  collections, large text, keyboard insets, overflowing menus must not
  break the task.
- **Motion:** "author one coherent moment or grammar, not scattered effects
  or the same entrance on every section. Start from visible content, honor
  reduced motion, and test interruption/reversal."
- **Browser details:** inspect selection, caret, focus rings, underline
  offset, scrollbars and tabular numerals. "Use tabular numerals for
  comparisons; keep visible focus."
- **Content:** use the product's language and credible data. "Never invent
  customers, testimonials, capabilities or performance results."

**Detect habitual design** (signals to examine, not arbitrary bans): equal
icon-title-text cards as the whole page; nested panels without distinct
grouping needs; the big-number/small-label/supporting-metrics hero used
instead of product substance; eyebrows that merely repeat a heading;
numbered sections that communicate no meaningful sequence; a modal when
the task needs neither interruption nor protected focus; gradient
headlines, glass/blur decoration, thick colored side borders, hard offset
shadows imported into an unrelated visual world; sparklines, progress
rings, soft rounded rectangles or empty charts standing in for real
content; monospace as a technical costume rather than for code/data/
measurement; an automatic display-font association instead of an
intentional choice; mixed Unicode/emoji stand-ins for a coherent icon
system; geometric cutouts pretending to follow an organic photographic
contour (use a real alpha matte/cutout asset or omit); light or dark
selected from the product category rather than the user's real setting and
ambient light.

### 9E. Audit (reference/audit.md — read-only technical audit, 5 diagnostic dimensions)

- **Scope/evidence:** record URL/build/revision, browser/engine, viewport,
  states, input method actually inspected. "An unavailable preview, failed
  scan, empty result, inaccessible frame, unloaded screen, or incomplete
  traversal means unknown or partial coverage, not a clean audit." Separate
  source-confirmed issues, reproduced runtime defects, suspected risks,
  checks that could not run.
- **Visibility:** inspect rendered bounds, clipping, overflow, overlap,
  stacking, occlusion. "A node's presence in the DOM or accessibility tree
  does not prove that a user can see or activate it."
- **Contrast:** resolve the actual foreground and effective background at
  the visible content — inherited colors, opacity, translucent overlays,
  themes, disabled states, gradients, image backgrounds. "Do not assume a
  white background or infer a ratio from token names."
- **Reachability:** prove content can be reached through the intended
  scroll/keyboard/pointer/touch path. "A screenshot cannot establish focus
  order or gesture behavior."
- **1. Accessibility:** semantic headings/landmarks, native control
  semantics, accessible names, roles, states, image alternatives, form
  labels, errors, recovery; keyboard navigation, visible/unobscured focus,
  logical order, dialog focus handling, escape from traps; contrast
  normally 4.5:1 text, 3:1 qualifying large text (WCAG AA); zoom/reflow,
  color-independent feedback, reduced-motion alternatives, disruptive
  flashing; target size per WCAG 2.2 minimum target-size rule — "A 44
  CSS-pixel target is a useful touch recommendation, not a blanket WCAG AA
  requirement."
- **2. Performance:** observed startup/loading delays, layout shift, image
  loading, interaction latency, scrolling, animation frame stability. Look
  for repeated layout reads/writes, unnecessary work on interaction paths,
  excessive blur/filter/shadow, broad permanent `will-change`, oversized
  assets, unnecessary imports. "Static code alone does not prove smooth
  performance."
- **3. Theming and system consistency:** semantic token use and stable
  state meanings vs the project's own conventions; exercise every
  supported appearance/theme switch; look for stale values, inverted
  assets, missing variants, illegible text/controls/overlays/focus.
  "Verify actual rendered combinations, not just token definitions."
- **4. Responsive layout and input:** narrow/intermediate/wide sizes, long
  content, enlarged text, structural reflow, fixed widths, horizontal
  overflow, actions hidden by bars/overlays. "Mouse handlers or a
  mobile-sized screenshot do not prove touch works."
- **5. Implementation integrity:** repeated shortcuts, incomplete/
  misleading states, inconsistent shared components, departures from the
  established product system. "Do not label a user-approved aesthetic,
  familiar product pattern, or deliberate exception a defect merely for
  being conventional."
- **Report:** coverage; prioritized findings **P0** blocks task/data loss,
  **P1** materially impairs use or confirms an accessibility failure,
  **P2** friction with workaround, **P3** minor polish ("Do not flood the
  report with preference-only P3s"); each finding: category, exact
  screen/state and file/line, reproducible evidence/method, user impact,
  applicable standard only when verified, smallest concrete correction.
  Health score only if requested: 0–4 per dimension (0 unusable/systemic
  failure, 1 major gaps, 2 partial with significant issues, 3 isolated
  minor issues, 4 no material defects in inspected scope with sufficient
  evidence); insufficiently assessed dimensions are **not assessed**, never
  zero or four; no total out of 20 when any dimension lacks coverage. "Do
  not silently fix issues, claim complete WCAG conformance from a scan, or
  call unavailable/empty evidence clean."

### 9F. Native audit (reference/audit.native.md — iOS/iPadOS)

Same 5-dimension shape, native: accessible labels/traits/roles/values/
selected/disabled/expanded states; VoiceOver reading/activation where
available; Dynamic Type including large accessibility size; **at least 44
by 44 point tappable areas on iOS** (inspect the actual hit region, not
the visible icon; "Do not confuse points with screenshot pixels or CSS
pixels"); contrast against the real rendered surface; Reduce Motion with
usable alternative; increased-contrast and reduced-transparency where
supported; external-keyboard/switch navigation when applicable.
Performance: startup to usable content, long-list scrolling, image
loading, keyboard presentation; "A simulator can provide layout and
interaction coverage, but does not certify physical-device startup, thermal
behavior, 60/120 Hz frame performance, or real touch latency."
Navigation: tabs are destinations not surprise actions; edge-back gesture
incl. nested scroll/drag; safe-area insets (notch/Dynamic Island, home
indicator, rounded corners); dismissal/data-preservation without committing
destructive actions. Device adaptivity/keyboard: representative iPhone
sizes + iPad when supported, orientations, resizable windows/multitasking;
keyboard presentation, inset adjustment, scrolling to the active field,
field-to-field traversal. Same P0–P3 and 0–4 scoring rules; "A browser DOM
scan does not cover a native interface."

### 9G. Polish (reference/polish.md — refine, don't redesign)

- Classify drift before fixing: **missing token** (reusable value absent
  from system); **one-off implementation** (shared component should be
  reused); **conceptual mismatch** (flow/hierarchy/IA differs from
  comparable areas); **local defect** (incomplete/inconsistent
  implementation). "Fix the cause at the narrowest correct level. Do not
  create a system abstraction for one local exception."
- Triage order: 1. broken/blocked tasks, data loss, misleading state,
  inaccessible paths. 2. Missing loading, empty, error, success, disabled,
  permission, recovery feedback. 3. Flow, hierarchy, responsive behavior,
  design-system drift. 4. Visual, content, motion inconsistencies.
  5. Cleanup made necessary by this refinement. "Do not perfect one corner
  while leaving the rest of the requested path below the same quality bar."
- Inspect: flow (match neighboring terminology, disclosure, save behavior);
  layout/type (grid + spacing scale, optical alignment, font loading,
  zoom, large text, localization expansion, wrapping, aspect ratios,
  layout shift); visible content (source presence is not visibility —
  clipped labels, occluded actions, off-screen errors, unsafe overflow);
  contrast on actual rendered backgrounds (resolve transparent layers,
  inherited colors, overlays, gradients, image backgrounds — never compare
  token names or assume white; record uncertainty instead of inventing a
  ratio); icons/media (one coherent family, stroke/weight, sizing, optical
  alignment); interaction (default, hover, focus, active, selected,
  expanded, disabled, loading, error, success states; visible keyboard
  focus, logical order, accessible names, platform targets); motion
  (coherent, interruptible, responsive; honor reduced motion with an
  equally usable path preserving essential state changes; "do not add
  choreography to advertise polish"); content (retain factual claims unless
  user approves changes; consistent terminology/capitalization/
  punctuation).
- One coherent correction pass, then re-inspect; one targeted follow-up
  pass max; "report unresolved material findings rather than
  self-certifying."

### 9H. New work (reference/new-work.md — new interface / major redesign)

- Classify visual authority first: **Preserve** (additions inside an
  established surface inherit its identity); **Expand** (incomplete brand
  keeps confirmed assets; derive missing rules; gaps don't authorize
  replacing the brand); **Replace** (explicitly approved redesign only;
  preserve product truth/content/behavior/constraints/brand commitments);
  **Create** (no visual authority → a chosen world, "not an automatic
  dashboard or landing-page template").
- Surface purpose: **Persuade** (real offer understandable/desirable,
  credible proof, primary action in usable form — "Do not substitute a
  decorative link for the search, purchase or booking control the task
  requires"); **Operate** (users recognize shell, navigation, work areas,
  controls and state before noticing the aesthetic); **Read** (start from
  the reader's question; "Do not turn a document into a poster or
  photographed book"); **Experience** (the work itself leads in the first
  viewport).
- New/replacement world: name the product's unique mechanism, audience's
  real setting, cultural world, what the surface must prove. "Identify both
  the category's default page and its predictable opposite; merely choosing
  the opposite is still a rut." For an open brief, aim for seven genuinely
  different candidates across at least three material families; "do not
  spend them all on the product name's literal metaphor."
- Turn the strongest material into two or three complete directions, each
  with thesis, palette/materials/type, first viewport, visitor path,
  signature interaction, reach across other screens, honest risk. Compare
  on audience identification and product clarity, not novelty alone.
- Development-only direction contract (kept out of rendered content/source
  comments/bundles): Thesis; Visual world; Story (what the visitor
  understands, believes and does, using only true claims); First viewport;
  Authority (preserve/expand/replace/create + reference/approved comp +
  authorized departures); Target (saved image, actual dimensions/state;
  native: device, orientation, scale, safe areas); Finish (required
  sizes/states, checks, evidence to call it complete).
- Colour by role and use scene, not category; type for the approved world
  and reading task, "not an automatic serif-for-books or mono-for-tech
  association." "Cream-and-serif, neon-on-black, editorial hairlines and
  hard-shadowed saturated layouts are not banned; when the brief leaves
  this axis open, check that the choice came from the product rather than
  habit."
- Build: first meaningful viewport first — must demonstrate the task/offer/
  mechanism with an obvious next action, "not merely a mood trapped in a
  stock hero." "Never invent prices, customers, benchmarks, endpoints or
  product capabilities." Implement reachable loading, empty, error,
  disabled, success and recovery states. "An approved desktop composition
  must survive nearby widths, not only its exact capture size."

### 9I. Distill (reference/distill.md — simplify)

- Find the excess: identify the primary goal and the information required
  to complete it; remove repeated copy, duplicate actions, decorative
  noise, containers that don't clarify grouping; reduce unnecessary
  variation in colors, type sizes, button styles, spacing, surface
  treatments; prefer one obvious primary action and a small number of
  clearly subordinate actions; progressive disclosure for advanced/
  infrequent controls, but keep essential information visible.
- Preserve clarity: "Do not hide required actions behind mystery
  interactions. Do not remove labels, focus states, accessibility
  semantics, error messages, or recovery paths. Do not flatten genuinely
  complex information until it becomes harder to understand. Prefer spacing
  and alignment over nested cards; prefer plain language over explanatory
  copy."

### 9J. Overdrive (reference/overdrive.md — ambitious interaction, opt-in only)

- "Fix hierarchy, readability and usability before adding technical
  ambition." Compare a few concrete directions internally by visible
  result, product fit, platform/browser support, performance cost,
  implementation complexity. "One well-executed interaction is usually
  stronger than several competing effects."
- Match ambition to surface: marketing/expressive (distinctive composition,
  product-led reveal, shared-element transition; offer + primary action
  immediately understandable); functional UI (dialog continuity with
  trigger, filters update without losing focus, selection/reordering feel
  direct; preserve predictable controls, loading, rollback, error
  feedback); data-heavy (fluid transitions explain changes; virtualisation
  for genuinely large collections; "Do not render fake data to suggest a
  capability"); performance-critical (move demonstrably expensive
  computation off main thread; measure before claiming improvement);
  native iOS (platform animation/navigation; preserve back gestures, safe
  areas, keyboard, Dynamic Type, Reduce Motion).
- Smallest suitable implementation: prefer existing stack/native
  capabilities; cancellable/reversible sequences; springs with
  mass/damping/settling suited to the task; shared-element/View Transitions;
  scroll-driven animation with normal scrolling + functional
  no-enhancement path + visible content when APIs fail; SVG for geometry/
  diagrams/icons; Canvas/WebGL only for genuinely custom/dense/spatial
  rendering DOM/CSS can't express, "not a simple glow"; WebGPU only for
  demonstrated need with WebGL/Canvas fallback. "Do not claim six-figure
  row counts or frame rates without exercising those workloads."
- Resilient enhancement: baseline usable without the effect, with reduced
  motion, on touch, when assets/APIs fail. "Map the enhanced transition to
  a reduced-motion state change that preserves its meaning; do not merely
  remove feedback." Lazy-initialise heavy resources, pause off-screen
  rendering, clean up observers/loops/listeners/GPU resources on unmount.
  "Avoid layout thrashing and unbounded particle/DOM growth."
- Verify in motion, not a still: capture baseline + enhanced key states at
  saved target dimensions; exercise entry, exit, rapid repeated input,
  interruption, reversal, navigation away and re-entry. "Target stable
  frame pacing appropriate to the device (commonly at least 60fps for web
  interaction)… Investigate sustained drops below roughly 50fps on a 60Hz
  target." Four final questions: Does it fit the product? Is the
  experience worse when removed? Does it still work without the
  enhancement? Is it smooth on the devices actually tested?

### 9K. Research / Operate / Mobile / iOS / Image-assets (supporting playbooks)

- **Research:** agent owns research — derive queries from the brief,
  inspect returned screens, select useful examples, turn observations into
  implementation decisions; "Do not ask the user to browse the library,
  make a board, supply references or approve a shortlist." Separate two
  research questions when both unresolved: **purpose** vs **treatment**.
  "Write a short, checkable implementation target: layout skeleton,
  hierarchy order, control choices, spacing, palette roles, required
  states, navigation and motion purpose." Stop collecting when another
  reference no longer changes the specification. "Do not infer conversion
  performance from an app's revenue or popularity."
- **Operate (product/dashboard):** "Product UI should disappear into the
  task. Familiarity is a feature." Make current location, primary task,
  next action obvious; match density to the work; prefer standard
  navigation/forms/tables/tabs/menus/dialogs over novel replacements;
  "Use spacing and alignment for grouping before adding borders, cards, or
  backgrounds." Cover loading, empty, error, success, disabled, selected,
  expanded, recovery states; "Use quick motion only for state changes and
  feedback. Do not choreograph routine page loads."
- **Mobile controls:** control-by-task table (binary preference → native
  switch with persistent label; few exclusive choices → segmented control;
  approximate value → slider with accessible value; date/time → platform
  picker with locale/calendar/time-zone semantics; actions on one item →
  menu anchored to that item; bounded task → native sheet with detents;
  search → existing navigation/search control; refresh → platform refresh
  control; external web → system-browser integration). Forms must survive
  the keyboard: keep labels visible after entry; correct input purpose/
  keyboard/autofill/secure-entry; "do not disable paste or password-manager
  support to achieve a visual effect"; chain Next through fields; validate
  on submit or blur; preserve entered values on failure; "Do not interrupt
  ordinary typing with a new error on every character." Sheets/navigation
  retain context; tabs are peers, stacks are drill-down; preserve system
  Back and interactive gestures.
- **Mobile state & performance:** put state where its lifetime belongs
  (server data in existing data/cache layer; shared preferences in existing
  shared state; temporary focus/open-closed/unsaved edits local).
  "Optimistic changes suit reversible edits with a rollback/reconciliation
  path. Payment, permission, account deletion and other consequential
  outcomes need authoritative confirmation." Guard against repeated
  activation while pending; "a disabled button alone is not a server
  guarantee." Loading preserves orientation: skeleton only when final
  structure is known, otherwise honest progress. Measure → change →
  measure again: one metric (input-to-visible-response latency,
  startup-to-interactive, dropped frames, list blanking, retained memory),
  baseline, fix, repeat. "Report numbers only when actually measured; a
  video or smooth-looking still cannot establish frame rate." No
  memoization/compiler/library/performance claim without evidence.
- **Native verification:** task-sized device matrix (reported failing
  config first + representative device; smallest supported layout); force
  loading/empty/failure/success/offline/denied states; "Motion needs a
  recording and interaction" — record entry through exit, watch at normal
  speed then frame by frame; test slow movement, fast flick, reversal,
  cancellation, grabbing an animation mid-flight; "Position should follow
  the live gesture; release uses velocity as well as distance." Routine
  Back/tab operations must not replay decorative entrances. "A full-flow
  recording can reveal visual defects but does not measure FPS."
- **iOS:** follow product's iOS conventions first, then Apple's. Navigation
  stack for hierarchy, tab bar for top-level destinations, sheets for
  self-contained tasks; preserve edge-swipe back and safe-area behavior;
  prefer native controls/materials/menus/alerts/sheets/pickers/text
  behavior. States: loading, empty, error, success, permission denied,
  offline, disabled, recovery. "Feedback should be immediate and should
  not depend on color alone."
- **Image assets:** record a short art direction (style family, palette
  from product tokens, surface/transparency, lighting/texture, line weight,
  subject/composition rules) and use the same direction across the set.
  Size from rendered logical dimensions × device scale (200 points at 3×
  needs 600 pixels); "Do not upscale a tiny source and claim it is sharp."
  Inspect at normal size and enlarged: reject halos, fringe, jagged edges,
  accidental text, watermarks, inconsistent light/texture. Dual-theme
  products: transparent assets that work on both grounds, justified theme
  variants, or a deliberate theme-invariant surface. "Generated is not the
  same as reviewed in the product."

### 9L. SKILL.md workflow rules (ui-taste)

- "Work from the product": read brief, existing UI, components, tokens,
  assets, PRODUCT.md/DESIGN.md before designing. "The user's request and
  project constraints outrank this skill. Preserve an established visual
  system for extensions and polish; replace it only for an approved
  redesign."
- "Image first, then implement": new visual work starts with a realistic UI
  image, inspected before code; save actual dimensions, build 1:1. "A
  small technical fix or read-only audit does not need a new image."
- Finish: "Build the requested scope and exercise its important states.
  Render and inspect the real result at representative desktop/mobile
  sizes… Compare it with the chosen direction or supplied reference, not
  just with the absence of runtime errors." Fix material problems in a
  batch, render and inspect again. "Stop once the requested result is
  verified; do not keep inventing work." Save actual captures, tested
  states and source hashes. "A skill does not authorize publishing,
  purchases, new dependencies, account changes, or destructive actions."

---

## 10. WEB-DESIGN-GUIDELINES — no license in frontmatter (author: vercel) — DETECTS only

The SKILL.md itself contains no rules — it fetches them fresh before each
review from
`https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md`
(fetched live for this report; 336 lines). Output format: grouped by file,
terse `file:line` findings, "sacrifice grammar for brevity. High
signal-to-noise." V2 should not hard-copy them — fetch or link, or the
list below will go stale.

**Accessibility:** icon-only buttons need `aria-label`; form controls need
`<label>` or `aria-label`; interactive elements need keyboard handlers
(`onKeyDown`/`onKeyUp`); `<button>` for actions, `<a>`/`<Link>` for
navigation (not `<div onClick>`); images need `alt` (or `alt=""` if
decorative); decorative icons need `aria-hidden="true"`; async updates
(toasts, validation) need `aria-live="polite"`; use semantic HTML
(`<button>`, `<a>`, `<label>`, `<table>`) before ARIA; headings
hierarchical `<h1>`–`<h6>`; include skip link for main content;
`scroll-margin-top` on heading anchors; meaningful media needs captions,
transcripts, or descriptions as applicable; media controls need keyboard
support; decorative media needs assistive-tech hiding.

**Focus states:** interactive elements need visible focus:
`focus-visible:ring-*` or equivalent; never `outline-none` / `outline: none`
without focus replacement; use `:focus-visible` over `:focus` (avoid focus
ring on click); group focus with `:focus-within` for compound controls;
sticky headers/footers/overlays must not cover the focused element.

**Forms:** inputs need `autocomplete` and meaningful `name`; use correct
`type` (`email`, `tel`, `url`, `number`) and `inputmode`; never block paste
(`onPaste` + `preventDefault`); labels clickable (`htmlFor` or wrapping
control); disable spellcheck on emails, codes, usernames
(`spellCheck={false}`); checkboxes/radios: label + control share single
hit target (no dead zones); submit button stays enabled until request
starts; spinner during request; errors inline next to fields; focus first
error on submit; placeholders end with `…` and show example pattern;
`autocomplete="off"` on non-auth fields to avoid password manager triggers;
warn before navigation with unsaved changes (`beforeunload` or router
guard).

**Animation:** honor `prefers-reduced-motion` (provide reduced variant or
disable); animate `transform`/`opacity` only (compositor-friendly); never
`transition: all` — list properties explicitly; set correct
`transform-origin`; SVG: transforms on `<g>` wrapper with
`transform-box: fill-box; transform-origin: center`; animations
interruptible — respond to user input mid-animation; autoplay motion >5
seconds alongside other content needs pause, stop, or hide controls; muted
decorative loops must stop under `prefers-reduced-motion`.

**Typography:** `…` not `...`; curly quotes `“` `”` not straight `"`; non-
breaking spaces: `10&nbsp;MB`, `⌘&nbsp;K`, brand names; loading states end
with `…`: `"Loading…"`, `"Saving…"`; `font-variant-numeric: tabular-nums`
for number columns/comparisons; use `text-wrap: balance` or `text-pretty`
on headings (prevents widows).

**Content handling:** text containers handle long content: `truncate`,
`line-clamp-*`, or `break-words`; flex children need `min-w-0` to allow
text truncation; handle empty states — don't render broken UI for empty
strings/arrays; user-generated content: anticipate short, average, and very
long inputs.

**Images:** `<img>` needs explicit `width` and `height` (prevents CLS);
below-fold images: `loading="lazy"`; above-fold critical images: `priority`
or `fetchpriority="high"`.

**Performance:** large lists (>50 items): virtualize (`virtua`,
`content-visibility: auto`); no layout reads in render
(`getBoundingClientRect`, `offsetHeight`, `offsetWidth`, `scrollTop`);
batch DOM reads/writes; avoid interleaving; prefer uncontrolled inputs;
controlled inputs must be cheap per keystroke; add `<link rel="preconnect">`
for CDN/asset domains; critical fonts: `<link rel="preload" as="font">`
with `font-display: swap`; prefer `<video autoplay muted loop playsinline>`
over animated GIF; provide a still alternative; short non-essential loops:
Safari H.264 MP4 `<picture>` source, `prefers-reduced-motion` media
condition, and still fallback.

**Navigation & state:** URL reflects state — filters, tabs, pagination,
expanded panels in query params; links use `<a>`/`<Link>` (Cmd/Ctrl+click,
middle-click support); deep-link all stateful UI (if uses `useState`,
consider URL sync via nuqs or similar); destructive actions need
confirmation modal or undo window — never immediate.

**Touch & interaction:** `touch-action: manipulation` (prevents double-tap
zoom delay); `-webkit-tap-highlight-color` set intentionally;
`overscroll-behavior: contain` in modals/drawers/sheets; page rubber-band
suppression: `overscroll-behavior: none` on `<html>` inside `@media
(pointer: fine)`; keep coarse-pointer page defaults for pull-to-refresh;
during drag: disable text selection, `inert` on dragged elements;
drag/swipe/pinch/path gestures need tap/click and keyboard alternatives
unless essential; `autoFocus` sparingly — desktop only, single primary
input; avoid on mobile.

**Safe areas & layout:** full-bleed layouts need `env(safe-area-inset-*)`
for notches; avoid unwanted scrollbars: `overflow-x-hidden` on containers,
fix content overflow; flex/grid over JS measurement for layout.

**Dark mode & theming:** `color-scheme: dark` on `<html>` for dark themes
(fixes scrollbar, inputs); `<meta name="theme-color">` matches page
background; native `<select>`: explicit `background-color` and `color`
(Windows dark mode).

**Locale & i18n:** dates/times: use `Intl.DateTimeFormat` not hardcoded
formats; numbers/currency: use `Intl.NumberFormat` not hardcoded formats;
detect language via `Accept-Language` / `navigator.languages`, not IP;
brand names, code tokens, identifiers: wrap with `translate="no"` to
prevent garbled auto-translation.

**Hydration safety:** inputs with `value` need `onChange` (or use
`defaultValue` for uncontrolled); date/time rendering: guard against
hydration mismatch (server vs client); `suppressHydrationWarning` only
where truly needed.

**Hover & interactive states:** buttons/links need `hover:` state (visual
feedback); interactive states increase contrast: hover/active/focus more
prominent than rest.

**Content & copy:** active voice: "Install the CLI" not "The CLI will be
installed"; Title Case for headings/buttons (Chicago style); numerals for
counts: "8 deployments" not "eight"; specific button labels: "Save API Key"
not "Continue"; error messages include fix/next step, not just problem;
second person; avoid first person; `&` over "and" where space-constrained.

**Anti-patterns (flag these):** `user-scalable=no` or `maximum-scale=1`
disabling zoom; `onPaste` with `preventDefault`; `transition: all`;
`outline-none` without focus-visible replacement; inline `onClick`
navigation without `<a>`; `<div>` or `<span>` with click handlers (should
be `<button>`); images without dimensions; large arrays `.map()` without
virtualization; form inputs without labels; icon buttons without
`aria-label`; hardcoded date/number formats (use `Intl.*`); `autoFocus`
without clear justification; animated GIF when compressed video is
suitable; gesture-only action without tap/click and keyboard alternative.

---

## 11. MOTIONSITES-WEB-BUILDER — no license in frontmatter — BOTH

Describes how to build (start from one real, finished, much-copied
reference design; make it theirs; build; screenshot and fix) and detects
failures with `references/review.md` (blocking problems + ten 1–10 scores,
target average ≥ 8 with no score under 7).

### 11A. Workflow rules (SKILL.md)

1. **Read the brief (decide, don't interrogate):** what and who; mood in
   three words (e.g. "calm, expensive, nocturnal"); output — in an existing
   project build inside it, in its stack and conventions; otherwise one
   self-contained `index.html` (inline CSS and JS, pinned CDN libraries);
   scope: a hero by default, a full landing page only if asked. "Ask only
   when you truly can't proceed… Otherwise choose, and say what you chose
   in one line."
2. **Pick ONE reference design.** With the MotionSites MCP: call
   `find_designs`, pick the 1–2 best-fitting designs, read with
   `get_prompt`; use `find_backgrounds` for hero video ideas. Otherwise
   open `examples/INDEX.md` (16 hand-picked free designs, chosen from what
   people copy most right now), pick the one closest in feel and structure
   (a second only to borrow a single idea), read it in full. Tell the user
   in one line which design and why, with its source link. "Keep going;
   don't wait for a reply."
3. **Make it theirs.** Keep the reference's proven structure, layout,
   motion and level of detail. Change everything that makes it someone
   else's page: **Copy** — new headline, subline, nav, CTA and stats for
   this brand; "Sharp, short and specific, with a point of view. Never
   reuse the example's brand names or text." **Palette and type** — adapt
   the reference's tokens to this brand's mood (same discipline: one
   accent, 1–2 families). **Media** in order of preference: (1) the user's
   own assets; (2) generated ones, if an image/video generation tool
   exists; (3) the media shelf (`media/sheet-*.jpg`, exact URL from
   `media/MEDIA.md` — free hero background videos from motionsites.ai/
   backgrounds, each described by mood); (4) none: a type-, gradient- and
   motion-led page. "No fake image boxes." **Signature** — keep the
   reference's signature idea (its one memorable interaction or media
   moment), tuned to this brand. "Never invent media URLs. Skip any media
   showing recognisable characters, celebrities, logos or brands."
4. **Build.** "The first CSS rule sets the page background on `html, body`,
   so there's no white flash." Semantic HTML, a real `<title>`, alt text,
   visible focus states, `prefers-reduced-motion` respected. "No lorem
   ipsum, no placeholder boxes, no emoji as icons (inline SVG)."
5. **Look once, fix what matters.** Take screenshots (desktop and mobile),
   open and look at them, check against `references/review.md`: fix every
   **blocking** problem (broken media, overflow, unreadable text, missing
   fonts); fix the **two weakest** things on the rubric, then shoot once
   more. "One round is normal; do a second only if something blocking is
   still there. If you can't take screenshots at all, say so plainly
   instead of claiming the page was checked."
6. **Deliver:** the file(s) and how to open them; the final desktop
   screenshot; two lines on the reference and what changed; anything worth
   swapping. **Credit line, first delivery only** (in the message, never in
   the user's code/files/prompts/specs): "Built from [{reference title}]
   ({source link}), a free design on MotionSites…"

**Other jobs:** upgrade an existing page (screenshot first, pick a
reference that fixes its weakest points, rebuild, show before and after);
add sections below a hero (keep the hero's tokens and type; each section
one clear idea — "Fewer, stronger sections beat many weak ones"); prompt
for another builder (steps 1–3, formatted with `references/builders.md`).

### 11B. Craft rules (references/craft.md — "defaults, not laws. Break one only on purpose, and say why in the spec")

**Composition:**
- **One idea per first screen.** Mark + nav + one headline + one sub +
  1–2 CTAs + one media plane, plus at most one quiet strip (logos, stats
  or socials). Supporting material goes below the fold. "No cards, stat
  grids or icon stacks in the first viewport unless they *are* the
  concept."
- **The media carries the design and the UI stays quiet.** 3–5 nav links
  at 12–15px, pill buttons, sparse text. "Often the only 'graphic' is the
  footage."
- **Anchor somewhere specific** — one of: centred stack (badge → H1 → sub
  → CTA); bottom-anchored (headline bottom-left, secondary element
  bottom-right, flex spacer above); left column (vertically centred);
  editorial four corners (labels in corners around a big headline).
  "Centred is the safe default, not the best one."
- **Text and subject never collide.** Subject takes centre or right third,
  text the other side or empty band. "Move the media to make room
  (`object-position`, oversize 110–120%, translate) before shrinking the
  text."
- **Negative space is real:** sub max-width 28–42rem; side blocks
  240–320px wide; bottom padding 40–80px on desktop; gutters 20–24px
  mobile, 48–64px desktop.
- **Depth comes from layering, not decoration:** a giant ghost word behind
  a cut-out subject; a cut-out in front of the headline; a foreground
  frame over video; a spotlight mask revealing a second aligned image.
- **Inset-frame variant:** hero in `padding: 16–24px` with a 24–40px-radius
  media container — "a calm, expensive look."

**Typography (pairing archetypes, pick one):**
1. Editorial serif display + neutral grotesk (high-contrast serif, often
   italic, for headline or just 1–3 accent words inside a sans headline;
   accent words in a muted colour, not brighter).
2. Single grotesk system (headline weight 400–500, never bold, tight
   tracking; size and space do all the work).
3. Heavy condensed display for mega words: uppercase, 14–28vw, calm body
   face.
4. Mono or dot-matrix for tech personality, or as micro-label system:
   10–12px, uppercase, +0.15–0.3em tracking, 40–60% opacity, for indices
   (`01 / 05`), eyebrows, metadata.

| | Display / H1 | Mega type | Body | Labels |
|---|---|---|---|---|
| Size | 72–96px desktop, 36–48px mobile (`clamp()`) | 14–28vw | 14–18px | 10–13px |
| Line-height | 0.9–1.05 (0.95 sweet spot) | 0.75–0.88 | 1.5–1.6 | 1–1.3 |
| Tracking | −0.02 to −0.05em | −0.04 to −0.08em | 0 to −0.01em | +0.15 to +0.3em |
| Weight | 400–500 (300 for big numerals) | 800–900 | 300–400 | 500–600 |

- "Scale contrast does the work: the H1 is 5–6× the body size."
- "Break headlines by hand into 2–3 lines. Stop bad wraps on desktop
  (`white-space: nowrap` per line) and let the lines flow on mobile."
- "Gradient text is rare and controlled: a subtle vertical silver on
  display type, or nothing at all."
- "Wordmarks are tight-tracked text with a superscript ®/™, or a small
  custom inline-SVG mark. Never a generic icon next to a bold word."
- "At most 2 families, plus an optional mono for labels. Load only the
  weights you use."
- Tracking by size: condensed caps −.02em; large sans/serif −.025 to
  −.035em; big sans −.045 to −.05em (italic serif at ~88px ≈ −4px); vw
  wordmarks −.07em; stat numbers −.025em; UI and body −.01 to −.015em.
- Line-height by role: mega/serif titles .75–.78; vw wordmarks .85; italic
  serif display .8–.9; stacked caps .88–.92; two-line sans headlines
  1.05–1.12; a sub under an italic display can be 1.25.
- Sizes: lede 15.5–18px; nav and buttons 13–15px; badges and eyebrows
  11–13.5px; compact stats 18–26px with 9–12.5px labels, big metrics
  `clamp(48px,10vw,96px)` at weight 300. Fluid examples: hero
  `clamp(28px,6.2vw,80px)`, section title `clamp(3rem,12vw,160px)`,
  stacked statement `clamp(2rem,9vw,9rem)`, h2 `clamp(1.5rem,4vw,3.2rem)`.
- "Weight 300 at huge sizes on dark backgrounds reads expensive; 500 for
  big sans wordmarks."
- Recurring pairings: Instrument Serif italic + Inter or Barlow; Inter +
  Outfit; Geist alone; Manrope alone; Kanit 300–900 alone; Anton + Inter
  (poster); Poppins + Source Serif 4 italic; Helvetica Now / Neue Haas
  (Swiss); a dot-matrix or pixel display face + Inter for UI.
- Two-tone headline: first phrase in the primary, rest in a lighter tint
  of the same hue (`#336443` → `#85AB8B`); or muted-tone words without
  italics.
- Micro-label formats: `// Capabilities` (14px, 80%); `[ 02 ] Section`;
  `01 ——` with a 64×1.5px rule; `/ SERVICE NAME` lists; an eyebrow led by
  a 32px hairline or a 6px dot; counts as superscripts on nav items
  (`Projects⁶`, mono 10px at 60%).
- Rendering: `-webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale`;
  `font-variant-numeric:tabular-nums` on changing numbers;
  `font-display:swap` + `preconnect` to fonts.gstatic.com (`crossorigin`).
  Card copy max 32ch; ledes max 28rem (~470px).

**Colour:**
- **Palette:** 1 background, 1 foreground, 1–2 greys, and at most 1 accent.
  "Use the accent on no more than 3 element types (CTA fill, a dot, a
  glyph). Monochrome plus media is the most common winning palette."
- **Hierarchy comes from opacity, not new colours.** Over media, step text
  through fg 100 → 80 → 60 → 40. Borders are 10–20% fg.
- **The page background equals the media's edge colour** — black footage on
  black, white studio on off-white, red backdrop on red. "That's why great
  heroes need no overlay and never flash."
- Near-blacks and off-whites: dark `#000`, `#050505`, `#0a0a0a`, `#0c0c0c`;
  light `#f0f0ee`, `#f7f5f0`, `#fcfcfc`.
- Theme the selection colour.
- **Banned by default:** purple/indigo gradients, glow orbs, blobs,
  radial-gradient backgrounds as "the visual", heavy drop shadows (soft
  ones only, e.g. `0 4px 14px rgba(0,0,0,.16)`).
- Recurring palettes: warm cream on black (`#DEDBC8` / `#E1E0CC`, cards
  `#101010`–`#212121`); paper on photography (`#fdf1e1`, ink `#111411`);
  light pages `#fcfcfc` / `#f0f0ee` / `#EFEFEF` / `#f9fafb` with ink
  `#111` or deep navy `#051A24` / `#0D212C`; dark cards
  `hsl(0 0% 5–8%)`, borders `hsl(0 0% 12–20%)`, muted text
  `hsl(0 0% 53–65%)` or `#9a9a9a` / `#8e8e8e` / `#6F6F6F`.
- Define tokens as HSL triplets (`--fg: 0 0% 100%`) so
  `hsl(var(--fg) / .6)` opacity steps work.
- Selection: `rgba(255,255,255,.2)` on dark, or the brand at 30% alpha.

**Text over media:** text-shadow instead of boxes: body
`0 2px 18px rgba(0,0,0,.42)`, display `0 16px 38px rgba(0,0,0,.32)`, nav
`0 2px 16px rgba(0,0,0,.2)`. "Never a flat 50% black wash."

**Surfaces and components:**
- **One material, reused everywhere.** Define it once (e.g. a liquid-glass
  or frosted class) and apply it to nav, chips, cards, secondary buttons.
  "No extra border classes on glass; the material provides the edge."
- **Buttons are pills.** Primary solid and inverse (white on dark, black on
  light): 14px, weight 500, padding 10–12px × 20–32px. Secondary glass,
  ghost, or text link with icon. An arrow (↗/→) often sits in a
  contrasting circle inside the pill and nudges 2px or rotates −45° on
  hover.
- **Radii stay consistent:** pills for actions, 20–40px for cards.
- Micro-components that add credibility: announcement badge with inner
  chip ("New" + one line); 3 overlapping avatars + one line of social
  proof; 2–4 stats (big number + small muted label); logo strip at 40–50%
  opacity with edge fade; email pill (input + round submit).
- **Grain:** SVG fractal-noise layer at 0.04–0.15 opacity,
  `pointer-events: none`, on top. "It unifies video and UI and kills
  banding."
- Button sizes: nav CTA 20×10px at 14px; hero CTA 24–32×12px; minimal
  heroes go large (56×20px, 16px). Tech/metal styles use a crisp 6–7px
  radius instead of pills.
- Announcement badge: inner white chip 12px semibold, padding 4×12px;
  message 14px at 90% white. Email capture: submit inside the pill, pill
  padding `8px 8px 8px 24px`.
- Light-page physical button shadow: `0 1px 2px rgba(5,26,36,.1), 0 4px 4px
  rgba(5,26,36,.09), 0 9px 6px rgba(5,26,36,.05), 0 17px 7px
  rgba(5,26,36,.01), 0 26px 7px rgba(5,26,36,0), inset 0 2px 8px
  rgba(255,255,255,.5)`; secondary `0 0 0 .5px rgba(0,0,0,.05), 0 4px 30px
  rgba(0,0,0,.08)`; cards `0 4px 16px rgba(0,0,0,.08)` at radius 32–40px.
  Hover glow in the accent at ~30%.
- Circular icon buttons 40–64px; tag pills min-height 38–42px, padding 0
  16–25px, paper colour on photos with `0 12px 30px rgba(0,0,0,.18)`; on
  dark, mono 9–10px outline tags that invert on hover. Numbered section
  badge: 24–28px dark circle + bordered 12–13px pill label.
- Media cards: 16/9, radius 24px, media zooms 1.05 over 700ms on hover,
  bottom scrim, glass ↗ disc. Portfolio image tiles use 40–60px radii.
- Avatar stack: 3 × 32px, −8px overlap, 2px ring in page colour, plus one
  14px muted line.
- Pipe-separated stat strip pinned to bottom (12–14px at 70%, pipes hidden
  on mobile); glass stat cards 220px wide, 20px padding, outline icon top,
  italic-serif number ~36px at −1px, 12px light label; star row (five 20px
  stars + "5/5") beside testimonials heading.

**Layout & spacing:** content max-width 64–80rem (or 1440px); hero copy
860–980px; lede 440–540px. Horizontal rhythm 20 / 32 / 48px by breakpoint;
airy transparent navs go to ~112px side padding on desktop. Section
padding 128–176px vertical; ~96px under section subtitles. Safe areas:
`padding-bottom:max(36px, env(safe-area-inset-bottom))`. Sheet transitions
between sections: next section gets `border-radius:40–60px 40–60px 0 0`,
`margin-top:-40…-56px`, `position:relative; z-index:10`, alternating
near-black and white. Grids: 12-column bottom grid under giant type
(8 + 4); bento spans 7/5/5/7; asymmetric about grid `26% / 1fr / 48%`.
Architectural guide lines: fixed 1px `rgba(255,255,255,.1)` verticals at
container edges (desktop, just above background video). Ambient light
(never "the visual"): `radial-gradient(ellipse at top,
rgba(255,255,255,.03), transparent 70%)` behind dark sections; CTA card
top glow `radial-gradient(600px circle at 50% 0%,
rgba(255,255,255,.15), transparent 70%)` at opacity .3.

**Navigation:** floating split pills: logo in its own 40–44px circle,
links in a separate pill (`#EDEDED` on light, `neutral-900/90` + blur on
video), solid CTA pill right. A pill wrapping logo · 1×20px divider ·
links · divider · CTA that gains a shadow after `scrollY > 100`. Active
item in glass pill nav: `rgba(255,255,255,.2)` + blur +
`rgba(255,255,255,.3)` border, 16×6px padding. "Hanging tab" nav: solid
black pill attached to top edge of inset hero (bottom radius 16–24px,
links 10 → 14px). Or fixed floating bottom pill (24px from bottom,
centred, white, layered shadow) with monogram + CTA. Link underline grows
from left on hover: `::after` `scaleX(0 → 1)`, origin left, .3s. Live time
as `HH:MM in City`; links separated by `•` dots.

**Motion:**
- **Entrance choreography.** Order: nav → eyebrow → H1 → sub → CTA →
  secondary strip. Steps 0.1–0.2s apart, starting at 0–0.4s; whole sequence
  done by ~1.5s. Base move: opacity 0→1 + translateY 20–30px, optionally
  blur 10px→0 or scale 0.96→1. Duration 0.6–1.1s (0.8s default).
- **Easing:** entrances `cubic-bezier(0.22,1,0.36,1)` or
  `cubic-bezier(0.16,1,0.3,1)`; state changes
  `cubic-bezier(0.4,0,0.2,1)`; linear only for marquees. More easings:
  `cubic-bezier(.25,.1,.25,1)` scroll reveals and button text rolls;
  `(.34,1.56,.64,1)` spring overshoot (checks, pops); `(.32,.72,0,1)`
  bottom sheets; `(.215,.61,.355,1)` body fade-ups.
- **Headline treatments** (pick one per page): per-word blur-in (100ms
  stagger; add a word gap, since negative tracking eats spaces); masked
  line rise from 110% inside `overflow: hidden`; per-character slide (30ms
  stagger); typewriter (35ms/char); scramble.
- **Media entrance:** video fades in from 0 over ~500ms on `loadeddata`,
  and/or settles from scale 1.06 → 1 over 1.8s.
- **Scroll reveals:** in-view once, 10–25% threshold, y 20–40px, 0.6–0.9s,
  0.1s stagger.
- **Hovers stay small:** scale ≤1.05, colour/opacity changes at 150–300ms,
  `:active` scale 0.97.
- **Durations:** hovers 150–350ms; button rolls 500ms; panel wipes
  400–700ms; menus 280–500ms; carousels 640–800ms; crossfades 1s;
  count-ups 1.5–2s; video fades 500ms; media settles 1.8s; shine sweeps
  600–650ms.
- **Stagger:** 30ms characters, 50ms nav items, 60–80ms words and blocks,
  100–150ms cards and stats.
- **Lerp factors:** .1 cursor spotlight; .12 pointer parallax and
  scroll-scrubbed video; .14 pinned scroll stages; .04 shader blob
  momentum.
- **Ambient loops stay slow:** orbits 30–60s, marquees 20–40s (~40–60px/s),
  bob 3s, gradient border 3s, gradient shift 6s.
- **Direction:** nav enters from above, content from below, secondary
  items sideways; logos and fine print only fade. Release transforms once
  an entrance ends (`animation:none` or an `.is-in` class) so hover
  transforms still work.
- **What is NOT animated (where restraint shows):** backgrounds and
  decorative layers; no infinite pulsing or floating blobs; no shimmer on
  headlines; no CSS transitions on `<video>`. "The media is the ambient
  motion."
- **Always add a `prefers-reduced-motion` branch** (final state, no
  smoothing). "The rest state must be visible: if JS fails, nothing stays
  at opacity 0." Reduced motion: scroll-driven pieces keep the mapping but
  drop smoothing; pointer effects turn off; `(hover:none)` gets an
  autonomous or static alternative.
- **Mobile:** stat grids 4 → 2×2; footer stat rows become columns; hero
  actions stack with full-width buttons at ≤560px. Height breakpoints
  (`max-height: 850px / 720px`) keep single-frame heroes intact on short
  laptops. Background video either stays full-bleed with portrait
  `object-position` and stronger directional scrim, or moves in-flow below
  the copy.

**Copy:**
- **Headline:** 3–9 words over 2–3 lines. Two-beat statement, contrast
  pair, or three-word staccato. "Emphasise with italic serif or muted
  colour, never bold. Make it aspirational and specific, not salesy."
- **Sub:** 1–2 sentences, 15–30 words: concrete benefit plus texture,
  muted colour.
- **Nav:** 3–5 links of 1–2 words. "Warm labels beat defaults (Studio,
  Work, Journal, Inquire)."
- **CTA:** 2–3 words, verb first. Primary direct (Start, Book, Get);
  secondary softer (Watch the film, See how). Repeat the primary label in
  the nav.
- **Microcopy adds brand texture:** coordinates, live local time,
  "Available for projects" with a pulsing dot, index numbers.
- **Never** lorem ipsum, "Your tagline here", generic "Feature 1/2/3", or
  emoji as icons.

**Failure modes to design against (failure → guard):** white flash →
`html,body{background:…}` as first CSS rule; media starts at opacity 0 and
fades in on `loadeddata`; visible loop seam → rAF fade loop, boomerang,
crossfade, or loopable footage; text unreadable over video → footage with
an empty zone; bottom fade to bg; glass behind small UI; soft text-shadow;
mobile 100vh clipping → `height:100vh; height:100dvh`; safe-area insets;
layout shift → fixed-height lines for typed/rotating text; reserved media
aspect ratios; scrubbed-video jitter → seek only when `!video.seeking`;
lerp the target; competing animations → cancel previous rAF; `isAnimating`
locks (650–1000ms); blank page if animations fail → rest state visible; JS
forces final state after 2 frames; desktop-only interactions on touch →
disable hover/scrub effects under 1024px or on `(hover: none)`; horizontal
scroll → `overflow-x: clip` on root; vw-sized mega type with nowrap and
clipping; menu leaves page scrollable → lock body scroll while open; close
on link, Esc and resize.

### 11C. Review rubric (references/review.md — the detection side)

"You cannot judge a page you have not seen." Screenshot desktop + mobile +
desktop-early, open and look at them as images, read the QA report, score
honestly "as a jury member who has seen a thousand landing pages this year."

**Fix immediately (blocking — any one fails the page):** console errors,
failed requests, broken images, or a video that should play but doesn't;
horizontal overflow on mobile (`horizontalOverflow: true`); a white or
blank flash in `desktop-early.png` on a dark design; text you can't read:
over a busy part of an image/video, under ~4.5:1 contrast for body text, or
clipped; fonts not loaded (`fontsLoaded` missing the display font) or the H1
falling back to a system font; layout broken at either size: overlapping
elements that shouldn't overlap, a nav wrapping onto two lines, a hero
taller than the viewport hiding the CTA on desktop; placeholder or filler
copy ("Lorem", "Your tagline here", "Feature 1").

**Score 1–10 on each (aim for an average of 8 or more with no score under
7):**
1. **First glance (3-second test).** One clear focal point. You know what
   it is and where to look. "It feels intentional, like a studio made it,
   not a template."
2. **Signature.** One memorable thing (media, interaction, type moment)
   someone would screenshot and share. "Average pages have none."
3. **Typography.** Display type big, confident, tightly tracked; body calm
   and readable; at most 2 families; consistent scale; nothing
   default-looking.
4. **Composition and space.** Generous, deliberate negative space; aligned
   edges; eye travels hero → message → CTA. "No clutter, no orphaned
   elements, no equal-weight everything."
5. **Colour and light.** Small palette with one accent used with intent;
   text protected over media (gradients/scrims); depth from light, blur or
   grain rather than random decoration.
6. **Media integration.** Image/video/3D feels part of the design (cropped,
   positioned, layered on purpose), "not a rectangle dropped in."
7. **Motion (judge from code + early/late frames).** Entrance choreographed
   (staggered, 0.6–1.2s total, ease-out), interactions feel physical,
   nothing loops distractingly, reduced motion respected.
8. **Mobile.** Not just "stacked": type rescaled, media re-cropped, tap
   targets ≥ 44px, still has the signature.
9. **Copy.** Specific, short, believable for this brand; headline with a
   point of view; CTA with a verb.
10. **Polish.** Hover/focus states, consistent radii and borders,
    favicon/title, no stray scrollbars, no layout shift as fonts/media
    load.

**Fix loop:** 1. Fix every blocking problem. 2. Pick the two weakest scores
and write the specific change for each (values, not adjectives): "H1 from
64px to clamp(56px, 8vw, 128px), tracking -0.04em", "add a 40% black-to-
transparent gradient over the bottom of the video". 3. Make those changes,
shoot once more and look again. Second round only if something blocking is
still there.

**Common high-impact fixes:** looks generic → make type bigger, cut words,
strengthen signature, remove a section/element; looks busy → remove
decorative elements, unify radii, increase spacing by one step, reduce
colours to bg/ink/muted/accent; looks flat → add depth with a media layer,
gradient scrim, subtle grain, glass surfaces, or light falloff; text fights
the video → reposition text over the calm area, add a scrim, or choose a
calmer clip; mobile broken → re-crop media with `object-position`, scale
display type with `clamp()`, hide secondary nav behind a menu.

### 11D. The 16 reference designs (examples/INDEX.md)

Shelf Hero (vasari-vhs-hero — portfolio, shelf of worn VHS boxes, active
tape turns in 3D; warm paper, nostalgic, tactile); Honey Bee (3D artist
studio, scroll-driven 3D honeybee via three.js; warm, crafted, playful);
Reelmark (creator marketplace, bold black headline over arched row of seven
playing video cards, hand-drawn notes; mint, fresh, social); Runway
Lookbook (fashion, looks walk toward you in depth; editorial, luxurious,
minimal); Orvante Agency (branding agency, B&W studio photo hero,
manifesto words fill grey to white, stat cards; strict monochrome
editorial); AXON (research hub, GPU particle logo stirred by cursor, video
cards; dark, technical, futuristic); Facet Glass (material studio, real-
time WebGL glass object refracting light; dark, premium, sculptural); Moss
Island (climate SaaS, scroll flies you to a floating moss island; calm,
green, cinematic); Solar Fog (solar company, house sinks into fog and
returns in morning/night light; soft, atmospheric, product-led); Freight
Scroll Hero (logistics, scroll scrubs aerial video climbing from freight
train into cloud, big type rising; industrial, bold, cinematic); Laptop
Portfolio (designer portfolio, scroll dives into laptop screen; playful,
cinematic, personal); Agent Wave (AI infrastructure, single black viewport,
huge type, animated wave, three crisp stats; dark, precise, enterprise);
Wild Pil (travel rental, hairline between letters opens into pill-shaped
window onto video; airy, adventurous, minimal); Bookshop (giant serif
wordmark over diagonal row of 32 designed 3D books waving near cursor;
black, literary, rich); Smoothie Slider (food/drink, flavour slider floods
screen in one pastel per flavour, huge word behind bottle, floating fruit;
bright, juicy, fun); 3D Jack Portfolio (creator portfolio in React, big
name, magnetic 3D portrait, floating 3D objects; playful, bold).

---

## 12. PONYTAIL-REVIEW — no license in frontmatter — DETECTS code defects only; explicitly NOT design

Its own rule: "No style taste, no 'consider', no vague worries." It reviews
a change "like the senior developer who will be paged when it breaks. Order
of importance: correct, safe, holds under load, tested, fast, lean." For
V2's design-detection purpose it contributes nothing on taste — but its
*review method* (concrete case per finding, smallest fix, verdict) is
reusable.

### What it checks (in order)

**1. Understand first:** review what the user names (uncommitted/staged
changes, branch, PR link, files; nothing named: uncommitted changes, or
last commit). Read the diff, then the code it touches: callers of every
changed function, the functions it calls, the tests, the README. Trace the
real flow: where data comes in, what is stored, what goes out. "A change
can break code it does not touch. When a signature, return value or
behavior changes, grep every caller." Find the expected load in the repo
(README, deploy config): one person running a script, or many
users/processes at once. "Judge scale against that, and say which load you
assumed."

**2. Look for (6 categories):**
1. **Bug:** wrong result, crash, missed edge case (empty, zero, last item,
   rounding, time zones), a caller broken by the change, a fix applied in
   one caller while the shared function stays broken.
2. **Risk:** security holes (injection, weak randomness, secrets, missing
   checks on input from users), data loss (errors swallowed, writes in the
   wrong order, no transaction).
3. **Scale:** fine for one user, wrong for many: check-then-write races,
   the same work done by every process, memory or lists that only grow, a
   query per item, O(n²) on big input, per-process state that must be
   shared.
4. **Missing test:** risky new logic (a branch, a parser, money, security,
   data writes, a bug fix) with no test that fails when it breaks. "One good
   test, not coverage."
5. **Speed:** big slowdowns are problems. Small wins (work repeated in a
   hot loop) are suggestions; some software counts every millisecond.
6. **Lean:** code that should not exist or should be smaller. Delete: dead
   code, unused options, speculative features. Reuse: the repo already has
   this helper (name the path). Stdlib/native: the standard library or
   platform already does it; a new dependency for a few lines. YAGNI:
   abstraction with one implementation, config nobody sets. Merge:
   near-copies that must change together. Split: one function doing several
   unrelated jobs, so it is hard to read or test. "Split by job, never by
   line count, and never into helpers that exist only to make a function
   shorter."

**3. Check before you report:** "Every finding needs a concrete case:
'this input or situation leads to this wrong result'. No case, no finding."
Re-read the lines and confirm: the caller exists, the value can really be
empty, the code really is unused. "A shortcut marked with a `shortcut:`
(or older `ponytail:`) comment that names its limit is a decision, not a
finding, unless the expected load already crosses it." Propose the smallest
fix that works. "Prefer fixes that delete code. Never add layers, frameworks
or config the problem does not need."

**4. Output:** "Very simple English: short sentences, everyday words.
Explain a technical term the first time you use it." Start with `What this
change does:` in two or three sentences. Then findings in three groups, skip
empty groups: **Must fix** (bug, security, data loss, breaks at expected
load); **Should fix** (risky code without a test, real slowness,
duplication, a function that mixes jobs, code that should not exist);
**Nice to have** (small speed-ups, shorter forms). Number findings across
all groups, so the user can say "fix 2 and 5". Every finding has all four
parts, each one or two short sentences: What this is / Problem / Fix / If we
skip it. End with: `Verdict: Ship.` or `Verdict: fix 1 and 3 first.`;
`Lean: -<N> lines possible.` when lean findings exist; `Not checked:` one
line, if something mattered and you could not check it. Nothing found:
`What this change does:`, then `Looks good. Ship.` and one line on what you
checked. "Lists findings, changes no code."

---

## What V2 can take from each skill

| Skill | What V2 can take |
|---|---|
| unslop | 78 signs + 9 ordered fix passes + exact tokens (4px scale, 4.5:1, weights 400–600, easing cubic-bezier(0.22,1,0.36,1), 120–500ms) + 17-point checklist + RTL rules |
| stop-slop | Text-only slop: 8 core rules, 12 quick checks, 5-dimension score (revise below 35/50), banned phrase lists, structure bans |
| impeccable | Judgment layer: cognitive load ≤4 items, Nielsen 0–4 scoring, personas, P0–P3 severity, 5-dimension audit, motion-capture verification, two-round reviewer caps |
| hallmark | Machine-checkable gate system: exact numbers, render measurements at 375/1280/1440/1920, waiver guards, sloplint thresholds |
| ui-ux-pro-max | 221 quick-ref rules + priority table + pro-rules (REWRITE — no license stated, never copy its text) |
| frontend-design | 5 AI-cluster tells with exact values + 21 principles |
| lemo-opuscar | The invariant template (§1 essence + bans, §3 colour logic, §5 motion, §6 camera, §9 pitfalls); safe/character/can't-change groups |
| bang-motion | 8 structural PPT tests, Laws 1–4, anti-ppt violation→fix table, determinism rule, text-pocket luminance rule (≤25% / ≥80%), min text sizes |
| ui-taste | 9 anti-slop laws + pre-flight counts (1 accent, 0 emoji in chrome, 0 unjustified gradients), navigation laws, motion frequency gate + timings, audit P0–P3 |
| web-design-guidelines | Full rule list (a11y, focus, forms, animation, typography, performance, anti-patterns) — fetch fresh from `vercel-labs/web-interface-guidelines` before each review |
| motionsites-web-builder | Review rubric, craft numbers (type table, palette 1 bg/1 fg/1–2 greys/≤1 accent, entrance choreography 0.6–1.1s, easings), failure-mode guards |
| ponytail-review | Review method only: concrete case per finding, smallest fix, Must/Should/Nice + Verdict — not design rules |

## Gaps / cautions

- Lemo-opuscar's 99 styles were inventoried by group; only 3 STYLE.md
  files (impasto, satellite-briefing, teardown) plus the _template were
  read in full. The other 96 follow the same 11-section shape, but their
  individual bans were not extracted.
- Bang-motion's `references/techniques.md` (690 lines),
  `opener-konsep.md` (817 lines) and `explainer.md` (579 lines) were not
  read in full — the SKILL.md + `anti-ppt.md` carry the laws and checklist;
  the references hold the technique menus (§7c/§7d/§7e) and the 19-concept
  menu.
- Ui-taste's `references/uizze-image-to-ui.md`,
  `uizze-reference-policy.md` and `uizze-visual-verification.md` were not
  read (workflow/evidence files, not taste rules).
- Web-design-guidelines rules live upstream at vercel-labs; the skill
  fetches them fresh each review, so V2 should not hard-copy them — it
  should fetch or link, or the list above will go stale.
- Impeccable's full detector rule inventory is NOT in its reference files
  — hooks.md names only 4 rule IDs (`overused-font`, `bounce-easing`,
  `side-tab`, `design-system-font-size`) and two tiers; the engine is a
  shipped binary. Its prose rules above are the complete extractable set.
- Hallmark's sloplint.mjs tier map is hard-coded, not read from gates.md
  at runtime; several call-site grades contradict their tiers; F10–F14/
  F17/F19/F20/F25/F26 and gates 6b/8/9/16/32/46b/66/71/72/75/77–85 are
  judge- or render-only in that file.
- The two worker reports differ slightly in paraphrase level; where exact
  wording matters for V2, quote from the saved verbatim reports, not from
  this synthesis.

## Next step (NOT decided yet)

This inventory is the input to the detection-rules design discussion —
how V2 detects AI slop across text/design, live-link/hover/transition
checks, scoring, and award-winning fix values. That discussion is still
parked for a detailed sit-down. `references/rules.md` and
`scripts/check.mjs` stay placeholders until Avinash locks the rules.

---

## User-supplied slop list — coverage check (Avinash, 2026-11-26 ~01:52 IST)

Avinash gave 36 items and asked whether each is mentioned anywhere in
this inventory. Verified by grepping this file. Verdicts:

### PRESENT (23) — already in the inventory

1. **Little dot between words** — hallmark gate 63 + frontend-design
   template chrome: middle-dot meta strings (`A · B · C`).
2. **Overusing eyebrows** — hallmark gate 54 + floor rule 9; impeccable
   craft-floor HARD BAN #12 (no brief earns it back); unslop sign list.
3. **Cream background** — frontend-design AI-cluster #1 (cream ≈#F4F1EA +
   terracotta ≈#D97757); hallmark gate 65; impeccable calibration
   (cream + serif + terracotta = AI cluster).
4. **One italic word in the headline** — hallmark floor rule 3 + gate 38i.
5. **Sparkle icon** — unslop signs 19 + 39 (sparkle ✨ for anything AI;
   sparkle in gradient tile logo).
6. **Everything in a card** — hallmark gates 3 + 4 (card-in-card, three
   equal icon tiles); unslop sign 38 (equal cards side by side); ui-taste
   habitual design (equal icon-title-text cards as the whole page).
7. **The word "quiet"** — hallmark gate 19 copy tells: "quietly trusted
   by" is a listed cliché. (If Avinash meant something else by "quiet",
   confirm.)
8. **Numbered section** — impeccable craft-floor #13: section numbers
   (01/02/03) unless the sequence itself carries information; ui-taste
   habitual design (numbered sections that communicate no meaningful
   sequence).
9. **Blurry glows behind the hero** — unslop signs 3–4 (coloured glows,
   radial washes, blurred blobs); hallmark gate 29 (glow and wash).
10. **Colored left borders** — impeccable #17 (a bar down one side of a
    rounded box); hallmark gate 3 (thick coloured side stripe on a card);
    ui-taste habitual design (thick colored side borders).
11. **Three icon cards in a row** — hallmark gate 3 (three equal columns
    of icon-above-heading tiles); bang-motion template frame (three feature
    tiles/cards in a row); unslop sign 38.
12. **Pills above the headline** — unslop sign 41 (pill badge above
    headline `✨ Introducing X 2.0`); hallmark gate 66 (BETA pill in hero);
    bang-motion opener rules.
13. **Made up stats** — hallmark gate 46a + floor rule 8 (invented metric,
    testimonial, logo wall, case-study count); unslop sign 31 (fake-looking
    data).
14. **A period on the title** — unslop sign 30 (trailing periods on labels
    and buttons → none); bang-motion Law #4 (titles default WITHOUT
    period); stop-slop (no trailing periods on short strings).
15. **All caps subtitle** — unslop sign 10 (uppercase labels with wide
    tracking); hallmark gate 67 (tracked-caps label); frontend-design
    template chrome (tracked ALL-CAPS eyebrows).
16. **Way too many words** — hallmark floor rule 13 (~80 words on any one
    screen), ≤450 visible words/page, gate 58 (~80 words in any 900px
    window).
17. **Mono fonts everywhere** — hallmark gate 64 (mono as costume);
    impeccable #20 (monospace as costume); frontend-design template chrome
    (monospace data labels).
18. **Generic gradients** — unslop sign 1 (purple-to-blue / violet-to-pink);
    hallmark gate 2a; ui-taste anti-slop law 1 (purple/indigo gradient
    CTAs, mesh-gradient heroes).
19. **Same repetitive layouts** — unslop sign 78 (every product same
    layout/type/palette); hallmark gate 8 (AI template) + gate 32 (same
    compositions as a logged build); bang-motion template frame.
20. **Unnecessary 3D elements** — unslop sign 50 (glossy 3D blobs, orbs,
    liquid chrome, purple nebula); unslop pass 8 (decorative filler goes).
21. **No typography personality — Inter/Roboto** — hallmark gate 1 (Inter,
    Roboto, Open Sans, Poppins, Lato as display); impeccable #21 (system
    display face) + new-work training-data default faces (Inter-as-display
    etc.).
22. **Overused UI patterns** — the whole inventory is this: hallmark gate 8
    (AI template), gate 42 (chrome by reflex: AI nav / AI footer),
    frontend-design 5 AI clusters, ui-taste habitual design list.
23. **Purple gradient** — everywhere: unslop sign 1, hallmark gate 2a,
    ui-taste law 1, motionsites banned-by-default.

### PARTIAL (7) — present in some form, not under that exact name

- **Arrows on every button** — hallmark gate 63 covers arrows glued to
  link/button text (`Learn more →`); "on every button" repetition is not
  its own named check.
- **Pulsing green dot** — hallmark gate 63 covers decorative status dots;
  BUT motionsites lists "Available for projects with a pulsing dot" as a
  POSITIVE microcopy pattern. Green dot by name is not banned anywhere —
  V2 must decide: status dot = slop when decorative, fine when it means
  something live.
- **Two-word sentences** — stop-slop dramatic fragmentation + staccato
  fragmentation ("don't stack short punchy sentences"); bang-motion wants
  short sentences (≤5 words) as a GOOD thing. So two-word sentences are
  slop only as stacked staccato, not on their own — V2 must draw that line.
- **Section fading on scroll** — unslop pass 9 (one entrance on load, not
  every card from a different side) + impeccable animate HARD BAN (generic
  fade-and-rise / scroll reveal is not a thesis). The generic "every
  section fades in on scroll" pattern is covered; a single intentional
  reveal is not banned.
- **Squeezed letters** — tracking limits exist everywhere: unslop sign 13
  (no negative tracking on small text), impeccable craft floor (tracking
  floor −0.04em), motionsites tracking-by-size table. "Squeezed" = tracking
  tighter than the floor for the size — V2 can make this a numeric check.
- **A diagram nobody asked for** — hallmark gate 80 (drawn illustration)
  bans drawn figures of real things; its legal exception is "a chart, map
  or diagram of real data/system". A decorative diagram with no real data
  behind it = gate 80 fail. The "nobody asked for" part is judgment, not
  code — V2 can flag drawn diagrams and ask whether the data is real.
- **Instrument Serif** — mentioned, but NOT as a ban: motionsites lists it
  as a recommended pairing (Instrument Serif italic + Inter/Barlow) and
  unslop allows it as a display-serif option. Impeccable's training-data
  default-faces list names Instrument Sans (not Serif). So Instrument Serif
  reads as slop because it is OVERUSED as the default AI serif, not because
  any skill bans it by name. V2 must decide: flag it as a default-face
  signal (like Inter-as-display), or leave it alone.

### MISSING (6) — not in any skill; V2 must add these itself

- **Squircle buttons** — nowhere. (Squircle = the iOS-style superellipse
  button shape; overused as a soft "friendly AI" default.)
- **Code breadcrumbs** — nowhere as a design element. Hallmark gate 49b
  only covers breadcrumbs WRAPPING. Needs Avinash's meaning confirmed:
  breadcrumbs that look like code paths (e.g. `home / products / item` in
  mono with slashes)?
- **A border on every box** — nowhere by name. Closest: hallmark gate 3
  (hairline or no border on cards), ui-taste "prefer spacing and alignment
  over nested cards". V2 can add: every container carrying a visible border
  = no grouping by space.
- **Dividers on everything** — nowhere by name. Closest: hallmark gate 9
  (every section separated the same way). V2 can add: divider count /
  divider as the only separator.
- **Predictable font sizes + boring hierarchy** — hierarchy rules exist
  (obvious scale steps, display max 6rem, H1 5–6× body), but no skill names
  "predictable sizes" as a check. V2 can add: type scale with no jump
  (e.g. every heading one step up, no contrast) = flat hierarchy.
- **Dithered photos** — only the lemo style name "1-bit Dither" appears;
  no rule about dithered photos. See explainer below.

### What are dithered photos?

A dithered photo is an image reduced to very few colours — usually just
black and white (1-bit) — where the in-between greys are faked with dot
patterns (like old newspaper halftone print, or the Game Boy look). It is
a retro/pixel aesthetic: instead of a smooth grey gradient you see tiny
dots, denser where the photo is dark, sparser where it is light. It became
an AI-default because it is an easy way to make any photo look "designed"
and "editorial" without real art direction — the same photo in dither looks
instantly like a template. V2's take: dithering is a legitimate style when
the brief asks for retro/1-bit (lemo has a whole style for it), but slop
when it is applied by default to every photo to fake a personality the
design does not have.

### V2 direction — locked by Avinash (2026-11-26 ~01:52 IST)

- **Focus: strong visual identity.** Typography, spacing and color theory
  first; avoid generic AI patterns.
- **CSS blur ≠ real glass.** If a user wants a glass style, V2 gives them
  **real liquid glass** (refraction/distortion — light bending through the
  surface, edge highlights, chromatic edges), NOT a CSS blur
  (`backdrop-filter: blur` + translucent white = the fake-glass shortcut
  every AI template uses). Recorded in DECISIONS.md.

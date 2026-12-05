# Style catalog — where V2's styles come from (staging reference)

Checked 2026-11-26 via the sites' home pages (their `/styles/` URLs are
"not found" pages, not indexes). UI Lingo's list comes from its own
`llms.txt` (105 styles); The Design Cards lists all 43 on its home page.

Status: IN V2 = theme file exists in `themes/`. PENDING = not added yet.
At push time this file can go to `references/style-catalog.md`.

## UI Lingo — 105 styles (https://uilingo.dev/)

Style URL: https://uilingo.dev/styles/<slug>/

### Minimal & Clean
- bento-box-grid — PENDING
- bento-grids — PENDING
- dark-mode-oled — PENDING
- e-ink-paper — PENDING
- exaggerated-minimalism — PENDING
- flat-design — PENDING
- minimalism-swiss — PENDING
- minimalist-monochrome — PENDING
- quiet-luxury — PENDING
- resend-com-like — IN V2
- stripe-com-like — PENDING
- teenage-engineering-like — PENDING
- vercel-com-like — PENDING

### Soft & Dimensional
- 3d-hyperrealism — PENDING
- claymorphism — IN V2
- dimensional-layering — IN V2
- glassmorphism — PENDING
- kawaii-cute — PENDING
- liquid-glass — IN V2
- neumorphism — IN V2
- skeuomorphism — PENDING
- soft-ui-evolution — PENDING
- tactile-digital-deformable-ui — IN V2

### Bold & Expressive
- acid-graphics — IN V2
- anti-polish-raw-aesthetic — IN V2
- bauhaus — IN V2
- brutalism — PENDING
- dopamine-design — IN V2
- framer-com-like — PENDING
- gen-z-chaos-maximalism — IN V2
- kinetic-brutalism — IN V2
- memphis-design — IN V2
- neubrutalism — IN V2
- posthog-com-like — PENDING
- vibrant-block-based — IN V2

### Retro & Nostalgia
- chromatic-aberration-rgb-split — IN V2
- frutiger-aero — PENDING
- pixel-art — PENDING
- retro-os-desktop — PENDING
- retro-futurism — PENDING
- risograph-print — PENDING
- vaporwave — PENDING
- vintage-analog-retro-film — PENDING
- y2k-aesthetic — PENDING

### Futuristic & Tech
- ai-native-ui — PENDING
- aurora-ui — PENDING
- bitcoin-defi — PENDING
- cyberpunk-ui — IN V2
- gradient-mesh-aurora-evolved — PENDING
- hud-scifi-fui — PENDING
- linear-dark-saas — PENDING
- modern-dark-cinema — IN V2
- raycast-com-like — IN V2
- spatial-ui-visionos — IN V2
- terminal-cli — PENDING

### Organic & Natural
- biomimetic-organic-2 — PENDING
- japandi — PENDING
- nature-distilled — PENDING
- organic-biophilic — PENDING
- scandinavian-nordic — PENDING
- sketch-hand-drawn — PENDING

### Editorial & Typographic
- academia-scholarly — PENDING
- bold-typography-poster — IN V2
- editorial-grid-magazine — PENDING
- kinetic-typography — PENDING
- swiss-modernism-2 — PENDING

### Interaction-led
- 3d-product-preview — PENDING
- interactive-cursor-design — IN V2
- micro-interactions — PENDING
- motion-driven — PENDING
- parallax-storytelling — PENDING
- voice-first-multimodal — PENDING
- zero-interface — PENDING

### Accessible & Inclusive
- accessible-ethical — IN V2
- inclusive-design — PENDING

### Landing Page Patterns
- conversion-optimized — PENDING
- feature-rich-showcase — PENDING
- hero-centric-design — IN V2
- interactive-product-demo — PENDING
- minimal-direct — IN V2
- social-proof-focused — IN V2
- storytelling-driven — IN V2
- trust-authority — IN V2

### Dashboards & Data
- comparative-analysis-dashboard — IN V2
- data-dense-dashboard — PENDING
- drill-down-analytics — PENDING
- executive-dashboard — PENDING
- financial-dashboard — IN V2
- heatmap-dashboard — IN V2
- predictive-analytics — PENDING
- realtime-monitoring — PENDING
- sales-intelligence-dashboard — IN V2
- user-behavior-analytics — IN V2

### Platform Design Systems
- adobe-spectrum — PENDING
- enterprise-saas — PENDING
- fluent-2 — PENDING
- material-3-expressive — PENDING
- shopify-polaris — PENDING
- spectrum-2 — PENDING

### Mobile-first
- gamified-playful — IN V2
- saas-mobile-high-tech-boutique — PENDING

### Thai & Regional
- lanna-craft — IN V2
- thai-modern-heritage — PENDING
- thai-pop-market — IN V2
- thai-retro-poster — PENDING

UI Lingo total: 105 — IN V2: 36, PENDING: 69.

## The Design Cards — 43 styles (https://www.thedesign.cards/)

Style URL: https://www.thedesign.cards/styles/<slug>

- modern-saas — PENDING
- linear-style — PENDING
- glassmorphism — PENDING
- bento-ui — PENDING
- stripe-style — PENDING
- liquid-glass — PENDING (UI Lingo version already IN V2)
- ai-native — PENDING
- swiss-clarity — PENDING
- vercel-style — IN V2
- neo-brutalism — PENDING
- aurora-gradient — PENDING
- editorial-minimal — PENDING
- apple-intelligence-ui — PENDING
- cyberpunk — PENDING (UI Lingo cyberpunk-ui already IN V2)
- notion-style — PENDING
- quiet-luxury — PENDING
- mesh-gradient — PENDING
- bold-minimalism — PENDING
- raycast-style — PENDING (UI Lingo raycast-com-like already IN V2)
- bauhaus — PENDING (UI Lingo bauhaus already IN V2)
- oled-minimal — PENDING
- framer-style — PENDING
- neon-terminal — PENDING
- glass-panels — PENDING
- editorial-serif — PENDING
- spatial-design — PENDING
- arc-browser-style — PENDING
- fashion-editorial — PENDING
- monospace-mono — PENDING
- immersive-ui — PENDING
- frutiger-aero — PENDING
- superhuman-style — PENDING
- soft-brutalism — PENDING
- dark-academia — PENDING
- grain-paper — IN V2
- clerk-style — PENDING
- y2k-chrome — PENDING
- vaporwave — PENDING
- claymorphism — PENDING (UI Lingo claymorphism already IN V2)
- memphis-pop — PENDING
- woven-linen — PENDING
- maximalism — PENDING
- skeuomorphism — PENDING

The Design Cards total: 43 — IN V2: 2, PENDING: 41.

Note: several styles exist on BOTH sites under different slugs (e.g.
claymorphism, bauhaus, vaporwave, glassmorphism). Each site's spec is
its own take — add the second one only if its when-to-use / tokens add
something the first one does not.

## Theme library — 50 styles (MIT, local skill copy)

Source: `~/workspace/custom-skills/hallmark/references/themes/`. All 50
imported into V2 on 2026-11-26 as full V2 themes (fresh words, source
credited "Reference: theme library (MIT), inspired by", photos copied WITH
attribution — the theme library is MIT, the one case where V2 copies photos).
Rules V2-753–V2-952 (4 per theme).

- almanac — IN V2
- arcade — IN V2
- atelier — IN V2
- bloom — IN V2
- blueprint — IN V2
- broadside — IN V2
- brutal — IN V2
- carnival — IN V2
- cobalt — IN V2
- console — IN V2
- coral — IN V2
- darkroom — IN V2
- dose — IN V2
- dusk — IN V2
- editorial — IN V2
- formwork — IN V2
- furrow — IN V2
- garden — IN V2
- grid — IN V2
- halftone — IN V2
- hedgerow — IN V2
- hum — IN V2
- ink — IN V2
- kiln — IN V2
- loom — IN V2
- lumen — IN V2
- manifesto — IN V2
- midnight — IN V2
- newsprint — IN V2
- overprint — IN V2
- pasteup — IN V2
- piste — IN V2
- refract — IN V2
- ribbon — IN V2
- rim — IN V2
- riso — IN V2
- solstice — IN V2
- specimen — IN V2
- spore — IN V2
- sport — IN V2
- squeeze — IN V2
- sticker — IN V2
- studio — IN V2
- terminal — IN V2
- terrazzo — IN V2
- ultraviolet — IN V2
- vantage — IN V2
- vellum — IN V2
- wayfind — IN V2
- werkstatt — IN V2

Theme-library total: 50 — IN V2: 50, PENDING: 0.

## Beyond these two sites (for later)

- Big design-system docs (full token specs, open licenses): Material
  Design (Google), Carbon (IBM), Polaris (Shopify), Spectrum (Adobe),
  Fluent (Microsoft), GOV.UK Design System. UI Lingo already covers
  some as styles (material-3-expressive, shopify-polaris, fluent-2,
  adobe-spectrum).
- Awwwards (awwwards.com) — real award-winning sites; reference only,
  no written specs. Good for "reference sites" per style.
- Mobbin (mobbin.com) — real app UI patterns (iOS/Android/web) with
  screenshots; good for mobile-first and component-level styles.
- The Component Gallery's 95 design systems (already in
  `references/component-patterns.md`) — their own docs are style
  sources too.

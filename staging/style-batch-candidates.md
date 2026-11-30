# Style-batch rule candidates (scratch — consolidate into detection-rules-v1.md once all 5 batches land)

## Batch C (cyberpunk, modern-dark-cinema, spatial-ui, bold-typography-poster, interactive-cursor, accessible-ethical, hero-centric) — DONE 02:56 IST

### Cyberpunk UI
- Rounded corners or pill buttons on a cyberpunk page = fail (chamfer-only, 0px radius).
- Glitch applied to body text, or animated constantly = fail (headlines/hover only, max 2–3px offset).
- Soft pastel gradient, frosted blur or grey drop shadow = fail (neon glows fine).
- Magenta and yellow fighting on the same element = warn.

### Modern Dark Cinema
- Saturated UI colour competing with the imagery = fail (one big image per view owns the colour).
- Flat pure #000 background with no ambient light = fail (room needs glow derived from the image).
- Rounded, bubbly type or big radii = warn.
- Smoked-glass panel opaque or heavily bordered = warn (near-black glass, .055 fill, .11 edge).

### Spatial UI (visionOS)
- Colourful gradient blobs as backdrop = fail (backdrop must be a real scene; that is Glassmorphism, not Spatial).
- Hard 1px outline around a window = fail (top specular rim instead).
- More than two stacked glass layers, or glass tinted with brand colour = fail.
- Hover that changes colour instead of a gentle gaze glow = warn.

### Bold Typography (Poster)
- Photos, illustrations or icon grids on a poster-type page = fail (type is the image, except ruled type-only grid or halftone dot fields).
- Rounded corners or soft shadows = fail.
- More than one giant headline per screen = fail.
- Yellow spent anywhere except tape labels and the primary action = warn.

### Interactive Cursor Design
- Hiding the click point (no precise dot inside the blob) = fail.
- Magnetic pull larger than ~10px = warn.
- Cursor effect running on touch devices = fail (use tap spotlights instead).
- Hover reveal with no keyboard focus equivalent = fail; content hidden behind hover on mobile = fail.

### Accessible & Ethical
- Body text under 18px or contrast under 7:1 = fail.
- Focus ring missing, thin, or colour-only = fail (needs 3px+ yellow block with a dark bar).
- Status conveyed by colour alone, or a link not underlined = fail.
- Pre-ticked consent box, countdown timer, confirm-shaming copy, or motion that starts by itself = fail.

### Hero-Centric Design
- More than one filled CTA in the hero, or a screenshot/form/carousel inside the hero = fail.
- White text on a bright image without a scrim = fail (scrim 35–70%).
- Long feature grids, pricing tables or FAQs following the hero = fail (keep 3–4 lean sections).
- Hero image over 250 KB or not served responsive/compressed = warn.

## Batch D (minimal-direct, storytelling-driven, trust-authority, social-proof-focused, comparative-analysis-dashboard, financial-dashboard, sales-intelligence-dashboard) — DONE 02:56 IST

### Minimal Direct
- Adding a feature grid, logo strip or testimonials below the fold = fail.
- More than one filled button on a screen = fail.
- Headline blown up to poster size, or any illustration / gradient / shadow used to fill the space = fail.
- Two sentences where one would do = warn.

### Storytelling-Driven
- Page opens with a feature grid or pricing table instead of one opening line = fail.
- Parallax gimmicks used for drama = fail.
- No genuine story (generic claims, no names/towns/years) dressed as a story page = fail.
- Hero button, nav button and final CTA saying different things = warn.

### Trust & Authority
- Gold used on a button, link, fill or FAQ icon = fail (gold is seals/rules/guarantees only).
- Gradient, glow, emoji or rotated element anywhere = fail.
- Fake award logo or invented credential = fail (plain verifiable statements only).
- More than one accent colour besides gold = warn.

### Social Proof-Focused
- Anonymous quote or stock-photo face on a testimonial = fail.
- Testimonials buried below pricing = fail.
- Star gold used anywhere except stars, rating bars and small star glyphs = warn.
- Product screenshot competing with the proof in the hero = warn.

### Comparative Analysis Dashboard
- Delta shown without saying what it is compared to = fail.
- Comparison period drawn in a different hue family instead of the same mark hatched/lighter = fail.
- Two different chart types compared, or more than two periods in one widget = fail.
- Two periods on different axes/scales = fail.

### Financial Dashboard
- Colour used for decoration (gradient, rainbow chart) = fail.
- Number not in tabular figures, not right-aligned, or negative not in parentheses = fail.
- Currency formats mixed, or sign dropped on a delta = fail.
- Corners rounded beyond 6px or cards floating on heavy shadows = warn.

### Sales Intelligence Dashboard
- Quota buried under generic KPI tiles = fail.
- More than ~8 reps ranked on one screen, or losers shown in red = fail.
- Second loud colour besides signal orange = fail (green only for attainment ≥ 100%).
- Stalled deal flagged by colour alone, without days-in-stage = warn.

## Batch E (heatmap-dashboard, user-behavior-analytics, gamified-playful, thai-pop-market, lanna-craft, grain-paper, vercel-style) — DONE 02:57 IST

### Heatmap Dashboard
- Rainbow or categorical colours in heat cells = fail (one sequential ramp only)
- Heatmap below the fold = fail (it is the hero)
- No low→high legend next to the grid = fail
- Darkest ramp stop used for body-text background without white text = fail

### User Behavior Analytics
- Funnel shown as decorative trapezoids without numbers = fail
- Drop-off between funnel steps not shown (no hatched ghost + % converted) = fail
- Rainbow palette for retention intensity = fail
- Cohorts averaged away instead of kept as a triangle = fail

### Gamified Playful
- Button or card without the solid 4px darker bottom edge = fail
- Blurry soft shadow or gradient on a button = fail
- Progress or rewards hidden behind a menu = fail
- A colour outside the six game colours (pink, teal, pastel) = fail

### Thai Pop Market
- Muted, pastel or earthy palette on a market style = fail
- Long paragraphs set in the marker script = fail
- Hard black offset shadows (stickers need a white die-cut edge + soft lift) = fail
- Temple or elephant clip-art = fail

### Lanna Craft
- Gold leaf, temple arches or Prajam Yam in a Lanna page = fail (that is Thai Modern Heritage)
- Large areas of lozenge pattern at full contrast = fail (it vibrates)
- Pure white, glossy gradient or soft blurred shadow = fail
- Body text set in a script or decorative display face = fail

### Grain Paper
- More than one accent colour = fail (a single accent does the work of five)
- Card borders heavier than a hairline = fail (texture carries the surface)
- Gradient, glow or second accent added for decoration = fail
- More than one type family = fail

### Vercel Style
- Colour used anywhere except for state = fail
- Decorative gradient, glow or second accent = fail
- Border heavier than 1px white at 12–15% or radius outside 6–8px = warn
- Code not set in mono = warn

## Batch A (claymorphism, dimensional-layering, neumorphism, tactile-digital-deformable-ui, acid-graphics, bauhaus, anti-polish-raw-aesthetic) — DONE 02:57 IST

### Claymorphism
- Thin outline or hairline border on a clay surface = fail (clay needs inner shadows, not outlines)
- Grey or black drop shadow on clay = fail (shadows must be tinted with the primary colour)
- Thin or condensed type paired with clay = fail
- Multi-line body text on a saturated fill = fail (paragraphs belong on pale pastels)

### Dimensional Layering
- Every element given a stack/sheets = fail (flat rows keep hierarchy readable)
- Blur or transparency used for depth = fail (depth comes from shadow and offset only)
- Mixed shadow directions = fail (light always from the top, except small solid tiles 4px 4px 0)
- Text-heavy card or form field tilted on hover = fail

### Neumorphism
- Border or contrasting card fill added = fail (that is a different style, not neumorphism)
- Black shadow or mixed light directions = fail
- Critical state shown by shadow alone with no accent text/icon = fail
- More than two depth levels nested = fail

### Tactile Digital / Deformable UI
- Flat, matte fill on a control = fail (everything must catch light)
- Layout property animated instead of transform = fail (deform with transform only)
- Idle wobble on more than 2 decorative elements = fail (wobble only the hovered element)
- Pastel, low-saturation colour used = fail (that reads as claymorphism, not tactile digital)

### Acid Graphics
- Pastel or rainbow palette = fail
- Sunset horizon grid added = fail (that is retro-futurism/vaporwave, not acid)
- Panels blurred into glass = fail
- Chrome gradient used on body text = fail (display sizes only)

### Bauhaus
- Any gradient, blur or soft shadow = fail
- Rounded rectangle corner (anything between 0px and 50% circle) = fail
- Pastel or secondary colour (purple/green) used as a brand colour = fail
- Humanist or serif headline font = fail (geometric sans only)

### Anti-Polish / Raw Aesthetic
- Smooth gradient, glass, glow or smooth 3D = fail (only the vignette/halftone print textures are allowed)
- Paragraphs set in the marker display font = fail
- Every element taped and rotated = fail (leave calm scraps)
- Bright brand colour used = fail (palette is toner black, paper, kraft, highlighter yellow, red only)

## Batch B (dopamine-design, memphis-design, kinetic-brutalism, gen-z-chaos-maximalism, neubrutalism, vibrant-block-based, chromatic-aberration-rgb-split) — DONE 02:57 IST

### Dopamine Design
- Muted pastels used where the style demands full saturation = fail
- Pure black text or grey UI chrome on the cream ground = fail
- Black outlines or hard offset shadows on colour blocks = fail
- Continuous animation running behind reading text = fail

### Memphis Design
- Smooth gradient, blur or realistic soft shadow anywhere = fail
- Body text placed over the squiggle/confetti pattern = fail
- Saturated neon instead of candy pastel + black = fail
- Rounded card corners (roundness belongs to circles and pills only) = warn

### Kinetic Brutalism
- Any rounded corner, soft shadow or gradient = fail
- Eased/springy/bouncy motion instead of linear or stepped = fail
- Acid #D9FF00 used as text on a light background = fail
- Motion with no prefers-reduced-motion fallback = fail

### Gen Z Chaos / Maximalism
- Tilted text inputs, tables or long paragraphs = fail
- Anything moving besides the two marquees and hover/press feedback = fail
- Muted or pastel palette instead of acid lime / hot pink / electric blue leading = fail
- Grid dropped entirely so the chaos has no structure = warn

### Neubrutalism
- Any gradient, blur or soft drop shadow = fail
- Thin hairline border instead of 2–4px black = fail
- Card radius beyond 18px (except pills and avatars) = fail
- Press animating the colour instead of the shadow = warn

### Vibrant & Block-based
- Two adjacent sections in the same colour, or two non-ink dark bands touching = fail
- Text placed directly over a giant shape = fail
- Any outline or shadow used for separation = fail
- Headline shrunk or stretched edge to edge (hero capped at 13ch) = warn

### Chromatic Aberration / RGB Split
- RGB split applied to body text = fail
- Soft neon glow or blur on the ghosts (they must be hard-edged) = fail
- Glitch/flash running continuously or faster than 3 times a second = fail
- Any colour on the page beyond the monochrome base and the red/cyan ghosts = fail

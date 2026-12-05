# Animated background library — extraction for V2

Source: the animated background library (see SOURCES.md §5), clone at
`~/workspace/tools/skill-repos/react-bits`, HEAD `a30a9da` ("Ship the
encrypted Advent vault"), clean tree. 9,778 files on disk. It is a
component library, NOT a skill — no SkillSpector scan, no install as a
skill. Catalogue built from `public/llms.txt` (734 lines) plus directory
listings of `src/content/`, `src/tailwind/`, `src/ts-default/` and
`src/ts-tailwind/` (all four variant trees mirror each other exactly).
No component source was read in full; spot checks only (listed below).

## License

MIT + Commons Clause License Condition v1.0, Copyright (c) 2026 David
Haz. File is named `LICENSE.md`, not `LICENSE`.

- Free for personal and commercial use as part of an application,
  website, or product. The copyright notice and permission notice must
  be included in all copies or substantial portions.
- Commons Clause restriction: you may NOT sell, sublicense, or
  redistribute the components themselves — alone, in a bundle, or as a
  ported version.
- The same restriction covers the React Bits tools (Background Studio,
  Texture Lab, Shape Magic, Center Stage, Sound Lab and later tools)
  and the sound library: you may not sell, sublicense, redistribute,
  or offer them (or a substantially similar copy) as a hosted service.
- What you make with the tools is yours, including in paid products.
  You may NOT sell or redistribute the exports on their own (sound,
  texture, background, or template pack).
- Some Texture Lab effects and Shape Magic materials are adapted from
  Paper Shaders (Apache 2.0) and Shaders.com by Shader Effects Inc.
  (MIT); third-party notices live in `src/tools/texture-lab/
  THIRD_PARTY_NOTICES.md` and `src/tools/shape-magic/
  THIRD_PARTY_NOTICES.md`.

V2 consequence: rules + references + install commands only, same as
every other source. No component code is vendored into V2, which is
exactly what the licence allows (use as part of a product, never
redistribute the components themselves).

## Install commands (per component, on demand only)

Four flavours per component: JS or TS, CSS or Tailwind. Suffix picks
the flavour: `<Component>-JS-CSS`, `-JS-TW`, `-TS-CSS`, `-TS-TW`.

```bash
npx shadcn@latest add @react-bits/<Component>-TS-TW
npx shadcn@latest add https://reactbits.dev/r/<Component>-TS-TW
npx jsrepo@latest add https://reactbits.dev/r/<Component>-TS-TW
```

Registry entry for `components.json`:

```json
{ "registries": { "@react-bits": "https://reactbits.dev/r/{name}.json" } }
```

MCP (shadcn MCP server): `npx shadcn@latest mcp init --client claude`.
Manual copy is also supported from each component's Code tab. Per
component dependencies vary (gsap, motion, three, ogl are the common
ones) — llms.txt says to always check and install a component's
dependencies before using it. Nothing is installed now; install happens
only when a project actually needs the component.

Official ports for other frameworks (out of scope for V2, noted only):
Vue Bits (vue-bits.dev), Svelte Bits (sveltebits.xyz), Solid Bits
(solid-bits.dev).

## Colours

No fixed palette is stated anywhere in the source. Components take
colour props per use. Recorded as TBD — no palette taken, nothing
guessed.

## Counts

| Category | In llms.txt | On disk (`src/content/`) | Note |
| --- | ---: | ---: | --- |
| Text Animations | 33 | 33 | matches |
| Animations | 38 | 39 | + `NeonLogo`, not in llms.txt |
| Components | 48 | 48 | matches |
| Micro | 34 | 35 | + `FlyingButton`, not in llms.txt |
| Backgrounds | 64 | 66 | + `EvilEye`, `NeonGlyphs`, not in llms.txt |
| **Total free** | **217** | **221** | **4 components newer than llms.txt** |

The README table (33 + 38 + 48 + 34 + 63 = 216, "215+ free") is stale
against both llms.txt (217) and disk (221). Each of the 221 components
ships in 4 variants, so the registry holds 221 x 4 = 884 component
items, plus SoundEngine and the sound items. All four variant trees
mirror the same 39/66/48/35/33 split.

The paid React Bits Pro catalogue (255 components, 400 blocks, 300 app
UI blocks, 18 templates, 35 agent skills, per llms.txt) is NOT free and
is excluded from this extraction entirely.

## Catalogue

One line per component, taken from llms.txt. "Motion" = moves on its
own or answers the pointer/scroll; "Behavior" = a working UI control
with state; "Decoration" = visual surface only. V2 relevance: motion
items feed Part G/G2/G3, behavior items feed Part N (and Part Q for
the AI-chat micro items), decoration feeds Part M/Part L at most.

### Text Animations (33) — all motion

- `ASCIIText` — Waving ASCII text that tilts toward the pointer, scrambles on hover, ripples on click. Motion.
- `BlurText` — Text starts blurred, then resolves crisp; soft-focus reveal. Motion.
- `CircularText` — Characters laid around a circle, optional rotation. Motion.
- `CountUp` — Animated number counter with formatting and decimals. Motion.
- `CurvedLoop` — Looping text flowing along a draggable curve. Motion.
- `DecryptedText` — Hacker-style decryption cycling random glyphs until the real text lands. Motion.
- `DepthText` — Layered extruded type with parallax against the pointer. Motion.
- `EchoText` — Ghosted copies trail behind the text, then settle into one word. Motion.
- `FallingText` — Text breaks apart, tumbles into a pile you can drag, throw and swipe, then flies back. Motion.
- `FoldText` — Lines unfold into place like creased paper opening flat. Motion.
- `FuzzyText` — Vibrating fuzzy text with controllable hover intensity. Motion.
- `GlitchText` — RGB split and distortion glitch with jitter. Motion.
- `GradientText` — Living gradients inside text: sliding sweep, drifting mesh, swinging conic fan. Motion.
- `MaskedHeading` — Headline with a drifting colour mesh or image showing through, revealed word by word. Motion.
- `ParticleText` — Text assembles from drifting particles that scatter and reform on demand. Motion.
- `RotatingText` — Cycles through phrases with 3D rotate/flip transitions. Motion.
- `ScrambledText` — Cursor position distorts the text. Motion.
- `ScrollFloat` — Text floats / parallax-shifts on scroll. Motion.
- `ScrollReveal` — Text unblurs and reveals on scroll. Motion.
- `ScrollVelocity` — Marquee whose speed and distortion scale with scroll velocity. Motion.
- `ShinyText` — A sheen of light sweeping across text, soft bands to chrome. Motion.
- `Shuffle` — Characters shuffle before settling on the reveal. Motion.
- `SplitFlapText` — Mechanical split-flap departure board clacking through phrases. Motion.
- `SplitText` — Splits text into characters/words for staggered entrance. Motion.
- `StrokeText` — Outlined letterforms draw themselves on, then flood with fill. Motion.
- `TechText` — Wordmark whose letters turn into dashed vector paths under the cursor. Motion.
- `TextCursor` — Text or emoji trailing the cursor as stamped copies, a chain, or a ribbon. Motion.
- `TextLoop` — Seamless text marquee flowing along curved SVG paths. Motion.
- `TextPressure` — Characters scale/warp with pointer pressure zone. Motion.
- `TextType` — Typewriter with blinking cursor and adjustable typing cadence. Motion.
- `TrueFocus` — Dynamic blur/clarity sweeping across a series of words. Motion.
- `VariableProximity` — Letter styling changes continuously with pointer distance. Motion.
- `WarpText` — WebGL warp bending and refracting text around the pointer. Motion.

### Animations (38 + NeonLogo) — all motion

- `AnimatedContent` — Scroll-reveal wrapper: slides, blur, 3D tilts, soft wipes, staggered children. Motion.
- `BlobCursor` — Liquid-metal blob cursor that stretches, sloshes, bursts into droplets (chrome, jelly, pearl, ink). Motion.
- `ClickSpark` — Bursts of sparks at every click (dashes, comets, dots, stars), can spill around buttons. Motion.
- `Crosshair` — Crosshair cursor with live coordinates that locks onto links and buttons and measures them. Motion.
- `CrystalizedBall` — Glass ball with crackling electric rim and glowing dust swirling with the cursor. Motion.
- `Cubes` — Grid of outlined 3D cubes turning to face the cursor, spinning when swept, rippling on click. Motion.
- `CursorGrid` — Grid whose cells light up and fade behind the cursor, with click pulses. Motion.
- `DitherVeil` — 1-bit dithered photo the cursor burns through to full colour, knitting back cell by cell. Motion.
- `ElasticMesh` — Text or logo turned into a puffy inflated shape you can press, poke and stretch like jelly. Motion.
- `ElectricBorder` — Crackling strands of current around any element, surging near the cursor. Motion.
- `ElectricLogo` — Logo as a living lightning outline, arcs leaping off its edges. Motion.
- `FadeContent` — Scroll fade-in wrapper: plain, out-of-focus, washed-out grey, grain, mist, pixel blocks. Motion.
- `GhostCursor` — Ghost of glowing smoke floating after the cursor. Motion.
- `GlareHover` — Glossy light streak sweeping across any element in the cursor's direction. Motion.
- `GlowCursor` — Light pouring from the cursor, drifting and cooling as it fades. Motion.
- `GradualBlur` — Progressive edge blur for headers, footers, captions and carousels, optional fade to colour. Motion.
- `HalftoneReveal` — Halftone print whose dots swell into the real photo under the cursor. Motion.
- `ImageTrail` — Cursor-based image trail, several built-in variants. Motion.
- `LaserFlow` — Beam of light splashing onto content and pouring over corners. Motion.
- `LogoLoop` — Continuously looping logo marquee, seamless repeat, hover pause. Motion.
- `Magnet` — Elements ease magnetically toward the cursor, then settle back on a spring. Motion.
- `MetaBalls` — Liquid metaballs merging, stretching and pinching apart, cursor blob pushing through. Motion.
- `MetallicPaint` — Liquid chrome flowing over a logo or text (Paper Liquid Metal shader). Motion.
- `NeonLogo` — On disk only, no llms.txt description; not catalogued beyond its name. Motion (presumed, unverified).
- `Noise` — Film grain overlay, fine 35mm grain to dust, paper and TV static. Decoration.
- `OrbitImages` — SVG-path orbiting images effect. Motion.
- `PixelSwap` — New content builds in pixel by pixel in a springy wave from the cursor entry point. Motion.
- `PixelTrail` — Glossy pixels melting into a fluid goo trail behind the cursor. Motion.
- `PixelTransition` — Retro pixel dissolve covering a card, swapping content underneath, clearing again. Motion.
- `Ribbons` — Springy ribbons trailing the cursor (lens, comet, shapes, optional wave). Motion.
- `RippleDistortion` — Pointer-driven water displacement warping content, decaying wake. Motion.
- `ScrollExpand` — Rounded media frame growing to full bleed as it scrolls through the viewport. Motion.
- `ShapeBlur` — Logo or shape drifting out of focus under the pointer like a camera lens. Motion.
- `SplashCursor` — Fluid simulation trailing the cursor in swirling ink, splash on click. Motion.
- `StarBorder` — Twinkling star travelling the exact outline of a button, pill or card. Motion.
- `StickerPeel` — Die-cut sticker peelable at any edge, draggable, throwable, swinging (gloss, matte, holographic). Motion.
- `Strands` — Spectral strands twisting inside a frosted glass orb, swelling where they meet. Motion.
- `SwarmCursor` — Liquid swarm of particles flowing after the cursor, curling into eddies around hovered buttons. Motion.
- `TargetCursor` — Reticle cursor whose corner brackets snap around targets, matching their shape. Motion.

### Components (48) — mixed motion and behavior

- `AccordionGallery` — Panels expand on hover or focus, parallax imagery and captions. Behavior + motion.
- `AnimatedList` — Scrolling list whose rows spring into view, gliding selection, arrow keys. Behavior + motion.
- `BorderGlow` — Glowing mesh-gradient border following cursor direction, intensifying near edges. Motion.
- `BounceCards` — Fan of photo cards bouncing in, spreading apart, straightening the hovered one. Motion.
- `BubbleMenu` — Floating circular expanding menu, staggered item reveal. Behavior + motion.
- `CardNav` — Nav bar springing open into a row of cards, each with its own links. Behavior + motion.
- `CardSwap` — 3D stack of cards sending the front card to the back on a timer or a fling. Behavior + motion.
- `Carousel` — Swipeable cards for tours, stories and galleries; five transitions, autoplay timer. Behavior + motion.
- `ChromaGrid` — Grid of greyscale photo cards where a spotlight follows the cursor and brings back colour. Motion.
- `CircularCarousel` — 3D ring of images, bendable cards, momentum drag, snapping, click to focus. Behavior + motion.
- `CircularGallery` — Curved image gallery: drag, scroll or tab through, cards opening to the full image. Behavior + motion.
- `Counter` — Odometer-style number, digits rolling to every new value, currency, separators, locales. Motion.
- `CurvedInput` — Arc-bent input bar with text, caret and submit button all following the curve. Behavior.
- `DecayCard` — Image card tearing and melting as the pointer moves, then pulling itself back together. Motion.
- `DepthCarousel` — Cards receding into depth on a 3D rail, drag, keyboard, auto-advance. Behavior + motion.
- `Dock` — macOS-style dock: smooth magnification, launch bounce, badges, context menus. Behavior + motion.
- `DomeGallery` — Immersive 3D dome gallery projecting images on a hemispheric surface. Motion.
- `DriftWall` — Endless perspective wall of tiles drifting past, lifting on hover. Motion.
- `ElasticSlider` — Slider growing under the cursor, stretching like rubber past either end, springing back. Behavior + motion.
- `FlexCarousel` — Infinite image row flowing through invisible liquid glass at its edges. Motion.
- `FlowingMenu` — Full-height menu with a liquid band gliding between rows, scrolling marquee per item. Behavior + motion.
- `FluidGlass` — 3D glass object refracting headline, image or video, following the cursor, melting between shapes. Motion.
- `FlyingPosters` — 3D posters twisting and flipping as you scroll or drag through an endless column. Motion.
- `Folder` — Folder dropping its flap open or swinging open like a book, pages you can pick. Behavior + motion.
- `GlassIcons` — Liquid glass icons bending the colour behind them (app grids, docks, social links). Motion.
- `GlassSurface` — Apple-style liquid glass bending what is behind it, rounded panel or any logo shape. Motion.
- `GooeyNav` — Nav bar whose active pill breaks into goo flowing over to the picked item. Behavior + motion.
- `HoloCard` — Collectible trading card with holographic foil and glitter sparkling as it tilts. Motion.
- `InfiniteMenu` — Draggable sphere of image tiles snapping the nearest one forward with its title. Behavior + motion.
- `InfiniteSpiral` — Endlessly looping 3D helix of images, adjustable motion, depth, spacing. Motion.
- `Lanyard` — Swinging 3D badge on a stretchy woven band; drag, throw, click to flip. Behavior + motion.
- `LineSidebar` — Static list navigation with a cursor-proximity effect shifting and highlighting nearby items. Behavior + motion.
- `MagicBento` — Bento grid of feature cards with live artwork, edge light following the cursor, click wave. Behavior + motion.
- `Masonry` — Masonry gallery springing into place, reflowing on resize, images opening in a lightbox. Behavior + motion.
- `ModelViewer` — Product-style 3D model viewer framing itself, floating over a soft shadow. Behavior + motion.
- `MorphSlider` — WebGL slider melting between images with a displacement transition. Behavior + motion.
- `OptionWheel` — Curved option picker spinning with scroll, drag or arrow keys, items tilting away. Behavior + motion.
- `PillNav` — Pill nav bar where a fill rises through each link as its label rolls over, sliding active dot. Behavior + motion.
- `PixelCard` — Card filling with twinkling pixels on hover, rippling from the centre or the cursor. Motion.
- `ProfileCard` — Framed profile card tilting toward the cursor, holographic foil through a tiled pattern. Motion.
- `ReflectiveCard` — Metal ID card reflecting the user's camera or a looping video, catching light as it tilts. Behavior + motion.
- `ScrollStack` — Cards pinning and stacking as you scroll, settling into a dimmed deck, jitter-free. Motion.
- `SpecularButton` — Glass button whose edge catches the light, highlight gliding toward the cursor. Behavior + motion.
- `SpotlightCard` — Card lit by a soft spotlight following the pointer, catching its edge and reaching nearby cards. Motion.
- `Stack` — Pile of cards you can drag, flick or click through, thrown cards tucking underneath. Behavior + motion.
- `StaggeredMenu` — Menu with staggered item animations and smooth open/close transitions. Behavior + motion.
- `Stepper` — Multi-step flow with a gliding step indicator, spring transitions, horizontal or vertical layouts. Behavior + motion. (Note: this is a flow stepper, NOT the numeric +/- stepper V2-733–V2-735 covers.)
- `TiltedCard` — 3D card tilting toward the cursor, glare, soft shadow, floating layers, flip side. Motion.

### Micro (34 + FlyingButton) — mostly behavior, small and satisfying

- `BellToggle` — Pill toggle where a press rings the bell, crossfades the label, unfurls the pill. Behavior + motion.
- `BranchedMenu` — Collapsible menu branching each section from a trunk, tracing a line to the pick. Behavior + motion.
- `CallChip` — Tool-call chip whose fill wipes across as a live timer ticks, ending green or shaking red. Behavior + motion.
- `CodeSlots` — One-time code input whose digits spring into their slots, with paste and SMS autofill. Behavior + motion.
- `CometDial` — Tick-ring dial flicked by angle, comet streaking behind the lit head. Behavior + motion.
- `DodgeField` — Wrapper making any child dodge the pointer until it relents and glides home. Behavior + motion.
- `FlipCard` — Two-faced card flipping in 3D on click, drag or flick, settling on a spring. Behavior + motion.
- `FlyingButton` — On disk only, no llms.txt description; not catalogued beyond its name. Behavior (presumed, unverified).
- `FolderFloat` — Folder whose notes spring out into a floating cloud when it opens on hover or press. Behavior + motion.
- `FuseButton` — Action button whose done state carries an undo on a burning fuse. Behavior + motion.
- `GlideSelect` — Select chip whose menu pops from its corner, highlight gliding between rows. Behavior + motion.
- `HoldButton` — Hold-to-confirm button whose liquid fill rises while pressed, snapping back if you let go. Behavior + motion.
- `JellyRadio` — Radio group of chips where the chosen one swells and barges its neighbours outward. Behavior + motion.
- `LatticeLoader` — Agent status row with a lattice of cells brightening in a wave beside a live stopwatch. Behavior + motion.
- `PaperCrumple` — Image crumpling into a textured 3D sheet while held and dragged. Motion.
- `PeekRating` — Star rating lifting a wave of stars up to the pointer, committing with a pop on click. Behavior + motion.
- `PromptBar` — Chat composer with @ sources, / commands, model picker, dictation and attachments. Behavior.
- `PulseHeart` — Like button contracting to a dot, flipping colour, pulsing back as the count ticks over. Behavior + motion.
- `RefineFrame` — Media frame stepping an image through generation stages without any layout shift. Behavior.
- `RubberSegment` — Segmented control whose rubber thumb stretches across the gap and squashes into place. Behavior + motion.
- `ScrubField` — Number chip dragged to scrub, rubber-band limits, click to type. Behavior + motion.
- `Shredder` — List with a paper shredder at the bottom cutting dragged rows into curling strips. Behavior + motion.
- `SlideCommit` — Slide-to-confirm handle spinning while the action runs, unfurling into a done pill. Behavior + motion.
- `SlingButton` — Send button pulled back like a slingshot and released to fire. Behavior + motion.
- `SloshGauge` — Tank gauge whose liquid chases the value, tilts as it moves, splashes when it fills. Behavior + motion.
- `SpringCheck` — Checkbox row where one spring fills the box, draws the tick, strikes through the label. Behavior + motion.
- `SquishSwitch` — Switch whose thumb stretches with speed and squashes against the end when flicked. Behavior + motion.
- `StatusMark` — Agent task status glyph morphing from an idle ring to a progress arc, then a check. Behavior + motion.
- `SwipeRow` — List row swiping open to reveal actions, deleting on a full swipe. Behavior + motion.
- `SwipeToast` — Toast swiping down to dismiss, burning a thin fuse for its remaining time. Behavior + motion.
- `TearTicket` — Ticket whose perforated stub tears off by hand, fibre by fibre, dropping away. Motion.
- `ThoughtLine` — Reasoning trace header with a live clock folding its steps into one line when done. Behavior + motion.
- `VoicePill` — Mic button swelling into a capsule of live equalizer bars and a timer while recording. Behavior + motion.
- `WakeSlider` — Thumbless range slider of thin bars where drag speed raises a wake behind the handle. Behavior + motion.
- `WarmTooltip` — Tooltip group where the first label waits, then its siblings open instantly while warm. Behavior + motion.

### Backgrounds (64 + EvilEye, NeonGlyphs) — all decoration/motion, whole-section surfaces

- `AcidSquares` — Rolling field of glossy squares rippling under two drifting coloured lights.
- `AeroShards` — Silk ribbons of thick glass shards streaming on layered depths among survey markers.
- `Antigravity` — Particles lifting into a glowing ring around the cursor, bursting outward on click.
- `Aurora` — Soft, calm aurora flowing across the top of the page, drifting toward the cursor.
- `Balatro` — Swirling Balatro paint shader, crisp pixels, cursor stirring the paint, click whirlpools.
- `Ballpit` — Soft-lit pit of physics balls you can shove, grab, throw and blast apart.
- `Beams` — Glossy ribbons rippling in the dark, catching light that follows the cursor.
- `ColorBends` — Vibrant colour bends with smooth flowing animation.
- `CRTWarp` — Blocky plasma glowing on a curved CRT, scanlines, phosphor mask, afterglow, power-on intro.
- `DarkVeil` — Silky veil of light drifting in the dark, bending around the cursor.
- `Dither` — Retro dithered waves (Bayer, halftone, line, noise patterns), palettes, cursor trails.
- `DotField` — Gradient dot field seen through a lens following the cursor (magnify, pinch, swirl).
- `DotGrid` — Springy dot grid the cursor flicks and drags through like jelly, click shockwaves.
- `EvilEye` — On disk only, no llms.txt description; not catalogued beyond its name.
- `FaultyTerminal` — Flickering CRT terminal of glowing glyphs, phosphor trails, glitches on click.
- `Ferrofluid` — Glossy sea of magnetic fluid, swells of spikes rolling in, cursor raising a crown.
- `FloatingLines` — Ribbons of fine glowing lines drifting in waves, parting around the cursor, curling on click.
- `FluxLines` — Glowing flux lines tracing a churning magnetic fluid; cursor magnet reveals and curls them.
- `Galaxy` — Endless flight through a twinkling starfield with warp jumps, cursor repulsion, star palettes.
- `GhostFibers` — Layered ribbons of fine glowing fibres twisting, folding, drifting through soft depth of field.
- `GradientASCII` — Soft gradient glows drawn in ASCII characters scrambling under the cursor.
- `GradientBlinds` — Satin gradient blinds lit by a spotlight following the cursor, swaying toward the light.
- `GradientWaves` — Lit satin waves rolling in from a hazy horizon, light following the cursor, swelling on click.
- `Grainient` — Flowing grainy gradients you can stir with the cursor.
- `GridDistortion` — Image background breaking into a grid of blocks under the cursor, settling back.
- `GridMotion` — Tilted wall of drifting tiles sliding with the pointer, lighting up where it rests.
- `GridScan` — 3D grid room swept by a scanning light following the view.
- `HoloMosaic` — Holographic tiles splitting light into sweeping colour, glitter, flip-in intro, click waves.
- `Hyperspeed` — Night highway of glowing light trails on a winding road warping into hyperspace while held.
- `Iridescence` — Liquid iridescent surface with shifting folds you can stir with the cursor.
- `LetterGlitch` — Calm field of letters flickering, scrambling and glitching in colour, stirred by the cursor, torn by clicks.
- `Lightfall` — Streaks of light falling down a curved tunnel, bending around the cursor, stretching into warp trails on hold.
- `Lightning` — Crackling, branching lightning bending toward the cursor, striking wherever you click.
- `LightPillar` — Swirling pillar of light igniting on load, leaning toward the cursor, surging on click.
- `LightRays` — Volumetric light rays from any edge, source glow and haze; cursor steers the beam, casts a shadow.
- `LightTunnel` — Swirling fibre-optic tunnel, comets of light racing into depth, steered by the cursor.
- `LineWaves` — Fine lines flowing in silky waves while a band of light drifts through them.
- `LiquidChrome` — Soft ribbons of liquid chrome swirling through a dark pool, rippling under the cursor.
- `LiquidEther` — Glowing liquid swirling under the cursor, coloured by how fast it flows.
- `MagicRings` — Glowing rings pulsing outward in a wave, swelling toward the cursor, flaring on click.
- `MagnetLines` — Field of magnetic lines swinging toward the cursor, rippling outward, spinning on click.
- `MicroSlats` — Wall of tiny slats becoming a rolling sea in perspective, glinting crests.
- `MoltenMetal` — Swirling caustic filaments with white-hot cores heating up under the cursor, flaring on click.
- `NeonGlyphs` — On disk only, no llms.txt description; not catalogued beyond its name.
- `Orb` — Glowing ring of swirling colour breathing, trailing an orbiting light, reaching toward the cursor.
- `Particles` — Drifting 3D field of particles with glow, twinkle, constellation lines, cursor interaction.
- `PatternWaves` — Lit halftone surface of dots, lines or glyphs moving like draped silk.
- `PixelBlast` — Dithered pixel clouds drifting, shimmering, lighting up under the cursor, ripples, shapes, perspective floor.
- `PixelSnow` — Pixel-art snowflakes drifting down in layers of depth, brushed aside by the cursor.
- `Plasma` — Folds of satin light twisting slowly through the dark, turning to follow the cursor.
- `PlasmaWave` — Two ribbons of plasma curling through each other, soft glow, white-hot cores.
- `Prism` — Rotating prism of glowing spectral light, configurable shape, colours, motion.
- `PrismaticBurst` — Burst of prismatic light rays leaning toward the cursor, wave of light outward on click.
- `Radar` — Radar scope whose sweep leaves a phosphor afterglow and picks up moving contacts.
- `RippleGrid` — Crisp grid rippling like water, bending and lighting up as waves pass through.
- `Scanner` — Glowing interference lines swept by a scan beam, CRT finish, cursor lensing, click pings.
- `ShapeGrid` — Drifting grid of shapes lighting up under the cursor, perspective tilt, rainbow trails.
- `ShapeWaves` — Field of triangles, circles and squares brightening and growing along rolling waves.
- `SideRays` — Shafts of light fanning in from a corner or side, shimmering slowly, leaning toward the cursor.
- `Silk` — Flowing satin folds with glossy highlights turning toward the cursor, rippling on click.
- `SlicedWaves` — Waves of coloured light sliced into glowing bars, seen in depth, focus following the cursor.
- `SoftAurora` — Soft aurora borealis shader with 3D Perlin noise and cosine gradient palettes.
- `Threads` — Flowing threads fraying apart and parting around the cursor, fine silk to contour lines.
- `Topography` — 3D landscape drawn in glowing contour lines rising under the cursor, light pulses on click.
- `Waves` — Dense flowing lines swaying like silk, bending around the cursor, springing back.
- `WebThreads` — Glowing threads woven through luminous pinch points lighting up under the cursor, carrying light on click.

## Motion recipes found (spot-checked in source, not a full audit)

These are the patterns V2 already covers — recorded here as the
reference implementation behind the covering rule, not as new rules.
Full duplicate list with covering IDs is in
`react-bits-rules-candidates.md`.

- **Reduced motion, JS path** (`AnimatedContent.jsx`, `SplitText.jsx`):
  `window.matchMedia?.('(prefers-reduced-motion: reduce)').matches` is
  read up front; when it matches, the component renders its final state
  immediately and still fires its completion callback (`onComplete`).
  Nothing is left hidden waiting for an animation that will never run.
- **Reduced motion, CSS path** (`LogoLoop.css`): `@media
  (prefers-reduced-motion: reduce) { ... transition: none; }`.
- **Reduced motion, WebGL path** (`Aurora.jsx`): the reduce flag zeroes
  the motion uniform (`motion = reduce ? 0 : 1`), skips the intro,
  forces the reveal to complete, and disables pointer interaction — one
  static frame instead of a loop. `Particles.jsx` reads the same flag.
  The flag appears in 403 files across `src/content/` + `src/tailwind/`
  (same count in the TS trees), so the check is pervasive, not a
  one-off. Spot-checked 6 components; a full 221-component audit was
  not done.
- **Marquee pause** (`LogoLoop.jsx`): speed drops to 0 on focus, and on
  hover when a hover value is set; reduced motion also forces speed 0.
- **Rotating text access** (`RotatingText.jsx`): the animated characters
  carry `aria-hidden="true"` while a screen-reader-only span holds the
  current phrase (`texts[activeIndex]`) — one phrase, heard once.
- **Code input** (`CodeSlots.jsx`): paste handler spreads a pasted code
  across slots, `autoComplete="one-time-code"`, `inputMode="numeric"`,
  per-slot `aria-label`, Backspace/Delete move between slots.
- **Cursor overlays** (`BlobCursor.css`, `GhostCursor.css`,
  `SplashCursor.css`): the overlay layer is `pointer-events: none` —
  decoration never intercepts clicks.
- **Carousel defaults** (`Carousel.jsx`): autoplay is off by default
  (`autoplay = false`), `pauseOnHover = false` by default, minimum
  autoplay delay 600ms.
- **Camera** (`ReflectiveCard.jsx`): the camera runs only when the
  `webcam` prop is set; a missing `getUserMedia` and a denied request
  both report through an error callback; tracks are stopped and the
  source cleared on unmount. The looping video path also refuses to
  autoplay under reduced motion.
- **Voice** (`VoicePill.jsx`): recording shows a live timer, stops
  itself on window blur and when the document hides, and reports the
  recorded duration on stop.
- **Undo fuse** (`FuseButton.jsx`): undo window defaults to 4000ms with
  a visible burning fuse, `undoLabel = 'Undo'`, `onUndo` / `onFuseEnd`
  callbacks. `SwipeToast.jsx`: 4000ms default duration, fuse burning
  linearly, dismissible.
- **Tooltip warmth** (`WarmTooltip.jsx`): first tooltip waits
  (`delay = 400` default); once one has shown, the group stays warm for
  `warmWindow = 300`ms after closing and siblings open at once.
- **Staged media** (`RefineFrame.jsx`): fixed `aspectRatio` (default
  `4 / 3`) and width, so the frame keeps one size through every
  generation stage — no layout shift.
- **Install shape** (jsrepo config + README): components are copied
  one at a time into the project that needs them — the shape V2-992
  asks for (a runtime earns its weight only when several surfaces use
  it; one effect ships as plain CSS or a single copied component).

## Which components map to which V2 rules

- Reduced-motion fallback → V2-166 (recipe above is the reference).
- Transition/layout animation, durations, easing, stagger, springs →
  V2-160, V2-163, V2-165, V2-957, V2-959, V2-962, V2-972, V2-982.
- Looping motion, shimmer, parallax, text effects → V2-162, V2-175,
  V2-976, V2-1002.
- Hover signals, spotlights, tilt, glow → V2-164, V2-964, V2-978,
  V2-1001, V2-1003, V2-1005, V2-1007.
- Marquees and loops, pause, duplication → V2-977, V2-1004.
- Animated numbers → V2-979. Rotating text access → new candidate
  (V2-977 covers marquees only).
- Autoplay carousels → V2-167, V2-624–V2-626.
- Hold/slide-to-confirm → V2-1000. Typing effects → V2-999.
- Custom cursors, dock, draggables, scroll traps → V2-980, V2-981,
  V2-984, V2-985.
- AI-chat micro (CallChip, ThoughtLine, LatticeLoader, StatusMark,
  VoicePill, PromptBar) → Part Q V2-993–V2-997.
- Component behavior (rating, toggle, select, slider, stepper-numeric,
  toast, tooltip, modal/lightbox) → Part N V2-624–V2-752,
  V2-1043–V2-1063. Exceptions (new candidates): one-time code input,
  multi-step flow stepper, nav active state, destructive-gesture undo,
  visible timed-window countdown, recording indicator, camera opt-in,
  bent functional text, staged-frame size, tooltip warmth.
- WebGL backgrounds / 3D embeds → Part O V2-1020–V2-1026.
- Liquid glass (FluidGlass, GlassSurface, GlassIcons) → Part L
  V2-322–V2-326.
- Single-component install shape → V2-992.

## Enma's own use (use-on-demand, no install now)

Portfolio v2 experiment / client pages, only when a project actually
needs the piece. Nothing below is installed or vendored.

- `SplitText`, `BlurText`, `ScrollReveal` — hero headline entrances.
  One authored moment only (V2-161, V2-1002): the copy must read
  without the animation, and the entrance runs once.
- `Aurora`, `DarkVeil`, `Silk` — one ambient hero background per page
  (V2-1001), static frame under reduced motion (V2-166), paused
  off-screen (V2-1023).
- `LogoLoop` — client-logo marquee with hover/focus pause
  (V2-977, V2-1004).
- `CountUp` — stats band with the final value as plain text
  (V2-979).
- `Magnet`, `GlareHover`, `SpotlightCard` — one pointer signal per
  element on CTAs/cards (V2-164, V2-978), never the only hover signal.
- `Carousel`, `CircularGallery`, `Masonry` — work galleries; pause
  control, hidden inactive slides, lightbox with visible dismiss
  (V2-624–V2-626, V2-690–V2-691).
- `Stepper` — multi-step client onboarding/booking flow (new candidate
  rule applies: step position, back, kept data).
- `CodeSlots` — one-time code entry on client verification flows (new
  candidate rule applies: paste, autofill, auto-advance).
- `GlassSurface`, `FluidGlass` — liquid-glass hero panel under Part L
  (real glass, never a flat blur — V2-322).
- `Dock` — only if a macOS-style launcher genuinely fits a page;
  every item a real button with visible focus (V2-980).
- Avoid for portfolio/client work: cursor toys (BlobCursor,
  GhostCursor, SwarmCursor and kin), glitch/decrypt/scramble text,
  more than one shader background, tilt on everything, sound effects
  (V2-174), and any effect that hides real copy until it plays.

## What was NOT verified

- The 4 components missing from llms.txt (`NeonLogo`, `FlyingButton`,
  `EvilEye`, `NeonGlyphs`): only their directory names were confirmed.
  No description, no behaviour check — treat as uncatalogued.
- Whether all 221 components honour reduced motion: the flag is
  pervasive (403 files match across the JS trees) and 6 components
  were spot-checked, but no full audit was done.
- Per-component dependency lists: llms.txt warns they vary (gsap,
  motion, three, ogl); each component's list must be checked at
  install time, not from this file.
- Pro catalogue contents and the five browser tools (Background Studio,
  Center Stage, Shape Magic, Texture Lab, Sound Lab): paid / licence
  restricted, out of scope.
- Nothing was checked in a live browser; everything above comes from
  on-disk sources (llms.txt, README, LICENSE.md, jsrepo.config.ts,
  package.json, directory listings, targeted source greps).

# Motion — GSAP and Lenis recipes (DRAFT)

Status: DRAFT. Versions verified 2026-11-25; re-check versions at push
time.

## The rule (locked)

- A theme's `motion:` field names its scroll/animation source. The agent
  states the source in its reply, e.g. "Scroll: Lenis + GSAP
  ScrollTrigger".
- Never copy library files into the repo. The user installs via npm or CDN;
  the repo gives the recipe + the code.
- Respect `prefers-reduced-motion` — no motion when the user asks for less.

## GSAP

- What: GreenSock Animation Platform — tweens, timelines, scroll-driven
  animation (ScrollTrigger), pinned sections, text reveals (SplitText).
- License: GSAP Standard License — **100% free since April 2025** (after
  Webflow acquired GreenSock in October 2024), including all formerly paid
  Club plugins (ScrollTrigger, ScrollSmoother, SplitText, MorphSVG,
  DrawSVG, Inertia), for commercial use too. Note: it is free, but it is
  NOT an open-source (MIT/Apache) license — it is GreenSock's own license.
- Version: gsap 3.15.0 (checked 2026-11-25).
- Install: `npm install gsap` (all plugins ship in the one package) or CDN:
  `https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js` plus
  `.../dist/ScrollTrigger.min.js` etc.
- Register once: `gsap.registerPlugin(ScrollTrigger)`.
- Do NOT use GSAP to build a no-code visual animation tool competing with
  Webflow — the license forbids that.

## Lenis

- What: smooth-scroll library — the weighted, gliding scroll on high-end
  agency sites. Wraps native scroll, so `position: sticky`, anchors and
  keyboard navigation keep working.
- License: MIT (darkroom.engineering) — free for all uses, commercial
  included.
- Version: lenis 1.3.x (checked 2026-11-25).
- Install: `npm install lenis` or CDN from jsdelivr.
- Pairs with GSAP ScrollTrigger (the standard combination).

## Motion One

- What: the successor to Framer Motion's animation engine as a
  standalone library — tiny (~5 KB), `animate` / `inView` / `scroll`
  for entrances, scroll-linked motion and timelines, no framework
  required. Used by V2 for the `lenis+motion` vibes (one entry:
  gen-z-chaos), where a full GSAP is more than the design calls for.
- License: MIT (motion.dev) — free for all uses, commercial included.
- Version: motion 10.16.2 — **the last UMD build** (verified
  2026-11-30: `motion@10.16.2/dist/motion.umd.min.js` returns 200;
  11.11.17 and 12.23.0 UMD paths 404). Later versions ship ESM only.
- Install: CDN
  `https://cdn.jsdelivr.net/npm/motion@10.16.2/dist/motion.umd.min.js`
  (global `Motion`), or `npm install motion` for the ESM build.
- Hero entrance (V2 recipe, same 350 ms curve as the `.reveal`
  entrance — V2-1150):
  ```js
  Motion.animate('.hero', { y: [16, 0], opacity: [0, 1] },
    { duration: 0.35, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  ```
- First-scroll reveals use `Motion.inView` on the section, same
  350 ms curve, one reveal per section, no stagger (V2-161).
- Never pair with a `.reveal` class on the same element — the lib
  drives the entrance, never doubled (V2-1151).

## three.js

- What: WebGL 3D — ambient hero fields, particles, depth behind a
  hero, never a full 3D scene on a landing page. Used by V2 for the
  `lenis+three` vibes (one entry: ai-tool-dark), where the design
  calls for depth the other libs cannot give.
- License: MIT — free for all uses, commercial included.
- Version: three 0.180.0 — module build via importmap (verified
  2026-11-30:
  `https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js`
  returns 200).
- Install: importmap + module script —
  ```html
  <script type="importmap">
    {"imports": {"three": "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js"}}
  </script>
  ```
- V2 recipe: a 320-point particle field in a `<canvas>` created by
  JS inside the hero (no canvas without JS), accent-coloured points,
  slow rotation, skipped under `prefers-reduced-motion`, removed on
  WebGL failure. The canvas is ambient — the hero keeps its
  `.reveal` entrance; the 3D never replaces it (V2-1150/1151).
- three.js is motion's last resort, not its default: only where the
  vibe's `motion` field says `lenis+three`.

## Lenis + GSAP ScrollTrigger — standard setup

```js
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: 0.1 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

Then build scroll animations with `gsap.timeline({ scrollTrigger: {...} })`
— ScrollTrigger goes on the timeline, never on a child tween inside it.

## Which scroll for which theme

Record the choice in the theme file's `motion:` field, for example:

- `motion: Lenis + GSAP ScrollTrigger — stacking cards`
- `motion: Lenis only — smooth scroll, no reveals`
- `motion: GSAP ScrollTrigger — pinned hero, scrubbed timeline`

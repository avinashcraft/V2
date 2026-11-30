# Spline extraction (2026-11-27)

Avinash sent https://spline.design/ and said: take all the 3D
designs from here, and wire them properly too, so it is not just that
things load and then don't work when it is time to use them.

This file is the extraction. The full design list lives in
`~/workspace/libs/spline/CATALOG.md`; the fetch log and render proof
live in `~/workspace/libs/spline/REPORT.md`. This file is the
judgement: what Spline is, what the terms allow, what V2 takes, and
what Enma uses herself.

## What it is

Spline is a browser-based 3D design tool — modeling, materials,
light, animation and interaction in one editor, with an AI agent over
MCP. A scene ships as a hosted URL, a `<spline-viewer>` web component,
code for vanilla JS / React / Next.js / Three.js, or native iOS and
Android views. There is also Hana, a 2D canvas for screens and UI in
the same product. The editor needs an account; the community pages
and docs are public.

## License: proprietary freemium — community reuse allowed with credit

Verified firsthand at https://spline.design/terms (version posted
29 September 2026, effective 29 October 2026) and
https://community.spline.design/llms.txt.

- **Free plan, $0:** limited personal files, unlimited viewers, web
  exports with a Spline watermark, Spline Library access, 20 MCP
  calls a day, no AI credits. Watermark removal starts at Hobby.
- **You keep ownership of the content you make.**
- **Community scenes:** the Terms say the Standard Commercial
  License is the default for content published to the Community —
  remix and modify for personal and commercial use. The community
  site's own pages say community scenes are **CC BY 4.0: attribution
  is required**. The two disagree on the label, so the safe handling
  is to always credit the creator and keep "Made with Spline" — that
  satisfies both readings.
- **The official library** inside the editor is cleared for
  commercial use.
- **The runtime is proprietary.** `@splinetool/runtime` and
  `@splinetool/viewer` publish no licence on npm; the terms forbid
  redistributing the software. Install from npm or Spline's CDN;
  never repackage the packages.
- **Never hide the credit badge** with CSS or JS. Free exports carry
  the watermark; removing it is a paid feature.

## What V2 can take

Candidate rules are in `staging/spline-rules-candidates.md`
(7 drafted). In short:

- A 3D embed with no loading state or poster — a blank hole while
  the runtime and scene download.
- A 3D embed with no fallback when WebGL/WebGPU is unavailable —
  the page breaks or stays blank for those users.
- A below-fold 3D scene that loads eagerly instead of lazily.
- A 3D scene that keeps rendering while off-screen, burning GPU and
  battery.
- The Spline credit badge hidden with CSS or JS — an attribution
  breach, not a style choice.
- Two 3D scenes on one page mixing renderers (WebGL + WebGPU).
- A 3D embed with no size — the element collapses before the scene
  loads.

The most important V2 lesson is not a rule but a wiring fact:
**a community scene has no `.splinecode` URL**, so it cannot be
wired into the runtime directly. Any checker or agent that starts
from a community page URL is broken by design — the correct paths
are iframe-the-preview or remix-then-publish.

Not taken (already covered): looping 3D motion is V2-162; timing
tokens are V2-165; reduced-motion is V2-166; page weight is V2-193;
auto-playing carousels are V2-624; tap targets are V2-954; linear
easing is V2-959; routine motion over 500ms is V2-962.

## What Enma can use herself

Web builds only for the interactive part — Reels are video, so a
Spline scene there is screen-recorded motion, not interactivity
(noted honestly below).

- **Portfolio v2 experiment:** an isometric-city hero in the style
  of the Meridian University example, or a product-spin hero in the
  style of Input Lab. The honest route: open the community scene,
  press Remix in the editor, make it yours, publish your copy, wire
  the copy's URL. Free plan means the embed carries the Spline
  watermark — for a client-facing portfolio hero that watermark has
  to be weighed, and removing it is Hobby, not free.
- **Client landing pages:** an interactive product viewer (rotate
  the product, open it into parts — the Hasselblad example is the
  model), a scroll-driven section (the Wind Turbine example), or a
  small game-like moment (Acorn Isle, Kitchen Rush) where the brief
  asks for play. One scene per page, lazy-loaded below the fold,
  with a poster and a fallback message.
- **Demo #1 (AI receptionist):** no Spline scene fits a chat UI —
  do not force one in. Spline belongs on marketing pages, not inside
  the product.
- **Reels:** a Spline scene can be screen-recorded while dragging
  and orbiting it, and that recording is usable motion for a Reel —
  but the interactivity is gone in video, so record only scenes
  whose motion reads without a cursor (Beach Fluid, Campfire,
  Water Disturbed). Never present a recording as if the viewer can
  interact with it.
- **V2 demo pages:** the two fetched scenes are the reference
  wiring — `demo/demo.html` in `~/workspace/libs/spline/` is the
  working pattern to copy (local runtime + local wasm + local scene,
  credit block kept).

## Gaps and things not verified

- Only 2 of 41 catalogued scenes were fetched and rendered. The rest
  need their own published URLs; community scenes need a remix first.
- The `<spline-viewer>` component was installed but not rendered —
  the runtime demo is the proof.
- Which backend rendered (WebGPU vs WebGL) was not distinguished.
- Interaction (events, variables) was not exercised — load + render
  only. Mobile was not tested.
- A demo repo clone (`mandrasch/spline-selfhosted`) failed an
  execution-risk check and was NOT used; the clone was deleted. Scene
  files came from Spline's own CDN instead (see REPORT.md).

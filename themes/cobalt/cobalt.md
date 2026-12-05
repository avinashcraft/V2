---
name: Cobalt
slug: cobalt
source: "Reference: theme library (MIT), inspired by"
photo: cobalt.jpg
genre: modern-minimal
---

# Cobalt

Photo: theme library, MIT.

An exact, technical register. Cool near-white paper ruled with hairlines, Familjen Grotesk heads over IBM Plex Sans, and a ground made of characters, a generated ASCII field snapped to an 8 by 16 cell that shows the product's own traffic in cobalt tints. Panels are cut on two opposite corners, buttons are keycaps with a real bottom edge, code runs on graphite. It is precise because every edge is a hairline or a cut and every glyph means something. It is not a dark developer page, and it is not a terminal costume.

## Tokens

```css
:root {
  --color-paper: oklch(98.6% 0.005 250); --color-paper-2: oklch(96.2% 0.008 252); --color-paper-3: oklch(93% 0.011 252);
  --color-ink: oklch(21% 0.028 262); --color-ink-2: oklch(36% 0.022 260); --color-muted: oklch(50% 0.018 258);
  --color-rule: oklch(90% 0.009 252); --color-rule-2: oklch(83% 0.012 252);
  --color-graphite: oklch(21% 0.024 262); --color-graphite-2: oklch(26.5% 0.026 262); --color-graphite-ink: oklch(93% 0.010 250); --color-graphite-muted: oklch(69% 0.022 256);
  --color-accent: oklch(52% 0.19 258); --color-accent-2: oklch(76% 0.13 254); --color-accent-wash: oklch(95% 0.028 256); --color-accent-ink: oklch(98.6% 0.005 250); --color-focus: oklch(52% 0.19 258);
  --color-accent-deep: oklch(43% 0.2 262); --color-accent-edge: oklch(39% 0.16 260);
  --color-glyph-1: oklch(89% 0.025 254); --color-glyph-2: oklch(81% 0.045 255); --color-glyph-3: oklch(70% 0.085 256); --color-glyph-4: oklch(60% 0.13 257);
  --color-graphite-glyph-1: oklch(33% 0.03 262); --color-graphite-glyph-2: oklch(41% 0.05 260); --color-graphite-glyph-3: oklch(53% 0.1 258);
  --color-key-face: oklch(99.4% 0.003 250); --color-key-edge: oklch(80% 0.016 254);
  --font-display: "Familjen Grotesk", system-ui, sans-serif; --font-body: "IBM Plex Sans", system-ui, sans-serif;
  --font-outlier: "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 8px; --radius-input: 6px; --radius-pill: 999px;
  --cell-w: 8px; --cell-h: 16px; --cut: 8px; --cut-l: 16px;
  --rule-hair: 1px; --shadow-card: 0 1px 2px oklch(21% 0.028 262 / 0.06);
  --shadow-key: 0 3px 0 0 var(--color-key-edge), 0 6px 8px -4px oklch(21% 0.028 262 / 0.28), inset 0 1px 0 oklch(100% 0 0 / 0.9);
  --shadow-key-accent: 0 3px 0 0 var(--color-accent-edge), 0 6px 8px -4px oklch(30% 0.12 260 / 0.45), inset 0 1px 0 oklch(100% 0 0 / 0.22);
  --shadow-key-press: inset 0 1px 2px oklch(21% 0.028 262 / 0.14);
  --tracking-display: -0.028em; --display-weight: 600;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Familjen Grotesk | Free (OFL, Google Fonts) | fonts.google.com |
| Body | IBM Plex Sans | Free (OFL, Google Fonts) | fonts.google.com |
| Code | JetBrains Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the ASCII field behind the hero, shaped by the product's own flow, raw on one side, resolved on the other, with the headline and one working control over it.
- Headline style: Familjen Grotesk 600, tight tracking, line-height 1.02, sentence case, tabular figures. A count at 60px and over is the loudest type.
- Subhead: IBM Plex Sans 400 and 500, plain and specific, like a good changelog. The event, the endpoint, the status code.
- Buttons: keycaps. A key-face button on a 3px bottom edge that lifts 1px on hover and sinks on press. The one primary is a solid cobalt key.
- What the hero leads with: the product's own traffic, drawn as characters, and one large figure.

## Sections

- A table that is the API: ruled full width, machine values in mono, one row on the cobalt wash.
- A mapping: two graphite panes, input and output, matched lines joined by hairline elbows.
- A timeline as a ruler: real seconds on one hairline, attempts as notched ticks with their status in Familjen 600 at display size, waits as dimension lines, failure in the error colour.
- A working control on the prompt's numbers: its result as one large figure over a meter of fifty mono cells.
- Buttons everywhere: keycaps, the primary a solid cobalt key. Options are keys on a sunken paper-3 tray, the chosen one pressed. A command is a cut chip with a working copy key. Links take a cobalt underline on hover. Inputs are cut, muted border, cobalt focus.
- Cards: panels cut on two opposite corners, 16px cuts on large parts and 8px on small parts, plain 8px and 6px radius as the fallback. A 1px rule edges every surface and splits every row. Depth is a soft shadow and a paper step. Only keys have an edge.

## Motion

- Scroll: the field runs at 30 fps with a pointer lens, and pauses off screen.
- Reveals: connectors draw in once. Under reduced motion the field is one composed still.
- Hover: keys travel over the micro duration. No bounce, no parallax.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — one composed still, no motion.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- ASCII field: a generated field on one canvas, never a picture. Noise sampled per 8 by 16 cell into a character ramp, tinted in cobalt glyph tones with the deep accent for the densest cells, shaped by the product's own flow. Four places at most. A dot grid on the cell stands in without script.
- Keycap button: a key-face button on a 3px bottom edge that lifts 1px on hover and sinks on press. The primary is a solid cobalt key.
- Cut-corner panel: a panel cut on two opposite corners, with plain radius as the fallback.
- Graphite code: graphite under graphite ink, a second graphite for a selected line or header strip, muted graphite for comments. Syntax takes the light accent, never a rainbow.
- Status as text: status is text with one icon, never a filled chip.

## Best for / avoid

- Best for: APIs, SDKs, CLIs, dev tools, developer platforms, docs and documentation, infrastructure, backends, databases, observability, webhooks, events, type-safe tools, open source, shipping and deploying, developer experience, technical pages.
- Avoid for: dark developer pages, terminal costumes, pages that need a warm accent, pills, gradient buttons or fake code.

## Don't

- Never a warm accent, a pill or a gradient button.
- Never noise for its own sake. The field maps traffic or state the product has, and no type sits on its densest cells.
- Never fake code. A snippet compiles or returns. With no host in the prompt, call `example.com`.

## On mobile

- The ASCII field keeps its 8 by 16 cell. Do not stretch the cell to fill a narrow screen.
- Keycaps keep their 3px bottom edge and their press travel. The primary stays the solid cobalt key.
- Code stays on graphite in JetBrains Mono. Never a label, head or chip in mono.

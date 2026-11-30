# Interactive Cursor Design — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `interactive-cursor-design.jpg` — supplied by Avinash.

---
name: Interactive Cursor Design
slug: interactive-cursor-design
source: "Reference: https://uilingo.dev/styles/interactive-cursor-design/ (UI Lingo), inspired by"
photo: interactive-cursor-design.jpg
genre: gallery-interactive
---

# Interactive Cursor Design

The arrow is replaced by a large blend-mode blob that inverts whatever
it passes over, trails the pointer with a soft lag, and swells into a
labelled disc over interactive things. Buttons are magnetic — they lean
toward the pointer before you click — and cards light up with a
spotlight that follows the mouse. The page around it is a quiet gallery:
warm bone background, black ink, an ultramarine accent, oversized wide
display type and thin black rules, so the cursor has a stage. On touch
screens the same language becomes tap spotlights. Built for design
studios, agencies and portfolios, fashion, art and music campaign sites,
product reveals and award-style showcases where exploration is the
point. NOT for forms-heavy apps and checkouts, accessibility-critical or
older audiences, or touch-only products where the effect disappears.

Design keywords (say these words to ask for this style): custom cursor
blob · mix-blend difference · magnetic buttons · spotlight hover ·
cursor labels · oversized wide display type · gallery whitespace · thin
black rules.

## Tokens

```css
:root {
  /* Exact hex values were not published on the source page — set them
     at review, never guess. */
  --color-bg: TBD;
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD;
  --font-display: TBD;
  --font-body: TBD;
  --cursor-lerp: 0.15–0.25;
  --cursor-shrink-link: 0.55;
  --cursor-grow-card: 1.25;
  --magnetic-pull-max: 10px;
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — source page names no font | — | — |
| Body | TBD — source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: gallery whitespace, one oversized wide display headline, thin
  black rules, and the cursor blob as the main event.
- Headline style: oversized wide display type, black ink on warm bone.
- Subhead: body font, muted, kept short — the gallery stays quiet.
- Buttons: magnetic — they lean toward the pointer (at most ~10px)
  before the click. Hover: the blob grows into a labelled disc.
- What the hero leads with: the cursor itself — a blend-mode blob that
  inverts whatever it passes over.

## Sections

- Work / gallery: cards light up with a spotlight that follows the
  mouse; over cards and media the blob grows to ~1.25 and carries a
  label ("View", "Drag", "Play").
- Links: the blob shrinks to ~0.55 over links.
- Buttons everywhere: magnetic with a pull of at most ~10px; a small
  precise dot stays inside the blob so the click point is never hidden.
- Cards: flat gallery panels with thin black rules — no shadows, no
  rounded corners; the spotlight is the only decoration.

## Motion

- Scroll: not specified by the source — set at review. The motion here
  is the cursor, not the page: the blob trails the pointer with a soft
  lag (lerp 0.15–0.25).
- Cursor: ease the blob with lerp 0.15–0.25; shrink to ~0.55 over links,
  grow to ~1.25 with a label over cards and media; magnetic pull at
  most ~10px.
- Hover: spotlight follows the mouse on cards; every hover reveal gets
  a keyboard focus equivalent.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.
- Fallbacks: keep the native cursor available for text fields and when
  JS fails; never run the cursor on touch devices.

## Mobile

- There is no cursor on touch: translate the blob into a tap spotlight
  (an inverting circle that blooms where the finger lands).
- Keep magnetic and hover reveals as pressed states.
- Never hide content behind hover.

## Best for / avoid

- Best for: design studios, agencies and portfolios; fashion, art and
  music campaign sites; product reveal and launch microsites; award-style
  showcases where exploration is the point.
- Avoid for: forms-heavy apps and checkouts; accessibility-critical or
  older audiences; touch-only products (the effect disappears).

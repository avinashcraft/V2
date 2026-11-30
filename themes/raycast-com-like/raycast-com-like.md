# Raycast-like — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states, except the palette and fonts set on
2026-11-27 at Avinash's order from the ui-ux-pro-max colour and
typography searches — the source page did not publish them, and no
decided value is presented as source-published. The display face is
Inter, the theme's own published body font; no separate display face
was named. Photo `raycast-com-like.jpg` — supplied by Avinash.

---
name: Raycast-like
slug: raycast-com-like
source: "Reference: https://uilingo.dev/styles/raycast-com-like/ (UI Lingo), inspired by"
photo: raycast-com-like.jpg
genre: dark-launcher
---

# Raycast-like

A launcher-style dark look built around one object: the command palette.
It sits on a near-black, blue-tinted canvas as a framed window — a search
bar with a red caret on top, a list of results with the selected row
lifted, and keycap chips that glow softly. Icons sit on small keycap
tiles, shortcuts are mono badges, and two or three blurred red diagonal
bands cross the hero behind the palette as the one strong colour moment.
Below it, a dense grid of small hairline cards says each feature in a few
words. Tight rhythm, cool grey text, red spent only where it earns it.

Design keywords (say these words to ask for this style): command palette
hero · glowing keycap chips · mono shortcut badges · red diagonal light
bands · near-black blue-tinted canvas · keycap icon tiles · dense small
feature cards · selected result row · ⌘K in the search field.

## Tokens

```css
:root {
  --color-bg: #0A0B10;
  --color-surface: #0F172A;
  --color-ink: #F8FAFC;
  --color-muted: #94A3B8;
  --color-accent: #DC2626; /* red, set 2026-11-27; the source page did not publish the hex */
  --color-hairline: rgba(255, 255, 255, 0.08);
  --font-display: 'Inter', sans-serif;
  --font-body: "Inter", sans-serif; /* Inter 600 per source */
  --font-mono: "JetBrains Mono", monospace; /* shortcut badges */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 12px;
  --radius-xl: 16px;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Inter 600, same face as the published body | Free (OFL, Google Fonts) | fonts.google.com, set 2026-11-27 via ui-ux-pro-max typography search |
| Body | Inter (600) | Free (OFL, Google Fonts) | fonts.google.com |
| Mono (shortcuts) | JetBrains Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: the hero IS a command palette window — search bar with a red
  caret on top, result rows below, the selected row lifted, keycap chips
  (⌘ K, ↵, esc) glowing softly.
- Headline style: the palette is the headline; supporting copy in Inter
  600, cool grey.
- Subhead: short, cool grey, below the palette.
- Buttons: primary red pill; secondary clear. Shortcuts drawn as keycaps
  (24px tall, 6px radius, light top edge, 2px dark bottom edge, soft red
  glow) or JetBrains Mono badges.
- What the hero leads with: the palette — speed you can see.

## Sections

- Features: dense grid of small cards — 1px rgba(255,255,255,.08)
  hairline, 12px radius, 12px gaps, a keycap icon tile per card, a few
  words each.
- Red is spent only on the diagonal bands, the caret, the primary button
  and the chart line; everything else is cool grey on #0A0B10.
- Buttons everywhere: red primary, clear secondary; keycap chips for
  shortcuts.
- Cards: hairline, 12px radius, no fill change, dense and tight.

## Motion

- Scroll: not specified by the source — set at review. Keep motion
  minimal: the palette does the work, not entrances.
- Reveals: none specified — no entrance animation on the hero.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: launchers, productivity utilities and keyboard-first apps;
  developer tools and command-line companions; product pages that sell
  speed and shortcuts; extension or plugin directories.
- Avoid for: content-heavy editorial sites; audiences who never use a
  keyboard (kiosks, kids); warm consumer brands that need colour and
  imagery.

## Don't

- No indigo or purple glow: the accent is red.
- No corner brackets, tick rulers, scan lines or uppercase wide-tracked
  labels (that is HUD).
- No background grid and no tilted 3D screenshot (that is Linear-style
  dark SaaS).
- No large empty sections: section padding stays tight and grids stay
  dense.
- No logos, real app names or extension names in decorations.

## On mobile

- The phone is the palette: the search field on the home screen is a
  palette bar with a red caret and an esc keycap; list groups are result
  rows with keycap icon tiles and the selected row lifted; the floating
  tab bar is a dark rounded bar whose active item sits on a keycap.
- One blurred red band crosses behind the featured card only; drop the
  glow on everything else to keep scrolling smooth.

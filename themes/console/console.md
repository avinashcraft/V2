---
name: Console
slug: console
source: "Reference: theme library (MIT), inspired by"
photo: console.jpg
genre: modern-minimal
---

# Console

Photo: theme library, MIT.

An instrument kept by careful people. A graphite ground stepped in three lightnesses, hairline panels cut from one surface, Host Grotesk for what a person reads, Atkinson Hyperlegible Mono for what an instrument measured, amber for a person and cool blue for an instrument. The ground is neutral so both meanings sit on it at equal weight, and nothing glows. It is not a neon terminal, a glass dashboard, or a science-fiction control room.

## Tokens

```css
:root {
  --color-paper: oklch(17% 0.008 250); --color-paper-2: oklch(21% 0.009 250); --color-paper-3: oklch(13.5% 0.007 250);
  --color-ink: oklch(95% 0.005 250); --color-ink-2: oklch(83% 0.008 250); --color-muted: oklch(71% 0.01 250);
  --color-rule: oklch(31% 0.01 250); --color-rule-2: oklch(42% 0.012 250);
  --color-accent: oklch(82% 0.15 80); --color-accent-ink: oklch(18% 0.04 75); --color-accent-soft: oklch(29% 0.05 80); --color-focus: oklch(82% 0.15 80);
  --color-cool: oklch(77% 0.12 245); --color-cool-soft: oklch(29% 0.05 245);
  --color-ok: oklch(76% 0.15 150); --color-ok-soft: oklch(24.5% 0.03 150); --color-bad: oklch(70% 0.17 25); --color-bad-soft: oklch(24.5% 0.035 25);
  --font-display: "Host Grotesk", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);
  --font-outlier: "Atkinson Hyperlegible Mono", ui-monospace, monospace;
  --radius-card: 10px; --radius-pill: 6px; --rule-hair: 1px;
  --shadow-card: none;
  --tracking-display: -0.03em; --display-weight: 500;
}
```

Colourways, stated in the stamp (`console: graphite`): `graphite`, the tokens above; `paper`, ground oklch(98% 0.006 85) under ink oklch(19% 0.010 60), amber oklch(54% 0.14 70) and cool oklch(52% 0.14 250), the paper band turning light; `amber-room`, ground oklch(15% 0.022 70) under ink oklch(95% 0.012 85), amber oklch(82% 0.15 82) and the cool turned to ice oklch(82% 0.08 200). In every colourway amber means a person and cool means an instrument.

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | Host Grotesk | Free (OFL, Google Fonts) | fonts.google.com |
| Body | Host Grotesk | Free (OFL, Google Fonts) | fonts.google.com |
| Measured | Atkinson Hyperlegible Mono | Free (OFL, Google Fonts) | fonts.google.com |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: readings. A single value at display size in the measured face, the struck value it replaced above it, and who, when and why beneath in amber, cool and ink. A statement made of a record.
- Headline style: Host Grotesk 500, tight tracking, line-height 1.02 to 1.05, sentence case, roman. Calm at size, never 700.
- Subhead: Host Grotesk 400 at 16 to 17px, line-height 1.55, in muted. The lede in ink-2.
- Buttons: an amber fill with dark text beside a 1px rule-2 outline on paper-2, both at 6px, Host Grotesk 500.
- What the hero leads with: one value, with its unit, its time, and who signed. A number without a unit or a time is nothing.

## Sections

- Diffs: a comparison set as two versions in one panel, a gutter of plus and minus in ok and bad, the changed rows on the soft tints, the reason in the person's words beside them.
- Readings: as the hero, one value at display size in the measured face.
- Trails: rows as an audit trail on a 1px rule-2 spine, each entry a version, a person in amber, a time in cool, a reason in ink. A timetable or changelog reads the same way.
- Panels: a bento or a comparison cut from one surface with 1px seams, one panel the lead, each panel holding the product at full fidelity rather than a picture of it.
- Buttons everywhere: amber fill primary, 1px outline secondary, 6px radius, Host Grotesk 500. A chip carries state only: the label face inside a 1px rule at 4px radius, tinted amber-soft or cool-soft by meaning. Inputs sit on paper-3 inside a 1px rule at 6px. Links underline in rule-2 and turn amber on hover.
- Cards: hairline panels. A surface is a 1px rule with paper-2 inside, radius 10px, 6px on controls. Panels that sit together are one surface divided by 1px rules. Rule-2 marks the selected row or the spine of a trail. Three steps, no lamp: the ground, a panel one step up, the deepest step for code, logs, a changed row and photographs. No shadow, glow, bloom or spotlight.

## Motion

- Scroll: none.
- Reveals: a chart may draw once.
- Hover: a value changes when its source does, over the short duration on ease-out. No reveal, parallax or hover lift.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Parts (separable — a user may ask for one piece only)

A theme is a kit of parts, not an all-or-nothing skin. Each part below is
written so it can be lifted out alone — on one button or one section — in
the theme's own tokens. The agent never forces the whole theme when the
user asked for one piece (see V2-541).

- Hairline panel: a 1px rule with paper-2 inside, radius 10px, panels that sit together divided by 1px rules.
- Measured reading: Atkinson Hyperlegible Mono 400 and 500 at 14 to 15px for what an instrument wrote, a reading with its unit, an id, a diff, a timestamp, every figure tabular. Its slashed zero and tailed one are the point. At display size it is the theme's loudest thing.
- Two meanings: amber is a person, an operator, a deviation, the current step, the one primary control. Cool is an instrument, a reading, a trace, a version. Ok and bad exist for diffs and status only.
- Audit trail: rows on a 1px rule-2 spine, each entry a version, a person in amber, a time in cool, a reason in ink.
- State chip: the label face inside a 1px rule at 4px radius, tinted amber-soft or cool-soft by meaning. A version picker is a row of such chips, the chosen pair on the cool tint.

## Best for / avoid

- Best for: labs, laboratories, protocols, experiments, notebooks, science, research, observability, monitoring, version control, audit, compliance, instruments, data, devtools, engineering, telemetry, records, operations, dark developer pages.
- Avoid for: neon terminals, glass dashboards, science-fiction control rooms, pages that need a floating card, a third signal, or colour photographs.

## Don't

- Never swap the meanings. An amber reading or a cool deviation is the theme lying.
- Never a floating card with a shadow under it.
- Never a third signal or a photograph in colour.
- Never mono on a label, a head or a button. Mono is what an instrument wrote.
- Never a page of small panels only. One value or one record a page is set large.

## On mobile

- One value or one record a page stays set large in the measured face. Do not fill the page with small panels.
- The audit trail keeps its 1px spine, a person in amber, a time in cool, a reason in ink.
- Photographs stay one or two, of the bench and never a face, dark and close, black and white from the deepest step to the ink, radius 10px, a 1px rule edge, a caption beneath.

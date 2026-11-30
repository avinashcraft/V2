# Storytelling-Driven — DRAFT

Status: DRAFT. Written fresh in V2's own words from the UI Lingo style
page — no text or code copied from the source. Values below come only
from what the source page states; anything the page did not publish
(font names, exact hex values) is marked TBD and must be set at review.
Photo `storytelling-driven.jpg` is still missing — Avinash will supply it.

---
name: Storytelling-Driven
slug: storytelling-driven
source: "Reference: https://uilingo.dev/styles/storytelling-driven/ (UI Lingo), inspired by"
photo: storytelling-driven.jpg (MISSING — to be added)
genre: editorial-narrative
---

# Storytelling-Driven

A page built as a narrative arc instead of a feature grid. The hero is a
single centred opening line on warm paper; each section after it is a
chapter marked by a large serif roman numeral between hairlines. A
customer or founder quote is set huge in italic serif, steps become a
vertical journey with a connecting line, features turn into alternating
photo-print scenes, and the numbers arrive at the end as the payoff. The
pacing is slow and airy, the palette warm — paper, terracotta, basil,
saffron — and the type literary. NOT a comparison page for buyers who
want specs and prices fast, NOT a page for a product with no genuine
story to tell.

Design keywords (say these words to ask for this style): chapter
numerals · opening line hero · founder story quote · vertical journey
timeline · warm paper texture · literary serif · photo-print scenes ·
slow emotional pacing.

## Tokens

```css
:root {
  /* Exact hex values for the palette were not published on the source
     page — set them from the source customizer at review, never guess.
     Palette hues named by the source: paper, terracotta, basil,
     saffron. */
  --color-bg: TBD; /* warm paper */
  --color-surface: TBD;
  --color-ink: TBD;
  --color-muted: TBD;
  --color-accent: TBD; /* terracotta */
  --color-accent-2: TBD; /* basil */
  --color-accent-3: TBD; /* saffron */
  --font-display: TBD; /* literary serif */
  --font-body: TBD; /* literary serif */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 18px;
  --density: 1.15;
}
```

## Fonts

| Role | Font | License | Source |
|------|------|---------|--------|
| Display | TBD — literary serif, source page names no font | — | — |
| Body | TBD — literary serif, source page names no font | — | — |

Rule: if any font above is PAID, the agent must tell the user first that
it is not free, name the free alternative from `references/fonts.md`, and
use the free alternative. Never swap silently.

## Hero

- Layout: one centred opening line with a lot of space around it on warm
  paper. No product shot in the hero.
- Headline style: one sentence, literary serif, centred, generous space
  above and below.
- Subhead: none — the opening line carries the hero alone.
- Buttons: one ask only — the hero button, the nav button and the
  last-page CTA all say the same thing.
- What the hero leads with: the first line of the story.

## Sections

- Chapters: every section has one job in the story and is numbered with
  a roman numeral (I, II, III…), set large in serif between hairlines.
- Quote: a real customer or founder quote set huge in italic serif, with
  real people and places — names, towns, years.
- Journey: steps become a vertical timeline with a connecting line.
- Features: alternating photo-print scenes, not a feature grid.
- Numbers: the figures arrive at the end as the payoff, never first.
- Buttons everywhere: the same single ask, repeated in the same words.
- Cards: none — chapters, quotes, scenes and the timeline carry the
  page; no pricing table, no feature grid at the start.

## Motion

- Scroll: slow, airy pacing — the drama comes from space and type, not
  from effects. No parallax gimmicks.
- Reveals: not specified by the source — set at review. Keep reveals
  quiet; the story does the work.
- Source: TBD at review.
- Reduced motion: respect `prefers-reduced-motion` — no motion when set.

## Best for / avoid

- Best for: family restaurants, food and craft brands with a real origin
  story; social enterprises and mission-led startups; crowdfunding and
  launch pages that need emotion; annual impact reports.
- Avoid for: comparison-shopping buyers who want specs and prices fast;
  developer tools and B2B software with technical buyers; products with
  no genuine story to tell.

## On mobile

- One chapter per screen: a small roman numeral, a serif headline and a
  single image or quote.
- Onboarding reads like the first page of a book.
- Keep the paper texture only on the background.
- Use the upright serif (never faux italics) with 1.8+ line-height.

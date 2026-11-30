# Candidate V2 rules — Land-book extraction (2026-11-27)

Draft only. Do NOT merge by hand without reading the overlap note on
each rule. IDs are left as `V2-TBD` on purpose — the parent assigns
numbers at merge time (highest ID in the rules file is V2-1009, so
the next free number is V2-1010). Source for every rule is the
extraction in `staging/references/land-book-extraction.md`; all
wording is fresh, nothing is copied from any page. Severities follow
the rules file: FAIL is a ship-blocker, WARN is fix-unless-the-brief-
pins-it, JUDGE needs a human eye.

Total: 4 candidates. Every other pattern in the extraction file is
either already covered by V2 or inspiration rather than a check —
those are named in the extraction file, not repeated here.

---

- **V2-TBD — Hero headline that names the product category instead of
  the outcome ("The platform for X", "Pylon: Agentic B2B Support").
  The visitor learns what the product is, not what changes for them.
  → Put the outcome, the problem, or the named audience in the
  headline; the category description belongs in the subhead. [JUDGE]
  (land-book; adjacent to V2-855 coloured noun and V2-944 founding
  year as hero head — those fence other headline failures, this one
  is the description-instead-of-outcome case)**
- **V2-TBD — No plain-language value proposition between the hero and
  the first feature grid: the hero is a slogan and the next block is
  features, so the visitor must infer what the product does and for
  whom from feature names. → One section, in plain words, saying what
  it does and who it is for, before any feature grid. [JUDGE]
  (land-book; adjacent to V2-488 page-opens-with-feature-grid and
  V2-484 feature grid below the hero — those cover the grid itself,
  this covers the missing offer sentence before it)**
- **V2-TBD — No dedicated call-to-action section between the last
  content section and the footer; the only CTA lives in the nav. →
  End the page on an ask: a full CTA section before the footer, with
  the nav button as the repeat, not the only CTA. [WARN] (land-book;
  adjacent to V2-480 more than one filled CTA in the hero and V2-491
  CTA copy mismatch — those cover the hero and the wording, this
  covers the missing final ask)**
- **V2-TBD — Final CTA with no case study or named result anywhere
  above it; the page asks before it proves. → Put one named result,
  case study, or specific testimonial above the final CTA. [JUDGE]
  (land-book; overlaps V2-497 testimonials-below-pricing — same
  proof-before-ask family, different pair: this is proof before the
  final ask, V2-497 is proof before the price)**

---

## Merge notes for the parent

- All four are agent checks. None is mechanical: each needs a human
  to read the headline, the section order, and the proof on the page.
- The conversion-audit items that need traffic data (message match
  against an ad, form friction, payment trust, post-button path,
  measurement) produce no rules here — a gallery cannot check them,
  and none was forced.
- If merged, the natural home is Part F (copy) for the headline and
  value-proposition rules, and Part E or Part N for the CTA-section
  and case-study rules — or a small "Landing page flow" subsection
  under Part M next to the Hero-Centric and Social Proof-Focused
  subsections, since all four are about page flow rather than one
  element.

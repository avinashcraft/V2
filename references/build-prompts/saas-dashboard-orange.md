# Build prompt: SaaS dashboard, orange risk radar (`saas-dashboard-orange`)

Source: see staging/references/SOURCES.md

A commercial real-estate loan and risk cockpit for investors and lenders: serious and trustworthy, with warm editorial photography softening the black, white and orange chrome.

## Tokens

| Token | Value | Notes |
|---|---|---|
| Background | #F7F7F7 | Off-white; white cards sit on it |
| Surface | White cards | Thin dividers, small expand icons |
| Text | #000000 | Black; headings large, tight, bold |
| Accent | #FF8800 | Vivid orange; the primary accent |
| Low risk / Base | #5EEC60 | Bright mint green; Base / Low risk / Performing |
| Dividers / grey | #C8C8C8 | Grey, RGB 200, 200, 200 |
| Editorial warmth | Not recorded as hexes | Blush and dusty-rose and peach-pink gradients, terracotta-pink, warm amber dusk photography; this warmth lives in the editorial and photography layer, not in the app chrome |
| Display font | Urbanist 700 | Headings large, tight, bold, black |
| Body font | Urbanist 400 | Labels small and grey; key numbers large and bold; weights Light, Regular, Medium and Bold are recorded |
| Spacing / radius / shadow | Not recorded | Falls back to vibe defaults |

## Layer stack

Top to bottom:

- Top nav bar: a horizontal nav, not a sidebar. Links: News, Properties, Leasing, Sales, Tenants, Professionals, My Loans (active), Markets. Plus a black square settings button.
- Pill tabs below the nav: Summary (solid black, active), Loan Performance, News.
- KPI strip: SF RBA 322,471; AC LOT 179.49; Remaining Term 42 Mos; Risk Rating 5, Average (orange); Debt Yield 9.6%.
- Hero: the Risk Rating radar, or spider chart. Five axes: DSCR, Market, Borrower, Tenant, LTV. A Base green blob against a Stress orange blob. Risk is the hero, not a footnote.
- Lifetime expected-loss card: Base 1.3% and Stress 3.2%, shown as percentages and dollar amounts. These are the reference's example figures; replace them with the brief's real data.
- Initial / Current / Market triad cards: LTV 61.5% / 53.4% / 49.3% and DSCR 1.94 / 2.31 / 2.51. Three numbers for the same metric, side by side. These are the reference's example figures; replace them with the brief's real data.
- Example property block: one example property with a name, a loan ID and a value. The reference's own property name, loan ID and value are not reused here; the brief supplies its own.
- Background: #F7F7F7 off-white with white cards. Editorial photography (dusk imagery, investor quotes) adds warmth outside the app chrome.
- Starburst / asterisk mark: used as the logo, the app icon, the orbital centre and the poster motif. One mark, reused everywhere.

## Motion

No live motion was observed. The source is static images; interaction is implied only: tabs, a 1/2 Problem/Solution toggle, filters, carousel arrows, expand icons. So this build takes the vibe-default motion instead: one 350ms load entrance, Lenis smooth scroll.

## Responsive tiers

- Desktop: the layout above, top nav, white cards on #F7F7F7.
- Mobile (recorded): a 5-icon bottom nav (Home orange active, shield, chart, $, profile) plus a floating black DSCR card.
- Tablet: not recorded. Falls back to vibe defaults: 1120px container, nav collapses to hamburger at 720px and below.

## Acceptance check

1. Palette exact: #F7F7F7 background, #000000 text, #FF8800 accent and #5EEC60 low-risk green are all present.
2. No dark left sidebar: navigation is a top horizontal bar.
3. The risk radar is the hero: five axes (DSCR, Market, Borrower, Tenant, LTV) with a Base green blob against a Stress orange blob.
4. The Initial / Current / Market triad is shown on LTV and DSCR.
5. Urbanist is used for headings and body; headings are large, tight, bold and black.
6. The starburst mark is used as the logo and repeated as a motif.
7. The hero headline is readable without JavaScript.
8. No placeholder brackets anywhere; all figures come from the brief, not from the reference's example data.
9. Mobile shows the 5-icon bottom nav with a floating black DSCR card.

## Gaps

- Motion: none observed, implied only; the build uses vibe-default motion.
- Spacing, radius and shadow values: not recorded.
- Editorial warmth colours: no hexes recorded; they live in photography, not in tokens.
- Photography assets: none supplied; the brief must supply its own imagery.

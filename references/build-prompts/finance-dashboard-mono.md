# Build prompt: Personal finance dashboard (`finance-dashboard-mono`)

Source: see staging/references/SOURCES.md

A restrained monochrome personal-finance dashboard: white canvas, near-black sidebar and card, pale blue-grey panels, rounded geometry everywhere, and data doing the talking.

Do not match stock-market or trading briefs to this reference. The source title says stock market, but the screen is a general personal-finance dashboard: balance, savings, deposits and withdrawals, invoices, expenses, cards, transfers, recent transactions. There is no ticker, watchlist, stock symbols, share prices, candlestick chart, buy or sell, or market news.

## Tokens

| Token | Value | Notes |
|---|---|---|
| Palette | No hexes recorded | The source publishes no hex values; visual descriptions only. Never invent them |
| Canvas | Visual description only | Clean white canvas |
| Dark | Visual description only | Near-black / charcoal: sidebar, headline, primary card, Invest bars, donut segments |
| Panels | Visual description only | Pale cool blue-grey panels |
| Labels | Visual description only | Mid-greys for labels |
| Gains / losses | Visual description only | No green or red for gains and losses, no brand colour; even plus and minus amounts are black |
| Accent | Visual description only | The only tiny accent is an orange / red notification dot on the bell; no hex recorded |
| Font | No name recorded | Bold geometric rounded sans throughout. The font name is not stated on the page; do not guess it |
| Headings | Style only | "Financial" lighter and smaller above "Dashboard" very large and extra-bold |
| Labels and amounts | Style only | Section labels small and bold; amounts large, bold and tabular; supporting labels small, regular and mid-grey; all-caps only for small details ("CREDIT CARD", "Exp") |
| Spacing / radius / shadow | Not recorded | Rounded geometry everywhere: donuts, pills, rounded cards, rows and bars, no sharp-cornered tables; no values stated. Falls back to vibe defaults |

## Layer stack

Four vertical zones, left to right:

- Zone 1, far-left narrow near-black icon-only sidebar: an abstract logo (two overlapping white teardrop / leaf shapes), five line icons, no labels: Home (active, white, with a small white pill or tab protruding from the sidebar edge), apps / grid, pie chart, wallet, document.
- Zone 2, left account column, very pale grey: current amount with Deposit and Withdraw, each with a donut and an arrow; Credit Limits and Online Limits as small white cards with chevrons; an invoice list with round avatars plus a pale blue-grey "View All Invoice" button.
- Zone 3, centre main column, white: large heading "Financial / Dashboard"; a Savings line chart with a Weekly dropdown (thin jagged black line, a black "Highest" tooltip on the peak plus a dotted vertical guide); a Transaction grouped bar chart (Invest black bars against Expense pale blue-grey bars, the tallest pair labelled with percentages); an Expense 2 by 2 figure grid (Household, Utility Bill, Food, Entertainment); a promo card with a "Let's Try" button plus a black line illustration of a person with a laptop, cropped by the card edge.
- Zone 4, right column, very pale grey: a minimal top bar (bell with a small orange / red dot, round avatar, chevron; no search, no in-app top nav); a credit-card carousel (solid black card front, overlapping circles, masked number, "CREDIT CARD", expiry, a second pale blue-grey card peeking out behind); Bank Transfer and Global Transfer as white rounded rows with a right-arrow; a Last Transaction list.
- All figures, names, invoice numbers and dates must come from the brief. The source mockup's own data is inconsistent (spelling slips, a repeated name, two identical transactions, all transactions on the same date); do not copy it.

## Motion

No motion was shown. The source is a single static image: no video, GIF or prototype. Interactions are implied only: Weekly dropdown, tooltip, transfer arrows, View All button, card carousel, bell, avatar menu, sidebar nav. So this build takes the vibe-default motion instead: one 350ms load entrance, Lenis smooth scroll.

## Responsive tiers

Desktop only is recorded: the four-zone layout above. Tablet and mobile behaviour is not recorded. Falls back to vibe defaults: 1120px container, nav collapses to hamburger at 720px and below. On small screens the four zones stack; the icon sidebar becomes the collapsed nav.

## Acceptance check

1. Monochrome only: white, near-black, pale blue-grey, mid-greys; no green or red for gains and losses; amounts in black.
2. Four vertical zones in order: icon sidebar, account column, centre main, right column.
3. The black sidebar and the black card bookend the white centre; the card is a hero object.
4. Rounded geometry everywhere: donuts, pills, rounded cards, rows and bars; no sharp-cornered tables.
5. Fine details are present: the protruding active-tab pill, the Highest tooltip with a dotted guide, the tallest-bar percentage callouts, the peeking second card.
6. Mixed media is present: data visualisation plus hand-drawn line illustration plus photo or initial avatars.
7. Spelling is correct and data is consistent; the source mockup's typos and duplicate rows are not copied.
8. No placeholder brackets anywhere; no invented hexes or font name.

## Gaps

- Palette hexes: none recorded.
- Font name: unknown; style only.
- Layout: four-zone desktop; no template variant yet.
- Motion: none shown; the build uses vibe-default motion.
- Responsive behaviour below desktop: not recorded.
- Spacing, radius and shadow values: not recorded.
- Data: the source is a concept mockup with inconsistent example data; real figures must come from the brief.

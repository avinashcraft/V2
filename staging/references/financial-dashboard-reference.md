# Stock Market Desktop Application UI — named reference

- **Id:** `financial-dashboard` (registry:
  `staging/references/index.json`).
- **Source:** https://www.behance.net/gallery/140921729/Stock-Market-Desktop-Application-User-interface
- **Author:** fenil kakadiya, Behance.
- **Published:** 4 Apr 2022.
- **Read:** the browser read the module — a single static image only.
  This file records only what that image showed — nothing is
  invented or approximated. Where the page states no value, that is
  recorded as unknown, not filled in.

## MISMATCH — record it, do not hide it

The title says Stock Market, but the screen is a general
personal-finance "Financial Dashboard" — balance, savings,
deposits/withdrawals, invoices, expenses, cards, transfers, recent
transactions. There is NO ticker, watchlist, stock symbols, share
prices, candlestick chart, buy/sell, or market news. As a
stock-market UI it is incomplete; as a finance dashboard it is
polished.

**Do NOT match stock-market / trading briefs to this reference** —
the screen has no market data. Match personal-finance, banking and
finance-dashboard briefs.

## Layout (four vertical zones)

1. **Far-left narrow near-black icon-only sidebar** — abstract logo
   (two overlapping white teardrop/leaf shapes), five line icons,
   no labels: Home (active, white, with a small white pill/tab
   protruding from the sidebar edge), apps/grid, pie chart, wallet,
   document.
2. **Left account column, very pale grey** — "Current Amount
   $6,21,982.70", Deposit $2,18,571 + Withdraw $1,21,927 each with
   a donut and arrow, "Credit Limits $128–$2013" and "Online Limits
   $321–$1,234" small white cards with chevrons, "Your Invoice"
   list (Gregory Mcbride IN21679, Joseph Powell IN27908, Jared
   Pinto IN97624) with round avatars + a pale blue-grey "View All
   Invoice" button.
3. **Centre main column, white** — large heading "Financial /
   Dashboard", "Savings" line chart with a Weekly dropdown (Y
   0K–15K, X Sat–Fri, thin jagged black line, black "Highest"
   tooltip on the Tuesday peak + dotted vertical guide),
   "Transaction" grouped bar chart Sat–Fri (Invest black bars vs
   Expense pale blue-grey bars, tallest Tuesday pair labelled 50% /
   25%), "Expense" 2×2 figure grid (Household $14,591; Utility
   Bill $19,123; Food $21,859; Entertainment $12,724), promo card
   "Join Bigest Webinar of the Year" with a "Let's Try" button +
   black line illustration of a bespectacled man with a laptop
   cropped by the card edge.
4. **Right column, very pale grey** — minimal top bar (bell with a
   small orange/red dot, round avatar, chevron; no search, no
   in-app top nav), credit-card carousel (solid black card front,
   Mastercard-style overlapping circles, "•••• 98765", "CREDIT
   CARD", "Exp 12.25", second pale blue-grey card peeking out
   behind), "Bank Transfer" and "Global Transfer" white rounded
   rows with right-arrow, "Last Transaction" all dated 25 April
   2021 (Cameron Watkins +235.78 USD, Georgia Goddard −148.98 USD,
   Bailey Thorpe +235.78 USD, Emma Andrews −312.28 USD).

## Palette

Monochrome — clean white canvas, near-black/charcoal (sidebar,
headline, primary card, Invest bars, donut segments), pale cool
blue-grey panels, mid-greys for labels; NO green/red for
gains/losses, no brand colour — even +/− amounts are black; the
only tiny accent is the orange/red notification dot.

**NOTE: Behance publishes NO hex values for this one — the palette
is recorded here as visual descriptions, never invented hexes.**
A generate that follows this reference therefore takes its palette
from the vibe defaults and names that gap out loud.

## Typography

Bold geometric rounded sans throughout. **The font name is NOT
stated on the page — record as unknown, do not guess.** "Financial"
lighter/smaller above "Dashboard" very large extra-bold; section
labels small bold; amounts large bold tabular; supporting labels
small regular mid-grey; all-caps only for small details ("CREDIT
CARD", "Exp").

## What to take from it (apply, not store)

- **Restraint** — black-white-pale-grey; the data carries the
  screen.
- **High-contrast anchoring** — black sidebar + black card bookend
  the white centre; the card is a hero object.
- **Fine details** — protruding active-tab pill, Highest tooltip +
  dotted guide, 50%/25% bar callouts, peeking second card implying
  a carousel.
- **Rounded geometry everywhere** — donuts, pills, rounded
  cards/rows/bars, no sharp-cornered tables.
- **Mixed media** — data viz + hand-drawn line illustration +
  photo/initial avatars.

## Caveats to record

Concept mockup, not a live product — placeholder inconsistencies:
"Deposite", "Bigest", Jared Pinto listed twice, two identical
+235.78 USD transactions, all four transactions the same date,
unusual $6,21,982.70 grouping.

## Motion (honest limit)

NONE shown — single static image, no video/GIF/prototype.
Interactions only implied: Weekly dropdown, tooltip, transfer
arrows, View All button, card carousel, bell, avatar menu,
sidebar nav. A generate that follows this reference takes its
motion from the vibe defaults and names that gap out loud.

## When it leads

When a brief matches a personal-finance / banking dashboard,
`v2 generate <brief> --reference financial-dashboard` names the
reference and its gaps: palette (no hexes recorded), fonts (name
unknown), layout (four-zone desktop — no template variant yet),
motion (none shown). It leads the restraint direction and the
four-zone structure as a design target; the tokens themselves stay
vibe defaults until the reference records them. See V2-1158–V2-1159.

# SaaS dashboard, orange risk radar — named reference

- **Id:** `saas-dashboard-orange` (registry: `staging/references/index.json`).
- **Source:** see `staging/references/SOURCES.md` for the source URL
- **Author:** Rondesignlab (see SOURCES.md).
- **Published:** 27 Oct 2025.
- **Read:** the browser read all 18 modules of the gallery. This file
  records only what those modules showed — nothing is invented or
  approximated. Where the gallery shows no live motion, that is
  recorded as the honest limit, not filled in.

## Purpose

A commercial real estate loan/risk cockpit for investors and
lenders — not a property list. The dashboard answers: what is this
loan worth, how risky is it, and what happens under stress.

- **Example property:** Montecito Business Center, West Sacramento.
- **Loan ID:** 2371998.
- **Value:** $64,922,374.

## Palette (exact, from the palette module)

- **#FF8800** — vivid orange, the primary accent.
- **#5EEC60** — bright mint green. Base / Low risk / Performing.
- **#000000** — black. Text, pill buttons, logo mark.
- **Background #F7F7F7** — off-white. White cards sit on it.
- **White cards.** Grey RGB 200,200,200 (#C8C8C8).
- **Editorial warmth outside the app palette:** blush/dusty-rose and
  peach-pink gradients, terracotta-pink, warm amber dusk photography.

The app palette is restrained: one orange, one green, black,
off-white. The warmth lives in the editorial/photography layer, not
in the app chrome.

## Typography

- **Urbanist** — low-contrast geometric sans, Modernist-inspired —
  in Light / Regular / Medium / Bold.
- Headings large, tight, bold, black.
- Labels small, grey.
- Key numbers large, bold.

## Layout

- **NO classic dark left sidebar.** Top horizontal nav: News,
  Properties, Leasing, Sales, Tenants, Professionals, My Loans
  (active), Markets — plus a black square settings button.
- Pill tabs below the nav: Summary (solid black, active), Loan
  Performance, News.
- White cards on near-white, thin dividers, small expand icons.

## Signature patterns

- **Risk Rating radar/spider chart** — axes DSCR, Market, Borrower,
  Tenant, LTV — with a Base green blob vs a Stress orange blob.
- **Lifetime EL in dollars** — Base 1.3% $437,522; Stress 3.2%
  $1,101,102.
- **Initial / Current / Market triad** on LTV (61.5% / 53.4% /
  49.3%) and DSCR (1.94 / 2.31 / 2.51).
- **KPI strip** — SF RBA 322,471; AC LOT 179.49; Remaining Term 42
  Mos; Risk Rating 5 – Average (orange); Debt Yield 9.6%.
- **Starburst/asterisk mark** — used as the logo, the app icon, the
  orbital centre, and the poster motif.
- **Mobile** — 5-icon bottom nav (Home orange active, shield, chart,
  $, profile) + a floating black DSCR card.

## Motion (honest limit)

The gallery is static images — **no live motion was observed**.
Interaction is implied only: tabs, a 1/2 Problem/Solution toggle,
filters, carousel arrows, expand icons. After Effects is listed;
step 05 was animations + dev-ready mockups. Motion is NOT
demonstrated, only implied — so a generate that follows this
reference takes its motion from the vibe defaults, and names that
gap out loud.

## Vibe

Editorial fintech — serious/trustworthy (black/white, precise
percentages, risk language) but warm/human (blush pink, dusk
photography, investor quotes).

## What to take from it (apply, not store)

- **Risk-as-hero** — the risk rating and the stress comparison are
  the first thing, not a footnote.
- **The triad pattern** — Initial / Current / Market on the same
  metric, three numbers side by side.
- **Restraint** — one orange, one green, black, off-white. Nothing
  else in the app chrome.
- **Top-nav-not-sidebar** — the dashboard nav is horizontal; the
  dark sidebar is not the default.
- **Urbanist as a non-Inter geometric font choice** — a distinctive
  geometric sans for a fintech dashboard.
- **Starburst motif reuse** — one mark, used as logo, icon, centre
  and poster.

## When it leads

When a brief matches a finance / loan / risk dashboard, the dashboard's
tokens and layout lead: `v2 generate <brief> --reference
saas-dashboard-orange`. Palette (#F7F7F7 / #000000 / #FF8800) and fonts
(Urbanist) override the vibe entry; the dashboard's top nav already
matches the dashboard's layout; motion and the semantic risk colours fall
back to vibe defaults and are named in the build output. See
V2-1158–V2-1159.

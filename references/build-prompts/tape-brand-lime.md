# Build prompt: Tape brand, lime and forest green (`tape-brand-lime`)

Source: see staging/references/SOURCES.md

Playful, warm, handmade and confident: loud lime and orange energy grounded by deep forest green and cream, where the product itself is the design material.

This is a brand and showcase site, not a shop: no prices, cart or checkout. The brief supplies its own products, prices and contact details; the reference's own contact details and news dates are not reused here.

## Tokens

| Token | Value | Notes |
|---|---|---|
| Palette | No exact tokens recorded | Every brand colour is a sampled range: the crumpled-paper texture shifts the same surface a few points. Never pin an invented exact token; use the working values below and name the ranges |
| Lime | #B6FA0B to #B9FD0E | Signature lime; sampled #B6FA0B, #B8FC0D, #B9FD0E. Working value #B6FA0B. Used for the hero, ribbons, accents and active filters |
| Forest green | #013900 | Deep forest green for headline, logo and footer fields. Crumpled dark-green surfaces sampled at #0C460B, #104B0F and #084207. Working value #013900 |
| Orange | #F78411 / #F88512 | Vivid orange for the product-selector field |
| Yellow | #FFDC13 / #FCD805 | Bright yellow for pills and giant lettering |
| Label highlight | #FFFF8C | Pale yellow highlight on the hero tape-roll label |
| Hot pink | #D52C71 | Hot pink for gift wrap |
| Supporting colours | Visual description only | Pale cream / off-white cards and menu, beige / tan masking-tape strips, cardboard brown, and one colour per tape: lavender / blue-purple (cloth), orange / yellow (masking), lime green (OPP), pale olive (OPP Low Noise), coral / red-orange (stationery), sky blue (double-sided); plus royal blue on the cloth-tape detail page |
| Discipline | Rule, not a colour | Only two colours (lime plus deep green) carry the brand, and each product gets exactly one loud accent colour |
| Headline font | No name recorded | Ultra-bold, condensed, all-caps sans-serif, set enormous and tightly tracked, often with individual letters rotated, tilted or staggered on different baselines; it feels hand-set, like letters stuck down one by one |
| Label font | No name recorded | The same condensed bold caps at small size, often with a dotted leader |
| Script font | No name recorded | A loose handwritten / marker script for annotations and asides |
| Body font | No name recorded | Small, plain, sentence-case sans-serif in dark green on cream |
| Wordmark | No name recorded | White, bold, slightly italic condensed caps inside a dark-green oval / leaf-shaped badge with a small "TM" and a yellow peel curling off its lower-right edge |
| Spacing / radius / shadow | Not recorded | A consistent tactile texture system: crumpled paper on lime, dark green, orange and blue fields; cardboard; graph paper; sticky notes; gift wrap; crochet. Nothing is a flat corporate gradient. No numeric values stated. Falls back to vibe defaults |

## Layer stack

A floating header system on every page; no conventional top navigation bar:

- Top-left: a small condensed line with a dotted vertical rule. Top-centre: the oval logo. Top-right: a white tape-tab-like "PULL ME" button with a dotted top edge. Bottom-right: a pill-shaped Sound toggle (a tape-roll icon plus a speaker). A black vertical awards badge sits on the right edge of every page.

Homepage, a long full-bleed scroll-driven page, in order:

1. Hero: full-screen lime crumpled paper; a giant dark-green headline with the logo tucked into it; a large tape roll rising from the bottom, its pale-yellow label reading origin and size; a translucent tape strip unrolls from a roll pinned at the top-centre as you scroll.
2. Everyday-moments intro: dark-green crumpled paper on the left, cardboard on the right; a headline listing everyday moments; a small line "we built for everyday moments. not industrial, just real life."; a yellow sticky note headed "TO-DO LIST"; a pink / red gift-wrapped parcel.
3. Product selector: a curved lime ribbon / marquee sweeping diagonally across a vivid orange field; a huge yellow word behind a giant tape roll, flanked by taped-on lifestyle photos; yellow pills listing uses; copy in the reference's voice ("Always ready for school projects, quick labels, and weekend crafts. Easygoing. Comes off clean. No drama."); a circular white "EXPLORE" badge with a dotted border; "ROLL IT!" handwritten beside a small roll.
4. Pinned sequence: giant words fill the screen in turn (TO CREATE, TO FIX, TO PROTECT), with tape rolls overlapping the letters and a taped-on photo card per word, each with a short line.
5. Closer: "LET'S MAKE IT STICK! / For everything that matters." over a photo of six rolls held in someone's arms.
6. Footer: dark-green crumpled paper with a curved lime tape strip across the top; centred logo; footer links in lime condensed capitals; giant lime "STICK BY YOU"; tape rolls used as decoration; socials as lime circles with dark icons.

Other pages:

- About: lime crumpled paper; a huge tilted headline; a handwritten note; a collage of an old logo sheet, a newspaper and a factory-building photo, all "taped" in place; then the story and the CLEARER / EASY TO CHOOSE / RECOGNISABLE / MORE HUMAN statements.
- Products ("PICK YOUR PLAYER"): six circular pack labels overlapping in a row, each with its own colour, hang-hole, barcode, origin line, and a one-line use. The six tapes are a "family" with names, personalities and "super powers": cloth tape is the fixer, practical, no-drama and quietly heroic.
- Product detail: the whole page takes that tape's colour; a giant word behind a giant roll; sections: the siblings (hover to explore the colours), super powers, the tape at work (photos), and a next-up link.
- News ("WHAT'S ROLLING") on dark green, with a small pill and a handwritten aside; a highlight card (cream, with a photo, a big date and a lime arrow button); filters in large type with dotted lime separators; cream story cards with a dotted rule and a lime arrow.
- Contact: lime crumpled paper; the headline set on a curve / arc; a dark-green "GET IN TOUCH" pill; a cream "DROP US A MESSAGE" card with a dotted lime top edge and fields NAME, COMPANY, PHONE NUMBER, EMAIL, MESSAGE, and a SEND button; a yellow note card taped on with masking tape giving the email and phone.

## Motion

Observed live on the site. No template recipe exists for it yet, so the build names that gap and uses the vibe-default motion (one 350ms load entrance, Lenis smooth scroll) where no recipe exists. Exact delays, durations and easings were not recorded; the table records what was seen and marks the rest as not recorded.

| Element | Trigger | Delay | Duration | Easing | From to |
|---|---|---|---|---|---|
| Page-open wipe | Page load | Not recorded | Not recorded | Not recorded | Full-screen wipe, then the content reveals: a lime screen with the logo on the homepage, rainbow curved bands on Products, a blue wipe on the product detail page |
| Hero tape strip | Scroll | Not recorded | Not recorded | Not recorded | The hero tape roll unrolls a translucent strip as you scroll |
| Curved marquee ribbon | Scroll | Not recorded | Not recorded | Not recorded | The lime ribbon moves across the orange section |
| Pinned word sequence | Scroll, pinned | Not recorded | Not recorded | Not recorded | Giant letters and rolls slide, rotate and overlap while the sequence is pinned |
| Product selector re-theme | Click / select a tape | Not recorded | Not recorded | Not recorded | The whole section re-themes: background colour, giant roll, photo cards, use pills and copy change |
| "PULL ME" menu | Click | Not recorded | Not recorded | Not recorded | A cream menu panel pulls down like a strip of tape, listing pages in large dark-green type with small thumbnails and lime arrow buttons; clicking again closes it |
| Hand cursor | Hover over interactive areas | Not recorded | Not recorded | Not recorded | A small hand-shaped cursor graphic appears |
| Sound toggle | Click | Not recorded | Not recorded | Not recorded | Sits bottom-right on every page; not turned on in the reference |
| News filters | Click | Not recorded | Not recorded | Not recorded | Switches between the filter views |

Navigation is by these tabs and the footer links: no search, account or shop.

## Responsive tiers

Not recorded. Falls back to vibe defaults: 1120px container, nav collapses to hamburger at 720px and below.

## Acceptance check

1. Lime plus deep green carry the brand (working values #B6FA0B and #013900, ranges named); each product gets exactly one loud accent colour.
2. The product is the design material: unrolling strips, taped-on photos and notes, peeling corners, a "PULL ME" tab, pack labels reproduced at giant scale.
3. One consistent tactile texture system: crumpled paper, cardboard, graph paper, sticky notes, gift wrap; nothing is a flat corporate gradient.
4. No conventional top nav: the floating header system (line, oval logo, "PULL ME" tab, sound toggle) is on every page.
5. The six products are a "family" with names, personalities and "super powers", not a thumbnail grid.
6. Headlines are ultra-bold condensed all-caps with letters rotated, tilted or staggered like hand-set type.
7. The motion gap is named: observed live, no template recipe yet.
8. No placeholder brackets, no prices, no cart: the reference is a showcase site, not a shop; no invented hexes or font names.

## Gaps

- Palette exact tokens: sampled ranges only; no single exact token exists to pin.
- Font names: none published; styles only.
- Layout: floating-header-scroll; no template variant yet.
- Motion recipes: observed live, no template recipe yet.
- Spacing, radius and shadow values: not recorded.
- Responsive behaviour: not recorded.
- Contact details, news content and product data: must come from the brief, not the reference.

# Landing gallery extraction — landing-page patterns (2026-11-27)

Avinash sent the landing gallery site (see SOURCES.md §2) and said: take everything useful
from this one too. This one is different from the libraries: Land-book
is a curated gallery of landing-page designs for inspiration, not a
code library. There is no code to install and no smoke test to run.
The job here is patterns and references.

**Copying rule (hard, V2's locked rule):** the designs shown belong to
their owners. Study them and write fresh specs in V2's own words with
"Reference: <url>, inspired by" credit. Never download or copy their
HTML, CSS, images, logos, or text. Only patterns and knowledge are
extracted here. Nothing in this file is copied from any page.

## What Land-book is

A human-curated gallery of live website designs, published as
full-page screenshots, updated daily. Each entry shows the whole page,
the category, the credited designer or studio, a save counter, a
10-colour palette pulled from the page, style tags, a section
breakdown, and the page's headlines with intent tags. Old versions of
a site are kept as History.

**Size (reported, not counted from the site itself):** over 20,000
sites and about 200,000 sections, per independent write-ups. The site
paginates and gates counts behind Pro, so these are reported numbers,
not a count I made.

**How it is organized:**
- Main gallery categories: Landing, Portfolio, Blog, Ecommerce, Other.
- Page-type tags: About Us, Pricing, Case Study, and more.
- Filters: colour, style, industry, platform, technology, typography,
  plus full-text search.
- Themed collections besides whole sites: Sections (reported as 15
  section types such as Hero, Pricing, Testimonial, Footer), Motion,
  OG Images, Mobile, Headlines.
- Boards: save entries to boards. Free plan allows 3 boards and limits
  categories, sections, filters and search results. Pro is reported at
  $6 a month billed yearly ($72 a year) or $9 billed monthly, adding
  unlimited boards, mobile previews, old versions, and screenshot
  downloads. (Prices from a third-party round-up, not verified on the
  site itself.)
- A template marketplace sells website templates (prices $24–$129 seen
  in listings) and a designer directory lists designers for hire.

**What each entry page gives a designer:** the section order of the
page (Hero, Features, Testimonial, Stats, CTA, Footer, and so on),
the headlines with intent tags (Vision, Outcome, Problem, Invitation,
Differentiation, Positioning, Description, Friendly, Bold, Minimal,
Informational), and the extracted palette. That is the whole working
method of this file: read the section order and the headline intents,
not the pixels.

## Pages studied in detail

Four entries, all read on 2026-11-27 from their Land-book pages
(Reference links below; the live sites were not opened — the patterns
below come from Land-book's own section, headline, colour and tag
data):

1. **Questrade — "Tilt finance in your favour"** (finance, service).
   Reference: https://land-book.com/websites/103384-questrade-tilt-finance-in-your-favour
   13 sections, 8 headlines. Section order: Hero, Features (six
   blocks), Testimonial (twice), Stats, Call to action, Footer.
   Tags: Serif, Background Video, Big Footer, Big Type in Footer.
   Palette collapses to near-black, off-white, and sage greens.
2. **Baseten — "The platform for inference, training, and execution"**
   (AI infrastructure, SaaS).
   Reference: https://land-book.com/websites/103291-the-platform-for-inference-training-and-execution-baseten
   7 sections, 2 headlines, 2 history entries. Section order: Hero,
   Value proposition, Features, Case study, Resources, Call to action,
   Footer. Tags: Sans Serif, Big Footer, Big Type in Footer.
   Palette: pale mint, pale blue, pale green, one blue.
3. **Pylon — "Agentic B2B Support"** (AI SaaS, B2B support, Webflow).
   Reference: https://land-book.com/websites/103337-pylon-agentic-b2b-support
   9 sections, 5 headlines. Section order: Hero, Brands, Features
   (three blocks), Testimonial, Resources, Call to action, Footer.
   Tags: Bright Colors, Background Video, Cards, Big Footer.
   Palette: one violet family plus pale lavender.
4. **Kindle Energy** (tech, service).
   Reference: https://land-book.com/websites/95575-kindle-energy
   Tags: Background Video, Animation, Parallax. CTA "Start for free".
   Palette: dark navy plus warm greys. Fewer fields listed than the
   other three, so it is used here only for the video/motion tags.

High-save pages seen in the "More like this" lists (save counts are a
rough popularity signal, not a quality verdict): Worklife (110),
FSCO (127), Pio (124), Jasper (113), Secfi (74), Sensei (58),
WorkMade (65), Anthropic (28), Leapsome (48).

## Patterns — what the strong pages do

Judged through the landing-page-conversion-audit lens (message match,
above the fold, offer clarity, friction, trust at the moment of
payment, path after the button). No traffic or conversion numbers
were available for any page, so every claim below is structural —
what the page shows — not a measured lift.

### 1. The section order is nearly the same everywhere

Hero → (Brands or Value proposition) → Features → (Stats /
Testimonial / Case study) → Call to action → Footer. All three
detailed pages follow it; the only variation is which proof block
sits in the middle. Questrade puts Stats late and Testimonials twice;
Baseten puts Case study before Resources; Pylon puts Brands right
after the hero. Nothing in the strong set opens with a feature grid
or a pricing table — V2-488 already fails that, and Land-book
confirms the rule from the other side: the pattern is real.

### 2. A dedicated call-to-action section sits right before the footer

All three detailed pages have a "Call to action" section of their
own, separate from the nav button. The page does not end on content;
it ends on an ask, and the footer comes after the ask. The nav CTA
is the repeat, not the only CTA.

### 3. Proof sits before the ask, not after it

Baseten runs Case study, then Resources, then the CTA. Pylon runs
Testimonial, then Resources, then the CTA. Questrade runs
Testimonial and Stats before the CTA. The order is always proof,
then ask. V2-497 already covers testimonials before pricing; the
same proof-before-ask shape holds for the final CTA too.

### 4. Strong heroes state an outcome or a problem, not a category

Land-book tags each headline by intent, and the split is visible:
- Outcome / Problem: "Stop doing the work. Start directing agents."
  (Pylon), "For ambitious Canadians" (Questrade), "Fast-track your
  goals" (Questrade), "Your unfair advantage" (Questrade).
- Description only: "Pylon: Agentic B2B Support", "The platform for
  inference, training, and execution" (Baseten). These tell the
  visitor what the product is, not what changes for them.
- Invitation: "Let's get to work" (Pylon) — used for the CTA
  headline, not the hero.

The rule of thumb that falls out: the hero headline should carry an
outcome, a problem, or a named audience. A category description
belongs in the subhead or the nav, not the headline.

### 5. A plain-language value proposition sits between the hero and the features

Baseten has an explicit Value proposition section right after the
hero — one section that says what the product does, for whom, in
plain words, before any feature grid. Questrade and Pylon do not
have a section with that name; their heroes carry the weight
instead. The audit lens calls this offer clarity: a stranger should
answer "what is it, who is it for" in five seconds. A page whose
hero is a slogan and whose next block is a feature grid forces the
visitor to infer the offer from feature names.

### 6. The 10-colour palette collapses to one accent family

Every page's extracted palette has ten colours, but they collapse
to two or three families plus neutrals: Questrade is near-black,
off-white, sage green; Pylon is one violet family plus pale
lavender; Baseten is pale mint/blue/green plus one blue. This is
V2-022 (one accent hue) confirmed from the outside: the strong
pages do not spread colour across families.

### 7. Big type in the footer

Questrade and Baseten are both tagged "Big Footer" and "Big Type in
Footer". The footer is not small grey links only; it carries an
oversized wordmark or a final line. This is brand reinforcement at
the last screen, not a conversion element — recorded here as
inspiration, not as a check.

### 8. Background video and motion are hero dressing, not the argument

Questrade, Pylon and Kindle Energy are all tagged Background Video;
Kindle Energy adds Animation and Parallax. In every case the video
sits behind a headline that already says the thing. The motion never
carries the message on its own. V2-166 (reduced motion) and V2-483
(hero image weight) already fence the failure modes.

### 9. Resources give the undecided visitor somewhere to go

Baseten and Pylon both run a Resources section (docs, blog,
changelog links) before the CTA. It is the escape valve for the
visitor who is not ready to buy: a next step that is not "leave".
Recorded as inspiration — it is funnel design, not a page check
V2 can fail on its own.

### 10. History shows headlines evolve

Baseten keeps two older versions on Land-book: "Machine learning
infrastructure", then "Turn ML models into full-stack apps", now
"The platform for inference, training, and execution". The product
did not change as fast as the headline did. For Enma's own work:
keep old versions of a page to compare headline changes against
each other instead of rewriting from memory.

## What V2 can take

Four genuine candidate rules, in `land-book-rules-candidates.md`.
Everything else above is either already covered by V2 (section
order, one accent, testimonials before pricing, hero CTA count,
reduced motion, hero image weight — checked against the rules file
before writing) or inspiration rather than a check (big footer type,
resources section, background video). The audit lens items that need
traffic data — message match against an ad, form friction, payment
trust, post-button path, measurement — cannot be checked from a
gallery at all, and no rule was forced from them.

## What Enma can use herself

Named references, not vague advice. All links are Land-book entry
pages (Reference: <url>, inspired by).

- **Portfolio v2 section order** — Baseten's order (Hero → Value
  proposition → Features → Case study → Resources → CTA → Footer)
  is the template for the portfolio's services and case pages:
  Reference: https://land-book.com/websites/103291-the-platform-for-inference-training-and-execution-baseten
- **Portfolio v2 colour discipline** — Questrade's system
  (near-black, off-white, one sage-green family; serif headlines)
  is the model for a page that needs one accent family and a
  big-type footer:
  Reference: https://land-book.com/websites/103384-questrade-tilt-finance-in-your-favour
- **Client landing pages (coaches and clinics)** — Pylon's shape:
  problem-led hero headline ("Stop doing the work. Start
  directing agents."), brands strip right after the hero,
  invitation-style CTA headline ("Let's get to work"), demo CTA:
  Reference: https://land-book.com/websites/103337-pylon-agentic-b2b-support
- **Naming the audience in the headline** — Questrade's "For
  ambitious Canadians" is the model for a clinic/coach hero that
  names the reader ("For busy clinic owners…", "For coaches
  who…") instead of describing the service.
- **Demo #1 (AI receptionist) page** — Pylon's problem/outcome
  headline structure plus Baseten's value-proposition section:
  one plain sentence saying what the receptionist does and for
  whom, placed between the hero and the first feature block.
- **Before writing any hero** — open Land-book's Headlines
  collection and sort outcome/problem headlines against
  description-only ones; write the hero in the outcome set.

## Gaps and things not verified

- Site totals (20,000+ sites, ~200,000 sections) and Pro pricing
  ($6/month yearly, $9 monthly) come from independent write-ups,
  not from a count or a price page I could open — the site's own
  /about page returned 404, and counts are gated behind Pro.
- The Sections collection is reported as 15 section types; I did
  not open the collection page itself to count them.
- No traffic or conversion numbers exist for any page in a gallery,
  so no pattern here is a measured lift — all of it is structural.
- The live sites behind the entries were not opened; patterns come
  from Land-book's section, headline, colour and tag data only.
- Save counts are a popularity signal inside Land-book, not a
  quality verdict — a page can be saved for its visuals while its
  conversion structure is weak.

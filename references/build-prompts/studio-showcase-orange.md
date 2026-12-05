# Build prompt: Boutique studio showcase (`studio-showcase-orange`)

Source: see staging/references/SOURCES.md

A warm, playful, confident boutique studio site: cream and one vivid orange, giant condensed type, a looping squiggle everywhere, and jokes treated as headlines.

## Tokens

| Token | Value | Notes |
|---|---|---|
| Background | #F8EEE8 | Warm cream / pale peach-pink, dominant; sampled from rendered pixels, not a published brand swatch |
| Accent | #FF5400 to #FD5902 | Vivid orange-red, a sampled range, not one exact hex. Sampled #FF5400 on a headline and #FD5902 / #FE5701 on the footer. Use #FF5400 as the working accent and name the range; never pin an invented exact token |
| Text | No hex recorded | Near-black for body text, buttons and line illustrations; no hex sampled, recorded as a description only |
| Pills and footer type | No hex recorded | Off-white / cream for pills, footer type and the giant footer wordmark; no hex sampled |
| Project colours | Not part of the chrome | Other strong colours (pink, blue, teal, purple, red packaging) exist only inside the project photography and artwork, never in the site chrome; deliberate two-colour restraint |
| Headline font | No name recorded | One tight condensed geometric grotesque family throughout: very large bold uppercase tightly-tracked headlines, often split across lines, black and orange words alternating |
| Label font | No name recorded | Short orange uppercase section labels |
| Body font | No name recorded | Cleaner smaller regular grotesque for body copy, buttons and captions |
| Wordmark | No name recorded | Custom, in the same condensed style; the "W" is formed from continuous loops |
| Devices | Style only | Letter-spaced small caps, pill labels overlapping headlines, oversized display sizes; headlines fill most of the viewport width |
| Spacing / radius / shadow | Not recorded | Large rounded-corner image cards with soft consistent radii, generous margins, few elements per screen; no numeric values stated. Falls back to vibe defaults |

## Layer stack

Top to bottom:

- Preloader: a pale pink / cream screen with a thin orange line that draws itself into a looping squiggle, then reveals the page.
- Minimal floating header, not a full bar: left, white pill buttons "Work" and "About us"; centre, the wordmark in orange; right, small black text hours plus a black pill "Let's Talk" button with an orange circle containing a diagonal arrow. The same header and the same large orange footer repeat on the Work and About pages.
- Hero: a huge two-line headline in black and orange alternating words, on cream; small orange labels ("Independent studio", "Branding and design"); a small orange outlined star; below, a dense playful collage in rounded-corner tiles and cards (mascot illustrations, graphics, artwork); a black "Let's Talk" pill and an orange "Scroll" pill at the foot.
- Curved marquee directly under the hero: a wide orange band arched upward in the middle, repeating white text with small paw-print icons.
- "A BIT ABOUT US": a large statement in mixed black and peach / orange type, followed by three short character lines.
- "FEATURED PROJECTS / SELECTED WORKS": a three-column grid of six large rounded-corner project images. Each card has a small round brand mark, a condensed black project name, an orange category line, and a small orange circular diagonal-arrow button. Below the grid, a short copy line and a "See all projects" link.
- "OUR SERVICES / THIS IS OUR THING": seven services, each a large two-line condensed heading with a small black line icon plus a one-sentence description, connected by one continuous thin orange squiggle / loop line winding down the page.
- "TESTIMONIALS / APPARENTLY, THEY LIKE US": a full-width heavily rounded orange panel; testimonials as a fanned stack of white cards (the next cards peek out, slightly rotated, behind the top one), quote in orange, client name and role in black. The brief supplies its own testimonials; the reference's own client names are not reused here.
- "FREQUENTLY ASKED QUESTIONS / THINGS YOU MIGHT ASK": ten collapsed questions in large type with "+" controls. Example questions from the reference: "What kind of projects do you take on?", "How much does a branding project cost?", "Can you work with a brand that already exists?", "Do you work with clients outside our home country?", "What's with all the cats?"
- Footer / closing CTA: a full-bleed vivid-orange section with a faint large looping-squiggle pattern; left, huge off-white type, a black "Let's Talk" pill, "Email us" plus the studio email; right, Main Menu (Work, About us), external profile links, "Handmade by humans. Well, digitally", location, copyright; at the bottom, a giant off-white wordmark cropped by the page edge, whose "W" is drawn as two interlocking loops.
- Work page: a hero in orange, small black pills, a mascot illustration in an orange box, the same grid extended to eight projects.
- About page: a hero in huge orange type, black pills overlapping the headline, a large black / orange / cream line illustration of the founders; sections: how we started, now we are here, the team, off the clock, office rules 01 to 04 ("The brief is not set in stone", "Good ideas need space", "Pretty is not a strategy", "If it can be simple, simplify"), and a capabilities tag list.
- Copy voice: deliberately self-aware and humorous. Examples from the reference: "No funny business", "Professional overthinkers", "Nerding out on design", "Allergic to generic", "Handmade by humans. Well, digitally." Voice is treated as a headline device, not filler. The brief supplies its own copy in this spirit.

## Motion

Observed live on the site. No template recipe exists for it yet, so the build names that gap and uses the vibe-default motion (one 350ms load entrance, Lenis smooth scroll) where no recipe exists. Exact delays, durations and easings were not recorded; the table records what was seen and marks the rest as not recorded.

| Element | Trigger | Delay | Duration | Easing | From to |
|---|---|---|---|---|---|
| Preloader squiggle | Page load | Not recorded | Not recorded | Not recorded | Thin orange line draws itself into a looping squiggle, then the page appears |
| About statement colour fill | Scroll into view | Not recorded | Not recorded | Not recorded | Letters change black to peach / orange as the section enters the viewport |
| Orange marquee band | Scroll | Not recorded | Not recorded | Not recorded | Scroll-driven movement |
| Services squiggle line | Scroll | Not recorded | Not recorded | Not recorded | Squiggle visibly draws and connects the services as you scroll |
| Project images | Scroll | Not recorded | Not recorded | Not recorded | Images slide and parallax slightly within their cards |
| Hero collage and office-chair arc | Scroll | Not recorded | Not recorded | Not recorded | Large slow scroll movement |
| Testimonial stack | None (static layout) | Not recorded | Not recorded | Not recorded | Fanned stack of slightly rotated white cards; no animation recorded |
| FAQ rows | Click on "+" | Not recorded | Not recorded | Not recorded | Collapsed to expanded |
| Project card arrow button | None (static) | Not recorded | Not recorded | Not recorded | Consistent orange circular diagonal-arrow button on every card |

No video autoplay, carousel autoplay, or intrusive pop-ups.

## Responsive tiers

Not recorded. Falls back to vibe defaults: 1120px container, nav collapses to hamburger at 720px and below.

## Acceptance check

1. Two colours plus one type family only: cream #F8EEE8, orange accent (working value #FF5400, range #FF5400 to #FD5902 named), near-black text; other strong colours only inside project imagery.
2. The looping squiggle motif appears in the preloader, the wordmark "W", the services connector line, and the footer background pattern.
3. Headlines are enormous, condensed, uppercase, black and orange words alternating, filling most of the viewport width.
4. The header is a minimal floating row (pill buttons, orange wordmark, "Let's Talk" pill), not a full bar.
5. Testimonials are a fanned stack of white cards on a heavily rounded orange panel.
6. Voice is design: witty, confident copy is treated as a headline device.
7. No placeholder brackets anywhere; the hero is readable without JavaScript.
8. The motion gap is named: observed live, no template recipe yet; the build uses vibe-default motion and says so.

## Gaps

- Palette exact tokens: the accent is a sampled range, and the near-black and off-white have no sampled hex.
- Font names: none published; one family recorded as a style only.
- Layout: studio showcase; no template variant yet.
- Motion recipes: observed live, no template recipe yet.
- Spacing, radius and shadow values: not recorded.
- Responsive behaviour: not recorded.

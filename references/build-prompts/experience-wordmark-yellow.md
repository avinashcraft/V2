# Build prompt: Digital experience, giant wordmark (`experience-wordmark-yellow`)

Source: see staging/references/SOURCES.md

Confident, gallery-like, deliberately avant-garde: bone cream and black with one pale lemon accent, huge mixed sans / serif type, and no conventional navigation.

## Tokens

| Token | Value | Notes |
|---|---|---|
| Background | #EDEEE5 | Bone cream, warm and slightly green-grey; sampled directly from the rendered page, not a published brand swatch, but one consistent sample |
| Text and black fields | #000000 | Pure black: display type, menu card, hamburger, black bands, "Get in Touch" button |
| Accent | #FDF48B | Pale lemon yellow, sampled from the awards band and a button; used sparingly as the single accent: page-transition screens, menu highlight, buttons, the cursor pill, scattered letters in headings |
| White | White text on black | No hex stated beyond the black it sits on |
| Photographic colour | Not part of the UI tokens | Everything else is photographic colour: saturated greens, pink, sky blue, wine red; photography does all the colour work against the restrained black / cream / yellow system |
| Other brand colours | None | No other brand colours in the UI itself |
| Display font 1 | No name recorded | Extra-bold, tight-tracked grotesque sans: very heavy weight, almost no letterspacing; for the giant wordmark, section names and project names; all uppercase in display use |
| Display font 2 | No name recorded | High-contrast elegant serif, used in italic for selected letters inside those same words, and for italic words in the intro. The sans / serif collision inside a single word is the signature typographic device |
| Body and labels | No name recorded | Small, plain, uppercase sans in a much lighter weight; numbered section labels ("01 EXPERIENCE DESIGN") and thin dividing lines |
| Spacing / radius / shadow | Not recorded | Full-bleed, edge-to-edge, almost no margins or cards; extreme scale contrast: display type at near-viewport width against tiny 12 to 14px footer and label text; no numeric values stated. Falls back to vibe defaults |

## Layer stack

Top to bottom:

- Persistent bottom bar on every page: copyright, privacy and cookies plus a speaker / mute control on the left; social links on the right; a black square hamburger ("Open menu") at the bottom-right.
- The menu opens as a black rounded card floating at the bottom-right, with Works, About and Let's talk stacked in large white sans type, right-aligned; the current page is highlighted in pale yellow, with a tiny yellow diamond at the card's corner.
- A small serif logo at the top-right on inner pages.
- Homepage: a single full-screen composition, not a long scrolling page. A staggered horizontal marquee of project stills above a giant wordmark, with intro text at the right ("We transform ideas into immersive digital experiences", with key words picked out in yellow). Scrolling mainly drives that image marquee: imagery slides sideways at different heights and offsets, rather than revealing new sections; the hero composition repeats in a seamless loop. There is no hero image in the usual sense: the hero is the wordmark itself plus the image marquee.
- Works: a scroll-driven index of seven projects, repeated three times in a seamless loop. A thin strip of small thumbnails down the left edge; a large central image or video for the active project; project names stacked and staggered down the right, each with a large index number (01 to 07) on the left. Scrolling alternates the background between cream and black, and the active project changes as you scroll.
- About: a long kinetic-typography intro on black, then four service groups in a numbered list: 01 Experience Design (UX Strategy, Information Architecture, UX / UI Design, Interaction Design, SEO / GEO); 02 Creative Technology (AI Generative, WebGL / Real-time 3D, Gaming, AR / VR / XR); 03 Digital Experience (Websites, Digital Products, E-commerce, Apps, Platforms); 04 Interactive Spaces (Installations, Projection Mapping, Spatial Design, Immersive Experiences). Below that, a full-width yellow awards band listing the studio's awards. The footer is a full-bleed yellow panel with black "Get in Touch" and outlined "View all Projects" pill buttons.
- Contacts: headed by the giant mixed-type line "READY TO JOIN THE STUDIO?" with a small photograph, and the contact email. Below, three offices alternate black and cream bands, city name broken across lines, each with a photograph of its building; all share one phone number. The brief supplies its own offices, email and phone.
- Case study page: a full-bleed film still, a giant centred title, then Description, Features, Awards, Challenge and Solution text, a large coloured panel with the project's manifesto, a repeating marquee, a "View project" link, and a Next Project teaser.
- Content is centred or hard-right aligned rather than in a conventional grid; the Works list is deliberately staggered and off-kilter.

## Motion

Observed live on the site. No template recipe exists for it yet, so the build names that gap and uses the vibe-default motion (one 350ms load entrance, Lenis smooth scroll) where no recipe exists. Exact delays, durations and easings were not recorded; the table records what was seen and marks the rest as not recorded.

| Element | Trigger | Delay | Duration | Easing | From to |
|---|---|---|---|---|---|
| Page transition | Page load or navigation | Not recorded | Not recorded | Not recorded | Full-screen pale-yellow screen with the destination name in giant mixed type and a counting number at the bottom centre that counts up as the transition completes (ending at 100); the first homepage load shows the wordmark on cream over a black lower half with a similar counter |
| About kinetic-type intro | Page load | Not recorded | Not recorded | Not recorded | Giant yellow and white words cycle and scramble letter-by-letter on black before the page content appears |
| Homepage image strip | Scroll | Not recorded | Not recorded | Not recorded | Images slide horizontally at different heights and offsets |
| Works list | Scroll | Not recorded | Not recorded | Not recorded | The hero image swaps and the background inverts between cream and black; headings and images shift at different rates |
| Works hover pill | Hover on a project | Not recorded | Not recorded | Not recorded | A pale-yellow pill reading "View project" follows the cursor |
| Menu card and highlight | Click / navigation | Not recorded | Not recorded | Not recorded | The black card opens; the active item is highlighted yellow |
| Marquees | Continuous | Not recorded | Not recorded | Not recorded | Repeating marquee text moves |

No pop-ups, carousels with arrows, or cookie-heavy clutter beyond the initial consent banner.

## Responsive tiers

Not recorded. Falls back to vibe defaults: 1120px container, nav collapses to hamburger at 720px and below.

## Acceptance check

1. Palette exact: #EDEEE5 bone cream, #000000 black, #FDF48B pale lemon yellow; no other brand colours in the UI.
2. Typography is the identity: oversized mixed sans / serif wordmarks, with serif italic letters colliding inside sans words.
3. No conventional top navigation bar: a floating black menu card plus a fixed bottom utility bar instead.
4. The homepage is one full-screen composition (image marquee plus giant wordmark), not a long scrolling page.
5. The Works list scroll-swaps the central image and flips cream and black as you scroll.
6. Full-bleed, edge-to-edge, almost no margins or cards; extreme scale contrast between display type and tiny labels.
7. The motion gap is named: observed live, no template recipe yet.
8. No placeholder brackets anywhere; the hero is readable without JavaScript.

## Gaps

- Font names: none published; a two-typeface system recorded as styles only.
- Layout: wordmark-marquee; no template variant yet.
- Motion recipes: observed live, no template recipe yet.
- Spacing, radius and shadow values: not recorded.
- Responsive behaviour: not recorded.
- Offices, contact details and awards: the reference's own details are not reused; they must come from the brief.

# Build prompt: Design community, editorial pillars (`editorial-community-red`)

Source: see staging/references/SOURCES.md

Bold, human, playful editorial: a black-and-white base, one loud coral red, huge condensed type, vast empty white fields, and a site that behaves like a game.

## Tokens

| Token | Value | Notes |
|---|---|---|
| Palette | No exact tokens recorded | Sampled from rendered pixels, not CSS tokens. The signature red is a close range, not one single value, so the palette stays unpinned; use the working value below and name the range |
| Page | #FFFFFF | White page background |
| Text and black fields | #000000 | Black text, bars and backgrounds |
| Hero ground | #EDECEA | Warm off-white hero image ground, with grainy black #333333 |
| Accent red | #FF4848 | Working value. Sampled as a close range: #FF4848 (hero hover column and PRESS PLAY button), #FF4656 (Arena tape), #FF4645 / #FF5463 elsewhere. One red used for all accents, but a range, not one value |
| Arena blue | #0066FF | Arena tape blue |
| Neue blue | #3B8FF2 | Bright blue banner and globe area; #378DF2 and pale globe #96BBF0 sampled nearby |
| Poster colours | Sampled ranges | Magenta #9A1145 / #9B1146, pink hood #A9315C, mint green #2AF3AB; these live in the poster imagery, not in the site chrome |
| Rainbow gradient | Sampled stops | Red-orange #F37250, yellow #D9D74E, gold #FBC93B, running red to orange to yellow to green to blue; used only as a thin gradient accent under interview titles and in the footer, or in imagery |
| Discipline | Rule, not a colour | Restrained overall: a black-and-white editorial base, one red, one blue, and a rainbow used only as a thin gradient accent or in imagery |
| Display font | No name recorded | Ultra-condensed, extra-bold, all-caps display face for the hero headline, section headings, wordmark and buttons; letters very tall and narrow, tightly set, in black on white or white on black |
| Body font | No name recorded | Small, light, regular grey sans for body copy |
| Labels | No name recorded | Small uppercase, wide-tracked labels for section tags |
| Hero columns | No name recorded | Vertical bottom-to-top bold labels in the hero columns |
| Subscribe button | No name recorded | An italic condensed face for the subscribe button |
| Card titles | No name recorded | Interview-card titles are large bold mixed-case |
| Spacing / radius / shadow | Not recorded | Sections are full-width bands separated by hairline rules and vast empty white fields; no numeric values stated. Falls back to vibe defaults |

## Layer stack

A single-page homepage; the three pillars are on-page anchors, not separate pages. Order down the page:

- Preloader: a full black screen with a white wordmark and loading bar, for several seconds, on every fresh load.
- Hero: a huge black-and-white grainy abstract image (a branching, sand / ink-like form with a bright oval hole, on warm off-white) with the giant headline "WHERE DESIGN LEGENDS PLAY" over it, and four tall vertical columns at the right (HOME, CREATIVE CONTENT with a play icon, THE ARENA with a trophy icon, NEUE ACADEMY with a graduation-cap icon), labels running bottom-to-top. There is no visible header at the very top; the hero carries its own navigation.
- Below the hero: the wordmark on the left, a small grey welcome sentence on the right, and a black "SUBSCRIBE FOR EVENTS" button at the bottom right.
- Sticky header: a thin bar (wordmark left, three nav links right) that appears only once you scroll down, and disappears again after scrolling back up.
- Spotlight / About: a wide white band with a huge "SPOTLIGHT" heading in outline and a filled "ABOUT" heading, two short paragraphs, and a blue promo banner showing a globe with city labels.
- Pillar directory: three tall, mostly empty white columns divided by hairline rules, headed 01 CREATIVE CONTENT, 02 THE ARENA, 03 NEUE ACADEMY, with the labels repeated at the foot of each column: a very editorial, gallery-like index.
- Creative Content: a horizontal interview carousel (5 interviews) with large photographic cards, rainbow-gradient rules under the titles, Previous / Next controls plus "WATCH ALL". Below the carousel, a huge coral-red "PRESS PLAY" button alone in a large empty white field.
- Magnet Field: clicking PRESS PLAY replaces the button with a canvas of thousands of tiny dashes radiating from magnets, rainbow-coloured near the magnets and grey at the edges, with "MOVE THE MAGNET · CLICK TO DROP MORE" and SHUFFLE / STOP buttons. Moving the pointer moves a magnet with it and the field re-orients live around the new position; STOP restores the PRESS PLAY button.
- The Arena: a full-bleed black section with a giant white "THE ARENA" heading, crossed diagonal marquee tapes, a "DESIGN GAME" column, and a poster (pink-hooded figures with circle / square / triangle masks and player numbers). "ENTER THE ARENA" and "APPLY TO JOIN" links go to the separate Arena site.
- Previous Matches: a list of 13 matches.
- Neue Academy: a huge "NEUE ACADEMY" heading, a "JOIN NOW" black button, a dark autoplaying trailer video, and the statement that the academy is a living studio where students learn from real project files, guided by senior talent.
- FAQs: an accordion with 5 questions.
- Newsletter / footer: "JOIN OUR COMMUNITY", "JOIN US ON DISCORD", "SIGN UP", a giant white wordmark on black, a rainbow-gradient bar above the social icons, footer links (Home, Creative Content, The Arena, Neue Academy, Privacy Policy, Terms and Conditions), a contact email, and a copyright line. Note: in the reference, the footer Privacy Policy and Terms links go nowhere; do not copy that. Every footer link in the build must go somewhere real.
- The two pillar experiences live on separate external sites, not on pages of this one. The brief decides whether its own pillars are anchors or separate pages.

## Motion

Observed live on the site. No template recipe exists for it yet, so the build names that gap and uses the vibe-default motion (one 350ms load entrance, Lenis smooth scroll) where no recipe exists. Exact delays, durations and easings were not recorded, except where noted; the table records what was seen and marks the rest as not recorded.

| Element | Trigger | Delay | Duration | Easing | From to |
|---|---|---|---|---|---|
| Preloader | Fresh page load | Not recorded | Several seconds (not exact) | Not recorded | Full black screen with white wordmark and loading bar, then the hero appears |
| Sticky header | Scroll down, then back up | Not recorded | Not recorded | Not recorded | Absent at the top; appears as a thin sticky bar after scrolling down; absent again after scrolling back up |
| Hero columns | Hover on a column | Not recorded | Not recorded | Not recorded | Column fills solid coral red (#FF4848) with its black vertical label |
| Black-bar reveal | Hover | Not recorded | About 2 to 3 seconds | Not recorded | Nav labels and key phrases render by default as solid black bars hiding the text; hovering triggers a black block sweeping across, after which the label is fully legible; the other labels stay blacked out; the revealed phrase reverts to a black bar after the mouse leaves or the page is scrolled |
| Marquee tapes | Continuous | Not recorded | Not recorded | Not recorded | The crossed "// THE ARENA" tapes move; drift verified |
| Interview carousel | Click Next or Previous | Not recorded | Not recorded | Not recorded | Cards advance horizontally; no auto-advance was seen during a 3-second wait |
| Magnet Field | Click PRESS PLAY, then pointer move | Not recorded | Live | Not recorded | Thousands of tiny dashes re-orient live around a pointer-moved magnet; SHUFFLE and STOP controls; STOP restores PRESS PLAY |
| FAQ accordion | Click a question | Not recorded | Not recorded | Not recorded | The clicked answer expands while the others stay collapsed |
| Neue trailer | Page load | Not recorded | Looping | Not recorded | The video autoplays and loops |

Trade-off to record: the black-bar reveal makes the header navigation illegible until hovered. It reads as a deliberate redaction / reveal motif, but the cost is real and must be named in the build.

No page transitions were observed: the pillars are anchor jumps on one page. No custom cursor was seen outside the Magnet Field; the pointer is the normal arrow elsewhere.

## Responsive tiers

Not recorded. Falls back to vibe defaults: 1120px container, nav collapses to hamburger at 720px and below.

## Acceptance check

1. Black-and-white editorial base with one coral red (working value #FF4848, range named) and a rainbow used only as a thin gradient accent.
2. Enormous condensed all-caps headlines; huge empty white fields; hairline rules and numbered editorial labels (01 / 02 / 03).
3. No visible header at the very top; a thin sticky header appears only after scrolling down.
4. The hero carries its own navigation: four vertical bottom-to-top columns at the right.
5. The pillar directory is three near-empty columns, not three cards cut from the same template.
6. The black-bar reveal is present with its trade-off named (nav illegible until hovered); the Magnet Field works as a toy, not just a button.
7. The motion gap is named: observed live, no template recipe yet.
8. No placeholder brackets anywhere; every footer link goes somewhere real (the reference's own privacy and terms links go nowhere, and that is not copied).

## Gaps

- Palette exact tokens: the accent red is a sampled range, not one value.
- Font names: none stated; styles only.
- Layout: single-page pillars; no template variant yet.
- Motion recipes: observed live, no template recipe yet.
- Spacing, radius and shadow values: not recorded.
- Responsive behaviour: not recorded.
- The two pillar experiences live on separate external sites; the build must decide from the brief whether pillars are anchors or pages.
- Whether the black-bar default state is an intentional design or a reveal animation that only fires on hover could not be confirmed; it behaves exactly like a hover-triggered reveal and resets.

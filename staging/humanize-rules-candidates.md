# Humanize rule candidates — new Part F text-slop rules

Eight rules, all grounded in the detection-panel signals from
`staging/references/humanize.md`. Four extend Part F in its own free slots
(V2-156–V2-159, directly after V2-155); four more form a new subsection,
Part F2, in the free range V2-206–V2-209, because Part F's own block
(140–159) is full and the next block (160–175) belongs to Part G. No
existing ID is reused, nothing is renumbered. All IDs were checked free
against `staging/detection-rules-v1.md` on 2026-11-26 (685 rules).

## Part F extension (V2-156–V2-159)

- **V2-156 — Invisible characters in page text: zero-width spaces, word
  joiners, soft hyphens, BOM, any other Unicode format character. → Delete
  them; a keyboard never types one. [FAIL] (ig-human humanize.py pass 1;
  detect.py FINGERPRINT)**
- **V2-157 — Curly quotes, the ellipsis character, or hard spaces in page
  text. → Straight quotes, three dots, normal spaces. [WARN] (ig-human;
  detect.py FINGERPRINT)**
- **V2-158 — Sentence lengths near-uniform across a section: variation
  under 0.35 with 4 or more sentences. → Break one sentence in half; let
  another run long. [WARN] (detect.py BURSTINESS; GPTZero burstiness)**
- **V2-159 — No contractions and no first or second person in 25 or more
  words of copy. → Write like you talk, or write down why the brief pins
  a formal register. [WARN] (detect.py VOICE)**

## Part F2 — Detection-panel signals (V2-206–V2-209)

- **V2-206 — Rule-of-three triads ("fast, friendly, and reliable."). →
  Two items or four; three is the model's default rhythm. [WARN]
  (ig-human structures triad)**
- **V2-207 — Staged reveals: "In summary", "In conclusion", "Here's what
  I learned", one-word question lines ("The result?"). → State the point
  directly; answer inline. [WARN] (ig-human structures in-summary,
  heres-what, the-result)**
- **V2-208 — Hashtag walls (5 or more tags on one line) or engagement
  bait ("follow for more", "tag someone", "double tap if") in page copy.
  → Cut them; say what the page does. [WARN] (ig-human structures
  hashtag-wall, engagement-bait, follow-bait)**
- **V2-209 — A section of 100 or more words with no number, name, date,
  or concrete noun. → Add the real specific, or cut the section. [JUDGE]
  (detect.py SPECIFICITY; GLTR)**

## Why these eight, and what they do not duplicate

- V2-156 is new. No rule covers invisible characters. It is a FAIL
  because it is the most mechanical tell in generated text: a keyboard
  never produces these characters, so one is enough.
- V2-157 covers the rest of the typographic fingerprint. V2-150 already
  covers em dashes; this one covers curly quotes, the ellipsis character,
  and hard spaces, which V2-150 does not name.
- V2-158 is not V2-145. V2-145 covers staccato stacking (short sentences
  in a row). V2-158 covers the opposite failure: every sentence the same
  medium length. Both read machine-made, for opposite reasons.
- V2-159 is new. No rule covers voice. It is a WARN, not a FAIL, because
  a formal register (legal, medical) can justify zero contractions, but
  the reason has to be written down.
- V2-206 is not V2-146. V2-146 covers binary contrasts ("Not X, it's
  Y"). V2-206 covers triads, the model's other default shape.
- V2-207 complements V2-147. V2-147 covers throat-clearing openers
  ("Here's the thing", "The truth is", "It turns out"). V2-207 covers
  the closers and staged reveals V2-147 does not list ("In summary",
  "Here's what I learned", "The result?").
- V2-208 covers copy, not chrome. Emoji bullets are already covered by
  V2-111 (any emoji line fires it), so V2-208 only adds hashtag walls
  and engagement-bait phrases, which no rule covers.
- V2-209 is a JUDGE rule on purpose. Specificity needs a human eye: a
  number with no source is V2-142, not a pass. No mechanical check is
  proposed for it.

## Scoring note (for the parent at merge time)

V2-156 is a FAIL, so it costs 5 points per line it fires on, like V2-141.
The six WARNs cost 2 points each. V2-209 is JUDGE and never touches the
mechanical score. Fixture impact was checked on 2026-11-26: none of the
seven mechanical checks fires on clean.html, slop.html, or
script-noise.html, so clean stays 100/100 and slop stays 21 FAIL / 10
WARN after the patch lands. Re-run the suite after merging anyway.

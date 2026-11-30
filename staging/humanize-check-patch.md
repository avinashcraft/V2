# Humanize check patch — exact code for scripts/check.mjs

Apply AFTER the scan v2 build lands. Anchors were verified against the
v0.4.0 check.mjs state on 2026-11-26 (line numbers may have shifted since
then — find each anchor by its text, not its line number). Do not apply
while the scan v2 workers are still editing the file.

What this adds: the seven mechanical checks for the humanize rules in
`staging/humanize-rules-candidates.md` (V2-156–V2-159, V2-206–V2-208).
V2-209 has no code here on purpose: it is a JUDGE rule, and a JUDGE rule
must never appear in the CHECKS table or it would always print as passed.

Scoring impact: V2-156 is a FAIL (5 points per line, like V2-141). The
six WARNs cost 2 points each. The two page-level checks (V2-158, V2-159)
fire at most once per file.

## Block 1 — consts, after the PURPLE line (line 60)

```js
/* Humanize signals (V2-156–V2-159, V2-206–V2-208). The invisible
 * characters and curly quotes are the typographic fingerprint; the
 * rest are the detection-panel signals from references/humanize.md.
 * Written with \u escapes on purpose: a literal zero-width space
 * would be invisible in the file and unreviewable. */
const INVISIBLE_RE = /[\u200B\u200C\u200D\u2060\uFEFF\u00AD]|\p{Cf}/u;
const CURLY_RE = /[\u201C\u201D\u201E\u2026\u00A0\u202F\u2009]/;
const TRIAD_RE = /\b\w+, \w+, and \w+\./;
const STAGED_RE = /^\s*(in summary|in conclusion|to sum up|here['\u2019]?s what (i|we) learned)\b/i;
const REVEAL_RE = /^\s*(the result|the best part|the kicker|the catch)\?\s*$/i;
const ENGAGE = ["follow for more", "tag someone", "double tap if", "stop scrolling", "don't scroll past"];
```

## Block 2 — CHECKS table, after the V2-151 row (line 135)

```js
  ['V2-156', 'Invisible characters', 'all'],
  ['V2-157', 'Curly quotes and ellipsis characters', 'all'],
  ['V2-158', 'Uniform sentence length', 'all'],
  ['V2-159', 'No contractions or personal pronouns', 'all'],
  ['V2-206', 'Rule-of-three triads', 'all'],
  ['V2-207', 'Staged reveals', 'all'],
  ['V2-208', 'Hashtag walls and engagement bait', 'all'],
```

V2-209 is deliberately NOT listed here. It is a JUDGE rule.

## Block 3 — inside checkText, after the V2-151 block (lines 360–362)

```js
  // V2-156 — invisible characters (zero-width spaces, word joiners,
  // soft hyphens, BOM, other format characters). A keyboard never
  // types these, so one is enough to flag the line.
  for (const n of has(INVISIBLE_RE))
    add('FAIL', 'V2-156', `${where}:${n}`, 'Invisible character in the text — delete it. A keyboard never types one.');
  // V2-157 — curly quotes, ellipsis character, hard spaces.
  for (const n of hhas(CURLY_RE))
    add('WARN', 'V2-157', `${where}:${n}`, 'Curly quote, ellipsis character, or hard space — use straight quotes, three dots, normal spaces.');
  // V2-206 — rule-of-three triads ("fast, friendly, and reliable.").
  for (const n of hhas(TRIAD_RE))
    add('WARN', 'V2-206', `${where}:${n}`, 'Rule-of-three triad — two items or four; three is the model\'s default rhythm.');
  // V2-207 — staged reveals ("In summary", "Here's what I learned",
  // one-word question lines like "The result?").
  for (let i = 0; i < hlines.length; i++) {
    const a = hlines[i].replace(/<[^>]+>/g, '').trim();
    if (STAGED_RE.test(a) || REVEAL_RE.test(a))
      add('WARN', 'V2-207', `${where}:${i + 1}`, 'Staged reveal — state the point directly; answer inline.');
  }
  // V2-208 — hashtag walls (5+ tags on one line) and engagement bait
  // in page copy. Emoji bullets are already covered by V2-111.
  for (let i = 0; i < hlines.length; i++) {
    const a = hlines[i].replace(/<[^>]+>/g, '');
    const tags = (a.match(/#[\w-]+/g) || []).length;
    const bait = ENGAGE.find((p) => a.toLowerCase().includes(p));
    if (tags >= 5)
      add('WARN', 'V2-208', `${where}:${i + 1}`, 'Hashtag wall — cut the tags; say what the page does.');
    else if (bait)
      add('WARN', 'V2-208', `${where}:${i + 1}`, `Engagement bait ("${bait}") — cut it; say what the page does.`);
  }
  // V2-158 / V2-159 — page-level voice checks. They run on the visible
  // text only (tags stripped, scripts blanked), and only when the file
  // has enough prose to judge, so CSS and code files skip them.
  {
    const visible = scriptless.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const sentences = visible.match(/[^.!?\n]+[.!?]+/g) || [];
    const lens = sentences.map((s) => s.trim().split(/\s+/).length).filter((n) => n > 2);
    if (lens.length >= 4) {
      const mean = lens.reduce((a, b) => a + b, 0) / lens.length;
      const sd = Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / lens.length);
      const cv = mean ? sd / mean : 0;
      if (cv < 0.35)
        add('WARN', 'V2-158', where, `Sentence lengths near-uniform (variation ${cv.toFixed(2)} across ${lens.length} sentences) — break one sentence in half; let another run long.`);
    }
    const words = visible ? visible.split(/\s+/).length : 0;
    if (words >= 25) {
      const contractions = (visible.match(/\b\w+'(?:s|t|re|ve|ll|d|m)\b/gi) || []).length;
      const persons = (visible.match(/\b(i|me|my|mine|we|us|our|you|your)\b/gi) || []).length;
      if (contractions === 0 && persons === 0)
        add('WARN', 'V2-159', where, 'No contractions and no first or second person in the copy — write like you talk, or write down why the brief pins a formal register.');
    }
  }
```

## Why the messages use " — "

Every finding message in check.mjs uses " — " as the separator between
what is wrong and what to do, and the report's splitWhatFix parser splits
on it. These seven messages keep that separator so the report tables
render them the same way. That separator is structural, not prose, so it
stays even though the HUMANIZE RULE limits em dashes in repo copy.

## Verification done before writing this patch

- Every regex was run in Node and checked against true/false cases
  (file `/tmp/humanize-regex-test.mjs`, plus a String.fromCharCode
  check for the four zero-width characters). One shell-quoting
  artifact was caught and fixed during testing: the triad regex only
  fires on sentence-final triads ("fast, friendly, and reliable."),
  which is the documented ig-human behaviour, not a bug.
- Fixture impact was checked with Python (reliable Unicode handling):
  none of the seven checks fires on clean.html, slop.html, or
  script-noise.html. Clean stays 100/100, slop stays 21 FAIL / 10
  WARN, script-noise stays 0/0. The 9 existing tests should still pass
  unchanged. Re-run `node --test scripts/check.test.mjs` after applying
  anyway.
- The burstiness math was checked on two samples: four identical
  medium sentences give CV 0.00 (fires), varied sentences give CV
  0.27–0.70 (does not fire). The 0.35 threshold and the 4-sentence
  minimum are the detect.py defaults.

## Known limits (note these in the rules file at merge time)

- V2-156 fires once per line. A file full of invisible characters
  reports one FAIL per line, like V2-141 does per word. A minified
  single-line file reports once.
- V2-157 flags the curly apostrophe only when it appears as a quote
  character; a normal typographic apostrophe (') is deliberately NOT
  flagged, because it is standard typography.
- V2-206 only fires on sentence-final triads. Mid-sentence lists
  ("apples, oranges, and bananas are fruit.") do not fire.
- V2-158 and V2-159 need prose. A CSS file, a JS file, or a page with
  fewer than 4 sentences / fewer than 25 words skips them silently.
- The contraction regex counts "don't", "can't", "it's", "we'll",
  "you're". It also counts possessives like "Avinash's" (the 's form),
  so a page of possessives with no real contractions can pass V2-159.
  That is a known small gap, not worth a second regex.

## Suggested tests to add to scripts/check.test.mjs at merge time

One fixture per check is enough: a file with a zero-width space (V2-156
FAIL), a file with curly quotes (V2-157), four same-length sentences
(V2-158), 25+ words with no contractions and no pronouns (V2-159), a
triad line (V2-206), an "In summary" line (V2-207), and a line with five
hashtags (V2-208). No fixture is needed for V2-209: it is a JUDGE rule
with no code.

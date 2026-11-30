# Contributing to V2

Thanks for contributing. V2 is a small repo with strict rules: everything is in English, written in fresh words, with sources credited, and every claim verified. Read this file before opening a pull request.

## Ground rules

- **English only.** All repo files are in English — zero Devanagari in any file. A user may trigger V2 in Hinglish; the repo itself stays in English.
- **Fresh words, sources credited, never copy source text.** Learning from a source skill, style site, or design system is fine; copying its text is not. Every theme and every rule names its source.
- **Write like a person.** Repo copy follows the same bar V2 holds pages to: plain words, mixed sentence lengths, contractions where they sound natural. No corporate buzzwords, no throat-clearing openers, no em-dash spam, no hype words. If a sentence sounds like it came from a template, rewrite it. See "How V2 writes" in `README.md`.
- **Real numbers only.** Never invent a count, a claim, or a feature. If a number comes from a check, quote the command and its output in the pull request.
- **Verify before you claim.** Run the checker on a real target and paste the exact output. A failed check is reported as failed, never faked.
- **Patch, not rewrite.** Keep changes small and scoped to what the issue or request asked for.

## How to add a theme

1. Copy `themes/_template.md` to `themes/<slug>/<slug>.md`. The template is a local authoring aid and is not uploaded to the repo.
2. Fill every field from the reference photo or link. Nothing is final until reviewed. All values must be exact — the agent uses them as written and never guesses.
3. Write the theme in fresh words. Credit the source in the frontmatter (`source:`) and in the file: the site or photo it came from, with a link where one exists.
4. Fill in every section: Tokens, Fonts, Hero, Sections, Motion, and Parts. The Parts section lists the separable pieces (hover, scroll, motion, and any other piece) so one piece can be applied alone — see V2-541.
5. **Photo TBD rule:** a theme ships without its `.jpg` until the reference photo is supplied. Do not generate a stand-in photo, do not copy a photo from the source site, and do not ship a placeholder image. Note the missing photo in the pull request.
6. **Fonts:** if any font in the theme is paid, the theme must say so, name the free alternative from `references/fonts.md`, and use the free alternative. Never swap silently.
7. **Motion:** the `motion:` field names the scroll library (GSAP ScrollTrigger and/or Lenis) and its source, per `references/motion.md`.

## How to add a rule

1. Add the rule to `references/detection-rules.md` in the right part (A–O). Do not renumber existing rules.
2. Numbering: the next free number in the part's range. Ask in the issue or pull request if the range is unclear — do not guess a number that collides with another rule.
3. Format, exactly:

   `V2-000 — Check. → Fix. [FAIL|WARN|JUDGE] (source)`

   - **FAIL** — the page or design is slop until fixed. Ship-blocker.
   - **WARN** — flag it; fix unless the brief pins it on purpose and the reason is written down.
   - **JUDGE** — needs a human eye or the brief; V2 flags it with the question to ask, never auto-fails it.
4. Tag the source at the end of the rule, for example `(unslop 1–2; hallmark 2a)` or `(Avinash, 2026-11-26 — V2-original)`. A rule with no source does not ship.
5. Write the rule in fresh V2 words. Do not copy the source skill's wording.
6. Keep the rule checkable: a reader must be able to tell, from the page alone, whether the rule passes or fails.

## How to run the tests

```bash
node --test scripts/check.test.mjs
```

Run the full test suite once at the end of your change, and the single relevant test file while you work. If you change `scripts/check.mjs`, also run it by hand on a real target and paste the output in the pull request:

```bash
node scripts/check.mjs <url-or-path>
```

Exit code 1 means at least one FAIL was found; exit code 0 means no FAILs. The script reports counts only — scoring is decided separately.

## Pull requests

- One change per pull request: one theme, one rule batch, or one script fix — not all three.
- Describe what changed, which rules or themes it touches, and which tests you ran. Use the pull request template.
- Update the README theme table or rule count only when the change really moves them, and only with numbers you verified by running the commands above.
- Do not edit `PENDING-CHANGES.md` or `DECISIONS.md`. Do not push to GitHub or change repo visibility — the maintainer handles the release push.

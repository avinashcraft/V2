## What changed

Describe the change in plain words. One change per pull request: one theme, one rule batch, or one script fix.

## Rules / themes touched

- Rules (for example `V2-010`, or "none"):
- Themes (for example `themes/red/red.md`, or "none"):
- Docs (for example `README.md`, or "none"):

## Tests run

What did you run, and what was the exact result? Paste the command and its output — don't summarise it.

```bash
node --test scripts/check.test.mjs
```

```bash
node scripts/check.mjs <url-or-path>
```

- Test result:
- Checker output (exact):

## Checklist

- [ ] All files are in English (zero Devanagari).
- [ ] All words are fresh V2 words; sources are credited; no source text was copied.
- [ ] Every number in this change was verified by running a command (output pasted above).
- [ ] New theme: every field in `themes/_template.md` is filled, the source is credited, and the photo rule is followed (no stand-in or copied photo — `.jpg` stays missing until the reference photo is supplied).
- [ ] New rule: format is `V2-000 — Check. → Fix. [FAIL|WARN|JUDGE] (source)`, the number does not collide with an existing rule, and the source is tagged.
- [ ] No secrets, API keys, or real user data in this change.

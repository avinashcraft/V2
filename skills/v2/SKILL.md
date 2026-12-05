---
name: v2
description: "Check a design or a website — copy, layout, colour, type, motion, live links — and turn it into its Version 2: better performance, better UI, AI slop removed. Also runs a DPDP checklist, guidelines, security or safe check on a website when the user asks for a checklist, guidelines, security or safe check. Use when the user asks to check, audit or unslop a design, a page or a link, or says checklist, guidelines, security or safe."
license: MIT
metadata:
  author: Avinash Chawre
  repo: https://github.com/avinashcraft/V2
  status: "v0.5.0 — scan v2: text scan plus deep scan, 89 themes, 938 rules, scoring formula v1 (locked 2026-12-01)"
---

# V2 (pointer)

This file is a pointer, not the skill itself. The full V2 instructions live in the npm package, so there is only ever one copy of the skill text to keep up to date.

## If the `v2` command is not on PATH

Install the CLI first, then install the skill into this IDE:

```bash
npm i -g @avinashcraft/v2
v2 install
```

`v2 install` copies the full skill — SKILL.md, the checker scripts, the references, the themes and the examples — into this IDE's skills directory, and `v2 doctor` reports the install state. It only writes inside `<skills-dir>/v2/` and never creates an IDE directory that is not already there.

## If `v2` is already installed

Read the canonical instructions at `<package>/SKILL.md` and follow them exactly:

```bash
npm root -g
# then open <that directory>/@avinashcraft/v2/SKILL.md
```

Everything in that file applies: the 928 rules, the scoring formula v1, the design workflow (sitemap → structure → colour → typography → animation → balance → final check), and the first-impressions gate.

## One rule that is not optional

Only run `v2 check` on URLs you trust. A URL you did not choose yourself can carry shell metacharacters, and the URL fetch path is being fixed — see SECURITY.md in the installed skill. When in doubt, download the page yourself first and check the local file.

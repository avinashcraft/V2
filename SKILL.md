---
name: v2
description: Check a design — copy, layout, colour, type, motion and live links — and turn it into its Version 2: better performance, better UI, AI slop removed. Use when the user asks to check, audit or unslop a design, a page or a link.
license: MIT
metadata:
  author: Avinash Chawre
  repo: https://github.com/avinashcraft/V2
  status: scaffold — detection rules to be decided
---

# V2

V2 — AI design ka Version 2. Better performance, better UI, no AI slop.

## Status

Scaffold only (v0.1.0). The detection rules, the scoring and the fix values
are **not final yet** — they will be decided with the owner before the
checker is built. Do not invent rules or thresholds from this file.

## What V2 will cover

1. **Text** — copy slop signals.
2. **Design** — glow, gradients, spacing, typography, colour, icons, layout.
3. **Live link** — URL up or not, broken links/images, dead buttons,
   hover/focus/transition states.
4. **Fix** — exact values for colour, type and layout, not just a guide.

## Run it

```
node scripts/check.mjs <url-or-path>
```

The script is a placeholder until the rules are locked. See
[references/rules.md](references/rules.md).

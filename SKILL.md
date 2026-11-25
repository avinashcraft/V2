---
name: v2
description: "Check a design or a website — copy, layout, colour, type, motion, live links — and turn it into its Version 2: better performance, better UI, AI slop removed. Also runs a DPDP checklist, guidelines, security or safe check on a website when the user asks for a checklist, guidelines, security or safe check. Use when the user asks to check, audit or unslop a design, a page or a link, or says checklist, guidelines, security or safe."
license: MIT
metadata:
  author: Avinash Chawre
  repo: https://github.com/avinashcraft/V2
  status: v0.2.2 — scaffold plus DPDP checklist; design detection rules to be decided
---

# V2

V2 — AI design, Version 2. Better performance, better UI, no AI slop.

All files in this repo are in English. A user may trigger V2 in Hinglish
(for example, by saying "checklist check karo") — V2 understands the
trigger and answers in English.

## Status

Scaffold plus DPDP checklist (v0.2.2). The design detection rules, the
scoring and the fix values are **not final yet** — they will be decided
with the owner before the checker is built. Do not invent rules or
thresholds from this file.

## What V2 covers

1. **Text** — copy slop signals.
2. **Design** — glow, gradients, spacing, typography, colour, icons, layout.
3. **Live link** — URL up or not, broken links/images, dead buttons,
   hover/focus/transition states.
4. **Fix** — exact values for colour, type and layout, not just a guide.
5. **DPDP check** — India's DPDP Act 2023 + Rules 2025 checklist on a
   website. See [references/dpdp-checklist.md](references/dpdp-checklist.md).

## DPDP check — trigger words

Run the DPDP check when the user says any of these:

`checklist`, `guidelines`, `security`, `safe`
(also works when the user says `checklist check karo` in Hinglish)

### Step 1 — Put the options in front of the user

Do not run the whole list silently. First show these options and let the
user choose what to apply to their website:

- **All** — the full checklist
- **Notice & Consent** — A1–A5
- **Withdrawal & Rights** — B1–B4
- **Children** — C1–C3
- **Security & Breach** — D1–D4
- **Retention & Erasure** — E1–E2
- **Contact & Grievance** — F1–F2
- **SDF extras** — G1–G3 (only if the site is a Significant Data Fiduciary)
- **Cross-border & Consent Manager** — H1–H2

Check only what the user picked. It is their choice which items go on
their website.

### Step 2 — Check, then report only what is missing

- Run the checks for the picked areas. Observable items are checked on
  the live website (`scripts/dpdp-check.mjs`). Self-declare items cannot
  be verified from outside — ask the owner to confirm them.
- Report **only the items that are missing or failing**. Do not list
  items that already pass.
- If nothing is missing in the picked areas, say:
  **"Everything is OK — All safe."**
- If observable items pass but self-declare items are unconfirmed, say:
  **"All observable checks passed — everything visible is OK. [N] backend
  items still need owner confirmation before a full 'All safe'."**

## Run it

```
node scripts/check.mjs <url-or-path>
node scripts/dpdp-check.mjs <url> [--list] [--area A|B|C|F]
```

See [references/rules.md](references/rules.md) for the design rules
(to be decided) and
[references/dpdp-checklist.md](references/dpdp-checklist.md) for the full
DPDP checklist.

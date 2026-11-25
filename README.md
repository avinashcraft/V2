# V2

**V2 — AI design ka Version 2. Better performance, better UI, no AI slop.**

V2 checks a design — from its copy to its layout — and turns it into its Version 2: better performance, better UI, AI slop removed.

> Status: **private scaffold — v0.2.0.** Detection rules and the full checker are being designed next. The DPDP checklist is ready. Nothing else here is final yet.

All files in this repo are in English. A user may trigger V2 in Hinglish
(for example, by saying "checklist check karo") — V2 understands the
trigger and answers in English.

## What V2 will do

- **Text check** — AI-slop copy signals, generic headlines, hype words.
- **Design check** — glow, gradients, spacing, typography, colour, icons, layout.
- **Live link check** — is the URL up, are links/images broken, are buttons dead, do hover/focus/transition states exist and behave.
- **Fix, not just a guide** — award-winning colour combinations, type pairings and layout values, with exact numbers.

Honest limit: V2 detects slop signals and audits quality. It does not claim to prove with 100% certainty that a design was made by AI — no tool can.

## DPDP check

V2 checks a website against India's DPDP Act 2023 + Rules 2025.
Full checklist: [references/dpdp-checklist.md](references/dpdp-checklist.md).

Trigger words: `checklist`, `guidelines`, `security`, `safe`
(also works when you say `checklist check karo` in Hinglish).

When triggered, V2 first shows the option areas (All, Notice & Consent,
Withdrawal & Rights, Children, Security & Breach, Retention & Erasure,
Contact & Grievance, SDF extras, Cross-border & Consent Manager). You pick
what to apply to your website — it is your choice which items go on it.

V2 then reports **only the items that are missing**. If nothing is missing,
it says: **"Everything is OK — All safe."**

```bash
node scripts/dpdp-check.mjs <url> [--list] [--area A|B|C|F]
```

Honest limit: V2 can check what is visible on the website (notice, consent,
withdrawal link, grievance contact). Backend items (encryption, logs, breach
plan, DPIA, processor contracts) cannot be verified from outside — the site
owner must confirm them. V2 never claims full compliance from the website
alone.

## Install / use

```bash
git clone https://github.com/avinashcraft/V2.git
cd V2
```

Then give the folder to any agent — Claude Code, Cursor, Codex, OpenCode — and ask it to check a design with V2. No server, no API key, no paid model. The agent you already use does the work.

```bash
node scripts/check.mjs <url-or-path>
node scripts/dpdp-check.mjs <url> [--list] [--area A|B|C|F]
```

## License

MIT — free for everyone, anywhere, however they install or use it. See [LICENSE](LICENSE).

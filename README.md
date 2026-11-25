# V2

**V2 — AI design ka Version 2. Better performance, better UI, no AI slop.**

V2 checks a design — from its copy to its layout — and turns it into its Version 2: better performance, better UI, AI slop removed.

> Status: **private scaffold — v0.1.0.** Detection rules and the full checker are being designed next. Nothing here is final yet.

## What V2 will do

- **Text check** — AI-slop copy signals, generic headlines, hype words.
- **Design check** — glow, gradients, spacing, typography, colour, icons, layout.
- **Live link check** — is the URL up, are links/images broken, are buttons dead, do hover/focus/transition states exist and behave.
- **Fix, not just a guide** — award-winning colour combinations, type pairings and layout values, with exact numbers.

Honest limit: V2 detects slop signals and audits quality. It does not claim to prove with 100% certainty that a design was made by AI — no tool can.

## Install / use

```bash
git clone https://github.com/avinashcraft/V2.git
cd V2
```

Then give the folder to any agent — Claude Code, Cursor, Codex, OpenCode — and ask it to check a design with V2. No server, no API key, no paid model. The agent you already use does the work.

```bash
node scripts/check.mjs <url-or-path>
```

## License

MIT — free for everyone, anywhere, however they install or use it. See [LICENSE](LICENSE).

# V2 staging area (DRAFT — not on GitHub)

This folder is the local dummy/staging area. Everything in here is built
locally first, reviewed in chat, and pushed to GitHub **only** when Avinash
says "done karo" — in one batch.

## What lives here

- `README.md` (this file) — the staging manifest.
- `PENDING-CHANGES.md` — the exact edits to apply to the live files at push
  time (SKILL.md, README.md, CHANGELOG.md). Kept as a list, NOT applied to
  the local copies, because the local copies are stale (see below).
- `../themes/` — reference styles, one folder per style (`<slug>/<slug>.md`
  + `<slug>.jpg` when a photo is supplied).
- `../references/fonts.md` — paid font to free font map (DRAFT).
- `../references/motion.md` — GSAP / Lenis motion recipes (DRAFT).

## What is NOT here

Nothing in this folder is on GitHub yet. No file in this folder is pushed,
and no live file has been changed for staging.

## The stale-local warning (read before the final push)

The local copies in `~/workspace/v2-repo/` are v0.2.0. GitHub is live at
v0.2.2 (v0.2.1 English tagline + C1 note, v0.2.2 SKILL.md YAML fix).
Before the final one-batch push:

1. Fetch the live files from GitHub (SKILL.md, README.md, CHANGELOG.md,
   references/dpdp-checklist.md, scripts/dpdp-check.mjs).
2. Apply `PENDING-CHANGES.md` on top of the LIVE files, not the stale
   local copies.
3. Upload the new files (themes/, references/fonts.md,
   references/motion.md) in the same batch.
4. Verify every file on GitHub before reporting done.

Never push the stale local SKILL.md / README.md / CHANGELOG.md over the
live ones — that would erase v0.2.1 and v0.2.2.

## Status

- Staging started: 2026-11-25
- Pushed to GitHub: NO — awaiting Avinash's review + "done karo"

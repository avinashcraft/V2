# Changelog

## 0.2.2 — 2026-11-25
- Fixed SKILL.md frontmatter — description quoted, YAML now parses (unquoted colon after "Version 2" broke it).
- Status lines bumped to v0.2.2 in README and SKILL.
## 0.2.1 — 2026-11-25

- Tagline fixed to full English in README.md and SKILL.md ("AI design ka
  Version 2" → "AI design, Version 2").
- `scripts/dpdp-check.mjs`: C1 (children / parental consent) is now
  conditional — it is skipped as not applicable when the page shows no
  child-directed signals, instead of wrongly reporting it missing on
  sites that do not serve children. Checklist C1 row updated to match.
  The child-signal test reads visible text only (scripts/styles/tags
  stripped), so React's `children` prop in Next.js flight data no
  longer false-fires C1. Verified: portfolio + RM dental demo no longer
  list C1, a child-serving test page without parental-consent wording
  still does, and a fully-covered test page prints
  "Everything is OK — All safe."

## 0.2.0 — 2026-11-25

- DPDP checklist added: `references/dpdp-checklist.md` (Act 2023 + Rules 2025,
  digest-sourced, English only).
- New `scripts/dpdp-check.mjs`: observable website checks, `--list` options,
  `--area` filter, reports only missing items, "Everything is OK — All safe."
  when nothing is missing.
- SKILL.md + README.md: trigger words (`checklist`, `guidelines`, `security`,
  `safe`, also Hinglish "checklist check karo"), options-first flow, only-missing
  report rule. Repo fully in English.
- Design detection rules: still to be decided.

## 0.1.0 — 2026-11-25

- Private scaffold created to claim the name V2.
- MIT license, README, SKILL.md stub, placeholder `scripts/check.mjs`,
  empty `references/rules.md`, examples folder.
- Detection rules: not decided yet — to be discussed in detail next.

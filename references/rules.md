# V2 rules — to be decided

This file will hold the detection rules once they are decided with the owner:

- Text / copy slop signals
- Design slop signals (glow, gradient, spacing, type, colour, icons, layout)
- Live-link checks (status, broken links/images, dead buttons, hover/focus/transition)
- Fix values (colour combinations, type pairings, layout numbers)

Status: **empty on purpose (v0.2.0 scaffold).** No rules are locked yet.
Do not treat anything in other skills as V2's rules — V2's rules will be
written here, in V2's own words, once decided.

## DPDP checklist

The DPDP checklist is separate and already written:
see [dpdp-checklist.md](dpdp-checklist.md).
It is triggered by the words `checklist`, `guidelines`, `security` or
`safe` (also `checklist check karo` in Hinglish). When triggered, show the
option areas first, check only what the user picks, report only the
missing items, and say "Everything is OK — All safe." when nothing is
missing.

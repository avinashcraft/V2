# V2 — DPDP Checklist

India's Digital Personal Data Protection Act, 2023 (Act No. 22 of 2023)
and the Digital Personal Data Protection Rules, 2025 (G.S.R. 846(E)).

Source: the working digest in `~/workspace/legal/DPDP-DIGEST.md`, prepared
from the five official MeitY/Gazette PDFs. This file is a working checklist,
not legal advice.

## Timeline and penalties

- **13 Nov 2026** — Consent Manager registration regime starts (s.6(9), Rule 4).
- **13 May 2027** — Main duties and penalties switch on: consent, notice,
  fiduciary duties, children's data, SDF duties, Data Principal rights,
  transfers, Board procedure, penalties.
- Maximum penalties: security safeguards failure **Rs. 250 crore** (s.8(5));
  failure to notify a breach **Rs. 200 crore** (s.8(6)); children's-data
  breach **Rs. 200 crore** (s.9); Significant Data Fiduciary breach
  **Rs. 150 crore** (s.10); any other provision **Rs. 50 crore**.

## How this checklist is triggered

Use this checklist when the user says any of these trigger words:

`checklist`, `guidelines`, `security`, `safe`
(also works when the user says `checklist check karo` in Hinglish)

When triggered, do not run the whole list silently. First put the options
in front of the user and let them choose what to apply to their website:

- **All** — the full checklist below
- **Notice & Consent** — A1–A5
- **Withdrawal & Rights** — B1–B4
- **Children** — C1–C3
- **Security & Breach** — D1–D4
- **Retention & Erasure** — E1–E2
- **Contact & Grievance** — F1–F2
- **SDF extras** — G1–G3 (only if the site is a Significant Data Fiduciary)
- **Cross-border & Consent Manager** — H1–H2

The user picks one or more areas. Check only what they picked. It is their
choice which items go on their website.

## How V2 checks each item

Every item is marked with one check type:

- **Observable** — V2 can check this on the live website itself (page text,
  links, banner, footer, policy page). `scripts/dpdp-check.mjs` runs these.
- **Self-declare** — V2 cannot verify this from outside the website
  (backend, logs, contracts, internal process). The site owner must confirm
  it. V2 lists it as "needs owner confirmation", never as PASS from the
  website alone.

## Report rule (locked)

- Report **only the items that are missing or failing** in the areas the
  user picked. Do not list items that already pass.
- If nothing is missing in the picked areas:
  - If every item in scope is Observable and passes, say:
    **"Everything is OK — All safe."**
  - If Observable items pass but Self-declare items are still
    unconfirmed, say: **"All observable checks passed — everything visible
    is OK. [N] backend items still need owner confirmation before a full
    'All safe'."** Do not claim full compliance from the website alone.

## A. Notice & Consent

| ID | Check | Law | Type | Fix if missing |
|----|-------|-----|------|----------------|
| A1 | A privacy notice is shown before or with every consent request, stating the personal data collected and the purpose. | s.5, Rule 3 | Observable | Add a notice next to every form. List each data item and its purpose. |
| A2 | The notice stands on its own and gives an itemised description of the data, the purpose, and the goods/services/uses. | Rule 3 | Observable | Rewrite the notice so it is understandable without opening other pages. |
| A3 | The notice states how to withdraw consent, how to exercise rights, and how to complain to the Board. | s.5, Rule 3 | Observable | Add all three links/means to the notice itself. |
| A4 | Notice and consent request are in clear, plain language, available in English or any of the 22 Eighth Schedule languages. | s.5(3), s.6(3) | Observable | Rewrite in plain language; offer the language option. |
| A5 | Consent is free, specific, informed, unconditional and unambiguous, by a clear affirmative action, limited to data necessary for the purpose. No pre-ticked boxes, no bundled consent for unrelated data. | s.6(1) | Observable | Remove pre-ticked boxes and bundled consent. Ask separately for each purpose. |

## B. Withdrawal & Rights

| ID | Check | Law | Type | Fix if missing |
|----|-------|-----|------|----------------|
| B1 | Withdrawing consent is as easy as giving it, and can be done at any time. | s.6(4) | Observable | Put a visible withdraw/opt-out link where consent was given, and in account settings. |
| B2 | After withdrawal, processing stops within a reasonable time, including by processors. | s.6(5)–(6) | Self-declare | Confirm the stop-processing flow, including processors, and record it. |
| B3 | Data Principals can ask for: a summary of their data and processing, who it was shared with, correction/completion/updating, and erasure. The means to do so are published prominently. | ss.11–12, Rule 14 | Observable | Publish a rights page with the means (form/email) and the identifiers needed. |
| B4 | Nomination is offered: a person can nominate someone to exercise their rights on death or incapacity. | s.14 | Observable | Add a nomination option in account/profile settings. |

## C. Children (under 18)

| ID | Check | Law | Type | Fix if missing |
|----|-------|-----|------|----------------|
| C1 | Before processing any child's data, verifiable consent of the parent/lawful guardian is obtained. Applies only if the site serves children — if it does not, mark as not applicable, never as missing. | s.9(1), Rule 10 | Observable | Add an age gate and a parental-consent step before collecting a child's data. |
| C2 | No tracking or behavioural monitoring of children, and no targeted advertising directed at children. | s.9(3) | Observable | Remove analytics/ad trackers and targeted ads from child-directed pages. |
| C3 | No processing likely to cause a detrimental effect on a child's well-being. | s.9(2) | Self-declare | Review child-directed features for harm; document the review. |

Exemption note: clinical establishments, educational institutions and
child-care/transport services are exempt from C1–C2 only to the extent
restricted to health services, education/safety, or travel safety
(Rule 12, Fourth Schedule).

## D. Security & Breach

| ID | Check | Law | Type | Fix if missing |
|----|-------|-----|------|----------------|
| D1 | Reasonable security safeguards exist: encryption, obfuscation, masking or virtual tokens; access controls; logs, monitoring and review. | s.8(5), Rule 6 | Self-declare | Confirm safeguards with the site owner; do not claim them from the website. |
| D2 | Processor contracts carry security-safeguard clauses. The fiduciary stays liable for its processors. | s.8(1)–(2), Rule 6 | Self-declare | Confirm every processor is under a valid contract with safeguard clauses. |
| D3 | Breach plan exists: affected users told without delay (what happened, likely consequences, mitigation, safety steps, a contact person); the Board told without delay, then a detailed report within 72 hours. | s.8(6), Rule 7 | Self-declare | Write the breach plan down with owners and the 72-hour clock; test it once. |
| D4 | Logs and personal data are retained for 1 year for breach detection/investigation/continuity. | Rule 6, Rule 8(3) | Self-declare | Confirm the 1-year log retention is in place. |

## E. Retention & Erasure

| ID | Check | Law | Type | Fix if missing |
|----|-------|-----|------|----------------|
| E1 | Personal data is erased (and processors erase it) when consent is withdrawn or the purpose is no longer served, unless another law requires retention. | s.8(7)–(8) | Self-declare | Add a deletion flow for consent withdrawal and for purpose expiry. |
| E2 | For very large platforms only (e-commerce with 2 crore+ Indian users, gaming with 50 lakh+, social media with 2 crore+): erase after 3 years of inactivity, with a warning at least 48 hours before erasing. | Rule 8, Third Schedule | Self-declare | Only applies to the large platforms listed. Small sites: mark as not applicable. |

## F. Contact & Grievance

| ID | Check | Law | Type | Fix if missing |
|----|-------|-----|------|----------------|
| F1 | The business contact of the Data Protection Officer (where applicable) or of a person who can answer data questions is published prominently on the website/app and in every rights-related reply. | s.8(9), Rule 9 | Observable | Add the contact to the footer, the privacy page, and rights replies. |
| F2 | An effective grievance mechanism exists, with a published response period of at most 90 days, and it is used before a complaint goes to the Board. | s.8(10), s.13, Rule 14(3) | Observable | Publish the grievance channel and its response time (90 days or less). |

## G. Significant Data Fiduciary extras (only if notified as SDF)

| ID | Check | Law | Type | Fix if missing |
|----|-------|-----|------|----------------|
| G1 | An India-based Data Protection Officer is appointed, responsible to the Board of Directors. | s.10(2)(a) | Self-declare | Appoint the DPO and publish the contact (see F1). |
| G2 | An independent data auditor is appointed; a Data Protection Impact Assessment and an audit are done once every 12 months, and significant observations go to the Board. | s.10(2)(b), Rule 13(1)–(2) | Self-declare | Schedule the yearly DPIA and audit; file observations with the Board. |
| G3 | Due diligence that technical measures, including algorithmic software, are not likely to risk Data Principals' rights; specified data classes are not transferred outside India. | Rule 13(3)–(4) | Self-declare | Document the diligence review and the transfer restriction. |

If the site is not an SDF, mark G1–G3 as not applicable.

## H. Cross-border & Consent Manager

| ID | Check | Law | Type | Fix if missing |
|----|-------|-----|------|----------------|
| H1 | Personal data is not transferred to a country the Government has notified as restricted; any Government conditions on transfers to a foreign State or its agencies are met. | s.16, Rule 15 | Self-declare | Check the current restricted list; record where data is transferred. |
| H2 | If a Consent Manager is used, it is registered with the Board, is an India-incorporated company with net worth of at least Rs. 2 crore, cannot read the contents of data shared through it, and keeps consent records for at least 7 years. | s.6(7)–(9), Rule 4 | Self-declare | Use only a registered Consent Manager; confirm the registration. |

## Scope note

- The Act does not apply to personal data processed for personal/domestic
  purposes, or to data the Data Principal herself made publicly available
  (s.3). Scraped or compiled lists are not covered by that exclusion.
- Processing needs a lawful ground: consent, or a s.7 legitimate use.
  Voluntarily giving data to you for a purpose (s.7(a)) does not cover cold
  lists of people who never dealt with you.
- This checklist covers the Act and Rules as notified. It does not cover
  other laws (for example, US HIPAA for clinics) — those need their own
  checklists.

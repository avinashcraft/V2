# Booking-flow rules — candidates for Part S (merge after the vibe-map round)

Source: V2-original. Gap named 2026-11-26: Avinash's clients are
coaches and clinics, and no V2 rule covers the booking flow (form,
calendar, confirmation, reminder). These are agent checks — they need
the live flow, so no mechanical check in check.mjs.

## Part S — Booking flows

A booking page sells a time slot. The checks below cover the whole
flow: the form, the calendar, the confirmation, the reminder, and the
way out. A page that takes a booking and then leaves the visitor
guessing has failed, even if every pixel is clean.

- **V2-1030 — Booking form submits and shows no confirmation state;
  the visitor cannot tell if the booking worked. → After submit,
  show a confirmation with what was booked and what happens next.
  [WARN] (V2-original)**
- **V2-1031 — Calendar shows no real availability; every slot looks
  open, or none does. → Show real availability; booked slots read as
  unavailable. [WARN] (V2-original)**
- **V2-1032 — No reminder goes out before the appointment. → Send a
  reminder 24 hours and 1 hour before, on the channel the visitor
  chose. [WARN] (V2-original)**
- **V2-1033 — No way to cancel or reschedule from the confirmation.
  → Every booking carries cancel and reschedule in the confirmation
  itself. [WARN] (V2-original)**
- **V2-1034 — The same information is asked twice or more across the
  form, the calendar and the confirmation. → Ask once and carry it
  through the whole flow. [WARN] (V2-original)**
- **V2-1035 — The booking page shows no timezone; the coach and the
  visitor can read the same time differently. → Show the time in the
  visitor's timezone and name the business timezone beside it.
  [WARN] (V2-original)**
- **V2-1036 — Two visitors can take the same slot; nothing locks it
  while one person is booking. → Lock the slot while a booking is in
  progress and release it if the booking is abandoned. [FAIL]
  (V2-original)**
- **V2-1037 — No-show, late or cancellation policy is stated only
  after the booking. → State the policy before the confirm button,
  in plain words. [WARN] (V2-original)**

## Merge instructions (after the vibe-map round lands)

- Insert Part S after Part R (V2-1027–V2-1029), before "## Not yet
  in the rules (pending verification)".
- Source map: add "- Part S (V2-1030–V2-1037): V2-original
  (Avinash's clients are coaches/clinics — booking flow gap named
  2026-11-26)."
- Counts: 770 → 778 in README-v0.4.0.md, SKILL-v0.4.0.md, llms.txt
  and the scripts/check.mjs header. New rules start at V2-1038.
- SKILL-v0.4.0.md: add one line to the "What V2 covers" list (booking
  flow) and one line under the rules range note if it names parts.
- Tests: npm test must stay green; clean.html 100/100, slop.html
  0/100, css-nested.html 90/100 unchanged; 0 Devanagari.
- PENDING-CHANGES.md: new section (§17) recording the merge.

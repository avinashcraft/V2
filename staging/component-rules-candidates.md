# Component-rule candidates — the 10 missing Part N components

Status: CANDIDATES — not rules yet. The parent
assigns final rule IDs and severity at merge into
`staging/detection-rules-v1.md` (Part N).

Source: https://component.gallery/ pages re-fetched 2026-11-27 — all 15
returned HTTP 200 and were read in full (definition, guidance sections,
example lists, resources). Fresh V2 words; nothing copied from the
pages. Only what the pages themselves state is grounded here.

## What the re-fetch found

Four pages carry written guidance: **Quote, Rating, Rich text editor,
Tree view**. The other eleven carry a definition, an example list and
(except Label and Progress indicator) resource links, but no written
guidance. Two of them state a boundary in their Related components
section (Toggle vs Checkbox, Tooltip vs Popover) — those boundaries
are grounded and used below. For the rest, only the definition itself
can ground a check, so those components get one or two rules each.

## Suggested numbering

Part N ends at V2-752. The parent is adding booking-flow rules
(V2-1030–V2-1037) in a parallel round, so final IDs are assigned at
merge — these candidates are written as V2-TBD here. Suggested: the
next free block after the booking merge, 26 consecutive IDs, keeping
the site's order (Progress indicator, Quote, Radio button, Rating,
Rich text editor, Toggle, Tooltip, Tree view, Video, Visually hidden).
Icon, Image, Label, Link and List already have Part N rules
(V2-675–V2-689) and need no candidates.

## Severity note

FAIL where the page states a hard requirement (roles, keyboard,
sanitising, states). WARN only where the page's own language is
advisory ("consider", "may choose", "recommend"). The parent decides
final severity at merge.

---

### Progress indicator

One rule only. The page carries no written guidance; the check rests
on the definition itself ("a representation of a user's progress
through a series of discrete steps") against the gallery's own
separate Progress bar entry.

- **V2-TBD — Progress indicator used for continuous completion
  instead of discrete steps. → That is a progress bar; use the bar
  for continuous completion and the indicator for discrete steps.
  [FAIL] (component-gallery progress-indicator)**

### Quote

- **V2-TBD — `<cite>` holds an author's name instead of the title of
  the creative work. → `<cite>` must hold the title of the work (a
  book, a film, a web page), never the author. [FAIL]
  (component-gallery quote)**
- **V2-TBD — Attribution placed inside the `blockquote` instead of
  in a `figcaption` outside it. → Wrap the blockquote in a `figure`
  and put the attribution in a `figcaption` holding the `<cite>`.
  [FAIL] (component-gallery quote)**
- **V2-TBD — Short quote given a blockquote instead of staying
  inline. → Short quotes go inline; a blockquote is for extended
  quotes. [WARN] (component-gallery quote)**
- **V2-TBD — Pull quotes used on many passages, or pull quotes kept
  visible on narrow screens where they break the column. → Limit pull
  quotes to one or two most impactful snippets, and hide them when
  screen space is scarce. [WARN] (component-gallery quote)**

### Radio button

One rule only. The page carries no written guidance; the check rests
on the definition itself ("select a single option from a list of
predefined options").

- **V2-TBD — Radio buttons used where several options may be chosen
  at once. → Radio buttons select a single option; checkboxes fit
  when several may be chosen. [FAIL] (component-gallery
  radio-button)**

### Rating

- **V2-TBD — Display rating with no accessible text (no alt, no
  visually-hidden text, no aria-label). → Provide accessible text
  describing the rating. [FAIL] (component-gallery rating)**
- **V2-TBD — Interactive rating not built on radio inputs with
  values 0–5, so it cannot be set by keyboard. → Build the
  interactive rating on radio inputs. [FAIL] (component-gallery
  rating)**
- **V2-TBD — Interactive rating whose arrow keys do not change the
  rating by one star (Tab to focus, →/↓ +1, ←/↑ −1). → Follow the
  arrow-key pattern. [FAIL] (component-gallery rating)**
- **V2-TBD — Star fraction shown as stars alone with no text label.
  → Render the text label visually too, e.g. "4.2/5.0". [WARN]
  (component-gallery rating)**

### Rich text editor

- **V2-TBD — Editor output stored or shown without sanitising to an
  explicit allow-list of tags and attributes. → Sanitise before
  storing or showing; unsanitised output is an XSS risk. [FAIL]
  (component-gallery rich-text-editor)**
- **V2-TBD — Paste from Word left uncleaned, leaving bloated markup
  full of `&nbsp;` and unnecessary elements. → Clean pasted content
  before it enters the document. [WARN] (component-gallery
  rich-text-editor)**
- **V2-TBD — Every formatting option left on instead of locked to
  the bare minimum, including no enforcement of alt attributes on
  images or ordered heading levels. → Lock formatting options to the
  bare minimum the content needs, and enforce alt text and heading
  order. [WARN] (component-gallery rich-text-editor)**
- **V2-TBD — Rich text editor built from scratch instead of using a
  library (CKEditor, Quill, ProseMirror, Lexical). → Use an existing
  library; do not build one from scratch. [WARN] (component-gallery
  rich-text-editor)**

### Toggle

Two rules. The page carries no written guidance; both rest on the
definition ("a control used to switch between two states") and on the
gallery's own boundary in Related components (Checkbox: alone it
gives a binary choice; in a group it allows selecting multiple
values — toggle is one binary switch, not a multi-select).

- **V2-TBD — Toggle with no visible on/off state. → The switched
  state must be visible at a glance. [FAIL] (component-gallery
  toggle)**
- **V2-TBD — Toggle used where several options may be active at
  once. → A toggle is one binary switch; a checkbox group fits when
  several options may be active. [FAIL] (component-gallery toggle)**

### Tooltip

Two rules. The page carries no written guidance; both rest on the
definition ("displaying a description or extra information about an
element, usually on hover, but also on click or tap") and on the
gallery's own boundary in Related components (Popover: triggered via
click instead of hover and can contain interactive elements — tooltip
is hover text, not interactive content).

- **V2-TBD — Tooltip containing interactive content (links,
  buttons). → Interactive content belongs in a popover, not a
  tooltip. [FAIL] (component-gallery tooltip)**
- **V2-TBD — Tooltip that appears only on hover and is unreachable
  by keyboard or touch. → The tooltip must also work on click or
  tap. [FAIL] (component-gallery tooltip)**

### Tree view

Six rules — the page states six distinct checks (roles and state,
keyboard, target size, hierarchy misuse, expanded indication, two
clickable areas for selectable parents).

- **V2-TBD — Tree built without `tree` / `group` / `treeitem` roles
  and `aria-expanded` / `aria-selected` / `aria-checked` state. →
  Add the roles and the state attributes the tree needs, including
  `aria-multiselectable` where more than one node can be selected.
  [FAIL] (component-gallery tree-view)**
- **V2-TBD — Tree view that cannot be navigated or expanded by
  keyboard (↑/↓ move between nodes, ←/→ open and close, Enter/Space
  select). → Follow the keyboard pattern. [FAIL] (component-gallery
  tree-view)**
- **V2-TBD — Interactive tree targets smaller than 24×24 CSS px
  (WCAG 2.2 SC 2.5.8). → Size every target to at least 24×24px.
  [FAIL] (component-gallery tree-view)**
- **V2-TBD — Tree view used for data with no nested hierarchy. →
  Use a List or an Accordion when there is no hierarchy to show.
  [WARN] (component-gallery tree-view)**
- **V2-TBD — Tree node with no clear visual indication of whether
  it is expanded or collapsed. → Always show the state, for example
  with a chevron or plus/minus icons. [FAIL] (component-gallery
  tree-view)**
- **V2-TBD — Selectable parent node with a single clickable area
  doing both expand/collapse and select. → Give selectable parents
  two clickable areas: one to expand or collapse, one to toggle
  selection. [FAIL] (component-gallery tree-view)**

### Video

One rule only. The page carries no written guidance; the check rests
on the definition itself ("Video players are used for displaying
video content; they often include controls to control playback").

- **V2-TBD — Video with no playback controls. → A video player must
  include controls to control playback. [FAIL] (component-gallery
  video)**

### Visually hidden

One rule only. The page carries no written guidance; the check rests
on the definition itself ("Invisible text used to provide extra
context for users of assistive technology" — invisible to sighted
users, readable by assistive technology).

- **V2-TBD — Visually hidden text implemented with `display: none`,
  so assistive technology cannot read it either. → Hide it visually
  without removing it from assistive technology. [FAIL]
  (component-gallery visually-hidden)**

---

## Not grounded — left out on purpose

The appendix in `staging/references/component-patterns.md` carries
further candidates for these components. The gallery pages do NOT
state them, so they are NOT repeated here. The parent can add them
from other sources if wanted:

- Progress indicator: no visible indication of the current step or
  how many steps remain; steps shown with no labels.
- Radio button: radio group with no group label; radio with no
  associated label, or a label that cannot be clicked; hiding the
  native input with CSS that also hides it from assistive technology
  (Sara Soueidan's article, linked on the page, not read).
- Toggle: toggle that looks like a checkbox or button with no clear
  switched state.
- Tooltip: tooltip carrying essential information that appears
  nowhere else.
- Tree view: hierarchy shown with indentation alone and no expand
  control or level indication; icons on every node of a single-type
  tree (page states this as usage guidance — record it in the
  patterns entry; no separate rule proposed here).
- Video: autoplay with sound and no way to pause or mute; no
  captions or transcript alternative.
- Visually hidden: important context provided only as visually
  hidden text with no visible equivalent; visually hidden text used
  to hide visible content from sighted users instead of adding
  context.

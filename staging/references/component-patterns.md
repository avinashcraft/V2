# Component patterns — The Component Gallery (DRAFT, staging only)

Status: DRAFT — local staging only, NOT on GitHub. Compiled from
https://component.gallery/ (60 components, 95 design systems, 2,671
examples). Reference: https://component.gallery/ (The Component Gallery)
— patterns described in V2's own words. Examples named here come from
real design systems listed on the site, not from V2's invention.

Note on coverage: some component pages are thin (a definition plus a list
of design-system examples, with no usage guidance on the page itself).
Where the source says nothing, the entry says "not specified by the
source" rather than inventing guidance.

Pages opened 2026-11-26 (all 15 previously rate-limited pages, HTTP 429
in the 2026-11-25 compilation, fetched successfully on 2026-11-26):
Icon, Image, Label, Link, List, Progress indicator, Quote, Radio button,
Rating, Rich text editor, Toggle, Tooltip, Tree view, Video, Visually
hidden. Their entries below now rest on the full gallery pages.

Re-fetch 2026-11-27: all 15 pages returned HTTP 200 and were read again in full. Four pages carry written guidance (Quote, Rating, Rich text editor, Tree view); the other eleven carry a definition, an example list and (except Label and Progress indicator) resource links, but no written guidance — their entries say so and were confirmed on the re-fetch, not assumed. The 2026-11-26 pass had wrongly recorded 'no example list / no resources' for Quote, Rating and Rich text editor; those three lines are corrected below. Partial
reads (tails are further example entries only, unverified): Alert, Badge,
Card, Checkbox, Modal (to line 988 of 1570), Navigation (to line 976 of
1237), Table (to line 980 of 1427), Text input (to line 992 of 1403).
Almost no design-system example links could be read (same rate limit) —
the findings rest on the gallery pages themselves. The gallery is a
catalogue, not a guidance source, for most components: behaviour, states,
keyboard support and measurements will need the linked design-system
pages (GOV.UK, Material Design, Atlassian, Carbon, Polaris, Spectrum and
similar) in a follow-up run.

---

## 1. Accordion

- **What it is:** A vertical stack of interactive headings; activating a
  heading shows or hides the content beneath it. Each item is either
  collapsed (short label only) or expanded (full content visible).
- **When to use it:** When space is tight, especially on smaller screens,
  to cut down vertical scrolling and give an overview of several
  sections at once. It needs very little horizontal space, unlike tabs.
- **Key behaviours / states / variants:** Two states only, expanded and
  collapsed. The recommended build is a heading containing a button,
  with the button carrying an expanded/collapsed indicator and a
  reference to the content it controls, so assistive technology can
  follow it. A chevron or arrow icon signals expandability and turns
  180 degrees when open; plus/minus symbols are a common alternative,
  and the icon itself should be hidden from assistive technology. The
  heading level should match the surrounding document outline. A
  no-JavaScript alternative uses the native details/summary elements,
  with an open attribute for an initially expanded item. Content should
  remain visible when JavaScript is unavailable, ideally by adding the
  button through progressive enhancement rather than hiding content by
  default. For the details/summary build, the summary cursor should be
  changed to a pointer and a nested heading set to display inline so it
  sits beside the marker.
- **Common mistakes:** Using it for essential information, since the
  content is hidden by default. Restricting the group so only one item
  can be open at a time, without considering that users may want to
  compare two items at once. Hiding content by default in a
  JavaScript-dependent build, so users with JavaScript off have no way
  to reveal it. Leaving the default text-selection cursor on a summary,
  which gives poor affordance that it is clickable.

## 2. Alert

- **What it is:** A prominent way of telling the user about an important
  change. Also called Notification, Feedback, Message, Banner or
  Callout.
- **When to use it:** To inform the user of an important change,
  prominently. Beyond that, when-to-use guidance is not specified by the
  source (the gallery page is a list of 108 examples from other design
  systems).
- **Key behaviours / states / variants:** Not specified by the source. The
  example list shows the range other systems use: inline messages,
  section messages, page and top-of-page alerts, banners, callouts,
  notification toasts and message bars, plus a minor-alert variant and
  warning text.
- **Common mistakes:** Not specified by the source on the gallery page;
  the example links that would supply this could not be opened (fetch
  rate-limited, 429 — a hard stop, not retried).

## 3. Avatar

- **What it is:** A graphical representation of a user, usually a photo,
  an illustration, or an initial.
- **When to use it:** To represent a user visually, for example beside
  their name, post or comment. Further when-to-use guidance is not
  specified by the source (the gallery page is a list of 38 examples).
- **Key behaviours / states / variants:** Not specified by the source. The
  example list shows single avatars plus grouped forms: avatar groups,
  avatar pairs and avatar stacks.
- **Common mistakes:** Not specified by the source.

## 4. Badge

- **What it is:** A small label, generally placed inside or close to a
  larger interface element, representing a status, a property, or other
  metadata. Also called Tag, Label or Chip.
- **When to use it:** To annotate a larger component with a short piece of
  status or metadata. Further when-to-use guidance is not specified by
  the source (the gallery page is a list of 123 examples).
- **Key behaviours / states / variants:** Not specified by the source. The
  example list shows the range other systems use: count badges, status
  labels, lozenges, pills, compound tags, entity status badges and
  signals.
- **Common mistakes:** Not specified by the source on the gallery page;
  the tail section and example links could not be opened (fetch
  rate-limited, 429 — a hard stop, not retried).

## 5. Breadcrumbs

- **What it is:** A list of links showing where the current page sits in
  the navigation hierarchy, covering either the site's page structure or
  the page's categories. Showing the user's visit history is far less
  common and is not the focus of the guidance.
- **When to use it:** On sites built around a hierarchy, such as
  documentation or e-commerce. Pointless where everything sits on one
  level, for example posts on a blog.
- **Key behaviours / states / variants:** Placed before the main content.
  Items run from least specific (homepage or section root, on the left)
  to most specific (current page, on the right). Items are separated by
  a greater-than sign, a forward slash, or a similar icon. Markup: a
  navigation landmark with a meaningful label, an ordered list with one
  item per crumb, and the current-page item marked as current and not a
  link.
- **Common mistakes:** Using breadcrumbs on a flat, single-level site.
  Using an unordered list, which loses the ordering information.
  Omitting the landmark label, so the trail cannot be told apart from
  other navigation. Making the current page a link, or failing to mark
  it as current.

## 6. Button

- **What it is:** An element that triggers an action, such as submitting
  a form, clearing a form, or running a script. It is distinct from a
  link, which navigates.
- **When to use it:** To perform an action. Examples given: Submit,
  Delete, Create, Hide. Use a link instead when the purpose is
  navigation.
- **Key behaviours / states / variants:** Three types: submit (sends form
  data), reset (restores controls to initial values), and button (no
  built-in behaviour; needs a script). With no type, or an invalid type,
  a button behaves as submit, and submit/reset do nothing outside a
  form. A native button is preferred over an input of the same type
  because its label can contain other markup, not just text. Distinct
  visual styles are required for the default, hover, focused,
  active/pressed and disabled states. Primary actions should look more
  prominent than secondary ones; destructive actions such as delete can
  be differentiated with red. Labels should name the action concretely
  (for example "Place order" rather than "OK"), and an icon-only button
  needs an accessible label, for example visually hidden text or a
  labelling attribute.
- **Common mistakes:** Styling a link with an href of "#" as a button and
  cancelling its default behaviour with script — this breaks link
  expectations such as middle-click to open in a new tab, and button
  expectations such as activating with the space key. Building a
  "button" from a div, span, or link without an href, which leaves it
  out of the tab order and unreachable by keyboard. Omitting the type
  attribute. Using the pointer cursor on hover (that cursor is for
  links; a button should look clickable without it). Using generic
  labels such as "OK" or "Cancel". Making the button too small for
  touch, or crowding it against other content instead of surrounding it
  with whitespace (except inside a button group).
- **Concrete numbers stated:** Minimum touch size of 10mm in both
  dimensions.

## 7. Button group

- **What it is:** A wrapper for multiple related buttons. Also called
  Toolbar.
- **When to use it:** When several related actions should be displayed
  together as one set.
- **Key behaviours / states / variants:** The group should carry a role
  that tells assistive technology the buttons are grouped, for example
  group or toolbar. The example list shows related forms such as button
  docks, command bars, action lists/bars, toggle groups, button rows
  and button sets. Button states themselves are not specified by the
  source on this page.
- **Common mistakes:** Ordering buttons inconsistently from one group to
  another. Grouping unrelated buttons together. Omitting the grouping
  role, so assistive technology announces the buttons as unrelated.
- **Note:** One ordering convention is suggested rather than mandated:
  primary actions (for example submitting a form) on the right,
  secondary actions (for example cancel or go back) on the left.

## 8. Card

- **What it is:** A container for content representing a single entity,
  for example a contact, an article, or a task. Also called Tile.
- **When to use it:** To present one entity's content as a self-contained
  unit. Further when-to-use guidance is not specified by the source (the
  gallery page is a list of 77 examples).
- **Key behaviours / states / variants:** Not specified by the source. The
  example list shows the range other systems use: content cards,
  message cards, document cards, asset and entry cards, activation
  cards, product cards, item tiles and panels.
- **Common mistakes:** Not specified by the source on the gallery page;
  the tail section and example links could not be opened (fetch
  rate-limited, 429 — a hard stop, not retried).

## 9. Carousel

- **What it is:** A way of showing multiple slides of content with only
  one slide, or a subset, visible at a time. A horizontally scrollable
  container is not automatically a carousel.
- **When to use it:** Rarely the most efficient way for users to complete
  a task; it is described as a compromise between competing
  requirements. Never use it for essential information, since a large
  percentage of users will miss content placed in one. Exploratory
  interfaces are a rare exception. Before building one, consider a
  simple horizontal stack, a grid, an accordion, or simply showing less
  content.
- **Key behaviours / states / variants:** Navigation by swipe gesture,
  scroll wheel, keyboard arrow keys or other physical buttons, on-screen
  previous/next buttons, progress dots (a form of pagination), or
  automatic transition. On-screen controls must always be provided,
  since touch cannot be assumed on small screens. Controls must meet
  colour-contrast requirements in inactive, active and focused states,
  including when overlaid on images — tested against a variety of
  images. Inactive slides must be hidden from screen readers and must
  not be focusable, using the inert attribute or a combination of
  aria-hidden and tabindex "-1". Infinitely looping carousels risk focus
  traps. Automatic transitions must offer a play/pause control, must
  pause on hover or when an element inside is focused, should show how
  long the current slide remains visible (for example with a progress
  bar), and must respect the user's reduced-motion preference. Swipe
  support should set overscroll behaviour so the gesture does not
  trigger back/forward navigation in browsers such as iOS Safari. CSS
  Scroll Snap can reduce the JavaScript needed, and CSS logical
  properties should be used if right-to-left languages are possible.
- **Common mistakes:** Auto-transitioning with no way to pause it.
  Controls that are barely visible over images, or that fail contrast in
  some states. Progress dots too small to tap. Leaving inactive slides
  focusable or discoverable by screen readers. Treating any horizontal
  scroller as a carousel. Giving no visual affordance that more content
  exists — the page suggests showing part of the next slide, a visible
  scrollbar, or an edge fade. Relying on CSS-only carousels, described
  as still experimental and a long way from fully accessible at the time
  of writing.
- **Concrete numbers stated:** Touch targets at least 24px in diameter;
  progress dots often fail this.

## 10. Checkbox

- **What it is:** An input for choosing from predefined options. Used
  alone it gives a binary choice (checked/unchecked); in a group it
  allows selecting multiple values from a list.
- **When to use it:** For a yes/no choice on its own, or for picking any
  number of options from a list. Further when-to-use guidance is not
  specified by the source (the gallery page is a list of 84 examples;
  its own definition appears only on the index page).
- **Key behaviours / states / variants:** Not specified by the source on
  the gallery page. The example list shows checkbox cards and checkbox
  buttons as variants.
- **Common mistakes:** Not specified by the source on the gallery page;
  the tail section and example links could not be opened (fetch
  rate-limited, 429 — a hard stop, not retried).

---

## 11. Color picker

- **What it is:** A control for picking a colour value.
- **When to use it:** When the user needs to choose a colour rather than
  type one; not specified further by the source.
- **Key behaviours / states / variants:** Not specified by the source. The
  example list shows the recurring forms across design systems: a full
  picker, a swatch or palette picker, a colour area, a colour slider, a
  colour wheel, and a colour field/input. 18 examples are listed.
- **Common mistakes:** Not specified by the source; no warning text on
  the gallery page.
- **Note:** The Fluent UI ColorPicker example page was opened but
  returned only a page header with no usable content. No other example
  link could be read (fetch rate-limited, 429 — a hard stop, not
  retried).

## 12. Combobox

- **What it is:** A field that works like a choice list, with the addition
  of free typing to narrow the options. Also known as Autocomplete,
  Autosuggest.
- **When to use it:** When the user must pick from a set list but typing
  to filter that list would help. The gallery lists Select and Search
  input as related components.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. 37 examples are listed, including autocomplete,
  autosuggest, typeahead, lookup, and picklist forms. The gallery also
  links a resource titled "Stop Using 'Drop-down'" by Adrian Roselli.
- **Common mistakes:** Not specified by the source on the gallery page.
  The definition itself implies the distinction to preserve: it is a
  choice list plus typing, not a plain text field and not a plain select.

## 13. Date input

- **What it is:** A way to enter a date, frequently split into separate
  boxes for day, month, and year.
- **When to use it:** When a date must be typed in rather than picked
  visually. The gallery lists Datepicker as the related component.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. 18 examples are listed, including date,
  datetime-local, date field, and memorable-date forms.
- **Common mistakes:** Not specified by the source on the gallery page.

## 14. Datepicker

- **What it is:** A visual way to pick a date from a calendar view. Also
  known as Calendar, Datetime picker.
- **When to use it:** When seeing the calendar helps the user choose a
  date, as opposed to typing it. The gallery lists Date input as the
  related component.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. 44 examples are listed, including single date,
  date range, datetime, month, scrollable calendar, and appointment
  picker forms. Linked resources are "Special Picker Guidelines"
  (Balsamiq) and "Designing The Perfect Date And Time Picker" (Smashing
  Magazine).
- **Common mistakes:** Not specified by the source on the gallery page.

## 15. Drawer

- **What it is:** A panel that slides in from an edge of the screen. Also
  known as Tray, Flyout, Sheet.
- **When to use it:** When secondary content or actions need to appear
  over the page without leaving it; not specified further by the source.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. 38 examples are listed, including side drawers,
  bottom sheets, flyouts, side sheets, panels, and a notification
  drawer.
- **Common mistakes:** Not specified by the source on the gallery page.

## 16. Dropdown menu

- **What it is:** A menu whose choices stay hidden until a button is used
  to reveal them; unlike a select, it offers actions or navigation
  choices and is not a form field for entering a value. Also known as
  Select menu.
- **When to use it:** When a button needs to offer a set of actions or
  navigation links; use a select instead when the purpose is to submit a
  chosen value in a form.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. 49 examples are listed, including dropdowns,
  menus, menubars, overflow menus, context menus, action menus, and
  disclosure forms. The gallery also links "Stop Using 'Drop-down'" by
  Adrian Roselli and an Open UI Menu resource.
- **Common mistakes:** Not specified by the source on the gallery page.
  The definition itself warns against the main confusion: treating it as
  a form input like a select.

## 17. Empty state

- **What it is:** A sign that there is nothing to show in the current
  view, often paired with a next step such as trying a different search.
- **When to use it:** When a list, search result, or view has no data to
  display.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. 16 examples are listed, including empty,
  non-ideal state, empty prompt, and blankslate forms. A resource link
  to Empty States (emptystat.es) is listed.
- **Common mistakes:** Not specified by the source on the gallery page.

## 18. Fieldset

- **What it is:** A wrapper that groups form fields that belong together.
- **When to use it:** When related fields in a form need to be grouped so
  their connection is clear. The gallery lists Checkbox, Radio button,
  and Form as related components.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. 32 examples are listed, including field sets,
  form groups, input groups, choice groups, selection groups, and option
  groups. A "Field Set Guidelines" resource (Balsamiq) is linked.
- **Common mistakes:** Not specified by the source on the gallery page.

## 19. File

- **What it is:** A display of a file, such as an attached upload or a
  downloadable document. Also known as Attachment, Download.
- **When to use it:** When a file needs to be shown, downloaded, or
  referred to in a view, rather than uploaded.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. Only 6 examples are listed, including download,
  related documents, file, and document list forms.
- **Common mistakes:** Not specified by the source on the gallery page.

## 20. File upload

- **What it is:** A control that lets a person send a file from their
  device. Also known as File input, File uploader, Dropzone.
- **When to use it:** When a file must be supplied by the user as part of
  a task or form.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. 32 examples are listed, including upload, file
  uploader, file picker, file selector, drop zone, and multiple file
  upload forms. An Open UI File resource is linked.
- **Common mistakes:** Not specified by the source on the gallery page.

---

## 21. Footer

- **What it is:** A section that commonly appears at the bottom of a page
  or section, holding copyright and legal information or links to related
  content.
- **When to use it:** Not specified by the source, beyond appearing at the
  bottom of a page or section to carry copyright, legal or related-link
  content.
- **Key behaviours / states / variants:** Not specified by the source. The
  page lists 19 examples, including GOV.UK Design System, NHS Digital
  service manual, United States Web Design System, W3C design system,
  Helsinki Design System and Mozilla Protocol; several are flagged as
  having usage guidelines, code examples, accessibility notes or
  open-source status.
- **Common mistakes:** Not specified by the source.

## 22. Form

- **What it is:** A grouping of input controls that lets a user send
  information to a server.
- **When to use it:** Not specified by the source, beyond collecting and
  submitting user information.
- **Key behaviours / states / variants:** Not specified by the source. The
  page lists 21 examples, including Ant Design, Atlassian Design System,
  Bootstrap, Carbon Design System, GOV.UK (GOLD) Design System,
  shadcn/ui and PatternFly; some are flagged with accessibility notes,
  and two (Ant Design, Quasar Framework) are flagged as having
  accessibility issues.
- **Common mistakes:** Not specified by the source.

## 23. Header

- **What it is:** An element that appears across the top of all pages on a
  website or application, usually holding the site name and main
  navigation.
- **When to use it:** Not specified by the source, beyond sitting at the
  top of every page with the site name and main navigation.
- **Key behaviours / states / variants:** Not specified by the source. The
  page lists 38 examples, under varied names including Page header,
  Section header, Masthead, Topbar, Navbar, Top app bar, Global Header
  and App Bar, from systems including Atlassian, Material Design, GOV.UK,
  NHS, Spectrum, Primer and the United States Web Design System.
- **Common mistakes:** Not specified by the source.

## 24. Heading

- **What it is:** A title or caption used to introduce a new section.
- **When to use it:** Not specified by the source, beyond introducing a new
  section.
- **Key behaviours / states / variants:** Not specified by the source. The
  page lists 29 examples, under varied names including Headline, Title,
  Section heading and Subheading, from systems including A11Y Style
  Guide, Chakra UI, Gestalt, Orbit, Paste, Polaris and Spectrum. Two
  linked resources are listed: "Level Up Your Headings Game" by Matthias
  Ott, and "How-to: Accessible heading structure" from The A11y Project.
- **Common mistakes:** Not specified by the source.

## 25. Hero

- **What it is:** A large banner, usually appearing as one of the first
  items on a page, often containing a full-width image. Also known as
  Jumbotron, Banner.
- **When to use it:** Not specified by the source, beyond appearing near
  the top of a page as a large introductory banner.
- **Key behaviours / states / variants:** Not specified by the source. The
  page lists 9 examples, including Bulma, Duet Design System, Elisa
  Design System, Flowbite (as Jumbotron), Nessie, ONS Design System and
  W3C design system. One linked resource is listed: "Inside the mind of
  a frontend developer: Hero section" by Ahmad Shadeed.
- **Common mistakes:** Not specified by the source.

## 26. Icon

- **What it is:** A graphic symbol designed to visually indicate the
  purpose of an interface element.
- **When to use it:** Not specified by the source — the page gives a
  definition and an example list only, no usage guidance.
- **Key behaviours / states / variants:** Not specified by the source.
  The gallery lists 45 design-system examples (the page shows no filter
  breakdown counts).
- **Common mistakes:** Not specified by the source.
- **Resources (linked on the page, not read):** "Icon Guidelines" —
  Balsamiq, by Tess Gadd; "Icon" — Open UI.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources only, no written guidance on the page.

## 27. Image

- **What it is:** An element for embedding images. Also known as Picture.
- **When to use it:** Not specified by the source — the page gives a
  definition and an example list only, no usage guidance.
- **Key behaviours / states / variants:** Not specified by the source.
  The gallery lists 29 design-system examples.
- **Common mistakes:** Not specified by the source.
- **Resources (linked on the page, not read):** "Image Guidelines" —
  Balsamiq, by Tess Gadd; "Image" — Open UI.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources only, no written guidance on the page.

## 28. Label

- **What it is:** A text label for form inputs. Also known as Form label.
- **When to use it:** Not specified by the source — the page gives a
  definition and an example list only, no usage guidance.
- **Key behaviours / states / variants:** Not specified by the source.
  The gallery lists 15 design-system examples. Filter counts on the
  page: React 11, Sass 5, HTML 3, Mobile 2, Web Components 2, CSS 2,
  Nunjucks 2, Angular 1, Vue 1, Tailwind CSS 1, Stimulus 1. Feature
  counts: Code examples 14, Open source 10, Usage guidelines 9, Tone of
  voice 4, Accessibility 3, Unmaintained 2.
- **Common mistakes:** Not specified by the source.
- **Resources:** None linked on the page.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources only, no written guidance on the page.

## 29. Link

- **What it is:** A reference to a resource, either external (for example
  a different web page) or internal (for example a specific element in
  the current document). Also known as Anchor, Hyperlink.
- **When to use it:** Not specified by the source — the page gives a
  definition and an example list only, no usage guidance.
- **Key behaviours / states / variants:** Not specified by the source.
  The gallery lists 64 design-system examples. Filter counts on the
  page: React 37, Sass 13, Web Components 12, Vue 9, CSS 8, CSS-in-JS 8,
  Angular 6, Mobile 3, Vanilla JS 3, Tailwind CSS 3, Nunjucks 3,
  Svelte 2, HTML 2, Ember 2, CSS Modules 1, Handlebars 1, Stimulus 1.
  Feature counts: Code examples 58, Open source 44, Usage guidelines
  40, Tone of voice 15, Accessibility 15, Unmaintained 10, Research 2,
  Accessibility issues 1 (SubZero). Example names in the tail of the
  list include Text Link and Block Link (Ruter), Link (Sainsbury's,
  Seeds, Spectrum, Stacks, Thumbprint, Visa, W3C), Anchor link (uStyle)
  and Links (West Midlands Network).
- **Common mistakes:** Not specified by the source.
- **Resources (linked on the page, not read):** "Link Guidelines" —
  Balsamiq, by Tess Gadd; "The perfect link" — A11Y Collective, by Rian
  Rietveld; "When Is A Button Not A Button?" — Smashing Magazine, by
  Vadim Makeev; "The anchor element" — by Heydon Pickering.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources only, no written guidance on the page.

## 30. List

- **What it is:** A way of grouping a collection of related items. Three
  types: unordered list for items in no particular order, ordered list
  for items in a specific order, and description list for key-value
  pairs.
- **When to use it:** Not specified by the source beyond grouping related
  items — the page gives the definition and an example list only, no
  usage guidance.
- **Key behaviours / states / variants:** Not specified by the source,
  beyond the three list types above. The gallery lists 67 design-system
  examples. Filter counts on the page: React 39, Sass 20, Web
  Components 15, CSS-in-JS 12, Vue 6, Mobile 4, Angular 4, CSS 4, Twig
  3, Vanilla JS 3, Tailwind CSS 3, Nunjucks 3, Svelte 2, CSS Modules 2,
  jQuery 1, Handlebars 1. Feature counts: Code examples 56, Open source
  51, Usage guidelines 42, Tone of voice 18, Accessibility 15,
  Unmaintained 10, Accessibility issues 3, Research 3. Example names in
  the tail of the list include Ordered/Unordered list (Polaris), Text
  List (Porsche), Action list (Primer), Bullet/Description/Number list
  (Ruter), List/Numbered list/Ticked list (uStyle) and List (W3C,
  Wanda).
- **Common mistakes:** Not specified by the source.
- **Resources (linked on the page, not read):** "List Guidelines" —
  Balsamiq, by Tess Gadd.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources only, no written guidance on the page.

---

## 31. Modal

- **What it is:** An element that appears layered over other content and
  demands a response from the user before they can get back to what lies
  underneath. Also known as Dialog, Popup, Modal window.
- **When to use it:** Not specified by the source beyond the definition.
  The page gives no usage guidance, only 82 design-system examples (48
  React, 18 Web Components, 14 Sass, 10 Vue, and others; 48 carry usage
  guidelines, 25 accessibility notes, 5 flagged accessibility issues, 1
  unmaintained). The example set itself shows common subtypes: alert
  dialogs, confirm dialogs and input dialogs.
- **Key behaviours / states / variants:** Not specified by the source on
  this page. Variants visible only as example titles: alert, confirm,
  input/prompt dialogs. No keyboard, focus, dismiss or sizing behaviour
  is stated here.
- **Common mistakes:** Not specified by the source on this page.
- **Note:** The page was read to line 988 of 1570; the unread tail is
  further example entries plus related components. The follow-up example
  link (Atlassian "Modal dialog") could not be opened (fetch
  rate-limited, 429 — a hard stop, not retried).

## 32. Navigation

- **What it is:** A container holding navigation links, pointing either to
  other pages (for example main site navigation) or to spots within the
  current page (for example a table of contents). Also known as Nav,
  Menu.
- **When to use it:** Not specified by the source beyond the definition.
  The page gives no usage guidance, only 62 design-system examples (46
  with usage guidelines, 24 with accessibility notes, 4 flagged
  accessibility issues, 6 unmaintained). The example set shows the main
  forms: top/header bars, side navigation, bottom navigation, mega
  menus, in-page/jump-link navigation, navigation rails and
  dropdown-menu navigation.
- **Key behaviours / states / variants:** Not specified by the source on
  this page. Variants visible only as example titles: horizontal,
  vertical/side, bottom, global, in-page, rail, mega menu.
- **Common mistakes:** Not specified by the source on this page.
- **Note:** The page was read to line 976 of 1237; the unread tail is
  further example entries plus related components. Follow-up example
  links could not be opened (fetch rate-limited, 429 — a hard stop, not
  retried).

## 33. Pagination

- **What it is:** The method of splitting content across several pages
  rather than showing it all on one page, and also the name of the
  control used to move between those pages.
- **When to use it:** For paged listings such as a blog article list,
  where the user moves through numbered result pages. The simplest form
  is just next and previous buttons; richer versions add links to
  specific page numbers and/or the first and last pages.
- **Key behaviours / states / variants:** The current page is marked as
  such and is normally not a link, since linking to the page already
  shown would only trigger a reload. Each item can carry an accessible
  label so screen-reader users hear the page number (e.g. "Page 2") and
  the current page announced as current. Variants: simple next/previous
  only; numbered pages; first/last page links.
- **Common mistakes:** Placing the navigation role directly on the list
  element is wrong — it overrides the list semantics of the list and its
  items. Pagination must instead be wrapped in a nav element. A second
  mistake is leaving the nav unlabelled when other navigation landmarks
  exist on the page.

## 34. Popover

- **What it is:** A wrapper for content that floats above other page
  elements, shown or hidden by interacting with a trigger element such
  as a button, and appearing above, below or beside that trigger, often
  with a small triangle pointing back to it.
- **When to use it:** Only for non-critical information, since it is
  hidden by default. If the information fits on the page without
  cluttering the interface, show it directly instead. One legitimate use
  is hiding information that stops mattering once the user knows the
  interface. It can also serve as a primitive for building other
  components such as navigation menus, though the article does not cover
  that use.
- **Key behaviours / states / variants:** Triggered usually by click, but
  also by focus or hover. Opening via a click works for mouse, touch
  and keyboard (Enter or Space). It closes on Esc, on its own close
  button, or on a click outside it. The trigger exposes its state with
  aria-expanded, points at the popover with aria-controls, and declares
  the popup type with aria-haspopup (usually dialog or menu), which must
  match the popover's role. When closed, the content must be hidden from
  assistive technology (hidden attribute, display none, visibility
  hidden, inert, or aria-hidden true, with inner interactive elements
  made non-focusable where needed). Keyboard rules: Enter/Space on the
  trigger toggles it; Esc closes it and returns focus to the trigger. A
  modal dialog popover needs a focus trap; a non-modal one does not. A
  newer native Popover API exists (popovertarget and popover attributes,
  no custom JavaScript needed) and popovers built with it are always
  non-modal. Chromium has included the Popover API since version 114;
  the article notes the API was still experimental at the time of
  writing and should not be used in production.
- **Common mistakes:** Putting critical information inside a popover;
  letting content run long so it gets cut off on small screens or needs
  an internal scrollbar; and attaching popover behaviour to an element
  that already does something else (such as a link), which fires both
  actions at once on touch devices, where focus, hover and active states
  happen simultaneously.

## 35. Progress bar

- **What it is:** A horizontal bar showing how far along a long-running
  task is, usually updated continuously as the task advances rather than
  in discrete steps. Also known as Progress.
- **When to use it:** Not specified by the source beyond the definition.
  The page gives no usage guidance, only 40 design-system examples (19
  with usage guidelines, 8 with accessibility notes, 3 flagged
  accessibility issues, 1 unmaintained). It is explicitly contrasted
  with the progress indicator (discrete steps) and the spinner
  (background process, interface not yet ready), which are listed as
  related components.
- **Key behaviours / states / variants:** Not specified by the source on
  this page. Variants visible only as example titles: linear bars and
  circular progress/rings.
- **Common mistakes:** Not specified by the source on this page. The
  related-components distinction implies one: using a progress bar for
  stepped progress (that is a progress indicator) or for an
  indeterminate wait (that is a spinner).
- **Note:** Follow-up example links could not be opened (fetch
  rate-limited, 429 — a hard stop, not retried).

## 36. Progress indicator

- **What it is:** A representation of a user's progress through a series
  of discrete steps. Also known as Progress tracker, Stepper, Steps,
  Timeline, Meter.
- **When to use it:** Not specified by the source — the page gives a
  definition and an example list only, no usage guidance.
- **Key behaviours / states / variants:** Not specified by the source.
  The gallery lists 38 design-system examples. Filter counts on the
  page: React 24, Web Components 8, CSS-in-JS 7, Sass 6, Vue 5, CSS 4,
  Vanilla JS 3, Angular 3, HTML 2, Mobile 1, Svelte 1, Tailwind CSS 1,
  Nunjucks 1. Feature counts: Code examples 33, Open source 28, Usage
  guidelines 24, Tone of voice 12, Accessibility 8, Accessibility
  issues 3, Unmaintained 3.
- **Common mistakes:** Not specified by the source. Naming overlap to
  watch: the gallery lists "Stepper" as an alias here, but also has a
  separate Stepper entry (§50) and a separate Progress bar entry (§35)
  — the three overlap in practice and the gallery does not draw the
  boundary.
- **Resources:** None linked on the page.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources only, no written guidance on the page.

## 37. Quote

- **What it is:** Used to display a quotation, either from a person or
  another outside source, or to highlight a passage of the current
  document (a pull quote). Also known as Pull quote, Block quote.
- **When to use it:** The page distinguishes three flavours by use:
  inline quotes live inside paragraph text and need punctuation only;
  block quotes are for extended quotes from an outside source, given
  their own block (often with a citation); pull quotes are pulled out of
  the text column and set much larger, for visual impact. Short quotes
  go inline; not every external quote needs a blockquote.
- **Key behaviours / states / variants:** Markup, per the page: the `q`
  element is optional per WHATWG — quotation marks alone are just as
  correct; use `q` when you need its `cite` attribute or the CSS
  `quotes` property. `blockquote` is for extended quotes, wrapped in a
  `figure`, with attribution OUTSIDE the blockquote in a `figcaption`
  holding a `<cite>`. Pull quotes go in an `aside` — inside an `article`
  when related to it, outside when generic. `<cite>` must hold the TITLE
  of a creative work, never the author. The `cite` attribute holds the
  source URL and is valid on `q` and `blockquote`, but does not replace
  `<cite>`. Styling: browser defaults give `q` quotation marks via
  ::before/::after, `blockquote` indented margins and `cite` italics;
  the CSS `quotes` property sets curly quotes per language (guillemets
  « » in French); `q` auto-adjusts its quote marks from the HTML `lang`
  attribute; `hanging-punctuation: first` was Safari-only at the time of
  writing (progressive enhancement, or a negative left margin instead).
  Usage guidelines: pull quotes placed outside the text column are hard
  on small screens — hide them when space is scarce; limit pull quotes
  so they keep impact (one or two most impactful snippets).
- **Common mistakes:** Using `<cite>` for the author's name instead of
  the work's title; putting attribution inside the `blockquote` instead
  of in a `figcaption`; using a blockquote for a short quote that
  belongs inline; pull quotes on every passage, or pull quotes kept
  visible on narrow screens where they break the column.
- **Resources:** The gallery lists 11 design-system examples (Blockquote: Backpack, Bolt, Dell, Flowbite, Mozilla Protocol, Ontario, Red Hat, uStyle; Quote: Cedar, W3C; Testimonial: British Gas). Resource linked on the page, not read: "The blockquote element" — by Heydon Pickering.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — guidance, examples and resources confirmed; Resources line corrected (the 2026-11-26 pass had wrongly recorded none).

## 38. Radio button

- **What it is:** Allows a user to select a single option from a list of
  predefined options. Also known as Radio, Radio group.
- **When to use it:** Not specified by the source — the page gives a
  definition and an example list only, no usage guidance.
- **Key behaviours / states / variants:** Not specified by the source.
  The gallery lists 85 design-system examples. Filter counts on the
  page: React 49, Sass 21, Web Components 15, Vue 10, CSS 9, CSS-in-JS
  8, Angular 7, Nunjucks 5, Mobile 4, HTML 4, Tailwind CSS 4, Vanilla
  JS 3, jQuery 2, Svelte 2, Ember 2, CSS Modules 1, Handlebars 1,
  Stimulus 1. Feature counts: Code examples 72, Open source 65, Usage
  guidelines 50, Accessibility 22, Tone of voice 16, Unmaintained 6,
  Accessibility issues 3, Research 2. Example names in the tail of the
  list include Radio (Nord, Nucleus, Orbit, PatternFly, Pharos, Primer,
  Quasar, Spectrum, Stacks, Thumbprint, Visa, W3C, Wise), Radio group
  (Radix Primitives, Spectrum, shadcn/ui), Radio Button Wrapper
  (Porsche), Choice card (Source, Guardian) and Radios (NHS, No Style,
  ONS, West Midlands).
- **Common mistakes:** Not specified by the source.
- **Resources (linked on the page, not read):** "Inclusively Hiding &
  Styling Checkboxes and Radio Buttons" — by Sara Soueidan; "Radio
  Button Guidelines" — Balsamiq, by Tess Gadd; "Radio buttons" —
  uiverse.io; "Support for Marking Radio Buttons Required, Invalid" —
  by Adrian Roselli; "Radio button" — Open UI.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources only, no written guidance on the page.

## 39. Rating

- **What it is:** Lets users see and/or set a star rating for a product
  or other item.
- **When to use it:** The page gives the component two functions: display
  a single user's or an aggregate star rating (non-interactive), and let
  users set their own rating (interactive). A component may do one or
  both.
- **Key behaviours / states / variants:** Display: provide accessible
  text describing the rating — image `alt`, Visually Hidden text, or an
  `aria-label` — and render text labels visually too, especially useful
  for fractions of stars, e.g. "4.2/5.0". Interactive: a series of radio
  inputs with values 0–5. Keyboard: Tab to focus (Tab again moves on),
  →/↓ increase by one star, ←/↑ decrease by one star; Adobe Spectrum
  inverts up/down (↑ = +1, ↓ = −1). MUI's example visually hides both
  `input` and `label` and shows a custom `svg` instead.
- **Common mistakes:** A display rating with no accessible text (no alt,
  no visually-hidden text, no aria-label); an interactive rating not
  built on radio inputs, so keyboard users cannot set it; a fraction
  shown as stars alone with no text label.
- **Resources:** The gallery lists 19 design-system examples (Rate: Ant Design; Star rating: Backpack, eBay MindPatterns, Thumbprint; Rating: Base Web, Cedar, Chakra UI, Flowbite, Fluent UI, Instructure, Quasar, Sainsbury's, Shoelace, Spectrum, Web Awesome; Ratings: BBC GEL; Star meter: Wanda; Morningstar ESG Risk Rating and Morningstar Rating). Resources linked on the page, not read: "How To Design User Rating and Reviews" — by Nick Babich (UX Planet); "Rating" — UI Guideline; "On ratings and meters" — by Lea Verou.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — guidance, examples and resources confirmed; Resources line corrected (the 2026-11-26 pass had wrongly recorded none).

## 40. Rich text editor

- **What it is:** An interface for editing rich text content (i.e. with
  formatting), usually through a WYSIWYG (what you see is what you get)
  interface. Also known as RTE, WYSIWYG editor.
- **When to use it:** The page's own use: the primary means of writing
  blog posts, editing CMS sites and composing emails. History the page
  gives: TeX markup commands; WordStar v1.0 (1978, $495 + $50 manual —
  Ctrl+P then B for bold, Ctrl+E/X/S/D diamond movement, formatting as
  inline commands ^B/^Y); WordPerfect (bold shown brighter, underline
  as a line below); Microsoft Word + Microsoft Mouse (1983, $195 mouse,
  $395 Multi-Tool Word); MacWrite (Apple Macintosh, first WYSIWYG
  claim, based on Xerox PARC's Bravo, 1974). WYSIWYG for the web:
  WebMagic (1995), FrontPage (Microsoft bought 1996 for $133m); early
  browser editors Mozile, Bitflux editor, FCKeditor → CKEditor, TinyMCE;
  most modern editors use `contenteditable` (IE 5.5).
- **Key behaviours / states / variants:** Problems the page warns about:
  security — CSRF, SQL injection, Local/Remote File inclusion, XSS;
  sanitise input to an explicit allow-list before storing or showing
  it. Loss of design control — generous defaults, rarely enforces alt
  attributes or heading order. WYSIWYG is an approximation unless the
  same CSS/JS applies to the output (live preview is the workaround).
  Paste from Word produces bloated markup full of `&nbsp;` and
  unnecessary elements. Accessibility — WordPress 5.0 Gutenberg was
  plagued by accessibility problems. Libraries the page names (do NOT
  build from scratch): CKEditor (first released 2003, paste-from-Word
  plugin, keyboard/AT support, React/Vue integrations), Quill (own
  document model, Parchment), ProseMirror ("toolkit for building
  rich-text editors", a module collection, not a drop-in), and the
  Awesome WYSIWYG repo list. Alternatives: HTML (Emmet, Haml, Pug),
  Markdown (readable syntax — `_italics_`, `**bold**`, `# Headings`, `>`
  quotes; link syntax arbitrary and hard to remember; non-covered markup
  needs HTML), Textile. Conclusion: try a few libraries, choose per
  application and users, lock formatting options to the bare minimum,
  ALWAYS filter the output.
- **Common mistakes:** Building an editor from scratch instead of using
  a library; storing or showing unsanitised editor output (XSS); leaving
  every formatting option on instead of locking it to the bare minimum;
  pasting Word content straight in without cleaning the bloated markup.
- **Resources:** The gallery lists 5 design-system examples (Editor: Atlaskit, Quasar; Markdown editor: Elastic EUI; WYSIWYG: Flowbite; Rich Text Editor: Lightning). Resources linked on the page, not read: Lexical, Quill, CKEditor, "Text Editor Guidelines" — Balsamiq, by Tess Gadd.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — guidance, examples and resources confirmed; Resources line corrected (the 2026-11-26 pass had wrongly recorded none).

---

## 41. Search input

- **What it is:** A text field where a person types a search term to find
  content.
- **When to use it:** Whenever users need to locate content by typing a
  term, rather than browsing to it.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. Example names on the page show the common
  shapes: site-wide (global) search vs. section-local search, a plain
  field vs. a field paired with a search button, and a basic field vs. a
  fuller search bar.
- **Common mistakes:** None warned about on the page itself. The page
  gives no explicit mistake list.

## 42. Segmented control

- **What it is:** A hybrid sitting between a button group, radio buttons,
  and tabs — a row of segments used to switch between options or views.
  Also known as Toggle button group.
- **When to use it:** When the user must switch between a small set of
  options or views in place, with one option active at a time.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. The site links it to Radio button and Button
  group as related components, and example names include "content
  switcher", "toggle button group", and "radio panel". Keyboard support,
  selected-state styling, and disabled states are not specified by the
  source.
- **Common mistakes:** None warned about explicitly. The built-in
  confusion risk is treating it as tabs (which navigate between
  panels/pages) or as a multi-select button group (several active at
  once) — the page's framing as a single-choice switcher is the only
  guardrail given.

## 43. Select

- **What it is:** A form input for picking one value: collapsed it shows
  the currently chosen option; expanded it shows a scrollable list of
  preset options to choose from. Also known as Dropdown, Select input.
- **When to use it:** When a form needs one value chosen from a fixed,
  preset list.
- **Key behaviours / states / variants:** Collapsed vs. expanded states
  and a scrollable option list are the only behaviours the page states.
  Example names show variants including native select, tree select, and
  extended ("super") select. Keyboard support, multi-select,
  search/filter inside the list, and disabled/error states are not
  specified by the source.
- **Common mistakes:** None warned about explicitly on the page, but the
  site draws two sharp boundaries in its Related components section: a
  Dropdown menu shows actions or navigation options and is *not* a form
  input, and a Combobox adds a free-text filter to a select. Using a
  select for actions/navigation, or adding free-text filtering and still
  calling it a plain select, are the confusions the site flags by
  structure.

## 44. Separator

- **What it is:** A divider between two elements, usually a horizontal
  line (vertical form also exists). Also known as Divider, Horizontal
  rule, Vertical rule.
- **When to use it:** To separate two elements or groups of content from
  each other.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition and the horizontal/vertical orientations implied
  by its alternate names. No states, thickness, spacing, or labelling
  guidance is stated.
- **Common mistakes:** None warned about on the page. Resources linked
  are Heydon Pickering's "The br element" and Balsamiq's "Rule
  Guidelines" (titles confirmed from the gallery page, 2026-11-26; the
  articles themselves not read).

## 45. Skeleton

- **What it is:** A placeholder layout standing in for content that has
  not loaded yet, usually made of grey boxes. Also known as Skeleton
  loader.
- **When to use it:** While content is loading, to hold the shape of the
  layout that is about to appear.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. Example names show a "shimmer" (animated)
  variant in Fluent UI. No guidance is stated on animation, timing, or
  when to prefer it over a spinner.
- **Common mistakes:** None warned about on the page. Resource linked:
  Open UI "Skeleton" (not read — the enrichment fetches were
  rate-limited, 429, not retried).

## 46. Skip link

- **What it is:** A link inside a page that jumps to another section,
  mainly for people navigating with a keyboard.
- **When to use it:** On pages where keyboard users would otherwise have
  to tab through long navigation or repeated content to reach the main
  section.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. No guidance is stated on placement, visibility
  on focus, or how many skip links a page should have. Example names
  show the common form "skip to content" / "skip navigation".
- **Common mistakes:** None warned about on the page.

## 47. Slider

- **What it is:** A form control for picking a value inside a preset
  range of values. Also known as Range input.
- **When to use it:** When the user should choose a value along a range
  (e.g. a quantity, level, or amount) rather than typing an exact
  figure.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. Example names show single-value sliders and
  range (two-thumb) sliders. Keyboard support, step size, value display,
  and disabled states are not specified by the source. Resources linked:
  Smashing Magazine's "Designing The Perfect Slider", Balsamiq's
  "Slider Guidelines", and Open UI "Slider" (not read — the enrichment
  fetches were rate-limited, 429, not retried).
- **Common mistakes:** None warned about on the page.

## 48. Spinner

- **What it is:** A visual sign that a process is running in the
  background while the interface is not yet ready for interaction. Also
  known as Loader, Loading.
- **When to use it:** During background work when the interface cannot
  yet be used and no measurable progress can be shown.
- **Key behaviours / states / variants:** Only the definition is stated.
  Example names show variants: inline loading, full loading overlay,
  circular progress, and loading dots. The site links Progress bar as
  the related component, defined as a horizontal bar showing completion
  of a long task, updated continuously rather than in discrete steps —
  i.e. spinner = unknown/indeterminate wait, progress bar = measurable
  completion.
- **Common mistakes:** None warned about explicitly. The spinner vs.
  progress-bar distinction is the site's own guardrail: reaching for a
  spinner when progress can actually be measured.

## 49. Stack

- **What it is:** A wrapper component that puts a consistent margin
  between components.
- **When to use it:** Whenever sibling components need even, repeatable
  spacing between them instead of one-off margins.
- **Key behaviours / states / variants:** Not specified by the source
  beyond the definition. No spacing scale, direction
  (vertical/horizontal), or nesting guidance is stated. Resource linked:
  Every Layout's "The Stack" (not read — the enrichment fetches were
  rate-limited, 429, not retried).
- **Common mistakes:** None warned about on the page.

## 50. Stepper

- **What it is:** A control for editing a numeric value using buttons to
  decrease and increase it. Also known as Nudger, Quantity, Counter.
- **When to use it:** When a numeric value is best adjusted in small
  steps up or down, such as a quantity.
- **Key behaviours / states / variants:** Only the increment/decrement
  button pair plus an editable value is stated by the definition.
  Example names show the same idea as "number input", "number field",
  and "spin button". Minimum/maximum limits, step size, keyboard
  support, and disabled states are not specified by the source. Resource
  linked: Balsamiq's "Numeric Stepper Guidelines" (not read — the
  enrichment fetches were rate-limited, 429, not retried).
- **Common mistakes:** None warned about on the page. Note the naming
  trap the site itself surfaces: this "Stepper" is a numeric counter,
  not the multi-step progress tracker that the site lists separately as
  "Progress indicator" (also called Stepper/Steps) — confusing the two
  is the obvious misidentification.

---

## 51. Table

- **What it is:** A component for showing large amounts of data arranged
  in rows and columns. Called a Data Table when it adds sorting and/or
  filtering.
- **When to use it:** When users need to scan, compare or work with a
  large structured dataset. Use the Data Table form when the set needs
  sorting and/or filtering.
- **Key behaviours / states / variants:** The gallery page itself gives no
  behaviour, state or interaction guidance — it is a definition plus an
  examples list (73 examples). Variant names appearing among the listed
  examples include dynamic table, table tree, data table, datagrid,
  structured list, comparison table, striped table, summary table and
  responsive tables. No keyboard, hover, focus, disabled or loading
  behaviour is specified by the source.
- **Common mistakes:** Not specified by the source. The page's own
  filters flag 4 of its examples as having accessibility issues and 5 as
  unmaintained, but it does not describe the mistakes.
- **Note:** The tail of the page (lines 980–1427) was not read (fetch
  rate-limited, 429 — a hard stop, not retried). It appeared to contain
  further examples only, but that is unverified.

## 52. Tabs

- **What it is:** An interface with a list of tabs and a matching panel
  for each tab; activating a tab shows its panel, and only one panel is
  shown at a time. The idea is borrowed from the tabs on folders in a
  filing cabinet. Also known as tabbed interface.
- **When to use it:** When a large amount of information must fit into
  limited space, while still letting users see an outline of the whole
  set at a glance and jump quickly to a section.
- **Key behaviours / states / variants:** Two parts: a tab list (placed
  along the top or side) and tab panels. Each tab is linked to its
  panel, and the active tab is marked as selected. The page gives
  accessible markup using tab, tablist and tabpanel roles, with each tab
  linked to its panel and each panel labelled by its tab, and the tab
  list labelled when it has a visible label. Styling should make the
  active tab visibly different and every tab must have a visible focus
  state. Panels are shown and hidden by switching their display.
  Keyboard support specified by the source: Tab moves focus into the
  list onto the active tab, and from a tab onward to the next focusable
  element outside the list; Space or Enter activates the focused tab
  when activation does not happen automatically on focus; arrow keys
  cycle between tabs, with different arrow directions for horizontal
  versus vertical orientation. Note: the page's printed mapping of arrow
  keys to orientation appears transposed (left/right assigned to
  vertical, up/down to horizontal), so do not treat that mapping as
  ground truth without checking the linked W3C guidance. Horizontal and
  vertical orientations are the variants.
- **Common mistakes:** Hiding content inside tabs makes it less
  discoverable, for sighted users and for screen-reader users. Laying
  tabs out horizontally without a plan for narrow screens — they may
  need to stack vertically, or the component may need to be swapped for
  a different one such as an accordion. The page also warns that some
  users may not be familiar with the arrow-key interaction, so a simpler
  component may suit some cases better.

## 53. Text input

- **What it is:** A form control that accepts a single line of text.
- **When to use it:** Not specified beyond the definition; by definition,
  for short single-line entries.
- **Key behaviours / states / variants:** Not specified by the source. The
  page is a definition plus an examples list (72 examples). Variant
  names among the examples include Input, Text field and Input field. No
  hover, focus, disabled, error, validation or keyboard behaviour is
  specified by the source.
- **Common mistakes:** Not specified by the source.
- **Note:** The tail of the page (lines 992–1403) was not read (fetch
  rate-limited, 429 — a hard stop, not retried). It appeared to contain
  further examples only, but that is unverified.

## 54. Textarea

- **What it is:** A form control for editing multi-line text. Also known
  as Textbox, Text box.
- **When to use it:** Not specified beyond the definition; by definition,
  for longer free-text entries rather than a short single value.
- **Key behaviours / states / variants:** Not specified by the source. The
  page is a definition plus an examples list (52 examples). Variant
  names among the examples include Text area and TextArea. No sizing,
  resizing, focus, disabled, error or character-count behaviour is
  specified by the source.
- **Common mistakes:** Not specified by the source.

## 55. Toast

- **What it is:** A type of alert that appears in a layer above other
  content, visually similar to a mobile or desktop push notification.
  Also known as Snackbar.
- **When to use it:** Not specified beyond the definition; by definition,
  for brief alert-style feedback that sits above the page rather than
  inside the flow.
- **Key behaviours / states / variants:** Not specified by the source
  beyond appearing in a layer above other content. The page is a
  definition plus an examples list (41 examples). It lists Alert as a
  related component and links to Open UI Toast, a GitHub guide on
  accessible notifications and messages, and a UI Playbook notification
  resource, but those linked resources were not opened. No duration,
  dismissal, stacking, action or announcement behaviour is specified by
  the source.
- **Common mistakes:** Not specified by the source. The related Alert is
  described as the way to inform users of important changes in a
  prominent way, which implies toast is not the place for prominent or
  critical information, but the page does not state that as a rule.

## 56. Toggle

- **What it is:** A control used to switch between two states, often on
  or off. Also known as Switch, Lightswitch, Toggle button.
- **When to use it:** Not specified by the source — the page gives a
  definition and an example list only, no usage guidance. The page's
  Related components section links Checkbox: an input for choosing from
  predefined options — alone it gives a binary choice
  (checked/unchecked); in a group it allows selecting multiple values.
  That is the gallery's own boundary: toggle = one binary switch, not a
  multi-select.
- **Key behaviours / states / variants:** Not specified by the source.
  The gallery lists 60 design-system examples. Filter counts on the
  page: React 36, Web Components 16, Sass 10, Vue 9, Angular 6, Mobile
  5, CSS 5, CSS-in-JS 4, Tailwind CSS 4, Svelte 2, jQuery 1, Vanilla JS
  1, CSS Modules 1, HTML 1, Ember 1. Feature counts: Code examples 49,
  Open source 40, Usage guidelines 32, Accessibility 13, Tone of voice
  11, Unmaintained 5, Accessibility issues 4. Example names in the tail
  of the list include Switch (Spectrum, SubZero, Visa, Web Awesome,
  Wise) and Toggle (SubZero, uStyle) — both SubZero entries carry
  Accessibility issues.
- **Common mistakes:** Not specified by the source.
- **Resources (linked on the page, not read):** "Toggle switches" —
  uiverse.io; "On/Off Switch Guidelines" — Balsamiq, by Tess Gadd;
  "Switch" — Open UI.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources + the Checkbox boundary in Related components; no written guidance on the page.

## 57. Tooltip

- **What it is:** A means of displaying a description or extra
  information about an element, usually on hover, but also on click or
  tap. Also known as Toggletip.
- **When to use it:** Not specified by the source — the page gives a
  definition and an example list only, no usage guidance. The page's
  Related components section links Popover: an element that pops up from
  another element over other content; it differs from a tooltip in that
  it is usually triggered via click instead of hover and can contain
  interactive elements. That is the gallery's own boundary: tooltip =
  hover text, not interactive content.
- **Key behaviours / states / variants:** Not specified by the source.
  The gallery lists 74 design-system examples. Filter counts on the
  page: React 47, Web Components 18, Sass 11, CSS 10, CSS-in-JS 10, Vue
  8, Angular 7, Mobile 5, Tailwind CSS 5, Vanilla JS 3, Svelte 3, CSS
  Modules 2, jQuery 1, Twig 1, HTML 1. Feature counts: Code examples
  64, Open source 56, Usage guidelines 40, Accessibility 22, Tone of
  voice 16, Unmaintained 6, Accessibility issues 3. Example names in
  the tail of the list include Tooltip (PatternFly, Pharos, Polaris,
  Primer, Quasar, Radix, Reach UI, Red Hat, Ruter, SEB, Seeds,
  shadcn/ui, Shoelace, Spectrum, Thumbprint, uStyle, Visa, Wanda, Web
  Awesome, Workday Canvas), Toggletip (Sainsbury's) and Hover card
  (shadcn/ui) — the SubZero entry carries Accessibility issues.
- **Common mistakes:** Not specified by the source — but the Popover
  boundary above is the site's own guardrail: interactive content
  belongs in a popover, not a tooltip.
- **Resources (linked on the page, not read):** "Tooltip" — Open UI;
  "Tooltips" — uiverse.io; "Tooltip and Popover Guidelines" — Balsamiq,
  by Tess Gadd; "Tooltip" — UI Playbook.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources + the Popover boundary in Related components; no written guidance on the page.

## 58. Tree view

- **What it is:** A component for displaying nested hierarchical
  information, such as a table of contents or directory structure.
- **When to use it:** Not specified by the source beyond the definition.
- **Key behaviours / states / variants:** Per the page: structure is a
  nested `<ul>` with ARIA roles `tree` / `group` / `treeitem`; add
  `aria-multiselectable="true"` to the outer `<ul>` when more than one
  node can be selected at a time; each parent `<li>` carries
  `aria-expanded` (false when collapsed, true when expanded); a
  selectable node carries `aria-selected` (single-select) or
  `aria-checked` (multi-select). Keyboard: ↑/↓ move focus between nodes,
  ←/→ open and close a node and move focus into child nodes or up to the
  parent, Enter/Space select the focused node. Touch/mouse: selectable
  parent nodes need TWO clickable areas (one to expand/collapse, one to
  toggle selection); non-selectable nodes expand/collapse on a click
  anywhere on the node. Interactive targets must be at least 24×24 CSS
  px (WCAG 2.2 SC 2.5.8). Usage guidelines: do not use a tree view when
  the data has no nested hierarchy — use a List or an Accordion instead;
  always show whether a node is expanded or collapsed (chevron or
  plus/minus icons); for large trees add a free-text filter input; icons
  aid navigation only when the tree holds different types of entity
  (folders and files, files with different extensions) — with a single
  entity type they are unnecessary clutter.
- **Common mistakes:** Building a tree view for flat data with no
  hierarchy (use a List or an Accordion); a node with no visible
  expanded/collapsed indication; a selectable parent with one clickable
  area doing both expand and select; targets smaller than 24×24px;
  icons on every node when the tree holds a single entity type.
- **Resources (linked on the page, not read):** "Tree View Pattern" —
  W3C ARIA Authoring Practices Guide (APG).
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — guidance confirmed and entry enriched; Resources line filled (W3C APG).

## 59. Video

- **What it is:** Video players are used for displaying video content;
  they often include controls to control playback. Also known as Video
  player.
- **When to use it:** Not specified by the source — the page gives a
  definition and an example list only, no usage guidance.
- **Key behaviours / states / variants:** Not specified by the source.
  The gallery lists 15 design-system examples. Filter counts on the
  page: React 4, Web Components 4, Sass 3, HTML 2, Tailwind CSS 2,
  jQuery 1, CSS 1, Handlebars 1, CSS-in-JS 1, Nunjucks 1, Vue 1, Vanilla
  JS 1. Feature counts: Code examples 13, Usage guidelines 10, Open
  source 10, Accessibility 3, Unmaintained 1, Accessibility issues 1.
- **Common mistakes:** Not specified by the source.
- **Resources (linked on the page, not read):** "Audio and Video Player
  Guidelines" — Balsamiq, by Tess Gadd.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources only, no written guidance on the page.

## 60. Visually hidden

- **What it is:** Invisible text used to provide extra context for users
  of assistive technology. Also known as Screenreader only.
- **When to use it:** Not specified by the source — the page gives a
  definition and an example list only, no usage guidance.
- **Key behaviours / states / variants:** Not specified by the source.
  The gallery lists 11 design-system examples. Filter counts on the
  page: React 9, CSS-in-JS 4, Web Components 2, CSS 1, Angular 1, Vue
  1. Feature counts: Code examples 11, Open source 8, Accessibility 6,
  Usage guidelines 4, Tone of voice 1, Unmaintained 1.
- **Common mistakes:** Not specified by the source.
- **Resources (linked on the page, not read):** "Hiding content
  responsibly" — by Kitty Giraudel.
- **Note:** Page opened 2026-11-26; re-fetched 2026-11-27 (HTTP 200) — confirmed: definition + example list + resources only, no written guidance on the page.

---

## Detection-rule candidates (appendix)

Rule candidates in plain words, for the parent to add to the rules file.
They are NOT rules yet — severity and numbering are decided by the parent.

### Accordion
- Accordion item with no visible expanded state (icon does not change, content visibility is the only cue) = fail.
- Accordion used to hold essential information that users must see = fail.
- Accordion content unreachable or invisible when JavaScript is disabled = fail.

### Alert
- Alert carrying an important change but styled no more prominently than body text = fail.
- Alert used for routine or low-importance information, so important alerts lose impact = fail.
- Alert whose meaning depends on colour alone, with no icon or text cue distinguishing its type = fail.

### Avatar
- Avatar image with no fallback (initial or placeholder) when the photo fails to load = fail.
- Avatar shown with no accessible name, so assistive technology cannot tell whose it is = fail.
- Avatar group that overflows or overlaps without a visible overflow count = fail.

### Badge
- Badge conveying a status by colour alone, with no text or icon = fail.
- Badge text truncated or unreadable at its rendered size = fail.
- Badge used as a standalone heading or action instead of as metadata on a larger element = fail.

### Breadcrumbs
- Breadcrumbs with the current page rendered as a link, or with no current-page marker = fail.
- Breadcrumbs on a flat site with no hierarchy to show = fail.
- Breadcrumb trail not wrapped in a labelled navigation landmark, or built with an unordered list = fail.

### Button
- Clickable action built from a div, span, or link without an href, or a link with href "#" acting as a button = fail.
- Button with no type attribute, or with a generic label such as "OK" where a specific action label fits = fail.
- Button with no distinct disabled, hover and focus styles, or smaller than 10mm in either dimension = fail.

### Button group
- Button group with no grouping role announced to assistive technology = fail.
- Primary/secondary button order that changes between groups in the same product = fail.
- Unrelated actions grouped together as if they belonged to one set = fail.

### Card
- Card containing more than one unrelated entity with no clear single subject = fail.
- Card that looks entirely clickable but only part of it responds = fail.
- Card with no clear heading identifying the entity it represents = fail.

### Carousel
- Carousel with auto-transition and no play/pause control, or that keeps transitioning on hover/focus = fail.
- Carousel whose controls or progress dots are smaller than 24px in diameter, or lack contrast over images = fail.
- Carousel where inactive slides remain focusable or readable by screen readers, or where essential information lives only in a later slide = fail.

### Checkbox
- Checkbox with no associated label, or a label that cannot be clicked to toggle it = fail.
- Checkboxes used where only one option from a list may be chosen (a single-choice control fits instead) = fail.
- Checkbox group with no group label, so the options have no shared context = fail.

### Color picker
- Colour choice offered with no visible selected colour or value shown = fail.
- Colour identified by swatch alone, with no text name or value available = fail.
- Colour picker that cannot be operated or read by keyboard / assistive technology = fail.

### Combobox
- Combobox with no visible filtered list after typing = fail.
- Typed text accepted with no matching option and no clear handling of that case = fail.
- Combobox options not reachable or operable by keyboard = fail.

### Date input
- Date input with no label or format hint for day/month/year order = fail.
- Date split across fields with no clear grouping or labels for each part = fail.
- Invalid or impossible date accepted with no error shown = fail.

### Datepicker
- Datepicker with no way to type a date directly as an alternative = fail.
- Calendar with no visible indication of the selected date = fail.
- Calendar days not reachable or operable by keyboard = fail.

### Drawer
- Drawer with no visible way to close it = fail.
- Drawer opened with no focus moved into it or no way to return focus = fail.
- Drawer covering the page with no way to reach the content behind it when that is needed = fail.

### Dropdown menu
- Dropdown menu used to collect a form value instead of a select = fail.
- Dropdown menu that opens on hover only, with no click or keyboard way to open it = fail.
- Dropdown menu items not reachable or operable by keyboard = fail.

### Empty state
- Empty view shown as a blank page with no explanation = fail.
- Empty state with no next action or way forward offered = fail.
- Empty state that looks like an error when nothing is actually wrong = fail.

### Fieldset
- Group of related fields with no group label or heading = fail.
- Fieldset used only as a visual box, with unrelated fields grouped inside it = fail.
- Group label present visually but not announced as the group name to assistive technology = fail.

### File
- File shown with no file name visible = fail.
- Downloadable file with no file type or size shown = fail.
- File link that gives no indication it will download a file = fail.

### File upload
- File upload with no accepted file types or size limit stated = fail.
- File upload with no confirmation that the file was received = fail.
- Upload failure shown with no reason and no way to try again = fail.

### Footer
- Page has no footer at the bottom, or the footer carries no copyright, legal or related-link content = fail.
- Footer links are present but lead nowhere or are not recognisable as links = fail.
- Footer content that belongs in the main page body is placed in the footer instead = fail.

### Form
- Input controls are grouped with no form wrapper or no submit action = fail.
- A form collects information but has no way to submit it = fail.
- Form controls are presented without labels or grouping = fail.

### Header
- Header is missing from a page, or differs from page to page with no consistent site name or navigation = fail.
- Header contains no site name and no main navigation = fail.
- Header navigation is present but not usable or not reachable from the top of the page = fail.

### Heading
- A section starts with no heading = fail.
- Text styled to look like a heading is used instead of a real heading element = fail.
- Headings skip levels or are used out of order so the page outline is broken = fail.

### Hero
- A hero banner appears far down the page instead of near the top = fail.
- Hero has a full-width image with no heading or message = fail.
- Hero text is unreadable against its image or background = fail.

### Icon
- Icon is used with no label or other cue and its meaning cannot be understood = fail.
- Icon is used purely as decoration but is announced or treated as meaningful = fail.
- Icon does not match the purpose of the element it sits on = fail.

### Image
- Image is embedded with no alternative text or equivalent description where one is needed = fail.
- Image fails to load and leaves no fallback or broken-image state = fail.
- An image is used to convey text that is not available as real text = fail.

### Label
- A form input has no visible text label = fail.
- A label is present but is not associated with its input = fail.
- Placeholder text is used in place of a label = fail.

### Link
- A link has no destination, or its destination is not the resource its text promises = fail.
- Link text gives no clue where it leads, for example "click here" with no context = fail.
- Something that navigates to another resource is built as a button or plain text instead of a link = fail.

### List
- Related items are shown as separate loose elements instead of a list = fail.
- An ordered list is used for items with no meaningful order, or an unordered list for items whose order matters = fail.
- Key-value pairs are shown as a plain list instead of a description list = fail.

### Modal
- A modal that lets the user interact with the page behind it without responding first = fail (it must block return until the user acts).
- A modal with no visible way to dismiss or respond to it = fail.
- A confirm/alert dialog that uses a plain overlay or popover instead of a modal pattern = flag for review.

### Navigation
- A set of navigation links not grouped inside a navigation container/landmark = fail.
- Navigation built from non-link elements (plain text or buttons that go nowhere) where the links lead to pages or page sections = fail.
- In-page navigation (table of contents / jump links) mixed into the main site navigation with no distinction = flag for review.

### Pagination
- Pagination not wrapped in a nav element, or with the navigation role placed on the list itself = fail.
- Pagination nav with no distinguishing accessible label (such as "Pagination") when other navigation exists on the page = fail.
- Current page shown as a clickable link, or with no current-page marking at all = fail.

### Popover
- Popover trigger with no aria-expanded state, or aria-haspopup that does not match the popover's role = fail.
- Popover that does not close on Esc, outside click or its close button, or that leaves focus stranded instead of returning it to the trigger = fail.
- Critical information, or long content that overflows on small screens, placed inside a popover = fail.
- A trigger element that both opens the popover and performs another action (e.g. follows a link) = fail.

### Progress bar
- A progress bar used for progress through discrete steps instead of continuous completion = fail (that is a progress indicator).
- A progress bar with no indication of how much is done (indeterminate wait shown as a bar) = fail (that is a spinner).
- A progress bar whose fill never updates while the task runs = fail.

### Progress indicator
- Progress indicator used for continuous completion instead of discrete steps = fail (that is a progress bar).
- Progress indicator with no visible indication of which step the user is on, or how many steps remain = fail.
- Steps shown with no labels, so the user cannot tell what each step is = fail.

### Quote
- `<cite>` holding an author's name instead of the title of the work = fail.
- Attribution placed inside the `blockquote` instead of in a `figcaption` outside it = fail.
- Short quote given a blockquote instead of staying inline = fail.
- Pull quotes used on many passages, or pull quotes kept visible on narrow screens where they break the column = fail.

### Radio button
- Radio buttons used where several options may be chosen at once (checkboxes fit instead) = fail.
- Radio group with no group label, so the options have no shared context = fail.
- Radio button with no associated label, or a label that cannot be clicked to select it = fail.
- Hiding the native radio input with CSS that also hides it from assistive technology (see Sara Soueidan's "Inclusively Hiding & Styling Checkboxes and Radio Buttons", linked on the gallery page) = fail.

### Rating
- Display rating with no accessible text (no alt, no visually-hidden text, no aria-label) = fail.
- Interactive rating not built on radio inputs, so it cannot be set by keyboard = fail.
- Star fraction shown as stars alone with no text label (e.g. "4.2/5.0") = fail.

### Rich text editor
- Editor output stored or shown without sanitising to an explicit allow-list (XSS risk) = fail.
- Paste from Word left uncleaned, leaving bloated markup full of `&nbsp;` and unnecessary elements = fail.
- Every formatting option left on instead of locking to the bare minimum = fail.
- Editor built from scratch instead of using a library (CKEditor, Quill, ProseMirror) = fail.

### Search input
- A search-looking field with no visible search affordance (no search icon, button, or label) = fail.
- A search field that accepts typing but never shows results, feedback, or a submit action = fail.
- A plain text input used for finding content with nothing marking it as search = warn.

### Segmented control
- Segmented control with zero segments, or more than one segment, shown as selected = fail.
- Segments that navigate away to different pages instead of switching a view in place = fail (that is tabs/navigation, not a segmented control).
- Segment labels that do not make the current selection obvious at a glance = fail.

### Select
- A select used to trigger actions or navigate instead of submitting a form value = fail (that is a dropdown menu).
- A collapsed select that shows no current value, or shows placeholder text as if it were a chosen value = fail.
- An expanded option list that is clipped or not scrollable so options cannot be reached = fail.

### Separator
- A separator used purely as blank spacing with no grouping or section boundary behind it = warn (use spacing, not a visible rule).
- A decorative divider exposed to assistive technology as if it were meaningful content = fail.
- Two sections with no separator and no other visual grouping where the boundary is unclear = warn.

### Skeleton
- A skeleton that remains visible after the real content has loaded = fail.
- A skeleton whose grey boxes do not match the shape of the content that replaces them = fail.
- A skeleton shown for content that loads instantly, or used where a spinner/progress indicator fits better = warn.

### Skip link
- A page with long repeated navigation and no skip link = fail.
- A skip link that never becomes visible when it receives keyboard focus = fail.
- A skip link whose target does not exist, or that moves visual position without moving keyboard focus = fail.

### Slider
- A slider with no visible current value anywhere = fail.
- A slider used where an exact known value is required and typing would be more accurate = warn.
- A slider thumb that cannot be operated from the keyboard = fail.

### Spinner
- A spinner shown with no status text or context about what is loading = warn.
- A spinner used for a task whose progress is measurable = warn (use a progress bar).
- A spinner that never disappears, or blocks interaction after the background work has finished = fail.

### Stack
- Sibling components spaced with uneven, hand-set margins instead of a single stack = fail.
- A stack used to build a two-dimensional grid layout = warn (that is not its job).
- Nested stacks whose spacing rules fight each other, producing inconsistent gaps = warn.

### Stepper
- Stepper buttons that stay enabled past the minimum or maximum value = fail.
- A stepper whose current value is not visible, or whose plus/minus buttons have no accessible label = fail.
- A stepper used for a wide numeric range where typing the number directly would be faster = warn.

### Table
- Table used to lay out a page rather than to present tabular data = fail.
- Data table with no column headers, or with headers not associated with their cells = fail.
- Table that overflows or becomes unusable at narrow widths with no responsive handling = fail.

### Tabs
- Tabs with no visibly distinct active tab = fail.
- More than one tab panel visible at the same time, or a tab with no linked panel = fail.
- Tab with no visible focus state, or tab list that cannot be operated by keyboard = fail.

### Text input
- Text input with no visible label = fail.
- Placeholder text used as the only label = fail.
- Multi-line content forced into a single-line input instead of a textarea = fail.

### Textarea
- Textarea with no visible label = fail.
- Textarea used for a short single value that belongs in a text input = fail.
- Textarea fixed at a very small height when a long answer is expected = fail.

### Toast
- Toast used for a critical message that must be acted on or must not disappear = fail.
- Toast with no way to dismiss it, or with no accessible announcement = fail.
- Toast that covers or blocks the primary action on the page = fail.

### Toggle
- Toggle with no visible on/off state = fail.
- Toggle that looks like a checkbox or button with no clear switched state = fail.
- Toggle used where several options may be active at once (a checkbox group fits instead — the gallery's own Checkbox boundary) = fail.

### Tooltip
- Tooltip that appears only on hover and is unreachable by keyboard or touch = fail.
- Tooltip carrying essential information that appears nowhere else = fail.
- Tooltip containing interactive content (links, buttons) instead of a popover = fail.

### Tree view
- Tree built without `tree` / `group` / `treeitem` roles and `aria-expanded` / `aria-selected` state = fail.
- Tree view that cannot be navigated or expanded by keyboard (arrow keys, Enter/Space) = fail.
- Interactive tree targets smaller than 24×24px (WCAG 2.5.8) = fail.
- Hierarchy shown with indentation alone and no expand control or level indication = fail.

### Video
- Video with no playback controls = fail. (Page now read: definition + example list only, no guidance prose.)
- Video that autoplays with sound and no way to pause or mute = fail. (As above.)
- Video with no captions or transcript alternative = fail. (As above.)

### Visually hidden
- Visually hidden text implemented with display none, so assistive technology cannot read it either = fail. (Page now read: definition + example list only, no guidance prose; see "Hiding content responsibly", linked on the page.)
- Important context provided only as visually hidden text, with no visible equivalent where sighted users need it = fail. (As above.)
- Visually hidden text used to hide visible content from sighted users instead of adding context = fail. (As above.)

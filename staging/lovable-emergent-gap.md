# Lovable and Emergent — the gap map for V2

Written 2026-11-27 from public sources checked November 2026
(Lovable docs and pricing pages, Emergent docs and pricing page,
independent reviews on G2, Trustpilot, and hands-on review sites).
Prices change; the vendor page is the reference before any quote.

## What V2 is, and what it is not

V2 today is a design rulebook and checker, not an app builder.
Verified on disk 2026-11-27: 770 detection rules, 89 themes with
exact tokens (82 with a reference photo), a 15-entry vibe-to-palette
map, a text checker, a deep scan (Playwright + axe-core), a theme
applier, a vibe lookup, a DPDP checklist, and a scoring formula that
is still a proposal, not locked. Tests: 40 pass, 0 fail. It has no
hosting, no database, no auth, and no visual builder. This map
compares against that, not against a fantasy. Where V2 already wins,
it says so. Where Lovable and Emergent win, it says so too.

## The short version

Lovable and Emergent sell the same promise: describe an app in plain
words, get a working app at a live URL. Both keep that promise for a
first version. Both charge per attempt, so fixing and iterating is
where the bill grows. Both generate designs that converge on one
look: shadcn defaults, Inter, neutral greys, a purple-to-indigo
gradient, a centred hero and three cards. That sameness is the exact
gap V2 was built to close. V2 cannot build or host an app today, and
no rulebook alone ever will. What V2 can do, and neither of them does,
is name the look before a line of code exists, check the result
against 770 named rules, and score it. The honest target is not a
Lovable clone. It is the layer Lovable and Emergent are missing:
understanding what the client wants, a distinct design, and proof the
result is good.

## Gap 1 — Prompt understanding: from words to a real brief

Impact for a freelancer: highest. A coach or a clinic owner does not
write a spec. They write "I need bookings" or "patients keep missing
appointments". The tool that understands that sentence wins the job.

Lovable: one chat box. You type, it builds. It does not ask
questions first; it guesses the structure (pages, components, data
model) and starts. A vague prompt gets a generic app, and every fix
costs credits. It has a plan mode (1 credit per message) that scopes
before building, but the default is build-first.

Emergent: an agent-led flow. An architect agent interviews the user
and writes a technical spec before code exists, and the designer,
developer, integration and project-manager agents work from it.
Reviewers say this produces more coherent builds than a single model
guessing in one shot. Emergent also has three agent modes (E-1 for
step-by-step changes, E-2 for proving pieces fit, E-3 for large
open-ended goals) and system-prompt editing on Pro.

V2 today: the vibe map turns 15 kinds of words (hardcore gym,
clinic, premium SaaS, magazine, and so on) into a theme, a 60-30-10
palette, fonts, and a list of what to avoid, through `v2 vibe`.
Part K (Flux gates) demands a confirmed-versus-assumed split before
building, and the brief template caps intake at 10 questions. That is
a real understanding layer, but it is small: 15 entries, no interview
flow, no data-model inference, no booking-flow brief.

What V2 can add from its own repo knowledge: grow the vibe map past
15 entries (the 11 not-yet-mappable themes are being given values
now); add a coach brief and a clinic brief as first-class intakes
(the booking-flow rules already name what a booking page must do:
confirmation state, real availability, reminders, cancel and
reschedule, timezone, slot locking); add a question-first step to
SKILL.md that runs before any theme is picked, using the six-part
brief pattern from the distilled prompt library (goal, audience,
constraints, examples, output format, checks).

What needs a product or a server: a conversational interview that
remembers answers across turns, a data-model inference step, and a
live preview the user can react to. A repo can hold the questions and
the rules; it cannot hold the conversation.

## Gap 2 — Design output: distinct, not average

Impact for a freelancer: highest. A clinic or coach buys trust. A
page that looks like every other AI-built page does not sell trust.

Lovable: reviewers call it the cleanest interface by default of the
three big builders. It ships Tailwind + shadcn/ui, Lucide icons, and
sensible spacing. The cost of that cleanliness is sameness. Users
report Lovable projects looking similar to each other, and several
2026 write-ups document the pattern across all AI builders: the model
averages its training data, so an unconstrained prompt returns
shadcn defaults, Inter for display and body, a purple-to-indigo
gradient, a pill badge above a centred H1, and three equal cards.
Lovable has a visual editor (click an element, change colour,
spacing, type) and a code mode on paid plans, so a human can push the
design away from the default, but the default is the average.

Emergent: a designer agent owns UI/UX, and reviewers praise the
generated frontend and backend as genuinely premium quality. But the
same comparisons call Emergent's output functional rather than
beautiful: its focus is a complete working app, not the most beautiful
one. It also runs automated visual testing with screenshot analysis,
which is a real check Lovable does not advertise.

V2 today: this is where V2 already beats both. 770 rules name every
slop signal the builders emit by default (purple-blue gradients,
glow, gradient text, Inter everywhere, eyebrow kickers, card-in-card,
invented metrics, three identical cards). 89 themes give exact tokens
for looks no builder defaults to (brutal, bauhaus, dose, garden,
sport, editorial, and 84 more). The vibe map picks the look from the
client's own words. The checker scores the result. No builder ships
anything like this: their design quality is an accident of the
model's average, V2's is a decision written down.

What V2 can add from its own repo knowledge: a "design brief to
tokens" step that turns the vibe-map entry into a complete token
sheet (already mostly there in the theme files) and a
"before and after" check that runs the checker on a generated page
and lists exactly which default tells are still present; more vibe
entries for clinic and coach sub-niches (dental, physio, fitness
coach, business coach) so the look is chosen from the client's
business, not from a generic word.

What needs a product or a server: a live preview where the client
sees the theme applied and picks between two looks. A repo can hold
the themes; it cannot render the choice.

## Gap 3 — Code generation: real, working, maintainable code

Impact for a freelancer: high. The freelancer has to hand the client
something that works, and fix it when it breaks.

Lovable: React + TypeScript + Tailwind, shadcn/ui components. Apps
created since 13 May 2026 use TanStack Start; older apps are React +
Vite. Supabase for auth, Postgres, storage, and edge functions. The
code is real and exportable: two-way GitHub sync, and a developer can
continue in any editor. Weaknesses reported by users: build errors on
the first attempt (auth component props are a known example), the AI
claiming work is done when it is not, error loops that burn credits,
and trouble with complex multi-step workflows and auth logic.
Reviewers score code quality 4/5 and beginner-friendliness 2/5.

Emergent: React frontend, Node.js or FastAPI backend, MongoDB, and
Expo/React Native for mobile. The multi-agent pipeline plans, codes,
tests, and deploys, and the testing step is a genuine difference:
automated tests run before the user sees the build. Code syncs to
GitHub on Standard and up, so the user owns it. Weaknesses reported:
builds that stall mid-way and need more credits to finish, brittle
output on complex apps, and reliability complaints on small projects
too. Trustpilot sits around 2.7/5 across 678 reviews, against
Lovable at 4.2.

V2 today: V2 writes no app code at all. It has apply-theme.mjs (a
patch, not a rewrite: tokens plus hero plus motion only, never the
whole page) and a deep scan that opens the built page in a real
browser and checks the rendered layout, hover and focus states, and
accessibility. That is a QA layer, not a generator. V2's code
knowledge is real (motion rules, component patterns from 60
components, chart rules, 3D embed rules), but it is knowledge about
code, not code itself.

What V2 can add from its own repo knowledge: a generation contract
that any agent can follow — a fixed output shape (files, tokens,
component list) per theme, so generated code starts from V2 tokens
instead of shadcn defaults; a "generated code checklist" that runs
the checker on the output and fails the build on the same rules a
human review would use; the booking-flow rules as a contract for the
one flow coaches and clinics actually pay for.

What needs a product or a server: a model call, a sandbox that runs
the code, and an error loop that reads the terminal and fixes the
build. A repo can hold the contract and the checklist; it cannot run
the loop.

## Gap 4 — The edit and fix loop

Impact for a freelancer: high. Clients ask for changes. The cost of
each change decides whether the freelancer makes money.

Lovable: every change is a new prompt, and every prompt costs
credits. Simple edits are priced from 0.50 credits, removing a
component 0.90, adding auth 1.20, a landing page with images 1.70
(from Lovable docs). The visual editor lets you change colour,
spacing, and type without a prompt, which saves credits on small
design fixes. Code mode (paid) lets you edit code directly when the
AI goes off the rails. The dominant complaint across G2 and Reddit is
the loop itself: the AI misunderstands a fix, you spend a credit to
report it, it tries again, and the bill grows while the bug stays.
One user reported $350 of credits on a few small features.

Emergent: the same credit shape, worse in one way and better in
another. Every prompt, test run, and deploy consumes credits, and a
single prompt can cost a handful of credits or hundreds; Maxx mode
uses significantly more. The better part is the pipeline: the testing
agent is supposed to catch breakage before the user pays for a fix,
and task forking lets you branch a build. The worse part is the
floor: a stalled build still spent the credits.

V2 today: the cheapest loop of the three, because it is free and
local. `v2 check` and `v2 deep` cost nothing per run, the baseline
feature hides known findings so only new problems are reported, and
the scan-first plus permission workflow (ask before each change,
apply one by one) is the exact discipline the paid builders lack.
What V2 cannot do is make the change itself: it reports, the agent
or the user applies.

What V2 can add from its own repo knowledge: a "fix loop" recipe in
SKILL.md (check, list failures, fix one, re-check, baseline) that any
agent follows, so the loop is the same every time; scoring that drops
on every new failure, so a fix that breaks something else is caught
immediately.

What needs a product or a server: an agent that applies the fix and
re-runs the check without the user typing. That is a runner, not a
rulebook.

## Gap 5 — Booking flows: the product coaches and clinics buy

Impact for a freelancer: highest for this niche. A coach or clinic
does not buy "an app". They buy bookings that show up, confirmations
that arrive, and reminders that stop no-shows.

Lovable: generates booking UIs from a prompt (form, calendar,
confirmation page) and can wire them to Supabase, but it has no
booking-flow knowledge: no rule that a form must show a confirmation
state, no rule that a calendar must show real availability, no rule
about reminders or timezones. The builder will produce the shape of
a booking page; whether it behaves like one is luck and prompting.

Emergent: the same, plus an integration agent that can wire Stripe,
calendars, and third-party services, and a backend that can hold the
booking state. Its agent flow is more likely to produce a complete
flow than Lovable's single pass, but it still has no named booking
standard to check against.

V2 today: Part S booking-flow rules are drafted
(staging/booking-rules-candidates.md, merge pending): confirmation
state after submit, real availability on the calendar, reminders at
24 hours and 1 hour, cancel and reschedule inside the confirmation,
ask each question once, timezone shown in the visitor's zone, slot
locking against double-booking, policy stated before the confirm
button. No builder has this list. It is the single most valuable
niche knowledge V2 owns for this market.

What V2 can add from its own repo knowledge: merge Part S, then add
a booking-page audit to the report template (a booking section in
every client report, with the same FAIL/WARN grades as the design
rules); add the two briefs (coach, clinic) so the booking flow is
specified before it is built.

What needs a product or a server: a real calendar connection, an
email or SMS sender, and a database that holds the slot lock. V2 can
name the contract; only a backend can run it.

## Gap 6 — Backend: database, auth, payments

Lovable: Supabase is the backend. Auth, Postgres, storage, and edge
functions are provisioned from the chat, and Lovable Cloud is its
built-in version of the same. The catch, stated in Lovable's own
docs, is that row-level security and access control are the user's
responsibility. Reviewers flag this as the main risk for real user
data.

Emergent: a generated backend (FastAPI or Node.js) with a MongoDB
database the platform manages, plus auth scaffolding, payment
integration (Stripe, PayPal, Razorpay), and a Universal LLM Key that
lets a generated app call Claude, GPT, or Gemini without the user
supplying a key. That is broader than Lovable: payments and AI calls
are first-class, not add-ons.

V2 today: nothing. No database, no auth, no payments. It has a DPDP
checklist (Indian data law, areas A to H) and the standing compliance
rule for US clinics (HIPAA: no patient data in non-compliant tools,
BAA-covered services only, minimum necessary, audit trail), which is
knowledge about what a backend must satisfy, not a backend.

What V2 can add from its own repo knowledge: a backend checklist per
client type (clinic: HIPAA + BAA + audit trail; coach: payments +
refunds + data export) that any generated backend is scored against;
extend the DPDP checklist with a Supabase RLS checklist, since RLS
is the exact place Lovable users get hurt.

What needs a product or a server: the database, the auth provider,
and the payment account. A repo can hold the checklist; it cannot
hold the data.

## Gap 7 — Hosting and going live

Lovable: one click publishes to a .lovable.app URL, with a security
scan before deploy, and a custom domain on paid plans. Hosting draws
from the same credit pool as building on the current pricing.

Emergent: publish from the workspace to a live URL, custom domain on
Standard and up. Hosting is a fixed monthly credit fee per published
app by tier: Starter 50 credits (0.05 vCPU, 200 MB), Launch 125,
Grow 225, Scale 450, Elite 1,100. A mobile app adds 10 credits a
month. On Standard (100 credits a month), one small live app can use
half or more of the monthly allowance before any new building.

V2 today: nothing to host and no host. The repo is private on
GitHub, and the tools run on the user's own machine with Node.

What V2 can add from its own repo knowledge: a publish gate (Part K
already has one: test nav, links, forms, mobile, contrast, speed
before publishing) and a hosting checklist (custom domain, HTTPS,
form delivery tested, analytics) that runs before any client site
goes live.

What needs a product or a server: the host itself. V2's own
portfolio lives on Cloudflare Pages for free, which is the honest
answer for a freelancer's own sites; client apps need a host the
client pays for.

## Gap 8 — Compliance: clinics cannot skip this

Lovable: no HIPAA story. Supabase can be configured for it, but the
builder does not check, and the RLS responsibility sits with the
user. A clinic booking app built in Lovable with patient data in it
is a compliance risk the user has to spot alone.

Emergent: SOC 2 Type I is publicly displayed; reviewers note that
HIPAA, PCI DSS, SOC 2 Type II, and ISO 27001 evidence is not
sufficiently documented in public materials. Its data terms are
clearly published (no AI training on customer personal data,
72-hour breach notice, deletion within 45 days).

V2 today: this is a real edge. The DPDP checklist (v0.2.0, areas A
to H, with Act section references) plus the standing clinic rules
(HIPAA, BAA, minimum necessary, audit trail, TCPA consent for SMS)
are knowledge neither builder ships. A freelancer selling to US
clinics can audit a Lovable or Emergent build with V2 and find the
compliance holes the builder never mentions.

What V2 can add from its own repo knowledge: a HIPAA checklist file
to match the DPDP one, so US clinics get the same treatment Indian
law already gets; a "patient data" rule in Part A (identity) that
fails any page collecting health information without a BAA-covered
route.

What needs a product or a server: the BAA-covered service itself
and the audit trail. V2 can name the requirement; only a compliant
backend can meet it.

## Gap 9 — Cost: what the freelancer and the client pay

Lovable (checked October to November 2026): Free $0, 5 build credits
a day capped at 30 a month, plus 20 Cloud and 4 AI grants a month.
Pro $25 a month for 100 credits ($0.25 a credit, no volume discount
up to 800 credits). Business $50 a month for the same 100 credits
plus SSO and governance. Enterprise custom. Credits cover building,
hosting, and the app's AI features from one pool, so costs continue
after launch. Top-ups cost the same $0.25 a credit on Pro.

Emergent (checked 3 November 2026): Free $0, 10 credits a month, no
publishing. Standard $20 a month for 100 credits ($17 a month
billed annually). Pro $200 a month for 750 credits ($167 annually),
with a 1M context window and custom agents. Team $300 a month for
1,250 shared credits. Enterprise custom. Top-ups $20 per 100 credits
and never expire, but subscription credits do not roll over. Keeping
one app live costs at least 50 credits a month, so on Standard a live
app eats half the allowance before any building happens.

V2 today: $0, forever. Zero-dependency Node scripts, no server, no
API key, no account. The user's own agent does the model work, so the
only cost is the agent the user already has. For a freelancer with a
$50 total budget, this is the whole argument: V2 costs nothing to
run, and it makes the paid builders' output better instead of
replacing them.

What V2 can add from its own repo knowledge: a cost note in the
client report (what the client's app will cost per month on Lovable
or Emergent, so the freelancer quotes honestly instead of the client
discovering the meter later).

What needs a product or a server: nothing. Cost is where a repo
beats a platform, and it stays that way.

## Gap 10 — Code ownership and lock-in

Lovable: two-way GitHub sync. The code is standard React +
TypeScript + Tailwind, so a developer can take it anywhere. The
backend is the lock-in: move off Supabase and the auth, database,
and storage wiring has to be rebuilt.

Emergent: GitHub sync on Standard and up, standard React + FastAPI
or Node + MongoDB, self-hostable. The lock-in is lighter than
Lovable's because the backend is generated code rather than a
platform service, but the MongoDB is Emergent-managed and the
publishing tier is Emergent's own.

V2 today: full ownership by design. MIT license, plain files, no
runtime, no account. The repo is the opposite of lock-in, and the
theme applier patches instead of rewriting, so the user's code stays
the user's code.

What V2 can add from its own repo knowledge: an export checklist
(code, database schema, hosting, domain, and data export all named
before the build starts) so a freelancer's client never discovers
lock-in after paying.

What needs a product or a server: nothing. Ownership is a property
of the format, and V2's format is already open.

## Gap 11 — Mobile

Lovable: web only. No native iOS or Android.

Emergent: Expo and React Native from Standard and up, which is its
clearest lead over Lovable. Two honest limits: Emergent generates the
app code but leaves App Store build and submission to the user, and
its native app is no longer distributed to new users (the help centre
points to web and PWA instead), so the mobile story is weaker than
the pricing page suggests.

V2 today: the deep scan checks mobile at 375px and flags overflow
and tap targets under 24px, and the rules cover touch targets and
responsive behaviour. That is a check on mobile web, not a mobile
app.

What V2 can add from its own repo knowledge: a mobile-web checklist
for coach and clinic clients (tap-to-call, tap-to-book, one-thumb
booking flow), which is what those clients' customers actually use.

What needs a product or a server: a native build pipeline. V2 will
not build one; the honest move is to check the mobile web properly,
since that is where the clients' customers are.

## Gap 12 — Trust and proof: scoring, audit, reports

Lovable: a security scan runs before publish. No design score, no
audit report, no proof of quality beyond "it published".

Emergent: automated tests and visual testing with screenshot
analysis run during the build. That is the closest thing to proof
either builder ships, and it is a real lead: the build is tested
before the user sees it.

V2 today: this is V2's second clear win. A mechanical score (100
start, FAIL minus 5, WARN minus 2, code breadcrumbs minus 15, Part A
identity failures cap at 49) with grades, a Markdown client report
(Must-fix, Should-fix, What-passed, Agent-checks-still-to-do), a
baseline that hides known findings, and a deep scan that checks the
rendered page. No builder gives a client a report that says what is
wrong, what passed, and what still needs a human eye.

What V2 can add from its own repo knowledge: lock the scoring
formula (three open questions: whether the breadcrumb penalty stacks
on the FAIL deduction, whether a Part A failure zeroes the score
instead of capping at 49, and whether the grade bands are right);
add the booking audit and the cost note to the report template; add a
one-page client-readable PDF of the report (pdfme is installed for
this).

What needs a product or a server: nothing. Proof is a document, and
a repo is good at documents.

## Where V2 already beats them

1. Design rules. 770 named rules against the exact slop both
   builders emit by default. Neither builder has a rulebook.
2. Distinct looks. 89 themes with exact tokens, against one default
   look each. A V2-built page can look like nothing else on the web.
3. Vibe understanding. `v2 vibe` turns the client's own words into
   a theme and a palette. Both builders guess from the same average.
4. Audit and proof. A score, a report, and a baseline. Lovable has
   a publish scan; Emergent has build tests; neither hands the client
   a readable audit.
5. Compliance knowledge. DPDP checklist plus clinic rules. Neither
   builder ships compliance as a feature.
6. Cost. $0 to run, against a meter that charges for every fix.

## Where they genuinely beat V2

1. They build a working app from a sentence. V2 builds nothing.
2. They host it at a live URL. V2 hosts nothing.
3. They provide a database, auth, and payments. V2 provides none.
4. Emergent tests the build before the user sees it. V2 checks
   after, and only when asked.
5. Lovable's visual editor lets a non-technical user fix a colour
   without a prompt. V2 has no visual surface at all.
6. Emergent builds mobile apps. V2 checks mobile web only.

## The honest target

V2 will not beat Lovable and Emergent by becoming a worse copy of
them. A repo cannot run a model, a sandbox, a database, or a host,
and pretending otherwise is hype. The target that is real is this:
become the layer both builders are missing, and the reason a
freelancer's client picks the freelancer over the builder. The
freelancer uses Lovable or Emergent to build fast, and uses V2 to
decide the look, check the result, prove the quality, cover the
booking flow, and cover compliance. That is a business, not a clone:
the builders sell speed, V2 sells the judgment the builders do not
have. If V2 ever grows a product, it grows from the repo's own
strengths (a checker with a score, a theme library, a vibe map, a
report) and not from re-implementing a hosted builder on a $0 budget.

## The three additions that would move V2 most

1. A coach brief and a clinic brief as first-class intakes (vibe words, booking flow, compliance) so V2 understands the client's business before any theme is picked.
2. A generation contract per theme (fixed token sheet plus a fixed output shape) so any agent or builder starts from V2 tokens instead of shadcn defaults.
3. A locked scoring formula plus a client-readable report (with booking audit and monthly cost note) so every job ends with proof the client can read.

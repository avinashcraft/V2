/* V2 first-impressions gate.
 * Every generated page must pass, before it ships:
 *   1. nav has icons
 *   2. a loading/entrance state exists
 *   3. scroll behaviour is smooth with reveals
 *   4. motion follows the ux-motion plan
 *   5. no blank first paint
 *   6. content visible without JS
 * The gate is mechanical: it reads the generated HTML and reports one
 * named result per item. FAIL items fail the build (the page is not
 * shippable without them); WARN items print a named warning and let the
 * build through, because the plan itself needs a human eye. The gate
 * runs inside `v2 generate` after `v2 check`, in dashboard mode and
 * (since §31, GAP-3) in landing mode too — before §31 the landing
 * branch never called it, so a landing page scored 0/6 by
 * construction while its own check called it "ship it". It never
 * fetches, never renders, never guesses. Since §32 (NO-GENERIC) the
 * landing gate also proves the nav and hero are vibe-driven variants
 * (data-nav / data-hero) and that first-scroll reveals exist below
 * the fold (V2-1148–V2-1150).
 *
 * Modes: `firstImpressionsGate(html)` is the dashboard gate (the
 * original). `firstImpressionsGate(html, { mode: 'landing' })` checks
 * the same six items against landing markup: nav icons are counted
 * against nav links (a store nav also carries a cart button icon);
 * the loading state is the entrance cascade, not a skeleton+fetch
 * (landing content is baked, so a skeleton would be fake — §26);
 * the content-motion hook is the page's own interactions (countdown,
 * cart drawer, quick view, scroll-snap) instead of funnel/donut/bar
 * hooks; first paint is the hero headline + lede in the HTML.
 */

function landingGate(html) {
  const style = (html.match(/<style>([\s\S]*?)<\/style>/) || ['', ''])[1];
  const nav = (html.match(/<nav[\s\S]*?<\/nav>/) || [''])[0];
  const scriptless = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const navLinks = (nav.match(/<a /g) || []).length;
  const navSvgs = (nav.match(/<svg /g) || []).length;
  // Below-fold reveals (§32, V2-1150): every <section> carrying
  // .reveal that is not the hero. The hero entrance alone is not
  // first-scroll motion.
  const revealSections = html.match(/<section\b[^>]*class="[^"]*\breveal\b[^"]*"/gi) || [];
  const belowFoldReveals = revealSections.filter((s) => !/class="[^"]*\bhero\b/.test(s)).length;
  const results = [
    {
      id: 'nav-icons',
      level: 'FAIL',
      label: 'nav has icons',
      pass: navLinks >= 1 && navSvgs >= navLinks && /data-nav="(edge|centered|minimal)"/.test(html),
      detail: 'every nav link carries an inline SVG icon (no emoji as icons, V2-111); the nav is a vibe-driven variant, marked data-nav (V2-1148)',
    },
    {
      id: 'loading-state',
      level: 'FAIL',
      label: 'a loading/entrance state exists',
      pass:
        /class="[^"]*\breveal\b/.test(html) &&
        /html\.js \.reveal \{[^}]*opacity: 0/.test(style) &&
        !/(^|\n)\.reveal \{[^}]*opacity: 0/.test(style),
      detail: 'the one load entrance (.reveal), hidden only under html.js — landing content is baked, so the entrance cascade IS the loading state (no fake skeleton, V2-720)',
    },
    {
      id: 'smooth-scroll-reveals',
      level: 'FAIL',
      label: 'scroll behaviour is smooth with reveals',
      pass:
        // Full code (§41): a generated page carries real JS — zero
        // <script> tags fails, no exceptions. (IntersectionObserver
        // below already implies a script; this names the rule.)
        /<script[\s>]/.test(html) &&
        // Lenis, or the named native fallback (V2-1152): native
        // smooth scroll only counts when the page says so with a
        // no-lenis class. A bare scroll-behavior: smooth no longer
        // passes — that was the silent dashboard-only gap.
        ((/lenis\.min\.js/.test(html)) || (/scroll-behavior:\s*smooth/.test(style) && /no-lenis/.test(html))) &&
        /IntersectionObserver/.test(html) &&
        /class="[^"]*\breveal\b/.test(html) &&
        // First-scroll motion (V2-1150): the hero entrance plus at
        // least one reveal below the fold, one per section.
        belowFoldReveals >= 1 &&
        // A store page promises interactive content, so it needs a
        // content-motion hook (countdown, cart drawer, quick view or
        // scroll-snap) as well.
        (!/product-card|cart-drawer/.test(html) ||
          /(\.countdown|cart-drawer|quick-view|scroll-snap)/.test(html + style)),
      detail: 'Lenis (or the named no-lenis native fallback) + IntersectionObserver + the hero entrance (.reveal, or the vibe lib where one is wired) + at least one below-fold section reveal, in the manner the design calls for (V2-1150 — motion follows the design, never motion for motion\'s sake; V2-161 reworded 2026-11-30); a store page also needs a content-motion hook (countdown, cart drawer, quick view or scroll-snap)',
    },
    {
      id: 'motion-plan',
      level: 'WARN',
      label: 'motion follows the ux-motion plan',
      pass:
        /350ms/.test(style) &&
        /cubic-bezier\(0\.22, 1, 0\.36, 1\)/.test(style) &&
        !/transition:\s*all\b/.test(style),
      detail: '350ms entrance, one curve, no transition: all — the plan itself still needs a human eye',
    },
    {
      id: 'no-blank-first-paint',
      level: 'FAIL',
      label: 'no blank first paint',
      pass: /<h1[\s>]/.test(scriptless) && /<p class="lede">/.test(scriptless) && /data-hero="(standard|centered|split|editorial)"/.test(html),
      detail: 'the hero headline and lede are in the HTML at first paint; the hero is a vibe-driven variant, marked data-hero (V2-1149)',
    },
    {
      id: 'content-without-js',
      level: 'FAIL',
      label: 'content visible without JS',
      pass:
        /<h1[\s>]/.test(scriptless) &&
        /<nav[\s\S]*?<a /.test(scriptless) &&
        /html\.js \.reveal \{[^}]*opacity: 0/.test(style) &&
        !/(^|\n)\.reveal \{[^}]*opacity: 0/.test(style),
      detail: 'headline, nav links and section content are in the HTML; the hidden state exists only under html.js (V2-166)',
    },
  ];
  const fails = results.filter((r) => !r.pass && r.level === 'FAIL');
  const warns = results.filter((r) => !r.pass && r.level === 'WARN');
  return { results, fails, warns, pass: fails.length === 0, score: `${results.filter((r) => r.pass).length}/${results.length}` };
}

export function firstImpressionsGate(html, opts = {}) {
  if (opts.mode === 'landing') return landingGate(html);
  const style = (html.match(/<style>([\s\S]*?)<\/style>/) || ['', ''])[1];
  const nav = (html.match(/<nav class="main"[\s\S]*?<\/nav>/) || [''])[0];
  const scriptless = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const results = [
    {
      id: 'nav-icons',
      level: 'FAIL',
      label: 'nav has icons',
      pass: (nav.match(/<svg /g) || []).length >= 5,
      detail: 'every nav item carries an inline SVG icon (no emoji as icons, V2-111)',
    },
    {
      id: 'loading-state',
      level: 'FAIL',
      label: 'a loading/entrance state exists',
      pass:
        /class="skeleton"/.test(html) &&
        /fetch\(/.test(html) &&
        /assets\/data\.json/.test(html) &&
        /class="[^"]*\breveal\b/.test(html),
      detail: 'skeleton placeholders + a real fetch + the entrance cascade (skeleton is the loading state, cascade is the reveal)',
    },
    {
      id: 'smooth-scroll-reveals',
      level: 'FAIL',
      label: 'scroll behaviour is smooth with reveals',
      pass:
        // Full code (§41): zero <script> tags fails, no exceptions.
        /<script[\s>]/.test(html) &&
        (/lenis\.min\.js/.test(html) || /scroll-behavior:\s*smooth/.test(style)) &&
        /IntersectionObserver/.test(html) &&
        /class="[^"]*\breveal\b/.test(html) &&
        /(\.funnel-fill|\.donut-arc|\.bar-rect)/.test(style),
      detail: 'Lenis (or native smooth scroll) + IntersectionObserver + the one load entrance (.reveal) + a content-motion hook (funnel fill, donut arc or bar draw) — below-fold sections get no container entrance (V2-161, reworded 2026-11-29)',
    },
    {
      id: 'motion-plan',
      level: 'WARN',
      label: 'motion follows the ux-motion plan',
      pass:
        /350ms/.test(style) &&
        /cubic-bezier\(0\.22, 1, 0\.36, 1\)/.test(style) &&
        !/transition:\s*all\b/.test(style),
      detail: '350ms entrance, one curve, no transition: all — the plan itself still needs a human eye',
    },
    {
      id: 'no-blank-first-paint',
      level: 'FAIL',
      label: 'no blank first paint',
      pass: /class="skeleton"/.test(html) && /kpi-value/.test(html),
      detail: 'skeleton placeholders are in the HTML at first paint; baked numbers are behind them',
    },
    {
      id: 'content-without-js',
      level: 'FAIL',
      label: 'content visible without JS',
      pass:
        (scriptless.match(/<tr>/g) || []).length >= 1 &&
        /kpi-value/.test(scriptless) &&
        /html\.js \.reveal \{[^}]*opacity: 0/.test(style) &&
        !/(^|\n)\.reveal \{[^}]*opacity: 0/.test(style),
      detail: 'baked lead rows and KPI values are in the HTML; the hidden state exists only under html.js (V2-166)',
    },
  ];
  const fails = results.filter((r) => !r.pass && r.level === 'FAIL');
  const warns = results.filter((r) => !r.pass && r.level === 'WARN');
  return { results, fails, warns, pass: fails.length === 0, score: `${results.filter((r) => r.pass).length}/${results.length}` };
}

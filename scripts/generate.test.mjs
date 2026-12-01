/* V2 generate tests — `v2 generate <vibe> --name ...` writes a real page.
 * Zero dependencies, Node 18+. Run with `npm test`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const generateScript = join(repoRoot, 'scripts', 'generate.mjs');

function runGenerate(args) {
  return spawnSync(process.execPath, [generateScript, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

test('generate: hardcore gym writes a sport page that passes its own check', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'gym.html');
  const r = runGenerate(['hardcore', 'gym', '--name', 'Iron Works', '--headline', 'Train hard. Leave stronger.', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.ok(existsSync(out));
  const html = readFileSync(out, 'utf8');
  assert.match(html, /#C8E928/);
  assert.match(html, /Saira Condensed/);
  assert.match(html, /Iron Works/);
  assert.match(html, /Train hard\. Leave stronger\./);
  // §32, V2-1148–V2-1151: the hero is a vibe-driven variant, and the
  // hardcore-gym vibe is lenis+gsap — so the hero entrance comes
  // from GSAP, not from the shared .reveal (never doubled). The
  // below-fold sections still carry .reveal.
  assert.match(html, /<section class="hero" data-hero="standard">/);
  assert.match(html, /data-nav="edge"/);
  assert.match(html, /class="features reveal"/);
  assert.match(html, /assets\/lenis\.min\.js/);
  assert.match(html, /assets\/gsap\.min\.js/);
  assert.match(html, /assets\/ScrollTrigger\.min\.js/);
  assert.match(html, /gsap\.from\('\.hero'/);
  assert.match(r.stdout, /Score: 100\/100/);
  // V2-1143: the landing flow runs the first-impressions gate too.
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: clinic writes a booking section', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'clinic.html');
  const r = runGenerate(['clinic', '--name', 'Riverside Dental', '--headline', 'Book in under a minute.', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /#007948/);
  assert.match(html, /id="booking-form"/);
  assert.match(html, /Booked\./);
  assert.match(html, /Cancel or reschedule/);
});

test('generate: unknown vibe exits 1', () => {
  const r = runGenerate(['quux', 'zorp']);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /No exact match/);
});

test('generate: --combo C-03 uses the combo palette and passes its own check', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'combo.html');
  const r = runGenerate(['jet black portfolio', '--combo', 'C-03', '--name', 'Avinash Craft', '--headline', 'Your portfolio, built black.', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.ok(existsSync(out));
  const html = readFileSync(out, 'utf8');
  assert.match(html, /#080808/);
  assert.match(html, /#F51A3B/);
  assert.match(html, /combo C-03/);
  assert.match(r.stdout, /Palette: combo C-03/);
  assert.match(r.stdout, /Score: 100\/100/);
});

test('generate: --color "jet black" picks a black-led combo and prints its id', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'color.html');
  const r = runGenerate(['portfolio', '--color', 'jet black', '--name', 'Avinash Craft', '--headline', 'Your portfolio, built black.', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Colour: "jet black" → combo C-03/);
  assert.match(r.stdout, /Jet Black is the 60% colour/);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /#080808/);
  assert.match(r.stdout, /Score: 100\/100/);
});

test('generate: unknown --combo id exits 2', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const r = runGenerate(['portfolio', '--combo', 'C-99', '--out', join(dir, 'x.html')]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /no colour combo "C-99"/);
});

test('generate: --combo C-31 exits 2 without guessing a hex', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const r = runGenerate(['portfolio', '--combo', 'C-31', '--out', join(dir, 'x.html')]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /UNCERTAIN/);
});

test('generate: no arguments is a usage error', () => {
  const r = runGenerate([]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Usage: v2 generate/);
});

const DASHBOARD_FIXTURE = {
  leads: [
    { leadId: 'LEAD-DEMO-1', name: 'Demo Patient 01', phone: '804-555-0110', email: 'demo1@example.com', service: 'All-on-4', timeline: 'ASAP', score: 88, priority: 'high', status: 'booked', capturedAt: '2026-11-23T14:58:48.025Z', source: 'demo_seed', bookingUrl: 'https://schedule.example.test/book', crmId: 'CRM-DEMO-1' },
    { leadId: 'LEAD-DEMO-2', name: 'Demo Patient 02', phone: '804-555-0111', email: 'demo2@example.com', service: 'Single Implant', timeline: 'This Week', score: 52, priority: 'medium', status: 'no_show', capturedAt: '2026-11-21T13:58:48.025Z', source: 'demo_seed', bookingUrl: 'https://schedule.example.test/book', crmId: 'CRM-DEMO-2' },
    { leadId: 'LEAD-DEMO-3', name: 'Demo Patient 03', phone: '804-555-0112', email: 'demo3@example.com', service: 'General Consultation', timeline: 'Flexible', score: 31, priority: 'low', status: 'new', capturedAt: '2026-11-19T12:58:48.025Z', source: 'demo_seed', bookingUrl: 'https://schedule.example.test/book', crmId: 'CRM-DEMO-3' },
  ],
  metrics: { total: 3, booked: 1, showed: 0, pipeline: 150000, funnel: { submits: 3, valid: 3, bookingSent: 2, booked: 1, showed: 0, treatment: 0 }, priorityDist: { high: 1, medium: 1, low: 1 }, serviceDist: { 'All-on-4': 1, 'Single Implant': 1, 'General Consultation': 1 } },
  generatedAt: '2026-11-24T14:58:48.754Z',
};

test('generate: --dashboard builds a baked-data dashboard that passes its own check', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'data.json');
  writeFileSync(dataFile, JSON.stringify(DASHBOARD_FIXTURE), 'utf8');
  const outDir = join(dir, 'dash');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--name', 'Test Clinic', '--headline', 'Test dashboard', '--subhead', 'Three leads came in over 30 days. You can see each one, and where it stands.', '--out', outDir]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(join(outDir, 'index.html'), 'utf8');
  assert.match(html, /Demo Patient 01/);
  assert.match(html, /Demo Patient 03/);
  assert.match(html, /\$397/);
  assert.match(html, /Show rate 0%/);
  assert.doesNotMatch(html, /localhost/);
  assert.doesNotMatch(html, /150000/);
  assert.match(html, /pipeline field was stripped/);
  assert.ok(!existsSync(join(outDir, 'assets', 'echarts.min.js')));
  assert.ok(existsSync(join(outDir, 'assets', 'favicon.svg')));
  assert.ok(existsSync(join(outDir, 'assets', 'data.json')));
  const cleanData = JSON.parse(readFileSync(join(outDir, 'assets', 'data.json'), 'utf8'));
  assert.equal(cleanData.metrics.pipeline, undefined);
  assert.match(r.stdout, /Score: 100\/100/);
});

test('generate: --dashboard without --data exits 2', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--out', join(dir, 'dash')]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /needs --data/);
});

test('generate: --dashboard with a data file missing metrics exits 2', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'bad.json');
  writeFileSync(dataFile, JSON.stringify({ leads: [] }), 'utf8');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--out', join(dir, 'dash')]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /must hold/);
});

test('generate: --dashboard refuses a --name containing the real clinic name', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'data.json');
  writeFileSync(dataFile, JSON.stringify(DASHBOARD_FIXTURE), 'utf8');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--name', 'Richmond Implant Studio', '--headline', 'Test dashboard', '--subhead', 'Three leads came in.', '--out', join(dir, 'dash')]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /RM Dental Studio/);
});

test('generate: --dashboard ships the motion plan (Lenis, one entrance, reduced-motion fallback)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'data.json');
  writeFileSync(dataFile, JSON.stringify(DASHBOARD_FIXTURE), 'utf8');
  const outDir = join(dir, 'dash');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--name', 'Test Clinic', '--headline', 'Test dashboard', '--subhead', 'Three leads came in over 30 days. You can see each one, and where it stands.', '--out', outDir]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(join(outDir, 'index.html'), 'utf8');
  assert.match(r.stdout, /Score: 100\/100/);
  // Lenis vendored from the local libs checkout, wired in.
  assert.ok(existsSync(join(outDir, 'assets', 'lenis.min.js')));
  assert.match(html, /<script src="assets\/lenis\.min\.js"><\/script>/);
  assert.match(html, /new Lenis\(\{ lerp: 0\.1 \}\)/);
  assert.match(html, /lenis\.scrollTo\(target, \{ offset: -headerOffset\(\), duration: 0\.6 \}\)/);
  // One authored entrance: hero lines + KPI cards cascade, nothing else fades.
  // V2-161 (reworded 2026-11-29): NO settle anywhere — no .settle CSS, no
  // settle class on any heading or intro, no 800ms in-view failsafe.
  assert.match(html, /class="reveal"/);
  assert.match(html, /class="kpi reveal"/);
  assert.match(html, /html\.js \.reveal \{ opacity: 0; transform: translateY\(12px\);/);
  assert.doesNotMatch(html, /settle/);
  assert.doesNotMatch(html, /\}, 800\);/);
  // Stagger is 40ms steps (0/40/80/120, V2-957 — window 120ms, inside ~300ms).
  assert.match(html, /style="--d: 120ms"/);
  assert.doesNotMatch(html, /style="--d: 150ms"/);
  assert.doesNotMatch(html, /style="--d: 180ms"/);
  // State-change motion: header shadow on scroll (tokenized, not a literal),
  // funnel fills draw on view, charts draw on view (hand-built SVG now).
  assert.match(html, /--shadow-header: 0 6px 16px oklch\(21% 0\.025 170 \/ 0\.16\);/);
  assert.match(html, /header\.site\.scrolled \{ box-shadow: var\(--shadow-header\); \}/);
  assert.match(html, /html\.js \.funnel-fill \{ transform: scaleX\(0\); \}/);
  assert.match(html, /class="donut-arc/);
  assert.match(html, /class="bar-rect"/);
  assert.match(html, /scroll-margin-top: calc\(var\(--header-h\) \+ 24px\)/);
  // Funnel + charts draw only when actually in view (threshold 0.5 — the
  // old 0.1/0.2 fired at load); the 3000ms global failsafe covers the
  // load entrance only, and the funnel has no unconditional force-in.
  assert.match(html, /threshold: 0\.5/);
  // Exactly one 0.5 observer (the charts — cards are 402px, so 50% is
  // reachable on mobile too). The funnel uses a centre-band observer
  // (rootMargin -45%): threshold 0.5 on the whole funnel section can
  // never fire on mobile, where the section (1768px) is taller than the
  // viewport (844px). The load entrance keeps its own 0.1 observer — it
  // is in view at load by design.
  assert.equal((html.match(/threshold: 0\.5/g) || []).length, 1);
  assert.match(html, /rootMargin: '-45% 0px -45% 0px'/);
  assert.doesNotMatch(html, /threshold: 0\.2/);
  assert.match(html, /\}, 3000\);/);
  assert.match(html, /function initFunnelOnView\(\)/);
  // Replay after data load only if the first play never ran (no double-play).
  assert.match(html, /if \(document\.querySelector\('\.kpi\.reveal\.in'\)\) return;/);
  // Audit flash on re-render only (opacity pulse on a tint overlay, 200ms).
  assert.match(html, /class="audit"/);
  assert.match(html, /audit-flash 200ms ease-out/);
  assert.match(html, /renderedOnce/);
  // Reduced motion: the fallback is present in CSS and JS.
  assert.match(html, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(html, /matchMedia\('\(prefers-reduced-motion: reduce\)'\)/);
  assert.match(html, /document\.documentElement\.classList\.add\('no-lenis'\)/);
  // Banned motion, mechanically: no transition: all, no linear easing in
  // any transition/animation, no layout property in any transition.
  const style = html.match(/<style>([\s\S]*?)<\/style>/)[1];
  assert.doesNotMatch(style, /transition:\s*all\b/);
  for (const m of style.matchAll(/(?:transition|animation):[^;]+;/g)) {
    assert.doesNotMatch(m[0], /\blinear\b/);
  }
  for (const m of style.matchAll(/transition:[^;]+;/g)) {
    assert.doesNotMatch(m[0], /\b(width|height|top|left|margin|padding)\b/);
  }
});

test('generate: --dashboard nav items each carry a proper inline SVG icon (no emoji)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'data.json');
  writeFileSync(dataFile, JSON.stringify(DASHBOARD_FIXTURE), 'utf8');
  const outDir = join(dir, 'dash');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--name', 'Test Clinic', '--headline', 'Test dashboard', '--subhead', 'Three leads came in.', '--out', outDir]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(join(outDir, 'index.html'), 'utf8');
  const nav = html.match(/<nav class="main"[\s\S]*?<\/nav>/)[0];
  assert.equal((nav.match(/<svg /g) || []).length, 5);
  assert.equal((nav.match(/aria-hidden="true"/g) || []).length, 5);
  assert.equal((nav.match(/width="16" height="16"/g) || []).length, 5);
  for (const label of ['Overview', 'Funnel', 'Leads', 'Workflows', 'Settings']) assert.match(nav, new RegExp(label));
  // Icons are line icons in currentColor — one stroke, no second colour, no fill.
  for (const m of nav.matchAll(/<svg[^>]*>/g)) {
    assert.match(m[0], /stroke="currentColor"/);
    assert.match(m[0], /fill="none"/);
  }
  assert.doesNotMatch(nav, /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u);
});

test('generate: --dashboard without --name defaults to RM Dental Studio and ships 0x Richmond', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'data.json');
  writeFileSync(dataFile, JSON.stringify(DASHBOARD_FIXTURE), 'utf8');
  const outDir = join(dir, 'dash');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--headline', 'Test dashboard', '--subhead', 'Three leads came in.', '--out', outDir]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(join(outDir, 'index.html'), 'utf8');
  assert.match(html, /RM Dental Studio/);
  assert.doesNotMatch(html, /Richmond/);
  // KPI figure: no tabular-nums on the KPI value (it stretched the comma cell to "$1 , 985").
  const kpiRule = html.match(/\.kpi \.kpi-value \{[^}]*\}/)[0];
  assert.doesNotMatch(kpiRule, /tabular-nums/);
  // Lead IDs: ellipsis + title (the long ID wrapped to 2 lines and made
  // row 1 20px taller); the full ID is one hover away.
  assert.doesNotMatch(html, /overflow-wrap: anywhere/);
  assert.match(html, /\.lead-id \{ display: block; font-size: 13px; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var\(--color-muted\); \}/);
  assert.match(html, /title="LEAD-DEMO-1"/);
});

test('generate: --dashboard redesign — single-hue funnel, SVG charts, skip link, no duplicate :root', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'data.json');
  writeFileSync(dataFile, JSON.stringify(DASHBOARD_FIXTURE), 'utf8');
  const outDir = join(dir, 'dash');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--name', 'Test Clinic', '--headline', 'Test dashboard', '--subhead', 'Three leads came in.', '--out', outDir, '--site-url', 'https://example.test']);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(join(outDir, 'index.html'), 'utf8');
  // One :root block only (C15) — the font vars are merged into the theme block.
  assert.equal((html.match(/:root \{/g) || []).length, 1);
  // No colour literal outside the token block (FAIL 48 is tokenized now).
  assert.doesNotMatch(html, /rgba\(12, 28, 22, 0\.16\)/);
  // Funnel is one hue, not six (C2): fills are color-mix steps off the accent, no day tints.
  assert.doesNotMatch(html, /tint-p-mon|tint-p-tue/);
  for (const n of [0, 1, 2, 3, 4, 5]) assert.match(html, new RegExp(`\\.fill-${n} \\{ background:`));
  // Charts are hand-built SVG with values in the markup (C11 option b, C5):
  // donut carries the centre total, bars carry labels + values, no redundant legend.
  assert.match(html, /class="donut-total">3<\/text>/);
  assert.match(html, /class="bar-label">All-on-4<\/text>/);
  assert.match(html, /class="bar-value">1<\/text>/);
  assert.doesNotMatch(html, /<script src="assets\/echarts\.min\.js">/);
  // Skip link (G12), favicon + absolute og:image (C10), scroll progress (G2).
  assert.match(html, /<a class="skip-link" href="#main">Skip to main content<\/a>/);
  assert.match(html, /<link rel="icon" href="assets\/favicon\.svg" type="image\/svg\+xml">/);
  assert.match(html, /<meta property="og:image" content="https:\/\/example\.test\/assets\/og\.jpg">/);
  assert.match(html, /id="progress-fill"/);
  // Nav gap on the 4px scale (REFLEX 24b) and no underline inside the pill (C8).
  assert.match(html, /gap: var\(--space-2\);/);
  // The redesign's own spacing is on the 4px scale too (24b sweep 2026-11-29).
  assert.match(html, /\.skip-link \{[^}]*padding: var\(--space-3\) var\(--space-4\);/);
  assert.match(html, /\.funnel-band \{[^}]*padding: var\(--space-4\) 0;/);
  assert.match(html, /\.funnel-panel \{ flex: 1; display: flex; flex-direction: column;/);
  // Shared layout system (W2): tokens in the one :root block; the funnel
  // pair stretches (its bands earn the height), the health pair aligns
  // by tops and is never stretched (§28: equal heights are never bought
  // with empty space — the panel sizes to its content and the status
  // line sits one token below the strip, not at a stretched foot).
  assert.match(html, /--wrap-max: 1200px;/);
  assert.match(html, /--space-section: 40px;/);
  assert.match(html, /--col-pair: 7fr 5fr;/);
  assert.match(html, /--measure: 680px;/);
  assert.match(html, /\.funnel-charts \{[^}]*align-items: stretch;/);
  assert.match(html, /\.health-grid \{[^}]*align-items: start;/);
  const statusLineRule = html.match(/\.status-line \{[^}]*\}/)[0];
  assert.doesNotMatch(statusLineRule, /margin: auto/);
  // Workflow health is a status strip + a timeline, not four cards.
  assert.match(html, /class="status-panel"/);
  assert.match(html, /class="status-strip"/);
  assert.match(html, /Data feed: Live file/);
  assert.doesNotMatch(html, /health-card/);
  assert.doesNotMatch(html, /audit-card/);
  // Nav redesign: brand block, tint active (not a filled green pill),
  // Refresh the single filled-green element at 44px, status in the bar.
  assert.match(html, /class="brand-mark"/);
  assert.match(html, /Demo dashboard<\/span>/);
  assert.match(html, /class="nav-status">Checked <time id="checked">just now<\/time>/);
  assert.match(html, /\.btn-small \{ min-height: 44px;/);
  assert.match(html, /color-mix\(in oklch, var\(--color-accent\) 14%, transparent\)/);
  assert.match(html, /\.pill \{[^}]*gap: var\(--space-2\);/);
  assert.match(html, /\.sk-line \{[^}]*margin-bottom: var\(--space-3\);/);
  assert.match(html, /\.detail-inner p \{ margin: 0 0 var\(--space-2\); \}/);
  assert.match(html, /\.audit li \{ padding: var\(--space-3\) 0;/);
  const navHover = html.match(/nav\.main a:hover \{[^}]*\}/)[0];
  assert.doesNotMatch(navHover, /text-decoration/);
  // No window-light pane (C3): dose's --light is ~1.8% lighter than the
  // paper, so a faithful drift is invisible at any opacity — verified
  // mid-crossing in real Chromium. The decoration is removed, not faked.
  assert.doesNotMatch(html, /light-pane/);
  assert.match(html, /demo seeds/);
  assert.match(html, /high priority/);
  // Priority is icon + word on an outline pill; status is a filled word pill (C13).
  assert.match(html, /class="pill pri-high"><svg/);
  assert.match(html, /\.pri-high, \.pri-medium, \.pri-low \{ background: transparent;/);
  // Detail rows carry real detail (C6): score rank, journey, next step.
  assert.match(html, /Score 88, 1st of 3 in this snapshot/);
  assert.match(html, /Journey so far: form to valid to booking link sent to booked\./);
  assert.match(html, /Next: Confirm the visit the day before\./);
});

test('generate: --dashboard loading path — skeleton + real fetch + error and empty states', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'data.json');
  writeFileSync(dataFile, JSON.stringify(DASHBOARD_FIXTURE), 'utf8');
  const outDir = join(dir, 'dash');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--name', 'Test Clinic', '--headline', 'Test dashboard', '--subhead', 'Three leads came in.', '--out', outDir]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(join(outDir, 'index.html'), 'utf8');
  // Skeleton placeholders matching the content shapes (V2-718/719).
  assert.match(html, /class="skeleton"/);
  assert.match(html, /class="sk-band"/);
  assert.match(html, /class="sk-row"/);
  assert.match(html, /html\.js-loading \.skeleton \{ display: block; \}/);
  // Real fetch of the shipped data file; Refresh re-reads and re-renders (C9).
  assert.match(html, /var DATA_URL = 'assets\/data\.json';/);
  assert.match(html, /fetch\(DATA_URL, \{ cache: 'no-store' \}\)/);
  assert.match(html, /function renderAll\(data\)/);
  assert.match(html, /document\.getElementById\('refresh-btn'\)\.addEventListener\('click'/);
  assert.match(html, /setInterval\(function \(\) \{ refreshData\(false\); \}, 30000\);/);
  // No dead code: the old clock-tick stub is gone; success signal is a check-draw (G9).
  assert.doesNotMatch(html, /var cdEl = null/);
  assert.match(html, /class="icon-check"/);
  assert.match(html, /showRefreshSuccess/);
  // Error state (G7) and empty states (G6) exist in the page.
  assert.match(html, /id="load-error" role="alert"/);
  assert.match(html, /No leads in this snapshot yet\./);
  assert.match(html, /No priority data to chart yet\./);
  assert.match(html, /No service data to chart yet\./);
  // Press squash (G8) and KPI count-up (G4) are wired.
  assert.match(html, /\.btn:active \{ transform: scaleX\(1\.1\) scaleY\(0\.9\); \}/);
  assert.match(html, /function countUp\(el\)/);
  // Phone normalisation (C7): the 10-digit number is dashed in the baked page and the shipped data file.
  assert.match(html, /804-555-0110/);
  const cleanData = JSON.parse(readFileSync(join(outDir, 'assets', 'data.json'), 'utf8'));
  assert.equal(cleanData.leads[0].phone, '804-555-0110');
});

test('generate: first-impressions gate passes 6/6 on the dashboard and fails a page with no nav icons', async () => {
  const { firstImpressionsGate } = await import('./first-impressions-gate.mjs');
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'data.json');
  writeFileSync(dataFile, JSON.stringify(DASHBOARD_FIXTURE), 'utf8');
  const outDir = join(dir, 'dash');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--name', 'Test Clinic', '--headline', 'Test dashboard', '--subhead', 'Three leads came in.', '--out', outDir]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
  const html = readFileSync(join(outDir, 'index.html'), 'utf8');
  const gate = firstImpressionsGate(html);
  assert.equal(gate.pass, true);
  assert.equal(gate.fails.length, 0);
  // A page whose nav has no icons fails the gate on that item.
  const stripped = html.replace(/<svg viewBox="0 0 24 24" width="16"[^>]*>[\s\S]*?<\/svg>/g, '');
  const bad = firstImpressionsGate(stripped);
  assert.equal(bad.pass, false);
  assert.ok(bad.fails.some((f) => f.id === 'nav-icons'));
});

test('generate: --dashboard follows the design workflow in order (sitemap → structure → colour → typography → animation → balance → final check)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'data.json');
  writeFileSync(dataFile, JSON.stringify(DASHBOARD_FIXTURE), 'utf8');
  const outDir = join(dir, 'dash');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--name', 'Test Clinic', '--headline', 'Test dashboard', '--subhead', 'Three leads came in.', '--out', outDir]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  // The plan output lists the seven steps in order (Avinash, 2026-11-29).
  assert.match(r.stdout, /1\. Sitemap[\s\S]*2\. Structure[\s\S]*3\. Colour[\s\S]*4\. Typography[\s\S]*5\. Animation[\s\S]*6\. Balance[\s\S]*7\. Final check/);
  assert.match(r.stdout, /Freshness: SKILLS-MAP\.md (read at build time|not found)/);
  // The generated page carries the workflow + freshness note in its header comment.
  const html = readFileSync(join(outDir, 'index.html'), 'utf8');
  assert.match(html, /Design workflow \(Avinash, 2026-11-29\): sitemap → structure → colour → typography → animation → balance → final check\./);
  assert.match(html, /(Freshness: SKILLS-MAP\.md \d{4}-\d{2}-\d{2}, \d+ custom skills on disk at build time\.|Freshness: SKILLS-MAP\.md not found at build time — no live lookup faked\.)/);
  // The workflow section exists in the skill doc, same order, same seven steps.
  // Read the live skill doc (repo root), not the v0.4.0 staging snapshot —
  // the snapshot is not in the repo, so the suite failed on a fresh clone.
  const skill = readFileSync(join(repoRoot, 'SKILL.md'), 'utf8');
  assert.match(skill, /## Design workflow — sitemap to final check/);
  assert.match(skill, /\(1\) Sitemap[\s\S]*\(2\) Structure[\s\S]*\(3\) Colour[\s\S]*\(4\) Typography[\s\S]*\(5\) Animation[\s\S]*\(6\) Balance pass[\s\S]*\(7\) Final check/);
  assert.match(skill, /a build that\s+skips a step is not done/);
});

test('generate: --dashboard has exactly one entrance (V2-161) and the gate passes 6/6 after the gate fix', async () => {
  const { firstImpressionsGate } = await import('./first-impressions-gate.mjs');
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-dash-'));
  const dataFile = join(dir, 'data.json');
  writeFileSync(dataFile, JSON.stringify(DASHBOARD_FIXTURE), 'utf8');
  const outDir = join(dir, 'dash');
  const r = runGenerate(['clinic', 'dashboard', '--dashboard', '--data', dataFile, '--name', 'Test Clinic', '--headline', 'Test dashboard', '--subhead', 'Three leads came in.', '--out', outDir]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
  const html = readFileSync(join(outDir, 'index.html'), 'utf8');
  const gate = firstImpressionsGate(html);
  assert.equal(gate.pass, true);
  // (a) ZERO settle classes anywhere in the markup or the CSS.
  assert.doesNotMatch(html, /class="[^"]*\bsettle\b/);
  assert.doesNotMatch(html, /\.settle\b/);
  // (b) Exactly one entrance class family: .reveal on hero lines + KPI
  // cards only — nothing with .reveal below the KPI section (scripts
  // stripped, so the JS querySelectorAll strings cannot false-fire).
  const scriptless = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const belowKpi = scriptless.split('id="funnel"')[1];
  assert.doesNotMatch(belowKpi, /class="[^"]*\breveal\b/);
  assert.equal((scriptless.match(/class="[^"]*\breveal\b/g) || []).length, 8);
  // (d) The regenerated dashboard passes its own check with no V2-161 WARN.
  const check = spawnSync(process.execPath, [join(repoRoot, 'scripts', 'check.mjs'), join(outDir, 'index.html'), '--score'], { cwd: repoRoot, encoding: 'utf8' });
  assert.equal(check.status, 0, check.stdout || check.stderr);
  assert.doesNotMatch(check.stdout, /V2-161/);
  assert.match(check.stdout, /Score: 100\/100/);
});

test('check: V2-161 WARN fires on two section settles and passes on one entrance', () => {
  const two = spawnSync(process.execPath, [join(repoRoot, 'scripts', 'check.mjs'), join(repoRoot, 'staging', 'fixtures', 'motion-two-settles.html'), '--score'], { cwd: repoRoot, encoding: 'utf8' });
  assert.equal(two.status, 0, two.stdout || two.stderr);
  assert.match(two.stdout, /WARN V2-161/);
  assert.match(two.stdout, /Score: 98\/100/);
  const one = spawnSync(process.execPath, [join(repoRoot, 'scripts', 'check.mjs'), join(repoRoot, 'staging', 'fixtures', 'motion-one-entrance.html'), '--score'], { cwd: repoRoot, encoding: 'utf8' });
  assert.equal(one.status, 0, one.stdout || one.stderr);
  assert.doesNotMatch(one.stdout, /V2-161/);
  assert.match(one.stdout, /Score: 100\/100/);
});

/* --palette and --ecommerce (Part V, V2-1143–V2-1145, §31). The
 * checks for these generator rules are the gate and these tests —
 * the text scan cannot see what the generator chose to build. */
test('generate: --palette pins three exact hex colours verbatim (V2-1144)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'palette.html');
  const r = runGenerate(['hardcore', 'gym', '--name', 'Iron Works', '--headline', 'Train hard. Leave stronger.', '--palette', '#FFFFFF,#111111,#FF6B35', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /--color-dominant: #FFFFFF;/);
  assert.match(html, /--color-secondary: #111111;/);
  assert.match(html, /--color-accent: #FF6B35;/);
  assert.match(html, /Palette: --palette #FFFFFF, #111111, #FF6B35 — exact as given \(V2-1064\)/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --palette with --combo exits 2, and a bad --palette exits 2', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'x.html');
  const both = runGenerate(['gym', '--combo', 'C-03', '--palette', '#FFFFFF,#111111,#FF6B35', '--out', out]);
  assert.equal(both.status, 2);
  assert.match(both.stderr, /--palette or --combo\/--color, not both/);
  const bad = runGenerate(['gym', '--palette', '#FFFFFF,#111111', '--out', out]);
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /exactly three hex colours/);
});

test('generate: --products without --ecommerce exits 2', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'x.html');
  const r = runGenerate(['gym', '--products', join(dir, 'products.json'), '--out', out]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /need --ecommerce/);
});

test('generate: --ecommerce without --products renders the store chrome and names what is omitted (V2-1145)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'store.html');
  const r = runGenerate(['premium', 'ecommerce', 'store', 'shopping', '--name', 'NovaTrend', '--headline', 'Shop the drop.', '--subhead', 'New pieces, every week.', '--ecommerce', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /id="shop"/);
  assert.match(html, /class="nav-toggle"/);
  assert.match(html, /\[Your products go here/);
  // No products, so no cart drawer and no quick-view dialog: dead
  // markup is not shipped (sloplint FAIL 76).
  assert.doesNotMatch(html, /id="cart-drawer"/);
  assert.doesNotMatch(html, /id="quick-view"/);
  assert.match(r.stdout, /Note: Product grid omitted — no --products file given\./);
  assert.match(r.stdout, /Note: Flash sale omitted — no sale end date/);
  assert.match(r.stdout, /Note: no og:image/);
  // The shopping vibe has no theme photo and no product photo, so
  // V2-196 warns once: 98/100, still exit 0.
  assert.match(r.stdout, /Score: 98\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

const TINY_PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');

test('generate: --ecommerce --products renders real products with prices and passes check and gate (V2-1141, V2-1145)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  writeFileSync(join(dir, 'hoodie.png'), TINY_PNG);
  writeFileSync(join(dir, 'shoe.png'), TINY_PNG);
  const productsFile = join(dir, 'products.json');
  writeFileSync(productsFile, JSON.stringify({
    saleEnds: '2026-12-15T23:59:59Z',
    announcement: 'Free shipping over $75',
    products: [
      { name: 'Essential Hoodie', price: 59.99, image: 'hoodie.png', category: 'Hoodies', badge: 'New', rating: 4.8 },
      { name: 'Air Max 270', price: 129.99, image: 'shoe.png', category: 'Shoes', badge: 'Best seller', oldPrice: 149.99, rating: 4.9 },
    ],
    testimonials: [{ quote: 'The hoodie is my daily wear now.', name: 'Priya' }],
    faqs: [{ q: 'How fast is shipping?', a: 'Orders ship in 2 business days.' }],
  }), 'utf8');
  const out = join(dir, 'store.html');
  const r = runGenerate(['premium', 'ecommerce', 'store', 'shopping', '--name', 'NovaTrend', '--headline', 'Shop the drop.', '--subhead', 'New pieces, every week.', '--ecommerce', '--products', productsFile, '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /Essential Hoodie/);
  assert.match(html, /\$59\.99/);
  assert.match(html, /assets\/products\/1-hoodie\.png/);
  assert.match(html, /assets\/products\/2-shoe\.png/);
  assert.match(html, /data-ends="2026-12-15T23:59:59Z"/);
  assert.match(html, /id="cart-drawer"/);
  assert.match(html, /id="quick-view"/);
  assert.match(html, /id="new"/);
  assert.match(html, /id="best"/);
  assert.match(html, /id="trending"/);
  assert.match(html, /id="sale"/);
  assert.match(html, /Free shipping over \$75/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
  assert.ok(existsSync(join(dir, 'assets', 'products', '1-hoodie.png')));
  assert.ok(existsSync(join(dir, 'assets', 'products', '2-shoe.png')));
});

test('generate: --ecommerce --products with a product missing its price exits 2 and invents nothing (V2-142)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  writeFileSync(join(dir, 'serum.png'), TINY_PNG);
  const productsFile = join(dir, 'products.json');
  writeFileSync(productsFile, JSON.stringify({
    products: [{ name: 'Amber Serum', image: 'serum.png' }],
  }), 'utf8');
  const out = join(dir, 'store.html');
  const r = runGenerate(['premium', 'ecommerce', 'store', 'shopping', '--name', 'NovaTrend', '--headline', 'Shop the drop.', '--subhead', 'New pieces.', '--ecommerce', '--products', productsFile, '--out', out]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Amber Serum.*no valid price/);
  assert.match(r.stderr, /never invents a price/);
  assert.ok(!existsSync(out));
});

/* Part W — NO-GENERIC + ASSETS FIT RIGHT + REFERENCES FIRST
 * (V2-1146–V2-1159, §32). The checks for these generator rules are
 * the gate and these tests — the text scan cannot see what the
 * generator chose to build. */
test('generate: clinic is lenis-only with its own fonts, minimal nav — the health hero pattern overrides centered to split (V2-1147–V2-1152, V2-1163)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'clinic.html');
  const r = runGenerate(['clinic', '--name', 'Riverside Dental', '--headline', 'Book in under a minute.', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /Schibsted Grotesk/);
  assert.match(html, /Instrument Sans/);
  assert.doesNotMatch(html, /'Inter'|"Inter"|\bAnton\b/);
  assert.match(html, /data-nav="minimal"/);
  // The vibe pins a centered hero, but the brief-detected health
  // industry has a recorded split hero pattern (live harvest), so
  // V2-1163 applies the split — the nav, fonts and lenis-only
  // motion are untouched.
  assert.match(html, /<section class="hero reveal" data-hero="split" data-pattern="collectui-hero-health-01">/);
  // §34: the health CTA is a modal (copy-link + live-page pill).
  assert.match(html, /<section class="cta reveal" id="book" data-cta="modal" data-pattern="collectui-cta-health-01">/);
  // Lenis-only vibe: the hero entrance is the shared .reveal, and
  // no other motion lib is claimed (the hero assertion above already
  // pins the .reveal class on the section).
  assert.match(html, /assets\/lenis\.min\.js/);
  assert.doesNotMatch(html, /gsap\.min\.js|motion\.umd\.min\.js|three\.module\.js/);
  assert.match(html, /class="features reveal"/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: gen-z-chaos wires Motion One, never GSAP (V2-1150–V2-1152)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'chaos.html');
  const r = runGenerate(['gen', 'z', 'chaos', '--name', 'Static Noise', '--headline', 'Loud on purpose.', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /Space Grotesk/);
  assert.match(html, /data-nav="centered"/);
  // §36: the brief-detected entertainment industry applies the
  // photo hero (film hero, supp-hero-p6-125) over the vibe's
  // centered hero — the nav, fonts and Motion One wiring are
  // untouched.
  assert.match(html, /<section class="hero hero-photo" data-hero="photo" data-pattern="supp-hero-p6-125">/);
  assert.match(html, /class="hero-overlay"/);
  assert.match(html, /assets\/motion\.umd\.min\.js/);
  assert.match(html, /Motion\.animate\('\.hero'/);
  assert.doesNotMatch(html, /gsap\.min\.js|three\.module\.js/);
  // The lib drives the hero entrance, never doubled with .reveal.
  assert.match(html, /class="features reveal"/);
  // 98, not 100: V2-191 warns once — the photo hero uses the
  // gen-z-chaos theme photo, which is 485KB (over the 300KB cap).
  assert.match(r.stdout, /Score: 98\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: ai-tool-dark wires three.js as an ambient hero field (V2-1150–V2-1152)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'ai.html');
  const r = runGenerate(['AI', 'tool', 'dark', '--name', 'Night Shift', '--headline', 'Render after dark.', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /Mona Sans/);
  // §34: the ai-tools nav is a command palette (Cmd+K wayfinding),
  // so the vibe's minimal nav is replaced — the split hero and the
  // three.js ambient field still wire exactly as before.
  assert.match(html, /data-nav="command-palette"/);
  assert.match(html, /data-palette-open/);
  assert.match(html, /class="palette" data-palette/);
  // The vibe pins a standard hero, but the brief-detected ai-tools
  // industry has a recorded split hero pattern (live harvest), so
  // V2-1163 applies the split — the three.js ambient field still
  // wires exactly as before.
  assert.match(html, /data-hero="split"/);
  assert.match(html, /assets\/three\.module\.js/);
  assert.match(html, /type="importmap"/);
  assert.match(html, /hero-canvas/);
  assert.doesNotMatch(html, /gsap\.min\.js|motion\.umd\.min\.js/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: shopping split hero uses the supplied hero image, never a placeholder (V2-1149, V2-1153, V2-1155)', () => {
  // travel-hero is the other split entry, but its theme still has a
  // TBD hex for the photo slot, so a bare travel generate exits 2 —
  // the shopping vibe + --assets is the split-hero proof.
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  writeFileSync(join(dir, 'hero.png'), TINY_PNG);
  const assetsFile = join(dir, 'assets.json');
  writeFileSync(assetsFile, JSON.stringify({ hero: 'hero.png' }), 'utf8');
  const out = join(dir, 'shop.html');
  const r = runGenerate(['premium', 'ecommerce', 'store', 'shopping', '--name', 'NovaTrend', '--headline', 'Shop the drop.', '--assets', assetsFile, '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(out, 'utf8');
  // The entry pins "Archivo 800" / "Work Sans" — the generator
  // writes the family in :root and the weight in the Google Fonts
  // URL, so assert the tokens, not the "Archivo 800" string.
  assert.match(html, /--font-display: 'Archivo', sans-serif;/);
  assert.match(html, /--font-body: 'Work Sans', sans-serif;/);
  assert.match(html, /family=Archivo:wght@800/);
  assert.match(html, /data-nav="edge"/);
  assert.match(html, /data-hero="split"/);
  assert.match(html, /<section class="hero reveal" data-hero="split">/);
  const heroAt = html.indexOf('assets/hero-hero.png');
  const heroSectionAt = html.indexOf('<section class="hero');
  assert.ok(heroAt > heroSectionAt, 'hero image is inside the hero section');
  assert.doesNotMatch(html, /placehold\.co|picsum\.photos/);
  // 98, not 100: the shopping vibe has no theme photo, so V2-196
  // warns once (no og:image) — the same documented reason as the
  // Part V no-products store test.
  assert.match(r.stdout, /Score: 98\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --assets places the hero and section images and references every one (V2-1153, V2-1157)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  writeFileSync(join(dir, 'hero.png'), TINY_PNG);
  writeFileSync(join(dir, 'features.png'), TINY_PNG);
  const assetsFile = join(dir, 'assets.json');
  writeFileSync(assetsFile, JSON.stringify({
    hero: 'hero.png',
    sections: { features: 'features.png' },
  }), 'utf8');
  const out = join(dir, 'page.html');
  const r = runGenerate(['hardcore', 'gym', '--name', 'Iron Works', '--headline', 'Train hard. Leave stronger.', '--assets', assetsFile, '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(out, 'utf8');
  assert.ok(existsSync(join(dir, 'assets', 'hero-hero.png')));
  assert.ok(existsSync(join(dir, 'assets', 'features-features.png')));
  assert.match(html, /assets\/hero-hero\.png/);
  assert.match(html, /assets\/features-features\.png/);
  // The hero image sits in the hero, the section image in its section.
  const heroAt = html.indexOf('assets/hero-hero.png');
  const heroSectionAt = html.indexOf('<section class="hero"');
  assert.ok(heroAt > heroSectionAt, 'hero image is inside the hero section');
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --assets with a missing file, an unknown key, or --ecommerce exits 2 (V2-1156)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  writeFileSync(join(dir, 'hero.png'), TINY_PNG);
  const missingFile = join(dir, 'missing.json');
  writeFileSync(missingFile, JSON.stringify({ hero: 'gone.png' }), 'utf8');
  const out = join(dir, 'x.html');
  const missing = runGenerate(['gym', '--assets', missingFile, '--out', out]);
  assert.equal(missing.status, 2);
  assert.match(missing.stderr, /gone\.png/);
  const unknownFile = join(dir, 'unknown.json');
  writeFileSync(unknownFile, JSON.stringify({ hero: 'hero.png', footer: 'hero.png' }), 'utf8');
  const unknown = runGenerate(['gym', '--assets', unknownFile, '--out', out]);
  assert.equal(unknown.status, 2);
  assert.match(unknown.stderr, /footer/);
  const okFile = join(dir, 'ok.json');
  writeFileSync(okFile, JSON.stringify({ hero: 'hero.png' }), 'utf8');
  const both = runGenerate(['premium', 'ecommerce', 'store', 'shopping', '--assets', okFile, '--ecommerce', '--out', out]);
  assert.equal(both.status, 2);
  assert.match(both.stderr, /--assets is for landing pages/);
});

test('generate: store product images carry their natural dims (V2-1154)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  writeFileSync(join(dir, 'hoodie.png'), TINY_PNG);
  const productsFile = join(dir, 'products.json');
  writeFileSync(productsFile, JSON.stringify({
    products: [{ name: 'Essential Hoodie', price: 59.99, image: 'hoodie.png', category: 'Hoodies' }],
  }), 'utf8');
  const out = join(dir, 'store.html');
  const r = runGenerate(['premium', 'ecommerce', 'store', 'shopping', '--name', 'NovaTrend', '--headline', 'Shop the drop.', '--subhead', 'New pieces.', '--ecommerce', '--products', productsFile, '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const html = readFileSync(out, 'utf8');
  // TINY_PNG is 1×1, so the card image must say 1×1 — never the
  // old hardcoded 600×600 stretch.
  assert.match(html, /<img[^>]+src="assets\/products\/1-hoodie\.png"[^>]+width="1"[^>]+height="1"/);
  assert.doesNotMatch(html, /width="600" height="600"/);
  assert.match(r.stdout, /Score: 100\/100/);
});

test('generate: --reference costar-dashboard leads with its tokens (V2-1158–V2-1159)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'costar.html');
  const r = runGenerate(['finance', 'loan', 'dashboard', '--name', 'Meridian Loans', '--headline', 'Risk, priced in plain sight.', '--reference', 'costar-dashboard', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Reference: costar-dashboard \(CoStar SaaS Dashboard\) — palette \+ fonts lead; gaps filled by vibe defaults: layout \(a top-nav dashboard layout — this is a landing page\); motion \(the reference shows no live motion\); semantic colours \(recorded in the reference file, no palette slot yet\)\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /--color-dominant: #F7F7F7;/);
  assert.match(html, /--color-secondary: #000000;/);
  assert.match(html, /--color-accent: #FF8800;/);
  assert.match(html, /'Urbanist'/);
  assert.match(html, /Reference: costar-dashboard/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --reference financial-dashboard names every gap, elsies, got-tea, two26 and skeltch do the same (V2-1158)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  for (const [brief, ref, layout, motionGap, score] of [
    [['finance', 'dashboard'], 'financial-dashboard', 'four-zone-desktop', 'the reference shows no live motion', 100],
    [['heritage', 'dairy', 'farm', 'milk'], 'elsies-dairy-branding', 'split-board-editorial', 'the reference shows no live motion', 100],
    [['matcha', 'tea', 'cafe'], 'got-tea-matcha-branding', 'chapter-boards-vertical', 'the reference shows no live motion', 100],
    [['branding', 'agency', 'studio'], 'two26-studio', 'studio-showcase', 'observed live on the site — no template recipe yet', 100],
    [['playful', 'consumer', 'brand'], 'sweet-tape', 'floating-header-scroll', 'observed live on the site — no template recipe yet', 100],
    [['creative', 'studio', 'events'], 'the-digital-third', 'single-page-pillars', 'observed live on the site — no template recipe yet', 98],
    // The Digital Third is 98, not 100: the live-harvest agency hero
    // pattern (split) now overrides the memphis-retro vibe's centered
    // hero, so the split hero embeds the theme photo
    // (memphis-design.jpg, 319KB) and V2-191 warns once — the same
    // shape of reason as SKELTCH's 98 below.
    // SKELTCH is 98, not 100: premium-boutique has no theme photo,
    // so V2-196 warns once (no og:image) — the same documented
    // reason as the shopping vibe's 98 in §31.
    [['premium', 'boutique'], 'skeltch-stationery', 'filmstrip-vertical', 'the reference shows no live motion', 98],
  ]) {
    const out = join(dir, `${ref}.html`);
    const r = runGenerate([...brief, '--name', 'Test', '--headline', 'Test headline.', '--reference', ref, '--out', out]);
    assert.equal(r.status, 0, r.stderr || r.stdout);
    assert.match(r.stdout, new RegExp(`Reference: ${ref} \\(.+?\\) — nothing leads yet; gaps filled by vibe defaults: palette \\(the reference records no hex values\\); fonts \\(the reference names no font\\); layout \\(${layout} — no template variant yet\\); motion \\(${motionGap}\\)\\.`));
    assert.match(r.stdout, new RegExp(`Score: ${score}\\/100`));
  }
});

test('generate: --reference auge-xp leads with its sampled palette (V2-1158)', () => {
  // AUGE is the only reference so far whose palette is recorded in
  // full (single consistent samples, not a range) — so it leads
  // with palette alone, while fonts/layout/motion fall back.
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'auge.html');
  const r = runGenerate(['branding', 'agency', 'studio', '--name', 'Test', '--headline', 'Test headline.', '--reference', 'auge-xp', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Reference: auge-xp \(AUGE Experience\) — palette lead; gaps filled by vibe defaults: fonts \(the reference names no font\); layout \(wordmark-marquee — no template variant yet\); motion \(observed live on the site — no template recipe yet\)\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /--color-dominant: #EDEEE5;/);
  assert.match(html, /--color-secondary: #000000;/);
  assert.match(html, /--color-accent: #FDF48B;/);
  assert.match(html, /Reference: auge-xp/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: unknown --reference exits 2 naming the known ids (V2-1159)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'x.html');
  const r = runGenerate(['finance', 'loan', 'dashboard', '--reference', 'unknown-ref', '--out', out]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /no reference "unknown-ref"/);
  assert.match(r.stderr, /costar-dashboard/);
  assert.match(r.stderr, /elsies-dairy-branding/);
  assert.match(r.stderr, /got-tea-matcha-branding/);
  assert.match(r.stderr, /financial-dashboard/);
  assert.match(r.stderr, /two26-studio/);
  assert.match(r.stderr, /skeltch-stationery/);
  assert.match(r.stderr, /auge-xp/);
  assert.match(r.stderr, /sweet-tape/);
  assert.match(r.stderr, /the-digital-third/);
  assert.ok(!existsSync(out));
});

test('generate: --industry shopping names its footer + CTA patterns and the two gaps (V2-1160–V2-1162, V2-1166, §36)', () => {
  // Shopping has recorded footer + CTA patterns (live harvest), so
  // the build names those two and follows the vibe defaults on the
  // other three, saying so out loud. §36: the shopping landing
  // applies too (AI Lighting product grid), so the gaps are hero
  // and navigation only.
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  writeFileSync(join(dir, 'hero.png'), TINY_PNG);
  const assetsFile = join(dir, 'assets.json');
  writeFileSync(assetsFile, JSON.stringify({ hero: 'hero.png' }), 'utf8');
  const out = join(dir, 'shop.html');
  const r = runGenerate(['premium', 'ecommerce', 'store', 'shopping', '--name', 'NovaTrend', '--headline', 'Shop the drop.', '--assets', assetsFile, '--industry', 'shopping', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: shopping — landing supp-land-p12-05 → product-grid; hero none recorded; navigation none recorded; footer collectui-footer-shopping-01 → newsletter-sitemap; cta collectui-cta-shopping-01 → button-pair\. Gaps filled by vibe defaults: hero; navigation\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /Patterns: shopping — landing supp-land-p12-05 → product-grid; hero none recorded; navigation none recorded; footer collectui-footer-shopping-01 → newsletter-sitemap; cta collectui-cta-shopping-01 → button-pair/);
  // §34: the two shopping patterns are applied, not just named.
  // §36: the product grid applies too — four labelled tiles, never
  // a faked product photo.
  assert.match(html, /<body data-landing="product-grid" data-pattern="supp-land-p12-05">/);
  assert.match(html, /class="product-tiles"/);
  assert.match(html, /<footer data-footer="newsletter-sitemap" data-pattern="collectui-footer-shopping-01">/);
  assert.match(html, /<section class="cta reveal" id="book" data-cta="button-pair" data-pattern="collectui-cta-shopping-01">/);
  assert.match(html, /<header data-nav="edge"/);
  assert.match(html, /<section class="hero reveal" data-hero="split">/);
  // 98, not 100: the shopping vibe has no theme photo, so V2-196
  // warns once (no og:image) — the same documented reason as §32.
  assert.match(r.stdout, /Score: 98\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: brief-detected industry matches --industry shopping (V2-1161)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  writeFileSync(join(dir, 'hero.png'), TINY_PNG);
  const assetsFile = join(dir, 'assets.json');
  writeFileSync(assetsFile, JSON.stringify({ hero: 'hero.png' }), 'utf8');
  const out = join(dir, 'shop.html');
  const r = runGenerate(['premium', 'ecommerce', 'store', 'shopping', '--name', 'NovaTrend', '--headline', 'Shop the drop.', '--assets', assetsFile, '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: shopping — landing supp-land-p12-05 → product-grid; hero none recorded; navigation none recorded; footer collectui-footer-shopping-01 → newsletter-sitemap; cta collectui-cta-shopping-01 → button-pair\. Gaps filled by vibe defaults: hero; navigation\./);
  assert.match(r.stdout, /Score: 98\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry crypto names its five patterns and keeps the SaaS vibe variants (V2-1162–V2-1163, §36)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'crypto-saas.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'crypto', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: crypto — landing collectui-landing-crypto-01; hero collectui-hero-crypto-01; navigation supp-nav-crypto-01; footer supp-foot-p3-08 → sitemap-columns; cta collectui-cta-crypto-01 → approval-modal\. Gaps filled by vibe defaults: none\. Type not applied \(no template variant yet\): landing \(collectui-landing-crypto-01\); hero \(collectui-hero-crypto-01\); navigation \(supp-nav-crypto-01\)\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /Patterns: crypto — landing collectui-landing-crypto-01/);
  // The crypto landing + hero patterns' layout is not verifiable,
  // so both stay named gaps — the SaaS vibe's own centered hero and
  // minimal nav stay exactly as the vibe pins them. §34: the crypto
  // CTA applies as an approval modal in a phone mockup. §36: the
  // crypto footer applies as sitemap columns, and the ConsenSys nav
  // (layout not verifiable) joins the type gaps.
  assert.match(html, /<header data-nav="minimal"/);
  assert.match(html, /<section class="hero reveal" data-hero="centered">/);
  assert.match(html, /<section class="cta reveal" id="book" data-cta="approval-modal" data-pattern="collectui-cta-crypto-01">/);
  assert.match(html, /class="phone-mockup"/);
  assert.match(html, /<footer data-footer="sitemap-columns" data-pattern="supp-foot-p3-08">/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry finance applies the recorded split hero over the vibe editorial hero (V2-1163, live-harvest fill)', () => {
  // The institutional-trust vibe pins an editorial hero; the live
  // finance hero pattern is a split hero, so the build applies the
  // split (which needs a hero image — without --assets it exits 2,
  // and that error is itself proof the override happened).
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  writeFileSync(join(dir, 'hero.png'), TINY_PNG);
  const assetsFile = join(dir, 'assets.json');
  writeFileSync(assetsFile, JSON.stringify({ hero: 'hero.png' }), 'utf8');
  const out = join(dir, 'finance.html');
  const r = runGenerate(['bank', 'regulated', 'institution', '--name', 'Meridian Trust', '--headline', 'Banking you can trust.', '--assets', assetsFile, '--industry', 'finance', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: finance — landing collectui-landing-finance-01 → ribbon-dashboard; hero collectui-hero-finance-01 → split; navigation none recorded; footer collectui-footer-finance-01 → band; cta collectui-cta-finance-01 → banner-cards\. Gaps filled by vibe defaults: navigation\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /Patterns: finance — landing collectui-landing-finance-01/);
  // The vibe's own nav (edge) stays — finance has no nav pattern.
  assert.match(html, /<header data-nav="edge"/);
  // The vibe's own hero is editorial; the recorded pattern overrides it to split.
  assert.match(html, /<section class="hero reveal" data-hero="split" data-pattern="collectui-hero-finance-01">/);
  // §34: the landing ribbon, band footer and banner CTA apply too.
  assert.match(html, /data-landing="ribbon-dashboard" data-pattern="collectui-landing-finance-01"/);
  assert.match(html, /<footer data-footer="band" data-pattern="collectui-footer-finance-01">/);
  assert.match(html, /data-cta="banner-cards" data-pattern="collectui-cta-finance-01"/);
  // 98, not 100: V2-196 warns once (no og:image — the trust-authority
  // theme has no reference photo), the same documented reason as §33.
  assert.match(r.stdout, /Score: 98\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry saas applies all five patterns with markers (V2-1167–V2-1172)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'saas.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'saas', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: saas — landing collectui-landing-saas-01 → full-bleed-frame; hero collectui-hero-saas-01 → centered; navigation collectui-navigation-saas-01 → sidebar; footer collectui-footer-saas-01 → giant-wordmark; cta collectui-cta-saas-01 → pricing-offer\. Gaps filled by vibe defaults: none\./);
  const html = readFileSync(out, 'utf8');
  // Every applied part marks its own element (V2-1170).
  assert.match(html, /<body class="has-sidebar" data-landing="full-bleed-frame" data-pattern="collectui-landing-saas-01">/);
  assert.match(html, /<section class="hero reveal" data-hero="centered" data-pattern="collectui-hero-saas-01">/);
  assert.match(html, /<header data-nav="sidebar" data-pattern="collectui-navigation-saas-01">/);
  assert.match(html, /<footer data-footer="giant-wordmark" data-pattern="collectui-footer-saas-01">/);
  assert.match(html, /<section class="cta reveal" id="book" data-cta="pricing-offer" data-pattern="collectui-cta-saas-01">/);
  // The landing variant's signature sections render: tilted mockup,
  // logo strip, and the Meet panel.
  assert.match(html, /class="mockup mockup-tilt"/);
  assert.match(html, /class="logo-strip reveal"/);
  assert.match(html, /<h2>Meet Test SaaS<\/h2>/);
  // The pricing CTA is a real offer scaffold, never the recorded prices.
  assert.match(html, /class="billing-toggle"/);
  assert.doesNotMatch(html, /\$24|\$39|\$149/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry ai-tools applies all five patterns (V2-1167–V2-1172)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'ai-tools.html');
  const r = runGenerate(['AI', 'tool', 'dark', '--name', 'Night Shift', '--headline', 'Render after dark.', '--industry', 'ai-tools', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: ai-tools — landing collectui-landing-ai-tools-01 → panel-hero; hero collectui-hero-ai-tools-01 → split; navigation collectui-navigation-ai-tools-01 → command-palette; footer collectui-footer-ai-tools-01 → giant-striped-wordmark; cta collectui-cta-ai-tools-01 → terminal-hero\. Gaps filled by vibe defaults: none\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<body data-landing="panel-hero" data-pattern="collectui-landing-ai-tools-01">/);
  assert.match(html, /data-hero="split" data-pattern="collectui-hero-ai-tools-01"/);
  assert.match(html, /<header data-nav="command-palette" data-pattern="collectui-navigation-ai-tools-01">/);
  assert.match(html, /<footer data-footer="giant-striped-wordmark" data-pattern="collectui-footer-ai-tools-01">/);
  assert.match(html, /data-cta="terminal-hero" data-pattern="collectui-cta-ai-tools-01"/);
  assert.match(html, /class="terminal"/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --ecommerce --industry shopping applies footer + CTA and names the rest as store chrome (V2-1168–V2-1169)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  writeFileSync(join(dir, 'hoodie.png'), TINY_PNG);
  const productsFile = join(dir, 'products.json');
  writeFileSync(productsFile, JSON.stringify({
    products: [{ name: 'Essential Hoodie', price: 59.99, image: 'hoodie.png', category: 'Hoodies' }],
  }), 'utf8');
  const out = join(dir, 'store.html');
  const r = runGenerate(['premium', 'ecommerce', 'store', 'shopping', '--name', 'NovaTrend', '--headline', 'Shop the drop.', '--subhead', 'New pieces, every week.', '--ecommerce', '--products', productsFile, '--industry', 'shopping', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: shopping — landing supp-land-p12-05 \(store page — standard store chrome\); hero none recorded; navigation none recorded; footer collectui-footer-shopping-01 → newsletter-sitemap; cta collectui-cta-shopping-01 → button-pair\. Gaps filled by vibe defaults: hero; navigation\. Store page — standard store chrome: landing \(supp-land-p12-05\)\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<footer data-footer="newsletter-sitemap" data-pattern="collectui-footer-shopping-01">/);
  assert.match(html, /<section class="cta reveal" data-cta="button-pair" data-pattern="collectui-cta-shopping-01">/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry travel applies all five patterns (V2-1168, V2-1170, §36)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'travel.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'travel', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: travel — landing supp-land-p10-06 → phone-hero; hero supp-hero-p6-129 → photo-phones; navigation collectui-navigation-travel-01 → media-dropdown; footer collectui-footer-travel-01 → landmark-band; cta supp-cta-travel-01 → image-card\. Gaps filled by vibe defaults: none\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<header data-nav="media-dropdown" data-pattern="collectui-navigation-travel-01">/);
  assert.match(html, /class="nav-drop"/);
  assert.match(html, /<footer data-footer="landmark-band" data-pattern="collectui-footer-travel-01">/);
  // §36: the travel landing is a phone hero, the hero is the lake
  // photo with two phone mockups, and the CTA is an image card —
  // no recorded copy anywhere (no "Your journeys, beautifully
  // told", no lake-trip lines, no Paris tagline).
  assert.match(html, /<body data-landing="phone-hero" data-pattern="supp-land-p10-06">/);
  assert.match(html, /<section class="hero reveal hero-photo-phones" data-hero="photo-phones" data-pattern="supp-hero-p6-129">/);
  assert.match(html, /class="hero-phones"/);
  assert.match(html, /data-cta="image-card" data-pattern="supp-cta-travel-01"/);
  assert.match(html, /class="image-card"/);
  assert.doesNotMatch(html, /Your journeys, beautifully told|Share your moments|Plan your trips|Find destinations|Live the Paris you've only seen on screen/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry startup applies the waitlist-photo-hero landing (V2-1167)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'startup.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'startup', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: startup — landing collectui-landing-startup-01 → waitlist-photo-hero; hero collectui-hero-startup-01 → centered; navigation none recorded; footer none recorded; cta none recorded\. Gaps filled by vibe defaults: navigation; footer; cta\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<body data-landing="waitlist-photo-hero" data-pattern="collectui-landing-startup-01">/);
  assert.match(html, /class="waitlist-form"/);
  assert.match(html, /class="prompt-box"/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry education applies the wireframe hero, wordmark footer and progress-card CTA (V2-1169, V2-1173, §36)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'edu.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'education', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: education — landing collectui-landing-education-01; hero supp-hero-p3-69 → wireframe; navigation none recorded; footer supp-foot-p3-09 → giant-wordmark; cta collectui-cta-education-01 → progress-card\. Gaps filled by vibe defaults: navigation\. Type not applied \(no template variant yet\): landing \(collectui-landing-education-01\)\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /data-cta="progress-card" data-pattern="collectui-cta-education-01"/);
  assert.match(html, /class="progress-track"/);
  // §36: the SevenLabs blue-wireframe hero and the 15th GRADE
  // giant wordmark footer apply — no recorded copy ("Professors
  // shape the future" stays in the library, not the page).
  assert.match(html, /<section class="hero reveal hero-wireframe" data-hero="wireframe" data-pattern="supp-hero-p3-69">/);
  assert.match(html, /class="wireframe-bg"/);
  assert.match(html, /<footer data-footer="giant-wordmark" data-pattern="supp-foot-p3-09">/);
  assert.match(html, /<p class="wordmark" aria-hidden="true">Test SaaS<\/p>/);
  assert.doesNotMatch(html, /Professors shape the future/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry agency applies the illustration border, floating pill and CTA sitemap (V2-1167–V2-1169)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'agency.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'agency', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: agency — landing collectui-landing-agency-01 → illustration-border; hero collectui-hero-agency-01 → split; navigation collectui-navigation-agency-01 → floating-pill; footer collectui-footer-agency-01 → cta-sitemap; cta supp-cta-agency-01\. Gaps filled by vibe defaults: none\. Type not applied \(no template variant yet\): cta \(supp-cta-agency-01\)\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<body data-landing="illustration-border" data-pattern="collectui-landing-agency-01">/);
  assert.match(html, /data-hero="split" data-pattern="collectui-hero-agency-01"/);
  assert.match(html, /<header data-nav="floating-pill" data-pattern="collectui-navigation-agency-01">/);
  assert.match(html, /data-clock/);
  assert.match(html, /class="frame-wordmark"/);
  assert.match(html, /<footer data-footer="cta-sitemap" data-pattern="collectui-footer-agency-01">/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry food applies the product hero and names the pizza-amici CTA as unverifiable (§36)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'food.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'food', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: food — landing supp-land-p10-24 → product-hero; hero none recorded; navigation none recorded; footer none recorded; cta supp-cta-food-01\. Gaps filled by vibe defaults: hero; navigation; footer\. Type not applied \(no template variant yet\): cta \(supp-cta-food-01\)\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<body data-landing="product-hero" data-pattern="supp-land-p10-24">/);
  assert.match(html, /class="product-showcase"/);
  // No recorded copy: the More Nutrition headline stays in the
  // library, not the page.
  assert.doesNotMatch(html, /MORE PROTEIN ICED MATCHA|Born to Create|Pre-orders are launching soon/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry fitness applies the framed-photo hero (§36)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'fitness.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'fitness', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: fitness — landing supp-land-p7-22 → framed-photo-hero; hero none recorded; navigation none recorded; footer none recorded; cta none recorded\. Gaps filled by vibe defaults: hero; navigation; footer; cta\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<body data-landing="framed-photo-hero" data-pattern="supp-land-p7-22">/);
  assert.match(html, /class="framed-photo"/);
  assert.doesNotMatch(html, /FIND YOUR PROGRAM|MUSCLE BUILDING PROGRAM/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry health applies the phone hero and photo-sitemap footer (§36)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'health.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'health', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: health — landing supp-land-p3-03 → phone-hero; hero collectui-hero-health-01 → split; navigation none recorded; footer supp-foot-p2-20 → photo-sitemap; cta collectui-cta-health-01 → modal\. Gaps filled by vibe defaults: navigation\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<body data-landing="phone-hero" data-pattern="supp-land-p3-03">/);
  assert.match(html, /<section class="landing-panel phone-hero reveal">/);
  assert.match(html, /class="phone"/);
  assert.match(html, /class="phone-screen"/);
  assert.match(html, /<footer data-footer="photo-sitemap" data-pattern="supp-foot-p2-20">/);
  assert.doesNotMatch(html, /Cut your screen time\. In one scan/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry real-estate applies the photo-trio hero and photo-sitemap footer (§36)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 're.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'real-estate', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: real-estate — landing collectui-landing-real-estate-01; hero supp-hero-p6-143 → photo-trio; navigation none recorded; footer supp-foot-p2-14 → photo-sitemap; cta none recorded\. Gaps filled by vibe defaults: navigation; cta\. Type not applied \(no template variant yet\): landing \(collectui-landing-real-estate-01\)\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<section class="hero reveal hero-photo-trio" data-hero="photo-trio" data-pattern="supp-hero-p6-143">/);
  assert.match(html, /class="hero-trio"/);
  assert.match(html, /<footer data-footer="photo-sitemap" data-pattern="supp-foot-p2-14">/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry wellness applies the product hero and giant-wordmark-newsletter footer (§36)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'wellness.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'wellness', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: wellness — landing supp-land-p6-03 → product-hero; hero none recorded; navigation none recorded; footer supp-foot-p3-10 → giant-wordmark-newsletter; cta collectui-cta-wellness-01 → duo-cards\. Gaps filled by vibe defaults: hero; navigation\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<body data-landing="product-hero" data-pattern="supp-land-p6-03">/);
  assert.match(html, /class="product-showcase"/);
  assert.match(html, /<footer data-footer="giant-wordmark-newsletter" data-pattern="supp-foot-p3-10">/);
  assert.match(html, /class="newsletter-form"/);
  assert.doesNotMatch(html, /Born to Create/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry editorial applies the photo hero, sticky TOC nav and newsletter-signup CTA (§36)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'editorial.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'editorial', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: editorial — landing supp-land-p9-07 → photo-hero; hero collectui-hero-editorial-01 → editorial; navigation supp-nav2-editorial-01 → toc; footer none recorded; cta supp-cta-editorial-01 → newsletter-signup\. Gaps filled by vibe defaults: footer\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<body class="has-toc" data-landing="photo-hero" data-pattern="supp-land-p9-07">/);
  assert.match(html, /class="photo-hero-panel"/);
  assert.match(html, /<aside class="toc-nav" aria-label="On this page">/);
  assert.match(html, /data-cta="newsletter-signup" data-pattern="supp-cta-editorial-01"/);
  assert.match(html, /class="newsletter-form"/);
  assert.doesNotMatch(html, /VICTORIA'S PLOTTING SHED|Fall in love laughing/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: --industry entertainment applies the photo hero and photo-sitemap footer (§36)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'ent.html');
  const r = runGenerate(['saas', 'developer', 'product', '--name', 'Test SaaS', '--headline', 'Ship faster.', '--industry', 'entertainment', '--out', out]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /Patterns: entertainment — landing collectui-landing-entertainment-01 → black-type-hero; hero supp-hero-p6-125 → photo; navigation none recorded; footer supp-foot-p3-02 → photo-sitemap; cta collectui-cta-entertainment-01 → app-banner\. Gaps filled by vibe defaults: navigation\./);
  const html = readFileSync(out, 'utf8');
  assert.match(html, /<section class="hero reveal hero-photo" data-hero="photo" data-pattern="supp-hero-p6-125">/);
  assert.match(html, /class="hero-overlay"/);
  assert.match(html, /<footer data-footer="photo-sitemap" data-pattern="supp-foot-p3-02">/);
  assert.doesNotMatch(html, /We craft films that stay with people/);
  assert.match(r.stdout, /Score: 100\/100/);
  assert.match(r.stdout, /First-impressions gate: 6\/6/);
});

test('generate: unknown --industry exits 2 naming the known ids (V2-1160)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'x.html');
  const r = runGenerate(['premium', 'ecommerce', 'store', 'shopping', '--industry', 'bogus', '--out', out]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /no industry "bogus"/);
  assert.match(r.stderr, /shopping/);
  assert.match(r.stderr, /crypto/);
  assert.ok(!existsSync(out));
});

test('generate: --industry with --dashboard exits 2 (V2-1160)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'v2-generate-'));
  const out = join(dir, 'x.html');
  const r = runGenerate(['finance', 'loan', 'dashboard', '--dashboard', '--industry', 'shopping', '--out', out]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /--industry is for landing\/store pages/);
  assert.ok(!existsSync(out));
});

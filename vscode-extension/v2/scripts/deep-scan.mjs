#!/usr/bin/env node
/* V2 deep scan, v0.5.0 (staging).
 * Renders the target in real Chromium (Playwright) and runs axe-core
 * against the rendered DOM, plus V2 computed-style checks that a text
 * scanner cannot see: real body font size, real 375px overflow, real
 * contrast, gradient text and glow from computed styles, hover and
 * focus states, tap target sizes, broken images.
 *
 * Scoring formula v1 (a PROPOSAL, pending Avinash's review, see
 * staging/references/scoring.md): start at 100; FAIL -5 each,
 * WARN -2 each; a V2-300 FAIL costs 15; a Part A identity FAIL costs
 * 10 and any Part A FAIL caps the score at 49; floor 0.
 * --score prints the score and grade; --report <file.md> writes a
 * Markdown report in the same shape as scripts/check.mjs; --json
 * <file.json> writes the findings as JSON. Exit code is 1 on any
 * FAIL, 0 otherwise (2 on infra errors: Playwright or Chromium
 * missing, target unreachable).
 *
 * Chrome fallback: Playwright's bundled Chromium is used first. If
 * it cannot start, the script retries with an existing Chrome, in
 * this order: the V2_CHROME_PATH env var, then common install paths
 * (google-chrome, chromium on Linux; Google Chrome on macOS and
 * Windows), then Playwright's own browser cache (the ms-playwright
 * cache dir under the home directory, chromium build subfolders).
 * Set V2_CHROME_PATH to point at any Chrome or Chromium binary. No
 * machine-specific path is baked in here.
 *
 * If Chromium is not installed at all, the script prints the install
 * command and exits 2:
 *   npm i -D playwright @axe-core/playwright && npx playwright install chromium
 * Run that inside the project (never inside this repo's staging area
 * without a package.json). The script itself has zero dependencies
 * beyond Playwright and axe-core, both free and open source.
 * Nothing here phones home except the target URL the user asked to
 * scan. When HTTPS_PROXY / HTTP_PROXY is set, its server (and
 * credentials, if any) are passed to Chromium through Playwright's
 * proxy option so scans work behind a proxy. Localhost targets
 * bypass the proxy. The proxy value is only ever read from the
 * environment and never printed or stored.
 *
 * Usage:
 *   node scripts/deep-scan.mjs <url>
 *   node scripts/deep-scan.mjs <file.html>
 *   node scripts/deep-scan.mjs <directory>
 *   node scripts/deep-scan.mjs <target> --score
 *   node scripts/deep-scan.mjs <target> --score --report <file.md> [--json <file.json>]
 *   node scripts/deep-scan.mjs <target> --baseline [file.json]
 *   node scripts/deep-scan.mjs <target> --update-baseline [file.json]
 * --baseline shows only findings that are not in the baseline file
 * yet (default .v2/baseline.json; a custom path must end in .json).
 * --update-baseline records the current findings as the baseline
 * and exits 0. See scripts/baseline.mjs for the file format.
 */

import { readFileSync, writeFileSync, existsSync, statSync, readdirSync, mkdirSync } from 'node:fs';
import { resolve, dirname, basename, extname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import http from 'node:http';
import { loadBaseline, saveBaseline, filterNew, resolveBaselinePath } from './baseline.mjs';

const VERSION = 'v0.5.0';
const INSTALL_CMD = 'npm i -D playwright @axe-core/playwright && npx playwright install chromium';

const args = process.argv.slice(2);
let target = null;
let wantScore = false;
let reportPath = null;
let jsonPath = null;
let baselineMode = false;
let baselinePath = null;
let updateBaselineMode = false;
let updateBaselinePath = null;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--score') wantScore = true;
  else if (a === '--report') {
    reportPath = args[++i];
    if (!reportPath) { console.error('Error: --report needs a file path.'); process.exit(2); }
  } else if (a === '--json') {
    jsonPath = args[++i];
    if (!jsonPath) { console.error('Error: --json needs a file path.'); process.exit(2); }
  } else if (a === '--baseline') {
    // Optional path: only taken when the next argument looks like a
    // baseline file (ends in .json), so a scan target after the flag
    // is never swallowed as the path.
    baselineMode = true;
    const next = args[i + 1];
    if (next && !next.startsWith('-') && /\.json$/i.test(next)) baselinePath = args[++i];
  } else if (a === '--update-baseline') {
    updateBaselineMode = true;
    const next = args[i + 1];
    if (next && !next.startsWith('-') && /\.json$/i.test(next)) updateBaselinePath = args[++i];
  } else if (a.startsWith('--')) {
    console.error(`Error: unknown flag ${a}.`);
    process.exit(2);
  } else if (!target) target = a;
  else { console.error(`Error: unexpected argument ${a}.`); process.exit(2); }
}
if (!target) {
  console.log('Usage: node scripts/deep-scan.mjs <url-or-file-or-dir> [--score] [--report <file.md>] [--json <file.json>] [--baseline [file.json]] [--update-baseline [file.json]]');
  process.exit(2);
}

const findings = []; // { sev: 'FAIL'|'WARN', rule, where, msg }
function add(sev, rule, where, msg) {
  if (!findings.some((f) => f.rule === rule && f.where === where)) findings.push({ sev, rule, where, msg });
}

/* Every rendered check this script runs, for the "What passed"
 * section of the report: [rule, short name]. */
const CHECKS = [
  ['V2-054', 'Body text under 16px (rendered)'],
  ['V2-072', 'Horizontal overflow at desktop 1280px'],
  ['V2-198', 'Page usable at 375px'],
  ['V2-010', 'Purple/blue gradients (rendered)'],
  ['V2-012', 'Coloured glow shadows (rendered)'],
  ['V2-025', 'Text contrast (axe color-contrast)'],
  ['V2-678', 'Images without alt text (rendered)'],
  ['V2-185', 'Broken images (rendered)'],
  ['V2-751', 'Buttons without accessible names (rendered)'],
  ['V2-752', 'Links without accessible names (rendered)'],
  ['V2-681', 'Form inputs without labels (axe)'],
  ['V2-129', 'Hover state on primary CTA and nav links'],
  ['V2-130', 'Visible focus indicator on keyboard Tab'],
  ['V2-954', 'Tap targets under 24px (rendered)'],
  ['V2-1195', 'Page loads clean: no console errors, no failed requests'],
  ['V2-1196', 'Fonts load'],
  ['V2-1197', 'Videos play or fail loudly'],
  ['V2-057', 'Document language (axe html-has-lang)'],
  ['V2-197', 'Exactly one h1 (axe page-has-heading-one)'],
  ['V2-194', 'Page title (axe document-title)'],
  ['V2-953', 'Other axe WCAG failures with no V2 rule yet'],
];

/* ---------- scoring formula v1 (proposal, pending Avinash's review) ---------- */
const PART_A = new Set(['V2-001', 'V2-002', 'V2-003', 'V2-004', 'V2-005', 'V2-006', 'V2-007']);
function computeScore() {
  let score = 100;
  let partAFail = false;
  for (const f of findings) {
    if (f.sev === 'FAIL' && f.rule === 'V2-300') score -= 15;
    else if (f.sev === 'FAIL' && PART_A.has(f.rule)) { score -= 10; partAFail = true; }
    else if (f.sev === 'FAIL') score -= 5;
    else if (f.sev === 'WARN') score -= 2;
  }
  if (partAFail && score > 49) score = 49;
  if (score < 0) score = 0;
  return { score, grade: gradeFor(score) };
}
function gradeFor(score) {
  if (score >= 90) return 'V2 Ready — ship it';
  if (score >= 75) return 'Good — fix the FAILs';
  if (score >= 50) return 'Needs work';
  return 'Slop — rebuild the identity first';
}

/* Short fix text for findings whose message has no sentence break.
 * Used in the report tables only. */
const FIXES = {
  'V2-010': 'Pick one solid anchor hue instead.',
  'V2-012': 'Build depth with lightness steps and offset shadows instead.',
  'V2-025': 'Fix the pair so text meets 4.5:1, 3:1 for large text.',
  'V2-054': 'Set body text to 16px, line height 1.5 to 1.65.',
  'V2-057': 'Add a lang attribute to the html element.',
  'V2-072': 'Use width 100 percent and overflow-x clip on html and body.',
  'V2-129': 'Give the control a visible hover state.',
  'V2-130': 'Give keyboard focus a visible ring at 3:1 or better.',
  'V2-185': 'Fix or remove the image, and add a fallback.',
  'V2-194': 'Add one descriptive title.',
  'V2-197': 'Keep exactly one h1.',
  'V2-198': 'Fix the 375px layout so nothing scrolls sideways and the CTA stays visible.',
  'V2-678': 'Add alt text.',
  'V2-681': 'Add a label for it, or an aria-label.',
  'V2-751': 'Give it visible text or an aria-label.',
  'V2-752': 'Give it descriptive text or an aria-label.',
  'V2-953': 'Fix the flagged issue, or map it to a V2 rule if one fits.',
  'V2-954': 'Make the target at least 24px on each side.',
  'V2-1195': 'Fix the errors and the failed files so the page loads clean.',
  'V2-1196': 'Fix the font file or the @font-face rule so text renders in the page font.',
  'V2-1197': 'Fix or remove the video.',
};

/* Split a finding message into a "what" and a "fix" for the report tables. */
function splitWhatFix(f) {
  const msg = f.msg;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const dot = msg.indexOf('. ');
  if (dot > 0) return { what: msg.slice(0, dot + 1), fix: cap(msg.slice(dot + 2)) };
  return { what: msg, fix: cap(FIXES[f.rule] || 'See staging/detection-rules-v1.md.') };
}

const escCell = (s) => String(s).replace(/\|/g, '/').replace(/\s*\n\s*/g, ' ');

function whatThisMeans(score, grade) {
  if (score >= 90) return 'This page passes the rendered checks V2 can run in a real browser. Fix any WARNs below if they are quick, then run the agent checks (identity, taste, motion principles, style-specific checks) before shipping. This is a rendered score only, and those checks can lower it further.';
  if (score >= 75) return 'This page is close. Fix every Must-fix item below, then run the check again. The WARNs left are worth fixing too, unless the brief pins one of them on purpose and the reason is written down. This is a rendered score only, and agent checks (identity, taste, motion principles, style-specific checks) can lower it further.';
  if (score >= 50) return 'This page has real problems in the rendered checks. Work through the Must-fix items first, then the Should-fix items, and run the check again. Do not ship it yet. This is a rendered score only, and agent checks (identity, taste, motion principles, style-specific checks) can lower it further.';
  return 'To V2\'s rendered checks, this page reads as slop. Rebuild the identity first: pick a type voice, a spacing system and a colour logic of its own, plus a hero that could only belong to this product. Then fix the rendered items and run the check again. This is a rendered score only, and agent checks (identity, taste, motion principles, style-specific checks) can lower it further.';
}

function buildReport(scanUrl, shots) {
  const { score, grade } = computeScore();
  const fails = findings.filter((f) => f.sev === 'FAIL');
  const warns = findings.filter((f) => f.sev === 'WARN');
  const date = new Date().toISOString().slice(0, 10);
  const passed = CHECKS
    .filter(([rule]) => !findings.some((f) => f.rule === rule))
    .map(([rule, name]) => `- ${rule} — ${name}`);
  const table = (rows) => {
    if (!rows.length) return 'None.\n';
    const head = '| Rule | Where | What | Fix |\n| --- | --- | --- | --- |\n';
    return head + rows.map((f) => {
      const { what, fix } = splitWhatFix(f);
      return `| ${f.rule} | ${escCell(f.where)} | ${escCell(what)} | ${escCell(fix)} |`;
    }).join('\n') + '\n';
  };
  const shotLines = shots.length ? shots.map((s) => `- ${s}`).join('\n') : 'None. Screenshots could not be written.';
  return `# V2 deep scan report

- Target: ${target}
- Scanned URL: ${scanUrl}
- Date: ${date}
- V2 version: script ${VERSION} (deep scan), detection rules v1
- Findings: ${fails.length} FAIL, ${warns.length} WARN

## Score

**${score}/100 — ${grade}**

Rendered score. Agent checks (identity, taste, motion principles, style-specific checks) can lower it further.

## What this means

${whatThisMeans(score, grade)}

## Must fix (FAILs)

${table(fails)}
## Should fix (WARNs)

${table(warns)}
## What passed

${passed.length ? passed.join('\n') + '\n' : 'No rendered check passed with zero findings.\n'}
## Screenshots

${shotLines}

## Agent checks still to do

- Identity (Part A, V2-001–V2-007): does the page have a type voice, a spacing system and a colour logic of its own, or does it fall into one of the four AI clusters?
- Taste: does it feel generic: headline, hero visual, section order?
- Style-specific checks (Part M) if the page claims a named style.
- Motion principles (Part G2, V2-955–V2-974): squash, stagger, easing,
  timing, origins, tap targets, interruptible motion — the script checks
  only linear easing (V2-959) and long durations (V2-962); the rest need
  the agent's eye.
- Part G, V2-161 (reworded 2026-11-30, §32): ONE load entrance (hero, one cascade, ~300ms) + ONE scroll reveal per below-fold section — same 350ms curve, no stagger, no heading-level entrance (V2-1150 — the recipe suits the design; motion follows the design). Content-driven motion needs no reveal.
- Part T (V2-1123–V2-1127): the script checks the mechanical dashboard-truth signals; the agent still checks scrollspy behaviour (V2-1127) and whether a pipeline figure was hardcoded rather than computed (V2-1126).
- Part U (V2-1128–V2-1137): the script checks the mechanical motion tokens; the agent still checks a button with no :active feedback at all (V2-1131), whether an animated action is a frequent one (V2-1132), and the worst-case data the script cannot see — long names, huge counts, one-letter names (V2-1135).
- Part V (V2-1138–V2-1145): the script checks V2-1138–V2-1142; the landing gate checks V2-1143 and the generate tests check V2-1144–V2-1145. The agent still judges whether a bracket is a placeholder the user must fill (V2-1141) and whether a section set matches the brief (V2-1145).
- Part W (V2-1146–V2-1159): the script checks V2-1146, V2-1154, V2-1155, V2-1158, V2-1159; the vibe audit checks V2-1147; the gate and generate tests check V2-1148–V2-1153, V2-1156, V2-1157. The agent still judges whether a motion recipe suits the design (V2-1150) and whether a supplied image is cropped right for its slot (V2-1154).
- Part X (V2-1160–V2-1166): the script checks V2-1162; the generate tests check V2-1160, V2-1161, V2-1163, V2-1164 and V2-1166; the patterns tests check V2-1165. The agent still judges whether a recorded pattern's layout actually suits the brief (the recorded patterns are visual-unverified).
- Part AA (V2-1182–V2-1185): the script checks the primary nav count (V2-1184) and strict tel patterns (V2-1182); the check tests check both, with grouped-nav and permissive-pattern fixtures. The agent still judges whether forms accept the variants users type (V2-1182), whether the page uses the patterns users already know (V2-1183), whether any ungrouped set outside the primary nav runs past seven items (V2-1184), and whether the page is appealing as a whole, not just correct (V2-1185).
- Part AB (V2-1186–V2-1187): no script check covers either. The agent still judges whether one thing is staged as the focus of each beat (V2-1186) and whether the move's key poses were planned before the in-betweens were filled (V2-1187).
- Confirm any WARN the script flagged as uncertain (gradient and glow calls it could not prove from computed styles alone).
- Hover and 375px were covered by this scan (see the hover probe and the mobile screenshot above), so they are not listed as open agent checks.

## Next steps

1. Fix every Must-fix item above, then re-run \`node scripts/deep-scan.mjs ${target} --score\` until there are 0 FAILs.
2. Fix the Should-fix items, or write down why the brief pins any of them on purpose.
3. Run the agent checks listed above. They can lower the score further, and only then ship.
`;
}

/* ---------- target resolution ---------- */
const isUrl = /^https?:\/\//.test(target);
let scanUrl = null;
let server = null;
let shotDir = process.cwd();

const MIME = { '.html': 'text/html', '.htm': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };

function serveDir(dir) {
  return new Promise((resolveListen, reject) => {
    const srv = http.createServer((req, res) => {
      try {
        const urlPath = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
        let file = resolve(dir, '.' + urlPath);
        if (!file.startsWith(resolve(dir))) { res.writeHead(403); res.end('Forbidden'); return; }
        if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
        if (!existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('Not found'); return; }
        const data = readFileSync(file);
        res.writeHead(200, { 'content-type': MIME[extname(file).toLowerCase()] || 'application/octet-stream' });
        res.end(data);
      } catch {
        try { if (!res.headersSent) res.writeHead(500); } catch { /* response already gone */ }
        try { if (!res.writableEnded) res.end('Server error'); } catch { /* response already gone */ }
      }
    });
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => resolveListen({ srv, port: srv.address().port }));
  });
}

if (isUrl) {
  scanUrl = target;
} else {
  const abs = resolve(target);
  if (!existsSync(abs)) {
    console.error(`Error: target not found: ${target}`);
    process.exit(2);
  }
  const st = statSync(abs);
  if (st.isFile()) {
    shotDir = dirname(abs);
    scanUrl = pathToFileURL(abs).href;
  } else if (st.isDirectory()) {
    shotDir = abs;
    const htmls = readdirSync(abs).filter((f) => /\.html?$/i.test(f)).sort();
    if (!htmls.length) {
      console.error(`Error: no HTML file found under ${target}.`);
      process.exit(2);
    }
    const entry = existsSync(join(abs, 'index.html')) ? '' : '/' + htmls[0];
    const { srv, port } = await serveDir(abs);
    server = srv;
    scanUrl = `http://127.0.0.1:${port}${entry}`;
  } else {
    console.error(`Error: target is not a file, directory or URL: ${target}`);
    process.exit(2);
  }
}
if (reportPath) shotDir = dirname(resolve(reportPath));
try { mkdirSync(shotDir, { recursive: true }); } catch { /* screenshots will fail loudly later */ }
const shotDesktop = join(shotDir, 'v2-deep-desktop.png');
const shotMobile = join(shotDir, 'v2-deep-mobile.png');
const shotHover = join(shotDir, 'v2-deep-hover.png');
const shotEarly = join(shotDir, 'v2-deep-early.png');

/* ---------- lazy Playwright + axe-core ---------- */
let chromium;
let AxeBuilder;
try {
  ({ chromium } = await import('playwright'));
  ({ AxeBuilder } = await import('@axe-core/playwright'));
} catch {
  console.error('Playwright or axe-core is not installed here.');
  console.error(`Install them with: ${INSTALL_CMD}`);
  process.exit(2);
}

/* Chrome fallback: V2_CHROME_PATH first, then common install paths,
 * then Playwright's own browser cache. Generic locations only. */
function chromeCandidates() {
  const home = process.env.HOME || '';
  const list = [];
  if (process.env.V2_CHROME_PATH) list.push(process.env.V2_CHROME_PATH);
  list.push('/usr/bin/google-chrome-stable', '/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium');
  if (process.platform === 'darwin') list.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
  if (process.platform === 'win32') {
    list.push('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe');
  }
  if (home) {
    try {
      const cache = join(home, '.cache', 'ms-playwright');
      for (const d of readdirSync(cache)) {
        if (d.startsWith('chromium-') && !d.includes('headless_shell')) {
          list.push(join(cache, d, 'chrome-linux', 'chrome'));
          list.push(join(cache, d, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'));
        }
      }
    } catch { /* no Playwright cache on this machine */ }
  }
  return [...new Set(list)].filter((p) => p && existsSync(p));
}

function launchArgs() {
  return ['--no-sandbox', '--disable-dev-shm-usage'];
}

/* Proxy from the environment, as Playwright's proxy option (server
 * plus credentials when the URL carries them). Chromium ignores
 * credentials in a --proxy-server flag, so the option form is the
 * one that works behind an authenticated proxy. */
function proxyConfig() {
  const raw = process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy;
  if (!raw) return undefined;
  try {
    const u = new URL(raw);
    const cfg = { server: `${u.protocol}//${u.hostname}:${u.port || 80}`, bypass: 'localhost,127.0.0.1' };
    if (u.username) cfg.username = decodeURIComponent(u.username);
    if (u.password) cfg.password = decodeURIComponent(u.password);
    return cfg;
  } catch { return undefined; }
}
const PROXY = proxyConfig();

let browser = null;
try {
  browser = await chromium.launch({ headless: true, args: launchArgs(), ...(PROXY ? { proxy: PROXY } : {}) });
} catch { /* bundled Chromium missing or broken: try the fallbacks */ }
if (!browser) {
  for (const exe of chromeCandidates()) {
    try {
      browser = await chromium.launch({ headless: true, executablePath: exe, args: launchArgs(), ...(PROXY ? { proxy: PROXY } : {}) });
      if (browser) break;
    } catch { /* try the next candidate */ }
  }
}
if (!browser) {
  console.error('Could not start Chromium.');
  console.error(`Install it with: ${INSTALL_CMD}`);
  if (server) server.close();
  process.exit(2);
}

/* ---------- rendered checks (run inside the page) ----------
 * Self-contained: no outer scope. Returns plain data. */
function collectRendered() {
  function sel(el) {
    const tag = el.tagName.toLowerCase();
    if (el.id) return tag + '#' + el.id;
    const cls = (typeof el.className === 'string' ? el.className.trim().split(/\s+/)[0] : '');
    let s = tag + (cls ? '.' + cls : '');
    const parent = el.parentElement;
    if (parent) {
      const sibs = Array.from(parent.children).filter((c) => c.tagName === el.tagName);
      if (sibs.length > 1) s += ':nth-of-type(' + (sibs.indexOf(el) + 1) + ')';
    }
    return s;
  }
  function parseColor(str) {
    if (!str) return null;
    let m = str.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const p = m[1].split(',').map((x) => parseFloat(x));
      return { r: p[0], g: p[1], b: p[2] };
    }
    m = str.match(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/);
    if (m) {
      let h = m[1];
      if (h.length === 3) h = h.split('').map((c) => c + c).join('');
      return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
    }
    const named = { purple: [128, 0, 128], blue: [0, 0, 255], violet: [138, 43, 226], indigo: [75, 0, 130] };
    const low = str.toLowerCase();
    for (const k of Object.keys(named)) if (low.includes(k)) return { r: named[k][0], g: named[k][1], b: named[k][2] };
    return null;
  }
  function hueOf(c) {
    const r = c.r / 255, g = c.g / 255, b = c.b / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    if (max === min) return -1;
    const d = max - min;
    let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = h * 60;
    return h < 0 ? h + 360 : h;
  }
  function chromaOf(c) {
    const r = c.r / 255, g = c.g / 255, b = c.b / 255;
    return Math.max(r, g, b) - Math.min(r, g, b);
  }
  function isPurpleBlue(str) {
    const parts = str.split(/,|\(|\)/);
    for (const p of parts) {
      const c = parseColor(p);
      if (!c) continue;
      const h = hueOf(c);
      if (h >= 200 && h <= 300) return true;
    }
    return /purple|violet|indigo|\bblue\b/i.test(str);
  }
  function accName(el) {
    const t = (el.textContent || '').trim();
    if (t) return t;
    if (el.getAttribute('aria-label')) return el.getAttribute('aria-label').trim();
    if (el.getAttribute('title')) return el.getAttribute('title').trim();
    const img = el.querySelector('img[alt]');
    if (img && img.getAttribute('alt').trim()) return img.getAttribute('alt').trim();
    return '';
  }

  const out = {
    bodyFontPx: parseFloat(getComputedStyle(document.body).fontSize) || 0,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    purpleGradients: [],
    gradientText: [],
    glows: [],
    glowUncertain: [],
    imgsNoAlt: [],
    brokenImgs: [],
    buttonsNoName: [],
    linksNoName: [],
    smallTargets: [],
    overflowEls: [],
    primaryCta: null,
  };
  const els = Array.from(document.querySelectorAll('body *')).slice(0, 2000);
  for (const el of els) {
    const cs = getComputedStyle(el);
    const s = sel(el);
    // Offending overflow elements, only when the page itself scrolls
    // sideways — a wide element inside a scroll container is not an
    // offence, a page that scrolls sideways is (V2-072).
    if (out.scrollWidth > out.innerWidth && out.overflowEls.length < 5) {
      const r = el.getBoundingClientRect();
      if (r.right > out.innerWidth + 1) out.overflowEls.push(s);
    }
    const bg = cs.backgroundImage || '';
    if (/gradient\(/i.test(bg)) {
      if (isPurpleBlue(bg)) {
        const isText = cs.webkitBackgroundClip === 'text' || cs.backgroundClip === 'text'
          || cs.color === 'rgba(0, 0, 0, 0)' || cs.color === 'transparent';
        if (isText) { if (out.gradientText.length < 5) out.gradientText.push({ where: s, gradient: bg.slice(0, 120) }); }
        else if (out.purpleGradients.length < 5) out.purpleGradients.push({ where: s, gradient: bg.slice(0, 120) });
      }
    }
    for (const prop of ['boxShadow', 'textShadow']) {
      const sh = cs[prop];
      if (!sh || sh === 'none') continue;
      const shadows = sh.split(/,(?![^(]*\))/);
      for (const one of shadows) {
        const nums = (one.match(/-?[\d.]+px/g) || []).map((x) => parseFloat(x));
        if (nums.length < 3) continue;
        const blur = nums[2];
        const color = parseColor(one);
        if (blur >= 20 && nums[0] === 0 && nums[1] === 0 && color && chromaOf(color) > 0.2) {
          if (out.glows.length < 5) out.glows.push({ where: s, shadow: one.trim().slice(0, 120), prop });
        } else if (blur >= 20 && color && chromaOf(color) > 0.2) {
          if (out.glowUncertain.length < 5) out.glowUncertain.push({ where: s, shadow: one.trim().slice(0, 120), prop });
        }
      }
    }
  }
  for (const img of Array.from(document.images)) {
    if (!img.hasAttribute('alt')) out.imgsNoAlt.push({ where: sel(img), src: (img.getAttribute('src') || '').slice(0, 80) });
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) out.brokenImgs.push({ where: sel(img), src: (img.getAttribute('src') || '').slice(0, 80) });
  }
  for (const b of Array.from(document.querySelectorAll('button'))) {
    if (!accName(b)) out.buttonsNoName.push(sel(b));
  }
  for (const inp of Array.from(document.querySelectorAll('input[type="submit"], input[type="button"], input[type="reset"], input[type="image"]'))) {
    const name = (inp.value || '').trim() || inp.getAttribute('aria-label') || inp.getAttribute('alt') || inp.getAttribute('title') || '';
    if (!name.trim()) out.buttonsNoName.push(sel(inp));
  }
  for (const a of Array.from(document.querySelectorAll('a[href]'))) {
    if (!accName(a)) out.linksNoName.push(sel(a));
  }
  for (const el of Array.from(document.querySelectorAll('button, input[type="submit"], input[type="button"], [role="button"]'))) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24)) {
      out.smallTargets.push({ where: sel(el), size: Math.round(r.width) + 'x' + Math.round(r.height) });
    }
  }
  for (const a of Array.from(document.querySelectorAll('a[href]'))) {
    const cs = getComputedStyle(a);
    if (cs.display === 'inline') continue;
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = a.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24)) {
      out.smallTargets.push({ where: sel(a), size: Math.round(r.width) + 'x' + Math.round(r.height) });
    }
  }
  const cta = document.querySelector('main button, main a[href], header button, button, a[href]');
  if (cta) {
    const r = cta.getBoundingClientRect();
    out.primaryCta = { where: sel(cta), text: (cta.textContent || '').trim().slice(0, 40), right: Math.round(r.right), left: Math.round(r.left) };
  }
  return out;
}

/* ---------- axe -> V2 mapping ----------
 * Only map where the fit is clear. Anything else becomes V2-953
 * (a Part P candidate, see staging/part-p-candidates.md) with the
 * axe rule id cited, so no axe failure is silently dropped. */
const AXE_MAP = {
  'color-contrast': ['V2-025', 'FAIL'],
  'image-alt': ['V2-678', 'FAIL'],
  'button-name': ['V2-751', 'FAIL'],
  'link-name': ['V2-752', 'FAIL'],
  'label': ['V2-681', 'FAIL'],
  'select-name': ['V2-681', 'FAIL'],
  'form-field-multiple-labels': ['V2-681', 'FAIL'],
  'input-button-name': ['V2-751', 'FAIL'],
  'input-image-alt': ['V2-751', 'FAIL'],
  'svg-img-alt': ['V2-678', 'FAIL'],
  'object-alt': ['V2-678', 'FAIL'],
  'html-has-lang': ['V2-057', 'WARN'],
  'html-xml-lang-mismatch': ['V2-057', 'WARN'],
  'page-has-heading-one': ['V2-197', 'WARN'],
  'document-title': ['V2-194', 'FAIL'],
  'heading-order': ['V2-671', 'FAIL'],
  'target-size': ['V2-954', 'FAIL'],
};

/* ---------- run ---------- */
const shots = [];
let fail = false;
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  /* QA checklist (take item 6): console errors and failed requests
   * are collected from the moment the page starts loading — a
   * listener attached after goto would miss the early ones. */
  const consoleErrors = [];
  const failedRequests = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text().slice(0, 200));
  });
  page.on('pageerror', (err) => {
    consoleErrors.push(String(err).slice(0, 200));
  });
  page.on('requestfailed', (req) => {
    failedRequests.push(`${req.url().slice(0, 120)} (${(req.failure() && req.failure().errorText) || 'failed'})`);
  });
  try {
    await page.goto(scanUrl, { waitUntil: 'load', timeout: 30000 });
  } catch (e) {
    console.error(`Error: could not load ${target} (${e.message.split('\n')[0]}).`);
    await browser.close();
    if (server) server.close();
    process.exit(2);
  }
  /* Early frame at ~0.35s: the first-paint evidence for the rubric's
   * white-flash check. Viewport only, not full page — the first
   * paint is what the visitor sees. */
  try { await page.waitForTimeout(350); } catch { /* page already closed */ }
  try {
    await page.screenshot({ path: shotEarly });
    shots.push(shotEarly);
  } catch (e) {
    console.error(`Could not write screenshot ${shotEarly}: ${e.message}`);
  }
  /* Full-page shot at ~3.2s, not ~0.5s: below-fold sections carry
   * .reveal and only show on scroll or at the page's 3000ms reveal
   * failsafe (V2-1192) — a shot at 500ms shows an empty middle on
   * every generated page, which reads as a broken page. The early
   * shot above is the first-paint evidence; this one is the page
   * as a visitor sees it after scrolling. */
  try { await page.waitForTimeout(2850); } catch { /* page already closed */ }

  try {
    await page.screenshot({ path: shotDesktop, fullPage: true });
    shots.push(shotDesktop);
  } catch (e) {
    console.error(`Could not write screenshot ${shotDesktop}: ${e.message}`);
  }

  /* axe-core, WCAG 2.2 A/AA. Falls back to 2.0/2.1 tags if the
   * installed axe-core does not know the 2.2 tags yet. */
  let axeResults = null;
  try {
    axeResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22a', 'wcag22aa']).analyze();
  } catch {
    try {
      axeResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    } catch (e) {
      console.error(`Error: axe-core could not run on this page (${e.message.split('\n')[0]}).`);
      await browser.close();
      if (server) server.close();
      process.exit(2);
    }
  }
  for (const v of axeResults.violations || []) {
    const mapped = AXE_MAP[v.id];
    const rule = mapped ? mapped[0] : 'V2-953';
    const sev = mapped ? mapped[1] : 'FAIL';
    for (const node of v.nodes.slice(0, 5)) {
      const where = (node.target || ['page']).join(' ').slice(0, 120);
      add(sev, rule, where, `${v.help}. ${v.description} (axe: ${v.id}).`);
    }
  }

  /* V2 computed checks on the desktop render. */
  const d = await page.evaluate(collectRendered);
  if (d.bodyFontPx > 0 && d.bodyFontPx < 16) {
    add('FAIL', 'V2-054', 'body', `Body text renders at ${d.bodyFontPx}px. Set body text to 16px with line height 1.5 to 1.65.`);
  }
  if (d.scrollWidth > d.innerWidth) {
    const who = d.overflowEls && d.overflowEls.length ? ` Offending elements: ${d.overflowEls.join(', ')}.` : '';
    add('FAIL', 'V2-072', '1280px viewport', `Page scrolls sideways at 1280px (scroll width ${d.scrollWidth}px, viewport ${d.innerWidth}px).${who} Use width 100 percent and overflow-x clip on html and body.`);
  }
  for (const g of d.purpleGradients) {
    add('FAIL', 'V2-010', g.where, `Purple or blue gradient in the rendered page (${g.gradient}). Pick one solid anchor hue instead.`);
  }
  for (const g of d.gradientText) {
    add('FAIL', 'V2-010', g.where, `Purple or blue gradient text in the rendered page (${g.gradient}). Pick one solid anchor hue instead.`);
  }
  for (const g of d.glows) {
    add('FAIL', 'V2-012', g.where, `Coloured glow shadow in the rendered page (${g.shadow}). Build depth with lightness steps and offset shadows instead.`);
  }
  for (const g of d.glowUncertain) {
    add('WARN', 'V2-012', g.where, `Large coloured shadow in the rendered page (${g.shadow}). It may be a glow, check it by eye.`);
  }
  for (const img of d.imgsNoAlt) {
    add('FAIL', 'V2-678', img.where, `Image with no alt text${img.src ? ` (${img.src})` : ''}. Add alt text.`);
  }
  for (const img of d.brokenImgs) {
    add('FAIL', 'V2-185', img.where, `Image that does not load in the browser${img.src ? ` (${img.src})` : ''}. Fix or remove the image, and add a fallback.`);
  }
  for (const where of d.buttonsNoName) {
    add('FAIL', 'V2-751', where, 'Button with no accessible name in the rendered page. Give it visible text or an aria-label.');
  }
  for (const where of d.linksNoName) {
    add('FAIL', 'V2-752', where, 'Link with no text in the rendered page. Give it descriptive text or an aria-label.');
  }
  for (const t of d.smallTargets) {
    add('FAIL', 'V2-954', t.where, `Tap target renders at ${t.size}px, under the 24px minimum. Make the target at least 24px on each side.`);
  }

  /* QA checklist (take item 6, V2-1195–V2-1197): a page that throws,
   * fails to load its own files, or renders in fallback fonts is not
   * shippable even if every other rule passes. One finding per
   * type — the message carries the count and the first examples. */
  if (consoleErrors.length > 0) {
    add('FAIL', 'V2-1195', 'console', `${consoleErrors.length} console error${consoleErrors.length > 1 ? 's' : ''}: ${consoleErrors.slice(0, 3).join(' | ')}. Fix the errors so the page loads clean.`);
  }
  if (failedRequests.length > 0) {
    add('FAIL', 'V2-1195', 'network', `${failedRequests.length} failed request${failedRequests.length > 1 ? 's' : ''}: ${failedRequests.slice(0, 3).join(' | ')}. Fix or remove the files so the page loads clean.`);
  }
  const media = await page.evaluate(() => {
    const fonts = [];
    for (const f of document.fonts) {
      if (f.status === 'error' || f.status === 'loading') fonts.push(`${f.family} ${f.weight} (${f.status})`);
    }
    const videos = [];
    const vids = Array.from(document.querySelectorAll('video'));
    for (let i = 0; i < vids.length; i++) {
      const v = vids[i];
      const src = (v.currentSrc || v.getAttribute('src') || '').slice(0, 80);
      const where = src || `video ${i + 1}`;
      if (v.error) videos.push({ where, kind: 'error', code: v.error.code });
      else if (v.autoplay && v.paused && v.readyState < 2) videos.push({ where, kind: 'autoplay-stalled' });
    }
    return { fonts: fonts.slice(0, 5), videos: videos.slice(0, 5) };
  });
  for (const f of media.fonts) {
    add('FAIL', 'V2-1196', f, `Font did not load: ${f}. Fix the font file or the @font-face rule so text renders in the page font.`);
  }
  for (const v of media.videos) {
    if (v.kind === 'error') add('FAIL', 'V2-1197', v.where, `Video failed to load (error ${v.code}). Fix or remove the video.`);
    else add('WARN', 'V2-1197', v.where, 'Autoplay video is still paused after load. Check the video file and the autoplay setup.');
  }

  /* Hover probe: primary CTA plus up to 3 nav links. A control that
   * shows no computed change on hover is a WARN under V2-129, not a
   * FAIL: the script cannot prove the state is missing, only that
   * nothing visible changed, so the agent confirms it. */
  const hoverTargets = await page.evaluate(() => {
    /* A bare tag selector resolves to the FIRST matching element, so
       three classless nav links all probed the same first anchor —
       and after the first hover the mouse never left it, so the
       second and third reads matched their own "before" and warned
       (V2-129) on a control that was never actually hovered. Disam-
       biguate with :nth-of-type, like collectRendered's sel(). A
       link that is display:none (minimal nav behind its toggle)
       then throws on hover and is skipped, not warned. */
    function sel(el) {
      const tag = el.tagName.toLowerCase();
      if (el.id) return tag + '#' + el.id;
      const cls = (typeof el.className === 'string' ? el.className.trim().split(/\s+/)[0] : '');
      let s = tag + (cls ? '.' + cls : '');
      const parent = el.parentElement;
      if (parent) {
        const sibs = Array.from(parent.children).filter((c) => c.tagName === el.tagName);
        if (sibs.length > 1) s += ':nth-of-type(' + (sibs.indexOf(el) + 1) + ')';
      }
      return s;
    }
    const out = [];
    /* Prefer a real button for the primary CTA: a single selector
       list returns the first match in document order, so an early
       nav link ("a[href]") used to beat a later button and the
       "primary CTA" target WAS the first nav link. */
    const cta = document.querySelector('main button, header button, button') || document.querySelector('main a[href], a[href]');
    if (cta) out.push({ where: sel(cta), label: 'primary CTA' });
    for (const a of Array.from(document.querySelectorAll('nav a[href]')).slice(0, 3)) {
      out.push({ where: sel(a), label: 'nav link' });
    }
    /* Dedupe by selector: the same element probed twice warns
       falsely — after the first hover the mouse is still on it, so
       the second read's "before" is already the hovered state and
       matches its own "after". */
    const seen = new Set();
    return out.filter((t) => { if (seen.has(t.where)) return false; seen.add(t.where); return true; });
  });
  const hoverProps = ['backgroundColor', 'color', 'boxShadow', 'transform', 'textDecorationLine', 'borderColor', 'opacity'];
  async function styleOf(where) {
    return page.evaluate(({ where, props }) => {
      const el = document.querySelector(where);
      if (!el) return null;
      const cs = getComputedStyle(el);
      const o = {};
      for (const p of props) o[p] = cs[p];
      return o;
    }, { where, props: hoverProps });
  }
  let hoverShotDone = false;
  for (const t of hoverTargets) {
    const before = await styleOf(t.where);
    if (!before) continue;
    try {
      await page.hover(t.where, { timeout: 3000 });
      await page.waitForTimeout(350);
    } catch { continue; }
    const after = await styleOf(t.where);
    if (!hoverShotDone && t.label === 'primary CTA') {
      try {
        await page.screenshot({ path: shotHover });
        shots.push(shotHover);
        hoverShotDone = true;
      } catch (e) {
        console.error(`Could not write screenshot ${shotHover}: ${e.message}`);
      }
    }
    if (after && hoverProps.every((p) => before[p] === after[p])) {
      add('WARN', 'V2-129', t.where, `No visible hover change on the ${t.label} (${t.where}). Give the control a visible hover state.`);
    }
  }

  /* Focus probe: Tab through the first 5 focusable elements and
   * compare each focused element against its resting style. No
   * visible change at all means no focus indicator. */
  const focusables = await page.evaluate(() => {
    function sel(el) {
      const tag = el.tagName.toLowerCase();
      if (el.id) return tag + '#' + el.id;
      const cls = (typeof el.className === 'string' ? el.className.trim().split(/\s+/)[0] : '');
      return tag + (cls ? '.' + cls : '');
    }
    const props = ['outlineStyle', 'outlineWidth', 'boxShadow', 'backgroundColor', 'borderColor', 'color'];
    return Array.from(document.querySelectorAll('a[href], button, input, select, textarea, [tabindex]'))
      .filter((el) => !el.disabled && el.tabIndex >= 0)
      .slice(0, 5)
      .map((el) => {
        const cs = getComputedStyle(el);
        const o = { where: sel(el) };
        for (const p of props) o[p] = cs[p];
        return o;
      });
  });
  const focusProps = ['outlineStyle', 'outlineWidth', 'boxShadow', 'backgroundColor', 'borderColor', 'color'];
  for (let i = 0; i < focusables.length; i++) {
    try { await page.keyboard.press('Tab'); } catch { break; }
    const focused = await page.evaluate(({ props }) => {
      function sel(el) {
        const tag = el.tagName.toLowerCase();
        if (el.id) return tag + '#' + el.id;
        const cls = (typeof el.className === 'string' ? el.className.trim().split(/\s+/)[0] : '');
        return tag + (cls ? '.' + cls : '');
      }
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      const o = { where: sel(el) };
      for (const p of props) o[p] = cs[p];
      return o;
    }, { props: focusProps });
    if (!focused) continue;
    const rest = focusables.find((f) => f.where === focused.where);
    const changed = rest && focusProps.some((p) => rest[p] !== focused[p]);
    const hasRing = (focused.outlineStyle !== 'none' && focused.outlineStyle !== 'hidden' && focused.outlineWidth !== '0px')
      || focused.boxShadow !== 'none';
    if (!changed && !hasRing) {
      add('FAIL', 'V2-130', focused.where, 'No visible focus indicator on keyboard Tab. Give keyboard focus a visible ring at 3:1 or better.');
    }
  }
  await ctx.close();

  /* Mobile 375px: overflow and clipped CTA. The rules file marks
   * V2-198 JUDGE for the text script; the deep scan measures it in
   * a real browser, so a confirmed overflow here is a FAIL. */
  const mctx = await browser.newContext({ viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const mpage = await mctx.newPage();
  try {
    await mpage.goto(scanUrl, { waitUntil: 'load', timeout: 30000 });
    /* Same 3.2s wait as the desktop full-page shot: below-fold
       sections only show on scroll or at the 3000ms reveal
       failsafe (V2-1192), and a 500ms shot shows an empty middle. */
    await mpage.waitForTimeout(3200);
  } catch (e) {
    console.error(`Error: could not load ${target} at 375px (${e.message.split('\n')[0]}).`);
    await browser.close();
    if (server) server.close();
    process.exit(2);
  }
  try {
    await mpage.screenshot({ path: shotMobile, fullPage: true });
    shots.push(shotMobile);
  } catch (e) {
    console.error(`Could not write screenshot ${shotMobile}: ${e.message}`);
  }
  const m = await mpage.evaluate(collectRendered);
  if (m.scrollWidth > m.innerWidth) {
    add('FAIL', 'V2-198', '375px viewport', `Page scrolls sideways at 375px (scroll width ${m.scrollWidth}px, viewport ${m.innerWidth}px). Fix the 375px layout so nothing scrolls sideways and the CTA stays visible.`);
  }
  if (m.primaryCta && (m.primaryCta.right > m.innerWidth + 1 || m.primaryCta.left < -1)) {
    add('FAIL', 'V2-198', m.primaryCta.where, `Primary CTA is clipped at 375px (it runs from ${m.primaryCta.left}px to ${m.primaryCta.right}px in a ${m.innerWidth}px viewport). Fix the 375px layout so the CTA stays visible.`);
  }
  if (m.bodyFontPx > 0 && m.bodyFontPx < 16 && !findings.some((f) => f.rule === 'V2-054')) {
    add('FAIL', 'V2-054', 'body at 375px', `Body text renders at ${m.bodyFontPx}px at 375px. Set body text to 16px with line height 1.5 to 1.65.`);
  }
  await mctx.close();
} finally {
  try { await browser.close(); } catch { /* already closed */ }
  if (server) server.close();
}

/* ---------- output ---------- */
/* Baseline: record what is known, or hide what is already known.
 * --update-baseline writes every current finding to the baseline
 * file and exits 0. --baseline shows only findings that are not in
 * the baseline yet; the score, grade and exit code then follow the
 * new findings only. A missing baseline file is not an error:
 * every finding counts as new. */
const targetIsDir = !isUrl && existsSync(target) && statSync(target).isDirectory();
let baselineHidden = 0;
let baselineLoaded = false;
let baselinePathUsed = null;
if (updateBaselineMode) {
  const saved = saveBaseline(resolveBaselinePath(updateBaselinePath, target, targetIsDir), findings, target);
  console.log(`Baseline updated: ${saved.path} — ${saved.count} finding(s) recorded.`);
  process.exit(0);
}
if (baselineMode) {
  const p = resolveBaselinePath(baselinePath, target, targetIsDir);
  baselinePathUsed = p;
  const loaded = loadBaseline(p);
  if (!loaded.found) {
    console.log(`No baseline found at ${p} — showing every finding as new.`);
    if (loaded.error) console.log(`(The baseline file could not be read: ${loaded.error})`);
  } else {
    baselineLoaded = true;
    const before = findings.length;
    const fresh = filterNew(findings, loaded.entries, target);
    baselineHidden = before - fresh.length;
    findings.splice(0, findings.length, ...fresh);
  }
}

console.log(`\nV2 deep scan ${VERSION}: ${target}`);
if (!findings.length) {
  console.log('No rendered findings. The judgment rules (identity, taste, motion principles, UX laws + appeal, style-specific checks) still need the agent plus staging/detection-rules-v1.md.');
} else {
  for (const f of findings) console.log(`${f.sev} ${f.rule} ${f.where}: ${f.msg}`);
}
const fails = findings.filter((f) => f.sev === 'FAIL').length;
const warns = findings.filter((f) => f.sev === 'WARN').length;
if (baselineMode && baselineLoaded) {
  console.log(`Baseline: ${baselineHidden} known finding(s) hidden (already in ${baselinePathUsed}).`);
}
console.log(`\nSummary: ${fails} FAIL, ${warns} WARN.`);
if (wantScore) {
  const { score, grade } = computeScore();
  console.log(`Score: ${score}/100 — ${grade}`);
  console.log('Rendered score. Agent checks (identity, taste, motion principles, style-specific checks) can lower it further.');
}
if (reportPath) {
  try {
    writeFileSync(reportPath, buildReport(scanUrl, shots));
    console.log(`Report written: ${reportPath}`);
  } catch (e) {
    console.error(`Could not write report ${reportPath}: ${e.message}`);
  }
}
if (jsonPath) {
  try {
    const { score, grade } = computeScore();
    writeFileSync(jsonPath, JSON.stringify({ tool: 'v2-deep-scan', version: VERSION, target, scannedUrl: scanUrl, date: new Date().toISOString().slice(0, 10), score, grade, fails, warns, findings, screenshots: shots }, null, 2) + '\n');
    console.log(`JSON written: ${jsonPath}`);
  } catch (e) {
    console.error(`Could not write JSON ${jsonPath}: ${e.message}`);
  }
}
if (shots.length) console.log(`Screenshots written: ${shots.join(', ')}`);
console.log('This scan covers the rendered page (real Chromium + axe-core, hover probe, 375px). It does not run the agent checks: identity (Part A), taste, the motion principles (Part G2), UX laws + appeal (Parts AA–AB), or the style-specific checks (Part M) unless a style is named. Scoring formula v1 is locked (2026-12-01) — see references/scoring.md.');
fail = fails > 0;
process.exit(fail ? 1 : 0);

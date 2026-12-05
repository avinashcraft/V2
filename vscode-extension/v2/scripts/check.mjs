#!/usr/bin/env node
/* V2 check — v0.5.0 (staging).
 * Zero dependencies, Node 18+.
 * Runs the MECHANICAL V2 rules (Part M/N style checks and the
 * general rules a script can verify) against local files or a URL.
 * Judgment rules (identity, taste, "does it feel generic") are NOT run
 * here — they need the agent and the full rules file:
 * references/detection-rules.md (938 rules, v1).
 * Scoring formula v1 (LOCKED 2026-12-01 by Avinash — see
 * staging/references/scoring.md): start at 100; FAIL -5 each,
 * WARN -2 each; a V2-300 FAIL costs 15; a Part A identity FAIL costs
 * 10 and any Part A FAIL fails the page outright (score 0); a the Floor FAIL
 * (V2-010, V2-027, V2-044, V2-047, V2-111, V2-142, V2-200, V2-201,
 * V2-1138, V2-1139) caps the score at 89 — no "ship it" while a Floor
 * item fails (GAP-7, §31); floor 0.
 * --score prints the score and grade; --report <file.md> writes a
 * Markdown report. Exit code is 1 on any FAIL, 0 otherwise
 * (2 when a URL cannot be fetched at all).
 *
 * Usage:
 *   node scripts/check.mjs <file-or-dir>
 *   node scripts/check.mjs <url>
 *   node scripts/check.mjs <file-or-dir|url> --score
 *   node scripts/check.mjs <file-or-dir|url> --score --report <file.md>
 *   node scripts/check.mjs <file-or-dir|url> --baseline [file.json]
 *   node scripts/check.mjs <file-or-dir|url> --update-baseline [file.json]
 * --baseline shows only findings that are not in the baseline file
 * yet (default .v2/baseline.json; a custom path must end in .json).
 * --update-baseline records the current findings as the baseline
 * and exits 0. See scripts/baseline.mjs for the file format.
 */

import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { parseCss, parseDeclarations, valueWithoutStrings } from './css-parse.mjs';
import { loadBaseline, saveBaseline, filterNew, resolveBaselinePath } from './baseline.mjs';
import { mergeSupplements } from './industry-patterns.mjs';

const args = process.argv.slice(2);
let target = null;
let wantScore = false;
let reportPath = null;
let baselineMode = false;
let baselinePath = null;
let updateBaselineMode = false;
let updateBaselinePath = null;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--score') wantScore = true;
  else if (a === '--report') {
    reportPath = args[++i];
    if (!reportPath) { console.error('Error: --report needs a file path.'); process.exit(1); }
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
    process.exit(1);
  } else if (!target) target = a;
  else { console.error(`Error: unexpected argument ${a}.`); process.exit(1); }
}
if (!target) {
  console.log('Usage: node scripts/check.mjs <url-or-path> [--score] [--report <file.md>] [--baseline [file.json]] [--update-baseline [file.json]]');
  process.exit(1);
}

const findings = []; // { sev: 'FAIL'|'WARN', rule, where, msg }
function add(sev, rule, where, msg) {
  findings.push({ sev, rule, where, msg });
}

const HYPE = ['supercharge', 'seamless', 'unlock', 'magic', 'revolutionize',
  'empower', 'elevate', 'effortless', 'unleash', 'next-generation',
  'world-class', 'best-in-class', 'industry-leading', 'mission-critical',
  'future-proof'];
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;
const PURPLE = /(violet|purple|indigo|lavender|#7c3aed|#8b5cf6|#6366f1|#a855f7|#9333ea|#6d28d9|#4f46e5)/i;

/* Humanize signals (V2-156–V2-159, V2-206–V2-208). The invisible
 * characters and curly quotes are the typographic fingerprint; the
 * rest are the detection-panel signals from references/humanize.md.
 * Written with \u escapes on purpose: a literal zero-width space
 * would be invisible in the file and unreviewable. */
const INVISIBLE_RE = /[\u200B\u200C\u200D\u2060\uFEFF\u00AD]|\p{Cf}/u;
const CURLY_RE = /[\u201C\u201D\u201E\u2026\u00A0\u202F\u2009]/;
const TRIAD_RE = /\b\w+, \w+, and \w+\./;
const STAGED_RE = /^\s*(in summary|in conclusion|to sum up|here['\u2019]?s what (i|we) learned)\b/i;
const REVEAL_RE = /^\s*(the result|the best part|the kicker|the catch)\?\s*$/i;
const ENGAGE = ["follow for more", "tag someone", "double tap if", "stop scrolling", "don't scroll past"];

/* Line number (1-based) of a character index inside a text. */
function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

/* Every parsed CSS rule for one file, with file line numbers.
 * .css/.scss files are parsed whole; other files give up their
 * <style> blocks and their inline style="..." attributes. The CSS
 * checks below run on these declarations, not on raw lines, so a
 * gradient in a comment or a string no longer fires and nested
 * rules and @media blocks are read the way the browser reads them. */
function collectCssRules(text, where) {
  const rules = [];
  if (/\.(css|scss)$/i.test(where)) {
    rules.push(...parseCss(text, where).rules);
    return rules;
  }
  for (const m of text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    const offset = lineOf(text, m.index) - 1;
    rules.push(...parseCss(m[1], where, offset).rules);
  }
  for (const m of text.matchAll(/(?<![\w:.-])style\s*=\s*(['"])([\s\S]*?)\1/gi)) {
    const line = lineOf(text, m.index);
    const decls = parseDeclarations(m[2], where, line - 1);
    if (decls.length) {
      rules.push({ selector: 'inline style', declarations: decls, media: null, keyframes: null, line, file: where });
    }
  }
  return rules;
}

/* Class attribute values from a component file (.jsx/.tsx/.vue/.astro):
 * static class="..." / className="..." attributes, plus JSX expression
 * containers className={'...'} / className={"..."} / className={`...`}
 * (static segments of template literals, and quoted strings inside
 * ${...} expressions). Dynamic :class bindings and cn()/clsx() calls
 * are not read. Returns [{ tokens, line }]. */
function extractClassAttrs(text) {
  const out = [];
  const push = (value, index) => {
    const tokens = value.split(/\s+/).filter(Boolean);
    if (tokens.length) out.push({ tokens, line: lineOf(text, index) });
  };
  for (const m of text.matchAll(/(?<![\w:.-])(?:className|class)\s*=\s*(['"])([\s\S]*?)\1/g)) {
    push(m[2], m.index);
  }
  for (const m of text.matchAll(/(?<![\w:.-])(?:className|class)\s*=\s*\{(['"`])([\s\S]*?)\1\}/g)) {
    const q = m[1], body = m[2];
    if (q === '`') {
      for (const seg of body.split(/\$\{[^}]*\}/g)) push(seg, m.index);
      for (const em of body.matchAll(/\$\{([^}]*)\}/g)) {
        for (const sm of em[1].matchAll(/(['"])([^'"]*)\1/g)) push(sm[2], m.index);
      }
    } else push(body, m.index);
  }
  return out;
}

/* Every mechanical check this script can run, for the "What passed"
 * section of the report: [rule, short name, mode] where mode is
 * 'all', 'local' (local files only) or 'url' (URL mode only). */
const CHECKS = [
  ['V2-010', 'Purple/blue gradients', 'all'],
  ['V2-012', 'Coloured glow shadows', 'all'],
  ['V2-160', '"transition: all"', 'all'],
  ['V2-161', 'Section fading on scroll', 'all'],
  ['V2-959', 'Linear easing on a move', 'all'],
  ['V2-962', 'Routine transition over 500ms', 'all'],
  ['V2-072', '"100vw" widths', 'all'],
  ['V2-074', 'Hero sized in vh', 'all'],
  ['V2-006', 'CSS blur passed off as glass', 'all'],
  ['V2-111', 'Emoji in UI chrome', 'all'],
  ['V2-112', 'Sparkle emoji for AI', 'all'],
  ['V2-109', 'Pill badge above the headline', 'all'],
  ['V2-141', 'Hype words', 'all'],
  ['V2-142', 'Made-up stats', 'all'],
  ['V2-151', '"quietly trusted by"', 'all'],
  ['V2-156', 'Invisible characters', 'all'],
  ['V2-157', 'Curly quotes and ellipsis characters', 'all'],
  ['V2-158', 'Uniform sentence length', 'all'],
  ['V2-159', 'No contractions or personal pronouns', 'all'],
  ['V2-206', 'Rule-of-three triads', 'all'],
  ['V2-207', 'Staged reveals', 'all'],
  ['V2-208', 'Hashtag walls and engagement bait', 'all'],
  ['V2-201', 'Middle-dot meta strings', 'all'],
  ['V2-108', 'Arrows on every button/link', 'all'],
  ['V2-144', 'Trailing period on button labels', 'all'],
  ['V2-044', 'Italic word inside a heading', 'all'],
  ['V2-047', 'Uppercase labels with wide tracking', 'all'],
  ['V2-200', 'Eyebrow/kicker above a heading', 'all'],
  ['V2-070', 'Spacing off the 4px scale', 'all'],
  ['V2-054', 'Body text under 16px', 'all'],
  ['V2-052', 'Monospace as costume', 'all'],
  ['V2-300', 'Code breadcrumbs', 'all'],
  ['V2-013', 'Pure #000/#fff outside the token block', 'all'],
  ['V2-027', 'Colour literals outside the token block', 'all'],
  ['V2-191', 'Image file over 300KB', 'local'],
  ['V2-192', '@font-face without font-display: swap', 'all'],
  ['V2-193', 'Page weight over 2MB', 'url'],
  ['V2-194', 'Missing or empty <title>', 'all'],
  ['V2-195', 'Missing meta description', 'all'],
  ['V2-196', 'Missing OG tags', 'all'],
  ['V2-197', 'Zero or more than one <h1>', 'all'],
  ['V2-681', 'Form input without a label', 'all'],
  ['V2-751', 'Button with no accessible name', 'all'],
  ['V2-752', 'Link with no text', 'all'],
  ['V2-678', 'Image with no alt text', 'url'],
  ['V2-187', 'Image with no explicit width and height', 'url'],
  ['V2-LINK', 'Broken/unreachable links', 'url'],
  ['V2-1123', 'Dashboard numbers fetched, not baked', 'all'],
  ['V2-1124', 'Missed/late/no-show in grey, not red/amber', 'all'],
  ['V2-1125', 'Workflow-health numbers with no source', 'all'],
  ['V2-1126', 'Pipeline/revenue from an unpinned formula', 'all'],
  ['V2-1127', 'Dashboard nav item landing nowhere', 'all'],
  ['V2-1128', 'Animation from scale(0)', 'all'],
  ['V2-1129', 'Keyframes on a rapidly-triggered element', 'all'],
  ['V2-1130', 'Hover motion outside the hover media gate', 'all'],
  ['V2-1131', 'Button :active feedback off the token', 'all'],
  ['V2-1132', 'Animation on a keyboard/frequent action', 'all'],
  ['V2-1133', 'Swipe dismissed by distance, not velocity', 'all'],
  ['V2-1134', 'Parent entrance plus child stagger', 'all'],
  ['V2-1135', 'Data table/list with no empty state', 'all'],
  ['V2-1136', 'Mobile input zoom / zoom forbidden', 'all'],
  ['V2-1137', 'Ease-in on entry / easing token drift', 'all'],
  ['V2-1138', 'No :focus-visible on a page with interactive elements', 'all'],
  ['V2-1139', 'No overflow-x: clip on html/body', 'all'],
  ['V2-1140', 'Mobile nav hidden with no hamburger replacement', 'all'],
  ['V2-1141', 'Store product card without a real image, name or price', 'all'],
  ['V2-1142', 'Countdown with no live timer', 'all'],
  ['V2-1146', 'Repo-default font fallback (Anton/Inter)', 'all'],
  ['V2-1154', 'Image width/height distorts the file', 'local'],
  ['V2-1155', 'Placeholder or empty image source', 'all'],
  ['V2-1158', 'Named reference tokens not applied', 'all'],
  ['V2-1159', 'Unknown or unnamed reference', 'all'],
  ['V2-1162', 'Unknown or unnamed industry pattern', 'all'],
  ['V2-1170', 'Patterns line and page markers disagree', 'all'],
  ['V2-1171', 'Pattern from another industry rendered', 'all'],
  ['V2-1172', 'Copied example data in an applied variant', 'all'],
  ['V2-1188', 'Duplicate id on a page', 'all'],
];

/* ---------- scoring formula v1 (locked 2026-12-01 — Avinash's answers) ---------- */
const PART_A = new Set(['V2-001', 'V2-002', 'V2-003', 'V2-004', 'V2-005', 'V2-006', 'V2-007']);
/* the Floor items with a V2 FAIL rule (GAP-7, §31): the Floor is
 * not waivable, so a page failing any of these cannot be "ship it" —
 * the score caps at 89 no matter how few other findings it has. The
 * NovaTrend page proved the gap: 98/100 while failing :focus-visible
 * and overflow-x: clip, because no V2 rule covered them yet. */
const FLOOR_FAILS = new Set(['V2-010', 'V2-027', 'V2-044', 'V2-047', 'V2-111', 'V2-142', 'V2-200', 'V2-201', 'V2-1138', 'V2-1139']);
function computeScore() {
  let score = 100;
  let partAFail = false;
  let floorFail = false;
  for (const f of findings) {
    if (f.sev === 'FAIL' && f.rule === 'V2-300') score -= 15;
    else if (f.sev === 'FAIL' && PART_A.has(f.rule)) { score -= 10; partAFail = true; }
    else if (f.sev === 'FAIL') score -= 5;
    else if (f.sev === 'WARN') score -= 2;
    if (f.sev === 'FAIL' && FLOOR_FAILS.has(f.rule)) floorFail = true;
  }
  if (partAFail) score = 0;
  if (floorFail && score > 89) score = 89;
  if (score < 0) score = 0;
  return { score, grade: gradeFor(score) };
}
function gradeFor(score) {
  if (score >= 90) return 'V2 Ready — ship it';
  if (score >= 75) return 'Good — fix the FAILs';
  if (score >= 50) return 'Needs work';
  return 'Slop — rebuild the identity first';
}

/* Short fix text for findings whose message is a single sentence
 * (no " — " or ". " split point). Used in the report tables only. */
const FIXES = {
  'V2-678': 'Add alt text.',
  'V2-187': 'Set explicit width and height on the image, and lazy-load images below the fold.',
  'V2-LINK': 'Fix or remove the link.',
  'V2-1146': 'Pin the vibe entry\'s own display + body fonts; never fall back to Anton/Inter.',
  'V2-1154': 'Use the file\'s natural width/height (or an aspect-ratio box) with object-fit.',
  'V2-1155': 'Use the supplied image; never a placeholder or an empty src.',
};

/* Split a finding message into a "what" and a "fix" for the report tables. */
function splitWhatFix(f) {
  const msg = f.msg;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const dot = msg.indexOf('. ');
  if (dot > 0) return { what: msg.slice(0, dot + 1), fix: cap(msg.slice(dot + 2)) };
  const dash = msg.indexOf(' — ');
  if (dash > 0) return { what: msg.slice(0, dash), fix: cap(msg.slice(dash + 3)) };
  return { what: msg, fix: cap(FIXES[f.rule] || 'See references/detection-rules.md.') };
}

const escCell = (s) => String(s).replace(/\|/g, '/').replace(/\s*\n\s*/g, ' ');

function whatThisMeans(score, grade) {
  if (score >= 90) return 'This page passes the mechanical checks V2 can run on its own. Fix any WARNs below if they are quick, then run the agent checks (identity, taste, live-link hover, mobile 375px) before shipping. This is a mechanical score only, and those checks can lower it further.';
  if (score >= 75) return 'This page is close. Fix every Must-fix item below, then run the check again. The WARNs left are worth fixing too, unless the brief pins one of them on purpose and the reason is written down. This is a mechanical score only — agent checks (identity, taste, live-link hover, mobile 375px) can lower it further.';
  if (score >= 50) return 'This page has real problems in the mechanical checks. Work through the Must-fix items first, then the Should-fix items, and run the check again. Do not ship it yet. This is a mechanical score only — agent checks (identity, taste, live-link hover, mobile 375px) can lower it further.';
  return 'To V2\'s mechanical checks, this page reads as slop. Rebuild the identity first: pick a type voice, a spacing system and a colour logic of its own, plus a hero that could only belong to this product. Then fix the mechanical items and run the check again. This is a mechanical score only — agent checks (identity, taste, live-link hover, mobile 375px) can lower it further.';
}

function buildReport(isUrl) {
  const { score, grade } = computeScore();
  const fails = findings.filter((f) => f.sev === 'FAIL');
  const warns = findings.filter((f) => f.sev === 'WARN');
  const date = new Date().toISOString().slice(0, 10);
  const passed = CHECKS
    .filter(([rule, , mode]) => (mode === 'all' || (mode === 'local' && !isUrl) || (mode === 'url' && isUrl))
      && !findings.some((f) => f.rule === rule))
    .map(([rule, name]) => `- ${rule} — ${name}`);
  const table = (rows) => {
    if (!rows.length) return 'None.\n';
    const head = '| Rule | Where | What | Fix |\n| --- | --- | --- | --- |\n';
    return head + rows.map((f) => {
      const { what, fix } = splitWhatFix(f);
      return `| ${f.rule} | ${escCell(f.where)} | ${escCell(what)} | ${escCell(fix)} |`;
    }).join('\n') + '\n';
  };
  return `# V2 check report

- Target: ${target}
- Date: ${date}
- V2 version: script v0.5.0, detection rules v1
- Findings: ${fails.length} FAIL, ${warns.length} WARN

## Score

**${score}/100 — ${grade}**

Mechanical score — agent checks (identity, taste, live-link hover, mobile 375px) can lower it further.

## What this means

${whatThisMeans(score, grade)}

## Must fix (FAILs)

${table(fails)}
## Should fix (WARNs)

${table(warns)}
## What passed

${passed.length ? passed.join('\n') + '\n' : 'No mechanical check passed with zero findings.\n'}
## Agent checks still to do

- Identity (Part A, V2-001–V2-007): does the page have a type voice, a spacing system and a colour logic of its own, or does it fall into one of the four AI clusters?
- Taste: does it feel generic — headline, hero visual, section order?
- Live-link hover: hover and focus states on real links and buttons; dead buttons.
- Mobile 375px (V2-198): overflow, clipped CTAs, unreadable text at 375px.
- Style-specific checks (Part M) if the page claims a named style.

## Next steps

1. Fix every Must-fix item above, then re-run \`node scripts/check.mjs ${target} --score\` until there are 0 FAILs.
2. Fix the Should-fix items, or write down why the brief pins any of them on purpose.
3. Run the agent checks listed above — they can lower the score further — and only then ship.
`;
}

/* ---------- text checks (run on every text file) ---------- */
function checkText(text, where) {
  const lines = text.split('\n');
  // HTML-text checks run on a copy with <script> blocks blanked out
  // (same line count, so line numbers stay right) — embedded JSON and
  // code must not trip UI-text rules like V2-201 or V2-141.
  const scriptless = text.replace(/<script[\s\S]*?<\/script>/gi,
    (m) => '\n'.repeat((m.match(/\n/g) || []).length));
  const hlines = scriptless.split('\n');
  const has = (re, arr) => {
    const src = arr || lines;
    const out = [];
    src.forEach((l, i) => { if (re.test(l)) out.push(i + 1); });
    return out;
  };
  const hhas = (re) => has(re, hlines);
  const first = (arr) => (arr.length ? arr[0] : null);

  /* Parsed CSS for this file (see collectCssRules above). The CSS
   * checks run on declarations, one finding per line per rule, the
   * same granularity the old line regexes had, so counts stay the
   * same where the old regex was right. */
  const cssRules = collectCssRules(text, where);
  const cssSeen = new Set();
  const cssAdd = (sev, rule, line, msg) => {
    const key = `${rule}:${line}`;
    if (cssSeen.has(key)) return;
    cssSeen.add(key);
    add(sev, rule, `${where}:${line}`, msg);
  };

  // V2-1188 (§39) — duplicate id in a page. An id must identify one
  // element: a duplicate breaks anchors, labels and scripts, and the
  // generator shipped one (booking and CTA both id="book"). One FAIL
  // per duplicated id, at the second occurrence.
  {
    const seen = new Map();
    for (const m of scriptless.matchAll(/\bid="([^"]+)"/g)) {
      const id = m[1];
      if (seen.has(id)) {
        add('FAIL', 'V2-1188', `${where}:${lineOf(text, m.index)}`, `Duplicate id "${id}" (first at line ${seen.get(id)}) — ids must be unique on the page.`);
      } else {
        seen.set(id, lineOf(text, m.index));
      }
    }
  }
  // V2-010 — purple/blue gradients (incl. gradient text)
  for (const rule of cssRules) {
    for (const d of rule.declarations) {
      const v = valueWithoutStrings(d.value);
      if (/gradient\s*\(/i.test(v) && PURPLE.test(v))
        cssAdd('FAIL', 'V2-010', d.line, 'Purple or blue gradient, gradient text included. Pick one solid anchor hue instead.');
    }
  }
  // V2-012 — coloured glow shadows (blur >= 20px with a colour)
  for (const rule of cssRules) {
    for (const d of rule.declarations) {
      if (!/(^|-)box-shadow$/.test(d.prop) && !/(^|-)text-shadow$/.test(d.prop)) continue;
      const v = valueWithoutStrings(d.value);
      if (!/rgba?\(/i.test(v)) continue;
      const px = [...v.matchAll(/(\d+(?:\.\d+)?)px/g)].map((m) => parseFloat(m[1]));
      if (px.length && Math.max(...px) >= 20)
        cssAdd('FAIL', 'V2-012', d.line, 'Coloured glow shadow with blur of 20px or more. Build depth with lightness steps and offset shadows instead.');
    }
  }
  // V2-160 — transition: all
  for (const rule of cssRules) {
    for (const d of rule.declarations) {
      if (/(^|-)transition$/.test(d.prop) && /^all\b/i.test(valueWithoutStrings(d.value)))
        cssAdd('FAIL', 'V2-160', d.line, '"transition: all" — name the properties instead, transform and opacity only.');
    }
  }
  // V2-959 — linear easing on a move that is not a spinner, progress
  // bar or marquee. A continuous loop is the same kind of motion
  // as a marquee — linear is correct for it, so "loop" is exempt
  // too (§41: the endless-loop recipe). Timing functions only: a
  // bare "linear" in a
  // background (linear-gradient) sits on the background property, never
  // on transition/animation, so it cannot fire here. Selectors that
  // name a spinner, loader, progress bar or marquee are exempt —
  // linear is correct there.
  const SPINNER_SEL = /spin|loader|progress|marquee|spinner|loop/i;
  const LINEAR_MSG = 'Linear easing on a move — use ease-out for entering, ease-in for leaving, ease-in-out for moving across the screen. Linear is only for spinners, progress bars and marquees.';
  for (const rule of cssRules) {
    if (SPINNER_SEL.test(rule.selector || '')) continue;
    for (const d of rule.declarations) {
      const v = valueWithoutStrings(d.value);
      if ((/(^|-)transition-timing-function$/.test(d.prop) || /(^|-)animation-timing-function$/.test(d.prop)) && /(^|[\s,])linear\b/i.test(v))
        cssAdd('WARN', 'V2-959', d.line, LINEAR_MSG);
      if ((/(^|-)transition$/.test(d.prop) || /(^|-)animation$/.test(d.prop)) && /(^|[\s,])linear\b/i.test(v))
        cssAdd('WARN', 'V2-959', d.line, LINEAR_MSG);
    }
  }
  // V2-962 — routine transition/animation over 500ms. Longhand
  // durations are all durations; in shorthand the first time value of
  // each comma-part is the duration (the second is the delay). Looping
  // (infinite) animations are not transitions — skip them. Over 500ms
  // is WARN, not FAIL: a one-time moment like onboarding may
  // legitimately run long, and the brief can pin it.
  const TIME_RE = /(\d+(?:\.\d+)?)(m?s)/gi;
  const toSeconds = (n, u) => (u.toLowerCase() === 'ms' ? n / 1000 : n);
  const SLOW_MSG = 'Routine transition over 500ms — keep small feedback at 100–150ms, most transitions at 150–300ms, large panels up to about 400ms.';
  for (const rule of cssRules) {
    for (const d of rule.declarations) {
      const v = valueWithoutStrings(d.value);
      if (/(^|-)transition-duration$/.test(d.prop) || /(^|-)animation-duration$/.test(d.prop)) {
        let m; let over = false;
        TIME_RE.lastIndex = 0;
        while ((m = TIME_RE.exec(v))) if (toSeconds(parseFloat(m[1]), m[2]) > 0.5) { over = true; break; }
        if (over) cssAdd('WARN', 'V2-962', d.line, SLOW_MSG);
      }
      if (/(^|-)transition$/.test(d.prop) || /(^|-)animation$/.test(d.prop)) {
        if (/\binfinite\b/i.test(v)) continue;
        let over = false;
        for (const part of v.split(',')) {
          TIME_RE.lastIndex = 0;
          const m = TIME_RE.exec(part);
          if (m && toSeconds(parseFloat(m[1]), m[2]) > 0.5) { over = true; break; }
        }
        if (over) cssAdd('WARN', 'V2-962', d.line, SLOW_MSG);
      }
    }
  }
  // V2-161 — section fading on scroll (reworded 2026-11-29, reworded
  // again 2026-11-30, §32): ONE load entrance (the hero, one cascade)
  // + ONE scroll reveal per below-fold section (V2-1150) — the single
  // shared .reveal rule is that mechanism, so it is never counted
  // here. What WARNS is a SECOND entrance mechanism: any other
  // distinct section-level hide-then-show pattern (a CSS rule under
  // html.js that sets opacity: 0 + translateY on a section/h2/.intro
  // selector, or on a .settle/.fade-up/.scroll-reveal class, or a
  // heading in more than one <section> carrying an entrance class)
  // alongside the load entrance — or two such patterns with no load
  // entrance at all. WARN, not FAIL: a brief can legitimately pin a
  // second moment, and the load entrance uses the same mechanism.
  {
    const offenders = [];
    const ENTRANCE_CLASS = /\b(settle|reveal|fade-up|scroll-reveal)\b/;
    let hasRevealLoad = false;
    for (const rule of cssRules) {
      const sel = (rule.selector || '').trim();
      if (!/^html\.js\b/.test(sel)) continue;
      let hasOpacity0 = false; let hasRise = false;
      for (const d of rule.declarations) {
        const v = valueWithoutStrings(d.value);
        if (/(^|-)opacity$/.test(d.prop) && /^0(\.0+)?$/.test(v.trim())) hasOpacity0 = true;
        if (/(^|-)transform$/.test(d.prop) && /translateY\s*\(/.test(v)) hasRise = true;
      }
      // The single shared .reveal rule is the one load entrance +
      // one scroll reveal per section — never an offender.
      if (/^html\.js\s+\.reveal$/.test(sel) && hasOpacity0 && hasRise) { hasRevealLoad = true; continue; }
      const isSectionLevel = /(^|[\s>+~])(section|h2|\.intro)\b/.test(sel) || /\.(settle|fade-up|scroll-reveal)\b/.test(sel);
      if (!isSectionLevel) continue;
      if (hasOpacity0 && hasRise) {
        const line = (rule.declarations[0] && rule.declarations[0].line) || rule.line || 1;
        offenders.push({ where: `${where}:${line}`, label: sel });
      }
    }
    const sectionRe = /<section\b[^>]*>([\s\S]*?)<\/section>/gi;
    let sm;
    let headingOther = 0; // headings carrying a non-.reveal entrance class
    let headingOtherWhere = null;
    let headingReveal = 0; // headings carrying .reveal (the shared mechanism)
    while ((sm = sectionRe.exec(scriptless))) {
      const body = sm[1];
      const head = body.match(/<h[12]\b[^>]*class="[^"]*"/i);
      if (head && ENTRANCE_CLASS.test(head[0])) {
        const line = lineOf(scriptless, sm.index + body.indexOf(head[0]));
        if (/\b(settle|fade-up|scroll-reveal)\b/.test(head[0])) {
          headingOther++;
          if (!headingOtherWhere) headingOtherWhere = `${where}:${line}`;
        } else {
          headingReveal++;
        }
      }
    }
    // One entrance mechanism passes: the shared .reveal rule (load +
    // one scroll reveal per section, V2-1150), a single distinct
    // pattern, or a single heading entrance. A second mechanism
    // WARNS: another hide-then-show pattern beside the shared
    // .reveal rule, a non-.reveal heading entrance beside it, or
    // two patterns / two heading entrances with no shared rule.
    const secondMechanism = (hasRevealLoad && (offenders.length >= 1 || headingOther >= 1))
      || (!hasRevealLoad && (offenders.length + headingOther + headingReveal >= 2));
    if (secondMechanism) {
      const firstWhere = offenders[0] ? offenders[0].where : (headingOtherWhere || where);
      const lines = [...offenders.map((o) => o.where.split(':').pop()), ...(headingOtherWhere ? [headingOtherWhere.split(':').pop()] : [])].join(', ');
      add('WARN', 'V2-161', firstWhere, `Section fading on scroll: a second entrance mechanism${lines ? ` (lines ${lines})` : ''} — one load entrance plus one scroll reveal per section (V2-1150); a second entrance mechanism, a staggered reveal set, or a heading that fades is still a section fading.`);
    }
  }
  // Part T + Part U mechanical checks (V2-1123–V2-1137). The five
  // dashboard checks run only on dashboard-marked files (the words
  // "dashboard" or "kpi" in the file) — a landing page is not a
  // dashboard and its nav, tables and fetches are judged by the
  // other rules. The ten motion checks run on every file.
  const isDashboard = /dashboard|kpi/i.test(scriptless);
  // V2-1123 — dashboard numbers fetched from localhost / an
  // unreachable host, or shown as "—" placeholders. The fetch signal
  // reads RAW text (script blocks are where fetches live) and needs
  // an actual fetch/XHR call on the same line as localhost or
  // 127.0.0.1 — a bare localhost string in dead config (the v6
  // dashboardWebhookUrl) is not a call and does not fire. The
  // placeholder signal reads the static HTML: a kpi/stat/metric
  // element whose whole content is a dash.
  if (isDashboard) {
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      if (/(fetch\s*\(|XMLHttpRequest|axios\.(get|post)|navigator\.sendBeacon\s*\()/.test(l)
        && /(localhost|127\.0\.0\.1)/.test(l))
        add('FAIL', 'V2-1123', `${where}:${i + 1}`, 'Dashboard numbers fetched from localhost or an unreachable host — render the numbers into the HTML itself; a same-origin data file the page re-reads is fine.');
    }
    for (const m of scriptless.matchAll(/<[^>]*\bclass\s*=\s*"[^"]*\b(kpi|stat|metric)[^"]*"[^>]*>\s*(—|--|–)\s*</gi)) {
      add('FAIL', 'V2-1123', `${where}:${lineOf(scriptless, m.index)}`, 'Dashboard number shown as a "—" placeholder until JavaScript runs — render the number into the HTML itself, or show a real error state.');
    }
  }
  // V2-1124 — a missed, late or no-show state in grey (no red/amber
  // signal). Reads parsed CSS: a rule whose selector names a
  // missed/late/no-show status and whose colour/background is a grey
  // or muted tone — a named grey, a greyscale or near-greyscale hex,
  // or an rgba() value, resolved through one level of var(--token)
  // against the file's own :root block (dashboards keep their colours
  // in tokens). Red, amber and the one green never fire.
  if (isDashboard) {
    const rootVars = new Map();
    for (const rule of cssRules) {
      if (rule.selector.trim() !== ':root') continue;
      for (const d of rule.declarations) {
        if (d.prop.startsWith('--')) rootVars.set(d.prop, valueWithoutStrings(d.value));
      }
    }
    const resolveColor = (v) => {
      let out = valueWithoutStrings(v);
      const m = out.match(/var\(\s*(--[\w-]+)\s*\)/);
      if (m && rootVars.has(m[1])) out = out.replace(m[0], rootVars.get(m[1]));
      return out;
    };
    const isGrey = (v) => {
      const s = resolveColor(v).toLowerCase();
      if (/grey|gray|silver|gainsboro/.test(s)) return true;
      const greyish = (r, g, b) => {
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        return mx - mn <= 32 && mx >= 60 && mx <= 240; // muted mid-tone, not black/white
      };
      const hex = s.match(/#([0-9a-f]{6}|[0-9a-f]{3})\b/);
      if (hex) {
        let h = hex[1];
        if (h.length === 3) h = h.split('').map((c) => c + c).join('');
        return greyish(parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16));
      }
      const rgba = s.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
      if (rgba) return greyish(+rgba[1], +rgba[2], +rgba[3]);
      return false;
    };
    const STATUS_SEL = /\b(missed|no[-_]?show|late)\b/i;
    for (const rule of cssRules) {
      if (!STATUS_SEL.test(rule.selector || '')) continue;
      for (const d of rule.declarations) {
        if (!/(^|-)color$/.test(d.prop) && !/(^|-)background(-color)?$/.test(d.prop)) continue;
        if (isGrey(d.value))
          cssAdd('FAIL', 'V2-1124', d.line, 'Missed, late or no-show state in grey — red or amber; a missed visit is an absence that needs action now, and grey hides it.');
      }
    }
  }
  // V2-1125 — workflow-health numbers with no source label. A section
  // (or a block carrying the workflow-health marker) whose text has a
  // number and no source label ("demo display value", "demo value",
  // "sample", "illustrative", "not measured", "source:") fires once.
  // A block nested inside an already-flagged section is not flagged
  // twice.
  if (isDashboard) {
    const SOURCE_LABEL = /demo display value|demo value|sample|illustrative|not measured|source\s*:/i;
    const flagged1125 = []; // [start, end] spans already reported
    const checkHealthBlock = (start, len, body) => {
      const text = body.replace(/<[^>]+>/g, ' ');
      if (!/\d/.test(text) || SOURCE_LABEL.test(text)) return;
      if (flagged1125.some(([s, e]) => start >= s && start < e)) return;
      flagged1125.push([start, start + len]);
      add('FAIL', 'V2-1125', `${where}:${lineOf(scriptless, start)}`, 'Workflow-health numbers shown with no source — label them demo display values or omit them; never present them as measured.');
    };
    for (const m of scriptless.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/gi)) {
      if (/workflow[-_ ]?health/i.test(m[0])) checkHealthBlock(m.index, m[0].length, m[1]);
    }
    for (const m of scriptless.matchAll(/<([a-z][\w-]*)\b[^>]*\b(?:class|id)\s*=\s*"[^"]*workflow[-_]?health[^"]*"[^>]*>([\s\S]{0,2000}?)<\/\1>/gi)) {
      checkHealthBlock(m.index, m[0].length, m[2]);
    }
  }
  // V2-1126 — a pipeline or revenue figure from an unpinned per-lead
  // formula. Two signals, both dashboard-only. (a) A displayed
  // pipeline dollar figure: in V2's dashboard mode pipeline is never
  // a recorded field (the generator strips it), so any pipeline
  // figure on the page is derived. (b) A revenue figure derived in
  // page script: a variable named pipeline/revenue assigned from a
  // count multiplied by a bare per-lead number or a perLead-named
  // value. A figure computed from a named data field (booked ×
  // data.consultValue — the brief-pinned consult value) is recorded,
  // not derived, and does not fire. A hardcoded invented figure with
  // no derivation trace still needs the agent's eye.
  if (isDashboard) {
    for (const n of hhas(/pipeline/i)) {
      const l = hlines[n - 1];
      if (/\$\s?[\d,]+/.test(l))
        add('FAIL', 'V2-1126', `${where}:${n}`, 'Pipeline figure displayed — pipeline is never a recorded field; a figure computed from a per-lead formula the brief did not pin must not be shown.');
    }
    for (const m of text.matchAll(/\b(?:const|let|var)\s+(pipeline|revenue)\w*\s*=\s*[^;\n]{0,120}/gi)) {
      const stmt = m[0];
      const hasCount = /(\bleads\b|\bbooked\b|\bshowed\b|\.length\b)/.test(stmt);
      const hasMultiplier = /(\*\s*\d{2,}|\*\s*(?:perLead|leadValue|unitPrice)\b|\b(?:perLead|leadValue|unitPrice)\b\s*\*)/.test(stmt);
      const hasNamedField = /\.consultValue\b|\bdata\./.test(stmt);
      if (hasCount && hasMultiplier && !hasNamedField)
        add('FAIL', 'V2-1126', `${where}:${lineOf(text, m.index)}`, 'Revenue figure derived in page script from a per-lead multiplier — do not display a figure computed from a per-lead formula the brief did not pin.');
    }
  }
  // V2-1127 — a dashboard nav item that lands nowhere. Dashboard-only:
  // every <a href="#id"> inside a <nav> needs an id="id" somewhere
  // in the page. A bare href="#" (back to top) is not a section link
  // and is skipped. Scrollspy presence is agent-checked: the script
  // can prove the target exists, not that the nav highlights it.
  if (isDashboard) {
    const ids = new Set([...scriptless.matchAll(/\bid\s*=\s*"([^"]+)"/gi)].map((m) => m[1]));
    const navSpans = [...scriptless.matchAll(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi)].map((m) => [m.index, m.index + m[0].length]);
    const inNav = (i) => navSpans.some(([s, e]) => i >= s && i < e);
    for (const a of scriptless.matchAll(/<a\b[^>]*\bhref\s*=\s*"#([^"]+)"[^>]*>/gi)) {
      if (!a[1] || ids.has(a[1]) || !inNav(a.index)) continue;
      add('FAIL', 'V2-1127', `${where}:${lineOf(scriptless, a.index)}`, `Dashboard nav item "#${a[1]}" lands nowhere — every nav item needs a section it lands on, with scroll and scrollspy.`);
    }
  }
  // V2-1184 — Miller's law: the primary nav is an ungrouped set of more
  // than seven items. Only the first <nav> is checked (the primary nav);
  // a footer sitemap comes later and is not the choice set. Grouped navs
  // (nested <ul>/<ol> lists) are exempt, and so is a breadcrumb nav.
  // Other ungrouped sets (filters, radio groups) are agent-checked.
  {
    const navMatch = scriptless.match(/<nav\b([^>]*)>([\s\S]*?)<\/nav>/i);
    if (navMatch && !/breadcrumb/i.test(navMatch[1])) {
      const navHtml = navMatch[2];
      const hasGroups = /<(ul|ol)\b/i.test(navHtml);
      const linkCount = [...navHtml.matchAll(/<a\b[^>]*>/gi)].length;
      if (!hasGroups && linkCount > 7)
        add('WARN', 'V2-1184', `${where}:${lineOf(scriptless, navMatch.index)}`, `Primary nav has ${linkCount} ungrouped links — Miller's law: keep any ungrouped set to seven or fewer, or chunk it into named groups.`);
    }
  }
  // V2-1128 — animation from scale(0). Reads parsed CSS, keyframe
  // steps included (a step comes back as a rule with keyframes set).
  // Uniform scale(0) / scale(0, 0) always fires. Single-axis
  // scaleX(0) / scaleY(0) fires except on chart-drawing selectors
  // (fill, bar, progress, meter, chart, donut, track, gauge) — a
  // bar or fill drawing from zero is content motion, blessed by
  // V2-161, not a pop.
  {
    const DRAW_SEL = /fill|bar|progress|meter|chart|donut|track|gauge/i;
    for (const rule of cssRules) {
      const sel = rule.selector || '';
      for (const d of rule.declarations) {
        if (!/(^|-)transform$/.test(d.prop)) continue;
        const v = valueWithoutStrings(d.value);
        if (/scale\(\s*0(\.0+)?\s*(,|\))/.test(v))
          cssAdd('FAIL', 'V2-1128', d.line, 'Animation from scale(0) — start at scale(0.9–0.97) with opacity: 0, never from an invisible point.');
        else if (/scale[XY]\(\s*0(\.0+)?\s*\)/.test(v) && !DRAW_SEL.test(sel))
          cssAdd('FAIL', 'V2-1128', d.line, 'Animation from scaleX(0) or scaleY(0) — start at 0.9–0.97 with opacity: 0. Chart bars, fills and progress bars drawing from zero are exempt.');
      }
    }
  }
  // V2-1129 — keyframes on a rapidly-triggered element (toast, toggle,
  // switch). A rule whose selector names one and whose animation
  // declaration is a keyframes animation (not a transition) fires.
  // The keyframes name itself is not checked — a toast that only
  // transitions is fine.
  {
    const FAST_SEL = /\b(toast|toggle|switch)\b/i;
    for (const rule of cssRules) {
      if (!FAST_SEL.test(rule.selector || '')) continue;
      for (const d of rule.declarations) {
        if ((/(^|-)animation$/.test(d.prop) || /(^|-)animation-name$/.test(d.prop)) && d.value.trim() && !/^\s*none\s*$/i.test(d.value))
          cssAdd('FAIL', 'V2-1129', d.line, 'Keyframes on a rapidly-triggered element (toast, toggle, switch) — use a transition; keyframes restart from the beginning when the element fires again.');
      }
    }
  }
  // V2-1130 — hover motion outside the hover media gate. A :hover rule
  // that moves (transform, transition or animation) and is NOT inside
  // @media (hover: hover) and (pointer: fine) fires. An instant
  // opacity or colour change is a state, not motion, and does not
  // fire — the clean fixture's button:hover { opacity: .92 } passes.
  for (const rule of cssRules) {
    if (!/:hover/.test(rule.selector || '')) continue;
    const gated = rule.media && /hover\s*:\s*hover/.test(rule.media) && /pointer\s*:\s*fine/.test(rule.media);
    if (gated) continue;
    for (const d of rule.declarations) {
      if (/(^|-)transform$/.test(d.prop) || /(^|-)transition$/.test(d.prop) || /(^|-)animation$/.test(d.prop))
        cssAdd('FAIL', 'V2-1130', d.line, 'Hover motion outside the hover media gate — wrap it in @media (hover: hover) and (pointer: fine), or it sticks on touch devices.');
    }
  }
  // V2-1131 — button :active feedback off the token. Only fires when a
  // :active rule EXISTS and its values are wrong: a plain scale() that
  // is not 0.95–0.99 (the token is 0.97), or a duration in the rule
  // outside 100–160ms (first time value). A squash (scaleX/scaleY,
  // V2-955) is not a plain scale() and is not judged here; a button
  // with no :active rule at all is agent-checked, not flagged —
  // absence alone would fail every page that never presses.
  for (const rule of cssRules) {
    if (!/:active/.test(rule.selector || '')) continue;
    for (const d of rule.declarations) {
      const v = valueWithoutStrings(d.value);
      if (/(^|-)transform$/.test(d.prop)) {
        const sm = v.match(/scale\(\s*([\d.]+)\s*(?:,|\))/);
        if (sm) {
          const n = parseFloat(sm[1]);
          if (n < 0.95 || n > 0.99)
            cssAdd('FAIL', 'V2-1131', d.line, `Button :active scale is ${sm[1]}, not 0.97 — press to scale(0.97) over 100–160ms.`);
        }
      }
      if (/(^|-)transition$/.test(d.prop) || /(^|-)animation$/.test(d.prop)
        || /(^|-)transition-duration$/.test(d.prop) || /(^|-)animation-duration$/.test(d.prop)) {
        TIME_RE.lastIndex = 0;
        const m = TIME_RE.exec(v);
        if (m) {
          const s = toSeconds(parseFloat(m[1]), m[2]);
          if (s < 0.1 || s > 0.16)
            cssAdd('FAIL', 'V2-1131', d.line, `Button :active duration is ${m[1]}${m[2]}, not 100–160ms — press to scale(0.97) over 100–160ms.`);
        }
      }
    }
  }
  // V2-1132 — animation on a keyboard action or a 100+/day action.
  // Mechanical signal only: a keyframes animation on a keyboard
  // element (kbd, .key, .kbd, .shortcut, [data-hotkey]). Which actions
  // are done 100+ times a day is judgment — the agent decides that,
  // the script only catches the keyboard case.
  {
    const KEY_SEL = /\b(kbd|key|shortcut)\b/i;
    for (const rule of cssRules) {
      const sel = rule.selector || '';
      if (!KEY_SEL.test(sel) && !/\[data-hotkey/i.test(sel)) continue;
      for (const d of rule.declarations) {
        if ((/(^|-)animation$/.test(d.prop) || /(^|-)animation-name$/.test(d.prop)) && d.value.trim() && !/^\s*none\s*$/i.test(d.value))
          cssAdd('FAIL', 'V2-1132', d.line, 'Keyframes animation on a keyboard action — never animate a keypress or shortcut; frequent actions appear instantly.');
      }
    }
  }
  // V2-1133 — a swipe or sheet dismissed by a distance threshold, not
  // velocity. Reads RAW script blocks (the check needs the JS): a block
  // that mentions swipe/dismiss, handles a pointer/touch end, compares
  // a distance against a pixel number, and never mentions velocity
  // anywhere in the same block fires once. A block that computes or
  // reads velocity does not fire.
  for (const m of text.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    const js = m[1];
    if (!/(swipe|dismiss)/i.test(js)) continue;
    if (!/(pointerup|touchend|mouseup)/i.test(js)) continue;
    if (/velocity|getVelocity|deltaTime|\bvx\b/i.test(js)) continue;
    if (/(Math\.abs\s*\(\s*[a-zA-Z_$][\w$]*\s*\)|\b(?:deltaX|deltaY|dx|dy|distance)\b)\s*>\s*\d+/.test(js))
      add('FAIL', 'V2-1133', `${where}:${lineOf(text, m.index)}`, 'Swipe dismissed by a distance threshold — dismiss by velocity (over about 0.11), not distance; a slow long drag stays, a fast short flick goes.');
  }
  // V2-1134 — one entrance per container: a parent entrance plus a
  // child stagger. Reads the element tree (a minimal tag stack, the
  // same regex scanning the other HTML checks use): an element with an
  // entrance class (reveal, settle, fade-up, scroll-reveal,
  // animate-in) that contains a descendant with a stagger class
  // fires once per file. A load entrance whose children only carry
  // delays (transition-delay, nth-child) is not a stagger and does
  // not fire — the dashboard's KPI cascade works that way.
  {
    const ENTRANCE = /\b(reveal|settle|fade-up|scroll-reveal|animate-in)\b/;
    const STAGGER = /\bstagger/i;
    const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
    const stack = []; // { tag, entrance }
    let fired1134 = false;
    for (const m of scriptless.matchAll(/<(\/?)([a-zA-Z][\w-]*)\b([^>]*)>/g)) {
      const closing = m[1] === '/';
      const tag = m[2].toLowerCase();
      const attrs = m[3] || '';
      if (closing) {
        while (stack.length && stack[stack.length - 1].tag !== tag) stack.pop();
        stack.pop();
        continue;
      }
      const cls = (attrs.match(/\bclass\s*=\s*"([^"]*)"/i) || [])[1] || '';
      if (!fired1134 && STAGGER.test(cls) && stack.some((el) => el.entrance)) {
        add('FAIL', 'V2-1134', `${where}:${lineOf(scriptless, m.index)}`, 'Parent entrance plus child stagger — one entrance per container: the parent enters or the children stagger, never both.');
        fired1134 = true;
      }
      if (!VOID.has(tag) && !/\/\s*$/.test(attrs)) {
        stack.push({ tag, entrance: ENTRANCE.test(cls) });
      }
    }
  }
  // V2-1135 — a data table or list with no empty state. Page-level,
  // one finding: if the file renders a data table (<table) or a data
  // list container (class list/leads/rows/items/entries) and nowhere
  // in the page is an empty-state affordance — the words "no results",
  // "no leads", "nothing here", "nothing yet", "0 results", an
  // .empty-state element or a data-empty marker — it fires. The other
  // three worst-case trials (long names, huge counts, one-letter
  // names) are agent-checked.
  {
    const hasData = /<table\b|class\s*=\s*"[^"]*\b(list|leads|rows|items|entries)\b[^"]*"/i.test(scriptless);
    const hasEmpty = /empty-state|data-empty|no (results|leads|items|bookings|appointments|entries)|nothing (here|yet|found)|0 results|no .* yet/i.test(scriptless);
    if (hasData && !hasEmpty)
      add('FAIL', 'V2-1135', where, 'Data table or list with no empty state — try the worst case before shipping: an empty list gets an empty state ("No leads yet"), not a blank table.');
  }
  // V2-1136 — mobile input zoom / zoom forbidden. Two signals: (a) a
  // viewport meta that forbids zoom (user-scalable=no or
  // maximum-scale=1 or less); (b) an input, textarea or select whose
  // font-size is under 16px (iOS zooms the page on focus). A font:
  // inherit on inputs is not a size and does not fire.
  for (const m of scriptless.matchAll(/<meta\b[^>]*\bname\s*=\s*["']viewport["'][^>]*>/gi)) {
    const content = (m[0].match(/\bcontent\s*=\s*["']([^"']*)["']/i) || [])[1] || '';
    if (/user-scalable\s*=\s*no/i.test(content) || /maximum-scale\s*=\s*(0|1)(\.\d+)?\b/i.test(content))
      add('FAIL', 'V2-1136', `${where}:${lineOf(scriptless, m.index)}`, 'Viewport forbids zoom (user-scalable=no or maximum-scale=1) — never forbid zoom; inputs at 16px or more stop the focus zoom instead.');
  }
  for (const rule of cssRules) {
    const sel = rule.selector || '';
    if (!/(^|[\s>+~,])(input|textarea|select)(?![\w-])/.test(sel)) continue;
    for (const d of rule.declarations) {
      if (/(^|-)font-size$/.test(d.prop)) {
        const fm = valueWithoutStrings(d.value).match(/([\d.]+)px/);
        if (fm && parseFloat(fm[1]) < 16)
          cssAdd('FAIL', 'V2-1136', d.line, `Input font-size is ${fm[1]}px — inputs at 16px or more, or iOS zooms the page on focus.`);
      }
    }
  }
  // V2-1137 — ease-in on entry / easing-token drift. Two signals.
  // (a) ease-in (never ease-in-out) in a transition/animation timing
  // function or shorthand, except on exit/leave/close/out selectors
  // — exits keep the ease-in V2-959 and V2-972 pin. (b) One of the
  // three easing tokens defined with a value other than the pinned
  // cubic-bezier (whitespace-insensitive compare).
  {
    const EASE_TOKENS = {
      '--ease-out': 'cubic-bezier(0.23,1,0.32,1)',
      '--ease-in-out': 'cubic-bezier(0.77,0,0.175,1)',
      '--ease-drawer': 'cubic-bezier(0.32,0.72,0,1)',
    };
    const EXIT_SEL = /(^|[\s.#[:"-])(exit|leave|leaving|close|closing|dismiss|out)(?![\w-])/i;
    for (const rule of cssRules) {
      const sel = rule.selector || '';
      const isExit = EXIT_SEL.test(sel);
      for (const d of rule.declarations) {
        const v = valueWithoutStrings(d.value);
        if (!isExit && ((/(^|-)transition-timing-function$/.test(d.prop) || /(^|-)animation-timing-function$/.test(d.prop)
          || /(^|-)transition$/.test(d.prop) || /(^|-)animation$/.test(d.prop))
          && /ease-in(?![-\w])/.test(v)))
          cssAdd('FAIL', 'V2-1137', d.line, 'Ease-in on entering or state-change motion — use the pinned ease-out token; exits keep the ease-in V2-959 and V2-972 pin.');
        if (d.prop in EASE_TOKENS) {
          const norm = v.replace(/\s+/g, '');
          if (norm !== EASE_TOKENS[d.prop])
            cssAdd('FAIL', 'V2-1137', d.line, `${d.prop} is ${v.trim()}, not the pinned ${EASE_TOKENS[d.prop]} — easing tokens are exact.`);
        }
      }
    }
  }
  // V2-1138 — no :focus-visible on a page with interactive elements.
  // Floor 26a: every interactive element has :focus-visible,
  // appearing instantly. Fires once per file when the page has a link,
  // button, input, select, textarea or tabindex and the CSS never
  // mentions :focus-visible. The NovaTrend page proved the gap: it
  // scored 98/100 with no focus ring anywhere (GAP-7, §31).
  {
    const hasInteractive = /<(a\b[^>]*href|button\b|input\b|select\b|textarea\b|[^>]*\btabindex\s*=)/i.test(scriptless);
    const hasFocusVisible = /:focus-visible/.test(text);
    if (hasInteractive && !hasFocusVisible)
      add('FAIL', 'V2-1138', where, 'Interactive elements with no :focus-visible style — keyboard users get no focus ring. Add :focus-visible (Floor 26a).');
  }
  // V2-1139 — no overflow-x: clip on html/body. Floor 34:
  // overflow-x: clip on both html and body, never hidden, never
  // 100vw. Fires once per file when the CSS never puts overflow-x:
  // clip on an html/body rule. A page with no CSS at all does not
  // fire — there is no layout to clip.
  {
    let hasClip = false;
    for (const rule of cssRules) {
      const sel = rule.selector || '';
      if (!/(^|,)\s*(html|body)\b/.test(sel)) continue;
      for (const d of rule.declarations) {
        if (/^overflow-x$/.test(d.prop) && /^\s*clip\s*$/.test(valueWithoutStrings(d.value))) hasClip = true;
      }
    }
    if (cssRules.length > 0 && !hasClip)
      add('FAIL', 'V2-1139', where, 'No overflow-x: clip on html/body — add it (Floor 34); never hidden, never 100vw.');
  }
  // V2-1140 — mobile nav hidden with no hamburger replacement. A
  // CSS rule inside a max-width media query that sets display: none
  // on a nav, while the page has no hamburger / menu-toggle button
  // and no button with aria-expanded, fires once. The NovaTrend page
  // shipped with nav display: none under 720px and nothing replacing
  // it (GAP-6, §31).
  {
    let hidesNav = false;
    for (const rule of cssRules) {
      if (!rule.media || !/max-width/i.test(rule.media)) continue;
      if (!/\bnav\b/.test(rule.selector || '')) continue;
      for (const d of rule.declarations) {
        if (/^display$/.test(d.prop) && /^\s*none\s*$/.test(valueWithoutStrings(d.value))) hidesNav = true;
      }
    }
    const hasMenuButton = /class\s*=\s*"[^"]*\b(hamburger|menu-toggle|nav-toggle)\b[^"]*"/i.test(scriptless)
      || /<button\b[^>]*\baria-expanded\s*=/i.test(scriptless);
    if (hidesNav && !hasMenuButton)
      add('FAIL', 'V2-1140', where, 'Navigation hidden on mobile with no hamburger or menu replacement — every page keeps a working nav under 720px.');
  }
  // V2-1141 — store product card without a real image, name or price.
  // One finding per bad .product-card: no <img> with a non-empty src,
  // a bracketed placeholder in the card text, or no price element
  // carrying a digit. Real product data only — a card is never a
  // bracketed instruction (GAP-2, §31).
  for (const m of scriptless.matchAll(/<article\b[^>]*\bclass\s*=\s*"[^"]*\bproduct-card\b[^"]*"[^>]*>([\s\S]*?)<\/article>/gi)) {
    const card = m[1];
    const line = lineOf(scriptless, m.index);
    const img = card.match(/<img\b[^>]*>/i);
    const src = img ? (img[0].match(/\bsrc\s*=\s*["']([^"']*)["']/i) || [])[1] : null;
    const cardText = card.replace(/<[^>]+>/g, ' ');
    const priceEl = card.match(/class\s*=\s*"[^"]*\bprice\b[^"]*"[^>]*>([\s\S]*?)<\//i);
    const priceText = priceEl ? priceEl[1].replace(/<[^>]+>/g, '') : '';
    if (!img || src === null || src.trim() === '')
      add('FAIL', 'V2-1141', `${where}:${line}`, 'Product card with no real image — every product renders its own photo (src), never a missing or empty image.');
    else if (/\[/.test(cardText))
      add('FAIL', 'V2-1141', `${where}:${line}`, 'Product card carrying a bracketed placeholder — product names and prices come from the products file, never from bracketed instructions.');
    else if (!priceEl || !/\d/.test(priceText))
      add('FAIL', 'V2-1141', `${where}:${line}`, 'Product card with no price — every product shows its real price from the products file.');
  }
  // V2-1142 — countdown with no live timer. A countdown element
  // (class or id containing "countdown") must carry a data-ends date
  // and the page script must tick it (setInterval / rAF + Date).
  // A static "00:00:00" or a bare banner with no timer fires once.
  {
    const hasCountdown = /class\s*=\s*"[^"]*\bcountdown\b[^"]*"|id\s*=\s*"[^"]*\bcountdown\b[^"]*"/i.test(scriptless);
    if (hasCountdown) {
      const hasEnds = /data-ends\s*=/i.test(scriptless);
      const js = [...text.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((x) => x[1]).join('\n');
      const hasTimer = /(setInterval|requestAnimationFrame)/.test(js) && /(new Date|Date\.parse|Date\.now)/.test(js);
      if (!hasEnds || !hasTimer)
        add('FAIL', 'V2-1142', where, 'Countdown with no live timer — a flash-sale countdown must count to a real end date (data-ends + a ticking script), never a static display.');
    }
  }
  // V2-1146 — repo-default font fallback (§32). Two signals. (a) The
  // generator's own fingerprint of a silent default: the words "repo
  // default" anywhere in the page (the old generator wrote them into
  // a CSS comment when a vibe entry pinned no font). (b) A font token
  // naming Anton or Inter on a V2-generated vibe page (landing/store
  // — "Generated by V2 (v2 generate)" without --dashboard): no vibe
  // entry pins either face, so on generated vibe output either name
  // is the silent default. Dashboard output is exempt from (b): its
  // font tokens are the theme's own, verbatim from the theme file,
  // and a theme may deliberately pin its own fonts.
  {
    if (/repo default/i.test(text)) {
      add('FAIL', 'V2-1146', where, 'Repo-default font fallback — a font fell back to the Anton/Inter repo defaults; pin the vibe entry\'s own display + body fonts instead.');
    } else if (/Generated by V2 \(v2 generate\)[^\n]*vibe-map entry/.test(text) && !/Generated by V2 \(v2 generate --dashboard\)/.test(text)) {
      let flagged = false;
      for (const rule of cssRules) {
        if (flagged) break;
        for (const d of rule.declarations) {
          if (!/^(font-family|--font-(display|body))$/.test(d.prop)) continue;
          const m = valueWithoutStrings(d.value).match(/\b(Anton|Inter)\b/);
          if (m) {
            add('FAIL', 'V2-1146', `${where}:${d.line || 1}`, `Repo-default font in the output — ${d.prop} names ${m[1]}, which no vibe entry pins; the page fell back to the repo default.`);
            flagged = true;
            break;
          }
        }
      }
    }
  }
  // V2-1155 — placeholder or empty image source (§32). One finding
  // per bad image, capped at five, plus one per bracketed placeholder
  // in visible text (outside product cards — those are V2-1141's
  // job). An <img> with a missing/empty src, a src from a placeholder
  // service, or bracketed text naming an image/photo/placeholder
  // where a supplied asset should be, fails. A supplied image is
  // never replaced by a placeholder.
  {
    const PLACEHOLDER_SRC = /(placehold\.co|placehold\.it|via\.placeholder\.com|picsum\.photos|loremflickr|dummyimage\.com|placeholder\.com)/i;
    // Images inside a product card are V2-1141's job, not this
    // rule's — skip them so one bad card is one finding, not two.
    const cardSpans = [...scriptless.matchAll(/<article\b[^>]*\bclass\s*=\s*"[^"]*\bproduct-card\b[^"]*"[^>]*>[\s\S]*?<\/article>/gi)]
      .map((m) => [m.index, m.index + m[0].length]);
    const inCard = (i) => cardSpans.some(([s, e]) => i >= s && i < e);
    let count1155 = 0;
    for (const m of scriptless.matchAll(/<img\b[^>]*>/gi)) {
      if (inCard(m.index)) continue;
      const tag = m[0];
      const src = tag.match(/\bsrc\s*=\s*["']([^"']*)["']/i);
      if (!src || src[1].trim() === '' || PLACEHOLDER_SRC.test(src[1])) {
        if (count1155 < 5)
          add('FAIL', 'V2-1155', `${where}:${lineOf(scriptless, m.index)}`, !src || src[1].trim() === '' ? 'Image with a missing or empty src — a supplied image is never an empty slot.' : `Image from a placeholder service (${src[1]}) — use the supplied image, never a placeholder.`);
        count1155++;
      }
    }
    const withoutCards = scriptless.replace(/<article\b[^>]*\bclass\s*=\s*"[^"]*\bproduct-card\b[^"]*"[^>]*>[\s\S]*?<\/article>/gi, ' ');
    const visibleText = withoutCards.replace(/<[^>]+>/g, ' ');
    for (const m of visibleText.matchAll(/\[[^\]\n]{0,80}?\b(image|photo|placeholder|picture|logo)\b[^\]\n]{0,80}?\]/gi)) {
      // A bracket that names the remedy ("add --products ...") is a
      // named omission (V2-1156), not a silent placeholder — skip it.
      if (/--\w+/.test(m[0])) continue;
      if (count1155 >= 5) break;
      add('FAIL', 'V2-1155', where, `Bracketed placeholder in the page ("${m[0].trim()}") — a supplied image is never replaced by a placeholder; use the real asset or name the omission.`);
      count1155++;
    }
  }
  // V2-1158 + V2-1159 — reference precedence (§32). When the output
  // names a reference ("Reference: <id>" in the generator comment),
  // the id must exist in the registry (V2-1159) and the page's :root
  // tokens must be the reference's recorded tokens (V2-1158):
  // palette hexes (landing/store only — on a dashboard the theme
  // tokens are verbatim, so the palette is a named gap, not a
  // failure) and font families (every mode — the dashboard merges
  // the reference fonts into its :root after the theme's own). A
  // reference that records no palette/fonts has nothing to verify
  // on that axis — the check skips it. One finding per axis. When
  // the registry cannot be read at all, the check skips quietly —
  // the generator owns that failure.
  {
    const refMatch = text.match(/Reference:\s*([a-z0-9-]+)/);
    if (refMatch) {
      const refId = refMatch[1];
      let registry = null;
      try {
        registry = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'staging', 'references', 'index.json'), 'utf8'));
      } catch { /* Registry unreadable — skip; the generator owns it. */ }
      if (registry) {
        const refs = registry.references || [];
        const ref = refs.find((r) => r.id === refId);
        if (!ref) {
          add('FAIL', 'V2-1159', where, `Output names reference "${refId}", but the registry does not know it — use a known reference id (${refs.map((r) => r.id).join(', ') || 'none recorded'}) or record the reference first.`);
        } else {
          const isDashboard = /Generated by V2 \(v2 generate --dashboard\)/.test(text);
          const rootVars = new Map();
          for (const rule of cssRules) {
            if (rule.selector.trim() !== ':root') continue;
            for (const d of rule.declarations) {
              // Raw values here, NOT valueWithoutStrings: the font
              // families live inside quotes ('Urbanist'), and
              // stripping strings would leave only the fallback.
              if (d.prop.startsWith('--')) rootVars.set(d.prop, d.value);
            }
          }
          const normHex = (v) => {
            const m = String(v || '').match(/#([0-9a-f]{6}|[0-9a-f]{3})\b/i);
            if (!m) return null;
            let h = m[1];
            if (h.length === 3) h = h.split('').map((c) => c + c).join('');
            return `#${h.toUpperCase()}`;
          };
          const famOf = (v) => {
            const m = String(v || '').match(/['"]?([^'",;]+)['"]?/);
            return m ? m[1].trim() : null;
          };
          if (ref.palette && !isDashboard) {
            const want = { '--color-dominant': ref.palette.dominant.hex, '--color-secondary': ref.palette.secondary.hex, '--color-accent': ref.palette.accent.hex };
            for (const [prop, hex] of Object.entries(want)) {
              const got = normHex(rootVars.get(prop));
              if (got !== normHex(hex))
                add('FAIL', 'V2-1158', where, `Reference "${refId}" leads the palette, but ${prop} is ${got || 'unset'} — the reference records ${normHex(hex)}.`);
            }
          }
          if (ref.fonts) {
            const want = { '--font-display': ref.fonts.display, '--font-body': ref.fonts.body };
            for (const [prop, font] of Object.entries(want)) {
              const wantFam = font.replace(/\s+\d+$/, '').trim();
              const got = famOf(rootVars.get(prop));
              if (got !== wantFam)
                add('FAIL', 'V2-1158', where, `Reference "${refId}" leads the fonts, but ${prop} is ${got || 'unset'} — the reference records ${wantFam}.`);
            }
          }
        }
      }
    }
  }
  // V2-1162 — industry patterns (§33). When the output names its
  // industry patterns ("Patterns: <industry> — ..." in the generator
  // comment), the industry must exist in the index and every pattern
  // id named must exist too (industries + unassigned). A build that
  // names an unknown industry or an unknown pattern id fails — the
  // generate owns that failure, but the check catches a hand-edited
  // or stale page. The no-industry line ("no industry entry matches
  // this vibe") names no ids and passes. When the index cannot be
  // read at all, the check skips quietly — the generator owns it.
  {
    const patMatch = text.match(/Patterns:\s*([a-z0-9-]+)\s*[—-]/);
    if (patMatch && !/no industry entry matches/.test(text)) {
      const indId = patMatch[1];
      let index = null;
      try {
        index = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'staging', 'references', 'industry-patterns.json'), 'utf8'));
        // §36 (V2-1180): the checker reads the same merged index
        // the generator uses — main file overlaid with the
        // supplements file, so supp- ids are known ids too.
        index = mergeSupplements(index);
      } catch { /* Index unreadable — skip; the generator owns it. */ }
      if (index) {
        const industries = index.industries || [];
        const industry = industries.find((i) => i.id === indId);
        if (!industry) {
          add('FAIL', 'V2-1162', where, `Output names industry "${indId}", but the pattern index does not know it — use a known industry (${industries.map((i) => i.id).join(', ') || 'none recorded'}) or record the industry first.`);
        } else {
          const known = new Set();
          for (const ind of industries) {
            for (const part of ['landing', 'hero', 'navigation', 'footer', 'cta']) {
              const p = ind.patterns && ind.patterns[part];
              if (p && p.id) known.add(p.id);
            }
          }
          for (const u of index.unassigned || []) if (u.id) known.add(u.id);
          const named = [...text.matchAll(/(?:pat|supp)-[a-z0-9-]+/g)].map((m) => m[0]);
          for (const id of [...new Set(named)]) {
            if (!known.has(id)) {
              add('FAIL', 'V2-1162', where, `Output names pattern "${id}", but the pattern index does not know it — use a recorded pattern id or record the pattern first.`);
            }
          }
        }
      }
    }
  }
  // V2-1170 / V2-1171 / V2-1172 — applied patterns must be true (§34).
  // The Patterns line claims which patterns are applied ("<id> →
  // <variant>"); the page proves it with data-pattern markers on the
  // part's own element (body for landing, the hero section, header,
  // footer, CTA section), and an applied variant carries no copied
  // example data from the recorded design. A build that claims an
  // application it did not render, renders a pattern from another
  // industry, or ships the recorded example prices/stats/copy fails
  // — the generator owns these, but the check catches a hand-edited
  // or stale page. When the index cannot be read, V2-1171 skips
  // quietly (the generator owns it); V2-1170 and V2-1172 need no index.
  {
    const patMatch = text.match(/Patterns:\s*([a-z0-9-]+)\s*[—-]/);
    if (patMatch && !/no industry entry matches/.test(text)) {
      const indId = patMatch[1];
      // The applied set: "<part> <id> → <variant>" segments.
      // §41: the id group is any slug, not only the pattern-library
      // prefixes — a reference layout claims its part the same way
      // ("landing <ref-id> → <variant>"), and the → anchor keeps
      // the "none recorded" segments from matching.
      const claimed = new Map();
      for (const m of text.matchAll(/\b(landing|hero|navigation|footer|cta)\s+([a-z0-9-]+)\s*→\s*([a-z-]+)/g)) {
        claimed.set(m[1], { id: m[2], variant: m[3] });
      }
      // The rendered markers, per element. Each part's element carries
      // data-pattern="<id>"; the variant rides on the part's own
      // attribute (data-landing / data-hero / data-nav / data-footer /
      // data-cta) on the same tag.
      const rendered = new Map();
      const tagAttr = (tag, attr) => { const m = tag.match(new RegExp(`${attr}\\s*=\\s*"([^"]+)"`)); return m ? m[1] : null; };
      const scanTag = (re, part, variantAttr) => {
        const m = text.match(re);
        if (!m) return;
        const id = tagAttr(m[0], 'data-pattern');
        const variant = tagAttr(m[0], variantAttr);
        if (id && variant) rendered.set(part, { id, variant });
      };
      scanTag(/<body\b[^>]*>/i, 'landing', 'data-landing');
      scanTag(/<section\b[^>]*\bclass\s*=\s*"[^"]*\bhero\b[^"]*"[^>]*>/i, 'hero', 'data-hero');
      scanTag(/<header\b[^>]*>/i, 'navigation', 'data-nav');
      // The page footer is the LAST <footer> in the document — a
      // testimonial <blockquote> carries a <footer> citation first,
      // and that is not the page footer.
      const footerTags = [...text.matchAll(/<footer\b[^>]*>/gi)].map((m) => m[0]);
      const footerTag = footerTags.find((t) => tagAttr(t, 'data-pattern')) || footerTags[footerTags.length - 1] || null;
      if (footerTag) {
        const id = tagAttr(footerTag, 'data-pattern');
        const variant = tagAttr(footerTag, 'data-footer');
        if (id && variant) rendered.set('footer', { id, variant });
      }
      scanTag(/<section\b[^>]*\bclass\s*=\s*"[^"]*\bcta\b[^"]*"[^>]*>/i, 'cta', 'data-cta');
      // V2-1170 — the line's applied set and the page's markers agree.
      for (const [part, c] of claimed) {
        const r = rendered.get(part);
        if (!r) {
          add('FAIL', 'V2-1170', where, `Patterns line claims ${part} applies "${c.id}" as "${c.variant}", but the page carries no ${part} marker — render the pattern or stop claiming it.`);
        } else if (r.id !== c.id || r.variant !== c.variant) {
          add('FAIL', 'V2-1170', where, `Patterns line claims ${part} applies "${c.id}" as "${c.variant}", but the page marks ${part} as "${r.id}" / "${r.variant}" — the line and the page disagree.`);
        }
      }
      for (const [part, r] of rendered) {
        if (!claimed.has(part)) {
          add('FAIL', 'V2-1170', where, `Page marks ${part} as pattern "${r.id}" ("${r.variant}"), but the Patterns line does not claim it — name what the page renders.`);
        }
      }
      // V2-1171 — every rendered pattern belongs to the named industry.
      // §41: a rendered marker whose id is the named reference's id
      // is a reference layout, not a borrowed industry pattern —
      // it is skipped here (its application is checked by V2-1158).
      const refMatch = text.match(/Reference:\s*([a-z0-9-]+)/);
      const refId = refMatch ? refMatch[1] : null;
      let index = null;
      try {
        index = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'staging', 'references', 'industry-patterns.json'), 'utf8'));
        // §36 (V2-1180): the merged index, as above — a rendered
        // supp- pattern belongs to its industry the same way.
        index = mergeSupplements(index);
      } catch { /* Index unreadable — skip; the generator owns it. */ }
      const industry = index ? (index.industries || []).find((i) => i.id === indId) : null;
      if (industry) {
        const own = new Set();
        for (const part of ['landing', 'hero', 'navigation', 'footer', 'cta']) {
          const p = industry.patterns && industry.patterns[part];
          if (p && p.id) own.add(p.id);
        }
        for (const [part, r] of rendered) {
          if (r.id === refId) continue;
          if (!own.has(r.id)) {
            add('FAIL', 'V2-1171', where, `Page renders ${part} pattern "${r.id}", but industry "${indId}" does not record it — a part never borrows another industry's pattern silently.`);
          }
        }
      }
      // V2-1172 — no copied example data from the recorded designs.
      // Checked inside the variant's own section only, so a real
      // price elsewhere on the page (a $24 product) never trips it.
      const sectionText = (cls) => {
        const m = scriptless.match(new RegExp(`<section\\b[^>]*\\bclass\\s*=\\s*"[^"]*\\b${cls}\\b[^"]*"[^>]*>([\\s\\S]*?)<\\/section>`, 'i'));
        return m ? m[1].replace(/<[^>]+>/g, ' ') : '';
      };
      const EXAMPLE_DATA = {
        'pricing-offer': { scope: 'cta', values: ['$24', '$39', '$149'] },
        'progress-card': { scope: 'cta', values: ['17% Completed'] },
        'terminal-hero': { scope: 'cta', values: ['$200 free credit'] },
        'approval-modal': { scope: 'cta', values: ['300 USDC', '$12,260.10', '+4.90%'] },
        modal: { scope: 'cta', values: ['Your session is live!'] },
        'banner-cards': { scope: 'cta', values: ['Build the Perfect Card', 'THE FUTURE OF CARD ISSUING, TODAY'] },
        'app-banner': { scope: 'cta', values: ['Dont Just Listen'] },
        'duo-cards': { scope: 'cta', values: ['Meditation without the mysticism'] },
        'full-bleed-frame': { scope: 'landing-panel', values: ['Meet Stacker'] },
        /* §36 (V2-1172): the new variants' recorded example data.
         * Footer variants carry no blocklist entry — the checker
         * scopes by <section>, and a footer is not one (§34 left
         * them unguarded the same way; their templates use
         * placeholders only). */
        'product-hero': { scope: 'landing-panel', values: ['MORE PROTEIN ICED MATCHA', 'Born to Create', 'Pre-orders are launching soon'] },
        'framed-photo-hero': { scope: 'landing-panel', values: ['FIND YOUR PROGRAM', 'MUSCLE BUILDING PROGRAM'] },
        'phone-hero': { scope: 'landing-panel', values: ['Cut your screen time. In one scan.', 'Your journeys, beautifully told'] },
        'image-card': { scope: 'cta', values: ["Live the Paris you've only seen on screen."] },
        'newsletter-signup': { scope: 'cta', values: ["VICTORIA'S PLOTTING SHED", 'Fall in love laughing.'] },
        'photo-phones': { scope: 'hero', values: ['Share your moments', 'Plan your trips', 'Find destinations'] },
        wireframe: { scope: 'hero', values: ["Professors shape the future. We're building alongside them."] },
        photo: { scope: 'hero', values: ['We craft films that stay with people.'] },
      };
      for (const [part, r] of rendered) {
        const banned = EXAMPLE_DATA[r.variant];
        if (!banned) continue;
        const scopeText = sectionText(banned.scope);
        for (const s of banned.values) {
          if (scopeText.includes(s)) {
            add('FAIL', 'V2-1172', where, `Applied ${part} variant "${r.variant}" copies the recorded design's example data ("${s}") — structure only; use the page's own copy.`);
          }
        }
      }
    }
  }
  // V2-072 — 100vw widths
  for (const n of has(/100vw/))
    add('FAIL', 'V2-072', `${where}:${n}`, '"100vw" makes the page scroll sideways — use width: 100% instead.');
  // V2-074 — hero sized in vh
  for (const n of has(/(min-height|height)\s*:\s*(9\d|100)vh/i))
    add('WARN', 'V2-074', `${where}:${n}`, 'Hero sized in vh — switch to dvh or svh, and keep the hero content visible at 1280x800.');
  // V2-006 — CSS blur passed off as glass
  for (const rule of cssRules) {
    for (const d of rule.declarations) {
      if (/(^|-)backdrop-filter$/.test(d.prop) && /blur/i.test(valueWithoutStrings(d.value)))
        cssAdd('WARN', 'V2-006', d.line, 'CSS blur is not real liquid glass. Real glass needs refraction and distortion, edge highlights, and chromatic edges.');
    }
  }
  // V2-111 / V2-112 — emoji in UI chrome, sparkle for AI
  for (const n of hhas(EMOJI_RE)) {
    const l = hlines[n - 1];
    if (/✨/.test(l)) add('FAIL', 'V2-112', `${where}:${n}`, 'Sparkle emoji marking something AI — never use it for that.');
    else add('FAIL', 'V2-111', `${where}:${n}`, 'An emoji doing an icon\'s job — UI chrome allows zero emoji.');
  }
  // V2-109 — pill badge above the headline
  for (const n of hhas(/✨\s*Introducing|Introducing\s+\w+\s+\d/i))
    add('FAIL', 'V2-109', `${where}:${n}`, 'Pill badge above the headline ("Introducing X 2.0") — take it out.');
  // V2-141 — hype words
  for (const w of HYPE) {
    const re = new RegExp(`\\b${w}\\b`, 'i');
    for (const n of hhas(re))
      add('FAIL', 'V2-141', `${where}:${n}`, `Hype word "${w}" — say what the thing does instead.`);
  }
  // V2-142 — made-up stats
  for (const n of hhas(/\$\d{2,},\d{3}|Trusted by [\d,]+\+|99\.9%|\d+× faster|\[X\]/))
    add('FAIL', 'V2-142', `${where}:${n}`, 'A stat that looks made up — use the real number, a text slot, or nothing.');
  // V2-151 — "quietly trusted by"
  for (const n of hhas(/quietly trusted by/i))
    add('WARN', 'V2-151', `${where}:${n}`, '"quietly trusted by" — name who trusts it and show the source, or cut it.');
  // V2-156 — invisible characters (zero-width spaces, word joiners,
  // soft hyphens, BOM, other format characters). A keyboard never
  // types these, so one is enough to flag the line.
  for (const n of has(INVISIBLE_RE))
    add('FAIL', 'V2-156', `${where}:${n}`, 'Invisible character in the text — delete it. A keyboard never types one.');
  // V2-157 — curly quotes, ellipsis character, hard spaces.
  for (const n of hhas(CURLY_RE))
    add('WARN', 'V2-157', `${where}:${n}`, 'Curly quote, ellipsis character, or hard space — use straight quotes, three dots, normal spaces.');
  // V2-206 — rule-of-three triads ("fast, friendly, and reliable.").
  for (const n of hhas(TRIAD_RE))
    add('WARN', 'V2-206', `${where}:${n}`, 'Rule-of-three triad — two items or four; three is the model\'s default rhythm.');
  // V2-207 — staged reveals ("In summary", "Here's what I learned",
  // one-word question lines like "The result?").
  for (let i = 0; i < hlines.length; i++) {
    const a = hlines[i].replace(/<[^>]+>/g, '').trim();
    if (STAGED_RE.test(a) || REVEAL_RE.test(a))
      add('WARN', 'V2-207', `${where}:${i + 1}`, 'Staged reveal — state the point directly; answer inline.');
  }
  // V2-208 — hashtag walls (5+ tags on one line) and engagement bait
  // in page copy. Emoji bullets are already covered by V2-111.
  for (let i = 0; i < hlines.length; i++) {
    const a = hlines[i].replace(/<[^>]+>/g, '');
    const tags = (a.match(/#[\w-]+/g) || []).length;
    const bait = ENGAGE.find((p) => a.toLowerCase().includes(p));
    if (tags >= 5)
      add('WARN', 'V2-208', `${where}:${i + 1}`, 'Hashtag wall — cut the tags; say what the page does.');
    else if (bait)
      add('WARN', 'V2-208', `${where}:${i + 1}`, `Engagement bait ("${bait}") — cut it; say what the page does.`);
  }
  // V2-158 / V2-159 — page-level voice checks. They run on the visible
  // text only (tags stripped, scripts blanked), and only when the file
  // has enough prose to judge, so CSS and code files skip them.
  {
    const visible = scriptless.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const sentences = visible.match(/[^.!?\n]+[.!?]+/g) || [];
    const lens = sentences.map((s) => s.trim().split(/\s+/).length).filter((n) => n > 2);
    if (lens.length >= 4) {
      const mean = lens.reduce((a, b) => a + b, 0) / lens.length;
      const sd = Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / lens.length);
      const cv = mean ? sd / mean : 0;
      if (cv < 0.35)
        add('WARN', 'V2-158', where, `Sentence lengths near-uniform (variation ${cv.toFixed(2)} across ${lens.length} sentences) — break one sentence in half; let another run long.`);
    }
    const words = visible ? visible.split(/\s+/).length : 0;
    if (words >= 25) {
      const contractions = (visible.match(/\b\w+'(?:s|t|re|ve|ll|d|m)\b/gi) || []).length;
      const persons = (visible.match(/\b(i|me|my|mine|we|us|our|you|your)\b/gi) || []).length;
      if (contractions === 0 && persons === 0)
        add('WARN', 'V2-159', where, 'No contractions and no first or second person in the copy — write like you talk, or write down why the brief pins a formal register.');
    }
  }
  // V2-201 — middle-dot meta strings
  for (const n of hhas(/·/))
    add('FAIL', 'V2-201', `${where}:${n}`, 'Meta string joined with middle dots (A · B · C) — use line breaks, columns, or hairlines instead.');
  // V2-108 — arrows glued to link/button text, repeated
  const arrowMatches = scriptless.match(/<(a|button)[^>]*>[^<]*→/g) || [];
  if (arrowMatches.length >= 3)
    add('WARN', 'V2-108', where, `Arrows on ${arrowMatches.length} buttons or links — write a verb for the label instead, and keep at most one arrow as a designed detail.`);
  // V2-144 — trailing period on a button label
  for (const n of hhas(/<button[^>]*>[^<]*\.\s*<\/button>/))
    add('WARN', 'V2-144', `${where}:${n}`, 'Button label ends with a period — short strings take no period.');
  // V2-044 — one italic word inside a heading
  for (const n of hhas(/<h[12][^>]*>[^<]*(<(em|i)>)[\s\S]*?<\/(em|i)>[^<]*<\/h[12]>/))
    add('FAIL', 'V2-044', `${where}:${n}`, 'One italic word in an otherwise roman heading — set the whole heading one way.');
  // V2-047 — uppercase + wide tracking
  for (const n of has(/text-transform\s*:\s*uppercase/i)) {
    const l = lines[n - 1];
    const m = l.match(/letter-spacing\s*:\s*([\d.]+)em/);
    if (m && parseFloat(m[1]) > 0.03)
      add('FAIL', 'V2-047', `${where}:${n}`, 'Uppercase labels with wide tracking — use the body face, a step smaller, sentence case, no tracking.');
  }
  // V2-200 — eyebrow line directly above a heading
  for (let i = 0; i < hlines.length - 1; i++) {
    const a = hlines[i].trim().replace(/<[^>]+>/g, '').trim();
    const b = hlines[i + 1];
    if (/^[A-Z][A-Z0-9 '&-]{2,40}$/.test(a) && /<h[12]\b/.test(b))
      add('FAIL', 'V2-200', `${where}:${i + 1}`, `Eyebrow line above a heading ("${a}") — open the section another way.`);
  }
  // V2-070 — spacing off the 4px scale (Tailwind arbitrary values)
  for (const n of has(/-\[(1[13579]|2[13579]|3[13579])px\]/))
    add('WARN', 'V2-070', `${where}:${n}`, 'Spacing value off the 4px scale — stick to the scale.');
  // V2-070 (extended §31, GAP-7) — raw CSS padding/margin/gap px
  // lengths off the 4px scale (14px, 10px — the landing template's
  // own literals, sloplint REFLEX 24b). 0 is on the scale; 1px is a
  // hairline, not spacing, and does not fire. One finding per
  // declaration line, same granularity as the other CSS checks.
  for (const rule of cssRules) {
    for (const d of rule.declarations) {
      if (!/^(padding|margin|gap)(-|$)/.test(d.prop)) continue;
      for (const m of valueWithoutStrings(d.value).matchAll(/(\d+)px/g)) {
        const n = parseInt(m[1], 10);
        if (n > 1 && n % 4 !== 0)
          cssAdd('WARN', 'V2-070', d.line, `Spacing value ${n}px off the 4px scale — stick to the scale.`);
      }
    }
  }
  // V2-054 — body text under 16px
  for (const n of has(/(body|p)\s*\{[^}]*font-size\s*:\s*(1[0-5]|[0-9])px/))
    add('WARN', 'V2-054', `${where}:${n}`, 'Body text under 16px — set body text to 16px, line height 1.5 to 1.65.');
  // V2-052 — monospace as costume (mono on non-code selectors)
  let monoCostume = 0; let monoLine = null;
  for (const n of has(/font-family\s*:[^;]*monospace/i)) {
    const ctx = lines.slice(Math.max(0, n - 3), n).join(' ');
    if (!/(code|pre|kbd|samp)/i.test(ctx)) { monoCostume++; monoLine = monoLine || n; }
  }
  if (monoCostume >= 2)
    add('WARN', 'V2-052', `${where}:${monoLine}`, 'Monospace dressed up on non-code text — set labels in the body face, a step smaller.');
  // V2-300 — code breadcrumbs (mono-font breadcrumb trail with slashes)
  if (/breadcrumb/i.test(scriptless) && /monospace|font-mono/i.test(scriptless)) {
    const n = first(hhas(/breadcrumb/i));
    const near = hlines.slice(Math.max(0, (n || 1) - 1), (n || 1) + 6).join(' ');
    if (/\w+\s*\/\s*\w+\s*\//.test(near))
      add('FAIL', 'V2-300', `${where}:${n}`, 'Code breadcrumbs, a mono-font path with slashes — set breadcrumbs in the body face, sentence case, as navigation.');
  }
  // V2-013 / V2-027 — colour literals outside the token block (:root).
  // Same gate as before: CSS files, or pages with a <style> block.
  // The token block is a rule whose selector is exactly :root; a
  // hex inside a comment, a string or page copy no longer counts.
  if (/\.(css|scss)$/.test(where) || /<style[\s>]/.test(text)) {
    let hexOutside = 0;
    for (const rule of cssRules) {
      if (rule.selector.trim() === ':root') continue;
      for (const d of rule.declarations) {
        const v = valueWithoutStrings(d.value);
        if (/#000000|#000\b|#ffffff|#fff\b/i.test(v))
          cssAdd('FAIL', 'V2-013', d.line, 'Pure #000 or #fff used as a colour outside the token block — tint it toward the anchor hue.');
        hexOutside += (v.match(/#[0-9a-fA-F]{3,8}\b/g) || []).length;
      }
    }
    if (hexOutside > 0)
      add('FAIL', 'V2-027', where, `${hexOutside} colour literal(s) outside the token block — move them into the tokens.`);
  }
  // Tailwind class strings (.jsx/.tsx/.vue/.astro): the gradient and
  // glow checks also read class="..." / className="..." attributes.
  // One finding per attribute. A purple gradient needs both a
  // gradient direction utility and a purple stop (or an arbitrary
  // gradient value holding a purple colour). A glow needs an
  // arbitrary shadow value with a colour and 20px or more of blur,
  // or a large shadow size (xl/2xl, blur 25px/50px) paired with a
  // purple shadow colour.
  if (/\.(jsx|tsx|vue|astro)$/i.test(where)) {
    const TW_GRAD_DIR = /^(bg-)?(gradient-to|linear-to)-[a-z]+$|^(bg-)?linear-\d+$/;
    const TW_PURPLE_STOP = /^(from|via|to)-(violet|purple|indigo|lavender)(-\d+)?(\/[^/\s]+)?$/;
    const TW_PURPLE_HEX = /^(from|via|to)-\[#(?:7c3aed|8b5cf6|6366f1|a855f7|9333ea|6d28d9|4f46e5)\]/i;
    const TW_PURPLE_SHADOW = /^shadow-(violet|purple|indigo|lavender)(-\d+)?(\/[^/\s]+)?$/;
    for (const { tokens, line } of extractClassAttrs(text)) {
      const hasGradDir = tokens.some((t) => TW_GRAD_DIR.test(t));
      const hasPurpleStop = tokens.some((t) => TW_PURPLE_STOP.test(t) || TW_PURPLE_HEX.test(t));
      const hasArbGradient = tokens.some((t) => /gradient\s*\(/i.test(t) && PURPLE.test(t));
      if ((hasGradDir && hasPurpleStop) || hasArbGradient)
        add('FAIL', 'V2-010', `${where}:${line}`, 'Purple or blue gradient, gradient text included. Pick one solid anchor hue instead.');
      let glow = tokens.some((t) => /^shadow-(xl|2xl)$/.test(t))
        && tokens.some((t) => TW_PURPLE_SHADOW.test(t));
      if (!glow) {
        for (const t of tokens) {
          if (!/^(shadow|drop-shadow)-\[/.test(t)) continue;
          const v = t.replace(/_/g, ' ');
          if (!/rgba?\(/i.test(v) && !/#[0-9a-f]{3,8}\b/i.test(v)) continue;
          const px = [...v.matchAll(/(\d+(?:\.\d+)?)px/g)].map((m) => parseFloat(m[1]));
          if (px.length && Math.max(...px) >= 20) { glow = true; break; }
        }
      }
      if (glow)
        add('FAIL', 'V2-012', `${where}:${line}`, 'Coloured glow shadow with blur of 20px or more. Build depth with lightness steps and offset shadows instead.');
    }
  }
  // V2-192 — @font-face without font-display: swap
  for (const m of text.matchAll(/@font-face\s*\{[^}]*\}/gi)) {
    if (!/font-display\s*:/i.test(m[0]))
      add('WARN', 'V2-192', `${where}:${lineOf(text, m.index)}`, '@font-face with no font-display: swap — add font-display: swap.');
  }
  // V2-194 — no <title> or empty title
  const titleMatch = scriptless.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim())
    add('FAIL', 'V2-194', where, 'No <title> or an empty title — add one descriptive title.');
  // V2-195 — no meta description
  if (!/<meta[^>]+name\s*=\s*["']description["']/i.test(scriptless))
    add('WARN', 'V2-195', where, 'No meta description — add one description under 160 characters.');
  // V2-196 — no OG tags (og:title, og:image)
  if (!/<meta[^>]+property\s*=\s*["']og:title["']/i.test(scriptless))
    add('WARN', 'V2-196', where, 'No og:title tag — add Open Graph tags (og:title, og:image).');
  if (!/<meta[^>]+property\s*=\s*["']og:image["']/i.test(scriptless))
    add('WARN', 'V2-196', where, 'No og:image tag — add Open Graph tags (og:title, og:image).');
  // V2-197 — zero or more than one <h1>
  const h1Count = (scriptless.match(/<h1[\s>]/gi) || []).length;
  if (h1Count === 0)
    add('WARN', 'V2-197', where, 'No <h1> on the page — add exactly one h1.');
  else if (h1Count > 1)
    add('WARN', 'V2-197', where, `${h1Count} <h1> elements on the page — keep exactly one h1.`);
  // V2-681 — form input without a label
  const labelFors = new Set([...scriptless.matchAll(/<label[^>]*\bfor\s*=\s*"([^"]+)"/gi)].map((m) => m[1]));
  const labelSpans = [...scriptless.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/gi)]
    .map((m) => [m.index, m.index + m[0].length]);
  for (const m of scriptless.matchAll(/<input\b[^>]*>/gi)) {
    const attrs = m[0];
    const type = (attrs.match(/\btype\s*=\s*"([^"]*)"/i) || [, 'text'])[1].toLowerCase();
    if (['hidden', 'submit', 'button', 'reset', 'image'].includes(type)) continue;
    const id = (attrs.match(/\bid\s*=\s*"([^"]+)"/i) || [])[1];
    const named = /aria-label\s*=|aria-labelledby\s*=|\btitle\s*=/.test(attrs)
      || (id && labelFors.has(id))
      || labelSpans.some(([s, e]) => m.index >= s && m.index < e);
    if (!named)
      add('FAIL', 'V2-681', `${where}:${lineOf(scriptless, m.index)}`, `Form input${id ? ` #${id}` : ''} has no label — add a <label> for it, or an aria-label.`);
  }
  // V2-1182 — Postel's law: a tel input whose pattern only allows bare
  // digits rejects the variants users actually type (+91 prefix, spaces,
  // brackets, dashes). The pattern is tested, not read: it fires only
  // when the plain 10-digit number matches and none of the variants do.
  // No pattern is fine (the browser + server accept the rest).
  for (const m of scriptless.matchAll(/<input\b[^>]*>/gi)) {
    const attrs = m[0];
    const type = (attrs.match(/\btype\s*=\s*"([^"]*)"/i) || [, 'text'])[1].toLowerCase();
    if (type !== 'tel') continue;
    const pattern = (attrs.match(/\bpattern\s*=\s*"([^"]*)"/i) || [])[1];
    if (!pattern) continue;
    let re;
    try { re = new RegExp(`^(?:${pattern})$`); } catch { continue; }
    const plain = '9876543210';
    const variants = ['+919876543210', '98765 43210', '98765-43210', '(022) 1234567'];
    if (re.test(plain) && !variants.some((v) => re.test(v)))
      add('WARN', 'V2-1182', `${where}:${lineOf(scriptless, m.index)}`, 'Tel input pattern only allows bare digits — Postel\'s law: accept the variants users type (+91 prefix, spaces, brackets, dashes), or drop the pattern.');
  }
  // V2-751 — button with no accessible name.
  for (const m of scriptless.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
    const attrs = m[1];
    const inner = m[2];
    const text = inner.replace(/<[^>]+>/g, '').trim();
    const imgAlt = /<img\b[^>]*\balt\s*=\s*"[^"]+"/i.test(inner);
    if (!text && !imgAlt && !/aria-label\s*=|aria-labelledby\s*=|\btitle\s*=/.test(attrs))
      add('FAIL', 'V2-751', `${where}:${lineOf(scriptless, m.index)}`, 'Button with no accessible name — give it visible text or an aria-label.');
  }
  // V2-752 — link with no text.
  for (const m of scriptless.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = m[1];
    const inner = m[2];
    const text = inner.replace(/<[^>]+>/g, '').trim();
    const imgAlt = /<img\b[^>]*\balt\s*=\s*"[^"]+"/i.test(inner);
    if (!text && !imgAlt && !/aria-label\s*=|aria-labelledby\s*=|\btitle\s*=/.test(attrs))
      add('FAIL', 'V2-752', `${where}:${lineOf(scriptless, m.index)}`, 'Link with no text — give it descriptive text or an aria-label.');
  }
  // Natural dimensions of an image file, for V2-1154. PNG: IHDR
  // width/height are big-endian uint32 at bytes 16/20. JPEG: scan
  // markers for a SOF0–SOF3 frame; height is 2 bytes at +5, width
  // 2 bytes at +7. GIF: little-endian uint16 at bytes 6/8. WebP
  // and anything else return null (not this check's job).
  function readImageDims(buf) {
    if (!buf || buf.length < 12) return null;
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47 && buf.length >= 24)
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    if (buf[0] === 0xFF && buf[1] === 0xD8) {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xFF) { i++; continue; }
        const marker = buf[i + 1];
        if (marker >= 0xC0 && marker <= 0xC3 && marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC)
          return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
        if (marker === 0xD8 || marker === 0xD9 || (marker >= 0xD0 && marker <= 0xD7)) { i += 2; continue; }
        const len = buf.readUInt16BE(i + 2);
        if (len < 2) break;
        i += 2 + len;
      }
      return null;
    }
    if ((buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46) && buf.length >= 10)
      return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
    return null;
  }
  // V2-191 — image file over 300KB (local files only)
  if (!/^https?:\/\//.test(where) && /\.(html?|htm)$/i.test(where)) {
    const base = dirname(where);
    const seen = new Set();
    for (const m of scriptless.matchAll(/<img\b[^>]*>/gi)) {
      const tag = m[0];
      const urls = [];
      const src = tag.match(/\bsrc\s*=\s*"([^"]+)"/i);
      if (src) urls.push(src[1]);
      const srcset = tag.match(/\bsrcset\s*=\s*"([^"]+)"/i);
      if (srcset) for (const part of srcset[1].split(',')) {
        const u = part.trim().split(/\s+/)[0];
        if (u) urls.push(u);
      }
      for (const u of urls) {
        if (!u || /^(https?:)?\/\/|^data:|^#/.test(u)) continue;
        const clean = u.split(/[?#]/)[0];
        if (!clean) continue;
        const full = resolve(base, clean);
        if (seen.has(full)) continue;
        seen.add(full);
        try {
          const size = statSync(full).size;
          if (size > 300 * 1024)
            add('WARN', 'V2-191', `${where}:${lineOf(scriptless, m.index)}`, `Image file over 300KB (${Math.round(size / 1024)}KB: ${clean}) — compress it or switch to a modern format.`);
        } catch { /* Missing file is not this rule's job. */ }
      }
    }
    // V2-1154 — image width/height distorts the file (§32, local
    // files only). An <img> whose width/height attributes' ratio
    // differs from the file's natural ratio by more than 2% is a
    // stretch: the old generator hardcoded 600×600 / 800×800 /
    // 600×400 on every product, featured and collection image. A
    // file the check cannot read (WebP, missing) is skipped.
    for (const m of scriptless.matchAll(/<img\b[^>]*>/gi)) {
      const tag = m[0];
      const w = tag.match(/\bwidth\s*=\s*"(\d+)"/i);
      const h = tag.match(/\bheight\s*=\s*"(\d+)"/i);
      if (!w || !h) continue;
      const src = tag.match(/\bsrc\s*=\s*"([^"]+)"/i);
      if (!src || /^(https?:)?\/\/|^data:|^#/.test(src[1])) continue;
      const clean = src[1].split(/[?#]/)[0];
      if (!clean) continue;
      try {
        const dims = readImageDims(readFileSync(resolve(base, clean)));
        if (!dims || !dims.width || !dims.height) continue;
        const attrRatio = +w[1] / +h[1];
        const naturalRatio = dims.width / dims.height;
        if (Math.abs(attrRatio - naturalRatio) / naturalRatio > 0.02)
          add('FAIL', 'V2-1154', `${where}:${lineOf(scriptless, m.index)}`, `Image stretched: ${clean} is ${dims.width}×${dims.height} but the tag says ${w[1]}×${h[1]} — use the file's natural width/height (or an aspect-ratio box) with object-fit.`);
      } catch { /* Missing/unreadable file is not this rule's job. */ }
    }
  }
}

/* ---------- local files ---------- */
const EXT = /\.(html|css|js|jsx|tsx|vue|astro)$/i;
function walk(path) {
  const out = [];
  if (!existsSync(path)) return out;
  const st = statSync(path);
  if (st.isFile()) return EXT.test(path) ? [path] : [];
  for (const e of readdirSync(path)) {
    if (['node_modules', '.git', 'dist', 'build', '.next'].includes(e)) continue;
    out.push(...walk(`${path}/${e}`));
  }
  return out;
}

/* ---------- URL mode ---------- */
async function fetchText(url) {
  try {
    const r = await fetch(url, { headers: { 'user-agent': 'V2-check/0.5.0' }, signal: AbortSignal.timeout(15000) });
    return { ok: r.ok, status: r.status, text: r.ok ? await r.text() : '' };
  } catch {
    try {
      const out = execSync(`curl -sS -L --max-time 15 -A "V2-check/0.4.0" ${JSON.stringify(url)}`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
      return { ok: true, status: 200, text: out };
    } catch {
      return { ok: false, status: 0, text: '' };
    }
  }
}

async function checkUrl(url) {
  const res = await fetchText(url);
  if (!res.ok || !res.text) {
    console.log(`V2 check v0.5.0 — ${url}`);
    console.log(`FAIL V2-LINK ${url}: could not fetch (status ${res.status || 'network error'}).`);
    console.log('Note: fetching a URL needs direct internet or a working proxy on this machine.');
    process.exit(2);
  }
  const html = res.text;
  // V2-193 — page weight over 2MB in URL mode (fetched HTML only;
  // full asset weight needs the agent — see scoring.md).
  const weight = Buffer.byteLength(html, 'utf8');
  if (weight > 2 * 1024 * 1024)
    add('WARN', 'V2-193', url, `Page weight over 2MB in URL mode (fetched HTML is ${(weight / 1024 / 1024).toFixed(2)}MB) — trim it down.`);
  // Link / image audit on the fetched page
  const hrefs = [...html.matchAll(/href\s*=\s*"([^"#]+)"/gi)].map((m) => m[1]);
  const srcs = [...html.matchAll(/<(?:img|script)[^>]+src\s*=\s*"([^"]+)"/gi)].map((m) => m[1]);
  // Preconnect / dns-prefetch hints are not links — their bare origins
  // (e.g. fonts.googleapis.com) 404 on a HEAD check and are false
  // positives. Skip them from the link audit.
  const hints = new Set([...html.matchAll(/<link\b[^>]*\brel\s*=\s*"(?:preconnect|dns-prefetch)"[^>]*\bhref\s*=\s*"([^"]+)"/gi)].map((m) => m[1]));
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
  let broken = 0;
  const targets = [...new Set([...hrefs, ...srcs])]
    .filter((u) => /^https?:\/\//.test(u) && !hints.has(u))
    .slice(0, 30);
  for (const u of targets) {
    try {
      const r = await fetch(u, { method: 'HEAD', signal: AbortSignal.timeout(5000) });
      if (!r.ok) { broken++; add('FAIL', 'V2-LINK', url, `Broken link: ${u} (HTTP ${r.status}).`); }
    } catch { broken++; add('FAIL', 'V2-LINK', url, `Unreachable link: ${u}.`); }
  }
  for (const tag of imgs) {
    if (!/alt\s*=/.test(tag)) add('FAIL', 'V2-678', url, 'Image with no alt text.');
    if (!/width\s*=/.test(tag) || !/height\s*=/.test(tag)) add('WARN', 'V2-187', url, 'Image with no explicit width and height (layout shift).');
  }
  checkText(html, url);
  if (broken === 0 && targets.length) console.log(`Links checked: ${targets.length}, broken: 0.`);
}

/* ---------- run ---------- */
const isUrl = /^https?:\/\//.test(target);
if (isUrl) {
  await checkUrl(target);
} else {
  const files = walk(target);
  if (!files.length) { console.log(`V2 check v0.5.0 — no checkable files under ${target}.`); process.exit(0); }
  for (const f of files) checkText(readFileSync(f, 'utf8'), f);
}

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

console.log(`\nV2 check v0.5.0 — ${target}`);
if (!findings.length) {
  console.log('No mechanical findings. The judgment rules (identity, taste, "does it feel generic") still need the agent plus references/detection-rules.md.');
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
  console.log('Mechanical score — agent checks (identity, taste, live-link hover, mobile 375px) can lower it further.');
}
if (reportPath) {
  try {
    writeFileSync(reportPath, buildReport(isUrl));
    console.log(`Report written: ${reportPath}`);
  } catch (e) {
    console.error(`Could not write report ${reportPath}: ${e.message}`);
  }
}
console.log('This script does not run the agent checks: identity (Part A), taste, live-link hover, mobile 375px, or the style-specific checks (Part M) unless a style is named. Scoring formula v1 is locked (Avinash, 2026-12-01) — see staging/references/scoring.md.');
process.exit(fails ? 1 : 0);

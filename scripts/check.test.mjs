#!/usr/bin/env node
/* V2 checker + theme-applier tests.
 * Zero dependencies, Node 18+. Run with: node --test scripts/check.test.mjs
 * (or node --test from the repo root).
 *
 * Seams under test (public interfaces only):
 * - scripts/check.mjs as a child process: its stdout and exit code.
 * - scripts/apply-theme.mjs as a child process: the files it writes.
 * - The --score / --report contract: --score prints "Score: N/100 — <Grade>";
 *   --report <file.md> writes a Markdown report containing "Score" and
 *   "Must fix"; exit code stays 1 on any FAIL.
 * - The URL test skips gracefully when offline: a network error must never
 *   fail the suite.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, appendFileSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCss, valueWithoutStrings } from './css-parse.mjs';
import { fingerprint, loadBaseline, saveBaseline, filterNew, resolveBaselinePath } from './baseline.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const checkScript = join(repoRoot, 'scripts', 'check.mjs');
const applyScript = join(repoRoot, 'scripts', 'apply-theme.mjs');
const v2Script = join(repoRoot, 'scripts', 'v2.mjs');
const deepScript = join(repoRoot, 'scripts', 'deep-scan.mjs');
const fixtures = join(repoRoot, 'staging', 'fixtures');
const slop = join(fixtures, 'slop.html');
const clean = join(fixtures, 'clean.html');
const noise = join(fixtures, 'script-noise.html');
const nested = join(fixtures, 'css-nested.html');

function runChecker(args) {
  return spawnSync(process.execPath, [checkScript, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

function runApplier(args) {
  return spawnSync(process.execPath, [applyScript, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

function runV2(args) {
  return spawnSync(process.execPath, [v2Script, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

function runDeep(args) {
  return spawnSync(process.execPath, [deepScript, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

function withTempDir(fn) {
  const dir = mkdtempSync(join(tmpdir(), 'v2-test-'));
  try {
    return fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe('checker: fixtures', () => {
  it('slop fixture yields FAILs including V2-010, V2-160 and V2-300 (exit 1)', () => {
    const r = runChecker([slop]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    for (const rule of ['V2-010', 'V2-160', 'V2-300']) {
      assert.match(r.stdout, new RegExp(`FAIL ${rule}\\b`), `expected FAIL ${rule} in output:\n${r.stdout}`);
    }
    assert.match(r.stdout, /FAIL/, 'expected at least one FAIL line');
  });

  it('clean fixture yields 0 findings (exit 0)', () => {
    const r = runChecker([clean]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.match(r.stdout, /0 FAIL, 0 WARN/, `expected "0 FAIL, 0 WARN" in output:\n${r.stdout}`);
  });

  it('script-noise fixture yields 0 findings (script contents do not trip text rules)', () => {
    const r = runChecker([noise]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.match(r.stdout, /0 FAIL, 0 WARN/, `expected "0 FAIL, 0 WARN" in output:\n${r.stdout}`);
  });

  it('duplicate id yields FAIL V2-1188 at the second occurrence (exit 1)', () => {
    withTempDir((dir) => {
      const file = join(dir, 'dup-id.html');
      writeFileSync(file, '<!DOCTYPE html>\n<html><head><title>T</title></head><body>\n<section id="book"><h1>T</h1></section>\n<section id="book"><h2>U</h2></section>\n</body></html>\n', 'utf8');
      const r = runChecker([file]);
      assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
      assert.match(r.stdout, /FAIL V2-1188\b/, `expected FAIL V2-1188 in output:\n${r.stdout}`);
      assert.match(r.stdout, /Duplicate id "book"/, `expected the duplicated id named in output:\n${r.stdout}`);
    });
  });
});

describe('checker: --score', () => {
  it('--score prints a number 0-100 and a grade; clean scores 100 (exit 0)', () => {
    const r = runChecker(['--score', clean]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    const m = r.stdout.match(/Score:\s*(\d{1,3})\/100\s*[—-]\s*(\S+)/);
    assert.ok(m, `expected "Score: N/100 — <Grade>" in output:\n${r.stdout}`);
    assert.equal(Number(m[1]), 100, 'clean fixture (0 findings) should score 100');
    assert.ok(m[2].length > 0, 'expected a grade word after the score');
  });

  it('--score on the slop fixture scores below 100 and exit code stays 1 on FAIL', () => {
    const r = runChecker(['--score', slop]);
    assert.equal(r.status, 1, `expected exit 1 on FAIL, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    const m = r.stdout.match(/Score:\s*(\d{1,3})\/100\s*[—-]\s*(\S+)/);
    assert.ok(m, `expected "Score: N/100 — <Grade>" in output:\n${r.stdout}`);
    const score = Number(m[1]);
    assert.ok(score >= 0 && score <= 100, `score out of range: ${score}`);
    assert.ok(score < 100, `slop fixture (23 FAIL) should score below 100, got ${score}`);
  });
});

describe('checker: --report', () => {
  it('--report writes a Markdown file containing "Score" and "Must fix"', () => {
    withTempDir((dir) => {
      const report = join(dir, 'report.md');
      const r = runChecker(['--report', report, slop]);
      assert.equal(r.status, 1, `expected exit 1 on FAIL, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
      assert.ok(existsSync(report), `expected report file to exist at ${report}`);
      const text = readFileSync(report, 'utf8');
      assert.match(text, /Score/, `expected "Score" in report:\n${text}`);
      assert.match(text, /Must fix/, `expected "Must fix" in report:\n${text}`);
    });
  });
});

describe('apply-theme', () => {
  it('writes tokens.css containing the theme accent token (liquid-glass) and a linked index.html', () => {
    withTempDir((dir) => {
      const out = join(dir, 'liquid-glass-starter');
      const r = runApplier(['liquid-glass', '--out', out]);
      assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
      const tokensPath = join(out, 'tokens.css');
      const indexPath = join(out, 'index.html');
      assert.ok(existsSync(tokensPath), `expected ${tokensPath} to exist`);
      assert.ok(existsSync(indexPath), `expected ${indexPath} to exist`);
      const tokens = readFileSync(tokensPath, 'utf8');
      assert.match(tokens, /--color-accent/, `expected accent token --color-accent in tokens.css:\n${tokens}`);
      assert.match(tokens, /Liquid Glass/, 'expected the theme name in the tokens.css comment');
      const html = readFileSync(indexPath, 'utf8');
      assert.match(html, /<link rel="stylesheet" href="tokens\.css">/, 'expected tokens.css linked in index.html');
      assert.match(html, /Hero:/, 'expected hero notes as HTML comments in index.html');
      assert.match(html, /references\/motion\.md/, 'expected the motion note (npm/CDN per references/motion.md) in index.html');
      assert.doesNotMatch(html, /gsap\.min\.js|lenis\.min\.js/, 'starter must not bundle motion libraries');
    });
  });

  it('exits 1 with a clear message for a missing slug and for a slug with no theme file', () => {
    const noSlug = runApplier([]);
    assert.equal(noSlug.status, 1, `expected exit 1, got ${noSlug.status}`);
    assert.match(noSlug.stderr + noSlug.stdout, /Missing theme slug/, 'expected a missing-slug message');

    const noTheme = runApplier(['no-such-theme']);
    assert.equal(noTheme.status, 1, `expected exit 1, got ${noTheme.status}`);
    assert.match(noTheme.stderr + noTheme.stdout, /No theme file found/, 'expected a no-theme-file message');
  });
});

describe('checker: URL mode', () => {
  it('fetches a live URL when online; skips gracefully when offline', async () => {
    let online = false;
    try {
      const res = await fetch('https://example.com/', { signal: AbortSignal.timeout(5000) });
      online = res.ok;
    } catch {
      online = false;
    }
    if (!online) {
      // Offline: do not fail the suite on network errors.
      assert.ok(true, 'offline — URL test skipped gracefully');
      return;
    }
    const r = runChecker(['https://example.com/']);
    assert.ok([0, 1, 2].includes(r.status), `unexpected exit code ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
  });
});

describe('css parser: nested rules, @media, comments', () => {
  it('parseCss finds a gradient in a nested @media rule and a glow in a nested rule, but not a gradient in a comment', () => {
    const src = `.card {
  /* background: linear-gradient(135deg, #7c3aed, #6366f1); */
  .badge { box-shadow: 0 0 48px rgba(124, 58, 237, 0.55); }
}
@media (min-width: 768px) {
  .card { &:hover { background: linear-gradient(135deg, violet, indigo); } }
}`;
    const { rules } = parseCss(src, 't.css');
    const allValues = rules.flatMap((r) => r.declarations.map((d) => d.value));
    // The comment gradient must not appear anywhere in the parsed output.
    assert.equal(allValues.filter((v) => /#7c3aed/.test(v)).length, 0, `comment gradient leaked into parsed values:\n${JSON.stringify(rules, null, 2)}`);
    // The nested glow is read with its resolved selector.
    const glow = rules.find((r) => r.selector === '.card .badge');
    assert.ok(glow, `expected a resolved ".card .badge" rule:\n${JSON.stringify(rules, null, 2)}`);
    assert.ok(glow.declarations.some((d) => d.prop === 'box-shadow' && /48px/.test(d.value)), 'expected the nested box-shadow declaration');
    // The @media gradient is read with its media query attached.
    const hover = rules.find((r) => r.selector === '.card:hover');
    assert.ok(hover, `expected a resolved ".card:hover" rule:\n${JSON.stringify(rules, null, 2)}`);
    assert.equal(hover.media, '(min-width: 768px)', 'expected the @media query on the hover rule');
    assert.ok(hover.declarations.some((d) => /gradient/.test(valueWithoutStrings(d.value))), 'expected the gradient declaration on the hover rule');
  });

  it('checker on css-nested.html fires V2-010 once and V2-012 once — the comment gradient does not fire', () => {
    const r = runChecker([nested]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    const grad = (r.stdout.match(/FAIL V2-010/g) || []).length;
    const glow = (r.stdout.match(/FAIL V2-012/g) || []).length;
    assert.equal(grad, 1, `expected exactly 1 FAIL V2-010 (comment gradient must not fire), got ${grad}:\n${r.stdout}`);
    assert.equal(glow, 1, `expected exactly 1 FAIL V2-012 (nested glow), got ${glow}:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 2 FAIL, 0 WARN/, `expected "Summary: 2 FAIL, 0 WARN":\n${r.stdout}`);
  });
});

describe('humanize: detection-panel signals (V2-156–V2-159, V2-206–V2-208)', () => {
  const humanize = (id) => join(fixtures, `humanize-${id}.html`);

  it('V2-156 fires once on a zero-width space — a FAIL, exit 1', () => {
    const r = runChecker([humanize(156)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-156/g) || []).length, 1, `expected exactly 1 FAIL V2-156:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-157 fires once on curly quotes', () => {
    const r = runChecker([humanize(157)]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-157/g) || []).length, 1, `expected exactly 1 WARN V2-157:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 1 WARN/, `expected "Summary: 0 FAIL, 1 WARN":\n${r.stdout}`);
  });

  it('V2-158 fires once on four same-length sentences', () => {
    const r = runChecker([humanize(158)]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-158/g) || []).length, 1, `expected exactly 1 WARN V2-158:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 1 WARN/, `expected "Summary: 0 FAIL, 1 WARN":\n${r.stdout}`);
  });

  it('V2-159 fires once on 25+ words with no contractions and no person', () => {
    const r = runChecker([humanize(159)]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-159/g) || []).length, 1, `expected exactly 1 WARN V2-159:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 1 WARN/, `expected "Summary: 0 FAIL, 1 WARN":\n${r.stdout}`);
  });

  it('V2-206 fires once on a sentence-final triad', () => {
    const r = runChecker([humanize(206)]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-206/g) || []).length, 1, `expected exactly 1 WARN V2-206:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 1 WARN/, `expected "Summary: 0 FAIL, 1 WARN":\n${r.stdout}`);
  });

  it('V2-207 fires once on an "In summary" line', () => {
    const r = runChecker([humanize(207)]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-207/g) || []).length, 1, `expected exactly 1 WARN V2-207:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 1 WARN/, `expected "Summary: 0 FAIL, 1 WARN":\n${r.stdout}`);
  });

  it('V2-208 fires once on a five-hashtag line', () => {
    const r = runChecker([humanize(208)]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-208/g) || []).length, 1, `expected exactly 1 WARN V2-208:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 1 WARN/, `expected "Summary: 0 FAIL, 1 WARN":\n${r.stdout}`);
  });
});

describe('ux-motion: mechanical checks (V2-959, V2-962)', () => {
  const motion = (id) => join(fixtures, `motion-${id}.html`);

  it('V2-959 fires once on a linear easing', () => {
    const r = runChecker([motion('linear')]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-959/g) || []).length, 1, `expected exactly 1 WARN V2-959:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 1 WARN/, `expected "Summary: 0 FAIL, 1 WARN":\n${r.stdout}`);
  });

  it('V2-962 fires once on an 800ms transition', () => {
    const r = runChecker([motion('slow')]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-962/g) || []).length, 1, `expected exactly 1 WARN V2-962:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 1 WARN/, `expected "Summary: 0 FAIL, 1 WARN":\n${r.stdout}`);
  });
});

describe('ux-laws: mechanical checks (V2-1182, V2-1184)', () => {
  it('V2-1184 fires once on a primary nav with nine flat links', () => {
    const r = runChecker([join(fixtures, 'miller-nav.html')]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-1184/g) || []).length, 1, `expected exactly 1 WARN V2-1184:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 1 WARN/, `expected "Summary: 0 FAIL, 1 WARN":\n${r.stdout}`);
  });

  it('V2-1184 stays silent on a grouped nav with nine links', () => {
    const r = runChecker([join(fixtures, 'miller-nav-grouped.html')]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-1184/g) || []).length, 0, `expected no WARN V2-1184:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 0 WARN/, `expected "Summary: 0 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1182 fires once on a tel input with a digits-only pattern', () => {
    const r = runChecker([join(fixtures, 'postel-tel.html')]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-1182/g) || []).length, 1, `expected exactly 1 WARN V2-1182:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 1 WARN/, `expected "Summary: 0 FAIL, 1 WARN":\n${r.stdout}`);
  });

  it('V2-1182 stays silent on a tel input with a permissive pattern', () => {
    const r = runChecker([join(fixtures, 'postel-tel-ok.html')]);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/WARN V2-1182/g) || []).length, 0, `expected no WARN V2-1182:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 0 FAIL, 0 WARN/, `expected "Summary: 0 FAIL, 0 WARN":\n${r.stdout}`);
  });
});

describe('dashboard truth + motion tokens (V2-1123–V2-1137)', () => {
  const dashboard = (id) => join(fixtures, `dashboard-${id}.html`);
  const motionNew = (id) => join(fixtures, `motion-${id}.html`);

  it('V2-1123 fires twice on a localhost fetch and a dash placeholder', () => {
    const r = runChecker([dashboard(1123)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1123/g) || []).length, 2, `expected exactly 2 FAIL V2-1123:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 2 FAIL, 0 WARN/, `expected "Summary: 2 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1124 fires once on a grey missed state and passes on red', () => {
    const r = runChecker([dashboard(1124)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1124/g) || []).length, 1, `expected exactly 1 FAIL V2-1124:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1125 fires once on unsourced workflow numbers and passes on labelled ones', () => {
    const r = runChecker([dashboard(1125)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1125/g) || []).length, 1, `expected exactly 1 FAIL V2-1125:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1126 fires twice on a pipeline figure and a script derivation', () => {
    const r = runChecker([dashboard(1126)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1126/g) || []).length, 2, `expected exactly 2 FAIL V2-1126:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 2 FAIL, 0 WARN/, `expected "Summary: 2 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1127 fires once on a nav item with no section', () => {
    const r = runChecker([dashboard(1127)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1127/g) || []).length, 1, `expected exactly 1 FAIL V2-1127:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1128 fires once on scale(0) and passes on scale(0.95)', () => {
    const r = runChecker([motionNew(1128)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1128/g) || []).length, 1, `expected exactly 1 FAIL V2-1128:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1129 fires once on keyframes on a toast and passes on a transition', () => {
    const r = runChecker([motionNew(1129)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1129/g) || []).length, 1, `expected exactly 1 FAIL V2-1129:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1130 fires once on un-gated hover motion and passes on gated motion', () => {
    const r = runChecker([motionNew(1130)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1130/g) || []).length, 1, `expected exactly 1 FAIL V2-1130:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1131 fires twice on a wrong active scale and duration', () => {
    const r = runChecker([motionNew(1131)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1131/g) || []).length, 2, `expected exactly 2 FAIL V2-1131:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 2 FAIL, 0 WARN/, `expected "Summary: 2 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1132 fires once on keyframes on a kbd element', () => {
    const r = runChecker([motionNew(1132)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1132/g) || []).length, 1, `expected exactly 1 FAIL V2-1132:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1133 fires once on a distance dismissal and passes on a velocity dismissal', () => {
    const r = runChecker([motionNew(1133)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1133/g) || []).length, 1, `expected exactly 1 FAIL V2-1133:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1134 fires once on a parent entrance plus a child stagger', () => {
    const r = runChecker([motionNew(1134)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1134/g) || []).length, 1, `expected exactly 1 FAIL V2-1134:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1135 fires once on a data table with no empty state', () => {
    const r = runChecker([motionNew(1135)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1135/g) || []).length, 1, `expected exactly 1 FAIL V2-1135:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1136 fires twice on a zoom-forbidding viewport and a small input', () => {
    const r = runChecker([motionNew(1136)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1136/g) || []).length, 2, `expected exactly 2 FAIL V2-1136:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 2 FAIL, 0 WARN/, `expected "Summary: 2 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1137 fires twice on ease-in and a drifted token, and passes on an exit', () => {
    const r = runChecker([motionNew(1137)]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1137/g) || []).length, 2, `expected exactly 2 FAIL V2-1137:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 2 FAIL, 0 WARN/, `expected "Summary: 2 FAIL, 0 WARN":\n${r.stdout}`);
  });
});

describe('store & landing truth (V2-1138–V2-1142)', () => {
  it('V2-1138 fires once on interactive elements with no :focus-visible', () => {
    const r = runChecker([join(fixtures, 'focus-1138.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1138/g) || []).length, 1, `expected exactly 1 FAIL V2-1138:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1139 fires once on CSS with no overflow-x: clip on html/body', () => {
    const r = runChecker([join(fixtures, 'clip-1139.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1139/g) || []).length, 1, `expected exactly 1 FAIL V2-1139:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1140 fires once on a nav hidden on mobile with no hamburger', () => {
    const r = runChecker([join(fixtures, 'store-1140.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1140/g) || []).length, 1, `expected exactly 1 FAIL V2-1140:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1141 fires once on a placeholder product card and passes on a real one', () => {
    const r = runChecker([join(fixtures, 'store-1141.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1141/g) || []).length, 1, `expected exactly 1 FAIL V2-1141:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('V2-1142 fires once on a countdown with no live timer', () => {
    const r = runChecker([join(fixtures, 'store-1142.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1142/g) || []).length, 1, `expected exactly 1 FAIL V2-1142:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 1 FAIL, 0 WARN/, `expected "Summary: 1 FAIL, 0 WARN":\n${r.stdout}`);
  });

  it('floor cap: a page failing V2-1138 cannot score "ship it"', () => {
    const r = runChecker(['--score', join(fixtures, 'focus-1138.html')]);
    const m = (r.stdout.match(/Score: (\d+)\/100 — (.+)/) || []);
    assert.equal(Number(m[1]), 89, `floor FAIL must cap the score at 89, got:\n${r.stdout}`);
    assert.doesNotMatch(m[2] || '', /ship it/);
  });
});

describe('vibe truth + asset fit + references first (V2-1146–V2-1159)', () => {
  // The font/reference fixtures carry a <style> block with no
  // overflow-x: clip, so V2-1139 fires alongside the rule under
  // test — assert the count of the target rule only, not the
  // summary. The image fixtures have no CSS at all, so their
  // summaries are exact.
  it('V2-1146 fires on the "repo default" marker', () => {
    const r = runChecker([join(fixtures, 'font-1146-default.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1146/g) || []).length, 1, `expected exactly 1 FAIL V2-1146:\n${r.stdout}`);
  });

  it('V2-1146 fires on an unquoted Inter token on a V2 vibe page', () => {
    const r = runChecker([join(fixtures, 'font-1146-inter.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1146/g) || []).length, 1, `expected exactly 1 FAIL V2-1146:\n${r.stdout}`);
    assert.match(r.stdout, /--font-body names Inter/);
  });

  it('V2-1154 fires on a stretched image and passes on natural dims', () => {
    const stretched = runChecker([join(fixtures, 'img-1154-stretch.html')]);
    assert.equal(stretched.status, 1, `expected exit 1, got ${stretched.status}. stdout:\n${stretched.stdout}`);
    assert.equal((stretched.stdout.match(/FAIL V2-1154/g) || []).length, 1, `expected exactly 1 FAIL V2-1154:\n${stretched.stdout}`);
    assert.match(stretched.stdout, /wide-2x1\.png is 2×1 but the tag says 600×600/);
    assert.match(stretched.stdout, /Summary: 1 FAIL/);
    const natural = runChecker([join(fixtures, 'img-1154-natural.html')]);
    assert.equal(natural.status, 0, `expected exit 0, got ${natural.status}. stdout:\n${natural.stdout}`);
    assert.doesNotMatch(natural.stdout, /FAIL V2-1154/);
    assert.match(natural.stdout, /Summary: 0 FAIL/);
  });

  it('V2-1155 fires three times on placeholder src, empty src and bracketed text — and never on a named omission', () => {
    const r = runChecker([join(fixtures, 'img-1155-placeholder.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1155/g) || []).length, 3, `expected exactly 3 FAIL V2-1155:\n${r.stdout}`);
    assert.match(r.stdout, /Summary: 3 FAIL/);
    const named = runChecker([join(fixtures, 'img-1155-named-omission.html')]);
    assert.equal(named.status, 0, `expected exit 0, got ${named.status}. stdout:\n${named.stdout}`);
    assert.doesNotMatch(named.stdout, /FAIL V2-1155/);
  });

  it('V2-1158 fires on reference tokens not applied, and passes when they are', () => {
    const wrong = runChecker([join(fixtures, 'ref-1158-wrong.html')]);
    assert.equal(wrong.status, 1, `expected exit 1, got ${wrong.status}. stdout:\n${wrong.stdout}`);
    assert.equal((wrong.stdout.match(/FAIL V2-1158/g) || []).length, 1, `expected exactly 1 FAIL V2-1158:\n${wrong.stdout}`);
    assert.match(wrong.stdout, /--color-dominant is #FFFFFF — the reference records #F7F7F7/);
    const right = runChecker([join(fixtures, 'ref-1158-right.html')]);
    assert.doesNotMatch(right.stdout, /FAIL V2-1158/);
    assert.doesNotMatch(right.stdout, /FAIL V2-1159/);
  });

  it('V2-1159 fires on a reference id the registry does not know', () => {
    const r = runChecker([join(fixtures, 'ref-1159-unknown.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1159/g) || []).length, 1, `expected exactly 1 FAIL V2-1159:\n${r.stdout}`);
    assert.match(r.stdout, /saas-dashboard-orange, matcha-brand-green, heritage-dairy-cream, finance-dashboard-mono, studio-showcase-orange, stationery-foil-copper, experience-wordmark-yellow, tape-brand-lime, editorial-community-red/);
  });
});

describe('industry patterns (V2-1162)', () => {
  // Same fixture caveat as the Part W block: the <style> block has
  // no overflow-x: clip, so V2-1139 fires alongside — assert the
  // count of V2-1162 only, not the summary.
  it('V2-1162 fires on a pattern id the index does not know', () => {
    const r = runChecker([join(fixtures, 'pat-1162-unknown-id.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1162/g) || []).length, 1, `expected exactly 1 FAIL V2-1162:\n${r.stdout}`);
    assert.match(r.stdout, /Output names pattern "pat-landing-bogus-01"/);
  });

  it('V2-1162 fires on an industry the index does not know', () => {
    const r = runChecker([join(fixtures, 'pat-1162-unknown-industry.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1162/g) || []).length, 1, `expected exactly 1 FAIL V2-1162:\n${r.stdout}`);
    assert.match(r.stdout, /Output names industry "bogus-industry"/);
  });

  it('V2-1162 passes on the real crypto pattern ids', () => {
    const r = runChecker([join(fixtures, 'pat-1162-crypto.html')]);
    assert.doesNotMatch(r.stdout, /FAIL V2-1162/);
  });

  it('V2-1162 fires on a supplements pattern id the index does not know (§36)', () => {
    const r = runChecker([join(fixtures, 'pat-1162-supp-unknown.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1162/g) || []).length, 1, `expected exactly 1 FAIL V2-1162:\n${r.stdout}`);
    assert.match(r.stdout, /Output names pattern "supp-land-p99-99", but the pattern index does not know it/);
  });

  it('V2-1162 passes on a real supplements pattern id (§36)', () => {
    const r = runChecker([join(fixtures, 'pat-1172-supp-scope.html')]);
    assert.doesNotMatch(r.stdout, /FAIL V2-1162/);
  });
});

describe('applied patterns must be true (V2-1170–V2-1172, §34)', () => {
  // Same fixture caveat as the V2-1162 block: the <style> block has
  // no overflow-x: clip, so V2-1139 fires alongside — assert the
  // count of the target rule only, not the summary.
  it('V2-1170 fires when the line claims an application the page never renders', () => {
    const r = runChecker([join(fixtures, 'pat-1170-claim-no-marker.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1170/g) || []).length, 1, `expected exactly 1 FAIL V2-1170:\n${r.stdout}`);
    assert.match(r.stdout, /claims cta applies "pat-cta-saas-01" as "pricing-offer", but the page carries no cta marker/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1171/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1172/);
  });

  it('V2-1170 fires when the page marks a pattern the line never claims', () => {
    const r = runChecker([join(fixtures, 'pat-1170-marker-no-claim.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1170/g) || []).length, 1, `expected exactly 1 FAIL V2-1170:\n${r.stdout}`);
    assert.match(r.stdout, /Page marks footer as pattern "pat-footer-saas-01"/);
  });

  it('V2-1170 fires when the line and the marker disagree on the variant', () => {
    const r = runChecker([join(fixtures, 'pat-1170-mismatch.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1170/g) || []).length, 1, `expected exactly 1 FAIL V2-1170:\n${r.stdout}`);
    assert.match(r.stdout, /marks footer as "pat-footer-saas-01" \/ "giant-striped-wordmark"/);
  });

  it('V2-1170 does not trip on a testimonial blockquote <footer> before the page footer', () => {
    const r = runChecker([join(fixtures, 'pat-1170-blockquote-footer.html')]);
    assert.doesNotMatch(r.stdout, /FAIL V2-1170/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1171/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1172/);
  });

  it('V2-1171 fires when a rendered pattern belongs to another industry', () => {
    const r = runChecker([join(fixtures, 'pat-1171-foreign.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1171/g) || []).length, 1, `expected exactly 1 FAIL V2-1171:\n${r.stdout}`);
    assert.match(r.stdout, /renders footer pattern "pat-footer-finance-01", but industry "saas" does not record it/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1170/);
  });

  it('V2-1170–V2-1171 pass on a reference layout claimed the same way (§41)', () => {
    // A reference layout claims its part in the Patterns line with
    // the reference id, and the page marks it with the same id —
    // the claim is true, and the marker is not a borrowed industry
    // pattern, so neither rule fires.
    const r = runChecker([join(fixtures, 'ref-layout-1170.html')]);
    assert.doesNotMatch(r.stdout, /FAIL V2-1170/, r.stdout);
    assert.doesNotMatch(r.stdout, /FAIL V2-1171/, r.stdout);
    assert.doesNotMatch(r.stdout, /FAIL V2-1158/, r.stdout);
  });

  it('V2-1172 fires on the recorded design\u2019s example price inside the applied variant', () => {
    const r = runChecker([join(fixtures, 'pat-1172-example-data.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1172/g) || []).length, 1, `expected exactly 1 FAIL V2-1172:\n${r.stdout}`);
    assert.match(r.stdout, /copies the recorded design's example data \("\$24"\)/);
  });

  it('V2-1170–V2-1172 pass on a true claim, and a real $24 price outside the variant never trips V2-1172', () => {
    const r = runChecker([join(fixtures, 'pat-1172-scope.html')]);
    assert.doesNotMatch(r.stdout, /FAIL V2-1170/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1171/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1172/);
  });

  it('V2-1170 fires when the line claims a supplements application the page never renders (§36)', () => {
    const r = runChecker([join(fixtures, 'pat-1170-supp-claim-no-marker.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1170/g) || []).length, 1, `expected exactly 1 FAIL V2-1170:\n${r.stdout}`);
    assert.match(r.stdout, /supp-land-p12-05/);
  });

  it('V2-1170 fires when the page marks a supplements pattern the line never claims (§36)', () => {
    const r = runChecker([join(fixtures, 'pat-1170-supp-marker-no-claim.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1170/g) || []).length, 1, `expected exactly 1 FAIL V2-1170:\n${r.stdout}`);
    assert.doesNotMatch(r.stdout, /FAIL V2-1171/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1172/);
  });

  it('V2-1171 fires when a rendered supplements pattern belongs to another industry (§36)', () => {
    const r = runChecker([join(fixtures, 'pat-1171-supp-foreign.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1171/g) || []).length, 1, `expected exactly 1 FAIL V2-1171:\n${r.stdout}`);
    assert.match(r.stdout, /renders landing pattern "supp-land-p12-05", but industry "travel" does not record it/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1170/);
  });

  it('V2-1172 fires on a product-hero section copying the recorded headline (§36)', () => {
    const r = runChecker([join(fixtures, 'pat-1172-product-hero.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1172/g) || []).length, 1, `expected exactly 1 FAIL V2-1172:\n${r.stdout}`);
    assert.match(r.stdout, /copies the recorded design's example data \("MORE PROTEIN ICED MATCHA"\)/);
  });

  it('V2-1172 fires on an image-card CTA copying the recorded tagline (§36)', () => {
    const r = runChecker([join(fixtures, 'pat-1172-image-card.html')]);
    assert.equal(r.status, 1, `expected exit 1, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.equal((r.stdout.match(/FAIL V2-1172/g) || []).length, 1, `expected exactly 1 FAIL V2-1172:\n${r.stdout}`);
    assert.match(r.stdout, /copies the recorded design's example data \("Live the Paris you've only seen on screen\."\)/);
  });

  it('V2-1170–V2-1172 pass on a true supplements claim with the page\'s own copy (§36)', () => {
    const r = runChecker([join(fixtures, 'pat-1172-supp-scope.html')]);
    assert.doesNotMatch(r.stdout, /FAIL V2-1170/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1171/);
    assert.doesNotMatch(r.stdout, /FAIL V2-1172/);
  });
});

describe('baseline: record once, show only what is new', () => {
  it('baseline helpers: fingerprint is stable, filterNew hides known findings only', () => {
    withTempDir((dir) => {
      const a = { sev: 'FAIL', rule: 'V2-141', where: 'page.html:3', msg: 'Hype word "magic" — say what the thing does instead.' };
      const b = { sev: 'FAIL', rule: 'V2-141', where: 'page.html:3', msg: 'Hype word "magic" — say what the thing does instead.' };
      const c = { sev: 'FAIL', rule: 'V2-141', where: 'page.html:4', msg: 'Hype word "magic" — say what the thing does instead.' };
      assert.equal(fingerprint(a.rule, 'page.html', 3, a.msg), fingerprint(b.rule, 'page.html', 3, b.msg), 'same finding must hash the same');
      assert.notEqual(fingerprint(a.rule, 'page.html', 3, a.msg), fingerprint(c.rule, 'page.html', 4, c.msg), 'a moved line must hash differently');
      const baseFile = join(dir, 'v2-baseline-unit.json');
      const saved = saveBaseline(baseFile, [a], 'page.html');
      assert.equal(saved.count, 1, 'expected 1 entry saved');
      const loaded = loadBaseline(baseFile);
      assert.equal(loaded.found, true, 'expected the saved baseline to load');
      assert.equal(loaded.entries.length, 1, 'expected 1 entry loaded');
      assert.equal(loaded.entries[0].rule, 'V2-141', 'expected the entry to keep its rule');
      assert.equal(typeof loaded.entries[0].fingerprint, 'string', 'expected a fingerprint string on the entry');
      assert.deepEqual(filterNew([a, c], loaded.entries, 'page.html'), [c], 'expected only the moved finding to count as new');
      const missing = loadBaseline(join(dir, 'does-not-exist.json'));
      assert.equal(missing.found, false, 'a missing baseline file must report found: false, not throw');
      assert.deepEqual(missing.entries, [], 'a missing baseline must load as zero entries');
    });
  });

  it('record then re-run shows only new findings; one added slop line shows as exactly one FAIL (score 95)', () => {
    withTempDir((dir) => {
      const page = join(dir, 'page.html');
      copyFileSync(slop, page);
      const base = join(dir, 'base.json');
      const recorded = runChecker([page, '--update-baseline', base]);
      assert.equal(recorded.status, 0, `expected exit 0 when recording, got ${recorded.status}. stdout:\n${recorded.stdout}\nstderr:\n${recorded.stderr}`);
      assert.match(recorded.stdout, /Baseline updated:/, `expected a "Baseline updated" line:\n${recorded.stdout}`);
      assert.ok(existsSync(base), `expected baseline file at ${base}`);
      const data = JSON.parse(readFileSync(base, 'utf8'));
      assert.equal(data.entries.length, 34, `expected 34 baseline entries (23 FAIL + 11 WARN), got ${data.entries.length}`);
      for (const e of data.entries) {
        assert.equal(typeof e.rule, 'string', 'entry needs a rule');
        assert.equal(typeof e.file, 'string', 'entry needs a file');
        assert.equal(typeof e.line, 'number', 'entry needs a line number');
        assert.match(e.fingerprint, /^[0-9a-f]{12}$/, 'entry needs a 12-char hex fingerprint');
      }

      const rerun = runChecker([page, '--baseline', base]);
      assert.equal(rerun.status, 0, `expected exit 0 when nothing is new, got ${rerun.status}. stdout:\n${rerun.stdout}\nstderr:\n${rerun.stderr}`);
      assert.match(rerun.stdout, /0 FAIL, 0 WARN/, `expected "0 FAIL, 0 WARN" on re-run:\n${rerun.stdout}`);
      assert.match(rerun.stdout, /34 known finding\(s\) hidden/, `expected the hidden count line:\n${rerun.stdout}`);

      appendFileSync(page, '<p>Supercharge your day.</p>\n');
      const oneNew = runChecker([page, '--score', '--baseline', base]);
      assert.equal(oneNew.status, 1, `expected exit 1 with one new FAIL, got ${oneNew.status}. stdout:\n${oneNew.stdout}\nstderr:\n${oneNew.stderr}`);
      assert.match(oneNew.stdout, /FAIL V2-141/, `expected the new hype-word FAIL:\n${oneNew.stdout}`);
      assert.match(oneNew.stdout, /Summary: 1 FAIL, 0 WARN/, `expected exactly 1 new FAIL:\n${oneNew.stdout}`);
      assert.match(oneNew.stdout, /34 known finding\(s\) hidden/, `expected the hidden count to stay 34:\n${oneNew.stdout}`);
      assert.match(oneNew.stdout, /Score:\s*95\/100/, `expected the score to follow the new findings only (95):\n${oneNew.stdout}`);
    });
  });

  it('a missing baseline file prints a plain message and treats every finding as new (exit follows the findings)', () => {
    withTempDir((dir) => {
      const page = join(dir, 'page.html');
      copyFileSync(slop, page);
      const r = runChecker([page, '--baseline', join(dir, 'no-such-baseline.json')]);
      assert.equal(r.status, 1, `expected exit 1 (findings are all new), got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
      assert.match(r.stdout, /No baseline found at .* — showing every finding as new\./, `expected the missing-baseline message:\n${r.stdout}`);
      assert.match(r.stdout, /Summary: 23 FAIL, 11 WARN/, `expected all findings shown:\n${r.stdout}`);
    });
  });

  it('resolveBaselinePath keeps a directory scan baseline inside that directory', () => {
    const dirPath = resolveBaselinePath(null, '/some/site', true);
    assert.equal(dirPath, join(resolve('/some/site'), '.v2', 'baseline.json'), `unexpected dir-scan default: ${dirPath}`);
    const cwdPath = resolveBaselinePath(null, 'page.html', false);
    assert.equal(cwdPath, join(resolve(process.cwd()), '.v2', 'baseline.json'), `unexpected file-scan default: ${cwdPath}`);
    const custom = resolveBaselinePath('/tmp/custom.json', 'page.html', false);
    assert.equal(custom, resolve('/tmp/custom.json'), `unexpected custom path: ${custom}`);
  });
});

describe('cli entry: v2 --help', () => {
  it('--help exits 0 and lists the check and deep commands', () => {
    const r = runV2(['--help']);
    assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.match(r.stdout, /v2 check/, `expected "v2 check" in help:\n${r.stdout}`);
    assert.match(r.stdout, /v2 deep/, `expected "v2 deep" in help:\n${r.stdout}`);
  });
});

describe('deep-scan: flag parsing without a browser', () => {
  it('no arguments prints usage and exits 2 without starting a browser', () => {
    // Usage errors exit 2 (fixed by the coordinator: deep-scan.mjs
    // "if (!target)" used to exit 1).
    const r = runDeep([]);
    assert.equal(r.status, 2, `expected exit 2, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.match(r.stdout, /Usage: node scripts\/deep-scan\.mjs/, `expected usage text:\n${r.stdout}`);
    assert.doesNotMatch(r.stdout + r.stderr, /Playwright|Chromium|axe-core/, 'no browser must be started for a usage error');
  });

  it('an unknown flag exits 2 with a clear message, without starting a browser', () => {
    const r = runDeep([clean, '--no-such-flag']);
    assert.equal(r.status, 2, `expected exit 2, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.match(r.stderr + r.stdout, /unknown flag --no-such-flag/, `expected an unknown-flag message:\n${r.stdout}\n${r.stderr}`);
    assert.doesNotMatch(r.stdout + r.stderr, /Playwright|Chromium|axe-core/, 'no browser must be started for a flag error');
  });
});

describe('checker: --report shape', () => {
  it('--report on the clean fixture contains the score and both fix sections', () => {
    withTempDir((dir) => {
      const report = join(dir, 'report.md');
      const r = runChecker(['--report', report, clean]);
      assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
      assert.ok(existsSync(report), `expected report file to exist at ${report}`);
      const text = readFileSync(report, 'utf8');
      assert.match(text, /100\/100/, `expected "100/100" in report:\n${text}`);
      assert.match(text, /Must fix/, `expected "Must fix" section in report:\n${text}`);
      assert.match(text, /Should fix/, `expected "Should fix" section in report:\n${text}`);
      assert.match(text, /What passed/, `expected "What passed" section in report:\n${text}`);
    });
  });
});

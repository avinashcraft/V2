#!/usr/bin/env node
/* V2 deep-scan tests.
 * Zero dependencies beyond Node's test runner. Run with:
 *   node --test scripts/deep-scan.test.mjs
 *
 * Browser tests run for real on a machine with Playwright and
 * Chromium installed (this repo's node_modules plus the Playwright
 * browser cache). On a machine without them, each browser test
 * skips cleanly with a reason instead of failing the suite: the
 * deep scan is an optional extra, and its absence must never turn
 * a green suite red.
 *
 * The missing-Playwright message path (exit 2 + install command)
 * is NOT tested here on purpose: faking a missing Playwright
 * would mean hiding node_modules from the script, which no real
 * user setup looks like. It was verified by hand during W4: with
 * @axe-core/playwright absent, the script printed the install
 * command and exited 2.
 *
 * Verified outcomes pinned here (W2, re-checked by W4 on this
 * machine, Chromium 1255 + axe-core 4.14.1):
 * - clean.html deep scan: 0 FAIL, 0 WARN, score 100, exit 0.
 *   The fixture was fixed by the coordinator (darker button red
 *   #b91c1c, styled link colour, lang="en", button hover style)
 *   so it is clean to both scanners now.
 * - slop.html deep scan: 3 FAIL (V2-194, V2-054, V2-954),
 *   2 WARN, score 81, exit 1.
 * - qa-1195.html deep scan: 4 FAIL (V2-1195 console, V2-1195
 *   network, V2-1196, V2-1197), 0 WARN, score 80, exit 1 (§41).
 *   The fixture throws a console error and a page error, loads a
 *   missing script, declares a missing font, and embeds a missing
 *   video — each QA probe fires once.
 * - Every scan also writes v2-deep-early.png (the ~0.35s first
 *   paint frame) next to the desktop and mobile shots (§41).
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const deepScript = join(repoRoot, 'scripts', 'deep-scan.mjs');
const fixtures = join(repoRoot, 'staging', 'fixtures');
const clean = join(fixtures, 'clean.html');
const slop = join(fixtures, 'slop.html');

function runDeep(args) {
  return spawnSync(process.execPath, [deepScript, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
    timeout: 120000,
  });
}

function withTempDir(fn) {
  const dir = mkdtempSync(join(tmpdir(), 'v2-deep-test-'));
  try {
    return fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/* True when a real deep scan can run here: the Playwright and
 * axe-core packages resolve and Chromium's binary is on disk. */
async function browserReady() {
  try {
    const [{ chromium }, { AxeBuilder }] = await Promise.all([
      import('playwright'),
      import('@axe-core/playwright'),
    ]);
    if (typeof AxeBuilder !== 'function') return false;
    return existsSync(chromium.executablePath());
  } catch {
    return false;
  }
}

async function skipIfNoBrowser(t) {
  if (await browserReady()) return true;
  t.skip('Playwright or Chromium is not installed on this machine');
  return false;
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

describe('deep scan: fixtures (browser)', () => {
  it('clean fixture: 0 FAIL, 0 WARN, score 100, exit 0', { timeout: 120000 }, async (t) => {
    if (!(await skipIfNoBrowser(t))) return;
    withTempDir((dir) => {
      const page = join(dir, 'clean.html');
      copyFileSync(clean, page);
      const report = join(dir, 'clean-deep.md');
      const json = join(dir, 'clean-deep.json');
      const r = runDeep([page, '--score', '--report', report, '--json', json]);
      assert.equal(r.status, 0, `expected exit 0 (0 FAIL), got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
      assert.ok(existsSync(json), `expected JSON at ${json}`);
      const data = readJson(json);
      assert.equal(data.fails, 0, `expected 0 FAIL, got ${data.fails}: ${JSON.stringify(data.findings)}`);
      assert.equal(data.warns, 0, `expected 0 WARN, got ${data.warns}: ${JSON.stringify(data.findings)}`);
      assert.equal(data.score, 100, `expected score 100, got ${data.score}`);
      const failRules = data.findings.filter((f) => f.sev === 'FAIL').map((f) => f.rule);
      assert.deepEqual(failRules, [], `expected no FAILs, got ${failRules}`);
      assert.ok(existsSync(report), `expected report at ${report}`);
      assert.match(readFileSync(report, 'utf8'), /100\/100/, 'expected "100/100" in the report');
      assert.ok(existsSync(join(dir, 'v2-deep-desktop.png')), 'expected a desktop screenshot next to the report');
      assert.ok(existsSync(join(dir, 'v2-deep-mobile.png')), 'expected a mobile screenshot next to the report');
      assert.ok(existsSync(join(dir, 'v2-deep-early.png')), 'expected an early-frame (~0.35s first paint) screenshot next to the report');
    });
  });

  it('qa fixture: console error + failed request + missing font + broken video → V2-1195/1196/1197 (§41)', { timeout: 120000 }, async (t) => {
    if (!(await skipIfNoBrowser(t))) return;
    withTempDir((dir) => {
      const page = join(dir, 'qa-1195.html');
      copyFileSync(join(fixtures, 'qa-1195.html'), page);
      const json = join(dir, 'qa-1195-deep.json');
      const r = runDeep([page, '--score', '--json', json]);
      assert.equal(r.status, 1, `expected exit 1 (4 FAIL), got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
      assert.ok(existsSync(json), `expected JSON at ${json}`);
      const data = readJson(json);
      assert.equal(data.fails, 4, `expected 4 FAIL, got ${data.fails}: ${JSON.stringify(data.findings)}`);
      assert.equal(data.warns, 0, `expected 0 WARN, got ${data.warns}: ${JSON.stringify(data.findings)}`);
      assert.equal(data.score, 80, `expected score 80, got ${data.score}`);
      const failRules = data.findings.filter((f) => f.sev === 'FAIL').map((f) => f.rule).sort();
      assert.deepEqual(failRules, ['V2-1195', 'V2-1195', 'V2-1196', 'V2-1197'], `expected FAIL rules V2-1195/V2-1195/V2-1196/V2-1197, got ${failRules}`);
      assert.ok(existsSync(join(dir, 'v2-deep-early.png')), 'expected an early-frame screenshot');
    });
  });

  it('hover fixture: three classless nav links with hover styles, no V2-129 WARN (probe targets each link)', { timeout: 120000 }, async (t) => {
    if (!(await skipIfNoBrowser(t))) return;
    withTempDir((dir) => {
      const page = join(dir, 'hover-129.html');
      copyFileSync(join(fixtures, 'hover-129.html'), page);
      const json = join(dir, 'hover-129-deep.json');
      const r = runDeep([page, '--score', '--json', json]);
      assert.ok(existsSync(json), `expected JSON at ${json}`);
      const data = readJson(json);
      const hoverWarns = data.findings.filter((f) => f.rule === 'V2-129');
      assert.deepEqual(hoverWarns, [], `expected no V2-129 WARN, got ${JSON.stringify(hoverWarns)}`);
      assert.equal(data.score, 100, `expected score 100, got ${data.score}: ${JSON.stringify(data.findings)}`);
    });
  });

  it('slop fixture: 3 FAIL (V2-194, V2-054, V2-954), score 81, exit 1', { timeout: 120000 }, async (t) => {
    if (!(await skipIfNoBrowser(t))) return;
    withTempDir((dir) => {
      const page = join(dir, 'slop.html');
      copyFileSync(slop, page);
      const report = join(dir, 'slop-deep.md');
      const json = join(dir, 'slop-deep.json');
      const r = runDeep([page, '--score', '--report', report, '--json', json]);
      assert.equal(r.status, 1, `expected exit 1 (3 FAIL), got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
      assert.ok(existsSync(json), `expected JSON at ${json}`);
      const data = readJson(json);
      assert.equal(data.fails, 3, `expected 3 FAIL, got ${data.fails}: ${JSON.stringify(data.findings)}`);
      assert.equal(data.warns, 2, `expected 2 WARN, got ${data.warns}: ${JSON.stringify(data.findings)}`);
      assert.equal(data.score, 81, `expected score 81, got ${data.score}`);
      const failRules = data.findings.filter((f) => f.sev === 'FAIL').map((f) => f.rule).sort();
      assert.deepEqual(failRules, ['V2-054', 'V2-194', 'V2-954'], `expected FAIL rules V2-054/V2-194/V2-954, got ${failRules}`);
      assert.ok(existsSync(report), `expected report at ${report}`);
    });
  });

  it('dir mode: serves the folder and scans its first HTML file', { timeout: 120000 }, async (t) => {
    if (!(await skipIfNoBrowser(t))) return;
    withTempDir((dir) => {
      copyFileSync(clean, join(dir, 'clean.html'));
      copyFileSync(slop, join(dir, 'slop.html'));
      const report = join(dir, 'dir-deep.md');
      const json = join(dir, 'dir-deep.json');
      const r = runDeep([dir, '--score', '--report', report, '--json', json]);
      assert.equal(r.status, 0, `expected exit 0, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
      assert.ok(existsSync(json), `expected JSON at ${json}`);
      const data = readJson(json);
      assert.equal(data.fails, 0, `expected dir mode to scan clean.html first (0 FAIL), got ${data.fails}`);
      assert.ok(existsSync(report), `expected report at ${report}`);
      assert.ok(existsSync(join(dir, 'v2-deep-desktop.png')), 'expected a desktop screenshot in the scanned folder');
    });
  });

  it('--update-baseline then --baseline hides all known findings (exit 0, score 100)', { timeout: 180000 }, async (t) => {
    if (!(await skipIfNoBrowser(t))) return;
    withTempDir((dir) => {
      const page = join(dir, 'clean.html');
      copyFileSync(clean, page);
      const base = join(dir, 'base.json');
      const recorded = runDeep([page, '--update-baseline', base]);
      assert.equal(recorded.status, 0, `expected exit 0 when recording, got ${recorded.status}. stdout:\n${recorded.stdout}\nstderr:\n${recorded.stderr}`);
      assert.match(recorded.stdout, /Baseline updated:/, `expected a "Baseline updated" line:\n${recorded.stdout}`);
      assert.ok(existsSync(base), `expected baseline file at ${base}`);
      const data = JSON.parse(readFileSync(base, 'utf8'));
      assert.equal(data.entries.length, 0, `expected 0 baseline entries (clean fixture has no findings), got ${data.entries.length}`);

      const json = join(dir, 'clean-new.json');
      const rerun = runDeep([page, '--baseline', base, '--score', '--json', json]);
      assert.equal(rerun.status, 0, `expected exit 0 when nothing is new, got ${rerun.status}. stdout:\n${rerun.stdout}\nstderr:\n${rerun.stderr}`);
      assert.match(rerun.stdout, /0 FAIL, 0 WARN/, `expected "0 FAIL, 0 WARN" on re-run:\n${rerun.stdout}`);
      assert.match(rerun.stdout, /0 known finding\(s\) hidden/, `expected the hidden count line:\n${rerun.stdout}`);
      const fresh = readJson(json);
      assert.equal(fresh.fails, 0, 'expected 0 new FAILs');
      assert.equal(fresh.score, 100, 'expected score 100 on new findings only');
    });
  });

  it('a missing baseline file prints a plain message and treats every finding as new', { timeout: 120000 }, async (t) => {
    if (!(await skipIfNoBrowser(t))) return;
    withTempDir((dir) => {
      const page = join(dir, 'clean.html');
      copyFileSync(clean, page);
      const r = runDeep([page, '--baseline', join(dir, 'no-such-baseline.json')]);
      assert.equal(r.status, 0, `expected exit 0 (clean fixture has no findings), got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
      assert.match(r.stdout, /No baseline found at .* — showing every finding as new\./, `expected the missing-baseline message:\n${r.stdout}`);
    });
  });
});

describe('deep scan: target errors (no browser)', () => {
  it('a missing target exits 2 with a clear message, without starting a browser', () => {
    const r = runDeep([join(repoRoot, 'staging', 'fixtures', 'no-such-file.html')]);
    assert.equal(r.status, 2, `expected exit 2, got ${r.status}. stdout:\n${r.stdout}\nstderr:\n${r.stderr}`);
    assert.match(r.stderr + r.stdout, /target not found/, `expected a "target not found" message:\n${r.stdout}\n${r.stderr}`);
    assert.doesNotMatch(r.stdout + r.stderr, /Playwright|Chromium|axe-core/, 'no browser must be started for a missing target');
  });
});

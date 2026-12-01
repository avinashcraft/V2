/* V2 color tests — `v2 color <name|#hex>` looks a colour up in the colour-combos map.
 * Zero dependencies, Node 18+. Run with `npm test`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const colorScript = join(repoRoot, 'scripts', 'color.mjs');

function runColor(args) {
  return spawnSync(process.execPath, [colorScript, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

function loadCombos() {
  // Same resolution as the runtime (scripts/color.mjs): repo references/
  // first, staging layout as fallback — so the suite passes on a fresh
  // clone, not only in the local staging tree.
  const candidates = [
    join(repoRoot, 'references', 'color-combos.json'),
    join(repoRoot, 'staging', 'references', 'color-combos.json'),
  ];
  for (const file of candidates) {
    if (existsSync(file)) {
      return JSON.parse(readFileSync(file, 'utf8'));
    }
  }
  throw new Error('color-combos.json not found (looked in references/ and staging/references/).');
}

test('color: "jet black" ranks black-led combos first', () => {
  const r = runColor(['jet black', '--json']);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const out = JSON.parse(r.stdout);
  const ids = out.matches.map((m) => m.id);
  assert.ok(ids.slice(0, 5).includes('C-03'), `C-03 in top 5, got ${ids.slice(0, 5)}`);
  assert.ok(ids.slice(0, 5).includes('C-08'), `C-08 in top 5, got ${ids.slice(0, 5)}`);
  assert.equal(out.matches[0].score, 9);
  assert.match(out.matches[0].why, /60% colour/);
});

test('color: exact hex #080808 matches every combo containing it', () => {
  const r = runColor(['#080808', '--json']);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const out = JSON.parse(r.stdout);
  assert.equal(out.mode, 'hex');
  assert.deepEqual(out.matches.map((m) => m.id), ['C-03', 'C-04', 'C-22']);
});

test('color: "dark" finds black combos through the synonym map', () => {
  const r = runColor(['dark', '--json']);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const out = JSON.parse(r.stdout);
  assert.ok(out.matches.length > 0);
  const top = out.matches[0];
  assert.match(top.colors[0].name, /black/i);
  assert.equal(top.colors[0].share, 60);
});

test('color: "shopping" has no match and exits 1', () => {
  const r = runColor(['shopping']);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /No exact match/);
});

test('color: the locked combos are in the map and match by name', () => {
  const r = runColor(['crimson', '--json']);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const out = JSON.parse(r.stdout);
  assert.ok(out.matches.some((m) => m.id === 'LC-1'), 'LC-1 matches "crimson"');
  const combos = loadCombos();
  assert.equal(combos.combos.filter((c) => c.id.startsWith('LC-')).length, 3);
});

test('color: C-31 is listable with its 30% flagged UNCERTAIN', () => {
  const r = runColor(['charcoal black', '--json']);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const out = JSON.parse(r.stdout);
  const c31 = out.matches.find((m) => m.id === 'C-31');
  assert.ok(c31, 'C-31 matches "charcoal black"');
  const slot = c31.colors.find((x) => x.share === 30);
  assert.equal(slot.hex, null);
  assert.match(slot.note, /UNCERTAIN/);
  assert.match(slot.note, /#0B5710C/);
  const plain = runColor(['charcoal black']);
  assert.equal(plain.status, 0, plain.stderr || plain.stdout);
  assert.match(plain.stdout, /UNCERTAIN/);
});

test('color: the JSON twin holds 64 combos and 188 valid hexes', () => {
  const data = loadCombos();
  assert.equal(data.version, 1);
  assert.equal(data.combos.length, 64);
  const hexes = data.combos.flatMap((c) => c.colors.map((x) => x.hex)).filter(Boolean);
  assert.equal(hexes.length, 188);
  const hexRe = /^#[0-9A-F]{6}$/;
  for (const h of hexes) assert.match(h, hexRe, h);
});

test('color: no arguments is a usage error', () => {
  const r = runColor([]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Usage: v2 color/);
});

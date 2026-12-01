/* V2 vibe tests — `v2 vibe <words>` looks a vibe up in the vibe map.
 * Zero dependencies, Node 18+. Run with `npm test`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const vibeScript = join(repoRoot, 'scripts', 'vibe.mjs');

function runVibe(args) {
  return spawnSync(process.execPath, [vibeScript, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

function loadMap() {
  // Same resolution as the runtime (scripts/vibe.mjs): repo references/
  // first, staging layout as fallback — so the suite passes on a fresh
  // clone, not only in the local staging tree.
  const candidates = [
    join(repoRoot, 'references', 'vibe-map.json'),
    join(repoRoot, 'staging', 'references', 'vibe-map.json'),
  ];
  for (const file of candidates) {
    if (existsSync(file)) {
      return JSON.parse(readFileSync(file, 'utf8'));
    }
  }
  throw new Error('vibe-map.json not found (looked in references/ and staging/references/).');
}

test('vibe: hardcore gym matches the sport theme', () => {
  const r = runVibe(['hardcore', 'gym']);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /hardcore-gym/);
  assert.match(r.stdout, /sport/);
  assert.match(r.stdout, /#C8E928/);
});

test('vibe: clinic matches the dose theme', () => {
  const r = runVibe(['clinic']);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /health-clinic-care/);
  assert.match(r.stdout, /dose/);
});

test('vibe: unknown words exit 1 with nearest entries', () => {
  const r = runVibe(['quux', 'zorp']);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /No exact match/);
});

test('vibe: --json prints the matched entry as JSON', () => {
  const r = runVibe(['hardcore', 'gym', '--json']);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const entry = JSON.parse(r.stdout);
  assert.equal(entry.id, 'hardcore-gym');
  assert.equal(entry.palette.dominant.share, 60);
  assert.equal(entry.palette.secondary.share, 30);
  assert.equal(entry.palette.accent.share, 10);
});

test('vibe: the map has 27 entries with valid 60-30-10 palettes', () => {
  const map = loadMap();
  assert.equal(map.version, 2);
  assert.equal(map.entries.length, 27);
  const hexRe = /^#[0-9A-F]{6}$/;
  for (const entry of map.entries) {
    assert.ok(entry.id, 'entry needs an id');
    assert.ok(entry.keywords.length > 0, `${entry.id} needs keywords`);
    assert.equal(entry.palette.dominant.share, 60, entry.id);
    assert.equal(entry.palette.secondary.share, 30, entry.id);
    assert.equal(entry.palette.accent.share, 10, entry.id);
    for (const slot of [entry.palette.dominant, entry.palette.secondary, entry.palette.accent]) {
      if (slot.hex !== null) assert.match(slot.hex, hexRe, `${entry.id} ${slot.name}`);
    }
  }
});

test('vibe: no arguments is a usage error', () => {
  const r = runVibe([]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Usage: v2 vibe/);
});

/* Part W (V2-1147, §32): fonts are vibe-driven — every entry pins
 * its own display + body fonts, a nav variant, a hero variant and a
 * motion recipe; no font is shared by more than two entries, and the
 * Anton/Inter repo defaults are pinned nowhere. */
test('vibe: every entry pins distinct fonts, nav, hero and motion (V2-1147)', () => {
  const map = loadMap();
  const base = (f) => String(f).replace(/\s+\d+.*$/, '').replace(/\s*\(.*\)$/, '').trim();
  const bodyCount = new Map();
  const displayCount = new Map();
  for (const entry of map.entries) {
    assert.ok(entry.fonts && entry.fonts.display, `${entry.id} pins a display font`);
    assert.ok(entry.fonts && entry.fonts.body, `${entry.id} pins a body font`);
    assert.ok(['edge', 'centered', 'minimal'].includes(entry.nav), `${entry.id} nav variant`);
    assert.ok(['standard', 'centered', 'split', 'editorial'].includes(entry.hero), `${entry.id} hero variant`);
    assert.ok(typeof entry.motion === 'string' && entry.motion.length > 0, `${entry.id} motion recipe`);
    bodyCount.set(base(entry.fonts.body), (bodyCount.get(base(entry.fonts.body)) || 0) + 1);
    displayCount.set(base(entry.fonts.display), (displayCount.get(base(entry.fonts.display)) || 0) + 1);
  }
  const allFonts = map.entries.flatMap((e) => [e.fonts.display, e.fonts.body]);
  assert.ok(!allFonts.some((f) => /\b(Anton|Inter)\b/.test(f)), 'no entry pins the Anton/Inter repo defaults');
  for (const [font, n] of bodyCount) assert.ok(n <= 2, `body font ${font} is shared by ${n} entries (max 2)`);
  for (const [font, n] of displayCount) assert.ok(n <= 2, `display font ${font} is shared by ${n} entries (max 2)`);
});

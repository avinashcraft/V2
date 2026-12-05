// Motion recipes (scripts/recipes.mjs) — the palette the generator
// picks a signature + supporters from (§41, take item 4).
// The recipes are V2's own code, so they must pass V2's own checker:
// no hex colour literals in the CSS (tokens only), no backdrop-filter
// blur (fake glass, V2-006), no shadow with a colour and 20px or more
// (V2-012), no transition over 500ms (V2-962) except the locked-hero's
// documented one-time moment, no 100vw (V2-072), no hype words in the
// ids (a hype word in a class name lands in every generated page and
// fails V2-141 — the endless-loop rename, §41).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RECIPES, getRecipe } from './recipes.mjs';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const HYPE = ['supercharge', 'seamless', 'unlock', 'magic', 'revolutionize',
  'empower', 'elevate', 'effortless', 'unleash', 'next-generation',
  'world-class', 'best-in-class', 'industry-leading', 'mission-critical',
  'future-proof'];

test('recipes: 13 entries, unique ids, all fields, honest costs', () => {
  assert.equal(RECIPES.length, 13);
  assert.equal(new Set(RECIPES.map((r) => r.id)).size, 13);
  for (const r of RECIPES) {
    for (const f of ['id', 'name', 'cost', 'when', 'css', 'js', 'reducedMotion', 'mobile', 'notes']) {
      assert.ok(f in r, `${r.id} is missing ${f}`);
    }
    assert.ok(['light', 'medium', 'heavy'].includes(r.cost), `${r.id} has a bad cost ${r.cost}`);
    assert.ok(typeof r.css === 'string' && r.css.length > 50, `${r.id} has no CSS`);
    assert.ok(r.js === null || (typeof r.js === 'string' && r.js.length > 50), `${r.id} has bad JS`);
    assert.ok(r.css.includes(`.recipe-${r.id}`), `${r.id} CSS is not scoped under its own class`);
    assert.ok(r.css.includes('@media'), `${r.id} has no mobile rule`);
  }
  assert.ok(RECIPES.filter((r) => r.cost === 'heavy').length <= 2, 'at most two heavy recipes');
});

test('recipes: getRecipe returns the recipe, undefined for an unknown id', () => {
  assert.equal(getRecipe('marquee').name, 'Marquee');
  assert.equal(getRecipe('endless-loop').name, 'Endless Loop');
  assert.equal(getRecipe('nope'), undefined);
});

test('recipes: no hex colour literals in the CSS — tokens only (V2-013/V2-027)', () => {
  for (const r of RECIPES) {
    assert.doesNotMatch(r.css, /#[0-9a-fA-F]{3,8}\b/, `${r.id} CSS carries a hex literal`);
  }
});

test('recipes: no backdrop-filter blur and no 100vw (V2-006/V2-072)', () => {
  for (const r of RECIPES) {
    assert.doesNotMatch(r.css, /backdrop-filter[^;]*blur/i, `${r.id} uses backdrop-filter blur`);
    assert.doesNotMatch(r.css, /100vw/, `${r.id} uses 100vw`);
  }
});

test('recipes: no coloured shadow with 20px or more (V2-012)', () => {
  for (const r of RECIPES) {
    for (const m of r.css.matchAll(/box-shadow:[^;]*rgba?\([^)]*\)[^;]*/g)) {
      const px = [...m[0].matchAll(/(\d+(?:\.\d+)?)px/g)].map((x) => parseFloat(x[1]));
      assert.ok(!px.length || Math.max(...px) < 20, `${r.id} shadow has ${Math.max(...px)}px: ${m[0]}`);
    }
  }
});

test('recipes: no transition over 500ms except the locked-hero moment (V2-962)', () => {
  for (const r of RECIPES) {
    for (const m of r.css.matchAll(/transition:[^;]*/g)) {
      const times = [...m[0].matchAll(/(\d+(?:\.\d+)?)(m?s)/g)].map((x) => (x[2] === 'ms' ? parseFloat(x[1]) / 1000 : parseFloat(x[1])));
      for (const t of times) {
        if (t > 0.5) {
          assert.equal(r.id, 'locked-hero', `${r.id} has a ${t}s transition`);
          assert.match(r.notes, /one-time hero moment/, 'locked-hero must name the V2-962 exception in its notes');
        }
      }
    }
  }
});

test('recipes: no hype words in ids or names (V2-141)', () => {
  for (const r of RECIPES) {
    for (const w of HYPE) {
      assert.ok(!r.id.includes(w), `${r.id} carries hype word ${w}`);
      assert.ok(!r.name.toLowerCase().includes(w), `${r.name} carries hype word ${w}`);
    }
  }
});

test('recipes: no brand names anywhere in the module', () => {
  const text = readFileSync(join(repoRoot, 'scripts', 'recipes.mjs'), 'utf8');
  assert.doesNotMatch(text, /collectui|hallmark|aceternity|react-bits|supahero|unsection|motionsites|emil|flux|costar|auge|skeltch|sweet-?tape|two26|elsie|got-tea|digital-third|behance/i);
});

test('recipes: every reference signature + supporter resolves', () => {
  const index = JSON.parse(readFileSync(join(repoRoot, 'staging', 'references', 'index.json'), 'utf8'));
  assert.equal(index.references.length, 9);
  for (const ref of index.references) {
    assert.ok(getRecipe(ref.signature), `${ref.id} signature ${ref.signature} does not resolve`);
    for (const s of ref.supporters || []) {
      assert.ok(getRecipe(s), `${ref.id} supporter ${s} does not resolve`);
    }
  }
});

test('recipes: magnetic-hover pull radius follows the element size (§41 browser verdict)', () => {
  const magnetic = getRecipe('magnetic-hover');
  // A fixed 90px radius is smaller than a wide button's half-width,
  // so hovering its edges never pulled at all — the box was identical
  // before/after hover. The radius must derive from the element.
  assert.match(magnetic.js, /Math\.max\(rect\.width, rect\.height\)/, 'radius must derive from the element size');
  assert.doesNotMatch(magnetic.js, /radius = 90/, 'no fixed 90px radius');
  assert.match(magnetic.js, /translate\(/, 'the pull must translate the element');
});

test('recipes: magnetic-hover CSS, JS and generated class agree (§41.10)', () => {
  const magnetic = getRecipe('magnetic-hover');
  // The class the CSS styles, the class the JS queries, and the class
  // generate.mjs puts on the button must be the same string. A mismatch
  // would silently drop the 0.35s transition (and the pull with it).
  // Live-measured 2026-12-03 (Playwright on the live proof page): the
  // computed transition IS 0.35s and the button moves dx -8.4/+8.3px —
  // no mismatch exists; this test locks the alignment so one can never
  // creep in. The cloud browser's dx=0 is the (hover: none) guard firing
  // in that environment (matchMedia hover:none), not a class mismatch.
  assert.match(magnetic.css, /\.recipe-magnetic-hover\s*\{[^}]*transition:\s*transform 0\.35s/, 'CSS must style the recipe class with the 0.35s transition');
  assert.match(magnetic.js, /querySelectorAll\('\.recipe-magnetic-hover'\)/, 'JS must query the same class the CSS styles');
});

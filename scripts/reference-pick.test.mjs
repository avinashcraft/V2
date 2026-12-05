/* V2 reference-pick tests — the auto-pick behind `v2 generate` (§41).
 * Zero dependencies, Node 18+. Run with `npm test`.
 * The pick is a pure function over a fixture registry, so these tests
 * pin the random fallback with an injected function — no env, no
 * file reads, no flakiness. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickReference } from './reference-pick.mjs';

const refs = [
  { id: 'saas-dashboard-orange', name: 'SaaS dashboard, orange risk radar', matches: ['finance', 'loan', 'risk', 'dashboard', 'saas', 'analytics'] },
  { id: 'studio-showcase-orange', name: 'Boutique studio showcase', matches: ['branding', 'agency', 'studio', 'design', 'creative'] },
  { id: 'matcha-brand-green', name: 'Matcha branding and campaign', matches: ['matcha', 'tea', 'cafe', 'drink'] },
];

test('pick: brief words pick the best-matching reference, and name the matched words', () => {
  const picked = pickReference(refs, ['branding', 'agency', 'studio']);
  assert.equal(picked.ref.id, 'studio-showcase-orange');
  assert.equal(picked.random, false);
  assert.equal(picked.score, 9);
  assert.deepEqual(picked.words, ['branding', 'agency', 'studio']);
});

test('pick: one generic word is not a match — the bar is two full keywords (score 6)', () => {
  const picked = pickReference(refs, ['clinic', 'dashboard'], () => refs[2]);
  assert.equal(picked.random, true);
  assert.equal(picked.ref.id, 'matcha-brand-green');
  assert.deepEqual(picked.words, []);
});

test('pick: no matching word falls back to the random pick, and the pick is named', () => {
  const picked = pickReference(refs, ['quux', 'zorp'], () => refs[1]);
  assert.equal(picked.random, true);
  assert.equal(picked.ref.id, 'studio-showcase-orange');
  assert.equal(picked.score, 0);
});

test('pick: the random fallback follows the random function given', () => {
  assert.equal(pickReference(refs, ['quux'], () => refs[0]).ref.id, 'saas-dashboard-orange');
  assert.equal(pickReference(refs, ['quux'], () => refs[2]).ref.id, 'matcha-brand-green');
});

test('pick: an empty registry is a build error, never a silent scaffold', () => {
  assert.throws(() => pickReference([], ['branding']), /the reference registry is empty/);
  assert.throws(() => pickReference(null, ['branding']), /the reference registry is empty/);
});

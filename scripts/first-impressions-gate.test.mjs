/* V2 first-impressions gate tests — landing mode (Part W, V2-1148–V2-1150, §32).
 * Zero dependencies, Node 18+. Run with `node --test scripts/first-impressions-gate.test.mjs`.
 * The gate is a pure function over HTML: these tests build minimal
 * landing pages as strings and assert which item fails, and why.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { firstImpressionsGate } from './first-impressions-gate.mjs';

function landingHtml({ nav = true, hero = true, belowFoldReveal = true, lenis = true, noLenis = false, smooth = false, scripts = true } = {}) {
  const style = [
    'html.js .reveal { opacity: 0; transform: translateY(16px); transition: opacity 350ms cubic-bezier(0.22, 1, 0.36, 1), transform 350ms cubic-bezier(0.22, 1, 0.36, 1); }',
    'html.js .reveal.in { opacity: 1; transform: none; }',
    smooth ? 'html { scroll-behavior: smooth; }' : '',
  ].filter(Boolean).join('\n');
  return `<!DOCTYPE html><html lang="en"${noLenis ? ' class="no-lenis"' : ''}><head><meta charset="utf-8"><title>t</title>
<style>${style}</style></head>
<body>
<header${nav ? ' data-nav="centered"' : ''}><nav><a href="#x"><svg viewBox="0 0 24 24" width="16"></svg>What</a><a href="#y"><svg viewBox="0 0 24 24" width="16"></svg>Results</a></nav></header>
<main>
<section class="hero reveal"${hero ? ' data-hero="centered"' : ''}><h1>Headline</h1><p class="lede">Lede text.</p></section>
<section class="features${belowFoldReveal ? ' reveal' : ''}"><h2>Features</h2></section>
</main>
${lenis && scripts ? '<script src="assets/lenis.min.js"></script>' : ''}
${scripts ? `<script>if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (entries) {}); }</script>` : ''}
</body></html>`;
}

function failedIds(gate) {
  return gate.fails.map((f) => f.id);
}

test('gate: a complete landing page passes 6/6', () => {
  const gate = firstImpressionsGate(landingHtml(), { mode: 'landing' });
  assert.equal(gate.pass, true, JSON.stringify(gate.fails));
  assert.equal(gate.score, '6/6');
  assert.equal(gate.fails.length, 0);
});

test('gate: no data-nav fails nav-icons (V2-1148)', () => {
  const gate = firstImpressionsGate(landingHtml({ nav: false }), { mode: 'landing' });
  assert.equal(gate.pass, false);
  assert.deepEqual(failedIds(gate), ['nav-icons']);
});

test('gate: no data-hero fails no-blank-first-paint (V2-1149)', () => {
  const gate = firstImpressionsGate(landingHtml({ hero: false }), { mode: 'landing' });
  assert.equal(gate.pass, false);
  assert.deepEqual(failedIds(gate), ['no-blank-first-paint']);
});

test('gate: hero entrance alone is not first-scroll motion — a below-fold reveal is required (V2-1150)', () => {
  const gate = firstImpressionsGate(landingHtml({ belowFoldReveal: false }), { mode: 'landing' });
  assert.equal(gate.pass, false);
  assert.deepEqual(failedIds(gate), ['smooth-scroll-reveals']);
});

test('gate: bare scroll-behavior: smooth without Lenis or the named fallback fails (V2-1152)', () => {
  const gate = firstImpressionsGate(landingHtml({ lenis: false, smooth: true }), { mode: 'landing' });
  assert.equal(gate.pass, false);
  assert.deepEqual(failedIds(gate), ['smooth-scroll-reveals']);
});

test('gate: the named no-lenis native fallback passes (V2-1152)', () => {
  const gate = firstImpressionsGate(landingHtml({ lenis: false, smooth: true, noLenis: true }), { mode: 'landing' });
  assert.equal(gate.pass, true, JSON.stringify(gate.fails));
  assert.equal(gate.score, '6/6');
});

test('gate: zero script tags fails — full code, no exceptions (§41)', () => {
  const gate = firstImpressionsGate(landingHtml({ scripts: false }), { mode: 'landing' });
  assert.equal(gate.pass, false);
  assert.deepEqual(failedIds(gate), ['smooth-scroll-reveals']);
});

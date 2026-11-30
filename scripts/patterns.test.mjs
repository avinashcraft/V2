/* V2 patterns tests — `v2 patterns [--industry <name>]` (§33).
 * Zero dependencies, Node 18+. Run with `npm test`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PARTS,
  loadIndustryPatterns,
  resolveIndustry,
  industryForVibe,
  variantForHero,
  variantForNav,
  allPatternIds,
  resolvePatterns,
} from './industry-patterns.mjs';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const patternsScript = join(repoRoot, 'scripts', 'patterns.mjs');

function runPatterns(args) {
  return spawnSync(process.execPath, [patternsScript, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

const index = loadIndustryPatterns();

test('patterns: the index loads with 17 industries and 21 unassigned designs', () => {
  assert.equal(index.industries.length, 17);
  assert.equal(index.unassigned.length, 21);
  assert.equal(allPatternIds(index).length, 58);
  assert.ok(allPatternIds(index).includes('collectui-landing-crypto-01'));
  assert.ok(allPatternIds(index).includes('collectui-hero-crypto-01'));
  assert.ok(allPatternIds(index).includes('collectui-nav-bezier-9f343652'));
  // Live-harvest fill (§33 follow-up): the §33 unassigned landing page
  // moved into agency.landing under its slot id.
  assert.ok(allPatternIds(index).includes('collectui-landing-agency-01'));
  assert.ok(!allPatternIds(index).includes('collectui-landing-page-c5a82260'));
});

test('patterns: --industry resolves by id and by alias, case-insensitive', () => {
  assert.equal(resolveIndustry(index, 'shopping').id, 'shopping');
  assert.equal(resolveIndustry(index, 'ecommerce').id, 'shopping');
  assert.equal(resolveIndustry(index, 'ECommerce').id, 'shopping');
  assert.equal(resolveIndustry(index, 'real estate').id, 'real-estate');
  assert.equal(resolveIndustry(index, 'no-such-industry'), null);
});

test('patterns: brief-detected industry needs an exact vibe_industries match', () => {
  assert.equal(industryForVibe(index, 'online store / eCommerce').id, 'shopping');
  assert.equal(industryForVibe(index, 'developer products / SaaS').id, 'saas');
  assert.equal(industryForVibe(index, 'developer tools / productivity').id, 'saas');
  assert.equal(industryForVibe(index, 'online store'), null);
  assert.equal(industryForVibe(index, 'something else entirely'), null);
});

test('patterns: a hero/nav type applies only when it is exactly a generator variant (V2-1163)', () => {
  assert.equal(variantForHero({ hero_type: 'split' }), 'split');
  assert.equal(variantForHero({ hero_type: 'centered' }), 'centered');
  assert.equal(variantForHero({ hero_type: 'floating-pill' }), null);
  assert.equal(variantForHero({ hero_type: 'not verifiable by text fetch — needs live browser' }), null);
  assert.equal(variantForHero(null), null);
  assert.equal(variantForNav({ nav_type: 'edge' }), 'edge');
  assert.equal(variantForNav({ nav_type: 'minimal' }), 'minimal');
  assert.equal(variantForNav({ nav_type: 'floating pill/chip nav showing the current heading (scroll-driven)' }), null);
  assert.equal(variantForNav({ nav_type: 'top bar with travelling active indicator (Bézier curve path)' }), null);
  assert.equal(variantForNav(null), null);
});

test('patterns: --industry crypto names its three recorded patterns and the two gaps (V2-1162)', () => {
  const r = resolvePatterns(index, { industryName: 'crypto' });
  assert.equal(r.error, null);
  assert.equal(r.industry.id, 'crypto');
  assert.equal(r.how, 'explicit');
  assert.deepEqual(r.applied, []);
  assert.deepEqual(r.gaps, ['navigation', 'footer']);
  assert.deepEqual(r.typeGaps, [{ part: 'hero', id: 'collectui-hero-crypto-01' }]);
  assert.match(r.line, /Patterns: crypto — /);
  assert.match(r.line, /landing collectui-landing-crypto-01/);
  assert.match(r.line, /hero collectui-hero-crypto-01/);
  assert.match(r.line, /cta collectui-cta-crypto-01/);
  assert.match(r.line, /navigation none recorded/);
  assert.match(r.line, /Gaps filled by vibe defaults: navigation; footer/);
  assert.match(r.line, /Type not applied \(no template variant yet\): hero \(collectui-hero-crypto-01\)/);
});

test('patterns: brief-detected shopping names its footer + CTA patterns and the three gaps (V2-1161, V2-1166)', () => {
  const r = resolvePatterns(index, { vibeIndustry: 'online store / eCommerce' });
  assert.equal(r.error, null);
  assert.equal(r.industry.id, 'shopping');
  assert.equal(r.how, 'brief-detected');
  assert.deepEqual(r.applied, []);
  assert.deepEqual(r.gaps, ['landing', 'hero', 'navigation']);
  assert.deepEqual(r.typeGaps, []);
  assert.match(r.line, /Patterns: shopping — /);
  assert.match(r.line, /landing none recorded; hero none recorded; navigation none recorded; footer collectui-footer-shopping-01; cta collectui-cta-shopping-01/);
  assert.match(r.line, /Gaps filled by vibe defaults: landing; hero; navigation/);
});

test('patterns: a recorded hero type applies on real data, a recorded nav type is a named gap (V2-1163)', () => {
  // Finance: the live hero pattern is a split hero, so it applies;
  // finance has no nav pattern, so navigation is the only gap.
  const fin = resolvePatterns(index, { industryName: 'finance' });
  assert.deepEqual(fin.applied, [{ part: 'hero', id: 'collectui-hero-finance-01', variant: 'split' }]);
  assert.deepEqual(fin.gaps, ['navigation']);
  assert.deepEqual(fin.typeGaps, []);
  // SaaS: all five parts recorded. The hero (centered) applies; the
  // nav is a sidebar, which has no generator variant — a named gap.
  const saas = resolvePatterns(index, { industryName: 'saas' });
  assert.deepEqual(saas.gaps, []);
  assert.deepEqual(saas.applied, [{ part: 'hero', id: 'collectui-hero-saas-01', variant: 'centered' }]);
  assert.deepEqual(saas.typeGaps, [{ part: 'navigation', id: 'collectui-navigation-saas-01' }]);
});

test('patterns: the three found nav designs are live-browser verified in unassigned (live harvest)', () => {
  const bezier = index.unassigned.find((u) => u.id === 'collectui-nav-bezier-9f343652');
  assert.equal(bezier.verified, 'live-browser');
  const projects = index.unassigned.find((u) => u.id === 'collectui-nav-projects-67e80690');
  assert.equal(projects.verified, 'live-browser');
  const gooey = index.unassigned.find((u) => u.id === 'collectui-nav-gooey-1859d1a8');
  assert.equal(gooey.verified, 'live-browser');
  // The other six §33 nav designs were NOT seen live — still sheet-only.
  const gliding = index.unassigned.find((u) => u.id === 'collectui-nav-gliding-bf71a0fa');
  assert.equal(gliding.verified, 'third-party-sheet');
  assert.match(gliding.live_check, /NOT seen/);
});

test('patterns: unknown --industry errors naming the known ids (V2-1160)', () => {
  const r = resolvePatterns(index, { industryName: 'bogus' });
  assert.match(r.error, /no industry "bogus"/);
  assert.match(r.error, /shopping/);
  assert.match(r.error, /crypto/);
});

test('patterns: no matching industry falls back with a named line, never a wrong industry (V2-1166)', () => {
  const r = resolvePatterns(index, { vibeIndustry: 'a vibe no index entry knows' });
  assert.equal(r.industry, null);
  assert.equal(r.how, 'none');
  assert.deepEqual(r.gaps, [...PARTS]);
  assert.match(r.line, /no industry entry matches this vibe/);
});

test('patterns: CLI lists an industry, and exits 2 on an unknown one (V2-1165)', () => {
  const crypto = runPatterns(['--industry', 'crypto']);
  assert.equal(crypto.status, 0, crypto.stderr || crypto.stdout);
  assert.match(crypto.stdout, /Industry: crypto \(Crypto \/ Web3\)/);
  assert.match(crypto.stdout, /landing: collectui-landing-crypto-01/);
  assert.match(crypto.stdout, /hero: collectui-hero-crypto-01/);
  assert.match(crypto.stdout, /navigation: none recorded/);
  const bogus = runPatterns(['--industry', 'bogus']);
  assert.equal(bogus.status, 2, bogus.stdout || bogus.stderr);
  assert.match(bogus.stderr, /no industry "bogus"/);
  const all = runPatterns([]);
  assert.equal(all.status, 0, all.stderr || all.stdout);
  assert.match(all.stdout, /shopping \(Shopping \/ eCommerce\)/);
  assert.match(all.stdout, /Unassigned designs \(industry unverified\): 21/);
  const json = runPatterns(['--industry', 'shopping', '--json']);
  assert.equal(json.status, 0, json.stderr || json.stdout);
  assert.equal(JSON.parse(json.stdout).id, 'shopping');
});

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
  mergeSupplements,
  resolveIndustry,
  industryForVibe,
  variantForHero,
  variantForNav,
  variantForPart,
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

test('patterns: the index loads with 17 industries and 414 unassigned designs', () => {
  assert.equal(index.industries.length, 17);
  // §36: the loader overlays the supplements file — 21 main-file
  // unassigned + 393 supplements alternates.
  assert.equal(index.unassigned.length, 414);
  assert.equal(allPatternIds(index).length, 474);
  assert.ok(allPatternIds(index).includes('collectui-landing-crypto-01'));
  assert.ok(allPatternIds(index).includes('collectui-hero-crypto-01'));
  assert.ok(allPatternIds(index).includes('collectui-nav-bezier-9f343652'));
  // Live-harvest fill (§33 follow-up): the §33 unassigned landing page
  // moved into agency.landing under its slot id.
  assert.ok(allPatternIds(index).includes('collectui-landing-agency-01'));
  assert.ok(!allPatternIds(index).includes('collectui-landing-page-c5a82260'));
  // §36: supplements fills + alternates are known ids too.
  assert.ok(allPatternIds(index).includes('supp-land-p12-05'));
  assert.ok(allPatternIds(index).includes('supp-nav2-editorial-01'));
  assert.ok(allPatternIds(index).includes('supp-cta-food-01'));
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
  // §36: the new hero variants, by exact recorded type string.
  assert.equal(variantForHero({ hero_type: 'teal lake + phones hero' }), 'photo-phones');
  assert.equal(variantForHero({ hero_type: 'interior-photos hero' }), 'photo-trio');
  assert.equal(variantForHero({ hero_type: 'blue-wireframe hero' }), 'wireframe');
  assert.equal(variantForHero({ hero_type: 'piano-at-dusk hero' }), 'photo');
  assert.equal(variantForHero({ hero_type: 'mountain-landscape hero' }), 'photo');
  assert.equal(variantForHero({ hero_type: 'diamond-wireframe hero' }), 'wireframe');
  assert.equal(variantForHero({ hero_type: 'dashboard hero' }), null);
  assert.equal(variantForHero({ hero_type: 'phone-mockup hero' }), null);
  assert.equal(variantForNav({ nav_type: 'edge' }), 'edge');
  assert.equal(variantForNav({ nav_type: 'minimal' }), 'minimal');
  // §34: the recorded nav types outside the original three now have
  // variants of their own — exact type strings, never a remap.
  assert.equal(variantForNav({ nav_type: 'sidebar' }), 'sidebar');
  assert.equal(variantForNav({ nav_type: 'top pill nav with image-filling dropdown' }), 'media-dropdown');
  assert.equal(variantForNav({ nav_type: 'fixed floating black pill nav' }), 'floating-pill');
  assert.equal(variantForNav({ nav_type: 'command palette (Cmd+K wayfinding)' }), 'command-palette');
  assert.equal(variantForNav({ nav_type: 'top bar (PlayStation-themed)' }), null);
  assert.equal(variantForNav({ nav_type: 'floating pill/chip nav showing the current heading (scroll-driven)' }), null);
  assert.equal(variantForNav({ nav_type: 'top bar with travelling active indicator (Bézier curve path)' }), null);
  // §36: the new nav variants, by exact recorded type string.
  assert.equal(variantForNav({ nav_type: 'sticky in-article table of contents / section navigation' }), 'toc');
  assert.equal(variantForNav({ nav_type: 'top header navigation with dropdown mega-menu' }), 'mega-menu');
  assert.equal(variantForNav({ nav_type: 'left sidebar navigation' }), 'sidebar');
  assert.equal(variantForNav({ nav_type: 'dual sidebar navigation' }), 'dual-sidebar');
  assert.equal(variantForNav({ nav_type: 'right-side table of contents (documentation TOC)' }), 'toc');
  assert.equal(variantForNav({ nav_type: 'collapsible sidebar navigation (icon-only vs. expanded)' }), 'collapsible-sidebar');
  assert.equal(variantForNav({ nav_type: 'unverified — type not stated in any review; needs live view' }), null);
  assert.equal(variantForNav(null), null);
});

test('patterns: landing/footer/CTA apply by recorded pattern id, never by a type guess (V2-1167–V2-1169)', () => {
  // Landing has no type field at all — the id decides.
  assert.equal(variantForPart('landing', { id: 'collectui-landing-saas-01' }), 'full-bleed-frame');
  assert.equal(variantForPart('landing', { id: 'collectui-landing-finance-01' }), 'ribbon-dashboard');
  assert.equal(variantForPart('landing', { id: 'collectui-landing-startup-01' }), 'waitlist-photo-hero');
  assert.equal(variantForPart('landing', { id: 'collectui-landing-crypto-01' }), null);
  assert.equal(variantForPart('landing', { id: 'collectui-landing-real-estate-01' }), null);
  // §36: the supplements fills, by id.
  assert.equal(variantForPart('landing', { id: 'supp-land-p12-05' }), 'product-grid');
  assert.equal(variantForPart('landing', { id: 'supp-land-p10-24' }), 'product-hero');
  assert.equal(variantForPart('landing', { id: 'supp-land-p7-22' }), 'framed-photo-hero');
  assert.equal(variantForPart('landing', { id: 'supp-land-p3-03' }), 'phone-hero');
  assert.equal(variantForPart('landing', { id: 'supp-land-p9-07' }), 'photo-hero');
  // Footer by id.
  assert.equal(variantForPart('footer', { id: 'collectui-footer-saas-01' }), 'giant-wordmark');
  assert.equal(variantForPart('footer', { id: 'collectui-footer-shopping-01' }), 'newsletter-sitemap');
  assert.equal(variantForPart('footer', { id: 'collectui-footer-ai-tools-01' }), 'giant-striped-wordmark');
  // §36: the supplements footer fills.
  assert.equal(variantForPart('footer', { id: 'supp-foot-p2-20' }), 'photo-sitemap');
  assert.equal(variantForPart('footer', { id: 'supp-foot-p3-08' }), 'sitemap-columns');
  assert.equal(variantForPart('footer', { id: 'supp-foot-p3-09' }), 'giant-wordmark');
  assert.equal(variantForPart('footer', { id: 'supp-foot-p3-10' }), 'giant-wordmark-newsletter');
  // CTA reuses "modal" for two different designs — the id, not the
  // type, separates them: health gets the copy-link modal, crypto
  // gets the approval modal in a phone mockup.
  assert.equal(variantForPart('cta', { id: 'collectui-cta-health-01' }), 'modal');
  assert.equal(variantForPart('cta', { id: 'collectui-cta-crypto-01' }), 'approval-modal');
  assert.equal(variantForPart('cta', { id: 'collectui-cta-saas-01' }), 'pricing-offer');
  // §36: the supplements CTA fills — and the two unverifiable ones
  // stay named-only (no variant).
  assert.equal(variantForPart('cta', { id: 'supp-cta-travel-01' }), 'image-card');
  assert.equal(variantForPart('cta', { id: 'supp-cta-editorial-01' }), 'newsletter-signup');
  assert.equal(variantForPart('cta', { id: 'supp-cta-food-01' }), null);
  assert.equal(variantForPart('cta', { id: 'supp-cta-agency-01' }), null);
  // A wrong part never matches, and an unknown id never applies.
  assert.equal(variantForPart('footer', { id: 'collectui-cta-saas-01' }), null);
  assert.equal(variantForPart('cta', { id: 'collectui-cta-no-such-01' }), null);
  assert.equal(variantForPart('landing', null), null);
});

test('patterns: --industry crypto applies its footer + CTA and names landing + hero + navigation as type gaps (V2-1162, V2-1167–V2-1169, §36)', () => {
  const r = resolvePatterns(index, { industryName: 'crypto' });
  assert.equal(r.error, null);
  assert.equal(r.industry.id, 'crypto');
  assert.equal(r.how, 'explicit');
  // §34: the crypto CTA has a variant now (approval modal), so it
  // applies; landing + hero stay type gaps (layout not verifiable).
  // §36: the crypto footer applies as sitemap columns, and the
  // ConsenSys nav (layout not verifiable) joins the type gaps.
  assert.deepEqual(r.applied, [
    { part: 'footer', id: 'supp-foot-p3-08', variant: 'sitemap-columns' },
    { part: 'cta', id: 'collectui-cta-crypto-01', variant: 'approval-modal' },
  ]);
  assert.deepEqual(r.gaps, []);
  assert.deepEqual(r.typeGaps, [
    { part: 'landing', id: 'collectui-landing-crypto-01' },
    { part: 'hero', id: 'collectui-hero-crypto-01' },
    { part: 'navigation', id: 'supp-nav-crypto-01' },
  ]);
  assert.match(r.line, /Patterns: crypto — /);
  assert.match(r.line, /landing collectui-landing-crypto-01/);
  assert.match(r.line, /hero collectui-hero-crypto-01/);
  assert.match(r.line, /navigation supp-nav-crypto-01/);
  assert.match(r.line, /footer supp-foot-p3-08 → sitemap-columns/);
  assert.match(r.line, /cta collectui-cta-crypto-01 → approval-modal/);
  assert.match(r.line, /Gaps filled by vibe defaults: none/);
  assert.match(r.line, /Type not applied \(no template variant yet\): landing \(collectui-landing-crypto-01\); hero \(collectui-hero-crypto-01\); navigation \(supp-nav-crypto-01\)/);
});

test('patterns: brief-detected shopping applies its landing + footer + CTA and names the two gaps (V2-1161, V2-1166, V2-1168–V2-1169, §36)', () => {
  const r = resolvePatterns(index, { vibeIndustry: 'online store / eCommerce' });
  assert.equal(r.error, null);
  assert.equal(r.industry.id, 'shopping');
  assert.equal(r.how, 'brief-detected');
  // §34: shopping's two recorded patterns now apply — footer as a
  // newsletter + sitemap band, CTA as a button pair. §36: the
  // landing applies too (AI Lighting product grid).
  assert.deepEqual(r.applied, [
    { part: 'landing', id: 'supp-land-p12-05', variant: 'product-grid' },
    { part: 'footer', id: 'collectui-footer-shopping-01', variant: 'newsletter-sitemap' },
    { part: 'cta', id: 'collectui-cta-shopping-01', variant: 'button-pair' },
  ]);
  assert.deepEqual(r.gaps, ['hero', 'navigation']);
  assert.deepEqual(r.typeGaps, []);
  assert.match(r.line, /Patterns: shopping — /);
  assert.match(r.line, /landing supp-land-p12-05 → product-grid; hero none recorded; navigation none recorded; footer collectui-footer-shopping-01 → newsletter-sitemap; cta collectui-cta-shopping-01 → button-pair/);
  assert.match(r.line, /Gaps filled by vibe defaults: hero; navigation/);
});

test('patterns: a recorded hero type applies on real data — finance applies four, SaaS is all five (V2-1163, V2-1167–V2-1170)', () => {
  // Finance: the live hero pattern is a split hero, so it applies;
  // §34 adds the landing ribbon, the band footer and the banner CTA
  // — finance has no nav pattern, so navigation is the only gap.
  const fin = resolvePatterns(index, { industryName: 'finance' });
  assert.deepEqual(fin.applied, [
    { part: 'landing', id: 'collectui-landing-finance-01', variant: 'ribbon-dashboard' },
    { part: 'hero', id: 'collectui-hero-finance-01', variant: 'split' },
    { part: 'footer', id: 'collectui-footer-finance-01', variant: 'band' },
    { part: 'cta', id: 'collectui-cta-finance-01', variant: 'banner-cards' },
  ]);
  assert.deepEqual(fin.gaps, ['navigation']);
  assert.deepEqual(fin.typeGaps, []);
  // SaaS: all five parts recorded, all five applied — the first
  // industry with no gap and no type gap at all.
  const saas = resolvePatterns(index, { industryName: 'saas' });
  assert.deepEqual(saas.gaps, []);
  assert.deepEqual(saas.applied, [
    { part: 'landing', id: 'collectui-landing-saas-01', variant: 'full-bleed-frame' },
    { part: 'hero', id: 'collectui-hero-saas-01', variant: 'centered' },
    { part: 'navigation', id: 'collectui-navigation-saas-01', variant: 'sidebar' },
    { part: 'footer', id: 'collectui-footer-saas-01', variant: 'giant-wordmark' },
    { part: 'cta', id: 'collectui-cta-saas-01', variant: 'pricing-offer' },
  ]);
  assert.deepEqual(saas.typeGaps, []);
  assert.equal(saas.line, 'Patterns: saas — landing collectui-landing-saas-01 → full-bleed-frame; hero collectui-hero-saas-01 → centered; navigation collectui-navigation-saas-01 → sidebar; footer collectui-footer-saas-01 → giant-wordmark; cta collectui-cta-saas-01 → pricing-offer. Gaps filled by vibe defaults: none.');
});

test('patterns: store mode applies footer + CTA only and names the rest as store chrome (V2-1167–V2-1169)', () => {
  const saas = resolvePatterns(index, { industryName: 'saas', store: true });
  assert.deepEqual(saas.applied, [
    { part: 'footer', id: 'collectui-footer-saas-01', variant: 'giant-wordmark' },
    { part: 'cta', id: 'collectui-cta-saas-01', variant: 'pricing-offer' },
  ]);
  assert.deepEqual(saas.gaps, []);
  assert.deepEqual(saas.typeGaps, []);
  assert.deepEqual(saas.storeSkipped, [
    { part: 'landing', id: 'collectui-landing-saas-01' },
    { part: 'hero', id: 'collectui-hero-saas-01' },
    { part: 'navigation', id: 'collectui-navigation-saas-01' },
  ]);
  assert.equal(saas.line, 'Patterns: saas — landing collectui-landing-saas-01 (store page — standard store chrome); hero collectui-hero-saas-01 (store page — standard store chrome); navigation collectui-navigation-saas-01 (store page — standard store chrome); footer collectui-footer-saas-01 → giant-wordmark; cta collectui-cta-saas-01 → pricing-offer. Gaps filled by vibe defaults: none. Store page — standard store chrome: landing (collectui-landing-saas-01); hero (collectui-hero-saas-01); navigation (collectui-navigation-saas-01).');
  // Shopping on a store page: its two patterns still apply, the
  // landing is store-skipped (§36: it is recorded now), and the
  // two unrecorded parts stay gaps, not store-skipped.
  const shop = resolvePatterns(index, { industryName: 'shopping', store: true });
  assert.deepEqual(shop.applied, [
    { part: 'footer', id: 'collectui-footer-shopping-01', variant: 'newsletter-sitemap' },
    { part: 'cta', id: 'collectui-cta-shopping-01', variant: 'button-pair' },
  ]);
  assert.deepEqual(shop.gaps, ['hero', 'navigation']);
  assert.deepEqual(shop.storeSkipped, [{ part: 'landing', id: 'supp-land-p12-05' }]);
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
  assert.match(crypto.stdout, /navigation: supp-nav-crypto-01/);
  assert.match(crypto.stdout, /footer: supp-foot-p3-08/);
  const bogus = runPatterns(['--industry', 'bogus']);
  assert.equal(bogus.status, 2, bogus.stdout || bogus.stderr);
  assert.match(bogus.stderr, /no industry "bogus"/);
  const all = runPatterns([]);
  assert.equal(all.status, 0, all.stderr || all.stdout);
  assert.match(all.stdout, /shopping \(Shopping \/ eCommerce\)/);
  assert.match(all.stdout, /Unassigned designs \(industry unverified\): 414/);
  const json = runPatterns(['--industry', 'shopping', '--json']);
  assert.equal(json.status, 0, json.stderr || json.stdout);
  assert.equal(JSON.parse(json.stdout).id, 'shopping');
});

test('patterns: §36 — every industry with a supplements fill resolves to its new variants (V2-1175–V2-1179)', () => {
  // Travel: all five parts apply — the first industry to do so
  // from supplements alone (nav + footer were §33, the other three
  // are §36).
  const travel = resolvePatterns(index, { industryName: 'travel' });
  assert.deepEqual(travel.applied, [
    { part: 'landing', id: 'supp-land-p10-06', variant: 'phone-hero' },
    { part: 'hero', id: 'supp-hero-p6-129', variant: 'photo-phones' },
    { part: 'navigation', id: 'collectui-navigation-travel-01', variant: 'media-dropdown' },
    { part: 'footer', id: 'collectui-footer-travel-01', variant: 'landmark-band' },
    { part: 'cta', id: 'supp-cta-travel-01', variant: 'image-card' },
  ]);
  assert.deepEqual(travel.gaps, []);
  assert.deepEqual(travel.typeGaps, []);
  // Food: the landing applies, the pizza-amici CTA stays named-only.
  const food = resolvePatterns(index, { industryName: 'food' });
  assert.deepEqual(food.applied, [{ part: 'landing', id: 'supp-land-p10-24', variant: 'product-hero' }]);
  assert.deepEqual(food.gaps, ['hero', 'navigation', 'footer']);
  assert.deepEqual(food.typeGaps, [{ part: 'cta', id: 'supp-cta-food-01' }]);
  // Fitness: the orange-frame photo hero applies.
  const fitness = resolvePatterns(index, { industryName: 'fitness' });
  assert.deepEqual(fitness.applied, [{ part: 'landing', id: 'supp-land-p7-22', variant: 'framed-photo-hero' }]);
  assert.deepEqual(fitness.gaps, ['hero', 'navigation', 'footer', 'cta']);
  assert.deepEqual(fitness.typeGaps, []);
  // Health: the phone hero + photo-sitemap footer join the split
  // hero and modal CTA.
  const health = resolvePatterns(index, { industryName: 'health' });
  assert.deepEqual(health.applied, [
    { part: 'landing', id: 'supp-land-p3-03', variant: 'phone-hero' },
    { part: 'hero', id: 'collectui-hero-health-01', variant: 'split' },
    { part: 'footer', id: 'supp-foot-p2-20', variant: 'photo-sitemap' },
    { part: 'cta', id: 'collectui-cta-health-01', variant: 'modal' },
  ]);
  assert.deepEqual(health.gaps, ['navigation']);
  // Real-estate: the interior-photos hero + photo-sitemap footer;
  // the landing stays a type gap.
  const re = resolvePatterns(index, { industryName: 'real-estate' });
  assert.deepEqual(re.applied, [
    { part: 'hero', id: 'supp-hero-p6-143', variant: 'photo-trio' },
    { part: 'footer', id: 'supp-foot-p2-14', variant: 'photo-sitemap' },
  ]);
  assert.deepEqual(re.gaps, ['navigation', 'cta']);
  assert.deepEqual(re.typeGaps, [{ part: 'landing', id: 'collectui-landing-real-estate-01' }]);
  // Education: the wireframe hero + giant-wordmark footer join the
  // progress-card CTA; the landing stays a type gap.
  const edu = resolvePatterns(index, { industryName: 'education' });
  assert.deepEqual(edu.applied, [
    { part: 'hero', id: 'supp-hero-p3-69', variant: 'wireframe' },
    { part: 'footer', id: 'supp-foot-p3-09', variant: 'giant-wordmark' },
    { part: 'cta', id: 'collectui-cta-education-01', variant: 'progress-card' },
  ]);
  assert.deepEqual(edu.gaps, ['navigation']);
  assert.deepEqual(edu.typeGaps, [{ part: 'landing', id: 'collectui-landing-education-01' }]);
  // Agency: the Twohands CTA stays named-only; the other four apply.
  const agency = resolvePatterns(index, { industryName: 'agency' });
  assert.deepEqual(agency.gaps, []);
  assert.deepEqual(agency.typeGaps, [{ part: 'cta', id: 'supp-cta-agency-01' }]);
  // Wellness: the dark product hero + giant-wordmark-newsletter
  // footer join the duo-cards CTA.
  const wellness = resolvePatterns(index, { industryName: 'wellness' });
  assert.deepEqual(wellness.applied, [
    { part: 'landing', id: 'supp-land-p6-03', variant: 'product-hero' },
    { part: 'footer', id: 'supp-foot-p3-10', variant: 'giant-wordmark-newsletter' },
    { part: 'cta', id: 'collectui-cta-wellness-01', variant: 'duo-cards' },
  ]);
  assert.deepEqual(wellness.gaps, ['hero', 'navigation']);
  // Editorial: the photo hero, the sticky TOC nav and the
  // newsletter-signup CTA apply; the footer is the only gap.
  const editorial = resolvePatterns(index, { industryName: 'editorial' });
  assert.deepEqual(editorial.applied, [
    { part: 'landing', id: 'supp-land-p9-07', variant: 'photo-hero' },
    { part: 'hero', id: 'collectui-hero-editorial-01', variant: 'editorial' },
    { part: 'navigation', id: 'supp-nav2-editorial-01', variant: 'toc' },
    { part: 'cta', id: 'supp-cta-editorial-01', variant: 'newsletter-signup' },
  ]);
  assert.deepEqual(editorial.gaps, ['footer']);
  // Entertainment: the film hero + photo-sitemap footer join the
  // black-type landing and the app-banner CTA.
  const ent = resolvePatterns(index, { industryName: 'entertainment' });
  assert.deepEqual(ent.applied, [
    { part: 'landing', id: 'collectui-landing-entertainment-01', variant: 'black-type-hero' },
    { part: 'hero', id: 'supp-hero-p6-125', variant: 'photo' },
    { part: 'footer', id: 'supp-foot-p3-02', variant: 'photo-sitemap' },
    { part: 'cta', id: 'collectui-cta-entertainment-01', variant: 'app-banner' },
  ]);
  assert.deepEqual(ent.gaps, ['navigation']);
});

test('patterns: §36 — the supplements overlay fills null slots only and never overwrites (V2-1180)', () => {
  // A synthetic index: one industry with a filled slot and a null
  // slot. The real supplements file's shopping fill must land on
  // the null slot and must NOT overwrite the filled one.
  const base = {
    industries: [
      { id: 'shopping', aliases: [], name: 'Shopping', vibe_industries: [], patterns: { landing: null, hero: null, navigation: null, footer: { id: 'main-footer', footer_type: 'band' }, cta: null } },
    ],
    unassigned: [{ id: 'main-unassigned-01' }],
  };
  const merged = mergeSupplements(base);
  // The supplements shopping landing lands on the null slot.
  assert.equal(merged.industries[0].patterns.landing.id, 'supp-land-p12-05');
  // The filled footer slot is untouched (no overwrite).
  assert.equal(merged.industries[0].patterns.footer.id, 'main-footer');
  // The base index is not mutated (mergeSupplements is pure).
  assert.equal(base.industries[0].patterns.landing, null);
  assert.equal(base.unassigned.length, 1);
  // Supplements unassigned append, deduped by id.
  assert.ok(merged.unassigned.some((u) => u.id === 'supp-land-p3-07'));
  assert.equal(merged.unassigned.filter((u) => u.id === 'main-unassigned-01').length, 1);
  // The merged index still resolves shopping the same way.
  const r = resolvePatterns(merged, { industryName: 'shopping' });
  assert.deepEqual(r.applied.map((a) => a.variant), ['product-grid']);
});

test('patterns: §36 — alternate registrations apply on promotion, and unmapped alternates stay gaps (V2-1181)', () => {
  // A sample from each registered family.
  assert.equal(variantForPart('landing', { id: 'supp-land-p3-04' }), 'phone-hero');
  assert.equal(variantForPart('landing', { id: 'supp-land-p3-07' }), 'photo-hero');
  assert.equal(variantForPart('landing', { id: 'supp-land-p5-12' }), 'panel-hero');
  assert.equal(variantForPart('landing', { id: 'supp-land-p3-01' }), 'black-type-hero');
  assert.equal(variantForPart('landing', { id: 'supp-land-p11-24' }), 'product-hero');
  assert.equal(variantForPart('landing', { id: 'supp-land-p4-03' }), 'waitlist-photo-hero');
  assert.equal(variantForPart('footer', { id: 'supp-foot-p2-17' }), 'newsletter-sitemap');
  assert.equal(variantForPart('footer', { id: 'supp-foot-p2-09' }), 'giant-wordmark-newsletter');
  assert.equal(variantForPart('footer', { id: 'supp-foot-p2-01' }), 'giant-wordmark');
  assert.equal(variantForPart('footer', { id: 'supp-foot-p3-07' }), 'sitemap-columns');
  assert.equal(variantForPart('footer', { id: 'supp-foot-p2-23' }), 'photo-sitemap');
  assert.equal(variantForPart('footer', { id: 'supp-foot-p2-21' }), 'cta-sitemap');
  assert.equal(variantForPart('footer', { id: 'supp-foot-p2-12' }), 'band');
  assert.equal(variantForPart('cta', { id: 'supp-cta-ai-tools-alt-02' }), 'pricing-offer');
  assert.equal(variantForPart('cta', { id: 'supp-cta-crypto-alt-01' }), 'pricing-offer');
  // The registered alternates are still unassigned in the index —
  // registering them changes no build until one is promoted.
  const un = index.unassigned.map((u) => u.id);
  assert.ok(un.includes('supp-land-p3-04'));
  assert.ok(un.includes('supp-foot-p2-17'));
  // Unmapped alternates have no variant: a photo-strip hero, a
  // settings-page footer, an unverified nav, a call-to-buy CTA.
  assert.equal(variantForPart('landing', { id: 'supp-land-p6-11' }), null);
  assert.equal(variantForPart('footer', { id: 'supp-foot-p2-04' }), null);
  assert.equal(variantForPart('cta', { id: 'supp-cta-shopping-alt-01' }), null);
  assert.equal(variantForNav({ nav_type: 'unverified — type not stated in any review; needs live view' }), null);
  assert.equal(variantForHero({ hero_type: 'dashboard hero' }), null);
});

#!/usr/bin/env node
/* CollectUI industry patterns — pure library (§33, V2-1160–V2-1166).
 * Zero dependencies, Node 18+. No top-level side effects, so the
 * generate, the check and the `v2 patterns` command can all import
 * it: the index is the single source of truth
 * (staging/references/industry-patterns.json).
 *
 * An industry resolves two ways: an explicit --industry (by id or
 * alias) or the vibe entry's industry string (exact match on the
 * index's vibe_industries list — no token guessing, so a vibe never
 * lands in the wrong industry). A part with no recorded pattern falls
 * back to vibe defaults and is named as a gap (V2-1166) — the build
 * never borrows another industry's pattern silently.
 *
 * A recorded hero/nav pattern is APPLIED only when its type is
 * exactly an existing generator variant (hero: standard / centered /
 * split / editorial — §36 adds photo-phones / photo-trio /
 * wireframe / photo via HERO_TYPE_TO_VARIANT; nav: edge / centered /
 * minimal / sidebar / media-dropdown / floating-pill /
 * command-palette — §34 extended the nav list, §36 adds toc /
 * mega-menu / dual-sidebar / collapsible-sidebar). Any other type —
 * including "not verifiable" — is a named type gap ("no template
 * variant yet"), never silently remapped to the closest variant
 * (V2-1163). Landing, footer and CTA apply by recorded pattern id
 * (§34, V2-1167–V2-1169; §36, V2-1175–V2-1179): the index carries
 * no landing type field at all, and CTA reuses "modal" for two
 * different designs, so an id map — never a type guess — decides
 * the variant. The supplements file overlays the main index at
 * load time (§36, V2-1180): fills land on null slots only,
 * alternates append to `unassigned`, and an alternate whose
 * recorded type matches a variant is registered so it applies when
 * promoted into a slot (V2-1181).
 */

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

export const PARTS = ['landing', 'hero', 'navigation', 'footer', 'cta'];
export const HERO_VARIANTS = ['standard', 'centered', 'split', 'editorial', 'photo-phones', 'photo-trio', 'wireframe', 'photo'];
export const NAV_VARIANTS = ['edge', 'centered', 'minimal', 'sidebar', 'media-dropdown', 'floating-pill', 'command-palette', 'toc', 'mega-menu', 'dual-sidebar', 'collapsible-sidebar'];
/* Hero: the recorded type string maps to a generator variant exactly
 * (V2-1177, §36 — the same rule as nav, V2-1163). The four vibe
 * variants map to themselves; the rest are the index's own
 * hero_type strings, verbatim. A type not in this map has no
 * template variant yet (a named type gap). */
export const HERO_TYPE_TO_VARIANT = {
  standard: 'standard',
  centered: 'centered',
  split: 'split',
  editorial: 'editorial',
  'teal lake + phones hero': 'photo-phones',
  'interior-photos hero': 'photo-trio',
  'blue-wireframe hero': 'wireframe',
  'wireframe-head hero': 'wireframe',
  'diamond-wireframe hero': 'wireframe',
  'piano-at-dusk hero': 'photo',
  'koi-pond hero': 'photo',
  'flower-field hero': 'photo',
  'mountain-landscape hero': 'photo',
  'mountain-valley hero': 'photo',
  'clouds/sea hero': 'photo',
  'tunnel-landscape hero': 'photo',
  'motion-blurred dancer hero': 'photo',
  'sunset-lake hero': 'photo',
  'flower + rating hero': 'photo',
  'fiery-photo + stats hero': 'photo',
};
/* Nav: the recorded type string maps to a generator variant exactly
 * (V2-1163, extended §34) — no closest-match remap. The keys are the
 * index's own nav_type strings, verbatim. */
export const NAV_TYPE_TO_VARIANT = {
  edge: 'edge',
  centered: 'centered',
  minimal: 'minimal',
  sidebar: 'sidebar',
  'top pill nav with image-filling dropdown': 'media-dropdown',
  'fixed floating black pill nav': 'floating-pill',
  'command palette (Cmd+K wayfinding)': 'command-palette',
  /* §36: the editorial fill (Chanhee's blog sticky TOC) and the
   * nav p2 alternates — exact type strings, never a remap. The
   * Mintlify TOC is recorded right-side; the template renders the
   * same sticky contents list on the left (a mirror, same
   * structure). */
  'sticky in-article table of contents / section navigation': 'toc',
  'top header navigation with dropdown mega-menu': 'mega-menu',
  'left sidebar navigation': 'sidebar',
  'dual sidebar navigation': 'dual-sidebar',
  'right-side table of contents (documentation TOC)': 'toc',
  'collapsible sidebar navigation (icon-only vs. expanded)': 'collapsible-sidebar',
};
export const LANDING_VARIANTS = ['full-bleed-frame', 'ribbon-dashboard', 'illustration-border', 'panel-hero', 'black-type-hero', 'waitlist-photo-hero', 'product-grid', 'product-hero', 'framed-photo-hero', 'phone-hero', 'photo-hero'];
export const FOOTER_VARIANTS = ['giant-wordmark', 'newsletter-sitemap', 'band', 'landmark-band', 'cta-sitemap', 'giant-striped-wordmark', 'photo-sitemap', 'sitemap-columns', 'giant-wordmark-newsletter'];
export const CTA_VARIANTS = ['button-pair', 'pricing-offer', 'modal', 'banner-cards', 'progress-card', 'approval-modal', 'duo-cards', 'terminal-hero', 'app-banner', 'image-card', 'newsletter-signup'];
/* Landing/footer/CTA apply by recorded pattern id (§34, V2-1167–
 * V2-1169): the index carries no landing type field, and CTA reuses
 * "modal" for two different designs, so an id map — never a type
 * guess — decides the variant. A recorded pattern whose id is not
 * in this map has no template variant yet (a named type gap). */
export const VARIANT_BY_ID = {
  'collectui-landing-saas-01': { part: 'landing', variant: 'full-bleed-frame' },
  'collectui-landing-finance-01': { part: 'landing', variant: 'ribbon-dashboard' },
  'collectui-landing-agency-01': { part: 'landing', variant: 'illustration-border' },
  'collectui-landing-ai-tools-01': { part: 'landing', variant: 'panel-hero' },
  'collectui-landing-entertainment-01': { part: 'landing', variant: 'black-type-hero' },
  'collectui-landing-startup-01': { part: 'landing', variant: 'waitlist-photo-hero' },
  'collectui-footer-shopping-01': { part: 'footer', variant: 'newsletter-sitemap' },
  'collectui-footer-saas-01': { part: 'footer', variant: 'giant-wordmark' },
  'collectui-footer-finance-01': { part: 'footer', variant: 'band' },
  'collectui-footer-travel-01': { part: 'footer', variant: 'landmark-band' },
  'collectui-footer-agency-01': { part: 'footer', variant: 'cta-sitemap' },
  'collectui-footer-ai-tools-01': { part: 'footer', variant: 'giant-striped-wordmark' },
  'collectui-cta-shopping-01': { part: 'cta', variant: 'button-pair' },
  'collectui-cta-saas-01': { part: 'cta', variant: 'pricing-offer' },
  'collectui-cta-health-01': { part: 'cta', variant: 'modal' },
  'collectui-cta-finance-01': { part: 'cta', variant: 'banner-cards' },
  'collectui-cta-education-01': { part: 'cta', variant: 'progress-card' },
  'collectui-cta-crypto-01': { part: 'cta', variant: 'approval-modal' },
  'collectui-cta-wellness-01': { part: 'cta', variant: 'duo-cards' },
  'collectui-cta-ai-tools-01': { part: 'cta', variant: 'terminal-hero' },
  'collectui-cta-entertainment-01': { part: 'cta', variant: 'app-banner' },
  /* §36 (V2-1175–V2-1179): the 23 supplements fills. Landing 7,
   * footer 6, CTA 2 — by recorded id, never by a type guess. The
   * three fills whose layout is not verifiable (pizza-amici
   * food.cta, Twohands agency.cta, ConsenSys crypto.navigation)
   * are NOT here — they stay named-only type gaps (V2-1173). */
  'supp-land-p12-05': { part: 'landing', variant: 'product-grid' },
  'supp-land-p10-24': { part: 'landing', variant: 'product-hero' },
  'supp-land-p7-22': { part: 'landing', variant: 'framed-photo-hero' },
  'supp-land-p3-03': { part: 'landing', variant: 'phone-hero' },
  'supp-land-p10-06': { part: 'landing', variant: 'phone-hero' },
  'supp-land-p6-03': { part: 'landing', variant: 'product-hero' },
  'supp-land-p9-07': { part: 'landing', variant: 'photo-hero' },
  'supp-foot-p2-20': { part: 'footer', variant: 'photo-sitemap' },
  'supp-foot-p2-14': { part: 'footer', variant: 'photo-sitemap' },
  'supp-foot-p3-02': { part: 'footer', variant: 'photo-sitemap' },
  'supp-foot-p3-08': { part: 'footer', variant: 'sitemap-columns' },
  'supp-foot-p3-09': { part: 'footer', variant: 'giant-wordmark' },
  'supp-foot-p3-10': { part: 'footer', variant: 'giant-wordmark-newsletter' },
  'supp-cta-travel-01': { part: 'cta', variant: 'image-card' },
  'supp-cta-editorial-01': { part: 'cta', variant: 'newsletter-signup' },
  /* §36 (V2-1181): alternate registrations — an unassigned
   * alternate whose recorded type clearly matches an existing or
   * §36 variant. These ids are NOT in any slot, so they apply only
   * when promoted into one; registering them changes no build
   * today. Each entry notes what the template does NOT reproduce
   * from the recorded design (a count, a secondary element) where
   * the match is structural but not exact. */
  /* Landing — phone family: the template renders ONE phone mockup;
   * the recorded dual-phone / three-phones designs show more. */
  'supp-land-p3-04': { part: 'landing', variant: 'phone-hero' },
  'supp-land-p3-10': { part: 'landing', variant: 'phone-hero' },
  'supp-land-p7-05': { part: 'landing', variant: 'phone-hero' },
  'supp-land-p8-17': { part: 'landing', variant: 'phone-hero' },
  'supp-land-p11-06': { part: 'landing', variant: 'phone-hero' },
  'supp-land-p11-13': { part: 'landing', variant: 'phone-hero' },
  /* Landing — photo hero: one large photo + headline. Secondary
   * elements (stats bars, icons, an inset video, code panels,
   * measurement notes) are not reproduced. */
  'supp-land-p3-07': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p6-01': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p8-04': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p5-09': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p6-14': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p7-03': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p8-22': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p9-01': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p9-24': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p10-05': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p10-22': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p11-05': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p11-07': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p12-02': { part: 'landing', variant: 'photo-hero' },
  'supp-land-p11-11': { part: 'landing', variant: 'photo-hero' },
  /* Landing — dashboard family: headline + dashboard visual. */
  'supp-land-p5-12': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p5-16': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p6-05': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p6-08': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p6-19': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p6-22': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p8-06': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p8-11': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p8-13': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p8-15': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p8-23': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p9-13': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p9-21': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p11-12': { part: 'landing', variant: 'panel-hero' },
  'supp-land-p12-03': { part: 'landing', variant: 'panel-hero' },
  /* Landing — giant type family: the type IS the hero. Secondary
   * elements (a dancer silhouette, photographs, a document image)
   * are not reproduced. */
  'supp-land-p3-01': { part: 'landing', variant: 'black-type-hero' },
  'supp-land-p3-06': { part: 'landing', variant: 'black-type-hero' },
  'supp-land-p5-06': { part: 'landing', variant: 'black-type-hero' },
  'supp-land-p7-10': { part: 'landing', variant: 'black-type-hero' },
  'supp-land-p8-07': { part: 'landing', variant: 'black-type-hero' },
  'supp-land-p10-04': { part: 'landing', variant: 'black-type-hero' },
  'supp-land-p10-08': { part: 'landing', variant: 'black-type-hero' },
  'supp-land-p10-11': { part: 'landing', variant: 'black-type-hero' },
  'supp-land-p10-14': { part: 'landing', variant: 'black-type-hero' },
  'supp-land-p12-12': { part: 'landing', variant: 'black-type-hero' },
  'supp-land-p9-18': { part: 'landing', variant: 'black-type-hero' },
  /* Landing — product + waitlist. The lamp design's FAQ section is
   * not reproduced; the waitlist design has no photo, so the
   * template's photo slot renders a labelled placeholder. */
  'supp-land-p11-24': { part: 'landing', variant: 'product-hero' },
  'supp-land-p11-16': { part: 'landing', variant: 'product-hero' },
  'supp-land-p4-03': { part: 'landing', variant: 'waitlist-photo-hero' },
  /* Footer — newsletter family. */
  'supp-foot-p2-17': { part: 'footer', variant: 'newsletter-sitemap' },
  'supp-foot-p3-03': { part: 'footer', variant: 'newsletter-sitemap' },
  'supp-foot-p3-05': { part: 'footer', variant: 'newsletter-sitemap' },
  'supp-foot-p3-06': { part: 'footer', variant: 'newsletter-sitemap' },
  'supp-foot-p2-06': { part: 'footer', variant: 'newsletter-sitemap' },
  /* Footer — giant wordmark + newsletter. */
  'supp-foot-p2-09': { part: 'footer', variant: 'giant-wordmark-newsletter' },
  /* Footer — giant wordmark family. */
  'supp-foot-p2-01': { part: 'footer', variant: 'giant-wordmark' },
  'supp-foot-p2-05': { part: 'footer', variant: 'giant-wordmark' },
  'supp-foot-p2-15': { part: 'footer', variant: 'giant-wordmark' },
  'supp-foot-p2-18': { part: 'footer', variant: 'giant-wordmark' },
  'supp-foot-p3-12': { part: 'footer', variant: 'giant-wordmark' },
  'supp-foot-p2-11': { part: 'footer', variant: 'giant-wordmark' },
  'supp-foot-p3-18': { part: 'footer', variant: 'giant-wordmark' },
  'supp-foot-p2-10': { part: 'footer', variant: 'giant-wordmark' },
  /* Footer — sitemap columns only. */
  'supp-foot-p3-07': { part: 'footer', variant: 'sitemap-columns' },
  'supp-foot-p3-15': { part: 'footer', variant: 'sitemap-columns' },
  'supp-foot-p2-24': { part: 'footer', variant: 'sitemap-columns' },
  'supp-foot-p2-02': { part: 'footer', variant: 'sitemap-columns' },
  /* Footer — photo/hero band + sitemap columns. */
  'supp-foot-p2-23': { part: 'footer', variant: 'photo-sitemap' },
  'supp-foot-p3-14': { part: 'footer', variant: 'photo-sitemap' },
  'supp-foot-p2-19': { part: 'footer', variant: 'photo-sitemap' },
  'supp-foot-p2-22': { part: 'footer', variant: 'photo-sitemap' },
  'supp-foot-p2-08': { part: 'footer', variant: 'photo-sitemap' },
  /* Footer — CTA band + sitemap columns; plain band. */
  'supp-foot-p2-21': { part: 'footer', variant: 'cta-sitemap' },
  'supp-foot-p3-16': { part: 'footer', variant: 'cta-sitemap' },
  'supp-foot-p2-12': { part: 'footer', variant: 'band' },
  'supp-foot-p3-04': { part: 'footer', variant: 'band' },
  'supp-foot-p3-11': { part: 'footer', variant: 'band' },
  /* CTA — pricing offer (exact variant-name match on the type). */
  'supp-cta-ai-tools-alt-02': { part: 'cta', variant: 'pricing-offer' },
  'supp-cta-crypto-alt-01': { part: 'cta', variant: 'pricing-offer' },
};

/* §36 (V2-1180): the supplements overlay. The supplements file
 * (staging/references/industry-patterns-supplements.json) holds the
 * fills for slots that are null in the main file, plus the
 * alternates in `unassigned`. mergeSupplements folds them into a
 * loaded index without editing either file on disk: a supplements
 * fill lands only on a null main slot (a conflict keeps the main
 * file's pattern and warns on stderr — the merge never overwrites
 * recorded data), and supplements unassigned entries append after
 * the main file's (deduped by id). The supplements file is optional:
 * when it cannot be read, the main index is returned as-is. The
 * function is pure (it never mutates its argument) so the checker
 * can merge the same way without side effects. */
export function mergeSupplements(index) {
  const merged = {
    ...index,
    industries: (index.industries || []).map((ind) => ({ ...ind, patterns: { ...(ind.patterns || {}) } })),
    unassigned: [...(index.unassigned || [])],
  };
  let supp = null;
  try {
    supp = JSON.parse(readFileSync(join(repoRoot, 'staging', 'references', 'industry-patterns-supplements.json'), 'utf8'));
  } catch {
    return index;
  }
  if (!supp || typeof supp !== 'object') return index;
  const seenUnassigned = new Set(merged.unassigned.map((u) => u.id));
  for (const ind of supp.industries || []) {
    const target = merged.industries.find((i) => i.id === ind.id);
    if (!target) continue;
    for (const part of PARTS) {
      const p = ind.patterns && ind.patterns[part];
      if (!p) continue;
      if (target.patterns[part]) {
        console.error(`Warning: supplements pattern "${p.id}" for ${ind.id}.${part} conflicts with the main file's "${target.patterns[part].id}" — keeping the main file's pattern.`);
        continue;
      }
      target.patterns[part] = p;
    }
  }
  for (const u of supp.unassigned || []) {
    if (u && u.id && !seenUnassigned.has(u.id)) {
      merged.unassigned.push(u);
      seenUnassigned.add(u.id);
    }
  }
  return merged;
}

export function loadIndustryPatterns() {
  const file = join(repoRoot, 'staging', 'references', 'industry-patterns.json');
  if (!existsSync(file)) {
    console.error(`Error: industry-patterns index not found at "${file}".`);
    process.exit(2);
  }
  try {
    const index = JSON.parse(readFileSync(file, 'utf8'));
    // §36: the supplements overlay (fills into null slots only,
    // alternates appended) — the data merge at push time is a
    // no-op behaviour-wise once this runs.
    return mergeSupplements(index);
  } catch (e) {
    console.error(`Error: cannot read the industry-patterns index "${file}" (${e.message}).`);
    process.exit(2);
  }
}

export function normName(s) {
  return String(s || '').trim().toLowerCase();
}

export function knownIndustryIds(index) {
  return (index.industries || []).map((i) => i.id);
}

/* --industry <name>: by id, then by alias (case-insensitive). */
export function resolveIndustry(index, name) {
  const want = normName(name);
  const list = index.industries || [];
  return list.find((i) => normName(i.id) === want)
    || list.find((i) => (i.aliases || []).some((a) => normName(a) === want))
    || null;
}

/* Brief-detected industry: the vibe entry's industry string must
 * match an index entry's vibe_industries list exactly. No token
 * guessing — a near miss is a fallback, not a wrong industry. */
export function industryForVibe(index, vibeIndustry) {
  const want = normName(vibeIndustry);
  for (const ind of index.industries || []) {
    if ((ind.vibe_industries || []).some((v) => normName(v) === want)) return ind;
  }
  return null;
}

export function variantForHero(pattern) {
  if (!pattern || typeof pattern.hero_type !== 'string') return null;
  return HERO_TYPE_TO_VARIANT[pattern.hero_type.trim()] || null;
}

export function variantForNav(pattern) {
  if (!pattern || typeof pattern.nav_type !== 'string') return null;
  return NAV_TYPE_TO_VARIANT[pattern.nav_type.trim()] || null;
}

/* Landing/footer/CTA: the variant is decided by the recorded
 * pattern id, never by a type string (see VARIANT_BY_ID). */
export function variantForPart(part, pattern) {
  if (!pattern || typeof pattern.id !== 'string') return null;
  const hit = VARIANT_BY_ID[pattern.id];
  if (!hit || hit.part !== part) return null;
  return hit.variant;
}

/* Every pattern id the index knows, industries + unassigned — for
 * the checker's V2-1162 (a build may only name ids that exist). */
export function allPatternIds(index) {
  const ids = [];
  for (const ind of index.industries || []) {
    for (const part of PARTS) {
      const p = ind.patterns && ind.patterns[part];
      if (p && p.id) ids.push(p.id);
    }
  }
  for (const u of index.unassigned || []) {
    if (u.id) ids.push(u.id);
  }
  return ids;
}

/* Resolve the industry and work out, per part, what the build
 * follows. Returns:
 *   { industry, how, applied, gaps, typeGaps, storeSkipped, line, error }
 * - how: 'explicit' (--industry) | 'brief-detected' (vibe) | 'none'
 * - applied: [{ part, id, variant }] — every part whose recorded
 *   pattern has a generator variant (hero/nav by exact type,
 *   landing/footer/CTA by recorded id)
 * - gaps: parts with no recorded pattern (vibe defaults fill them)
 * - typeGaps: [{ part, id }] — pattern recorded, type has no variant
 * - storeSkipped: [{ part, id }] — store pages only: a recorded
 *   landing/hero/navigation pattern the fixed store chrome cannot
 *   use (footer/CTA still apply); named in the line, never dropped
 * - line: the one line the build prints and embeds in its output.
 *   An applied part reads "<id> → <variant>"; a store-skipped part
 *   reads "<id> (store page — standard store chrome)".
 * - error: set only when --industry names an unknown industry.
 * With store: true, only footer and CTA apply — the store page keeps
 * its own header, hero and chrome. */
export function resolvePatterns(index, { industryName = null, vibeIndustry = null, store = false } = {}) {
  let industry = null;
  let how = 'none';
  if (industryName) {
    industry = resolveIndustry(index, industryName);
    if (!industry) {
      return { industry: null, how: 'none', applied: [], gaps: [...PARTS], typeGaps: [], storeSkipped: [], line: '', error: `no industry "${industryName}" — known industries: ${knownIndustryIds(index).join(', ') || '(none)'}. See staging/references/industry-patterns.json.` };
    }
    how = 'explicit';
  } else if (vibeIndustry) {
    industry = industryForVibe(index, vibeIndustry);
    how = industry ? 'brief-detected' : 'none';
  }
  if (!industry) {
    return { industry: null, how: 'none', applied: [], gaps: [...PARTS], typeGaps: [], storeSkipped: [], line: 'Patterns: no industry entry matches this vibe — all five parts use vibe defaults.' };
  }
  const patterns = industry.patterns || {};
  const applied = [];
  const gaps = [];
  const typeGaps = [];
  const storeSkipped = [];
  const STORE_PARTS = ['footer', 'cta'];
  for (const part of PARTS) {
    const p = patterns[part];
    if (!p) {
      gaps.push(part);
      continue;
    }
    if (store && !STORE_PARTS.includes(part)) {
      storeSkipped.push({ part, id: p.id });
      continue;
    }
    let v = null;
    if (part === 'hero') v = variantForHero(p);
    else if (part === 'navigation') v = variantForNav(p);
    else v = variantForPart(part, p);
    if (v) applied.push({ part, id: p.id, variant: v });
    else typeGaps.push({ part, id: p.id });
  }
  const named = PARTS.map((part) => {
    const a = applied.find((x) => x.part === part);
    if (a) return `${part} ${a.id} → ${a.variant}`;
    const s = storeSkipped.find((x) => x.part === part);
    if (s) return `${part} ${s.id} (store page — standard store chrome)`;
    return `${part} ${patterns[part] ? patterns[part].id : 'none recorded'}`;
  }).join('; ');
  let line = `Patterns: ${industry.id} — ${named}. Gaps filled by vibe defaults: ${gaps.length ? gaps.join('; ') : 'none'}.`;
  if (typeGaps.length > 0) {
    line += ` Type not applied (no template variant yet): ${typeGaps.map((t) => `${t.part} (${t.id})`).join('; ')}.`;
  }
  if (storeSkipped.length > 0) {
    line += ` Store page — standard store chrome: ${storeSkipped.map((t) => `${t.part} (${t.id})`).join('; ')}.`;
  }
  return { industry, how, applied, gaps, typeGaps, storeSkipped, line, error: null };
}

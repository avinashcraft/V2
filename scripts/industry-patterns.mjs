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
 * split / editorial; nav: edge / centered / minimal). Any other type
 * — including "not verifiable" — is a named type gap ("no template
 * variant yet"), never silently remapped to the closest variant
 * (V2-1163). Landing, footer and CTA have no generator variants
 * today, so their patterns are named, never applied (V2-1164).
 */

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

export const PARTS = ['landing', 'hero', 'navigation', 'footer', 'cta'];
export const HERO_VARIANTS = ['standard', 'centered', 'split', 'editorial'];
export const NAV_VARIANTS = ['edge', 'centered', 'minimal'];

export function loadIndustryPatterns() {
  const file = join(repoRoot, 'staging', 'references', 'industry-patterns.json');
  if (!existsSync(file)) {
    console.error(`Error: industry-patterns index not found at "${file}".`);
    process.exit(2);
  }
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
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
  const t = pattern.hero_type.trim();
  return HERO_VARIANTS.includes(t) ? t : null;
}

export function variantForNav(pattern) {
  if (!pattern || typeof pattern.nav_type !== 'string') return null;
  const t = pattern.nav_type.trim();
  return NAV_VARIANTS.includes(t) ? t : null;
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
 *   { industry, how, applied, gaps, typeGaps, line, error }
 * - how: 'explicit' (--industry) | 'brief-detected' (vibe) | 'none'
 * - applied: [{ part, id, variant }] — hero/nav only, exact variant
 * - gaps: parts with no recorded pattern (vibe defaults fill them)
 * - typeGaps: [{ part, id }] — pattern recorded, type has no variant
 * - line: the one line the build prints and embeds in its output
 * - error: set only when --industry names an unknown industry. */
export function resolvePatterns(index, { industryName = null, vibeIndustry = null } = {}) {
  let industry = null;
  let how = 'none';
  if (industryName) {
    industry = resolveIndustry(index, industryName);
    if (!industry) {
      return { industry: null, how: 'none', applied: [], gaps: [...PARTS], typeGaps: [], line: '', error: `no industry "${industryName}" — known industries: ${knownIndustryIds(index).join(', ') || '(none)'}. See staging/references/industry-patterns.json.` };
    }
    how = 'explicit';
  } else if (vibeIndustry) {
    industry = industryForVibe(index, vibeIndustry);
    how = industry ? 'brief-detected' : 'none';
  }
  if (!industry) {
    return { industry: null, how: 'none', applied: [], gaps: [...PARTS], typeGaps: [], line: 'Patterns: no industry entry matches this vibe — all five parts use vibe defaults.' };
  }
  const patterns = industry.patterns || {};
  const applied = [];
  const gaps = [];
  const typeGaps = [];
  for (const part of PARTS) {
    const p = patterns[part];
    if (!p) {
      gaps.push(part);
      continue;
    }
    if (part === 'hero') {
      const v = variantForHero(p);
      if (v) applied.push({ part, id: p.id, variant: v });
      else typeGaps.push({ part, id: p.id });
    } else if (part === 'navigation') {
      const v = variantForNav(p);
      if (v) applied.push({ part, id: p.id, variant: v });
      else typeGaps.push({ part, id: p.id });
    }
  }
  const named = PARTS.map((part) => `${part} ${patterns[part] ? patterns[part].id : 'none recorded'}`).join('; ');
  let line = `Patterns: ${industry.id} — ${named}. Gaps filled by vibe defaults: ${gaps.length ? gaps.join('; ') : 'none'}.`;
  if (typeGaps.length > 0) {
    line += ` Type not applied (no template variant yet): ${typeGaps.map((t) => `${t.part} (${t.id})`).join('; ')}.`;
  }
  return { industry, how, applied, gaps, typeGaps, line, error: null };
}

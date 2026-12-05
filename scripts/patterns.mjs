#!/usr/bin/env node
/* V2 patterns — look up the pattern-library industry patterns (§33).
 * Zero dependencies, Node 18+.
 * Reads staging/references/industry-patterns.json and prints the
 * patterns recorded for an industry: one landing, hero, navigation,
 * footer and CTA pattern each, or "none recorded" where the library
 * has nothing for that industry+part yet.
 *
 * Usage: v2 patterns [--industry <name>] [--json]
 * Exit 0 on a match, 1 when no industry matches, 2 on a usage error
 * or an unknown --industry (the known ids are listed).
 */

import { PARTS, loadIndustryPatterns, resolveIndustry, knownIndustryIds } from './industry-patterns.mjs';

function fmtPattern(p) {
  if (!p) return 'none recorded';
  // §41: the per-record source was removed in the rename (see
  // SOURCES.md) — print it only when a record still carries one.
  const bits = [`${p.id}`];
  if (p.source) bits.push(`source: ${p.source}`);
  if (p.verified) bits.push(`verified: ${p.verified}`);
  return bits.join(' — ');
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const rest = args.filter((a) => a !== '--json');

let industryName = null;
for (let i = 0; i < rest.length; i++) {
  if (rest[i] === '--industry' && rest[i + 1]) industryName = rest[++i];
  else if (rest[i] === '--industry' && !rest[i + 1]) {
    console.error('Usage: v2 patterns [--industry <name>] [--json]');
    process.exit(2);
  } else {
    console.error(`Error: unknown argument "${rest[i]}" — usage: v2 patterns [--industry <name>] [--json]`);
    process.exit(2);
  }
}

const index = loadIndustryPatterns();

if (!industryName) {
  if (asJson) {
    console.log(JSON.stringify({ industries: index.industries, unassignedCount: (index.unassigned || []).length }, null, 2));
    process.exit(0);
  }
  for (const ind of index.industries || []) {
    const named = PARTS.map((part) => `${part}: ${ind.patterns && ind.patterns[part] ? ind.patterns[part].id : 'none recorded'}`).join(' | ');
    console.log(`${ind.id} (${ind.name}) — ${named}`);
  }
  console.log(`Unassigned designs (industry unverified): ${(index.unassigned || []).length} — see staging/references/industry-patterns.json.`);
  process.exit(0);
}

const industry = resolveIndustry(index, industryName);
if (!industry) {
  console.error(`Error: no industry "${industryName}" — known industries: ${knownIndustryIds(index).join(', ') || '(none)'}. See staging/references/industry-patterns.json.`);
  process.exit(2);
}

if (asJson) {
  console.log(JSON.stringify(industry, null, 2));
  process.exit(0);
}

console.log(`Industry: ${industry.id} (${industry.name})`);
if (industry.notes) console.log(`Note: ${industry.notes}`);
for (const part of PARTS) {
  const p = industry.patterns && industry.patterns[part];
  console.log(`  ${part}: ${fmtPattern(p)}`);
}

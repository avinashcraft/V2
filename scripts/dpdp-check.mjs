#!/usr/bin/env node
/* V2 DPDP check — observable website checks only (v0.2.0).
 * Zero dependencies, Node 18+.
 * Source: references/dpdp-checklist.md (DPDP Act 2023 + Rules 2025).
 *
 * What it does: fetches a URL, looks for visible DPDP evidence
 * (privacy notice, consent, withdrawal, grievance contact, rights,
 * children's notice) and reports ONLY the missing items.
 * If nothing observable is missing, it prints:
 *   Everything is OK — All safe.
 * (observable checks only — see the checklist for Self-declare items,
 * which no outside check can verify.)
 *
 * Usage:
 *   node scripts/dpdp-check.mjs <url> [--list] [--area A|B|C|F]
 *   --list  show the option areas and exit
 *   --area  check one area only (A, B, C or F are observable)
 */

const AREAS = {
  A: 'Notice & Consent',
  B: 'Withdrawal & Rights',
  C: 'Children',
  F: 'Contact & Grievance',
};

const CHECKS = [
  { id: 'A1', area: 'A', label: 'Privacy notice with data and purpose', patterns: [/privacy/i, /personal data/i] },
  { id: 'A3', area: 'A', label: 'Notice states withdrawal / grievance / Board complaint route', patterns: [/withdraw/i, /grievance/i] },
  { id: 'A5', area: 'A', label: 'Consent is asked (banner, form consent or cookie consent)', patterns: [/consent/i, /cookie/i] },
  { id: 'B1', area: 'B', label: 'Withdraw / opt-out link or control is visible', patterns: [/withdraw/i, /opt[- ]?out/i, /unsubscribe/i] },
  { id: 'B3', area: 'B', label: 'Rights page or means to access / correct / erase data', patterns: [/access your data/i, /correct/i, /erase|delete (my|your) data/i, /data (rights|request)/i] },
  // C1 is conditional: it applies only if the site serves children.
  // If the page shows no child-directed signals at all, C1 is skipped
  // (not applicable) instead of reported missing.
  { id: 'C1', area: 'C', label: 'Children / parental-consent notice (only needed if the site serves children)', patterns: [/parental consent/i, /under 18/i], requires: [/children/i, /\bkids?\b/i, /paediatric/i, /pediatric/i, /school/i, /parent/i] },
  { id: 'F1', area: 'F', label: 'Data contact / Data Protection Officer contact published', patterns: [/data protection officer/i, /dpo/i, /privacy@|data@|grievance@/i] },
  { id: 'F2', area: 'F', label: 'Grievance channel with a response time', patterns: [/grievance/i, /complaint/i] },
];

function listAreas() {
  console.log('V2 DPDP check — pick what to apply:');
  for (const [key, name] of Object.entries(AREAS)) {
    console.log(`  ${key} — ${name}`);
  }
  console.log('  All — the full observable checklist');
  console.log('Self-declare items (security, breach plan, retention, SDF, transfers)');
  console.log('cannot be verified from the website — the owner must confirm them.');
}

const args = process.argv.slice(2);
if (args.includes('--list')) {
  listAreas();
  process.exit(0);
}

const areaIdx = args.indexOf('--area');
const areaArg = areaIdx >= 0 ? args[areaIdx + 1] : undefined;
const target = args.find((a) => !a.startsWith('--') && a !== areaArg);
if (!target) {
  console.log('Usage: node scripts/dpdp-check.mjs <url> [--list] [--area A|B|C|F]');
  process.exit(1);
}
if (areaArg && !AREAS[areaArg]) {
  console.log(`Unknown area: ${areaArg}. Use --list to see the options.`);
  process.exit(1);
}

let html;
try {
  const res = await fetch(target, { redirect: 'follow' });
  if (!res.ok) {
    console.log(`Could not fetch ${target} (HTTP ${res.status}).`);
    console.log('V2 cannot check a page it cannot load.');
    process.exit(1);
  }
  html = await res.text();
} catch (err) {
  console.log(`Could not fetch ${target}: ${err.message}`);
  process.exit(1);
}

const inScope = CHECKS.filter((c) => !areaArg || c.area === areaArg);
// Visible text only: script/style blocks and tags stripped, so framework
// internals (e.g. React's `children` prop in Next.js flight data) never
// count as page content.
const visibleText = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/gi, ' ')
  .replace(/\s+/g, ' ');
// A conditional check applies only when its `requires` signals appear
// in the VISIBLE text (e.g. C1 needs child-directed signals). Otherwise
// it is not applicable and is never reported missing.
const missing = inScope.filter((c) => {
  if (c.requires && !c.requires.some((p) => p.test(visibleText))) return false;
  return !c.patterns.some((p) => p.test(html));
});

if (missing.length === 0) {
  console.log('Everything is OK — All safe.');
  console.log('(observable DPDP checks passed for the areas checked.)');
  console.log('Self-declare items still need owner confirmation — see references/dpdp-checklist.md.');
  process.exit(0);
}

console.log(`V2 DPDP check — ${target}`);
console.log('Only the missing items are listed:');
for (const m of missing) {
  console.log(`- [${m.id}] ${m.label} — see references/dpdp-checklist.md`);
}
console.log('Fix the items above. Items already present are not listed.');

// contrast-combos.mjs — WCAG contrast checks for Avinash's 60-30-10 colour combos.
// Zero-dep Node. Usage: node contrast-combos.mjs <combos.json> [contrast-out.json] [section-out.md]
// Reads the machine-readable twin (staging/references/color-combos.json,
// schema: { combos: [{ id, colors: [{share, name, hex|null, note?}], ... }] }).
// Never changes a colour: it only reports ratios. A combo with no 4.5:1 text
// pairing is flagged, never "fixed" — the fix is Avinash's call (V2-014).
import { readFileSync, writeFileSync } from 'node:fs';

const [,, inPath, contrastOut = '/tmp/contrast-results.json', sectionOut = '/tmp/combos-section.md'] = process.argv;
const data = JSON.parse(readFileSync(inPath, 'utf8'));
const combos = data.combos || data;

function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const isHex = (h) => typeof h === 'string' && /^#[0-9A-Fa-f]{6}$/.test(h);
const fmt = (r) => (Math.round(r * 100) / 100).toFixed(2) + ':1';

const results = combos.map((c) => {
  const slots = [];
  for (const s of c.colors) {
    if (isHex(s.hex)) slots.push({ share: String(s.share), name: s.name, hex: s.hex });
  }
  const pairs = [];
  for (const t of slots) for (const b of slots) {
    if (t.hex === b.hex && t.share === b.share) continue;
    pairs.push({ text: `${t.name} (${t.share}%)`, bg: `${b.name} (${b.share}%)`, ratio: ratio(t.hex, b.hex) });
  }
  pairs.sort((a, b) => b.ratio - a.ratio);
  const best = pairs[0] || null;
  const pass45 = pairs.filter((p) => p.ratio >= 4.5);
  const pass3 = pairs.filter((p) => p.ratio >= 3);
  return {
    id: c.id, file: c.source_file,
    colours: slots.length,
    best: best ? { text: best.text, bg: best.bg, ratio: +best.ratio.toFixed(2) } : null,
    pass45: pass45.length, pass3: pass3.length,
    best45: pass45[0] ? { text: pass45[0].text, bg: pass45[0].bg, ratio: +pass45[0].ratio.toFixed(2) } : null,
    no45: pass45.length === 0,
  };
});

writeFileSync(contrastOut, JSON.stringify(results, null, 2));
const byId = Object.fromEntries(results.map((r) => [r.id, r]));

// --- Markdown section (same table format as color-combos.md) ---
const lines = [];
for (const c of combos) {
  const r = byId[c.id];
  lines.push(`### ${c.id}. ${c.colors.map((s) => s.name).join(' + ')}`);
  lines.push('');
  if (c.id.startsWith('LC-')) lines.push('Locked 2-colour combo (V2-321). Vibe: pending — Avinash to name.');
  else lines.push(`Source: \`${c.source_file}\` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.`);
  lines.push('');
  lines.push('| Role | Name | Hex |');
  lines.push('| --- | --- | --- |');
  const row = (s) => {
    let hex;
    if (isHex(s.hex)) hex = `\`${s.hex}\``;
    else if (s.note && s.note.startsWith('UNCERTAIN')) {
      const printed = s.note.match(/#[0-9A-Fa-f]+/)[0];
      hex = `\`${printed}\` (UNCERTAIN — invalid as printed)`;
    } else hex = '— (no hex)';
    lines.push(`| ${s.share} | ${s.name} | ${hex} |`);
  };
  for (const s of c.colors) row(s);
  lines.push('');
  if (r.best) {
    const bestLine = `Contrast (WCAG, script-computed): best text pairing ${r.best.text} on ${r.best.bg} = ${fmt(r.best.ratio)}.`;
    const passLine = r.no45
      ? ` No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.`
      : ` ${r.pass45} pairing(s) reach 4.5:1, ${r.pass3} reach 3:1.`;
    lines.push(bestLine + passLine);
  } else {
    lines.push('Contrast: not computable — no valid hex colours in this combo.');
  }
  for (const s of c.colors) {
    if (s.note && !s.note.startsWith('UNCERTAIN')) lines.push(`Note: ${s.note}.`);
  }
  for (const n of c.notes || []) lines.push(`Note: ${n}.`);
  lines.push('');
}
writeFileSync(sectionOut, lines.join('\n'));
const no45 = results.filter((r) => r.no45);
console.log(`combos: ${results.length}, with a 4.5:1 text pairing: ${results.length - no45.length}, without: ${no45.length}`);
console.log('no-4.5:1:', no45.map((r) => r.id).join(', ') || 'none');
console.log(`wrote ${contrastOut} and ${sectionOut}`);

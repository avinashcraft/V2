#!/usr/bin/env node
/* combos-to-json — build the machine-readable twin of color-combos.md.
 * Zero dependencies, Node 18+.
 *
 * The .md is the source of truth: Avinash's colours are recorded there
 * exactly as printed (V2-1064 — never re-decided). This script parses
 * the .md and writes color-combos.json. Edit the .md, then re-run this
 * script; never hand-edit the JSON.
 *
 * Usage: node combos-to-json.mjs [in.md] [out.json]
 * Defaults: staging/references/color-combos.md ->
 *   staging/references/color-combos.json (paths resolved from the
 *   repo root, so run it from anywhere inside the repo checkout).
 * Exit 0 when the JSON is written, 1 when the .md cannot be parsed
 * or the diff-check fails.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

function findFile(candidates) {
  for (const c of candidates) if (existsSync(c)) return c;
  return null;
}

const inPath = process.argv[2] || findFile([
  join(repoRoot, 'staging', 'references', 'color-combos.md'),
  join(repoRoot, 'references', 'color-combos.md'),
]);
const outPath = process.argv[3] || join(dirname(inPath), 'color-combos.json');

if (!inPath) {
  console.error('Error: color-combos.md not found.');
  process.exit(1);
}

const md = readFileSync(inPath, 'utf8');
const lines = md.split('\n');

const isHex = (h) => typeof h === 'string' && /^#[0-9A-Fa-f]{6}$/.test(h);

/* WCAG contrast, same maths as contrast-combos.mjs. Only used for the
 * three locked 2-colour combos, whose .md has no contrast line. */
function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
function ratio(a, b) {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function parseHexCell(cell) {
  const text = cell.trim();
  if (text === '— (no hex)') return { hex: null, raw: null, note: 'effect, not a colour; no hex' };
  const m = text.match(/^`(#?[0-9A-Fa-f]+)`(?:\s*\((.*)\))?$/);
  if (!m) throw new Error(`unparseable hex cell: ${text}`);
  const raw = m[1].startsWith('#') ? m[1] : `#${m[1]}`;
  const paren = m[2] || null;
  if (isHex(raw)) return { hex: raw.toUpperCase(), raw, note: null };
  // Invalid as printed (C-31: 7 digits). Keep the printed value in the
  // note, never invent a replacement.
  return {
    hex: null,
    raw,
    note: `UNCERTAIN — invalid as printed: ${raw} (${raw.length - 1} hex digits); no valid 6-digit reading — needs re-send / Avinash confirmation`,
  };
}

function leadingNumber(name) {
  const m = name.match(/^(\d{2})\s+/);
  return m ? Number(m[1]) : null;
}

const combos = [];
let current = null;
let section = null;

function flush() {
  if (current) combos.push(current);
  current = null;
}

for (const line of lines) {
  if (line.startsWith('## Two-color combinations')) { section = 'lc'; continue; }
  if (line.startsWith('## 60-30-10 combinations')) { section = 'c'; continue; }
  const h3 = line.match(/^### (\d+)\. (.+)$/);
  const h3c = line.match(/^### (C-\d+)\. (.+)$/);
  if (h3 && section === 'lc') {
    flush();
    current = {
      id: `LC-${h3[1]}`,
      source_file: 'V2-321 (locked 2-colour combo, 2026-11-26)',
      colors: [],
      contrast: null,
      vibe: 'pending',
      notes: ['10% = near-black neutral text (V2-014)'],
    };
    continue;
  }
  if (h3c && section === 'c') {
    flush();
    current = {
      id: h3c[1],
      source_file: null,
      colors: [],
      contrast: null,
      vibe: 'pending',
      notes: [],
    };
    continue;
  }
  if (!current) continue;

  const src = line.match(/^Source: `([^`]+)`/);
  if (src) { current.source_file = src[1]; continue; }

  const row = line.match(/^\| (60|30|10|Dominant|Secondary) \| ([^|]+) \| ([^|]+) \|$/);
  if (row) {
    const share = row[1] === 'Dominant' ? 60 : row[1] === 'Secondary' ? 30 : Number(row[1]);
    const name = row[2].trim();
    const cell = parseHexCell(row[3]);
    const color = { share, name, hex: cell.hex };
    if (cell.note) color.note = cell.note;
    current.colors.push(color);
    continue;
  }

  const contrast = line.match(/^Contrast \(WCAG, script-computed\): (.+)$/);
  if (contrast) {
    const text = contrast[1].trim();
    const pass45 = /reach 4\.5:1/.test(text) && !text.startsWith('No pairing');
    current.contrast = { pass_45: pass45, note: text };
    continue;
  }

  const use = line.match(/^Use: (.+)$/);
  if (use && section === 'lc') {
    // The Use: line wraps in the .md — join its continuation lines
    // (non-empty lines until the blank line).
    current.notes.push(`Use: ${use[1].trim()}`);
    current._useOpen = true;
    continue;
  }
  if (current._useOpen) {
    if (line.trim() === '') { current._useOpen = false; continue; }
    if (!line.startsWith('#') && !line.startsWith('|') && !line.startsWith('Contrast')) {
      current.notes[current.notes.length - 1] += ` ${line.trim()}`;
      continue;
    }
    current._useOpen = false;
  }

  const note = line.match(/^Note: (.+)$/);
  if (note) {
    const text = note[1].trim();
    // Notes about one slot ride on that slot; the rest stay combo-level.
    if (text === 'effect name, carries a hex as printed') {
      const c = current.colors[current.colors.length - 1];
      if (c) c.note = text;
      else current.notes.push(text);
    } else if (text === 'effect, not a colour; no hex.') {
      const c = current.colors[current.colors.length - 1];
      if (c) c.note = 'effect, not a colour; no hex';
      else current.notes.push(text);
    } else if (text.startsWith('printed text has 7 hex digits')) {
      // The slot's note already says this in full — the .md line adds
      // nothing, so do not repeat it.
      const c = current.colors.find((x) => x.hex === null && x.note && x.note.startsWith('UNCERTAIN'));
      if (!c) current.notes.push(text);
    } else {
      current.notes.push(text);
    }
    continue;
  }
}
flush();

if (combos.length === 0) throw new Error('no combos parsed from the .md');

/* Finish each combo: numbers from leading "NN " in colour names,
 * contrast for the locked combos (computed, never guessed), tidy notes. */
for (const c of combos) {
  delete c._useOpen;
  const nums = c.colors.map((x) => leadingNumber(x.name)).filter((n) => n !== null);
  if (nums.length > 0) c.numbers = nums;
  if (c.notes.length === 0) delete c.notes;
  if (c.contrast === null) {
    // Locked 2-colour combo: compute the one pairing from the printed hexes.
    const [a, b] = c.colors;
    if (!a || !b || !isHex(a.hex) || !isHex(b.hex)) {
      throw new Error(`${c.id}: locked combo without two valid hexes`);
    }
    const r = ratio(a.hex, b.hex);
    c.contrast = {
      pass_45: r >= 4.5,
      note: `Computed from the two printed hexes: ${a.name} on ${b.name} = ${r.toFixed(2)}:1.`,
    };
  }
  if (!c.source_file) throw new Error(`${c.id}: no source file recorded`);
}

/* --- Diff-check: the JSON must carry exactly the .md's table hexes,
 * in order. Note lines also contain hexes (draft corrections, anomaly
 * fills) — those are prose, not table values, so only table rows count. */
const tableHexes = [];
for (const line of lines) {
  const row = line.match(/^\| (?:60|30|10|Dominant|Secondary) \| [^|]+ \| `(#(?:[0-9A-Fa-f]{6}))` \|$/);
  if (row) tableHexes.push(row[1].toUpperCase());
}
const jsonHexes = combos.flatMap((c) => c.colors.map((x) => x.hex)).filter(Boolean);
if (tableHexes.length !== jsonHexes.length) {
  console.error(`Diff-check failed: .md tables hold ${tableHexes.length} valid hexes, JSON holds ${jsonHexes.length}.`);
  process.exit(1);
}
for (let i = 0; i < tableHexes.length; i++) {
  if (tableHexes[i] !== jsonHexes[i]) {
    console.error(`Diff-check failed at hex ${i + 1}: .md ${tableHexes[i]} vs JSON ${jsonHexes[i]}.`);
    process.exit(1);
  }
}
const invalidCount = (md.match(/#0B5710C/g) || []).length;
const nullHexes = combos.flatMap((c) => c.colors).filter((x) => x.hex === null);
if (invalidCount !== 1 || nullHexes.length !== 2) {
  console.error(`Diff-check failed: invalid 7-digit appears ${invalidCount}x in .md (want 1); null-hex slots in JSON: ${nullHexes.length} (want 2: C-31 30% + C-05 10%).`);
  process.exit(1);
}
const uncertain = nullHexes.find((x) => x.note && x.note.startsWith('UNCERTAIN'));
if (!uncertain || !uncertain.note.includes('#0B5710C')) {
  console.error('Diff-check failed: the UNCERTAIN slot does not carry the printed #0B5710C.');
  process.exit(1);
}

const out = {
  version: 1,
  generated_by: 'staging/scripts/combos-to-json.mjs — parses staging/references/color-combos.md; edit the .md and re-run, never hand-edit this file.',
  combos,
};
writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`, 'utf8');
console.log(`combos: ${combos.length} (${combos.filter((c) => c.id.startsWith('LC-')).length} locked + ${combos.filter((c) => c.id.startsWith('C-')).length} screenshot)`);
console.log(`valid hexes: ${jsonHexes.length} (diff-check passed, in order)`);
console.log(`null-hex slots: ${nullHexes.length} (C-31 30% UNCERTAIN, C-05 10% effect)`);
console.log(`wrote ${outPath}`);

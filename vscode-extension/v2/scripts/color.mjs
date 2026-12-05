#!/usr/bin/env node
/* V2 color — look up a colour in the colour-combos map.
 * Zero dependencies, Node 18+.
 * Reads references/color-combos.json (or staging/references/color-combos.json
 * in the staging layout) and prints the combos that use the colour:
 * the 61 screenshot combos (C-01..C-61) and the 3 locked 2-colour
 * combos (LC-1..LC-3). Colours are matched exactly as Avinash printed
 * them (V2-1064) — nothing is re-decided here.
 *
 * Usage: v2 color <name words|#hex> [--json] [--all]
 *   v2 color "jet black"   — combos led by, or using, jet black
 *   v2 color "#080808"     — every combo containing that exact hex
 *   v2 color dark          — "dark" also finds black, charcoal,
 *                            graphite, midnight, obsidian, ink, jet
 * Exit 0 on a match, 1 when nothing matches, 2 on a usage error.
 */

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

/* Synonyms expand the QUERY tokens only. They are the small, explicit
 * list Avinash's "related" words need: "dark" means the black family,
 * "neon" means the loud brights, and so on. Nothing else is guessed —
 * a word not on this list matches only the colour names that carry it. */
const SYNONYMS = {
  dark: ['black', 'charcoal', 'graphite', 'midnight', 'obsidian', 'ink', 'jet'],
  neon: ['neon', 'electric', 'vivid', 'vibrant'],
  pastel: ['pastel', 'soft', 'powder', 'baby', 'blush'],
  bright: ['vivid', 'vibrant', 'electric'],
  warm: ['warm'],
  light: ['light', 'white', 'ivory', 'cream', 'pearl'],
};

const SLOT_WEIGHT = { 60: 3, 30: 2, 10: 1 };
const MATCH_SCORE = 3;
const TOP_N = 5;

function loadCombos() {
  const candidates = [
    join(repoRoot, 'references', 'color-combos.json'),
    join(repoRoot, 'staging', 'references', 'color-combos.json'),
  ];
  for (const file of candidates) {
    if (existsSync(file)) {
      return JSON.parse(readFileSync(file, 'utf8'));
    }
  }
  console.error('Error: color-combos.json not found (looked in references/ and staging/references/).');
  process.exit(2);
}

function tokens(text) {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
}

function expandQuery(queryTokens) {
  const out = new Set(queryTokens);
  for (const t of queryTokens) {
    for (const s of SYNONYMS[t] || []) out.add(s);
  }
  return out;
}

/* Mirror of the vibe.mjs keyword score, per colour name: the whole name
 * in the query is +3, otherwise +1 per name token in the query. The
 * score is multiplied by the slot weight (60%: 3, 30%: 2, 10%: 1) and
 * summed across the combo's colours. */
function scoreName(name, query) {
  const parts = tokens(name);
  if (parts.length === 0) return 0;
  if (parts.every((p) => query.has(p))) return 3;
  let score = 0;
  for (const p of parts) if (query.has(p)) score += 1;
  return score;
}

function scoreCombo(combo, query) {
  let score = 0;
  for (const color of combo.colors) {
    score += scoreName(color.name, query) * (SLOT_WEIGHT[color.share] || 1);
  }
  return score;
}

/* Why this combo matched, in one plain line — for --json consumers
 * (v2 generate --color prints it). The highest-scoring colour wins;
 * ties go to the first colour in the combo. */
function whyFor(combo, query) {
  let best = null;
  let bestScore = 0;
  for (const color of combo.colors) {
    const s = scoreName(color.name, query) * (SLOT_WEIGHT[color.share] || 1);
    if (s > bestScore) {
      bestScore = s;
      best = color;
    }
  }
  if (!best || bestScore === 0) return null;
  return `${best.name} is the ${best.share}% colour`;
}

function fmtColor(color) {
  if (color.hex) return `  ${color.share}% ${color.name}: ${color.hex}`;
  if (color.note && color.note.startsWith('UNCERTAIN')) {
    const printed = color.note.match(/#[0-9A-Fa-f]+/);
    return `  ${color.share}% ${color.name}: UNCERTAIN — invalid as printed (${printed ? printed[0] : 'no hex'})`;
  }
  return `  ${color.share}% ${color.name}: no hex (${color.note || 'effect, not a colour'})`;
}

function fmtCombo(combo, score) {
  const title = `${combo.id} — ${combo.colors.map((c) => c.name).join(' + ')}`;
  const lines = [score === null ? title : `${title} (score ${score})`];
  for (const color of combo.colors) lines.push(fmtColor(color));
  lines.push(`  Contrast: ${combo.contrast.note}`);
  lines.push(`  Use it: v2 generate --combo ${combo.id}`);
  return lines.join('\n');
}

function suggestWords(combos) {
  const counts = new Map();
  for (const combo of combos) {
    for (const color of combo.colors) {
      for (const t of tokens(color.name)) {
        if (/^\d+$/.test(t)) continue;
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([t]) => t);
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const showAll = args.includes('--all');
const words = args.filter((a) => a !== '--json' && a !== '--all');

if (words.length === 0) {
  console.error('Usage: v2 color <name words|#hex> [--json] [--all]');
  console.error('Example: v2 color "jet black" — or v2 color "#080808"');
  process.exit(2);
}

const query = words.join(' ');
const data = loadCombos();
const combos = data.combos || [];

let mode;
let matches;
const hexMatch = query.trim().match(/^#?([0-9A-Fa-f]{6})$/);
if (hexMatch) {
  mode = 'hex';
  const hex = `#${hexMatch[1].toUpperCase()}`;
  matches = combos
    .filter((c) => c.colors.some((x) => x.hex && x.hex.toUpperCase() === hex))
    .map((c) => {
      const slot = c.colors.find((x) => x.hex && x.hex.toUpperCase() === hex);
      return { combo: c, score: null, hex, why: `contains ${hex} in the ${slot.share}% slot (${slot.name})` };
    });
} else {
  mode = 'name';
  const expanded = expandQuery(tokens(query));
  const scored = combos
    .map((c) => ({ combo: c, score: scoreCombo(c, expanded), why: whyFor(c, expanded) }))
    .filter((s) => s.score >= MATCH_SCORE);
  scored.sort((a, b) => b.score - a.score);
  matches = scored;
}

if (matches.length === 0) {
  console.log(`No exact match for "${query}".`);
  console.log(`Try words like: ${suggestWords(combos).join(', ')}.`);
  process.exit(1);
}

if (asJson) {
  console.log(JSON.stringify({
    query,
    mode,
    matches: matches.map((m) => ({ ...m.combo, score: m.score, why: m.why || null })),
  }, null, 2));
  process.exit(0);
}

if (mode === 'hex') {
  console.log(`Colour ${matches[0].hex} — found in ${matches.length} combo${matches.length === 1 ? '' : 's'}:`);
} else {
  const shown = showAll ? matches : matches.slice(0, TOP_N);
  const tail = matches.length > TOP_N && !showAll ? `, top ${shown.length} shown (add --all for the rest)` : '';
  console.log(`Colour "${query}" — ${matches.length} match${matches.length === 1 ? '' : 'es'}${tail}:`);
  matches = shown;
}
for (const m of matches) {
  console.log('');
  console.log(fmtCombo(m.combo, m.score));
}

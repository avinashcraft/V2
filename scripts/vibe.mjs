#!/usr/bin/env node
/* V2 vibe — look up a vibe, mood, industry or feeling in the vibe map.
 * Zero dependencies, Node 18+.
 * Reads references/vibe-map.json (or staging/references/vibe-map.json
 * in the staging layout) and prints the matching entry: theme,
 * palette (60-30-10), fonts, and what to avoid.
 *
 * Usage: v2 vibe <words> [--json]
 * Exit 0 on a match, 1 when no entry matches, 2 on a usage error.
 */

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

function loadMap() {
  const candidates = [
    join(repoRoot, 'references', 'vibe-map.json'),
    join(repoRoot, 'staging', 'references', 'vibe-map.json'),
  ];
  for (const file of candidates) {
    if (existsSync(file)) {
      return JSON.parse(readFileSync(file, 'utf8'));
    }
  }
  console.error('Error: vibe-map.json not found (looked in references/ and staging/references/).');
  process.exit(2);
}

function tokens(text) {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
}

function scoreEntry(entry, queryTokens) {
  const query = new Set(queryTokens);
  let score = 0;
  for (const keyword of entry.keywords) {
    const parts = tokens(keyword);
    if (parts.length === 0) continue;
    if (parts.every((p) => query.has(p))) {
      score += 3;
    } else {
      for (const p of parts) if (query.has(p)) score += 1;
    }
  }
  return score;
}

function fmtSlot(slot) {
  let value = slot.hex ?? 'TBD';
  if (slot.hex2) value += ` + ${slot.hex2}`;
  if (slot.hex2_oklch) value += ` (${slot.hex2_oklch})`;
  if (slot.hex_rotation) value += ` (rotate: ${slot.hex_rotation.join(', ')})`;
  if (slot.hex_steps) value += ` (steps: ${slot.hex_steps.join(', ')})`;
  const oklch = slot.oklch ? ` ${slot.oklch}` : '';
  const hexNote = slot.hex_note ? ` (${slot.hex_note})` : '';
  const note = slot.note ? ` — ${slot.note}` : '';
  let line = `  ${slot.share}% ${slot.name}: ${value}${oklch}${hexNote}${note}`;
  if (slot.ink_hex) {
    line += `\n  text ink: ${slot.ink_hex}${slot.ink_oklch ? ` ${slot.ink_oklch}` : ''}`;
  }
  return line;
}

function fmtFonts(fonts) {
  const parts = [];
  if (fonts.display) parts.push(`display: ${fonts.display}`);
  else if (fonts.display_note) parts.push(`display: ${fonts.display_note}`);
  if (fonts.body) parts.push(`body: ${fonts.body}`);
  else if (fonts.body_note) parts.push(`body: ${fonts.body_note}`);
  if (fonts.mono) parts.push(`mono: ${fonts.mono}`);
  if (fonts.caption) parts.push(`captions: ${fonts.caption}`);
  return parts.join('\n  ');
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const words = args.filter((a) => a !== '--json');

if (words.length === 0) {
  console.error('Usage: v2 vibe <words> [--json]');
  console.error('Example: v2 vibe hardcore gym');
  process.exit(2);
}

const query = words.join(' ');
const map = loadMap();
const queryTokens = tokens(query);
const scored = map.entries.map((entry) => ({ entry, score: scoreEntry(entry, queryTokens) }));
scored.sort((a, b) => b.score - a.score);
const best = scored[0];

if (!best || best.score < 3) {
  console.log(`No exact match for "${query}".`);
  const near = scored.filter((s) => s.score > 0).slice(0, 3);
  if (near.length > 0) {
    console.log('Nearest entries:');
    for (const s of near) {
      console.log(`  - ${s.entry.id} (${s.entry.industry}): ${s.entry.keywords.slice(0, 5).join(', ')}`);
    }
  } else {
    console.log('Try words like: gym, clinic, SaaS, magazine, playful, premium, calm, bold.');
  }
  process.exit(1);
}

if (asJson) {
  console.log(JSON.stringify(best.entry, null, 2));
  process.exit(0);
}

console.log(`Vibe: ${best.entry.id} (${best.entry.industry})`);
console.log(`Theme: ${best.entry.source.slug ?? best.entry.source.kind} — ${best.entry.source.file}`);
console.log('Palette (60-30-10):');
console.log(fmtSlot(best.entry.palette.dominant));
console.log(fmtSlot(best.entry.palette.secondary));
console.log(fmtSlot(best.entry.palette.accent));
console.log('Fonts:');
console.log(`  ${fmtFonts(best.entry.fonts)}`);
console.log(`Avoid: ${best.entry.avoid}`);

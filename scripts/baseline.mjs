#!/usr/bin/env node
/* V2 baseline — v0.4.0 (staging).
 * Zero dependencies, pure Node 18+.
 *
 * A baseline is a list of findings the team already knows about.
 * Record it once with --update-baseline, then later runs with
 * --baseline show only what is new since then, so a long list of
 * known issues stops drowning out fresh ones.
 *
 * File format (JSON):
 *   { "version": 1, "tool": "v2-baseline", "updated": "<ISO date>",
 *     "entries": [{ "rule", "file", "line", "fingerprint" }] }
 * The fingerprint is a short stable hash of rule + file + line +
 * finding text. A finding counts as known only when its
 * fingerprint matches, so moving a line or rewording a message
 * makes it new again, which is the honest thing to do.
 *
 * Default location: .v2/baseline.json — in the scanned folder for
 * a directory scan, otherwise in the current working directory.
 * Pass a path to put it somewhere else. The path must end in
 * .json, so the checker can tell it apart from a scan target.
 *
 * Functions:
 *   fingerprint(rule, file, line, text) -> short hex string
 *   parseWhere(where) -> { file, line }
 *   entryFromFinding(finding, fallbackFile) -> baseline entry
 *   loadBaseline(path) -> { entries, found, error? }
 *   saveBaseline(path, findings, fallbackFile) -> { path, count }
 *   filterNew(findings, baselineEntries, fallbackFile) -> findings
 *   resolveBaselinePath(explicitPath, target, targetIsDir) -> path
 */

import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';

export const BASELINE_DIR = '.v2';
export const BASELINE_FILE = 'baseline.json';

/* Short stable hash of one finding: rule, file, line and text.
 * The text is the finding message, so a reworded message is a
 * new finding, not a hidden one. */
export function fingerprint(rule, file, line, text) {
  const input = `${rule}\n${file}\n${line}\n${text}`;
  return createHash('sha256').update(input, 'utf8').digest('hex').slice(0, 12);
}

/* Split a checker "where" (file:line, a bare file, or a URL) into
 * its file and line parts. A URL stays whole with line 0: a port
 * number after a host is not a line number. */
export function parseWhere(where) {
  const w = String(where || '');
  if (/^https?:\/\//.test(w)) return { file: w, line: 0 };
  const m = w.match(/^(.*):(\d+)$/);
  if (m) return { file: m[1], line: Number(m[2]) };
  return { file: w, line: 0 };
}

/* One finding ({ rule, where, msg }) as a baseline entry. When the
 * finding has no file and line of its own (deep-scan findings point
 * at a selector, not a file), the scanned target stands in as the
 * file and the message keeps the entry distinct. */
export function entryFromFinding(finding, fallbackFile) {
  const { file, line } = parseWhere(finding.where);
  const useFile = file || fallbackFile || '';
  return {
    rule: finding.rule,
    file: useFile,
    line,
    fingerprint: fingerprint(finding.rule, useFile, line, finding.msg),
  };
}

/* Read a baseline file. Returns { entries, found }. A missing file
 * is not an error: found is false and entries is empty. A file
 * that exists but is not valid JSON reports the same way, with the
 * parse error attached so the caller can say so plainly. */
export function loadBaseline(path) {
  try {
    const raw = readFileSync(path, 'utf8');
    const data = JSON.parse(raw);
    const entries = Array.isArray(data) ? data : (data.entries || []);
    return { entries, found: true };
  } catch (e) {
    const missing = e && e.code === 'ENOENT';
    return { entries: [], found: false, error: missing ? null : e.message };
  }
}

/* Write findings as the baseline, creating the folder when needed.
 * Returns { path, count } for the caller's message. */
export function saveBaseline(path, findings, fallbackFile) {
  const entries = findings.map((f) => entryFromFinding(f, fallbackFile));
  const data = {
    version: 1,
    tool: 'v2-baseline',
    updated: new Date().toISOString(),
    entries,
  };
  mkdirSync(dirname(resolve(path)), { recursive: true });
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n', 'utf8');
  return { path: resolve(path), count: entries.length };
}

/* Keep only the findings that are not in the baseline. The second
 * argument is either the entries array from loadBaseline or the
 * whole loadBaseline result. Matching is by fingerprint, so a
 * finding that moved or changed its wording shows up as new. */
export function filterNew(findings, baseline, fallbackFile) {
  const entries = Array.isArray(baseline) ? baseline : (baseline.entries || []);
  const known = new Set(entries.map((e) => e.fingerprint));
  return findings.filter((f) => !known.has(entryFromFinding(f, fallbackFile).fingerprint));
}

/* Where the baseline file lives. An explicit path wins. Otherwise
 * a directory scan keeps its baseline inside that folder, and
 * everything else uses the current working directory. */
export function resolveBaselinePath(explicitPath, target, targetIsDir) {
  if (explicitPath) return resolve(explicitPath);
  if (targetIsDir) return join(resolve(target), BASELINE_DIR, BASELINE_FILE);
  return join(resolve(process.cwd()), BASELINE_DIR, BASELINE_FILE);
}

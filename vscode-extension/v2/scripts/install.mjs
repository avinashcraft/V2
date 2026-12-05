#!/usr/bin/env node
/* V2 installer — v0.5.0.
 * `v2 install` copies the V2 skill into the IDEs the user already has,
 * so nobody downloads a GitHub ZIP and copies files by hand.
 * `v2 doctor` reports the install state. Zero dependencies, Node 18+.
 *
 * Rules the installer never breaks:
 * - It only writes inside `<ide-skills-dir>/v2/` — one directory per
 *   IDE. Nothing outside that directory is ever created, changed or
 *   deleted, and a user's own files are never overwritten.
 * - It never creates an IDE's home directory. An IDE counts as
 *   installed only when its marker directory already exists under the
 *   user's home; otherwise the installer says so and skips it.
 * - It needs no network. It copies from the package directory the CLI
 *   runs from, so it works from an npm install and from a git clone.
 * - Re-installing overwrites the old skill directory with a fresh
 *   copy. The `.v2-version` marker file records what landed.
 *
 * Usage:
 *   v2 install --list
 *   v2 install [--ide <name> | --all]
 *   v2 doctor
 */

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const VERSION = '0.5.0';
export const PACKAGE_NAME = '@avinashcraft/v2';

/* The directory this file runs from is the package root when installed
 * from npm (scripts/ sits at the package root) and the repo root from
 * a clone. Either way the payload lives next to scripts/. */
export const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

/* One entry per IDE. `detect` lists marker paths under the user's home
 * that must exist for the IDE to count as installed. `skillsDir` is
 * the skills root relative to home, or a function that picks one.
 * Antigravity's global skills live at `.gemini/antigravity/skills/`
 * by the documented layout, but Avinash's own Windows box keeps them
 * at `.gemini/config/skills/` — the installer prefers whichever of
 * the two already exists, and falls back to the documented path. */
export const IDE_REGISTRY = [
  { id: 'claude-code', name: 'Claude Code', detect: ['.claude'], skillsDir: '.claude/skills' },
  { id: 'cursor', name: 'Cursor', detect: ['.cursor'], skillsDir: '.cursor/skills' },
  { id: 'codex', name: 'Codex', detect: ['.codex'], skillsDir: '.codex/skills' },
  { id: 'opencode', name: 'OpenCode', detect: ['.config/opencode'], skillsDir: '.config/opencode/skills' },
  { id: 'gemini', name: 'Gemini CLI', detect: ['.gemini'], skillsDir: '.gemini/skills' },
  { id: 'antigravity', name: 'Antigravity', detect: ['.gemini/antigravity', '.gemini/config'], skillsDir: resolveAntigravityDir },
  { id: 'vscode', name: 'VS Code (Copilot)', detect: ['.copilot'], skillsDir: '.copilot/skills' },
];

export function resolveAntigravityDir(home) {
  if (existsSync(join(home, '.gemini', 'antigravity', 'skills'))) return '.gemini/antigravity/skills';
  if (existsSync(join(home, '.gemini', 'config', 'skills'))) return '.gemini/config/skills';
  return '.gemini/antigravity/skills';
}

export function ideById(id) {
  return IDE_REGISTRY.find((ide) => ide.id === id) || null;
}

export function validateIdeId(id) {
  if (typeof id !== 'string' || !id) return { ok: false, reason: 'an IDE name is required (see `v2 install --list`)' };
  if (!ideById(id)) return { ok: false, reason: `unknown IDE "${id}" (see \`v2 install --list\` for the known ids)` };
  return { ok: true, reason: '' };
}

/* A scoped npm name: @scope/name, lowercase letters, digits and
 * hyphens only. A bare name like `v2` is not a scoped name — and on
 * npm it belongs to someone else, which is why V2 ships scoped. */
export function validatePackageName(name) {
  if (typeof name !== 'string' || !name) return { ok: false, reason: 'a package name is required' };
  if (!/^@[a-z0-9][a-z0-9-]*\/[a-z0-9][a-z0-9-]*$/.test(name)) {
    return { ok: false, reason: `"${name}" is not a scoped npm name (want @scope/name, lowercase letters, digits and hyphens)` };
  }
  return { ok: true, reason: '' };
}

export function isDetected(ide, home) {
  return ide.detect.some((marker) => existsSync(join(home, marker)));
}

export function skillsDirFor(ide, home) {
  const rel = typeof ide.skillsDir === 'function' ? ide.skillsDir(home) : ide.skillsDir;
  return join(home, rel);
}

export function targetDirFor(ide, home) {
  return join(skillsDirFor(ide, home), 'v2');
}

export function displayPath(home, abs) {
  return abs.startsWith(home) ? `~${abs.slice(home.length)}` : abs;
}

export function readInstalledVersion(ide, home) {
  try {
    const marker = JSON.parse(readFileSync(join(targetDirFor(ide, home), '.v2-version'), 'utf8'));
    return typeof marker.version === 'string' ? marker.version : null;
  } catch {
    return null;
  }
}

/* What gets copied into `<skills-dir>/v2/`, as [source, dest-relative]
 * pairs. Directories copy whole; the three staging JSONs are the only
 * files taken from staging/ — the checker and the generator read them
 * at runtime, and the rest of staging/ (drafts, candidate files,
 * PENDING-CHANGES) stays out. Test files are not copied: they need the
 * dev dependencies and cannot run in an installed skill. */
export function payloadEntries(sourceRoot = repoRoot) {
  const entries = [];
  for (const file of ['SKILL.md', 'LICENSE', 'SECURITY.md']) {
    entries.push([join(sourceRoot, file), file]);
  }
  for (const dir of ['scripts', 'references', 'themes', 'examples']) {
    entries.push([join(sourceRoot, dir), dir]);
  }
  for (const file of ['index.json', 'industry-patterns.json', 'industry-patterns-supplements.json']) {
    entries.push([join(sourceRoot, 'staging', 'references', file), join('staging', 'references', file)]);
  }
  return entries;
}

function copyTree(src, dest) {
  for (const entry of readdirSync(src, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      copyTree(join(src, entry.name), join(dest, entry.name));
    } else if (!entry.name.endsWith('.test.mjs')) {
      mkdirSync(dirname(join(dest, entry.name)), { recursive: true });
      cpSync(join(src, entry.name), join(dest, entry.name));
    }
  }
}

function copyEntry([src, rel], destRoot) {
  const dest = join(destRoot, rel);
  if (!existsSync(src)) throw new Error(`payload file is missing: ${src}`);
  if (isDir(src)) {
    mkdirSync(dest, { recursive: true });
    copyTree(src, dest);
  } else {
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(src, dest);
  }
}

function isDir(path) {
  try {
    return statSync(path).isDirectory();
  } catch {
    return false;
  }
}

function countFiles(dir) {
  let n = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    n += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
  }
  return n;
}

export function installIde(ide, home, sourceRoot = repoRoot) {
  const target = targetDirFor(ide, home);
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  for (const entry of payloadEntries(sourceRoot)) copyEntry(entry, target);
  writeFileSync(
    join(target, '.v2-version'),
    JSON.stringify({ name: PACKAGE_NAME, version: VERSION, installedAt: new Date().toISOString() }, null, 2) + '\n',
  );
  return { target, files: countFiles(target) };
}

function listCommand(home) {
  console.log(`V2 install — ${PACKAGE_NAME} ${VERSION}\n`);
  console.log('IDE           Detected  Skills dir                          Installed');
  for (const ide of IDE_REGISTRY) {
    const detected = isDetected(ide, home);
    const installed = detected ? readInstalledVersion(ide, home) : null;
    const dir = displayPath(home, targetDirFor(ide, home));
    console.log(
      `${ide.id.padEnd(13)} ${(detected ? 'yes' : 'no').padEnd(9)} ${dir.padEnd(35)} ${installed || '—'}`,
    );
  }
  console.log('\nInstall into one IDE: v2 install --ide <name>');
  console.log('Install into every detected IDE: v2 install --all');
  console.log('Check the install state: v2 doctor');
  return 0;
}

function installCommand(home, argv) {
  let ideId = null;
  let all = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--ide' && argv[i + 1]) ideId = argv[++i];
    else if (argv[i] === '--all') all = true;
    else if (argv[i] === '--help' || argv[i] === '-h') {
      console.log('Usage:\n  v2 install --list\n  v2 install [--ide <name> | --all]\n\nInstalls the V2 skill into the IDEs on this machine.\nRun `v2 install --list` to see the supported IDEs and paths.');
      return 0;
    } else {
      console.error(`Error: unknown option "${argv[i]}". Run \`v2 install --help\`.`);
      return 2;
    }
  }
  if (!ideId && !all) all = true;

  let targets = [];
  if (ideId) {
    const check = validateIdeId(ideId);
    if (!check.ok) {
      console.error(`Error: ${check.reason}.`);
      console.error(`Known IDEs: ${IDE_REGISTRY.map((ide) => ide.id).join(', ')}.`);
      return 2;
    }
    targets = [ideById(ideId)];
  } else {
    targets = IDE_REGISTRY.filter((ide) => isDetected(ide, home));
    if (!targets.length) {
      console.error('Error: no supported IDE was detected on this machine.');
      console.error('Run `v2 install --list` to see what V2 looks for.');
      return 2;
    }
  }

  for (const ide of targets) {
    if (!isDetected(ide, home)) {
      console.error(`Error: ${ide.name} is not installed here (no ${ide.detect.map((d) => `~/${d}`).join(' or ')} under your home).`);
      console.error('The installer never creates an IDE directory — install the IDE first, then run `v2 install --ide ' + ide.id + '`.');
      return 2;
    }
  }

  for (const ide of targets) {
    const { target, files } = installIde(ide, home);
    console.log(`Installed V2 ${VERSION} into ${ide.name} (${displayPath(home, target)}, ${files} files).`);
  }
  console.log('Security: only check URLs you trust — see SECURITY.md in the installed skill.');
  return 0;
}

function doctorCommand(home) {
  const nodeMajor = Number(process.versions.node.split('.')[0]);
  console.log(`V2 doctor — ${PACKAGE_NAME} ${VERSION}`);
  console.log(`Node ${process.versions.node} (needs >= 18: ${nodeMajor >= 18 ? 'ok' : 'TOO OLD'})`);
  console.log(`CLI: ${join(repoRoot, 'scripts', 'v2.mjs')}`);
  for (const ide of IDE_REGISTRY) {
    const detected = isDetected(ide, home);
    if (!detected) {
      console.log(`${ide.name}: not detected (no ${ide.detect.map((d) => `~/${d}`).join(' or ')}) — skipped`);
      continue;
    }
    const installed = readInstalledVersion(ide, home);
    const where = displayPath(home, targetDirFor(ide, home));
    if (!installed) console.log(`${ide.name}: detected, skill not installed yet (${where})`);
    else if (installed === VERSION) console.log(`${ide.name}: detected, skill ${installed} (matches CLI) — ${where}`);
    else console.log(`${ide.name}: detected, skill ${installed} (CLI is ${VERSION} — run \`v2 install --ide ${ide.id}\` to update) — ${where}`);
  }
  return 0;
}

/* The CLI below runs only when this file is executed directly
 * (`node scripts/install.mjs ...` or via `v2 install`). Importing it
 * from a test must not run the CLI or exit the test process. */
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2);
  const home = homedir();
  let code = 0;
  if (argv[0] === '--doctor') code = doctorCommand(home);
  else if (argv[0] === '--list') code = listCommand(home);
  else code = installCommand(home, argv);
  process.exit(code);
}

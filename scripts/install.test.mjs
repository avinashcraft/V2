/* V2 install tests — `v2 install` / `v2 doctor` (§40).
 * Zero dependencies, Node 18+. Run with `npm test`.
 * Every test that writes anything uses a temp HOME under os.tmpdir()
 * and removes it after — nothing here touches the real home directory.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  IDE_REGISTRY,
  PACKAGE_NAME,
  VERSION,
  ideById,
  installIde,
  isDetected,
  payloadEntries,
  readInstalledVersion,
  targetDirFor,
  validateIdeId,
  validatePackageName,
} from './install.mjs';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const installScript = join(repoRoot, 'scripts', 'install.mjs');
const v2Script = join(repoRoot, 'scripts', 'v2.mjs');
const pkg = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'));

function runInstall(args, home) {
  return spawnSync(process.execPath, [installScript, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
    env: { ...process.env, HOME: home },
  });
}

function runV2(args, home) {
  return spawnSync(process.execPath, [v2Script, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
    env: { ...process.env, HOME: home },
  });
}

function tempHome(tag) {
  const dir = join(tmpdir(), `v2-install-test-${tag}-${process.pid}-${Date.now()}`);
  mkdirSync(dir, { recursive: true });
  return dir;
}

function frontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(match, 'file has YAML frontmatter');
  return match[1];
}

function frontmatterField(text, field) {
  const body = frontmatter(text);
  const line = body.split('\n').find((l) => l.trim().startsWith(`${field}:`));
  assert.ok(line, `frontmatter has ${field}`);
  return line.trim().slice(field.length + 1).trim().replace(/^"|"$/g, '');
}

/* --- registry --- */

test('registry: seven IDEs, each with a unique id, a name and a detect marker', () => {
  assert.equal(IDE_REGISTRY.length, 7);
  const ids = IDE_REGISTRY.map((ide) => ide.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const ide of IDE_REGISTRY) {
    assert.ok(ide.name, `${ide.id} has a name`);
    assert.ok(Array.isArray(ide.detect) && ide.detect.length > 0, `${ide.id} has a detect marker`);
    assert.ok(ide.skillsDir, `${ide.id} has a skills dir`);
  }
  assert.deepEqual(ids, ['claude-code', 'cursor', 'codex', 'opencode', 'gemini', 'antigravity', 'vscode']);
});

test('registry: antigravity prefers the documented path, then Avinash\'s Windows path', () => {
  const home = tempHome('antigravity');
  try {
    const ide = ideById('antigravity');
    assert.equal(ide.skillsDir(home), '.gemini/antigravity/skills');
    mkdirSync(join(home, '.gemini', 'config', 'skills'), { recursive: true });
    assert.equal(ide.skillsDir(home), '.gemini/config/skills');
    mkdirSync(join(home, '.gemini', 'antigravity', 'skills'), { recursive: true });
    assert.equal(ide.skillsDir(home), '.gemini/antigravity/skills');
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('registry: .agents/skills is intentionally not an install target', () => {
  assert.ok(!IDE_REGISTRY.some((ide) => String(ide.skillsDir).includes('.agents')), 'no IDE writes into .agents/skills');
});

/* --- name validation --- */

test('name validation: the locked name passes, the taken bare name fails', () => {
  assert.deepEqual(validatePackageName('@avinashcraft/v2'), { ok: true, reason: '' });
  assert.equal(PACKAGE_NAME, '@avinashcraft/v2');
  assert.equal(validatePackageName('v2').ok, false);
  assert.equal(validatePackageName('@AvinashCraft/v2').ok, false);
  assert.equal(validatePackageName('@avinashcraft').ok, false);
  assert.equal(validatePackageName('').ok, false);
  assert.equal(validatePackageName('@a/b/c').ok, false);
});

test('name validation: package.json name and version agree with the installer', () => {
  assert.equal(pkg.name, PACKAGE_NAME);
  assert.equal(pkg.version, VERSION);
  assert.equal(VERSION, '0.5.0');
  assert.deepEqual(pkg.bin, { v2: 'scripts/v2.mjs' });
});

test('ide validation: known ids pass, unknown ids fail with a reason', () => {
  assert.deepEqual(validateIdeId('cursor'), { ok: true, reason: '' });
  assert.equal(validateIdeId('notanide').ok, false);
  assert.equal(validateIdeId('').ok, false);
  assert.equal(validateIdeId(null).ok, false);
});

/* --- payload --- */

test('payload: entries exist in the repo, include the three staging JSONs, exclude tests', () => {
  const entries = payloadEntries();
  for (const [src] of entries) assert.ok(existsSync(src), `payload source exists: ${src}`);
  const rels = entries.map(([, rel]) => rel);
  assert.ok(rels.includes(join('staging', 'references', 'industry-patterns.json')));
  assert.ok(rels.includes(join('staging', 'references', 'index.json')));
  assert.ok(rels.includes(join('staging', 'references', 'industry-patterns-supplements.json')));
  assert.ok(!rels.some((r) => r.includes('PENDING-CHANGES')), 'staging drafts stay out');
  assert.ok(!rels.some((r) => r.endsWith('.test.mjs')), 'test files stay out');
});

/* --- install into a temp HOME --- */

test('install: fake .claude and .cursor get the full payload, nothing outside', () => {
  const home = tempHome('install');
  try {
    mkdirSync(join(home, '.claude'), { recursive: true });
    mkdirSync(join(home, '.cursor'), { recursive: true });
    const before = new Set(readdirSync(home));
    const result = runInstall(['--all'], home);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Installed V2 0\.5\.0 into Claude Code/);
    assert.match(result.stdout, /Installed V2 0\.5\.0 into Cursor/);
    assert.deepEqual(new Set(readdirSync(home)), before, 'no new top-level entries in HOME');
    for (const ideId of ['claude-code', 'cursor']) {
      const ide = ideById(ideId);
      const target = targetDirFor(ide, home);
      assert.ok(existsSync(join(target, 'SKILL.md')), `${ideId} has SKILL.md`);
      assert.ok(existsSync(join(target, 'scripts', 'check.mjs')), `${ideId} has the checker`);
      assert.ok(existsSync(join(target, 'staging', 'references', 'industry-patterns.json')), `${ideId} has the patterns JSON`);
      assert.ok(existsSync(join(target, 'themes')), `${ideId} has themes`);
      assert.equal(readInstalledVersion(ide, home), '0.5.0');
    }
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('install: the installed copy has no test files and the checker runs from it', () => {
  const home = tempHome('runnable');
  try {
    mkdirSync(join(home, '.claude'), { recursive: true });
    const result = runInstall(['--ide', 'claude-code'], home);
    assert.equal(result.status, 0, result.stderr);
    const target = targetDirFor(ideById('claude-code'), home);
    const scriptFiles = [];
    (function walk(dir) {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (entry.isDirectory()) walk(join(dir, entry.name));
        else scriptFiles.push(entry.name);
      }
    })(join(target, 'scripts'));
    assert.ok(scriptFiles.length > 0, 'scripts copied');
    assert.ok(!scriptFiles.some((f) => f.endsWith('.test.mjs')), 'no test files in the installed copy');
    const check = spawnSync(process.execPath, [join(target, 'scripts', 'check.mjs'), join(target, 'SKILL.md')], {
      cwd: target,
      encoding: 'utf8',
    });
    assert.equal(check.status, 0, check.stdout + check.stderr);
    assert.match(check.stdout, /V2 check/);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('install: re-installing overwrites cleanly and updates the marker', () => {
  const home = tempHome('reinstall');
  try {
    mkdirSync(join(home, '.claude'), { recursive: true });
    const target = targetDirFor(ideById('claude-code'), home);
    installIde(ideById('claude-code'), home);
    writeFileSync(join(target, 'stale-file.txt'), 'left over from the old install\n');
    assert.ok(existsSync(join(target, 'stale-file.txt')), 'stale file planted');
    const first = readFileSync(join(target, '.v2-version'), 'utf8');
    assert.match(first, /"version": "0\.5\.0"/);
    installIde(ideById('claude-code'), home);
    const second = readFileSync(join(target, '.v2-version'), 'utf8');
    assert.match(second, /"version": "0\.5\.0"/);
    assert.ok(!existsSync(join(target, 'stale-file.txt')), 're-install removes files the old install left behind');
    assert.ok(existsSync(join(target, 'SKILL.md')), 'payload still there after re-install');
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('install: no-write-when-absent — undetected IDE exits 2 and creates nothing', () => {
  const home = tempHome('absent');
  try {
    const result = runInstall(['--ide', 'cursor'], home);
    assert.equal(result.status, 2, result.stdout + result.stderr);
    assert.match(result.stderr, /not installed here/);
    assert.deepEqual(readdirSync(home), [], 'nothing created under HOME');
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('install: --all with no IDE detected exits 2 and creates nothing', () => {
  const home = tempHome('none');
  try {
    const result = runInstall(['--all'], home);
    assert.equal(result.status, 2, result.stdout + result.stderr);
    assert.match(result.stderr, /no supported IDE was detected/);
    assert.deepEqual(readdirSync(home), [], 'nothing created under HOME');
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('install: unknown --ide exits 2 and lists the known ids', () => {
  const home = tempHome('unknown');
  try {
    const result = runInstall(['--ide', 'notanide'], home);
    assert.equal(result.status, 2, result.stdout + result.stderr);
    assert.match(result.stderr, /unknown IDE "notanide"/);
    assert.match(result.stderr, /claude-code/);
    assert.deepEqual(readdirSync(home), [], 'nothing created under HOME');
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('install: detection reads the marker dir, not the skills dir', () => {
  const home = tempHome('detect');
  try {
    mkdirSync(join(home, '.cursor', 'skills'), { recursive: true });
    assert.equal(isDetected(ideById('cursor'), home), true);
    assert.equal(isDetected(ideById('claude-code'), home), false);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

/* --- list / doctor --- */

test('list: prints every IDE with a detected flag and a path', () => {
  const home = tempHome('list');
  try {
    mkdirSync(join(home, '.claude'), { recursive: true });
    const result = runInstall(['--list'], home);
    assert.equal(result.status, 0, result.stderr);
    for (const ide of IDE_REGISTRY) {
      assert.match(result.stdout, new RegExp(ide.id), `--list names ${ide.id}`);
    }
    assert.match(result.stdout, /claude-code\s+yes/);
    assert.match(result.stdout, /cursor\s+no/);
    assert.match(result.stdout, /@avinashcraft\/v2 0\.5\.0/);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('doctor: prints the version and one line per IDE, exit 0', () => {
  const home = tempHome('doctor');
  try {
    mkdirSync(join(home, '.claude'), { recursive: true });
    runInstall(['--ide', 'claude-code'], home);
    const result = runV2(['doctor'], home);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /V2 doctor — @avinashcraft\/v2 0\.5\.0/);
    assert.match(result.stdout, /Node \d+\.\d+\.\d+ \(needs >= 18: ok\)/);
    assert.match(result.stdout, /Claude Code: detected, skill 0\.5\.0 \(matches CLI\)/);
    assert.match(result.stdout, /Cursor: not detected/);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('doctor: flags a stale installed version', () => {
  const home = tempHome('stale');
  try {
    mkdirSync(join(home, '.claude', 'skills', 'v2'), { recursive: true });
    writeFileSync(
      join(home, '.claude', 'skills', 'v2', '.v2-version'),
      JSON.stringify({ name: PACKAGE_NAME, version: '0.4.0', installedAt: '2026-11-30T00:00:00.000Z' }, null, 2),
    );
    const result = runV2(['doctor'], home);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Claude Code: detected, skill 0\.4\.0 \(CLI is 0\.5\.0/);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('v2 routing: install and doctor go through scripts/v2.mjs', () => {
  const home = tempHome('routing');
  try {
    mkdirSync(join(home, '.cursor'), { recursive: true });
    const installed = runV2(['install', '--ide', 'cursor'], home);
    assert.equal(installed.status, 0, installed.stderr);
    assert.match(installed.stdout, /Installed V2 0\.5\.0 into Cursor/);
    const help = runV2(['--help'], home);
    assert.equal(help.status, 0, help.stderr);
    assert.match(help.stdout, /v2 install \[--ide <name> \| --all\] \[--list\]/);
    assert.match(help.stdout, /v2 doctor/);
    const version = runV2(['--version'], home);
    assert.equal(version.stdout.trim(), '0.5.0');
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

/* --- pointer skill + plugin sync --- */

test('pointer skill: frontmatter name, description and status agree with the repo-root SKILL.md', () => {
  const root = readFileSync(join(repoRoot, 'SKILL.md'), 'utf8');
  const pointer = readFileSync(join(repoRoot, 'skills', 'v2', 'SKILL.md'), 'utf8');
  assert.equal(frontmatterField(pointer, 'name'), frontmatterField(root, 'name'));
  assert.equal(frontmatterField(pointer, 'description'), frontmatterField(root, 'description'));
  assert.equal(frontmatterField(pointer, 'status'), frontmatterField(root, 'status'));
  assert.match(pointer, /npm i -g @avinashcraft\/v2/);
  assert.match(pointer, /v2 install/);
});

test('plugin: the plugin skill is byte-identical to the skills/v2 pointer skill', () => {
  const a = readFileSync(join(repoRoot, 'skills', 'v2', 'SKILL.md'));
  const b = readFileSync(join(repoRoot, 'plugins', 'v2', 'skills', 'v2', 'SKILL.md'));
  assert.ok(a.equals(b), 'plugins/v2/skills/v2/SKILL.md must be a byte copy of skills/v2/SKILL.md');
});

test('plugin: marketplace and plugin manifests parse and name the same plugin', () => {
  const market = JSON.parse(readFileSync(join(repoRoot, '.claude-plugin', 'marketplace.json'), 'utf8'));
  const plugin = JSON.parse(readFileSync(join(repoRoot, 'plugins', 'v2', '.claude-plugin', 'plugin.json'), 'utf8'));
  assert.equal(market.name, 'v2-marketplace');
  assert.equal(market.plugins.length, 1);
  assert.equal(market.plugins[0].name, 'v2');
  assert.equal(market.plugins[0].source, './plugins/v2');
  assert.equal(plugin.name, 'v2');
  assert.equal(plugin.version, '0.5.0');
  assert.equal(plugin.repository, 'https://github.com/avinashcraft/V2');
});

/* --- VS Code bundle --- */

test('vscode: the bundled payload matches the repo files by hash', () => {
  const hash = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');
  const bundle = join(repoRoot, 'vscode-extension', 'v2');
  assert.ok(existsSync(join(bundle, 'scripts', 'check.mjs')), 'bundle has the checker');
  assert.ok(existsSync(join(bundle, 'SKILL.md')), 'bundle has the skill');
  assert.ok(existsSync(join(bundle, 'SECURITY.md')), 'bundle has the security note the extension points at');
  assert.ok(existsSync(join(bundle, 'staging', 'references', 'industry-patterns.json')), 'bundle has the patterns JSON');
  assert.equal(hash(join(bundle, 'scripts', 'check.mjs')), hash(join(repoRoot, 'scripts', 'check.mjs')));
  assert.equal(hash(join(bundle, 'SKILL.md')), hash(join(repoRoot, 'SKILL.md')));
  assert.equal(hash(join(bundle, 'SECURITY.md')), hash(join(repoRoot, 'SECURITY.md')));
  assert.equal(hash(join(bundle, 'staging', 'references', 'industry-patterns.json')), hash(join(repoRoot, 'staging', 'references', 'industry-patterns.json')));
  assert.ok(!existsSync(join(bundle, 'scripts', 'check.test.mjs')), 'no test files in the bundle');
});

test('vscode: extension manifest names the right publisher, command and icon', () => {
  const manifest = JSON.parse(readFileSync(join(repoRoot, 'vscode-extension', 'package.json'), 'utf8'));
  assert.equal(manifest.name, 'v2-design-check');
  assert.equal(manifest.publisher, 'avinashcraft');
  assert.equal(manifest.version, '0.5.0');
  assert.equal(manifest.main, 'extension.js');
  assert.equal(manifest.icon, 'icon.png');
  assert.equal(manifest.contributes.commands[0].command, 'v2.check');
  const icon = readFileSync(join(repoRoot, 'vscode-extension', 'icon.png'));
  assert.equal(icon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'icon is a PNG');
  assert.equal(icon.readUInt32BE(16), 128, 'icon is 128 wide');
  assert.equal(icon.readUInt32BE(20), 128, 'icon is 128 tall');
  assert.ok(existsSync(join(repoRoot, 'vscode-extension', 'extension.js')), 'extension.js exists');
});

/* --- npm files list --- */

test('npm files: the allowlist includes the three staging JSONs and excludes drafts', () => {
  assert.ok(Array.isArray(pkg.files), 'files field exists');
  assert.ok(pkg.files.includes('scripts'), 'files includes scripts');
  assert.ok(pkg.files.includes('SKILL.md'), 'files includes SKILL.md');
  assert.ok(pkg.files.includes('SECURITY.md'), 'files includes SECURITY.md (the installer copies it)');
  assert.ok(pkg.files.includes('references'), 'files includes references');
  assert.ok(pkg.files.includes('themes'), 'files includes themes');
  assert.ok(pkg.files.includes('staging/references/index.json'), 'files includes staging index.json');
  assert.ok(pkg.files.includes('staging/references/industry-patterns.json'), 'files includes industry-patterns.json');
  assert.ok(pkg.files.includes('staging/references/industry-patterns-supplements.json'), 'files includes supplements');
  assert.ok(!pkg.files.some((f) => f.includes('PENDING-CHANGES')), 'files excludes staging drafts');
  assert.ok(!pkg.files.includes('staging'), 'files does not include all of staging/');
  assert.ok(pkg.files.includes('!scripts/*.test.mjs'), 'files excludes test files');
  assert.deepEqual(pkg.publishConfig, { access: 'public' });
  assert.equal(pkg.scripts.prepublishOnly, 'npm test');
});

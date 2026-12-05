#!/usr/bin/env node
/* V2 command line entry point — v0.5.0.
 * Zero dependencies, Node 18+. This file only routes commands to the
 * real scripts and passes their exit code back, so `v2 check` behaves
 * exactly like `node scripts/check.mjs`.
 *
 * Usage:
 *   v2 check <path|url> [--score] [--report <file.md>]
 *   v2 deep <path|url|dir> [--score] [--report <file.md>]
 *   v2 vibe <words> [--json]
 *   v2 color <name words|#hex> [--json] [--all]
 *   v2 generate <words> [--name "..."] [--headline "..."] [--subhead "..."] [--cta "..."] [--out <file.html>] [--booking] [--copy <copy.json>] [--reference <id>] [--combo <id>] [--color <words>] [--palette <hex,hex,hex>] [--ecommerce --products <products.json> --sale-ends <ISO> --announcement "..."]
 *   v2 patterns [--industry <name>] [--json]
 *   v2 install [--ide <name> | --all] [--list]
 *   v2 doctor
 *   v2 --help
 *   v2 --version
 */

import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const VERSION = '0.5.0';
const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

const HELP = `V2 — check a design or a website, then turn it into its Version 2.

Usage:
  v2 check <path|url> [--score] [--report <file.md>]
  v2 deep <path|url|dir> [--score] [--report <file.md>]
  v2 vibe <words> [--json]
  v2 color <name words|#hex> [--json] [--all]
  v2 generate <words> [--name "..."] [--headline "..."] [--subhead "..."] [--cta "..."] [--out <file.html>] [--booking] [--copy <copy.json>] [--reference <id>] [--combo <id>] [--color <words>] [--palette <hex,hex,hex>] [--ecommerce --products <products.json> --sale-ends <ISO> --announcement "..."]
  v2 patterns [--industry <name>] [--json]
  v2 install [--ide <name> | --all] [--list]
  v2 doctor
  v2 --help
  v2 --version

Commands:
  check   Run the text scan on local files, a folder, or a live URL.
          It reads the code and the copy, flags AI slop, and exits 1
          when anything fails. Add --score to print the V2 score and
          grade, or --report <file.md> to save the findings as a
          Markdown report.
  deep    Run the deep scan on a built site or a live URL. It opens the
          page in a real browser and checks what the text scan cannot
          see: the rendered layout, hover and focus states, and
          accessibility. Needs Playwright, which npm installs as an
          optional extra. The first run downloads Chromium once
          (about 150 MB). If you already have Chrome installed, set
          V2_CHROME_PATH to its path and V2 skips the download.
  vibe    Look up a vibe, mood, industry or feeling in the vibe map
          and print the theme, palette, fonts and what to avoid.
          It reads references/vibe-map.json and needs nothing else.
          Exits 1 when no entry matches. Add --json to print the
          matched entry as JSON.
  color   Look up a colour in the colour-combos map and print the
          combos that use it — the 61 screenshot combos (C-01..C-61)
          and the 3 locked 2-colour combos (LC-1..LC-3). Give a name
          ("jet black", "dark", "neon lime") or an exact hex
          ("#080808"). A colour named in full, or a token in a 60%
          slot, scores a match; the top 5 print by default, --all
          prints every match. Exits 1 when nothing matches.
          Add --json to print the matches as JSON.
  generate
          Write a real landing page from a vibe and a brief. It looks
          the vibe up in the vibe map, takes that theme's palette and
          fonts, and writes a complete static page (header, hero,
          value proposition, features, proof, CTA, footer) to
          generated/<entry>.html, or to --out when given. A clinic or
          coach vibe, or --booking, adds a booking section built to
          the Part S rules. Copy is your words where given (--name,
          --headline, --subhead, --cta) and clearly-marked
          placeholders where not — nothing is invented. --copy
          <copy.json> supplies the page's real copy (value, features,
          proof, hero proof, CTA heading, city, timezone) — a complete
          copy file leaves no placeholder brackets. A named --reference
          leads with palette, fonts and, where the registry records a
          layout mapping, the layout. Without --reference the brief's
          words pick the best-matching reference (the build names the
          matched words), or a random one when nothing matches — the
          build is never empty. --combo <id>
          uses that colour combo's palette instead of the vibe
          entry's (theme, structure, og tags and fonts stay from
          the vibe entry); --color <words> looks the colour up the
          same way v2 color does and takes the top match. --palette
          <dominant,secondary,accent> pins three exact hex colours
          (V2-1064) instead of looking one up. --ecommerce builds a
          store page instead of the services scaffold — categories,
          shop-all grid with filters / sort / search, new arrivals,
          best sellers, trending, flash sale with a live countdown,
          collections, testimonials, newsletter, FAQ. --products
          <products.json> supplies the products (name, price and
          image required; a missing price stops the build, never
          invented); --sale-ends <ISO date> turns the flash sale on;
          --announcement sets the top bar. Sections that need data
          you did not supply are omitted and named out loud. After
          writing, it runs v2 check and the first-impressions gate
          on the page and prints the score. Exits 1 when no entry
          matches or the page fails its own check or gate.

  patterns
          Look up the pattern-library industry patterns (staging/
          references/industry-patterns.json, §33): one landing, hero,
          navigation, footer and CTA pattern per industry, or "none
          recorded" where the library has nothing for that
          industry+part yet. With no --industry it lists every
          industry; --industry <name> resolves by id or alias and
          exits 2 on an unknown industry. Add --json to print the
          industry as JSON.

  install Install the V2 skill into the IDEs on this machine
          (Claude Code, Cursor, Codex, OpenCode, Gemini CLI,
          Antigravity, VS Code Copilot): it copies SKILL.md, the
          checker scripts, the references, the themes and the
          examples into <ide-skills-dir>/v2/. Only IDEs that are
          already installed are touched — an IDE that is not there
          is skipped, never created. --list shows every supported
          IDE, whether it was detected, and the installed version.
          --ide <name> installs into one IDE; --all (the default)
          installs into every detected IDE. Re-installing
          overwrites the old skill copy and updates the
          .v2-version marker. Needs no network.
  doctor  Print the Node version, the CLI version and path, and one
          line per IDE: whether it was detected and which skill
          version it has, if any. Exit 0, report only.

No server, no API key, nothing paid. The text scan runs on plain Node.
`;

function run(script, args) {
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd: repoRoot,
    stdio: 'inherit',
  });
  if (result.error) {
    console.error(`Error: could not run ${script} (${result.error.message}).`);
    process.exit(1);
  }
  process.exit(result.status ?? 1);
}

const args = process.argv.slice(2);
const command = args[0];

if (command === '--help' || command === 'help' || command === '-h') {
  console.log(HELP);
  process.exit(0);
}

if (command === '--version' || command === '-v' || command === 'version') {
  console.log(VERSION);
  process.exit(0);
}

if (command === 'check') {
  run(join(repoRoot, 'scripts', 'check.mjs'), args.slice(1));
}

if (command === 'deep') {
  const deepScript = join(repoRoot, 'scripts', 'deep-scan.mjs');
  if (!existsSync(deepScript)) {
    console.error('Error: deep scan is not built yet (scripts/deep-scan.mjs is missing).');
    console.error('Run `v2 check` for the text scan, or wait for the deep scan to land in a later version.');
    process.exit(2);
  }
  run(deepScript, args.slice(1));
}

if (command === 'vibe') {
  run(join(repoRoot, 'scripts', 'vibe.mjs'), args.slice(1));
}

if (command === 'color') {
  run(join(repoRoot, 'scripts', 'color.mjs'), args.slice(1));
}

if (command === 'generate') {
  run(join(repoRoot, 'scripts', 'generate.mjs'), args.slice(1));
}

if (command === 'patterns') {
  run(join(repoRoot, 'scripts', 'patterns.mjs'), args.slice(1));
}

if (command === 'install') {
  run(join(repoRoot, 'scripts', 'install.mjs'), args.slice(1));
}

if (command === 'doctor') {
  run(join(repoRoot, 'scripts', 'install.mjs'), ['--doctor']);
}

console.log(HELP);
if (command) {
  console.error(`Error: unknown command "${command}".`);
}
process.exit(2);

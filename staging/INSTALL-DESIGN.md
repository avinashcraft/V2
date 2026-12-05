# V2 installation system — design (0.5.0)

Goal: nobody downloads a GitHub ZIP and copies files by hand again. One
command installs the CLI, one more installs the skill into the IDEs the
user already has. Nothing here publishes anything: npm, the VS Code
Marketplace and the Claude plugin marketplace all need Avinash's accounts
plus his explicit go, and the npm release is gated on the §39 security
patch landing first.

## Research (checked 2026-12-02, doc URLs in §7)

### npm
- Scoped packages are private by default; a public scoped package needs
  `"publishConfig": { "access": "public" }`. Provenance needs a
  `repository` URL and an OIDC publish (GitHub Actions `id-token: write`);
  it does not work from a local `npm publish` without OIDC, so provenance
  lives in the publish workflow (`npm publish --provenance`), not in
  `publishConfig`.
- `files` is an allowlist; verify with `npm pack --dry-run` before any
  publish. `bin` maps the `v2` command to `scripts/v2.mjs`.
- Sources: npm publish skill notes (https://skills.lc/Adamkadaban/opencode-config/adamkadaban-opencode-config-skills-npm-publish-skill-md),
  HashHackers publishing guide (https://blog.hashhackers.com/blog/npm-package-publishing/).

### Claude Code plugin marketplace
- A marketplace is a git repo with `.claude-plugin/marketplace.json`
  (`name`, `owner`, `plugins` required). A plugin is a directory with
  `.claude-plugin/plugin.json` (`name` is the only required key) and its
  components at the plugin root (`skills/<name>/SKILL.md`, `agents/`,
  `commands/`, `hooks/`, `.mcp.json`).
- Users run `/plugin marketplace add avinashcraft/V2`, then
  `/plugin install v2@v2-marketplace`. Entry name and manifest name must
  match.
- Sources: Claude Code marketplace reference
  (https://code.claude.com/docs/en/plugins/marketplace-reference),
  create-a-marketplace guide
  (https://code.claude.com/docs/en/plugins/create-marketplace),
  DEV walkthrough
  (https://dev.to/akaranjkar08/claude-code-plugin-marketplace-2026-package-and-publish-50nd).

### VS Code Marketplace (.vsix)
- `npm install -g @vscode/vsce`; `vsce package` builds the `.vsix`,
  `vsce publish` ships it. Publishing needs a publisher account
  (Microsoft account, marketplace.visualstudio.com/manage) and an Azure
  DevOps PAT with Marketplace → Manage scope — or GitHub Actions Trusted
  Publishing (OIDC, `npx @vscode/vsce publish --oidc`). The `icon` in
  `package.json` may not be an SVG.
- Source: VS Code publishing docs
  (https://code.visualstudio.com/api/working-with-extensions/publishing-extension).

### skills.sh / `npx skills add` (vercel-labs/skills)
- Discovery walks `skills/<name>/SKILL.md` up to 3 levels deep; a skill
  is a directory with a `SKILL.md` whose frontmatter `name` matches the
  directory name and `description` is 1–1024 chars. The CLI shallow-clones
  the repo and copies the whole skill folder out.
- Caveat, verified in the research and then by a fixture run
  (§3, 2026-12-02, skills CLI 1.9.1): a repository-root `SKILL.md`
  is treated as one directly targeted skill and the CLI returns
  before scanning `skills/` children — even with `--skill v2` or
  `--full-depth`, because the root skill is also named `v2` and the
  CLI matches by name. So `npx skills add avinashcraft/V2 --skill v2`
  installs the root SKILL.md (the full skill), not the `skills/v2/`
  pointer. That is a good outcome for users, and the README says so
  plainly instead of promising the pointer.
- Sources: skill anatomy
  (https://github.com/wanderlima/agent-skills/blob/HEAD/docs/skill-anatomy.md),
  skills.sh compatibility research
  (https://github.com/andrueandersoncs/skills/blob/HEAD/docs/research/agent-skills-and-skills-sh-compatibility.md),
  npx-skills conventions
  (https://github.com/millette/claude-marketplace/blob/HEAD/plugins/tooling/skills/npx-skills-conventions/SKILL.md),
  npx skills layout research
  (https://github.com/flotilla-org/flotilla/blob/HEAD/docs/agents/research/npx-skills-layout.md).

### IDE skill directories (all verified in the docs above)
| IDE | User skills dir | Detect marker (under $HOME) |
|---|---|---|
| Claude Code | `.claude/skills/` | `.claude/` |
| Cursor | `.cursor/skills/` | `.cursor/` |
| Codex | `.codex/skills/` | `.codex/` |
| OpenCode | `.config/opencode/skills/` | `.config/opencode/` |
| Gemini CLI | `.gemini/skills/` | `.gemini/` |
| Antigravity | `.gemini/antigravity/skills/` (or `.gemini/config/skills/` on Avinash's Windows box — see below) | `.gemini/` |
| VS Code (Copilot) | `.copilot/skills/` | `.copilot/` |

Cursor also reads `.agents/skills/` and the Claude/Codex dirs, but those
are fallback reads, not install targets — installing there too would
double-install for Cursor users, so the installer does not write there.
Antigravity: the documented global path is
`~/.gemini/antigravity/skills/`; Avinash's own Windows box keeps global
skills at `C:\Users\Avinash Chawre\.gemini\config\skills\`. The installer
prefers whichever of the two already exists on the machine, and falls
back to the documented path when neither does. `v2 doctor` prints which
one it used.

## A. npm package — `@avinashcraft/v2` 0.5.0

- Name check (2026-12-02, registry API): unscoped `v2` returns HTTP 200
  (taken, as Claude found); `@avinashcraft/v2` returns HTTP 404
  `{"error":"Not found"}` — the scoped name is available. `bin` stays
  `v2`, so users still type `v2 check`.
- `package.json`: `name` `@avinashcraft/v2`, `version` 0.5.0,
  `repository`/`homepage`/`bugs` → github.com/avinashcraft/V2,
  `keywords` (design audit, ai slop, agent skill, cli),
  `engines` node `>=18` (unchanged), `bin` unchanged,
  `publishConfig: { "access": "public" }` (provenance stays out of
  publishConfig — it only works from the OIDC workflow; see below),
  `prepublishOnly: npm test`,
  `files`: `scripts`, `SKILL.md`, `SECURITY.md`, `references`, `themes`, `examples`,
  `LICENSE`, `README.md`, plus the three data files the runtime reads
  from `staging/references/` — `index.json`,
  `industry-patterns.json`, `industry-patterns-supplements.json`.
  Test files (`scripts/*.test.mjs`) are excluded from the tarball —
  they need the dev dependencies and cannot run in an installed
  package. Everything else in `staging/` (drafts, candidate files,
  PENDING-CHANGES) stays out, as do `node_modules`, `generated`,
  `.github`, `skills/`, `plugins/`, `vscode-extension/`. One npm
  behaviour to know: `npm pack` always includes README and SECURITY
  files at any depth, so `staging/README.md` (1.8 kB) and
  `staging/SECURITY.md` (1.6 kB, an older copy of the root note) ride
  along and the packed file count is 210, two more than the 208 the
  `files` list alone counts. Both are small and harmless.
  `SECURITY.md` is in the list on purpose — the installer copies it
  into every IDE skill dir, and without it `v2 install` from an npm
  install would fail (caught by the dry-run check, 2026-12-02).
- Why the three staging JSONs: `scripts/check.mjs` reads
  `staging/references/index.json` and `industry-patterns.json` (in
  try/catch — the check skips quietly without them), and
  `scripts/industry-patterns.mjs` exits 2 when
  `industry-patterns.json` is missing, so `v2 patterns` and
  `v2 generate --industry` would break in a package without them.
  Shipping the three files is the minimal fix; moving them under
  `references/` is the cleaner follow-up for 0.6.0, not this turn.
- Publish workflow (`.github/workflows/publish-npm.yml`, built here,
  never run here): runs on tag `v*`, `npm ci`, `npm test`,
  `npm pack --dry-run`, then `npm publish --provenance --access public`
  with `id-token: write`. It needs an npm trusted publisher configured
  for the repo first — Avinash's step, listed in §40.
- No `main`/`exports`: V2 is a CLI, not a library. No build step: the
  scripts ship as written (zero runtime dependencies).

### No-npm path (curl-able install script) — OUT
Evaluated and rejected. A `curl … | sh` installer is the manual-ZIP flow
in a trench coat: it asks users to run arbitrary code from a URL, needs
its own maintenance, and npm already solves distribution, updates and
verification (registry + provenance). Shipping one while the §39 URL
bug is open would be irresponsible. The npm route plus `v2 install`
covers it.

## B. `v2 install` + `v2 doctor` (new `scripts/install.mjs`)

- `v2 install --list` — prints every IDE in the registry, whether it
  was detected on this machine, where the skill would land, and which
  version (if any) is already installed there.
- `v2 install [--ide <name> | --all]` — installs into the named IDE, or
  into every detected IDE (`--all`; also the default with no flag).
  Unknown `--ide` exits 2 and lists the known ids. An IDE that is not
  detected exits 2 and says what was looked for — the installer never
  creates an IDE's home directory, and never writes into an IDE the
  user does not have.
- What lands in `<skills-dir>/v2/`: `SKILL.md`, `scripts/`,
  `references/`, `themes/`, `examples/`, `LICENSE`, `SECURITY.md`, the three
  `staging/references/*.json` files (same layout as the repo, so the
  scripts' relative reads work), plus a `.v2-version` marker file
  (`{"name":"@avinashcraft/v2","version":"0.5.0","installedAt":…}`).
  Test files (`scripts/*.test.mjs`) are not copied — they need the
  dev dependencies and cannot run in an installed skill.
- Updates: re-running install removes `<skills-dir>/v2/` and copies
  fresh — nothing outside that one directory is ever touched, and a
  user's own files elsewhere are never overwritten.
- `v2 doctor` — prints the Node version, the CLI version and where it
  runs from, then one line per IDE (detected, skill installed, marker
  version vs CLI version). Exit 0 with the report. It does not fix
  anything; it only reports.
- Home resolution: `os.homedir()` (on Windows that is `%USERPROFILE%`,
  so `C:\Users\Avinash Chawre` resolves the same way). All path logic
  takes an explicit home argument and is exported for tests; the CLI
  passes the real home. No network is needed — install copies from the
  package directory the CLI runs from, so it works from a git clone too.
- The installer and the docs never tell users to run `v2 check` on an
  unknown URL (SECURITY.md already warns this while the §39 bug is
  open). The installed skill's README line says: check a URL you trust.

## C. Marketplaces

### 1. VS Code Marketplace — `vscode-extension/`
- Minimal working extension, not a stub: `package.json` (name
  `v2-design-check`, publisher `avinashcraft`, version 0.5.0, engines
  vscode `^1.85.0`, `main` extension.js, one command `v2.check`
  "V2: Check current file"), `extension.js` (runs the bundled checker
  on the active file, prints to a V2 output channel, shows the score),
  `README.md`, `.vscodeignore`, a generated PNG icon (not SVG — vsce
  refuses SVG icons), and a bundled `v2/` payload (scripts,
  references, the three staging JSONs, SKILL.md, LICENSE).
- No `themes/` in the bundle (13 MB; the extension only runs checks,
  not generate — documented in its README). The bundled files are real
  copies; a test asserts they match the repo originals by hash, so a
  drift fails the suite instead of shipping stale code. Post-publish
  cleanup (0.6.0): depend on `@avinashcraft/v2` instead of bundling.
- Publish (Avinash's step, NOT run here): create the publisher at
  marketplace.visualstudio.com/manage, Azure DevOps PAT with
  Marketplace → Manage scope, `npx @vscode/vsce login avinashcraft`,
  `npx @vscode/vsce publish` — or the OIDC Trusted Publishing route
  from GitHub Actions. Packaging is verified here with
  `npx @vscode/vsce package` (no publish).

### 2. Claude Code plugin marketplace — in-repo
- `.claude-plugin/marketplace.json` at the repo root (marketplace
  `v2-marketplace`, owner Avinash Chawre, one plugin entry `v2`,
  source `./plugins/v2`).
- `plugins/v2/.claude-plugin/plugin.json` (name `v2`, version 0.5.0,
  description, author, homepage, repository, license) and
  `plugins/v2/skills/v2/SKILL.md` — byte-identical to
  `skills/v2/SKILL.md` (the pointer skill), enforced by a test. The
  plugin ships the skill only; the checker runs through the npm CLI
  (`v2` on PATH, or `npx -y @avinashcraft/v2`), so the plugin dir stays
  small and never goes stale on checker code.
- Users: `/plugin marketplace add avinashcraft/V2`, then
  `/plugin install v2@v2-marketplace`. No account needed — the
  marketplace is the public repo itself.

### 3. skills.sh — `skills/v2/`
- `skills/v2/SKILL.md`: the ecosystem entry is a **pointer skill**, not
  a second full copy. It carries the same frontmatter (`name: v2`,
  same description) and a short body that points the agent at the
  canonical instructions in the installed npm package
  (`<pkg>/SKILL.md`, found via `npm root -g`) and tells it to install
  the CLI first (`npm i -g @avinashcraft/v2`) when `v2` is not on
  PATH. This is the spec's own progressive-disclosure pattern, and it
  means the skill text has exactly one canonical copy (the repo-root
  SKILL.md) — a full duplicate would drift. `v2 install` is different:
  it copies the FULL root SKILL.md into the IDE dir, because it runs
  from the package itself and works offline.
- Users: `npx skills add avinashcraft/V2 --skill v2`. What actually
  lands is the repo-root SKILL.md — the full skill — copied with the
  whole repo tree into the agent's skills dir. Verified 2026-12-02
  with a fixture repo (root SKILL.md + `skills/v2/SKILL.md`, both
  named `v2`) and skills CLI 1.9.1: `--list` finds exactly one skill
  (the root one), `--skill v2` selects it by name, and the real
  install lands at `~/.agents/skills/v2/` with the root SKILL.md on
  top and `skills/v2/SKILL.md` nested inside. `--full-depth` does not
  surface the pointer as a second skill either. That outcome is fine
  for users — they get the full skill, not a pointer — but the README
  must say so plainly: `--skill v2` picks the skill by name, it does
  not select the `skills/v2/` pointer. The pointer exists for the
  Claude plugin path and for agents that scan `skills/` dirs, not as
  a separate skills.sh target. If no agent is detected the CLI falls
  back to `~/.agents/skills/v2/` and writes a `.skill-lock.json`
  beside it. The first `npx skills add` run hung on its interactive
  scope prompt (stdin open, no flags) — the fixture runs used
  `-g -y` and `</dev/null`, which finish in ~2s.

## Version bump 0.4.0 → 0.5.0 (scope)
- Bumped: `package.json` + lockfile (name + version), `scripts/v2.mjs`
  (VERSION + header), `scripts/check.mjs` (header, user-agent on the
  safe `fetch` path, console lines, report line), `scripts/deep-scan.mjs`
  (header + VERSION), `scripts/apply-theme.mjs`, `css-parse.mjs`,
  `baseline.mjs` (header comments), SKILL.md status line, README status
  line, CHANGELOG 0.5.0 entry.
- NOT bumped: the `execSync` curl line in `check.mjs` (line ~1658) —
  it sits inside the §39 vulnerable call and is left exactly as is
  until the security fix lands; the fix replaces the whole call
  anyway. `references/*.md` "Status: v0.4.0 — published 2026-11-30"
  lines stay — they date that reference content, not the package.
  CHANGELOG history entries stay (history, not instructions).

## Tests (new `scripts/install.test.mjs`)
- Registry: every IDE id is kebab-case, has a display name, a skills
  dir and detect markers; the known id list is exact.
- Name validation: `@avinashcraft/v2` accepted; bare `v2` rejected
  (taken on npm); malformed scopes rejected.
- Install into a temp HOME: fake `.claude/` present → SKILL.md,
  scripts, references, the three staging JSONs and the marker land in
  `<tmp>/.claude/skills/v2/`; nothing is written outside that one
  directory (assert by listing everything created under the temp home).
- No-write-when-absent: `--ide cursor` with no `~/.cursor` exits 2
  and creates nothing.
- Unknown `--ide` exits 2; `--list` prints every IDE; `doctor`
  prints the version and one line per IDE.
- Sync tests: `skills/v2/SKILL.md` frontmatter + status agree with
  root SKILL.md; `plugins/v2/skills/v2/SKILL.md` is byte-identical to
  `skills/v2/SKILL.md`; the VS Code bundle matches the repo originals
  by hash; the npm `files` list contains the three staging JSONs and
  excludes `staging/PENDING-CHANGES.md`.

## Publish steps for Avinash (gated — §40 lists them all)
1. Land the §39 security patch first. 2. Confirm the npm name
   `@avinashcraft/v2`. 3. npm account + `npm login` (or trusted
   publisher on the repo). 4. `git tag v0.5.0` → the publish workflow
   runs, or `npm publish --access public` by hand (without provenance).
   5. VS Code publisher account + PAT (or OIDC policy). 6. Tag the
   repo — the Claude marketplace and skills.sh need nothing else; they
   read the public repo.

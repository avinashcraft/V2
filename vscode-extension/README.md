# V2 Design Check — VS Code extension

Check the file open in your editor with V2 — copy, layout, colour, type, motion, live links — and turn it into its Version 2: better performance, better UI, AI slop removed.

## Use it

1. Open a file (HTML, CSS, JS, Markdown — anything the checker reads).
2. Run **V2: Check current file** from the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`).
3. The result appears in the **V2** output channel, with the score in a popup.

## What ships inside

The extension bundles the real V2 checker (`v2/scripts/check.mjs`), the references it reads, the three industry-patterns JSONs, the full skill text (`v2/SKILL.md`) and the license. It checks local files only — it never sends a URL anywhere, and it never runs `v2 check` on a link.

For the full skill — `v2 generate`, `v2 deep`, the 928 rules, the themes — install the CLI instead:

```bash
npm i -g @avinashcraft/v2
v2 install --ide vscode
```

## Security

Only check files you trust. The V2 URL fetch path is being fixed (see `v2/SECURITY.md` in this extension) — this command is not affected, because it only ever passes a local file path to the checker.

## Links

- V2 repo: https://github.com/avinashcraft/V2
- License: MIT

# Security Policy

## Reporting a vulnerability

If you find a security vulnerability in V2, report it through a **GitHub Security Advisory** on this repo (Security tab → Report a vulnerability). Don't open a public issue for it.

Include, where you can:

- What the vulnerability is and where it lives (file and line, or URL and steps to reproduce).
- What an attacker could do with it, in plain words.
- The version you checked (see the status line in `README.md`).

The maintainer will confirm the report, fix it, and credit you in the release notes if you want credit.

## What not to put in issues or pull requests

- **No secrets in issues or pull requests.** Never paste API keys, tokens, passwords, private keys, or session cookies into an issue, a pull request, a comment, or a code sample. If you pasted one by accident, revoke it right away and say so in the report.
- **No real user data.** Reports and test cases must use dummy data only — no real names, emails, or personal data.
- **No live credentials in fixtures.** Test fixtures in this repo must contain no working credentials of any kind.

## Scope

V2 is a static repo of Markdown, a zero-dependency Node checker, and theme files. It runs no server, stores no user data, and asks for no credentials. The checker fetches only the URL you pass to it, and only to read that page and audit its links.

Until the URL fetcher is hardened, only check URLs you trust — do not run `v2 check` on a URL you did not choose yourself.

## Supported versions

Only the latest release on GitHub is supported with security fixes. Staging drafts (including any `v0.3.0` draft) are not releases until they are pushed and tagged.

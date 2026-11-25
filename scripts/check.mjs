#!/usr/bin/env node
/* V2 check — placeholder (v0.1.0).
 * Zero dependencies, Node 18+.
 * Detection rules are not locked yet — this only confirms the
 * scaffold runs. The real checker lands after the rules are decided.
 */

const target = process.argv[2];
if (!target) {
  console.log('Usage: node scripts/check.mjs <url-or-path>');
  process.exit(1);
}

console.log(`V2 v0.1.0 — scaffold only.`);
console.log(`Target: ${target}`);
console.log(`Detection rules: not locked yet — coming soon.`);

/* Pick the reference a generate follows (REFERENCES FIRST, §41).
 * Pure function — no file reads, no console, no process exit — so it
 * can be unit-tested on its own. Scoring mirrors scoreEntry in
 * generate.mjs: a match keyword fully present in the brief scores 3,
 * each part present scores 1. The pick bar is 6, not the vibe bar of
 * 3: reference `matches` lists are short keyword lists, and one
 * generic word ("dashboard", "brand", "studio") misfires on its own
 * — two full keyword matches is the smallest honest signal.
 *
 * Returns { ref, score, words, random } where `words` are the brief
 * words that matched (empty on a random pick) and `random` is true
 * only for the fallback. `randomPick` is how the fallback chooses:
 * it takes no arguments and returns one of `refs`. generate.mjs
 * passes a function that honours V2_REFERENCE_FALLBACK when set
 * (tests pin it; production uses Math.random).
 *
 * Throws when the registry holds no references — an empty registry
 * is a build error, never a silent scaffold. */
function tokens(text) {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
}

export function pickReference(refs, queryTokens, randomPick = () => refs[Math.floor(Math.random() * refs.length)]) {
  if (!refs || refs.length === 0) {
    throw new Error('the reference registry is empty — generate needs at least one reference (see staging/references/index.json).');
  }
  let pick = null;
  let pickScore = 0;
  for (const r of refs) {
    let s = 0;
    for (const keyword of r.matches || []) {
      const parts = tokens(keyword);
      if (parts.length === 0) continue;
      if (parts.every((p) => queryTokens.includes(p))) s += 3;
      else for (const p of parts) if (queryTokens.includes(p)) s += 1;
    }
    if (s > pickScore) { pick = r; pickScore = s; }
  }
  if (pick && pickScore >= 6) {
    const words = [...new Set((pick.matches || []).flatMap((m) => tokens(m)).filter((p) => queryTokens.includes(p)))];
    return { ref: pick, score: pickScore, words, random: false };
  }
  return { ref: randomPick(), score: 0, words: [], random: true };
}

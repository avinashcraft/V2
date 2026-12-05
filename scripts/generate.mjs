#!/usr/bin/env node
/* V2 generate — a vibe and a brief to a real page.
 * Zero dependencies, Node 18+.
 *
 * `v2 generate <vibe words> --name "Business" --headline "..." [--out file.html] [--booking] [--combo <id>] [--color <words>] [--palette <hex,hex,hex>] [--assets <assets.json>] [--copy <copy.json>] [--reference <id>] [--industry <name>] [--app] [--redesign <url-or-file>]`
 * REDESIGN MODE (§40, V2-1193–V2-1194): --redesign names the old
 * design — CHECK MODE runs on it first (score + FAILs are the
 * baseline the redesign removes), the reference/vibe/colour match
 * is printed before any HTML is written (layout, hero, sections
 * and motion all follow that match), the 7-step workflow plan
 * prints before the build, and after the build the slop re-check
 * loop runs (v2 check + first-impressions gate inside generate,
 * then `v2 deep`; fix any FAIL and re-run the loop until all pass).
 * Every landing/store generate also writes a WIREFRAME file beside the
 * HTML (<out-basename>-wireframe.md): sitemap → structure → colour →
 * typography → animation → balance → final check, with one IMAGE SLOT
 * per section (subject, size/aspect, alt, a full generation prompt for
 * the collaborating agent/AI, and the --assets path it lands at), so the
 * page ships as a complete design brief, not a placeholder scaffold.
 * `--app` declares the business HAS an app — only then may a phone-hero
 * landing pattern apply (V2-1189); without it a phone-hero pattern
 * falls back to photo-hero and the gap is named in the output.
 * `v2 generate <vibe words> --ecommerce [--products <products.json>] [--sale-ends <ISO>] [--announcement "..."] [--palette <hex,hex,hex>] [--out file.html]`
 * `v2 generate <vibe words> --dashboard --data <data.json> --out <dir> [--consult-value 397] [--reference <id>]`
 *   Dashboard mode: a vibe and a JSON data file to a dashboard page
 *   (theme tokens verbatim, baked data, vendored fonts + ECharts).
 *
 * It looks the vibe up in the vibe map (same scoring as `v2 vibe`),
 * takes that entry's theme, palette and fonts, and writes a complete
 * static landing page: header, hero, value proposition, features,
 * proof, CTA section, footer — the section order the Land-book flow
 * rules ask for (V2-1010–V2-1013). A clinic or coach vibe, or
 * --booking, adds a booking section built to the Part S rules.
 *
 * --combo <id> swaps the palette for one of Avinash's colour combos
 * (references/color-combos.json — C-01..C-61, LC-1..LC-3). Theme,
 * structure, og tags and fonts stay from the vibe entry; combos carry
 * no fonts. Every vibe entry pins its own display + body fonts (§32,
 * V2-1146) — a generate whose entry is missing one exits 2 naming
 * the entry, never a quiet repo-default fallback. --color <words>
 * runs the same lookup as `v2 color` and takes the top match.
 * --palette <dominant,secondary,accent> pins three exact hex colours
 * (V2-1064 — the colours are used verbatim, never re-decided); it is
 * mutually exclusive with --combo/--color. A combo with a missing
 * colour (C-31's 30% is UNCERTAIN, C-05's 10% is an effect with no
 * hex) cannot be used as a palette — the command says so and exits
 * instead of guessing.
 *
 * --assets <assets.json> supplies images for a landing page: a hero
 * image and one image per section (value, features, proof, cta).
 * Paths are relative to the assets file; the files are copied into
 * <out>/assets/ and rendered in their declared section and role at
 * their natural size (V2-1153–V2-1157). A missing file stops the
 * build naming it — never a silent empty slot. --assets needs a
 * landing page, not a store (a store takes its images from
 * --products).
 *
 * --reference <id> names a design reference from the registry
 * (staging/references/index.json — REFERENCES FIRST, V2-1158–
 * V2-1159): the reference's palette and fonts override the vibe
 * entry, its layout leads where the template already renders it —
 * where the registry records a `layoutAppliesAs` mapping (landing,
 * navigation or hero variant); where no mapping is recorded the
 * layout stays a named gap, never a guessed variant —
 * and the vibe defaults fill only the gaps the reference does not
 * cover. The build prints which reference it followed and which
 * gaps fell back to vibe defaults, and the output carries the
 * reference id. An unknown id stops the build naming the known
 * ids. --reference is a colour source like --palette, so it cannot
 * combine with --combo/--color/--palette. On a dashboard the
 * reference palette does not override the theme tokens (dashboard
 * colours are the theme's own, verbatim) — that gap is named in
 * the build output; the reference fonts do apply (merged into the
 * dashboard :root after the theme's own font tokens).
 *
 * --industry <name> names an industry from the pattern-library pattern
 * library (staging/references/industry-patterns.json — §33,
 * V2-1160–V2-1166): the generate follows that industry's recorded
 * landing, hero, navigation, footer and CTA patterns and prints +
 * embeds which pattern each part followed. With no --industry, the
 * vibe entry's industry maps to the index (exact match). A part
 * with no recorded pattern falls back to vibe defaults and the
 * build says so — it never borrows another industry's pattern.
 * A recorded hero/nav pattern is applied only when its type is
 * exactly an existing generator variant (hero: standard / centered
 * / split / editorial; nav: edge / centered / minimal); any other
 * type is a named gap. An unknown industry stops the build naming
 * the known ids. --industry is for landing/store pages, not
 * dashboards.
 *
 * --ecommerce builds a store page instead of the services scaffold:
 * announcement bar, store header with cart, hero with a featured
 * product, trust bar, categories, a shop-all grid with filters /
 * sort / search, new arrivals, best sellers, trending, a flash sale
 * with a live countdown, featured collections, brand story,
 * testimonials, newsletter, FAQ, final CTA, premium footer. Sections
 * that need data the user did not supply are omitted and named out
 * loud — nothing is invented. --products <products.json> supplies
 * the products (name, price and image are required; a missing price
 * stops the build instead of being invented — V2-142). The file's
 * images are copied into <out>/assets/products/. --sale-ends <ISO
 * date> turns the flash sale on; --announcement sets the top bar.
 * --products, --sale-ends and --announcement need --ecommerce.
 *
 * The copy is the user's words where given (--name, --headline,
 * --subhead, --cta) and clearly-marked placeholders where not.
 * Nothing is invented: no fake metrics, no fake testimonials, no
 * fake client names (V2-142). --copy <copy.json> supplies the page's
 * real copy instead of placeholders: value, features (1-3 items of
 * title + text), proof, heroProof, ctaHeading, city, timezone. A
 * complete copy file leaves no placeholder brackets; a partial one
 * fills what it supplies and names the rest in the build output.
 * --copy is landing-only (exits 2 with --dashboard or --ecommerce).
 * The page is a scaffold the user fills in, not a finished lie.
 *
 * After writing, it runs `v2 check` on the page, then the
 * first-impressions gate (landing mode for landing/store pages,
 * dashboard mode for dashboards — §31, GAP-3: before §31 the landing
 * branch never called the gate, so a landing page scored 0/6 while
 * its own check called it "ship it"). If the page does not pass
 * either, the command exits 1 and says so. Exit 0 on a clean page, 1
 * when no vibe entry matches or the page fails its own check or gate,
 * 2 on a usage error.
 */

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { firstImpressionsGate } from './first-impressions-gate.mjs';
import { pickReference } from './reference-pick.mjs';
import { getRecipe } from './recipes.mjs';
import { loadIndustryPatterns, resolvePatterns } from './industry-patterns.mjs';
import { spawnSync } from 'node:child_process';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const BOOKING_ENTRIES = new Set(['health-clinic-care', 'institutional-trust']);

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

/* Named design references (REFERENCES FIRST, §32, V2-1158–V2-1159):
 * staging/references/index.json. A reference named with --reference
 * leads the generate — its palette and fonts override the vibe
 * entry, its layout leads where the template already renders it —
 * and the vibe defaults fill only the gaps the reference does not
 * cover. A null palette/fonts means the reference records none:
 * never invented hexes, never a guessed font name. */
function loadReferences() {
  const file = join(repoRoot, 'staging', 'references', 'index.json');
  if (!existsSync(file)) {
    console.error(`Error: references registry not found at "${file}".`);
    process.exit(2);
  }
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    console.error(`Error: cannot read the references registry "${file}" (${e.message}).`);
    process.exit(2);
  }
}

function loadCombos() {
  const candidates = [
    join(repoRoot, 'references', 'color-combos.json'),
    join(repoRoot, 'staging', 'references', 'color-combos.json'),
  ];
  for (const file of candidates) {
    if (existsSync(file)) {
      return JSON.parse(readFileSync(file, 'utf8'));
    }
  }
  console.error('Error: color-combos.json not found (looked in references/ and staging/references/).');
  process.exit(2);
}

/* A colour combo as a vibe-like palette: dominant 60%, secondary 30%,
 * accent 10%. A combo with a missing colour cannot be a palette — the
 * command errors out instead of guessing (V2-1064). The C-15 split
 * (two 10% colours) becomes accent + accent hex2. A locked 2-colour
 * combo (LC-1..LC-3) has no 10% accent, so it cannot drive a page
 * that needs an accent fill — the command says so. */
function comboToPalette(combo) {
  const byShare = (share) => combo.colors.filter((c) => c.share === share);
  const missing = combo.colors.find((c) => !c.hex);
  if (missing) {
    console.error(`Error: combo ${combo.id} cannot be used as a palette — its ${missing.share}% colour (${missing.name}) has no hex${missing.note ? ` (${missing.note})` : ''}. Pick another combo (see: v2 color --all).`);
    process.exit(2);
  }
  const d = byShare(60)[0];
  const s = byShare(30)[0];
  const a = byShare(10);
  if (!d || !s || a.length === 0) {
    console.error(`Error: combo ${combo.id} is a two-colour combo (60/30) with no 10% accent, so it cannot be used as a page palette. Use a C- combo instead (see: v2 color --all).`);
    process.exit(2);
  }
  const palette = {
    dominant: { name: d.name, hex: d.hex, share: 60 },
    secondary: { name: s.name, hex: s.hex, share: 30 },
    accent: { name: a.map((x) => x.name).join(' + '), hex: a[0].hex, share: 10 },
  };
  if (a.length > 1) palette.accent.hex2 = a[1].hex;
  return palette;
}

function fmtPalette(p) {
  const accent = p.accent.hex2
    ? `${p.accent.name} ${p.accent.hex} + ${p.accent.hex2}`
    : `${p.accent.name} ${p.accent.hex}`;
  return `${p.dominant.name} ${p.dominant.hex} (60%) / ${p.secondary.name} ${p.secondary.hex} (30%) / ${accent} (10%)`;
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

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* "Saira Condensed 800" -> { family: "Saira Condensed", weight: 800 }.
 * "Bricolage Grotesque 800 width 75" -> { family: "Bricolage Grotesque", weight: 800 }.
 * "Inter Tight" -> { family: "Inter Tight", weight: null }. */
function parseFont(str) {
  if (!str) return null;
  const m = str.match(/^(.+?)\s+(\d{3})(?:\s+.*)?$/);
  if (m) return { family: m[1].trim(), weight: Number(m[2]) };
  return { family: str.trim(), weight: null };
}

function fontsUrl(display, body, mono) {
  const parts = [];
  const add = (font, fallbackWeights) => {
    if (!font) return;
    const name = font.family.replace(/ /g, '+');
    const weights = font.weight ? String(font.weight) : fallbackWeights;
    parts.push(`family=${name}:wght@${weights}`);
  };
  add(display, '700;800');
  add(body, '400;700');
  add(mono, '400;500');
  if (parts.length === 0) return null;
  return `https://fonts.googleapis.com/css2?${parts.join('&')}&display=swap`;
}

/* Natural dimensions of an image file (V2-1154): PNG IHDR
 * (big-endian uint32 at bytes 16/20), JPEG SOF0–SOF3 (height 2 bytes
 * at +5, width 2 bytes at +7), GIF (little-endian uint16 at 6/8).
 * WebP and anything else return null — the caller renders without
 * width/height rather than guessing. Same reader as check.mjs. */
function imageDims(buf) {
  if (!buf || buf.length < 12) return null;
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47 && buf.length >= 24)
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  if (buf[0] === 0xFF && buf[1] === 0xD8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xFF) { i++; continue; }
      const marker = buf[i + 1];
      if (marker >= 0xC0 && marker <= 0xC3 && marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC)
        return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      if (marker === 0xD8 || marker === 0xD9 || (marker >= 0xD0 && marker <= 0xD7)) { i += 2; continue; }
      const len = buf.readUInt16BE(i + 2);
      if (len < 2) break;
      i += 2 + len;
    }
    return null;
  }
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf.length >= 10)
    return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  return null;
}

/* width/height attributes from natural dims (V2-1154) — empty when
 * the dims are unknown (WebP), never a guessed size. */
function dimsAttrs(img) {
  return img && img.width && img.height ? ` width="${img.width}" height="${img.height}"` : '';
}

function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const srgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

/* Best text colour on a fill: the palette's own colours first, then
 * white and black. Must reach 4.5:1 (body text bar, V2-025). Pure
 * #000/#fff are a last resort only — V2-013 bans them outside the
 * token block, and the theme's own ink is nearly always better. */
function textOn(fill, palette) {
  const paletteColors = [];
  for (const slot of [palette.dominant, palette.secondary, palette.accent]) {
    if (slot.hex) paletteColors.push(slot.hex);
    if (slot.hex2) paletteColors.push(slot.hex2);
    if (slot.ink_hex) paletteColors.push(slot.ink_hex);
  }
  let best = null;
  let bestRatio = 0;
  for (const c of paletteColors) {
    const r = contrast(fill, c);
    if (r > bestRatio) {
      bestRatio = r;
      best = c;
    }
  }
  if (bestRatio >= 4.5) return { color: best, ratio: bestRatio };
  for (const c of ['#FFFFFF', '#000000']) {
    const r = contrast(fill, c);
    if (r > bestRatio) {
      bestRatio = r;
      best = c;
    }
  }
  return { color: best, ratio: bestRatio };
}

/* ---------- motion vendors (§32, V2-1151–V2-1152) ----------
 * Lenis smooth scroll is wired into every generated page (landing,
 * store, dashboard). GSAP, Motion One and three.js are wired only
 * where the vibe entry's `motion` field calls for them — never
 * claimed when they are not in the output. Same pattern everywhere:
 * the local libs checkout first, then a pinned CDN download (30s
 * timeout), then a named fallback in the build output — never a
 * silent swap, never a broken page. Returns { lenis, extra, notes }
 * where `extra` is null or { kind: 'gsap' | 'motion' | 'three' }. */
function vendorLenis(assetsDir) {
  mkdirSync(assetsDir, { recursive: true });
  const candidates = [
    join(repoRoot, '..', 'libs', 'lenis', 'lenis.min.js'),
    '/home/hatch/workspace/libs/lenis/lenis.min.js',
  ];
  for (const src of candidates) {
    if (existsSync(src)) {
      copyFileSync(src, join(assetsDir, 'lenis.min.js'));
      return true;
    }
  }
  const dl = spawnSync('curl', ['-s', '--max-time', '30', 'https://cdn.jsdelivr.net/npm/lenis@1.3.29/dist/lenis.min.js', '-o', join(assetsDir, 'lenis.min.js')], { encoding: 'utf8' });
  if (dl.status === 0 && existsSync(join(assetsDir, 'lenis.min.js'))) return true;
  return false;
}

function vendorMotion(entry, assetsDir, accentHex) {
  const notes = [];
  const motion = entry.motion || 'lenis';
  const lenis = vendorLenis(assetsDir);
  if (!lenis) notes.push('Lenis not available — smooth scrolling falls back to native scroll-behavior with a no-lenis class (references/motion.md).');
  let extra = null;
  const dl = (url, dest) => {
    const r = spawnSync('curl', ['-s', '--max-time', '30', url, '-o', dest], { encoding: 'utf8' });
    return r.status === 0 && existsSync(dest);
  };
  if (motion === 'lenis+gsap') {
    // GSAP 3.15.0, free since April 2025 (GreenSock Standard License
    // — free, not MIT; references/motion.md). No local copy on this
    // machine, so the pinned CDN is the source.
    const g = dl('https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js', join(assetsDir, 'gsap.min.js'));
    const st = g && dl('https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/ScrollTrigger.min.js', join(assetsDir, 'ScrollTrigger.min.js'));
    if (g && st) extra = { kind: 'gsap' };
    else notes.push('GSAP not available — the hero entrance falls back to the shared .reveal (no GSAP claim in the output).');
  } else if (motion === 'lenis+motion') {
    // Motion One 10.16.2 — the last UMD build (global `Motion`).
    if (dl('https://cdn.jsdelivr.net/npm/motion@10.16.2/dist/motion.umd.min.js', join(assetsDir, 'motion.umd.min.js'))) extra = { kind: 'motion' };
    else notes.push('Motion One not available — the hero entrance falls back to the shared .reveal (no Motion claim in the output).');
  } else if (motion === 'lenis+three') {
    // three.js 0.180.0 module build, via an importmap.
    if (dl('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js', join(assetsDir, 'three.module.js'))) extra = { kind: 'three', accent: accentHex };
    else notes.push('three.js not available — no hero particle field (no three.js claim in the output).');
  }
  return { lenis, extra, notes };
}

/* ---------- §39: theme photo, local to the output dir (V2-1190) ----------
 * The theme's reference photo used to be linked by a relative path
 * back into the repo (../v2-repo/themes/<slug>/<slug>.jpg), which
 * breaks the moment the page is deployed alone. Copy it into
 * <out>/assets/<slug>.jpg and reference it as "assets/<slug>.jpg".
 * Returns the local src, or null when the theme has no photo — the
 * callers then omit the img rather than linking out of the dir. */
function localThemePhoto(entry, outDir) {
  const slug = entry.source.slug || null;
  if (!slug) return null;
  const photoAbs = join(repoRoot, 'themes', slug, `${slug}.jpg`);
  if (!existsSync(photoAbs)) return null;
  const assetsDir = join(outDir, 'assets');
  mkdirSync(assetsDir, { recursive: true });
  copyFileSync(photoAbs, join(assetsDir, `${slug}.jpg`));
  return `assets/${slug}.jpg`;
}

/* ---------- shared landing head + CSS (landing + store) ----------
 * One source of truth for the <head>, the :root tokens and the base
 * CSS — the services landing and the store page share it, so a fix
 * lands in both. GAP-7 fixes live here: :focus-visible (V2-1138),
 * html/body overflow-x: clip (V2-1139), 4px-scale spacing (V2-070),
 * the three --ease-* tokens pinned to V2-1137, the --color-accent-ink
 * alias (sloplint WARN 41), ::selection theming (WARN F16),
 * text-wrap: balance on display heads (WARN F3), .btn hover inside
 * the V2-1130 hover gate + :active scale(0.97) over 120ms (V2-1131),
 * the one load entrance .reveal hidden only under html.js (V2-166,
 * V2-161), the hamburger nav (V2-1140) and nav icons (gate item 1).
 * Since §32 the nav and hero are vibe-driven variants (V2-1148–
 * V2-1149: data-nav edge/centered/minimal, data-hero
 * standard/centered/split/editorial), Lenis is wired into every page
 * (V2-1152; `motion.lenis` false puts class="no-lenis" on <html>),
 * and below-fold sections carry .reveal for first-scroll motion
 * (V2-1150). The `js` class is added by an inline script in the
 * <head>, before first paint — the same pattern the dashboard
 * template uses. Returns { html, fontsNote, buttonRatio }. */
function landingHead(entry, opts, outFile, palette, paletteLine, extraCss, ogOverride, motion) {
  const p = palette;
  const accent = p.accent.hex;
  const accent2 = p.accent.hex2 || null;
  const btn = textOn(accent, p);
  // §32, V2-1146: no silent font default. Every vibe entry pins its
  // own display + body fonts (the CLI guard checks this first); if
  // one is missing here the build stops naming the entry — Anton /
  // Inter are never a fallback and are pinned nowhere.
  const display = parseFont(entry.fonts.display);
  const body = parseFont(entry.fonts.body);
  if (!display || !body) {
    console.error(`Error: the "${entry.id}" vibe entry pins no ${!display ? 'display' : 'body'} font — every entry pins its own display + body fonts (§32, V2-1146). Pick another vibe or set the fonts first.`);
    process.exit(2);
  }
  const mono = parseFont(entry.fonts.mono);
  const fontsNote = [];
  const gf = fontsUrl(display, body, mono);
  const name = escapeHtml(opts.name);
  const headline = escapeHtml(opts.headline);
  const subhead = escapeHtml(opts.subhead);
  /* V2-1190 (§39): the share image must live inside the output dir.
     buildPage / buildStore copy the theme photo into <out>/assets/
     first and pass it as opts.localThemePhoto ("assets/<slug>.jpg");
     only a store/product og override or that local copy is ever used
     here — never a ../v2-repo/ path that breaks on deploy. */
  const photoRel = opts.localThemePhoto || null;
  const ogImage = ogOverride || photoRel;
  const oklchNote = [p.dominant, p.secondary, p.accent]
    .map((s) => (s.oklch ? `${s.name}: ${s.oklch}` : null))
    .filter(Boolean)
    .join(' | ');
  const paletteComment = paletteLine
    ? `${paletteLine} — exact as printed (V2-1064); combos carry no OKLCH and no fonts.`
    : `Palette 60-30-10: ${p.dominant.name} ${p.dominant.hex} / ${p.secondary.name} ${p.secondary.hex} / ${p.accent.name} ${accent}. OKLCH: ${oklchNote || 'n/a'}.`;
  /* §34, V2-1167: the landing variant is page-level, so its marker
     rides on <body> (data-landing + data-pattern); a sidebar nav
     also needs the body offset class. Stores never carry either —
     entry.landing is unset and the store chrome ignores entry.nav.
     §36: the collapsible sidebar shares the sidebar offset (it
     collapses to icons, and the body offset follows via JS); the
     dual sidebar needs the wider offset; the TOC aside needs its
     own offset. */
  const landingApplied = opts.patterns && opts.patterns.applied ? opts.patterns.applied.find((a) => a.part === 'landing') : null;
  const bodyClass = entry.nav === 'sidebar' || entry.nav === 'collapsible-sidebar' ? 'has-sidebar' : entry.nav === 'dual-sidebar' ? 'has-dual-sidebar' : entry.nav === 'toc' ? 'has-toc' : '';
  const bodyAttrs = `${bodyClass ? ` class="${bodyClass}"` : ''}${landingApplied ? ` data-landing="${landingApplied.variant}" data-pattern="${landingApplied.id}"` : ''}`;
  return {
    html: `<!DOCTYPE html>
<html lang="en"${motion && !motion.lenis ? ' class="no-lenis"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name} | ${headline}</title>
<meta name="description" content="${subhead}">
<meta property="og:title" content="${name} | ${headline}">
${ogImage ? `<meta property="og:image" content="${ogImage}">
<!-- The share image — ${ogOverride ? 'the featured product photo' : 'the theme\u2019s reference photo'} — replace it with your own. -->` : ''}
${gf ? `<link href="${gf}" rel="stylesheet">` : ''}
<script>document.documentElement.classList.add('js');</script>
<style>
/* Generated by V2 (v2 generate) from the "${entry.id}" vibe-map entry
   (theme: ${entry.source.slug ?? entry.source.kind}).
   ${paletteComment}${opts.reference ? `\n   ${opts.reference.line}` : ''}${opts.patterns ? `\n   ${opts.patterns.line}` : ''}
   ${fontsNote.length > 0 ? fontsNote.join('; ') + '.' : 'Fonts are the theme\u2019s own.'}
   Accent is used only for the call-to-action fill and key numbers — never for body text. */
:root {
  --color-dominant: ${p.dominant.hex};
  --color-secondary: ${p.secondary.hex};
  --color-accent: ${accent};
  --color-on-accent: ${btn.color};
  --color-accent-ink: ${btn.color};
  --color-danger: #dc2626; /* semantic no-show red (V2-1124) — same value as the rule fixture's --status-bad, not a theme colour */
  ${accent2 ? `--color-accent-2: ${accent2};` : ''}
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --font-display: '${display.family}', sans-serif;
  --font-body: '${body.family}', sans-serif;
  ${mono ? `--font-mono: '${mono.family}', monospace;` : ''}
}
* { box-sizing: border-box; }
html, body { overflow-x: clip; }
html { scroll-behavior: smooth; }
::selection { background: var(--color-accent); color: var(--color-on-accent); }
:focus-visible { outline: 2px solid var(--color-secondary); outline-offset: 2px; }
:disabled { opacity: 0.6; cursor: not-allowed; }
html { scrollbar-color: var(--color-accent) var(--color-dominant); }
input, select, textarea { caret-color: var(--color-accent); }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .reveal, .btn, .cart-drawer { transition: none; }
}
body { margin: 0; background: var(--color-dominant); color: var(--color-secondary); font-family: var(--font-body); font-size: 1.05rem; line-height: 1.6; }
header { max-width: 1120px; margin: 0 auto; padding: 24px; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
header .brand { font-family: var(--font-display); font-size: 1.4rem; }
header nav { display: flex; align-items: center; }
header nav a { margin-left: 28px; color: inherit; text-decoration: none; display: inline-flex; align-items: center; gap: 8px; }
/* V2-129 (§39): nav links carry a visible hover + focus state — an
   accent underline and accent colour, so the deep-scan hover probe
   sees a computed change. */
header nav a:hover, header nav a:focus-visible { color: var(--color-accent); text-decoration: underline; text-underline-offset: 4px; }
.nav-toggle:hover { border-color: var(--color-accent); color: var(--color-accent); }
header nav a svg { flex: none; }
.nav-toggle { display: none; background: transparent; border: 1px solid var(--color-secondary); border-radius: 8px; color: inherit; padding: 8px 12px; cursor: pointer; align-items: center; gap: 8px; font: inherit; }
.btn { display: inline-block; background: var(--color-accent); color: var(--color-on-accent); padding: 16px 28px; border-radius: 8px; text-decoration: none; font-weight: 700; border: 0; cursor: pointer; transition: transform 120ms var(--ease-out); min-height: 44px; line-height: 1.25; }
/* V2-129 (§39 follow-on): the primary button needs a visible hover
   state too, not just the nav links. Colour only — no transform
   here, or V2-1130 fires (hover motion outside the hover media
   gate); the lift already lives in the gated .btn:hover below. */
.btn:hover, .btn:focus-visible { background: color-mix(in oklch, var(--color-accent) 85%, var(--color-secondary)); }
/* V2-954 (§39): no tap target under 24x24. Every button gets a
   24px floor; primary buttons are 44px. The booking submit button
   previously had no styling at all and rendered 480x21px. */
button { min-height: 24px; }
button.btn, .booking button[type="submit"] { min-height: 44px; }
.booking button[type="submit"] { background: var(--color-accent); color: var(--color-on-accent); border: 0; border-radius: 8px; padding: 12px 20px; font: inherit; font-weight: 700; cursor: pointer; }
.booking button[type="submit"]:active { transform: scale(0.97); }
@media (hover: hover) and (pointer: fine) {
  .btn:hover { transform: translateY(-2px); }
}
.btn:active { transform: scale(0.97); }
section { max-width: 1120px; margin: 0 auto; padding: 80px 24px; }
.hero h1 { font-family: var(--font-display); font-size: clamp(2.6rem, 6vw, 4.5rem); line-height: 1.05; margin: 0 0 20px; text-wrap: balance; }
.hero p.lede { font-size: 1.3rem; max-width: 640px; }
.hero .proof { margin-top: 28px; font-size: 0.95rem; opacity: 0.85; }
.value p { font-size: 1.25rem; max-width: 720px; }
.features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.features article { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 28px; }
.features h2 { font-family: var(--font-display); margin: 0 0 12px; text-wrap: balance; }
.proof blockquote { font-size: 1.4rem; max-width: 720px; margin: 0; }
.cta { text-align: center; }
.cta h2 { font-family: var(--font-display); font-size: 2.2rem; margin: 0 0 20px; text-wrap: balance; }
.booking form { display: grid; gap: 12px; max-width: 480px; }
.booking label { font-weight: 700; }
.booking input, .booking select { padding: 12px; font: inherit; border: 1px solid var(--color-secondary); border-radius: 8px; background: transparent; color: inherit; }
.booking .fine { font-size: 0.9rem; opacity: 0.8; }
footer { max-width: 1120px; margin: 0 auto; padding: 40px 24px 64px; font-size: 0.95rem; opacity: 0.85; }
/* The one load entrance (V2-161): the hero only, hidden only when JS
   runs (V2-166). 350ms on the ux-motion curve (gate motion plan). */
html.js .reveal { opacity: 0; transform: translateY(16px); }
.reveal { transition: opacity 350ms cubic-bezier(0.22, 1, 0.36, 1), transform 350ms cubic-bezier(0.22, 1, 0.36, 1); }
/* V2-1192 (§39 follow-on): this MUST be "html.js .reveal.in", not
   ".reveal.in" — the hiding rule above is (0,2,1) and a bare
   ".reveal.in" is (0,2,0), so it loses and .in can never reveal
   anything: every .reveal section stayed opacity 0 forever, hero
   included, and the 3000ms failsafe was useless. The dashboard
   branch already had it right (html.js .reveal.in). */
html.js .reveal.in { opacity: 1; transform: none; }
/* Reduced motion shows the content at rest (taste gate hidden-content):
   the reveal is never hidden when reduced motion is asked for. This
   rule must come AFTER the base .reveal rule above — same specificity,
   so the later rule wins when the media query matches. */
@media (prefers-reduced-motion: reduce) {
  html.js .reveal { opacity: 1; transform: none; }
}
/* Nav + hero are vibe-driven variants (§32, V2-1148–V2-1149):
   data-nav edge (the default) / centered / minimal, data-hero
   standard (the default) / centered / split / editorial. A split
   hero is copy + media in a two-column grid; editorial is oversized
   display type with a hairline rule and no button-first layout. */
header[data-nav="centered"] { flex-direction: column; text-align: center; }
header[data-nav="centered"] nav { justify-content: center; }
header[data-nav="centered"] nav a { margin: 0 16px; }
header[data-nav="minimal"] nav { display: none; }
header[data-nav="minimal"] nav.open { display: flex; }
header[data-nav="minimal"] .nav-toggle { display: inline-flex; }
header .btn-nav { padding: 12px 20px; }
.hero { position: relative; }
.hero[data-hero="centered"] { text-align: center; }
.hero[data-hero="centered"] p.lede { margin-left: auto; margin-right: auto; }
.hero[data-hero="split"] { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; align-items: center; }
.hero[data-hero="split"] figure { margin: 0; }
.hero[data-hero="split"] img { width: 100%; height: auto; display: block; border-radius: 12px; object-fit: cover; }
.hero[data-hero="editorial"] h1 { font-size: clamp(3.4rem, 9vw, 7rem); }
.hero[data-hero="editorial"] hr { border: 0; border-top: 1px solid var(--color-secondary); margin: 32px 0; }
.hero-media { margin: 32px 0 0; }
.hero-media img { width: 100%; height: auto; display: block; border-radius: 12px; object-fit: cover; }
.section-media { margin: 0 0 28px; }
.section-media img { width: 100%; height: auto; display: block; border-radius: 12px; object-fit: cover; }
.hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.hero > *:not(.hero-canvas) { position: relative; z-index: 1; }
@media (max-width: 720px) {
  section { padding: 56px 20px; }
  .features { grid-template-columns: 1fr; }
  .hero[data-hero="split"] { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  header[data-nav="centered"] nav { align-items: center; }
  header { flex-wrap: wrap; }
  header nav { display: none; width: 100%; flex-direction: column; align-items: flex-start; }
  header nav.open { display: flex; }
  header nav a { margin: 8px 0 0; }
  .nav-toggle { display: inline-flex; }
}
${extraCss}</style>
</head>
<body${bodyAttrs}>
`,
    fontsNote,
    buttonRatio: btn.ratio,
  };
}

/* The shared end-of-body script for landing + store pages: the nav
   toggle (V2-1140) and the one load entrance (.reveal) via
   IntersectionObserver (gate items 2–3), plus the motion wiring
   (§32, V2-1151–V2-1152): Lenis smooth scroll on every page; the
   hero entrance from the vibe's lib where one is vendored (GSAP /
   Motion One — the hero then carries no .reveal, so the entrance
   is never doubled); a three.js particle field for lenis+three
   vibes (the canvas is created by the script, so without JS there
   is no canvas at all). Reduced motion turns all of it off, and
   every lib is guarded by a window check — a failed download leaves
   the content visible, never hidden. The store page appends its own
   interactions in a second script block. */
function landingScript(motion, patternJs, noHeroEntrance) {
  motion = motion || { lenis: false, extra: null };
  patternJs = patternJs || '';
  noHeroEntrance = !!noHeroEntrance;
  const lenisTag = motion.lenis ? `<script src="assets/lenis.min.js"></script>\n` : '';
  const gsapTags = motion.extra && motion.extra.kind === 'gsap'
    ? `<script src="assets/gsap.min.js"></script>\n<script src="assets/ScrollTrigger.min.js"></script>\n` : '';
  const motionTags = motion.extra && motion.extra.kind === 'motion'
    ? `<script src="assets/motion.umd.min.js"></script>\n` : '';
  const threeTags = motion.extra && motion.extra.kind === 'three'
    ? `<script type="importmap">{"imports": {"three": "assets/three.module.js"}}</script>
<script type="module">
import * as THREE from 'three';
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  var heroEl = document.querySelector('.hero');
  if (heroEl) {
    var canvas = document.createElement('canvas');
    canvas.className = 'hero-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    heroEl.prepend(canvas);
    try {
      var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
      camera.position.z = 4;
      var count = 320;
      var pos = new Float32Array(count * 3);
      for (var i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 8;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 4;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 2;
      }
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      var points = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x${motion.extra.accent.slice(1)}, size: 0.03, transparent: true, opacity: 0.7 }));
      scene.add(points);
      var size = function () {
        var w = heroEl.clientWidth, h = heroEl.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      size();
      window.addEventListener('resize', size);
      (function tick() {
        requestAnimationFrame(tick);
        points.rotation.y += 0.0006;
        renderer.render(scene, camera);
      })();
    } catch (e) { canvas.remove(); }
  }
}
</script>
` : '';
  const gsapInit = motion.extra && motion.extra.kind === 'gsap' && !noHeroEntrance ? `
    var useGsap = !!(window.gsap && window.ScrollTrigger);
    if (useGsap && !reducedMotion) {
      gsap.registerPlugin(ScrollTrigger);
      if (lenis) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(function (time) { lenis.raf(time * 1000); }); gsap.ticker.lagSmoothing(0); }
      gsap.from('.hero', { y: 16, opacity: 0, duration: 0.35, ease: 'power3.out' });
    }` : '';
  const motionInit = motion.extra && motion.extra.kind === 'motion' && !noHeroEntrance ? `
    if (window.Motion && !reducedMotion) {
      Motion.animate('.hero', { opacity: [0, 1], transform: ['translateY(16px)', 'translateY(0px)'] }, { duration: 0.35, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }` : '';
  return `${lenisTag}${gsapTags}${motionTags}${threeTags}<script>
  (function () {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    var reveal = function (el) { el.classList.add('in'); };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
        });
      });
      document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll('.reveal').forEach(reveal);
    }
    /* V2-1192 (§39): reveal failsafe, same as the dashboard branch —
       after 3000ms every .reveal gets .in whether or not
       IntersectionObserver ever fired, so the hero can never stay
       blank in a screenshot or a slow browser. */
    setTimeout(function () { document.querySelectorAll('.reveal:not(.in)').forEach(reveal); }, 3000);
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var lenis = null;
    if (window.Lenis && !reducedMotion) {
      lenis = new Lenis({ lerp: 0.1 });
      if (!(window.gsap && window.ScrollTrigger)) {
        (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(0);
      }
    }${gsapInit}${motionInit}${patternJs ? `\n${patternJs}` : ''}
  })();
</script>`;
}

/* ---------- pattern variants (§34, V2-1167–V2-1174) ----------
 * The recorded designs are applied, not just named. Every variant is
 * built from the recorded design's own layout/distinct fields; the
 * structure comes from the design, the tokens (colours, fonts) come
 * from the page's own palette (V2-1174) — never the source design's
 * colours, prices, stats or example copy (V2-1173). A part with no
 * recorded pattern keeps the vibe defaults and is named as a gap;
 * a pattern with no variant yet is a named type gap (V2-1174).
 * Each applied part's element carries data-pattern="<id>" so the
 * check can prove the Patterns line tells the truth (V2-1170–V2-1172). */
function appliedByPart(opts) {
  const applied = (opts.patterns && opts.patterns.applied) || [];
  return Object.fromEntries(applied.map((a) => [a.part, a]));
}

function patternMarker(applied, part) {
  return applied[part] ? ` data-pattern="${applied[part].id}"` : '';
}

function hexA(hex, alpha) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/* The three standard nav links (with the gate's icons), shared by
 * the standard nav and the command-palette variant. */
const NAV_LINKS = [
  { href: '#features', label: 'What you get', icon: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>', imgKey: 'features' },
  { href: '#proof', label: 'Results', icon: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 20v-6M11 20V6M17 20v-9M3 20h18"/></svg>', imgKey: 'proof' },
  { href: '#book', label: 'Book', icon: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>', imgKey: 'cta' },
];

function navInnerHtml(applied, assets, bookHref = '#book') {
  /* V2-1188 follow-on: the CTA section is id="cta" and the booking
     form (id="book") exists only with --booking — so the nav's Book
     link lands on #book only when a booking form exists, else on
     #cta, never on a dangling anchor (V2-1127). */
  const links = NAV_LINKS.map((l) => (l.label === 'Book' ? { ...l, href: bookHref } : l));
  if (applied.navigation && applied.navigation.variant === 'media-dropdown') {
    return links.map((l) => {
      const img = assets && assets.sections ? assets.sections[l.imgKey] : null;
      return `<span class="nav-item"><a href="${l.href}">${l.icon}${l.label}</a><span class="nav-drop">${img ? `<figure><img src="${img.src}" alt="${escapeHtml(img.alt)}"${dimsAttrs(img)} loading="lazy"></figure>` : `<span class="drop-panel">${l.label}</span>`}<p>[One line about this section.]</p></span></span>`;
    }).join('\n    ');
  }
  if (applied.navigation && applied.navigation.variant === 'mega-menu') {
    // §36: the first link carries the icon-led dropdown panel (a
    // 2×2 grid of feature links, each with the gate's icon); the
    // other two links stay plain. The dropdown opens on hover and
    // on keyboard focus, like the media dropdown.
    const item = (n) => `<a href="#features">${links[0].icon}<span><strong>[Feature ${n}]</strong><small>[One line about this feature.]</small></span></a>`;
    return links.map((l, i) => {
      if (i === 0) return `<span class="nav-item"><a href="${l.href}">${l.icon}${l.label}</a><span class="nav-drop"><span class="mega-grid">${item('one')}${item('two')}${item('three')}${item('four')}</span></span></span>`;
      return `<a href="${l.href}">${l.icon}${l.label}</a>`;
    }).join('\n    ');
  }
  if (applied.navigation && applied.navigation.variant === 'collapsible-sidebar') {
    return links.map((l) => `<a href="${l.href}">${l.icon}<span class="nav-label">${l.label}</span></a>`).join('\n    ');
  }
  let inner = links.map((l) => `<a href="${l.href}">${l.icon}${l.label}</a>`).join('\n    ');
  if (applied.navigation && applied.navigation.variant === 'command-palette') {
    inner += '\n    <button type="button" class="palette-trigger" data-palette-open>Search <kbd>⌘K</kbd></button>';
  }
  return inner;
}

function paletteHtml(applied, bookHref = '#book') {
  if (!applied.navigation || applied.navigation.variant !== 'command-palette') return '';
  return `
<div class="palette" data-palette hidden>
  <div class="palette-box" role="dialog" aria-label="Search">
    <input type="search" placeholder="Search this page..." aria-label="Search this page">
    <ul>
      <li><a href="#features">What you get</a></li>
      <li><a href="#proof">Results</a></li>
      <li><a href="${bookHref}">Book</a></li>
    </ul>
  </div>
</div>`;
}

function patternCss(applied, palette) {
  const blocks = [];
  blocks.push('.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }');
  /* Landing variants (V2-1167). */
  if (applied.landing && (applied.landing.variant === 'full-bleed-frame' || applied.landing.variant === 'panel-hero')) {
    const v = applied.landing.variant;
    blocks.push(`body[data-landing="${v}"] .hero { background: var(--color-accent); color: var(--color-on-accent); border-radius: 16px; margin: 24px auto; padding: 64px 32px; max-width: 1120px; }`);
    blocks.push(`body[data-landing="${v}"] .hero .btn { background: var(--color-secondary); color: var(--color-dominant); }`);
    blocks.push('.landing-mockup { text-align: left; }');
    blocks.push('.mockup { background: var(--color-dominant); color: var(--color-secondary); border: 1px solid var(--color-secondary); border-radius: 12px; padding: 24px; }');
    blocks.push('.mockup-tilt { transform: perspective(1200px) rotateX(6deg) rotateY(-4deg); }');
    blocks.push('.mockup-label { margin: 0 0 16px; font-size: 0.95rem; opacity: 0.85; }');
    blocks.push('.mockup-bars { display: flex; gap: 8px; }');
    blocks.push('.mockup-bars span { flex: 1; height: 12px; border-radius: 8px; background: var(--color-secondary); }');
    blocks.push('.logo-strip { text-align: center; }');
    blocks.push('.logo-strip .logos { display: flex; gap: 32px; justify-content: center; flex-wrap: wrap; }');
    blocks.push('.logo-strip .logos span { opacity: 0.6; font-weight: 700; }');
    blocks.push('.landing-panel { background: var(--color-accent); color: var(--color-on-accent); border-radius: 16px; text-align: center; }');
    blocks.push('.landing-panel h2 { font-family: var(--font-display); font-size: 2.2rem; margin: 0 0 12px; text-wrap: balance; }');
  }
  if (applied.landing && applied.landing.variant === 'ribbon-dashboard') {
    blocks.push('body[data-landing="ribbon-dashboard"] .hero { background: var(--color-secondary); color: var(--color-dominant); }');
    blocks.push('.landing-ribbon { padding-top: 0; }');
    blocks.push('.landing-ribbon svg { display: block; width: 100%; height: 120px; }');
    blocks.push('.dash-mockup { margin-top: -48px; background: var(--color-secondary); color: var(--color-dominant); border: 1px solid var(--color-dominant); border-radius: 12px; padding: 24px; position: relative; }');
    blocks.push('.dash-mockup .mockup-label { color: var(--color-dominant); }');
    blocks.push('.dash-bars { display: flex; gap: 8px; align-items: flex-end; margin-top: 16px; }');
    blocks.push('.dash-bars span { flex: 1; background: var(--color-accent); border-radius: 4px 4px 0 0; }');
  }
  if (applied.landing && applied.landing.variant === 'illustration-border') {
    blocks.push('body[data-landing="illustration-border"] .hero { border: 3px solid var(--color-secondary); outline: 1px solid var(--color-secondary); outline-offset: 8px; border-radius: 4px; }');
    blocks.push('.landing-frame { border: 3px solid var(--color-secondary); outline: 1px solid var(--color-secondary); outline-offset: 8px; border-radius: 4px; text-align: center; }');
    blocks.push('.frame-wordmark { font-family: var(--font-display); font-size: clamp(3rem, 12vw, 8rem); line-height: 1; margin: 0 0 24px; }');
    blocks.push('.frame-art { border: 1px solid var(--color-secondary); border-radius: 8px; padding: 48px 24px; }');
    blocks.push('.frame-art img { width: 100%; height: auto; display: block; border-radius: 8px; object-fit: cover; }');
  }
  if (applied.landing && applied.landing.variant === 'black-type-hero') {
    blocks.push('body[data-landing="black-type-hero"] .hero { background: var(--color-secondary); color: var(--color-dominant); }');
    blocks.push('body[data-landing="black-type-hero"] .hero h1 { font-size: clamp(3.6rem, 11vw, 8rem); }');
  }
  if (applied.landing && applied.landing.variant === 'waitlist-photo-hero') {
    blocks.push('.landing-waitlist { text-align: center; }');
    blocks.push('.landing-waitlist h2 { font-family: var(--font-display); font-size: 2.2rem; margin: 0 0 12px; text-wrap: balance; }');
    blocks.push('.pill { display: inline-block; border: 1px solid var(--color-secondary); border-radius: 999px; padding: 8px 16px; }');
    blocks.push('.waitlist-form { display: flex; gap: 12px; justify-content: center; max-width: 480px; margin: 24px auto; }');
    blocks.push('.waitlist-form input { flex: 1; padding: 12px; font: inherit; border: 1px solid var(--color-secondary); border-radius: 8px; background: transparent; color: inherit; }');
    blocks.push('.waitlist-form input::placeholder { color: inherit; opacity: 0.7; }');
    blocks.push('.social-proof { font-size: 0.95rem; opacity: 0.85; }');
    blocks.push('.photo-prompt { position: relative; margin: 32px 0; }');
    blocks.push('.photo-prompt img { width: 100%; height: auto; display: block; border-radius: 12px; object-fit: cover; }');
    blocks.push('.photo-placeholder { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 96px 24px; text-align: center; }');
    blocks.push(`.prompt-box { position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%); width: min(560px, calc(100% - 48px)); background: ${hexA(palette.dominant.hex, 0.88)}; border: 1px solid var(--color-secondary); border-radius: 12px; padding: 16px 20px; text-align: left; }`);
    blocks.push('.prompt-box p { margin: 0; }');
    blocks.push('.prompt-box .chips { display: flex; gap: 8px; flex-wrap: wrap; margin: 12px 0 0; }');
    blocks.push('.prompt-box .chips span { border: 1px solid var(--color-secondary); border-radius: 999px; padding: 4px 12px; font-size: 0.9rem; }');
    blocks.push('.landing-waitlist .logos { display: flex; gap: 32px; justify-content: center; flex-wrap: wrap; }');
    blocks.push('.landing-waitlist .logos span { opacity: 0.6; font-weight: 700; }');
  }
  /* §36 landing variants (V2-1175). The signature section carries
   * class "landing-panel" as the V2-1172 scope hook (the checker
   * reads the variant's own section by that class); the variant's
   * own class carries the styling. Colours and fonts are the page's
   * own tokens, never the source design's (V2-1174). */
  if (applied.landing && applied.landing.variant === 'product-grid') {
    blocks.push('.product-tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; text-align: left; margin-top: 32px; }');
    blocks.push('.product-tile { border: 1px solid var(--color-secondary); border-radius: 12px; overflow: hidden; }');
    blocks.push('.product-tile .tile-media { aspect-ratio: 4 / 3; background: var(--color-accent); color: var(--color-on-accent); display: flex; align-items: center; justify-content: center; font-weight: 700; }');
    blocks.push('.product-tile h3 { font-family: var(--font-display); margin: 16px 16px 4px; }');
    blocks.push('.product-tile .tile-price { margin: 0 16px 16px; }');
    blocks.push('.product-grid h2 { font-family: var(--font-display); font-size: 2.2rem; margin: 0 0 12px; text-wrap: balance; }');
  }
  if (applied.landing && applied.landing.variant === 'product-hero') {
    blocks.push('body[data-landing="product-hero"] .hero { text-align: center; }');
    blocks.push('body[data-landing="product-hero"] .hero p.lede { margin-left: auto; margin-right: auto; }');
    blocks.push('.product-showcase { max-width: 560px; margin: 0 auto; border: 1px solid var(--color-secondary); border-radius: 16px; overflow: hidden; text-align: left; }');
    blocks.push('.product-showcase img { width: 100%; height: auto; display: block; object-fit: cover; }');
    blocks.push('.product-showcase .card-body { padding: 24px; }');
    blocks.push('.product-showcase h2 { font-family: var(--font-display); font-size: 1.8rem; margin: 0 0 8px; }');
    blocks.push('.product-showcase .showcase-price { font-weight: 700; }');
    blocks.push('.photo-placeholder { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 96px 24px; text-align: center; }');
  }
  if (applied.landing && applied.landing.variant === 'framed-photo-hero') {
    blocks.push('.framed-photo { border: 3px solid var(--color-accent); outline: 1px solid var(--color-accent); outline-offset: 8px; border-radius: 4px; }');
    blocks.push('.framed-photo img { width: 100%; height: auto; display: block; border-radius: 4px; object-fit: cover; }');
    blocks.push('.framed-photo h2 { font-family: var(--font-display); font-size: 2rem; margin: 24px 0 8px; text-align: center; }');
    blocks.push('.framed-photo p { text-align: center; }');
    blocks.push('.photo-placeholder { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 96px 24px; text-align: center; }');
  }
  if (applied.landing && applied.landing.variant === 'phone-hero') {
    blocks.push('.phone-hero { text-align: center; }');
    blocks.push('.phone-hero h2 { font-family: var(--font-display); font-size: 2rem; margin: 0 0 12px; }');
    blocks.push('.phone-hero .phone { width: 280px; max-width: 100%; margin: 32px auto 0; border: 2px solid var(--color-secondary); border-radius: 32px; padding: 12px; background: var(--color-dominant); }');
    blocks.push('.phone-hero .phone-screen { min-height: 480px; border: 1px solid var(--color-secondary); border-radius: 24px; padding: 24px 16px; text-align: left; }');
    blocks.push('.phone-hero .phone-screen p { margin: 0 0 12px; }');
  }
  if (applied.landing && applied.landing.variant === 'photo-hero') {
    blocks.push('.photo-hero-panel img { width: 100%; height: auto; display: block; border-radius: 12px; object-fit: cover; }');
    blocks.push('.photo-hero-panel h2 { font-family: var(--font-display); font-size: 2rem; margin: 24px 0 8px; text-align: center; }');
    blocks.push('.photo-hero-panel p { text-align: center; }');
    blocks.push('.photo-placeholder { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 96px 24px; text-align: center; }');
  }
  /* §36 hero variants (V2-1177). The hero section carries
   * data-hero="<variant>" (the application block sets entry.hero);
   * the phone frames and the photo placeholder are scoped to the
   * variant so a landing phone-hero on the same page keeps its own
   * sizing. The photo hero's overlay is a scrim of the page's own
   * secondary token fading to transparent, with the dominant token
   * as the text — the photo is arbitrary, so the overlay text uses
   * the page's contrast pair, never a literal colour (V2-013,
   * V2-027). */
  if (applied.hero && applied.hero.variant === 'photo-phones') {
    blocks.push('.hero-photo-phones .hero-photo img { width: 100%; height: auto; display: block; border-radius: 12px; object-fit: cover; }');
    blocks.push('.hero-phones { display: flex; gap: 16px; justify-content: center; margin-top: -64px; position: relative; }');
    blocks.push('.hero-phones .phone { flex: 0 1 200px; width: 200px; max-width: 100%; margin: 0; border: 2px solid var(--color-secondary); border-radius: 32px; padding: 12px; background: var(--color-dominant); }');
    blocks.push('.hero-phones .phone-screen { min-height: 320px; border: 1px solid var(--color-secondary); border-radius: 24px; padding: 24px 16px; text-align: left; }');
    blocks.push('.hero-phones .phone-screen p { margin: 0 0 12px; }');
    blocks.push('.photo-placeholder { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 96px 24px; text-align: center; }');
    blocks.push('@media (max-width: 720px) { .hero-phones { margin-top: 24px; flex-direction: column; align-items: center; } }');
  }
  if (applied.hero && applied.hero.variant === 'photo-trio') {
    blocks.push('.hero-trio { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 32px; }');
    blocks.push('.hero-trio img { width: 100%; height: 100%; display: block; border-radius: 12px; object-fit: cover; aspect-ratio: 4 / 3; }');
    blocks.push('.photo-placeholder { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 96px 24px; text-align: center; }');
    blocks.push('@media (max-width: 720px) { .hero-trio { grid-template-columns: 1fr; } }');
  }
  if (applied.hero && applied.hero.variant === 'wireframe') {
    blocks.push('.hero-wireframe { position: relative; overflow: hidden; }');
    blocks.push('.wireframe-bg { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.4; }');
    blocks.push('.hero-wireframe h1, .hero-wireframe p { position: relative; }');
  }
  if (applied.hero && applied.hero.variant === 'photo') {
    blocks.push('.hero-photo { position: relative; padding: 0; overflow: hidden; }');
    blocks.push('.hero-photo .hero-photo-full { margin: 0; }');
    blocks.push('.hero-photo .hero-photo-full img { width: 100%; height: auto; display: block; object-fit: cover; }');
    blocks.push(`.hero-photo .hero-overlay { position: absolute; inset: auto 0 0 0; padding: 96px 48px 48px; background: linear-gradient(to top, ${hexA(palette.secondary.hex, 0.78)}, transparent); color: var(--color-dominant); }`);
    blocks.push('.photo-placeholder { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 96px 24px; text-align: center; }');
    blocks.push('@media (max-width: 720px) { .hero-photo .hero-overlay { padding: 64px 24px 24px; } }');
  }
  /* Nav variants (V2-1163, V2-1170). */
  if (applied.navigation && applied.navigation.variant === 'sidebar') {
    blocks.push('header[data-nav="sidebar"] { position: fixed; left: 0; top: 0; bottom: 0; width: 240px; max-width: none; margin: 0; flex-direction: column; align-items: flex-start; justify-content: flex-start; padding: 24px 20px; border-right: 1px solid var(--color-secondary); background: var(--color-dominant); z-index: 10; }');
    blocks.push('header[data-nav="sidebar"] nav { display: flex; flex-direction: column; align-items: flex-start; width: 100%; }');
    blocks.push('header[data-nav="sidebar"] nav a { margin: 12px 0 0; }');
    blocks.push('body.has-sidebar { padding-left: 240px; }');
    blocks.push('@media (max-width: 720px) { header[data-nav="sidebar"] { position: static; width: auto; max-width: 1120px; margin: 0 auto; flex-direction: row; align-items: center; padding: 24px; border-right: 0; } body.has-sidebar { padding-left: 0; } }');
  }
  if (applied.navigation && applied.navigation.variant === 'floating-pill') {
    blocks.push('header[data-nav="floating-pill"] { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); width: max-content; max-width: calc(100% - 32px); margin: 0; padding: 8px 8px 8px 20px; border-radius: 999px; background: var(--color-secondary); color: var(--color-dominant); gap: 12px; z-index: 10; }');
    blocks.push('header[data-nav="floating-pill"] nav a { color: var(--color-dominant); }');
    blocks.push('header[data-nav="floating-pill"] .nav-toggle { border-color: var(--color-dominant); }');
    blocks.push('header[data-nav="floating-pill"] .nav-clock { font-size: 0.9rem; opacity: 0.85; }');
    blocks.push('@media (max-width: 720px) { header[data-nav="floating-pill"] .nav-clock { display: none; } }');
    /* §41.10: the pill nav is fixed (top 16px, ~52px tall, bottom ~68px)
       and the landing template has no scroll-margin, so an anchor jump
       lands the section top under the nav — measured coveredPx 84.1 on
       the proof page at 1280x700 (nav bottom 67.8 + ~16px jump overshoot).
       96px clears the nav with room; only emitted with the pill nav. */
    blocks.push('section[id] { scroll-margin-top: 96px; }');
  }
  if (applied.navigation && applied.navigation.variant === 'media-dropdown') {
    blocks.push('header[data-nav="media-dropdown"] { border-radius: 999px; border: 1px solid var(--color-secondary); padding: 8px 8px 8px 20px; width: max-content; max-width: calc(100% - 32px); margin: 0 auto; }');
    blocks.push('.nav-item { position: relative; display: inline-block; }');
    blocks.push('.nav-drop { display: none; position: absolute; top: calc(100% + 12px); left: 0; width: 280px; background: var(--color-dominant); border: 1px solid var(--color-secondary); border-radius: 12px; overflow: hidden; z-index: 20; text-align: left; }');
    blocks.push('.nav-item:focus-within .nav-drop { display: block; }');
    blocks.push('.nav-drop figure { margin: 0; }');
    blocks.push('.nav-drop img { width: 100%; height: 160px; object-fit: cover; display: block; }');
    blocks.push('.drop-panel { display: flex; align-items: center; justify-content: center; height: 160px; background: var(--color-accent); color: var(--color-on-accent); font-weight: 700; }');
    blocks.push('.nav-drop p { margin: 0; padding: 12px 16px; }');
    blocks.push('@media (hover: hover) and (pointer: fine) { .nav-item:hover .nav-drop { display: block; } }');
  }
  if (applied.navigation && applied.navigation.variant === 'command-palette') {
    blocks.push('.palette-trigger { background: transparent; border: 1px solid var(--color-secondary); border-radius: 8px; color: inherit; padding: 8px 12px; cursor: pointer; font: inherit; display: inline-flex; align-items: center; gap: 8px; margin-left: 28px; }');
    blocks.push('.palette-trigger kbd { border: 1px solid currentColor; border-radius: 4px; padding: 0 8px; font: inherit; }');
    blocks.push('.palette-trigger:active { transform: scale(0.97); }');
    blocks.push('.palette { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45); z-index: 50; display: flex; align-items: flex-start; justify-content: center; padding: 15vh 16px 16px; }');
    blocks.push('.palette[hidden] { display: none; }');
    blocks.push('.palette-box { background: var(--color-dominant); color: var(--color-secondary); border: 1px solid var(--color-secondary); border-radius: 12px; padding: 16px; width: min(560px, 100%); }');
    blocks.push('.palette-box input { width: 100%; padding: 12px; font: inherit; border: 1px solid var(--color-secondary); border-radius: 8px; background: transparent; color: inherit; }');
    blocks.push('.palette-box ul { list-style: none; margin: 12px 0 0; padding: 0; }');
    blocks.push('.palette-box li a { display: block; padding: 12px; border-radius: 8px; color: inherit; text-decoration: none; }');
    blocks.push('@media (hover: hover) and (pointer: fine) { .palette-box li a:hover { background: var(--color-accent); color: var(--color-on-accent); } }');
  }
  /* §36 nav variants (V2-1178). The TOC aside and the dual rail
   * are fixed side elements with a body offset class, like the
   * sidebar; on a narrow screen they go static above the page. */
  if (applied.navigation && applied.navigation.variant === 'toc') {
    blocks.push('.toc-nav { position: fixed; left: 0; top: 0; bottom: 0; width: 240px; padding: 24px 20px; border-right: 1px solid var(--color-secondary); background: var(--color-dominant); z-index: 10; }');
    blocks.push('.toc-nav p { font-size: 0.9rem; opacity: 0.7; margin: 0 0 12px; }');
    blocks.push('.toc-nav a { display: block; margin: 12px 0 0; color: inherit; text-decoration: none; }');
    blocks.push('body.has-toc { padding-left: 240px; }');
    blocks.push('@media (max-width: 720px) { .toc-nav { position: static; width: auto; border-right: 0; border-bottom: 1px solid var(--color-secondary); padding: 24px; } body.has-toc { padding-left: 0; } }');
  }
  if (applied.navigation && applied.navigation.variant === 'mega-menu') {
    blocks.push('header[data-nav="mega-menu"] { border-radius: 999px; background: var(--color-secondary); color: var(--color-dominant); padding: 8px 8px 8px 20px; width: max-content; max-width: calc(100% - 32px); margin: 0 auto; }');
    blocks.push('header[data-nav="mega-menu"] nav a { color: var(--color-dominant); }');
    blocks.push('header[data-nav="mega-menu"] .nav-toggle { border-color: var(--color-dominant); }');
    blocks.push('header[data-nav="mega-menu"] .nav-item { position: relative; display: inline-block; }');
    blocks.push('header[data-nav="mega-menu"] .nav-drop { display: none; position: absolute; top: calc(100% + 12px); left: 0; width: 480px; max-width: calc(100vw - 48px); background: var(--color-dominant); border: 1px solid var(--color-secondary); border-radius: 12px; overflow: hidden; z-index: 20; text-align: left; }');
    blocks.push('header[data-nav="mega-menu"] .nav-item:focus-within .nav-drop { display: block; }');
    blocks.push('.mega-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 8px; }');
    blocks.push('.mega-grid a { display: flex; gap: 12px; align-items: flex-start; padding: 12px; border-radius: 8px; color: var(--color-secondary); text-decoration: none; }');
    blocks.push('.mega-grid a span { display: block; }');
    blocks.push('.mega-grid a strong { display: block; }');
    blocks.push('.mega-grid a small { opacity: 0.75; }');
    blocks.push('@media (hover: hover) and (pointer: fine) { header[data-nav="mega-menu"] .nav-item:hover .nav-drop { display: block; } .mega-grid a:hover { background: var(--color-accent); color: var(--color-on-accent); } }');
  }
  if (applied.navigation && applied.navigation.variant === 'dual-sidebar') {
    blocks.push('.dual-rail { position: fixed; left: 0; top: 0; bottom: 0; width: 56px; padding: 24px 0; border-right: 1px solid var(--color-secondary); background: var(--color-dominant); z-index: 10; display: flex; flex-direction: column; align-items: center; gap: 16px; }');
    blocks.push('.dual-rail a { color: inherit; }');
    blocks.push('header[data-nav="dual-sidebar"] { position: fixed; left: 56px; top: 0; bottom: 0; width: 240px; max-width: none; margin: 0; flex-direction: column; align-items: flex-start; justify-content: flex-start; padding: 24px 20px; border-right: 1px solid var(--color-secondary); background: var(--color-dominant); z-index: 10; }');
    blocks.push('header[data-nav="dual-sidebar"] nav { display: flex; flex-direction: column; align-items: flex-start; width: 100%; }');
    blocks.push('header[data-nav="dual-sidebar"] nav a { margin: 12px 0 0; }');
    blocks.push('body.has-dual-sidebar { padding-left: 312px; }');
    blocks.push('@media (max-width: 720px) { .dual-rail { position: static; width: auto; flex-direction: row; padding: 12px 24px; border-right: 0; border-bottom: 1px solid var(--color-secondary); } header[data-nav="dual-sidebar"] { position: static; left: auto; width: auto; max-width: 1120px; margin: 0 auto; flex-direction: row; align-items: center; padding: 24px; border-right: 0; } body.has-dual-sidebar { padding-left: 0; } }');
  }
  if (applied.navigation && applied.navigation.variant === 'collapsible-sidebar') {
    blocks.push('header[data-nav="collapsible-sidebar"] { position: fixed; left: 0; top: 0; bottom: 0; width: 240px; max-width: none; margin: 0; flex-direction: column; align-items: flex-start; justify-content: flex-start; padding: 24px 20px; border-right: 1px solid var(--color-secondary); background: var(--color-dominant); z-index: 10; }');
    blocks.push('header[data-nav="collapsible-sidebar"] nav { display: flex; flex-direction: column; align-items: flex-start; width: 100%; }');
    blocks.push('header[data-nav="collapsible-sidebar"] nav a { margin: 12px 0 0; display: inline-flex; align-items: center; gap: 8px; }');
    blocks.push('header[data-nav="collapsible-sidebar"].collapsed { width: 72px; padding: 24px 12px; }');
    blocks.push('header[data-nav="collapsible-sidebar"].collapsed .brand, header[data-nav="collapsible-sidebar"].collapsed .nav-label { display: none; }');
    blocks.push('.sidebar-toggle { background: transparent; border: 1px solid var(--color-secondary); border-radius: 8px; color: inherit; padding: 8px; cursor: pointer; font: inherit; margin-top: 24px; }');
    blocks.push('body.has-sidebar { padding-left: 240px; }');
    blocks.push('body.has-sidebar-collapsed { padding-left: 72px; }');
    blocks.push('@media (max-width: 720px) { header[data-nav="collapsible-sidebar"] { position: static; width: auto; max-width: 1120px; margin: 0 auto; flex-direction: row; align-items: center; padding: 24px; border-right: 0; } header[data-nav="collapsible-sidebar"].collapsed { width: auto; } header[data-nav="collapsible-sidebar"].collapsed .brand, header[data-nav="collapsible-sidebar"].collapsed .nav-label { display: inline; } body.has-sidebar, body.has-sidebar-collapsed { padding-left: 0; } }');
  }
  /* Footer variants (V2-1168). */
  if (applied.footer && (applied.footer.variant === 'giant-wordmark' || applied.footer.variant === 'giant-striped-wordmark')) {
    blocks.push(`footer[data-footer="${applied.footer.variant}"] { overflow: hidden; padding-bottom: 24px; }`);
    blocks.push(`footer[data-footer="${applied.footer.variant}"] .wordmark { font-family: var(--font-display); font-size: clamp(4rem, 18vw, 12rem); line-height: 0.8; margin: 0 0 24px; white-space: nowrap; }`);
    if (applied.footer.variant === 'giant-striped-wordmark') {
      blocks.push('footer[data-footer="giant-striped-wordmark"] .wordmark { background: repeating-linear-gradient(180deg, var(--color-secondary) 0 6px, transparent 6px 12px); -webkit-background-clip: text; background-clip: text; color: transparent; }');
    }
  }
  if (applied.footer && (applied.footer.variant === 'newsletter-sitemap' || applied.footer.variant === 'band' || applied.footer.variant === 'landmark-band')) {
    const v = applied.footer.variant;
    blocks.push(`footer[data-footer="${v}"] { max-width: none; background: var(--color-accent); color: var(--color-on-accent); opacity: 1; padding: 56px 24px 40px; }`);
    blocks.push(`footer[data-footer="${v}"] .footer-inner { max-width: 1120px; margin: 0 auto; }`);
    blocks.push('.sitemap { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; margin: 32px 0; }');
    blocks.push('.sitemap a { color: inherit; }');
    blocks.push('.line-art { display: block; width: 100%; height: 60px; margin: 32px 0 0; }');
    if (v === 'newsletter-sitemap') {
      blocks.push('footer[data-footer="newsletter-sitemap"] .btn { background: var(--color-secondary); color: var(--color-dominant); }');
      blocks.push('.footer-news h2 { font-family: var(--font-display); font-size: 1.8rem; margin: 0 0 8px; text-wrap: balance; }');
      blocks.push('.footer-news form { display: flex; gap: 12px; max-width: 480px; margin-top: 16px; }');
      blocks.push('.footer-news input { flex: 1; padding: 12px; font: inherit; border: 1px solid var(--color-on-accent); border-radius: 8px; background: transparent; color: inherit; }');
      blocks.push('.footer-news input::placeholder { color: inherit; opacity: 0.7; }');
    }
  }
  if (applied.footer && applied.footer.variant === 'cta-sitemap') {
    blocks.push('footer[data-footer="cta-sitemap"] .footer-cta { text-align: center; margin-bottom: 32px; }');
    blocks.push('footer[data-footer="cta-sitemap"] .footer-cta a { color: var(--color-secondary); font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }');
    blocks.push('footer[data-footer="cta-sitemap"] .sitemap { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; margin: 32px 0; }');
    blocks.push('footer[data-footer="cta-sitemap"] .sitemap a { color: inherit; }');
  }
  /* §36 footer variants (V2-1176). */
  if (applied.footer && applied.footer.variant === 'photo-sitemap') {
    blocks.push('.footer-photo { margin-bottom: 32px; }');
    blocks.push('.footer-photo img { width: 100%; height: auto; display: block; border-radius: 12px; object-fit: cover; }');
    blocks.push('.footer-photo h2 { font-family: var(--font-display); font-size: 2rem; margin: 24px 0 8px; }');
    blocks.push('.sitemap { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; margin: 32px 0; }');
    blocks.push('.sitemap a { color: inherit; }');
    blocks.push('.photo-placeholder { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 96px 24px; text-align: center; }');
  }
  if (applied.footer && applied.footer.variant === 'sitemap-columns') {
    blocks.push('footer[data-footer="sitemap-columns"] .sitemap { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; margin: 32px 0; }');
    blocks.push('footer[data-footer="sitemap-columns"] .sitemap a { color: inherit; }');
  }
  if (applied.footer && applied.footer.variant === 'giant-wordmark-newsletter') {
    blocks.push('footer[data-footer="giant-wordmark-newsletter"] { overflow: hidden; padding-bottom: 24px; }');
    blocks.push('footer[data-footer="giant-wordmark-newsletter"] .wordmark { font-family: var(--font-display); font-size: clamp(4rem, 18vw, 12rem); line-height: 0.8; margin: 0 0 24px; white-space: nowrap; }');
    blocks.push('.footer-news h2 { font-family: var(--font-display); font-size: 1.8rem; margin: 0 0 8px; text-wrap: balance; }');
    blocks.push('.footer-news form { display: flex; gap: 12px; max-width: 480px; margin-top: 16px; }');
    blocks.push('.footer-news input { flex: 1; padding: 12px; font: inherit; border: 1px solid var(--color-secondary); border-radius: 8px; background: transparent; color: inherit; }');
    blocks.push('.footer-news input::placeholder { color: inherit; opacity: 0.7; }');
    blocks.push('footer[data-footer="giant-wordmark-newsletter"] .sitemap { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; margin: 32px 0; }');
    blocks.push('footer[data-footer="giant-wordmark-newsletter"] .sitemap a { color: inherit; }');
  }
  /* CTA variants (V2-1169). */
  if (applied.cta && applied.cta.variant === 'button-pair') {
    blocks.push('section.cta[data-cta="button-pair"] { border: 2px dashed var(--color-secondary); border-radius: 24px; }');
    blocks.push('section.cta[data-cta="button-pair"] .btn-stack { display: flex; flex-direction: column; gap: 12px; align-items: center; margin-top: 24px; }');
    blocks.push('.btn-gloss { display: inline-block; border-radius: 999px; padding: 16px 28px; font-weight: 700; text-decoration: none; cursor: pointer; border: 0; background: var(--color-accent); color: var(--color-on-accent); box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.4), inset 0 -2px 0 rgba(0, 0, 0, 0.12); }');
    blocks.push('.btn-gloss.alt { background: var(--color-secondary); color: var(--color-dominant); }');
    blocks.push('.btn-gloss:active { transform: scale(0.97); }');
  }
  if (applied.cta && applied.cta.variant === 'pricing-offer') {
    blocks.push('.pricing-pill { display: inline-block; border: 1px solid var(--color-secondary); border-radius: 999px; padding: 8px 16px; }');
    blocks.push('.billing-toggle { display: inline-flex; border: 1px solid var(--color-secondary); border-radius: 999px; padding: 4px; gap: 4px; margin: 24px 0; }');
    blocks.push('.billing-toggle button { background: transparent; border: 0; border-radius: 999px; padding: 8px 16px; font: inherit; cursor: pointer; color: inherit; }');
    blocks.push('.billing-toggle button[aria-pressed="true"] { background: var(--color-secondary); color: var(--color-dominant); }');
    blocks.push('.tiers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; text-align: left; margin-top: 8px; }');
    blocks.push('.tier { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 28px; }');
    blocks.push('.tier.popular { border: 2px solid var(--color-accent); }');
    blocks.push('.tier h3 { font-family: var(--font-display); margin: 0 0 8px; }');
    blocks.push('.tier-price { font-size: 1.4rem; font-weight: 700; margin: 0 0 16px; }');
    blocks.push('.tier ul { margin: 0 0 20px; padding-left: 20px; }');
    blocks.push('.tier .tag { display: inline-block; background: var(--color-accent); color: var(--color-on-accent); border-radius: 999px; padding: 4px 12px; font-size: 0.85rem; margin-bottom: 8px; }');
    blocks.push('@media (max-width: 720px) { .tiers { grid-template-columns: 1fr; } }');
  }
  if (applied.cta && (applied.cta.variant === 'modal' || applied.cta.variant === 'approval-modal')) {
    blocks.push('.modal { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45); z-index: 50; display: flex; align-items: center; justify-content: center; padding: 16px; }');
    blocks.push('.modal[hidden] { display: none; }');
    blocks.push('.modal-box { background: var(--color-dominant); color: var(--color-secondary); border: 1px solid var(--color-secondary); border-radius: 12px; padding: 28px; width: min(480px, 100%); }');
    blocks.push('.modal-box h3 { font-family: var(--font-display); margin: 0 0 12px; }');
    blocks.push('.modal-box input { width: 100%; padding: 12px; font: inherit; border: 1px solid var(--color-secondary); border-radius: 8px; background: transparent; color: inherit; margin: 12px 0; }');
    blocks.push('.modal-box .modal-actions { display: flex; gap: 12px; flex-wrap: wrap; }');
    blocks.push('.modal-box button[type="button"]:not(.btn) { background: transparent; border: 1px solid var(--color-secondary); color: inherit; border-radius: 8px; padding: 12px 20px; font: inherit; cursor: pointer; }');
    blocks.push('.modal-box button[type="button"]:not(.btn):active { transform: scale(0.97); }');
  }
  if (applied.cta && applied.cta.variant === 'approval-modal') {
    blocks.push('.phone-mockup { max-width: 360px; margin: 0 auto; border: 1px solid var(--color-secondary); border-radius: 24px; padding: 24px; text-align: left; }');
    blocks.push('.phone-mockup .phone-balance { font-size: 1.6rem; font-weight: 700; margin: 0 0 4px; }');
  }
  if (applied.cta && applied.cta.variant === 'banner-cards') {
    blocks.push('.banner-head { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; text-align: left; }');
    blocks.push('.banner-head h2 { margin: 0; }');
    blocks.push('.banner-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; text-align: left; margin-top: 32px; }');
    blocks.push('.banner-cards article { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 28px; }');
    blocks.push('.banner-cards h3 { font-family: var(--font-display); margin: 0 0 8px; }');
    blocks.push('@media (max-width: 720px) { .banner-cards { grid-template-columns: 1fr; } }');
  }
  if (applied.cta && applied.cta.variant === 'progress-card') {
    blocks.push('.progress-card { max-width: 560px; margin: 0 auto; border: 1px solid var(--color-secondary); border-radius: 12px; padding: 28px; }');
    blocks.push('.progress-track { height: 12px; border-radius: 999px; border: 1px solid var(--color-secondary); overflow: hidden; margin: 16px 0 8px; background: repeating-linear-gradient(45deg, var(--color-secondary) 0 8px, transparent 8px 16px); opacity: 0.3; }');
    blocks.push('.progress-fill { display: block; height: 100%; width: 0%; background: var(--color-accent); }');
  }
  if (applied.cta && applied.cta.variant === 'duo-cards') {
    blocks.push('.duo-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; text-align: left; }');
    blocks.push('.duo-card { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 28px; }');
    blocks.push('.duo-card h2 { font-family: var(--font-display); font-size: 2rem; margin: 0 0 12px; }');
    blocks.push('.duo-visual { display: flex; align-items: center; justify-content: center; background: var(--color-accent); padding: 0; overflow: hidden; }');
    blocks.push('.duo-visual svg { width: 100%; height: auto; display: block; }');
    blocks.push('@media (max-width: 720px) { .duo-cards { grid-template-columns: 1fr; } }');
  }
  if (applied.cta && applied.cta.variant === 'terminal-hero') {
    blocks.push('.terminal-hero { background: var(--color-secondary); color: var(--color-dominant); border-radius: 16px; padding: 32px; text-align: left; }');
    blocks.push('.terminal-hero h2 { font-family: var(--font-display); font-size: 2rem; margin: 0 0 12px; }');
    blocks.push('.terminal { background: var(--color-dominant); color: var(--color-secondary); border-radius: 8px; padding: 16px 20px; font-family: var(--font-mono, monospace); margin: 20px 0; }');
    blocks.push('.terminal p { margin: 4px 0; }');
  }
  if (applied.cta && applied.cta.variant === 'app-banner') {
    blocks.push('.app-banner { background: var(--color-accent); color: var(--color-on-accent); border-radius: 16px; padding: 40px 32px; }');
    blocks.push('.app-banner h2 { font-family: var(--font-display); font-size: 2rem; margin: 0 0 12px; }');
    blocks.push('.store-pills { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 24px; }');
    blocks.push('.store-pill { display: inline-block; border: 1px solid var(--color-on-accent); border-radius: 8px; padding: 12px 20px; color: var(--color-on-accent); text-decoration: none; font-weight: 700; }');
    blocks.push('.store-pill:active { transform: scale(0.97); }');
  }
  /* §36 CTA variants (V2-1179). */
  if (applied.cta && applied.cta.variant === 'image-card') {
    blocks.push('.image-card { max-width: 720px; margin: 0 auto; border: 1px solid var(--color-secondary); border-radius: 16px; overflow: hidden; text-align: left; }');
    blocks.push('.image-card img { width: 100%; height: auto; display: block; object-fit: cover; }');
    blocks.push('.image-card .card-body { padding: 32px; text-align: center; }');
    blocks.push('.image-card h2 { font-family: var(--font-display); font-size: 2rem; margin: 0 0 12px; }');
    blocks.push('.photo-placeholder { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 96px 24px; text-align: center; }');
  }
  if (applied.cta && applied.cta.variant === 'newsletter-signup') {
    blocks.push('.newsletter-signup { max-width: 560px; margin: 0 auto; border: 1px solid var(--color-secondary); border-radius: 16px; padding: 40px 32px; text-align: center; }');
    blocks.push('.newsletter-signup h2 { font-family: var(--font-display); font-size: 2rem; margin: 0 0 12px; }');
    blocks.push('.newsletter-signup form { display: flex; gap: 12px; margin-top: 24px; }');
    blocks.push('.newsletter-signup input { flex: 1; padding: 12px; font: inherit; border: 1px solid var(--color-secondary); border-radius: 8px; background: transparent; color: inherit; }');
    blocks.push('.newsletter-signup input::placeholder { color: inherit; opacity: 0.7; }');
  }
  return blocks.join('\n');
}

function patternScript(applied) {
  const has = (v) => Object.values(applied).some((a) => a.variant === v);
  const parts = ['var lastFocus = null;'];
  if (has('modal') || has('approval-modal')) {
    parts.push(`document.querySelectorAll('[data-modal-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = document.getElementById(btn.getAttribute('data-modal-open'));
        if (!m) return;
        lastFocus = document.activeElement;
        m.hidden = false;
        var focusable = m.querySelector('input, button, a');
        if (focusable) focusable.focus();
      });
    });
    var closeModal = function (m) { if (!m) return; m.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); };
    document.querySelectorAll('[data-modal-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { closeModal(btn.closest('.modal')); });
    });
    document.querySelectorAll('.modal').forEach(function (m) {
      m.addEventListener('click', function (e) { if (e.target === m) closeModal(m); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') document.querySelectorAll('.modal:not([hidden])').forEach(closeModal);
    });
    document.querySelectorAll('[data-copy-link]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var input = document.getElementById(btn.getAttribute('data-copy-link'));
        if (!input) return;
        input.select();
        try { if (navigator.clipboard) navigator.clipboard.writeText(input.value); } catch (e) {}
        btn.textContent = 'Copied';
      });
    });
    document.querySelectorAll('[data-modal-approve]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var status = document.querySelector('[data-approval-status]');
        if (status) status.textContent = '[Approved — wire this to your real flow.]';
        var m = btn.closest('.modal');
        if (m) m.hidden = true;
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      });
    });`);
  }
  if (has('command-palette')) {
    parts.push(`var palette = document.querySelector('[data-palette]');
    var paletteInput = palette ? palette.querySelector('input') : null;
    var openPalette = function () { if (!palette) return; lastFocus = document.activeElement; palette.hidden = false; if (paletteInput) paletteInput.focus(); };
    var closePalette = function () { if (!palette) return; palette.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); };
    document.querySelectorAll('[data-palette-open]').forEach(function (btn) { btn.addEventListener('click', openPalette); });
    if (palette) {
      palette.addEventListener('click', function (e) { if (e.target === palette) closePalette(); });
      if (paletteInput) {
        paletteInput.addEventListener('input', function () {
          var q = paletteInput.value.toLowerCase();
          palette.querySelectorAll('li').forEach(function (li) { li.hidden = q !== '' && li.textContent.toLowerCase().indexOf(q) === -1; });
        });
      }
    }
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (palette) { if (palette.hidden) openPalette(); else closePalette(); } }
      if (e.key === 'Escape' && palette && !palette.hidden) closePalette();
    });`);
  }
  if (has('floating-pill')) {
    parts.push(`var clock = document.querySelector('[data-clock]');
    if (clock) {
      var tickClock = function () { clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); };
      tickClock();
      setInterval(tickClock, 60000);
    }`);
  }
  if (has('newsletter-sitemap') || has('waitlist-photo-hero') || has('giant-wordmark-newsletter') || has('newsletter-signup')) {
    parts.push(`document.querySelectorAll('.newsletter-form, .waitlist-form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var done = form.parentElement ? form.parentElement.querySelector('.form-done') : null;
        form.hidden = true;
        if (done) done.hidden = false;
      });
    });`);
  }
  if (has('collapsible-sidebar')) {
    parts.push(`document.querySelectorAll('[data-collapse-sidebar]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var header = btn.closest('header');
        if (!header) return;
        var collapsed = header.classList.toggle('collapsed');
        document.body.classList.toggle('has-sidebar-collapsed', collapsed);
        btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
    });`);
  }
  if (has('pricing-offer')) {
    parts.push(`document.querySelectorAll('[data-billing]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-billing]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      });
    });`);
  }
  if (parts.length === 1) return '';
  return parts.join('\n    ');
}

function landingSignatureHtml(entry, opts, applied, assets, photo) {
  /* The booking form exists only with --booking (or a booking
     entry); without it the Book action lands on the CTA section. */
  const bookHref = (opts.booking || BOOKING_ENTRIES.has(entry.id)) ? '#book' : '#cta';
  const name = escapeHtml(opts.name);
  if (!applied.landing) return '';
  const v = applied.landing.variant;
  const mockup = (tilted) => `<section class="landing-mockup reveal">
  <div class="mockup${tilted ? ' mockup-tilt' : ''}">
    <p class="mockup-label">[Your product, in the browser]</p>
    <div class="mockup-bars"><span style="opacity:.25"></span><span style="opacity:.5"></span><span style="opacity:.75"></span><span style="opacity:1"></span></div>
  </div>
</section>`;
  const logos = '<span>Logo</span><span>Logo</span><span>Logo</span><span>Logo</span>';
  if (v === 'full-bleed-frame') {
    return `${mockup(true)}
<section class="logo-strip reveal">
  <p>[Your clients:]</p>
  <p class="logos">${logos}</p>
</section>
<section class="landing-panel reveal">
  <h2>Meet ${name}</h2>
  <p>[One line about what ${name} does.]</p>
</section>`;
  }
  if (v === 'ribbon-dashboard') {
    return `<section class="landing-ribbon reveal">
  <svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 L1200 20" fill="none" style="stroke: var(--color-accent)" stroke-width="3"/><path d="M0 110 L1200 40" fill="none" style="stroke: var(--color-secondary)" stroke-width="2" opacity="0.5"/><path d="M0 80 L1200 0" fill="none" style="stroke: var(--color-accent)" stroke-width="2" opacity="0.35"/></svg>
  <div class="dash-mockup">
    <p class="mockup-label">[Your dashboard, live]</p>
    <div class="dash-bars"><span style="height:40px"></span><span style="height:70px"></span><span style="height:55px"></span><span style="height:90px"></span><span style="height:65px"></span></div>
  </div>
</section>`;
  }
  if (v === 'illustration-border') {
    return `<section class="landing-frame reveal">
  <p class="frame-wordmark">${name}</p>
  <div class="frame-art">${photo ? `<img src="${photo.src}" alt="${escapeHtml(photo.alt)}"${dimsAttrs(photo)} loading="lazy">` : '[Add your illustration with --assets]'}</div>
</section>`;
  }
  if (v === 'panel-hero') return mockup(false);
  if (v === 'waitlist-photo-hero') {
    return `<section class="landing-waitlist reveal">
  <p class="pill">[Announcement: one line]</p>
  <h2>[Join the waitlist]</h2>
  <p>[One line about what you get first.]</p>
  <form class="waitlist-form" id="waitlist-form">
    <label for="waitlist-email" class="sr-only">Email</label>
    <input id="waitlist-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
    <button class="btn" type="submit">Join the waitlist</button>
  </form>
  <p class="form-done" hidden><strong>[Thanks — wire this form to your list.]</strong></p>
  <p class="social-proof">[Social proof: one real number]</p>
  <div class="photo-prompt">
    ${photo ? `<img src="${photo.src}" alt="${escapeHtml(photo.alt)}"${dimsAttrs(photo)} loading="lazy">` : '<div class="photo-placeholder">[Add your photo with --assets]</div>'}
    <div class="prompt-box">
      <p>[Ask anything...]</p>
      <p class="chips"><span>[Chip 1]</span><span>[Chip 2]</span><span>[Chip 3]</span></p>
    </div>
  </div>
  <p class="logos">${logos}</p>
</section>`;
  }
  /* §36 landing variants (V2-1175). The section carries class
   * "landing-panel" as the V2-1172 scope hook; the variant's own
   * class carries the styling. Product tiles use labelled
   * placeholders, never a faked product photo; the phone-hero
   * renders one phone mockup (the recorded travel design shows
   * two — the second phone is a count detail, and the travel hero
   * variant already renders two phones with the lake photo). */
  if (v === 'product-grid') {
    const tile = (n) => `<article class="product-tile"><div class="tile-media">[Add your product image with --assets]</div><h3>[Product ${n}]</h3><p class="tile-price">[Price]</p></article>`;
    return `<section class="landing-panel product-grid reveal">
  <h2>[Shop the collection]</h2>
  <p>[One line about what you sell.]</p>
  <div class="product-tiles">${tile('one')}${tile('two')}${tile('three')}${tile('four')}</div>
</section>`;
  }
  if (v === 'product-hero') {
    const cta = escapeHtml(opts.cta);
    return `<section class="landing-panel product-hero reveal">
  <div class="product-showcase">
    ${photo ? `<img src="${photo.src}" alt="${escapeHtml(photo.alt)}"${dimsAttrs(photo)} loading="lazy">` : '<div class="photo-placeholder">[Add your product photo with --assets]</div>'}
    <div class="card-body">
      <h2>[Product name]</h2>
      <p>[One line about the product.]</p>
      <p class="showcase-price">[Price]</p>
      <p><a class="btn" href="${bookHref}">${cta}</a></p>
    </div>
  </div>
</section>`;
  }
  if (v === 'framed-photo-hero') {
    return `<section class="landing-panel framed-photo-hero reveal">
  <div class="framed-photo">
    ${photo ? `<img src="${photo.src}" alt="${escapeHtml(photo.alt)}"${dimsAttrs(photo)} loading="lazy">` : '<div class="photo-placeholder">[Add your photo with --assets]</div>'}
    <h2>[Your program headline]</h2>
    <p>[One line about the program.]</p>
  </div>
</section>`;
  }
  /* V2-1189 (§39): a phone-hero shows an APP on a phone. A business
     with no app gets no phone-hero — the panel falls back to a
     photo-hero with the page photo / image slot instead. The main
     flow gates the pattern before it reaches here; this guard is
     the second line, so a phone-hero can never render without
     --app even if a pattern record names it. */
  if (v === 'phone-hero' && !opts.app) {
    return `<section class="landing-panel photo-hero reveal">
  <div class="photo-hero-panel">
    ${photo ? `<img src="${photo.src}" alt="${escapeHtml(photo.alt)}"${dimsAttrs(photo)} loading="lazy">` : '<div class="photo-placeholder">[Add your photo with --assets]</div>'}
    <h2>[Your headline]</h2>
    <p>[One line to go with it.]</p>
  </div>
</section>`;
  }
  if (v === 'phone-hero') {
    return `<section class="landing-panel phone-hero reveal">
  <h2>[Your app, on the phone]</h2>
  <p>[One line about what the app does.]</p>
  <div class="phone">
    <div class="phone-screen">
      <p><strong>[App name]</strong></p>
      <p>[Your app's home screen.]</p>
    </div>
  </div>
</section>`;
  }
  if (v === 'photo-hero') {
    return `<section class="landing-panel photo-hero reveal">
  <div class="photo-hero-panel">
    ${photo ? `<img src="${photo.src}" alt="${escapeHtml(photo.alt)}"${dimsAttrs(photo)} loading="lazy">` : '<div class="photo-placeholder">[Add your photo with --assets]</div>'}
    <h2>[Your headline]</h2>
    <p>[One line to go with it.]</p>
  </div>
</section>`;
  }
  return '';
}

function footerHtml(entry, opts, applied, actionHref, sitemapLinks, photo) {
  const name = escapeHtml(opts.name);
  const sitemap = `<nav class="sitemap" aria-label="Footer">${sitemapLinks.map((l) => `<a href="${l.href}">${l.label}</a>`).join('')}</nav>`;
  // §41, --copy: the city is the business's own when supplied.
  const line = `<p>${name} | ${opts.copy && opts.copy.city ? escapeHtml(opts.copy.city) : '[Your city]'}.</p>`;
  if (!applied.footer) return line;
  const v = applied.footer.variant;
  if (v === 'giant-wordmark' || v === 'giant-striped-wordmark') {
    return `<p class="wordmark" aria-hidden="true">${name}</p>${line}`;
  }
  if (v === 'newsletter-sitemap') {
    return `<div class="footer-inner"><div class="footer-news">
  <h2>[Join the list]</h2>
  <p>[One line about what subscribers get.]</p>
  <form class="newsletter-form" id="footer-nl-form">
    <label for="footer-nl-email" class="sr-only">Email</label>
    <input id="footer-nl-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
    <button class="btn" type="submit">Join the list</button>
  </form>
  <p class="form-done" hidden><strong>[Thanks — wire this form to your list.]</strong></p>
</div>${sitemap}<svg class="line-art" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 L150 20 L300 45 L450 10 L600 40 L750 15 L900 45 L1050 20 L1200 50" fill="none" style="stroke: var(--color-on-accent)" stroke-width="2" opacity="0.6"/></svg>${line}</div>`;
  }
  if (v === 'band') {
    return `<div class="footer-inner">${sitemap}${line}</div>`;
  }
  if (v === 'landmark-band') {
    return `<div class="footer-inner">${sitemap}<svg class="line-art" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 L0 30 L60 30 L60 15 L120 15 L120 35 L200 35 L200 20 L280 20 L280 50 L360 50 L360 25 L440 25 L440 45 L520 45 L520 10 L600 10 L600 50 L680 50 L680 30 L760 30 L760 15 L840 15 L840 40 L920 40 L920 25 L1000 25 L1000 50 L1200 50" fill="none" style="stroke: var(--color-on-accent)" stroke-width="2" opacity="0.6"/></svg>${line}</div>`;
  }
  if (v === 'cta-sitemap') {
    // §41 fix (live-browser verdict): the footer must not repeat the
    // CTA section's heading + button identically — a compact link row
    // keeps the footer conversion prompt without a second copy.
    const cta = escapeHtml(opts.cta);
    return `<p class="footer-cta"><a href="${actionHref}">${cta}</a></p>${sitemap}${line}`;
  }
  /* §36 footer variants (V2-1176). The photo-sitemap footer tops
   * the sitemap columns with a photo band — the page photo, or a
   * labelled placeholder when none was supplied. */
  if (v === 'photo-sitemap') {
    return `<div class="footer-photo">${photo ? `<img src="${photo.src}" alt="${escapeHtml(photo.alt)}"${dimsAttrs(photo)} loading="lazy">` : '<div class="photo-placeholder">[Add your photo with --assets]</div>'}<h2>[Your headline]</h2><p>[One line to go with it.]</p></div>${sitemap}${line}`;
  }
  if (v === 'sitemap-columns') {
    return `<div class="footer-inner">${sitemap}${line}</div>`;
  }
  if (v === 'giant-wordmark-newsletter') {
    return `<p class="wordmark" aria-hidden="true">${name}</p><div class="footer-news">
  <h2>[Join the list]</h2>
  <p>[One line about what subscribers get.]</p>
  <form class="newsletter-form" id="footer-nl-form">
    <label for="footer-nl-email" class="sr-only">Email</label>
    <input id="footer-nl-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
    <button class="btn" type="submit">Join the list</button>
  </form>
  <p class="form-done" hidden><strong>[Thanks — wire this form to your list.]</strong></p>
</div>${sitemap}${line}`;
  }
  return line;
}

function ctaInnerHtml(entry, opts, applied, actionHref, secondHref, photo) {
  const cta = escapeHtml(opts.cta);
  // §41, --copy: the CTA heading is the business's own line when
  // supplied, else the labelled bracket as before.
  const head = `<h2>${opts.copy && opts.copy.ctaHeading ? escapeHtml(opts.copy.ctaHeading) : '[Your call to action: one line, one button.]'}</h2>`;
  if (!applied.cta) return `${head}\n  <p><a class="btn" href="${actionHref}">${cta}</a></p>`;
  const v = applied.cta.variant;
  if (v === 'button-pair') {
    return `${head}\n  <div class="btn-stack"><a class="btn-gloss" href="${actionHref}">${cta}</a><a class="btn-gloss alt" href="${secondHref}">[Second action]</a></div>`;
  }
  if (v === 'pricing-offer') {
    const tier = (n, popular) => `<article class="tier${popular ? ' popular' : ''}">${popular ? '<span class="tag">Most popular</span>' : ''}<h3>[Tier ${n}]</h3><p class="tier-price">[Price]/month</p><ul><li>[Feature]</li><li>[Feature]</li></ul><p><a class="btn" href="${actionHref}">${cta}</a></p></article>`;
    return `<p class="pricing-pill">[Pricing]</p>${head}\n  <div class="billing-toggle" role="group" aria-label="Billing period"><button type="button" data-billing="monthly" aria-pressed="false">Monthly</button><button type="button" data-billing="annually" aria-pressed="true">Annually</button></div>\n  <div class="tiers">${tier(1, false)}${tier(2, true)}${tier(3, false)}</div>`;
  }
  if (v === 'modal') {
    return `${head}\n  <p><button class="btn" data-modal-open="cta-modal">${cta}</button></p>\n  <div class="modal" id="cta-modal" role="dialog" aria-modal="true" aria-label="${cta}" hidden><div class="modal-box"><p><strong>[Your booking link, ready to share]</strong></p><p><label for="cta-link" class="sr-only">Booking link</label><input id="cta-link" type="text" readonly value="[Your booking link]"></p><p class="modal-actions"><button type="button" class="btn" data-copy-link="cta-link">Copy link</button><a class="btn" href="${actionHref}">View Live Page</a><button type="button" data-modal-close>Close</button></p></div></div>`;
  }
  if (v === 'banner-cards') {
    const card = (n) => `<article><h3>[Feature ${n}]</h3><p>[One plain sentence.]</p></article>`;
    return `<div class="banner-head">${head}<p><a class="btn" href="${actionHref}">${cta}</a></p></div>\n  <div class="banner-cards">${card('one')}${card('two')}${card('three')}</div>`;
  }
  if (v === 'progress-card') {
    return `<div class="progress-card">${head}\n  <p>[One line about the next step.]</p>\n  <div class="progress-track" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Progress"><span class="progress-fill"></span></div>\n  <p>[Progress %] Completed — fill in your real number.</p>\n  <p><a class="btn" href="${actionHref}">${cta}</a></p></div>`;
  }
  if (v === 'approval-modal') {
    return `${head}\n  <div class="phone-mockup"><p class="phone-balance">[Balance]</p><p>[24-hour change: your number]</p><p><button class="btn" data-modal-open="approval-modal">Approve deposit</button></p><p class="phone-status" data-approval-status></p></div>\n  <div class="modal" id="approval-modal" role="dialog" aria-modal="true" aria-label="Deposit approval" hidden><div class="modal-box"><h3>[Deposit approval]</h3><p>[Approve the deposit into your vault.]</p><p class="modal-actions"><button type="button" class="btn" data-modal-approve>Approve</button><button type="button" data-modal-close>Cancel</button></p></div></div>`;
  }
  if (v === 'duo-cards') {
    return `<div class="duo-cards"><article class="duo-card">${head}\n  <p>[One plain sentence about what changes.]</p>\n  <p><a class="btn" href="${actionHref}">${cta}</a></p></article><article class="duo-card duo-visual"><svg viewBox="0 0 200 200" aria-hidden="true"><rect x="20" y="140" width="40" height="40" style="fill: var(--color-on-accent)"/><rect x="70" y="100" width="40" height="80" style="fill: var(--color-dominant)"/><rect x="120" y="60" width="40" height="120" style="fill: var(--color-on-accent)"/><rect x="20" y="60" width="40" height="40" style="fill: var(--color-dominant)" opacity="0.5"/></svg></article></div>`;
  }
  if (v === 'terminal-hero') {
    return `<div class="terminal-hero">${head}\n  <p>[One line about the next step.]</p>\n  <div class="terminal"><p><span>$</span> [your command]</p><p>[response line one]</p><p>[response line two]</p></div>\n  <p><a class="btn" href="${actionHref}">${cta}</a></p></div>`;
  }
  if (v === 'app-banner') {
    return `<div class="app-banner">${head}\n  <p>[One line about the app.]</p>\n  <p class="store-pills"><a class="store-pill" href="${actionHref}">App Store</a><a class="store-pill" href="${actionHref}">Google Play</a></p></div>`;
  }
  /* §36 CTA variants (V2-1179). The image card shows the page
   * photo (or a labelled placeholder); the newsletter signup is a
   * signup card with the shared newsletter-form behaviour. */
  if (v === 'image-card') {
    return `<div class="image-card">
  ${photo ? `<img src="${photo.src}" alt="${escapeHtml(photo.alt)}"${dimsAttrs(photo)} loading="lazy">` : '<div class="photo-placeholder">[Add your image with --assets]</div>'}
  <div class="card-body">
    ${head}
    <p>[Your tagline: one line.]</p>
    <p><a class="btn" href="${actionHref}">${cta}</a></p>
  </div>
</div>`;
  }
  if (v === 'newsletter-signup') {
    return `<div class="newsletter-signup">
  ${head}
  <p>[Your newsletter tagline: one line.]</p>
  <form class="newsletter-form" id="cta-nl-form">
    <label for="cta-nl-email" class="sr-only">Email</label>
    <input id="cta-nl-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
    <button class="btn" type="submit">Sign up</button>
  </form>
  <p class="form-done" hidden><strong>[Thanks — wire this form to your list.]</strong></p>
</div>`;
  }
  return `${head}\n  <p><a class="btn" href="${actionHref}">${cta}</a></p>`;
}

function buildPage(entry, opts, outFile, palette, paletteLine) {
  // Motion (§32, V2-1151–V2-1152): Lenis on every page, plus the
  // vibe's lib where it calls for one. Vendored before the head is
  // built, so landingHead knows whether to mark the page no-lenis.
  const outDir = dirname(outFile);
  const motion = vendorMotion(entry, join(outDir, 'assets'), palette.accent.hex);
  /* V2-1190 (§39): copy the theme photo into <out>/assets/ before
     the head is built, so the og:image and the hero img both point
     at the local copy, never back into the repo. */
  opts.localThemePhoto = localThemePhoto(entry, outDir);
  const assets = opts.assetsFile
    ? loadAssets(opts.assetsFile, outDir)
    : { hero: null, sections: { value: null, features: null, proof: null, cta: null } };
  // §41, --copy: the page's own words. Loaded once here so the
  // hero, value, features, proof, CTA heading, city and timezone
  // all read the same copy (ctaInnerHtml / footerHtml read
  // opts.copy too). A field not supplied stays a labelled bracket.
  if (opts.copyFile) opts.copy = loadCopy(opts.copyFile);
  const copy = opts.copy || null;
  const applied = appliedByPart(opts);
  /* Motion recipes (§41, take item 4): the reference's signature +
     supporters, resolved in the main flow after the patterns. The
     recipe CSS joins the page style (extraCss lands last, so it
     wins on equal specificity); the recipe JS joins the landing
     script. An entrance recipe (word-blur-in, split-text) IS the
     hero's single entrance — the default lib entrance and the
     .reveal on the hero are both switched off for it, or the page
     would enter twice (V2-161). */
  const recipeList = (opts.recipes && opts.recipes.applied) || [];
  const recipeIds = recipeList.map((a) => a.id);
  const hasRecipe = (id) => recipeIds.includes(id);
  const entranceRecipe = recipeIds.find((id) => id === 'word-blur-in' || id === 'split-text') || null;
  const recipeCss = recipeList.map((a) => a.recipe.css).join('\n');
  const recipeJs = recipeList.map((a) => a.recipe.js).filter(Boolean).join('\n');
  const head = landingHead(entry, opts, outFile, palette, paletteLine, patternCss(applied, palette) + (recipeCss ? `\n/* Motion recipes (§41): ${recipeIds.join(', ')} */\n${recipeCss}` : ''), null, motion);
  const { fontsNote, buttonRatio } = head;
  const name = escapeHtml(opts.name);
  const headline = escapeHtml(opts.headline);
  const subhead = escapeHtml(opts.subhead);
  const cta = escapeHtml(opts.cta);
  const booking = opts.booking || BOOKING_ENTRIES.has(entry.id);
  /* V2-1188 follow-on (V2-1127): the CTA section is id="cta" and
     the booking form (id="book") exists only when booking is true —
     every Book action on the page lands on #book only then, else on
     #cta, so no nav item ever lands nowhere. */
  const bookHref = booking ? '#book' : '#cta';
  const navLinks = NAV_LINKS.map((l) => (l.label === 'Book' ? { ...l, href: bookHref } : l));

  // Split hero media (§32, V2-1149): the --assets hero first, then
  // the theme's reference photo. Neither → exit 2 instead of a
  // faked or empty hero.
  let heroMedia = null;
  if (entry.hero === 'split') {
    if (assets.hero) heroMedia = assets.hero;
    else if (opts.localThemePhoto) {
      const slug = entry.source.slug || null;
      const photoAbs = slug ? join(repoRoot, 'themes', slug, `${slug}.jpg`) : null;
      if (photoAbs && existsSync(photoAbs)) {
        const dims = imageDims(readFileSync(photoAbs));
        heroMedia = { src: opts.localThemePhoto, width: dims ? dims.width : null, height: dims ? dims.height : null, alt: 'Hero image' };
      }
    }
    if (!heroMedia) {
      console.error(`Error: the "${entry.id}" vibe uses a split hero, but no hero image was supplied — pass --assets with a "hero" image, or pick a vibe whose hero needs no media.`);
      process.exit(2);
    }
  }
  // The page photo (§34, V2-1167: the landing variant's photo slot;
  // §36: the photo-bearing hero + landing variants): the --assets
  // hero first, then the theme's reference photo. Neither → a
  // labelled placeholder panel, never a faked photo.
  const PHOTO_HEROES = ['photo-phones', 'photo-trio', 'photo'];
  const PHOTO_LANDINGS = ['waitlist-photo-hero', 'illustration-border', 'product-hero', 'photo-hero', 'framed-photo-hero'];
  let pagePhoto = assets.hero || null;
  if (!pagePhoto && (PHOTO_HEROES.includes(entry.hero) || PHOTO_LANDINGS.includes(entry.landing))) {
    if (opts.localThemePhoto) {
      const slug = entry.source.slug || null;
      const photoAbs = slug ? join(repoRoot, 'themes', slug, `${slug}.jpg`) : null;
      if (photoAbs && existsSync(photoAbs)) {
        const dims = imageDims(readFileSync(photoAbs));
        pagePhoto = { src: opts.localThemePhoto, width: dims ? dims.width : null, height: dims ? dims.height : null, alt: 'Photo' };
      }
    }
  }
  // The hero entrance: GSAP / Motion One drive it where the vibe
  // calls for them (the hero then carries no .reveal, so the
  // entrance is never doubled); every other vibe uses the shared
  // .reveal. A three.js vibe keeps .reveal — the particle field is
  // ambient, not the entrance. An entrance recipe (word-blur-in,
  // split-text) IS the entrance: no .reveal on the hero and no lib
  // entrance in the script, or the page would enter twice (V2-161).
  const heroEntrance = entranceRecipe ? '' : (motion.extra && (motion.extra.kind === 'gsap' || motion.extra.kind === 'motion') ? '' : ' reveal');
  // §41, --copy: the hero proof line is the business's own result
  // when supplied, else the labelled bracket as before.
  const heroProof = copy && copy.heroProof ? escapeHtml(copy.heroProof) : '[Add one real result here: a client name and a number.]';
  /* §41, sloplint 28a: the hero image is the LCP element — it is
     never lazy-loaded. fetchpriority="high" and no loading="lazy"
     (below-fold section figures keep loading="lazy"). */
  const heroFigure = (media, split) => media
    ? `<figure${split ? '' : ' class="hero-media"'}><img src="${media.src}" alt="${escapeHtml(media.alt)}"${dimsAttrs(media)} fetchpriority="high"></figure>`
    : '';
  const sectionFigure = (img) => img
    ? `<figure class="section-media"><img src="${img.src}" alt="${escapeHtml(img.alt)}"${dimsAttrs(img)} loading="lazy"></figure>`
    : '';
  let heroInner;
  if (entry.hero === 'split') {
    heroInner = `<div>
    <h1>${headline}</h1>
    <p class="lede">${subhead}</p>
    <p><a class="btn" href="${bookHref}">${cta}</a></p>
    <p class="proof">${heroProof}</p>
  </div>
  ${heroFigure(heroMedia, true)}`;
  } else if (entry.hero === 'editorial') {
    heroInner = `<h1>${headline}</h1>
  <p class="lede">${subhead}</p>
  <p class="proof">${heroProof}</p>
  <hr>
  <p><a class="btn" href="${bookHref}">${cta}</a></p>${assets.hero ? `\n  ${heroFigure(assets.hero, false)}` : ''}`;
  } else if (entry.hero === 'photo-phones') {
    // §36 (V2-1177): the lake-and-phones hero — the page photo as
    // the backdrop, two phone mockups overlapping it.
    heroInner = `<h1>${headline}</h1>
  <p class="lede">${subhead}</p>
  <p><a class="btn" href="${bookHref}">${cta}</a></p>
  <p class="proof">${heroProof}</p>
  <div class="hero-photo">
    ${pagePhoto ? `<img src="${pagePhoto.src}" alt="${escapeHtml(pagePhoto.alt)}"${dimsAttrs(pagePhoto)} fetchpriority="high">` : '<div class="photo-placeholder">[Add your photo with --assets]</div>'}
  </div>
  <div class="hero-phones">
    <div class="phone"><div class="phone-screen"><p><strong>[Screen one]</strong></p><p>[Your first screen.]</p></div></div>
    <div class="phone"><div class="phone-screen"><p><strong>[Screen two]</strong></p><p>[Your second screen.]</p></div></div>
  </div>`;
  } else if (entry.hero === 'photo-trio') {
    // §36 (V2-1177): three photos in a row. The page photo fills
    // the first panel; the other two are labelled placeholders —
    // one photo cannot honestly fill three distinct panels.
    const panel = (n) => pagePhoto && n === 1 ? `<img src="${pagePhoto.src}" alt="${escapeHtml(pagePhoto.alt)}"${dimsAttrs(pagePhoto)} fetchpriority="high">` : '<div class="photo-placeholder">[Add your photo with --assets]</div>';
    heroInner = `<h1>${headline}</h1>
  <p class="lede">${subhead}</p>
  <p><a class="btn" href="${bookHref}">${cta}</a></p>
  <p class="proof">${heroProof}</p>
  <div class="hero-trio">${panel(1)}${panel(2)}${panel(3)}</div>`;
  } else if (entry.hero === 'wireframe') {
    // §36 (V2-1177): the headline over a wireframe grid backdrop.
    heroInner = `<svg class="wireframe-bg" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="wf-grid" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" style="stroke: var(--color-secondary)" stroke-width="1"/></pattern></defs><rect width="1200" height="600" fill="url(#wf-grid)"/><circle cx="900" cy="200" r="120" fill="none" style="stroke: var(--color-secondary)" stroke-width="1"/><rect x="120" y="120" width="320" height="200" fill="none" style="stroke: var(--color-secondary)" stroke-width="1"/><circle cx="280" cy="220" r="48" fill="none" style="stroke: var(--color-secondary)" stroke-width="1"/></svg>
  <h1>${headline}</h1>
  <p class="lede">${subhead}</p>
  <p><a class="btn" href="${bookHref}">${cta}</a></p>
  <p class="proof">${heroProof}</p>`;
  } else if (entry.hero === 'photo') {
    // §36 (V2-1177): the full-bleed photo hero — the headline
    // over the photo, on a scrim of the page's secondary token
    // (see patternCss).
    heroInner = `<div class="hero-photo-full">
    ${pagePhoto ? `<img src="${pagePhoto.src}" alt="${escapeHtml(pagePhoto.alt)}"${dimsAttrs(pagePhoto)} fetchpriority="high">` : '<div class="photo-placeholder">[Add your photo with --assets]</div>'}
  </div>
  <div class="hero-overlay">
    <h1>${headline}</h1>
    <p class="lede">${subhead}</p>
    <p><a class="btn" href="${bookHref}">${cta}</a></p>
    <p class="proof">${heroProof}</p>
  </div>`;
  } else {
    heroInner = `<h1>${headline}</h1>
  <p class="lede">${subhead}</p>
  <p><a class="btn" href="${bookHref}">${cta}</a></p>
  <p class="proof">${heroProof}</p>${assets.hero ? `\n  ${heroFigure(assets.hero, false)}` : ''}`;
  }
  // §41, motion recipes: an entrance recipe splits the hero headline
  // itself — the class goes on the first <h1>, which is always the
  // hero headline (every hero branch writes it bare).
  if (entranceRecipe) heroInner = heroInner.replace('<h1>', `<h1 class="recipe-${entranceRecipe}">`);
  // Nav is a vibe-driven variant (§32, V2-1148): edge (the default),
  // centered, or minimal (wordmark + one action, links behind the
  // menu toggle).
  const navVariant = entry.nav || 'edge';
  const minimalAction = navVariant === 'minimal' ? `<a class="btn btn-nav" href="${bookHref}">${cta}</a>` : '';

  const bookingSection = booking ? `
  <section class="booking reveal" id="book">
    <h2>Book a time</h2>
    <p>Pick a time that suits you. You get a confirmation straight away, and a reminder before it.</p>
    <form id="booking-form">
      <label for="bk-name">Your name</label>
      <input id="bk-name" name="name" type="text" autocomplete="name" required>
      <label for="bk-phone">Phone</label>
      <input id="bk-phone" name="phone" type="tel" autocomplete="tel" required>
      <label for="bk-service">What do you need?</label>
      <select id="bk-service" name="service">
        <option>First visit</option>
        <option>Follow-up</option>
        <option>Something else</option>
      </select>
      <label for="bk-date">Date</label>
      <input id="bk-date" name="date" type="date" required>
      <label for="bk-time">Time</label>
      <input id="bk-time" name="time" type="time" required>
      <button type="submit">${cta}</button>
    </form>
    <div id="booking-done" hidden>
      <p><strong>Booked.</strong> <span id="booking-summary"></span> A confirmation and a reminder are on their way. Need to change it? Cancel or reschedule from the confirmation — no phone call needed.</p>
    </div>
    <p class="fine">Times shown in your timezone. ${copy && copy.timezone ? escapeHtml(copy.timezone) : '[Your business timezone here.]'}</p>
  </section>
  <script>
    document.getElementById('booking-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      document.getElementById('booking-summary').textContent =
        f.name.value + ' | ' + f.service.value + ' on ' + f.date.value + ' at ' + f.time.value + '.';
      f.hidden = true;
      document.getElementById('booking-done').hidden = false;
    });
  </script>` : '';

  // §34, V2-1170: the floating-pill nav carries a live local-time
  // clock (the recorded design shows one); the text is replaced by
  // the visitor's own time as soon as the script runs. The initial
  // text is a neutral "--:--", never a bracketed placeholder (§41).
  const clockHtml = applied.navigation && applied.navigation.variant === 'floating-pill' ? '<span class="nav-clock" data-clock>--:--</span>' : '';

  // §36 (V2-1177): the new hero variants also carry a class hook
  // (hero-<variant>) for their CSS — the data-hero attribute
  // selector would put the word "photo" in brackets in the
  // stylesheet, which V2-1155 reads as a bracketed photo
  // placeholder. The class hook carries the same styling with no
  // brackets.
  const heroVariantClass = ['photo-phones', 'photo-trio', 'wireframe', 'photo'].includes(entry.hero) ? ` hero-${entry.hero}` : '';
  const heroSectionTag = `<section class="hero${heroEntrance}${heroVariantClass}" data-hero="${entry.hero}"${patternMarker(applied, 'hero')}>`;
  // §36, V2-1178: the TOC aside (sticky contents list beside the
  // page) and the dual-sidebar icon rail (the narrow rail beside
  // the wide sidebar). Both are fixed side elements with a body
  // offset class, like the sidebar. The collapsible sidebar gets
  // its toggle button in the header.
  const tocAside = applied.navigation && applied.navigation.variant === 'toc' ? `
<aside class="toc-nav" aria-label="On this page">
  <p>On this page</p>
  <a href="#features">What you get</a>
  <a href="#proof">Results</a>
  <a href="${bookHref}">Book</a>
</aside>` : '';
  const dualRail = applied.navigation && applied.navigation.variant === 'dual-sidebar' ? `
<div class="dual-rail" aria-label="Sections">
  ${navLinks.map((l) => `<a href="${l.href}" aria-label="${l.label}">${l.icon}</a>`).join('\n  ')}
</div>` : '';
  const collapseToggle = applied.navigation && applied.navigation.variant === 'collapsible-sidebar' ? '<button type="button" class="sidebar-toggle" data-collapse-sidebar aria-expanded="true" aria-label="Collapse sidebar"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg></button>' : '';

  // §41, --copy: the three features are the business's own words
  // where supplied, brackets where not — one plain sentence each.
  const featureDefaults = [
    ['[Your first feature]', '[One plain sentence about what it does.]'],
    ['[Your second feature]', '[One plain sentence about what it does, in different words.]'],
    ['[Your third feature]', '[What changes for the client once this is in place?]'],
  ];
  const featuresHtml = featureDefaults.map(([t, x], i) => {
    const f = copy && copy.features[i];
    const cardClass = hasRecipe('stacking-cards') ? ' class="recipe-stack-card"' : hasRecipe('depth-carousel') ? ' class="recipe-depth-card"' : '';
    return `<article${cardClass}><h2>${f ? escapeHtml(f.title) : t}</h2><p>${f ? escapeHtml(f.text) : x}</p></article>`;
  }).join('\n  ');
  // §41, motion recipes: the loop recipes wrap the landing signature
  // in a track and duplicate it once (the -50% loop needs two
  // copies). Only when a signature section exists — the resolution
  // already dropped the loop when there is none.
  const sigHtml = landingSignatureHtml(entry, opts, applied, assets, pagePhoto);
  const loopRecipe = hasRecipe('marquee') ? 'marquee' : hasRecipe('endless-loop') ? 'endless-loop' : null;
  const sigWrapped = loopRecipe && sigHtml
    ? `<div class="recipe-${loopRecipe}"><div class="recipe-${loopRecipe}-track">${sigHtml}${sigHtml}</div></div>`
    : sigHtml;
  const ctaHtml = ctaInnerHtml(entry, opts, applied, bookHref, '#features', pagePhoto);
  const ctaMag = hasRecipe('magnetic-hover') ? ctaHtml.replace('class="btn"', 'class="btn recipe-magnetic-hover"') : ctaHtml;

  return {
    html: `${head.html}${dualRail}<header${hasRecipe('floating-pill-nav') ? ' class="recipe-floating-pill-nav"' : ''} data-nav="${navVariant}"${patternMarker(applied, 'navigation')}>
  <span class="brand">${name}</span>
  ${minimalAction}${clockHtml}<button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>Menu</button>
  <nav id="site-nav">
    ${navInnerHtml(applied, assets, bookHref)}
  </nav>${collapseToggle}
</header>${tocAside}${paletteHtml(applied, bookHref)}
${heroSectionTag}
  ${heroInner}
</section>${sigWrapped}
<section class="value reveal">
  ${sectionFigure(assets.sections.value)}<p>${copy && copy.value ? escapeHtml(copy.value) : '[Say in one plain sentence what you do, and who it is for.]'}</p>
</section>
<section class="features${hasRecipe('stacking-cards') ? ' recipe-stacking-cards' : hasRecipe('depth-carousel') ? ' recipe-depth-carousel' : ''} reveal" id="features">
  ${sectionFigure(assets.sections.features)}${featuresHtml}
</section>
<section class="proof reveal" id="proof">
  ${sectionFigure(assets.sections.proof)}<blockquote>${copy && copy.proof ? escapeHtml(copy.proof) : '[A named result from a real client: replace this with one.]'}</blockquote>
</section>${bookingSection}
<section class="cta reveal" id="cta"${applied.cta ? ` data-cta="${applied.cta.variant}"${patternMarker(applied, 'cta')}` : ''}>
  ${sectionFigure(assets.sections.cta)}${ctaMag}
</section>
<footer${applied.footer ? ` data-footer="${applied.footer.variant}"${patternMarker(applied, 'footer')}` : ''}>
  ${footerHtml(entry, opts, applied, bookHref, [{ href: '#features', label: 'What you get' }, { href: '#proof', label: 'Results' }, { href: bookHref, label: 'Book' }], pagePhoto)}
</footer>
${landingScript(motion, patternScript(applied) + (recipeJs ? `\n${recipeJs}` : ''), !!entranceRecipe)}
</body>
</html>
`,
    fontsNote,
    buttonRatio,
    motionNotes: motion.notes,
    copyLine: copy ? copy.line : null,
  };
}

/* ---------- --ecommerce: products.json ----------
 * Schema (V2-1141, V2-1142, V2-1145):
 * {
 *   "saleEnds": "2026-12-15T23:59:59Z",        // optional; --sale-ends overrides
 *   "announcement": "Free shipping over $75",  // optional; --announcement overrides
 *   "collections": [ { "name": "...", "image": "rel/path.jpg" } ],  // optional; image optional
 *   "testimonials": [ { "quote": "...", "name": "..." } ],          // optional
 *   "faqs": [ { "q": "...", "a": "..." } ],                         // optional
 *   "products": [
 *     { "name": "Essential Hoodie", "price": 59.99, "image": "hoodie.png",
 *       "category": "Hoodies", "badge": "New", "oldPrice": 79.99,
 *       "rating": 4.8, "description": "..." }
 *   ]
 * }
 * name, price and image are required per product. A missing or
 * invalid price stops the build naming the product — a price is
 * never invented (V2-142). Images are paths relative to the products
 * file; they are copied into <out>/assets/products/ with an index
 * prefix so two files with the same name cannot collide. Returns
 * { products, saleEnds, announcement, collections, testimonials,
 * faqs } — the section notes (what was omitted for lack of data)
 * are built by buildStore, not here. */
function loadProducts(file, outDir) {
  let raw;
  try {
    raw = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    console.error(`Error: cannot read --products file "${file}" (${e.message}).`);
    process.exit(2);
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    console.error(`Error: --products file "${file}" must hold a JSON object with a "products" array.`);
    process.exit(2);
  }
  const products = raw.products;
  if (!Array.isArray(products) || products.length === 0) {
    console.error(`Error: --products file "${file}" holds no products — a store needs at least one product (name, price, image).`);
    process.exit(2);
  }
  const productsDir = join(outDir, 'assets', 'products');
  mkdirSync(productsDir, { recursive: true });
  const items = products.map((p, i) => {
    const at = `product ${i + 1}`;
    if (!p || typeof p !== 'object') {
      console.error(`Error: ${at} in "${file}" is not an object — each product needs name, price and image.`);
      process.exit(2);
    }
    if (typeof p.name !== 'string' || !p.name.trim()) {
      console.error(`Error: ${at} in "${file}" has no name — every product needs a name.`);
      process.exit(2);
    }
    if (typeof p.price !== 'number' || !Number.isFinite(p.price) || p.price <= 0) {
      console.error(`Error: "${p.name}" in "${file}" has no valid price — price is required and must be a number above 0. V2 never invents a price (V2-142).`);
      process.exit(2);
    }
    if (typeof p.image !== 'string' || !p.image.trim()) {
      console.error(`Error: "${p.name}" in "${file}" has no image — every product needs its own photo (V2-1141).`);
      process.exit(2);
    }
    const src = join(dirname(file), p.image);
    if (!existsSync(src)) {
      console.error(`Error: "${p.name}" image not found: "${src}" (from "${file}").`);
      process.exit(2);
    }
    if (p.oldPrice !== undefined && (typeof p.oldPrice !== 'number' || p.oldPrice <= p.price)) {
      console.error(`Error: "${p.name}" oldPrice (${p.oldPrice}) must be a number above the price (${p.price}) — a sale price above the current price is not a sale.`);
      process.exit(2);
    }
    if (p.rating !== undefined && (typeof p.rating !== 'number' || p.rating < 0 || p.rating > 5)) {
      console.error(`Error: "${p.name}" rating (${p.rating}) must be between 0 and 5.`);
      process.exit(2);
    }
    const base = p.image.split('/').pop();
    const destName = `${i + 1}-${base}`;
    copyFileSync(src, join(productsDir, destName));
    const dims = imageDims(readFileSync(src));
    return {
      name: p.name.trim(),
      price: p.price,
      image: `assets/products/${destName}`,
      width: dims ? dims.width : null,
      height: dims ? dims.height : null,
      category: typeof p.category === 'string' && p.category.trim() ? p.category.trim() : 'General',
      badge: typeof p.badge === 'string' && p.badge.trim() ? p.badge.trim() : null,
      oldPrice: p.oldPrice !== undefined ? p.oldPrice : null,
      rating: p.rating !== undefined ? p.rating : null,
      description: typeof p.description === 'string' && p.description.trim() ? p.description.trim() : null,
    };
  });
  /* Collections: name required; image optional — a tile without a
   * photo renders as a tinted block with the name, never a fake
   * image. Images are copied the same way. */
  const collections = [];
  if (Array.isArray(raw.collections)) {
    raw.collections.forEach((c, i) => {
      if (!c || typeof c.name !== 'string' || !c.name.trim()) {
        console.error(`Error: collection ${i + 1} in "${file}" has no name.`);
        process.exit(2);
      }
      let image = null;
      let width = null;
      let height = null;
      if (typeof c.image === 'string' && c.image.trim()) {
        const src = join(dirname(file), c.image);
        if (!existsSync(src)) {
          console.error(`Error: collection "${c.name}" image not found: "${src}" (from "${file}").`);
          process.exit(2);
        }
        const destName = `c${i + 1}-${c.image.split('/').pop()}`;
        copyFileSync(src, join(productsDir, destName));
        const dims = imageDims(readFileSync(src));
        width = dims ? dims.width : null;
        height = dims ? dims.height : null;
        image = `assets/products/${destName}`;
      }
      collections.push({ name: c.name.trim(), image, width, height });
    });
  }
  const testimonials = Array.isArray(raw.testimonials) ? raw.testimonials : [];
  for (let i = 0; i < testimonials.length; i++) {
    const t = testimonials[i];
    if (!t || typeof t.quote !== 'string' || !t.quote.trim() || typeof t.name !== 'string' || !t.name.trim()) {
      console.error(`Error: testimonial ${i + 1} in "${file}" needs both a quote and a name.`);
      process.exit(2);
    }
  }
  const faqs = Array.isArray(raw.faqs) ? raw.faqs : [];
  for (let i = 0; i < faqs.length; i++) {
    const f = faqs[i];
    if (!f || typeof f.q !== 'string' || !f.q.trim() || typeof f.a !== 'string' || !f.a.trim()) {
      console.error(`Error: FAQ ${i + 1} in "${file}" needs both a question and an answer.`);
      process.exit(2);
    }
  }
  let saleEnds = typeof raw.saleEnds === 'string' && raw.saleEnds.trim() ? raw.saleEnds.trim() : null;
  if (saleEnds && Number.isNaN(Date.parse(saleEnds))) {
    console.error(`Error: saleEnds "${saleEnds}" in "${file}" is not a date — use an ISO date, e.g. "2026-12-15T23:59:59Z".`);
    process.exit(2);
  }
  const announcement = typeof raw.announcement === 'string' && raw.announcement.trim() ? raw.announcement.trim() : null;
  return { products: items, saleEnds, announcement, collections, testimonials, faqs };
}

/* ---------- --assets: supplied images for a landing page ----------
 * Schema (V2-1153–V2-1157):
 * {
 *   "hero": "rel/path.jpg",                          // optional
 *   "sections": {                                     // optional
 *     "value": "rel/path.jpg",
 *     "features": "rel/path.jpg",
 *     "proof": "rel/path.jpg",
 *     "cta": "rel/path.jpg"
 *   }
 * }
 * Paths are relative to the assets file. Files are copied into
 * <out>/assets/ (role-prefixed, so two files with the same name
 * cannot collide) and rendered in their declared section and role
 * at their natural size. A missing file stops the build naming it
 * (V2-1156) — never a silent empty slot. An unknown key stops the
 * build too: a typo must not silently drop an image. Returns
 * { hero, sections } where each value is null or
 * { src, width, height, alt }. */
function loadAssets(file, outDir) {
  let raw;
  try {
    raw = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    console.error(`Error: cannot read --assets file "${file}" (${e.message}).`);
    process.exit(2);
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    console.error(`Error: --assets file "${file}" must hold a JSON object with "hero" and/or "sections".`);
    process.exit(2);
  }
  const allowedTop = ['hero', 'sections'];
  for (const k of Object.keys(raw)) {
    if (!allowedTop.includes(k)) {
      console.error(`Error: --assets key "${k}" in "${file}" is not known — use "hero" and/or "sections" (value, features, proof, cta).`);
      process.exit(2);
    }
  }
  const allowedSections = ['value', 'features', 'proof', 'cta'];
  if (raw.sections !== undefined) {
    if (!raw.sections || typeof raw.sections !== 'object' || Array.isArray(raw.sections)) {
      console.error(`Error: --assets "sections" in "${file}" must be an object keyed by section (value, features, proof, cta).`);
      process.exit(2);
    }
    for (const k of Object.keys(raw.sections)) {
      if (!allowedSections.includes(k)) {
        console.error(`Error: --assets section "${k}" in "${file}" is not a landing section — use one of: ${allowedSections.join(', ')}.`);
        process.exit(2);
      }
    }
  }
  const assetsDir = join(outDir, 'assets');
  mkdirSync(assetsDir, { recursive: true });
  const copyOne = (rel, role, alt) => {
    if (typeof rel !== 'string' || !rel.trim()) {
      console.error(`Error: --assets "${role}" in "${file}" must be a file path.`);
      process.exit(2);
    }
    const src = join(dirname(file), rel);
    if (!existsSync(src)) {
      console.error(`Error: --assets "${role}" image not found: "${src}" (from "${file}").`);
      process.exit(2);
    }
    const destName = `${role}-${rel.split('/').pop()}`;
    copyFileSync(src, join(assetsDir, destName));
    const dims = imageDims(readFileSync(src));
    return { src: `assets/${destName}`, width: dims ? dims.width : null, height: dims ? dims.height : null, alt };
  };
  const hero = raw.hero !== undefined ? copyOne(raw.hero, 'hero', 'Hero image') : null;
  const sections = {};
  for (const k of allowedSections) {
    sections[k] = raw.sections && raw.sections[k] !== undefined
      ? copyOne(raw.sections[k], k, `${k[0].toUpperCase()}${k.slice(1)} section image`)
      : null;
  }
  return { hero, sections };
}

/* ---------- --copy: copy.json ----------
 * Schema (§41): the landing page's own words, so a complete brief
 * builds a real page instead of a bracketed scaffold. Every field
 * is optional on its own; a field not supplied stays a labelled
 * bracket, same as before — nothing is invented (V2-142).
 * {
 *   "value": "One plain sentence: what you do, and who it is for.",
 *   "features": [ { "title": "...", "text": "One plain sentence." } ], // 1–3
 *   "proof": "A named result from a real client.",
 *   "heroProof": "One real result: a client name and a number.",
 *   "ctaHeading": "One line, one button.",
 *   "city": "City, State",
 *   "timezone": "America/New_York"
 * }
 * Returns the copy plus a one-line summary (filled vs missing) for
 * the build output. A bad file, unknown key, wrong type, empty
 * string, or a features list over 3 stops the build naming the
 * field — copy is never guessed. */
function loadCopy(file) {
  let raw;
  try {
    raw = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    console.error(`Error: cannot read --copy file "${file}" (${e.message}).`);
    process.exit(2);
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    console.error(`Error: --copy file "${file}" must hold a JSON object with "value", "features", "proof", "heroProof", "ctaHeading", "city" and/or "timezone".`);
    process.exit(2);
  }
  const allowed = ['value', 'features', 'proof', 'heroProof', 'ctaHeading', 'city', 'timezone'];
  for (const k of Object.keys(raw)) {
    if (!allowed.includes(k)) {
      console.error(`Error: --copy key "${k}" in "${file}" is not known — use one of: ${allowed.join(', ')}.`);
      process.exit(2);
    }
  }
  const textField = (k) => {
    if (raw[k] === undefined) return null;
    if (typeof raw[k] !== 'string' || !raw[k].trim()) {
      console.error(`Error: --copy "${k}" in "${file}" must be a non-empty string.`);
      process.exit(2);
    }
    return raw[k];
  };
  let features = [];
  if (raw.features !== undefined) {
    if (!Array.isArray(raw.features) || raw.features.length === 0 || raw.features.length > 3) {
      console.error(`Error: --copy "features" in "${file}" must be a list of 1–3 features (the template renders three).`);
      process.exit(2);
    }
    for (const f of raw.features) {
      if (!f || typeof f !== 'object' || Array.isArray(f)) {
        console.error(`Error: --copy "features" in "${file}" must hold objects with "title" and "text".`);
        process.exit(2);
      }
      for (const k of Object.keys(f)) {
        if (!['title', 'text'].includes(k)) {
          console.error(`Error: --copy feature key "${k}" in "${file}" is not known — use "title" and "text".`);
          process.exit(2);
        }
      }
      if (typeof f.title !== 'string' || !f.title.trim() || typeof f.text !== 'string' || !f.text.trim()) {
        console.error(`Error: --copy "features" in "${file}" need a non-empty "title" and "text" each.`);
        process.exit(2);
      }
      features.push({ title: f.title, text: f.text });
    }
  }
  const copy = { value: textField('value'), features, proof: textField('proof'), heroProof: textField('heroProof'), ctaHeading: textField('ctaHeading'), city: textField('city'), timezone: textField('timezone') };
  const filled = [];
  if (copy.value) filled.push('value');
  if (copy.features.length) filled.push(`features (${copy.features.length})`);
  if (copy.proof) filled.push('proof');
  if (copy.heroProof) filled.push('hero proof');
  if (copy.ctaHeading) filled.push('CTA heading');
  if (copy.city) filled.push('city');
  if (copy.timezone) filled.push('timezone');
  const label = { value: 'value', features: 'features', proof: 'proof', heroProof: 'hero proof', ctaHeading: 'CTA heading', city: 'city', timezone: 'timezone' };
  const missing = allowed.filter((k) => k !== 'features' && !copy[k]).map((k) => label[k]);
  if (copy.features.length === 0) missing.push('features');
  copy.line = `Copy: ${file} — ${filled.length ? `${filled.join(', ')} filled` : 'nothing filled'}${missing.length ? `; ${missing.join(', ')} not supplied (brackets kept)` : '; nothing left bracketed'}.`;
  return copy;
}

/* Store-only CSS, appended to the shared landing CSS. All spacing
 * on the 4px scale (V2-070); no transition: all (gate motion plan);
 * the cart drawer uses the pinned --ease-drawer token (V2-1137). */
const STORE_CSS = `
.announce { margin: 0; padding: 12px 24px; background: var(--color-accent); color: var(--color-on-accent); text-align: center; font-size: 0.95rem; font-weight: 700; }
header .header-actions { display: flex; align-items: center; gap: 12px; }
.icon-btn { position: relative; background: transparent; border: 1px solid var(--color-secondary); border-radius: 8px; color: inherit; padding: 8px 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; font: inherit; }
.icon-btn .count { background: var(--color-accent); color: var(--color-on-accent); border-radius: 999px; min-width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem; font-weight: 700; padding: 0 4px; }
.hero-store { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; align-items: center; }
.hero-store figure { margin: 0; }
.hero-store img { width: 100%; height: auto; object-fit: cover; border-radius: 12px; display: block; }
.trust { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.trust div { display: flex; align-items: center; gap: 12px; font-size: 0.95rem; }
.trust svg { flex: none; }
.cats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.cat-tile { background: transparent; border: 1px solid var(--color-secondary); border-radius: 12px; color: inherit; padding: 24px; cursor: pointer; text-align: left; font: inherit; }
.cat-tile strong { display: block; font-size: 1.2rem; margin-bottom: 8px; }
.shop-controls { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-bottom: 28px; }
.shop-controls input, .shop-controls select { padding: 12px; font: inherit; border: 1px solid var(--color-secondary); border-radius: 8px; background: transparent; color: inherit; }
.filter-btn { background: transparent; border: 1px solid var(--color-secondary); border-radius: 999px; color: inherit; padding: 8px 16px; cursor: pointer; font: inherit; }
.filter-btn.active { background: var(--color-accent); color: var(--color-on-accent); border-color: var(--color-accent); }
.products { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.product-card { border: 1px solid var(--color-secondary); border-radius: 12px; padding: 20px; position: relative; }
.product-card img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 8px; display: block; }
.product-card h3 { margin: 16px 0 8px; font-size: 1.2rem; }
.product-card .price { font-weight: 700; font-size: 1.1rem; margin: 0 0 12px; }
.product-card .price s { font-weight: 400; opacity: 0.7; margin-left: 8px; }
.product-card .rating { margin: 0 0 12px; font-size: 0.95rem; }
.product-card .badge { position: absolute; top: 16px; left: 16px; background: var(--color-accent); color: var(--color-on-accent); border-radius: 999px; padding: 4px 12px; font-size: 0.85rem; font-weight: 700; }
.wish-btn { position: absolute; top: 16px; right: 16px; background: var(--color-dominant); border: 1px solid var(--color-secondary); border-radius: 999px; color: inherit; width: 40px; height: 40px; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
.wish-btn[aria-pressed="true"] { background: var(--color-accent); color: var(--color-on-accent); border-color: var(--color-accent); }
.product-card .actions { display: flex; gap: 12px; }
.product-card .actions .btn { padding: 12px 20px; }
.quick-btn { background: transparent; border: 1px solid var(--color-secondary); border-radius: 8px; color: inherit; padding: 12px 16px; cursor: pointer; font: inherit; }
.countdown { font-size: 2rem; font-weight: 700; font-variant-numeric: tabular-nums; margin: 0 0 24px; }
.collections { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.collection { border: 1px solid var(--color-secondary); border-radius: 12px; overflow: hidden; }
.collection img { width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; display: block; }
.collection .no-photo { background: var(--color-accent); color: var(--color-on-accent); min-height: 160px; display: flex; align-items: center; justify-content: center; font-weight: 700; }
.collection h3 { margin: 0; padding: 16px 20px; }
.newsletter form { display: flex; gap: 12px; max-width: 480px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; }
.newsletter input { flex: 1; padding: 12px; font: inherit; border: 1px solid var(--color-secondary); border-radius: 8px; background: transparent; color: inherit; }
.cart-drawer { position: fixed; top: 0; right: 0; height: 100%; width: min(400px, 100%); background: var(--color-dominant); border-left: 1px solid var(--color-secondary); padding: 24px; z-index: 60; transform: translateX(100%); visibility: hidden; transition: transform 200ms var(--ease-drawer), visibility 0s 200ms; overflow-y: auto; }
.cart-drawer.open { transform: none; visibility: visible; transition: transform 200ms var(--ease-drawer), visibility 0s; }
.cart-drawer h2 { margin: 0 0 20px; }
.cart-item { display: flex; gap: 12px; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--color-secondary); }
.cart-item img { width: 56px; height: 56px; object-fit: cover; border-radius: 8px; }
.cart-item .qty { display: flex; gap: 8px; align-items: center; }
.cart-item .qty button { background: transparent; border: 1px solid var(--color-secondary); border-radius: 8px; color: inherit; width: 32px; height: 32px; cursor: pointer; font: inherit; }
dialog.quick-view { border: 1px solid var(--color-secondary); border-radius: 12px; background: var(--color-dominant); color: var(--color-secondary); padding: 24px; max-width: 480px; }
dialog.quick-view img { width: 100%; height: auto; object-fit: cover; border-radius: 8px; display: block; }
@media (max-width: 900px) {
  header { flex-wrap: wrap; }
  header nav { display: none; width: 100%; flex-direction: column; align-items: flex-start; }
  header nav.open { display: flex; }
  header nav a { margin: 8px 0 0; }
  .nav-toggle { display: inline-flex; }
}
@media (max-width: 720px) {
  .hero-store { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .trust { grid-template-columns: 1fr 1fr; }
  .cats { grid-template-columns: 1fr 1fr; }
  .products { grid-template-columns: minmax(0, 1fr); }
  .collections { grid-template-columns: minmax(0, 1fr); }
  .newsletter form { flex-direction: column; }
}
`;

/* Store page builder (V2-1145): the brief's sections, not the
 * 7-block services scaffold. Sections that need data the user did
 * not supply are omitted and named in `notes` — nothing is invented.
 * All product content is baked into the HTML, so it exists without
 * JS (gate item 6, V2-1141); the scripts only add interactions on
 * top: cart drawer, filters, sort, search, wishlist, quick view,
 * live countdown. Returns { html, fontsNote, buttonRatio, notes }. */
function buildStore(entry, opts, outFile, palette, paletteLine, store) {
  const money = (n) => `$${n.toFixed(2)}`;
  const name = escapeHtml(opts.name);
  const headline = escapeHtml(opts.headline);
  const subhead = escapeHtml(opts.subhead);
  const cta = escapeHtml(opts.cta);
  const products = store.products || [];
  const notes = [];
  const ogOverride = products.length > 0 ? products[0].image : null;
  // Motion (§32, V2-1151–V2-1152): Lenis on every page, plus the
  // vibe's lib where it calls for one — the shopping vibe is
  // lenis-only, so a store gets Lenis and nothing else to claim.
  const motion = vendorMotion(entry, join(dirname(outFile), 'assets'), palette.accent.hex);
  /* V2-1190 (§39): same local theme photo as the landing page, so a
     store with no product photo still gets a local og:image. */
  opts.localThemePhoto = localThemePhoto(entry, dirname(outFile));
  const applied = appliedByPart(opts);
  const head = landingHead(entry, opts, outFile, palette, paletteLine, STORE_CSS + patternCss(applied, palette), ogOverride, motion);
  const { fontsNote, buttonRatio } = head;
  const svg = (inner) => `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">${inner}</svg>`;
  const ICONS = {
    grid: svg('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
    tag: svg('<path d="M20 12l-8 8-9-9V4h7l10 8z"/><circle cx="8" cy="8" r="1.5"/>'),
    spark: svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>'),
    star: svg('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>'),
    faq: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 .9-1 1.7"/><path d="M12 17h.01"/>'),
    cart: svg('<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.5 11h10L20 8H7"/>'),
    heart: svg('<path d="M12 20s-7-4.5-9-9c-1.5-3.5 1-7 4.5-7 2 0 3.5 1.2 4.5 3 1-1.8 2.5-3 4.5-3 3.5 0 6 3.5 4.5 7-2 4.5-9 9-9 9z"/>'),
    truck: svg('<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/>'),
    ret: svg('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
    lock: svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  };
  const card = (p, i) => {
    const badge = p.badge ? `<span class="badge">${escapeHtml(p.badge)}</span>` : '';
    const old = p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : '';
    const rating = p.rating !== null ? `<p class="rating">${p.rating.toFixed(1)} / 5</p>` : '';
    return `<article class="product-card" data-category="${escapeHtml(p.category)}" data-price="${p.price}" data-name="${escapeHtml(p.name)}">
  ${badge}
  <img src="${p.image}" alt="${escapeHtml(p.name)}"${dimsAttrs(p)} loading="lazy">
  <button class="wish-btn" data-index="${i}" aria-label="Save ${escapeHtml(p.name)} to wishlist" aria-pressed="false">${ICONS.heart}</button>
  <h3>${escapeHtml(p.name)}</h3>
  <p class="price">${money(p.price)} ${old}</p>
  ${rating}
  <div class="actions">
    <button class="btn add-btn" data-index="${i}">Add to cart</button>
    <button class="quick-btn" data-index="${i}">Quick view</button>
  </div>
</article>`;
  };
  const isNew = (p) => p.badge && p.badge.toLowerCase() === 'new';
  const isBest = (p) => p.badge && p.badge.toLowerCase() === 'best seller';
  const newArrivals = products.filter(isNew);
  const bestSellers = products.filter(isBest);
  const trending = products.filter((p) => p.rating !== null && p.rating >= 4.5).sort((a, b) => b.rating - a.rating).slice(0, 6);
  const saleProducts = products.filter((p) => p.oldPrice !== null);
  const categories = [...new Set(products.map((p) => p.category))];

  /* Nav links follow the sections that actually render — a link
   * never points at a section that was omitted for lack of data. */
  const navLinks = [{ href: '#shop', label: 'Shop', icon: ICONS.grid }];
  if (categories.length > 0) navLinks.push({ href: '#categories', label: 'Categories', icon: ICONS.tag });
  if (newArrivals.length > 0) navLinks.push({ href: '#new', label: 'New arrivals', icon: ICONS.spark });
  if (bestSellers.length > 0) navLinks.push({ href: '#best', label: 'Best sellers', icon: ICONS.star });
  if (store.faqs.length > 0) navLinks.push({ href: '#faq', label: 'FAQ', icon: ICONS.faq });
  const navHtml = navLinks.map((l) => `<a href="${l.href}">${l.icon}${l.label}</a>`).join('\n    ');

  const announce = store.announcement
    ? `<p class="announce">${escapeHtml(store.announcement)}</p>`
    : '';

  const featured = products.length > 0
    ? `<figure><img src="${products[0].image}" alt="${escapeHtml(products[0].name)}"${dimsAttrs(products[0])}><figcaption>${escapeHtml(products[0].name)} | ${money(products[0].price)}</figcaption></figure>`
    : `<p>[Featured product photo — add --products with name, price and image for each product.]</p>`;

  const trustItems = [
    { icon: ICONS.truck, text: '[Free shipping over $X]' },
    { icon: ICONS.ret, text: '[Your returns policy]' },
    { icon: ICONS.lock, text: '[Secure checkout]' },
    { icon: ICONS.spark, text: '[New drops: how often?]' },
  ];
  const trustHtml = trustItems.map((t) => `<div>${t.icon}<span>${t.text}</span></div>`).join('\n  ');

  let categoriesHtml = '';
  if (categories.length > 0) {
    const tiles = categories.map((c) => {
      const n = products.filter((p) => p.category === c).length;
      return `<button class="cat-tile" data-category="${escapeHtml(c)}"><strong>${escapeHtml(c)}</strong><span>${n} product${n === 1 ? '' : 's'}</span></button>`;
    }).join('\n  ');
    categoriesHtml = `
<section class="cats-wrap reveal" id="categories">
  <h2>Shop by category</h2>
  <div class="cats">
  ${tiles}
  </div>
</section>`;
  } else {
    notes.push('Categories omitted — no --products file given.');
  }

  let shopHtml = '';
  if (products.length > 0) {
    const filters = ['All', ...categories].map((c) => `<button class="filter-btn${c === 'All' ? ' active' : ''}" data-category="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('\n    ');
    shopHtml = `
<section class="shop reveal" id="shop">
  <h2>Shop all products</h2>
  <div class="shop-controls">
    <input id="shop-search" type="search" placeholder="Search products" aria-label="Search products">
    <select id="shop-sort" aria-label="Sort products">
      <option value="featured">Featured</option>
      <option value="price-asc">Price: low to high</option>
      <option value="price-desc">Price: high to low</option>
      <option value="name">Name</option>
    </select>
    ${filters}
  </div>
  <div class="products" id="shop-grid">
  ${products.map(card).join('\n  ')}
  </div>
</section>`;
  } else {
    notes.push('Product grid omitted — no --products file given.');
    shopHtml = `
<section class="shop reveal" id="shop">
  <h2>Shop all products</h2>
  <p>[Your products go here — pass --products &lt;products.json&gt; with name, price and image for each.]</p>
</section>`;
  }

  const subGrid = (id, title, items) => {
    if (items.length === 0) return '';
    return `
<section class="reveal" id="${id}">
  <h2>${title}</h2>
  <div class="products">
  ${items.map((p) => card(p, products.indexOf(p))).join('\n  ')}
  </div>
</section>`;
  };
  const newHtml = subGrid('new', 'New arrivals', newArrivals);
  if (newArrivals.length === 0 && products.length > 0) notes.push('New arrivals omitted — no product carries the "New" badge.');
  const bestHtml = subGrid('best', 'Best sellers', bestSellers);
  if (bestSellers.length === 0 && products.length > 0) notes.push('Best sellers omitted — no product carries the "Best seller" badge.');
  const trendHtml = subGrid('trending', 'Trending now', trending);
  if (trending.length === 0 && products.length > 0) notes.push('Trending omitted — no product is rated 4.5 or above.');

  let saleHtml = '';
  if (store.saleEnds) {
    const saleGrid = saleProducts.length > 0
      ? `<div class="products">
  ${saleProducts.map((p) => card(p, products.indexOf(p))).join('\n  ')}
  </div>`
      : '<p>[Add sale prices (oldPrice) to your products to list them here.]</p>';
    if (saleProducts.length === 0) notes.push('Flash sale has no sale products — no product carries an oldPrice.');
    saleHtml = `
<section class="flash-sale reveal" id="sale">
  <h2>Flash sale ends soon</h2>
  <p class="countdown" data-ends="${escapeHtml(store.saleEnds)}">Sale ends ${escapeHtml(store.saleEnds)}</p>
  ${saleGrid}
</section>`;
  } else {
    notes.push('Flash sale omitted — no sale end date (--sale-ends or saleEnds in products.json).');
  }

  let collectionsHtml = '';
  if (store.collections.length > 0) {
    const tiles = store.collections.map((c) => {
      const media = c.image
        ? `<img src="${c.image}" alt="${escapeHtml(c.name)}"${dimsAttrs(c)} loading="lazy">`
        : `<div class="no-photo">${escapeHtml(c.name)}</div>`;
      return `<article class="collection">${media}<h3>${escapeHtml(c.name)}</h3></article>`;
    }).join('\n  ');
    collectionsHtml = `
<section class="reveal" id="collections">
  <h2>Featured collections</h2>
  <div class="collections">
  ${tiles}
  </div>
</section>`;
  } else {
    notes.push('Featured collections omitted — no collections array in products.json.');
  }

  let testimonialsHtml = '';
  if (store.testimonials.length > 0) {
    const quotes = store.testimonials.map((t) => `<blockquote>${escapeHtml(t.quote)}<footer>— ${escapeHtml(t.name)}</footer></blockquote>`).join('\n  ');
    testimonialsHtml = `
<section class="proof reveal" id="testimonials">
  <h2>What shoppers say</h2>
  ${quotes}
</section>`;
  } else {
    notes.push('Testimonials omitted — no testimonials in products.json.');
  }

  let faqHtml = '';
  if (store.faqs.length > 0) {
    const items = store.faqs.map((f) => `<details><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`).join('\n  ');
    faqHtml = `
<section class="reveal" id="faq">
  <h2>Questions, answered</h2>
  ${items}
</section>`;
  } else {
    notes.push('FAQ omitted — no faqs in products.json.');
  }

  const productsJs = JSON.stringify(products.map((p) => ({ name: p.name, price: p.price, image: p.image, oldPrice: p.oldPrice, description: p.description }))).replace(/</g, '\\u003c');
  const storeScript = products.length > 0 ? `
<script>
(function () {
  var PRODUCTS = ${productsJs};
  var money = function (n) { return '$' + n.toFixed(2); };
  var cart = {};
  var cartCount = document.getElementById('cart-count');
  var cartItems = document.getElementById('cart-items');
  var cartSubtotal = document.getElementById('cart-subtotal');
  var cartDrawer = document.getElementById('cart-drawer');
  var wishCount = document.getElementById('wish-count');
  var wished = {};
  function renderCart() {
    var count = 0, total = 0, html = '';
    Object.keys(cart).forEach(function (idx) {
      var item = cart[idx];
      count += item.qty;
      total += item.qty * item.price;
      html += '<div class="cart-item"><img src="' + item.image + '" alt=""><div><strong>' + item.name + '</strong><br>' + money(item.price) + ' each</div><div class="qty"><button data-dec="' + idx + '" aria-label="One fewer">-</button><span>' + item.qty + '</span><button data-inc="' + idx + '" aria-label="One more">+</button></div><button data-remove="' + idx + '" aria-label="Remove">Remove</button></div>';
    });
    cartItems.innerHTML = html || '<p>Your cart is empty.</p>';
    cartSubtotal.textContent = money(total);
    cartCount.textContent = String(count);
  }
  document.querySelectorAll('.add-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var idx = b.getAttribute('data-index');
      var p = PRODUCTS[Number(idx)];
      if (!cart[idx]) cart[idx] = { name: p.name, price: p.price, image: p.image, qty: 0 };
      cart[idx].qty += 1;
      renderCart();
      cartDrawer.classList.add('open');
    });
  });
  cartItems.addEventListener('click', function (e) {
    var t = e.target;
    var idx = t.getAttribute('data-inc') || t.getAttribute('data-dec') || t.getAttribute('data-remove');
    if (!idx) return;
    if (t.hasAttribute('data-inc')) cart[idx].qty += 1;
    if (t.hasAttribute('data-dec')) { cart[idx].qty -= 1; if (cart[idx].qty <= 0) delete cart[idx]; }
    if (t.hasAttribute('data-remove')) delete cart[idx];
    renderCart();
  });
  document.getElementById('cart-btn').addEventListener('click', function () { cartDrawer.classList.add('open'); });
  document.getElementById('cart-close').addEventListener('click', function () { cartDrawer.classList.remove('open'); });
  document.querySelectorAll('.wish-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var idx = b.getAttribute('data-index');
      var on = b.getAttribute('aria-pressed') === 'true';
      b.setAttribute('aria-pressed', on ? 'false' : 'true');
      if (on) { delete wished[idx]; } else { wished[idx] = true; }
      wishCount.textContent = String(Object.keys(wished).length);
    });
  });
  var grid = document.getElementById('shop-grid');
  var search = document.getElementById('shop-search');
  var sort = document.getElementById('shop-sort');
  var currentCat = 'All';
  function applyFilters() {
    var q = (search.value || '').toLowerCase();
    grid.querySelectorAll('.product-card').forEach(function (card) {
      var ok = (currentCat === 'All' || card.getAttribute('data-category') === currentCat)
        && card.getAttribute('data-name').toLowerCase().indexOf(q) !== -1;
      card.hidden = !ok;
    });
  }
  document.querySelectorAll('.filter-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      currentCat = b.getAttribute('data-category');
      document.querySelectorAll('.filter-btn').forEach(function (x) { x.classList.toggle('active', x === b); });
      applyFilters();
    });
  });
  document.querySelectorAll('.cat-tile').forEach(function (t) {
    t.addEventListener('click', function () {
      currentCat = t.getAttribute('data-category');
      document.querySelectorAll('.filter-btn').forEach(function (x) { x.classList.toggle('active', x.getAttribute('data-category') === currentCat); });
      applyFilters();
      document.getElementById('shop').scrollIntoView();
    });
  });
  search.addEventListener('input', applyFilters);
  sort.addEventListener('change', function () {
    var mode = sort.value;
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.product-card'));
    cards.sort(function (a, b) {
      if (mode === 'price-asc') return parseFloat(a.getAttribute('data-price')) - parseFloat(b.getAttribute('data-price'));
      if (mode === 'price-desc') return parseFloat(b.getAttribute('data-price')) - parseFloat(a.getAttribute('data-price'));
      if (mode === 'name') return a.getAttribute('data-name').localeCompare(b.getAttribute('data-name'));
      return 0;
    });
    cards.forEach(function (card) { grid.appendChild(card); });
  });
  var dialog = document.getElementById('quick-view');
  document.querySelectorAll('.quick-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var p = PRODUCTS[Number(b.getAttribute('data-index'))];
      document.getElementById('qv-title').textContent = p.name;
      var img = document.getElementById('qv-image');
      img.src = p.image;
      img.alt = p.name;
      document.getElementById('qv-price').textContent = money(p.price) + (p.oldPrice ? ' (was ' + money(p.oldPrice) + ')' : '');
      var desc = document.getElementById('qv-desc');
      desc.textContent = p.description || '';
      desc.hidden = !p.description;
      dialog.showModal();
    });
  });
  document.getElementById('qv-close').addEventListener('click', function () { dialog.close(); });
  var nl = document.getElementById('newsletter-form');
  if (nl) {
    nl.addEventListener('submit', function (e) {
      e.preventDefault();
      nl.hidden = true;
      document.getElementById('newsletter-done').hidden = false;
    });
  }
  var cd = document.querySelector('.countdown');
  if (cd) {
    var ends = new Date(cd.getAttribute('data-ends')).getTime();
    var tick = function () {
      var left = ends - Date.now();
      if (left <= 0) { cd.textContent = 'Sale ended'; return; }
      var d = Math.floor(left / 86400000);
      var h = Math.floor(left / 3600000) % 24;
      var m = Math.floor(left / 60000) % 60;
      var s = Math.floor(left / 1000) % 60;
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      cd.textContent = (d > 0 ? d + 'd ' : '') + pad(h) + ':' + pad(m) + ':' + pad(s);
    };
    if ('IntersectionObserver' in window) {
      var started = false;
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && !started) { started = true; tick(); setInterval(tick, 1000); cio.disconnect(); }
        });
      });
      cio.observe(cd);
    } else {
      tick();
      setInterval(tick, 1000);
    }
  }
})();
</script>` : '';

  /* The cart drawer and quick-view dialog only exist when there are
   * products to put in them — without products they are dead markup
   * (and the dialog's image would have no source, sloplint FAIL 76).
   * The dialog image starts on the featured product's photo and is
   * replaced by the script when a quick view opens. */
  const commerceChrome = products.length > 0 ? `
<aside class="cart-drawer" id="cart-drawer" aria-label="Cart">
  <h2>Your cart</h2>
  <div id="cart-items"><p>Your cart is empty.</p></div>
  <p>Subtotal: <strong id="cart-subtotal">$0.00</strong></p>
  <p>[Connect your checkout here.]</p>
  <button class="btn" id="cart-close">Keep shopping</button>
</aside>
<dialog class="quick-view" id="quick-view">
  <h2 id="qv-title"></h2>
  <img id="qv-image" src="${products[0].image}" alt="${escapeHtml(products[0].name)}"${dimsAttrs(products[0])}>
  <p id="qv-price"></p>
  <p id="qv-desc"></p>
  <button class="btn" id="qv-close">Close</button>
</dialog>` : '';

  return {
    html: `${head.html}${announce}<header data-nav="edge">
  <span class="brand">${name}</span>
  <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>Menu</button>
  <nav id="site-nav">
    ${navHtml}
  </nav>
  <div class="header-actions">
    <button class="icon-btn" id="wish-btn" aria-label="Wishlist">${ICONS.heart}<span class="count" id="wish-count">0</span></button>
    <button class="icon-btn" id="cart-btn" aria-label="Cart">${ICONS.cart}<span class="count" id="cart-count">0</span></button>
  </div>
</header>
<section class="hero hero-store reveal" data-hero="split">
  <div>
    <h1>${headline}</h1>
    <p class="lede">${subhead}</p>
    <p><a class="btn" href="#shop">${cta}</a></p>
  </div>
  ${featured}
</section>
<section class="trust reveal">
  ${trustHtml}
</section>${categoriesHtml}${shopHtml}${newHtml}${bestHtml}${trendHtml}${saleHtml}${collectionsHtml}
<section class="brand-story reveal">
  <h2>Our story</h2>
  <p>[Your brand story: one or two sentences about why this store exists and who it is for.]</p>
</section>${testimonialsHtml}
<section class="newsletter reveal" id="newsletter">
  <h2>Get the drop first</h2>
  <p>New products and sale dates, straight to your inbox. No spam.</p>
  <form id="newsletter-form">
    <label for="nl-email" class="sr-only">Email</label>
    <input id="nl-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
    <button class="btn" type="submit">Join the list</button>
  </form>
  <p id="newsletter-done" hidden><strong>You are on the list.</strong> The next drop lands in your inbox first.</p>
</section>${faqHtml}
<section class="cta reveal"${applied.cta ? ` data-cta="${applied.cta.variant}"${patternMarker(applied, 'cta')}` : ''}>
  ${ctaInnerHtml(entry, opts, applied, '#shop', '#newsletter')}
</section>
<footer${applied.footer ? ` data-footer="${applied.footer.variant}"${patternMarker(applied, 'footer')}` : ''}>
  ${footerHtml(entry, opts, applied, '#shop', [{ href: '#shop', label: 'Shop' }, { href: '#newsletter', label: 'Get the drop first' }])}
</footer>${commerceChrome}
${landingScript(motion, patternScript(applied))}${storeScript}
</body>
</html>
`,
    fontsNote,
    buttonRatio,
    notes,
    motionNotes: motion.notes,
  };
}

/* ---------- dashboard mode (v2 generate --dashboard) ----------
 * A vibe and a JSON data file to a real dashboard page. The landing-page
 * builder above has no dashboard mode (that was the gap this job found:
 * `v2 generate` built landing pages only). --dashboard fills it with a
 * scoped but real template: the vibe entry's theme tokens, the baked
 * data file's numbers rendered straight into the HTML (no fetch, no
 * localhost, nothing that can 404), ECharts vendored locally for the
 * donut and the service bars, and the theme's own fonts vendored as
 * local woff2. The funnel stays HTML bands in the theme's tints — a
 * dashboard funnel is a sequence, and the dose theme's own pattern
 * for a sequence is plastic bands, so an ECharts funnel adds nothing
 * and would hide the numbers behind JS. Every number on the page
 * comes from the data file; nothing is invented (V2-142). The
 * pipeline field is never displayed: if the data file carries one it
 * is stripped before embedding, and the 4th KPI is the free
 * consultation value (booked x consult value) instead.
 *
 * --dashboard needs --data <file.json> and --out <dir>. Fonts are
 * downloaded with curl (latin subsets only); if the download fails
 * the page falls back to a Google Fonts link and says so out loud
 * instead of swapping silently. ECharts is copied from the local
 * libs checkout when present; without it the charts degrade to the
 * text legends, which always carry the numbers. */

function oklchToHex(l, c, hDeg) {
  const h = (hDeg * Math.PI) / 180;
  const a = c * Math.cos(h);
  const b = c * Math.sin(h);
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.2914855480 * b;
  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;
  let r = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  let g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  let bl = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3;
  const toSrgb = (x) => {
    const v = Math.max(0, Math.min(1, x));
    const s = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
    return Math.round(Math.max(0, Math.min(1, s)) * 255);
  };
  const hex = (n) => n.toString(16).padStart(2, '0');
  return `#${hex(toSrgb(r))}${hex(toSrgb(g))}${hex(toSrgb(bl))}`;
}

const OKLCH_RE = /oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+))?\)/;

function oklchTokenToHex(value) {
  const m = String(value).match(OKLCH_RE);
  if (!m) return null;
  return oklchToHex(parseFloat(m[1]) / 100, parseFloat(m[2]), parseFloat(m[3]));
}

/* Read the theme file's :root token block verbatim, so the dashboard
 * uses the theme's own tokens instead of a re-typed copy. Returns
 * { css, vars } where css is the :root block text and vars maps
 * --name to its raw value. */
function loadThemeTokens(slug) {
  const file = join(repoRoot, 'themes', slug, `${slug}.md`);
  if (!existsSync(file)) return null;
  const text = readFileSync(file, 'utf8');
  const block = text.match(/```css\n([\s\S]*?)```/);
  if (!block) return null;
  const css = block[1].trim();
  const vars = {};
  for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) vars[m[1]] = m[2].trim();
  return { css, vars };
}

/* Download the latin woff2 for each (family, weight) with curl and
 * write @font-face rules pointing at the local files. On any failure
 * returns null and the caller falls back to a Google Fonts link. */
function vendorFonts(fonts, dir) {
  const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
  const fams = fonts.map((f) => `family=${f.family.replace(/ /g, '+')}:wght@${f.weight}`).join('&');
  const url = `https://fonts.googleapis.com/css2?${fams}&display=swap`;
  const cssFile = join(dir, 'fonts.css');
  const got = spawnSync('curl', ['-s', '--max-time', '30', '-A', UA, url, '-o', cssFile], { encoding: 'utf8' });
  if (got.status !== 0 || !existsSync(cssFile)) return null;
  const css = readFileSync(cssFile, 'utf8');
  const rules = [];
  const faces = css.match(/\/\*\s*latin\s*\*\/\s*@font-face\s*\{[^}]*\}/g) || [];
  for (const face of faces) {
    const fam = (face.match(/font-family:\s*'([^']+)'/) || [])[1];
    const weight = (face.match(/font-weight:\s*(\d+)/) || [])[1];
    const src = (face.match(/url\((https:[^)]*\.woff2)\)/) || [])[1];
    if (!fam || !weight || !src) continue;
    const want = fonts.find((f) => f.family === fam && String(f.weight) === weight);
    if (!want) continue;
    const fileName = `${fam.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${weight}.woff2`;
    const dest = join(dir, fileName);
    const dl = spawnSync('curl', ['-s', '--max-time', '30', src, '-o', dest], { encoding: 'utf8' });
    if (dl.status !== 0 || !existsSync(dest)) return null;
    rules.push(`@font-face { font-family: '${fam}'; font-style: normal; font-weight: ${weight}; font-display: swap; src: url(assets/fonts/${fileName}) format('woff2'); }`);
  }
  try { spawnSync('rm', [cssFile]); } catch { /* temp file; leave it */ }
  if (rules.length !== fonts.length) return null;
  return rules.join('\n');
}

function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' });
}

function fmtShortDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });
}

function statusLabel(s) {
  return { new: 'New', contacted: 'Contacted', booked: 'Booked', showed: 'Showed', no_show: 'No show', treatment_started: 'Treatment started' }[s] || s;
}

/* Dashboard helpers: phone normalisation (C7), ordinals and the
 * per-status journey / next step (C6 — detail rows carry real detail:
 * CRM + source + captured time, score rank, journey so far, next step).
 * All of it is derived from the data file; nothing is invented. */
function fmtPhone(p) {
  const d = String(p).replace(/\D/g, '');
  return d.length === 10 ? `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}` : String(p);
}

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

const JOURNEY_STEPS = {
  new: ['form', 'valid'],
  contacted: ['form', 'valid', 'booking link sent'],
  booked: ['form', 'valid', 'booking link sent', 'booked'],
  showed: ['form', 'valid', 'booking link sent', 'booked', 'showed'],
  treatment_started: ['form', 'valid', 'booking link sent', 'booked', 'showed', 'treatment start'],
  no_show: ['form', 'valid', 'booking link sent', 'booked', 'no show'],
};

const NEXT_STEP = {
  new: 'Send the booking link.',
  contacted: 'Confirm a booking time.',
  booked: 'Confirm the visit the day before.',
  showed: 'Start treatment planning.',
  treatment_started: 'Treatment is underway.',
  no_show: 'Offer a new time.',
};

function sourceLabel(s) {
  return s === 'website_form' ? 'the website form' : 'a demo seed';
}

/* Design workflow (Avinash, 2026-11-29 — LOCKED, standing rule): a
   professional build runs in this order and a build that skips a step
   is not done: (1) Sitemap, (2) Structure, (3) Colour, (4) Typography,
   (5) Animation, (6) Balance, (7) Final check. The --dashboard code
   path follows it: the sitemap is the section list, structure is the
   shared token grid in buildDashboard, colour/typography come from the
   vibe entry's theme + fonts, animation is the motion plan, balance is
   the token rhythm + equal heights only where content earns them, and
   the final check is v2
   check + the first-impressions gate (+ deep-scan + real-browser
   scroll-through, run by the agent). Freshness, honestly: the
   generator READS ~/workspace/SKILLS-MAP.md at build time (its
   mtime) and COUNTS ~/workspace/custom-skills/ on disk, and prints
   both — so the plan names the newest installed skills/references it
   used instead of applying cached habits. It does NOT parse the map
   into per-step skill choices (no live lookup of which skill fits
   which step — that judgment stays with the agent); the note says
   exactly that. If the map is missing, the plan says so and does not
   fake a lookup. */
function designWorkflowPlan(entry, palette) {
  const mapPath = join(repoRoot, '..', 'SKILLS-MAP.md');
  const skillsDir = join(repoRoot, '..', 'custom-skills');
  let freshness = '';
  let note = '';
  if (existsSync(mapPath)) {
    const mtime = statSync(mapPath).mtime.toISOString().slice(0, 10);
    let count = 0;
    try { count = readdirSync(skillsDir).length; } catch { count = 0; }
    freshness = `Freshness: SKILLS-MAP.md read at build time (updated ${mtime}), ${count} custom skills on disk — the plan names the newest installed skills/references it used, not cached habits. (It reads the map's date + the on-disk skill count; per-step skill choice stays with the agent.)`;
    note = `Freshness: SKILLS-MAP.md ${mtime}, ${count} custom skills on disk at build time.`;
  } else {
    freshness = "Freshness: SKILLS-MAP.md not found — plan used the built-in order only; no live lookup was faked.";
    note = 'Freshness: SKILLS-MAP.md not found at build time — no live lookup faked.';
  }
  const display = (parseFont(entry.fonts.display) || {}).family || 'display';
  const body = (parseFont(entry.fonts.body) || {}).family || 'body';
  const mono = (parseFont(entry.fonts.mono) || {}).family || 'mono';
  const lines = [
    'Design workflow (Avinash, 2026-11-29 — sitemap → structure → colour → typography → animation → balance → final check):',
    '  1. Sitemap — sections: overview (hero + KPIs), funnel, leads, workflows, settings; every nav item lands on a section.',
    '  2. Structure — shared grid system: --wrap-max/--gutter, --col-pair 7fr/5fr, pairs stretch only where content earns the height, one text measure.',
    `  3. Colour — ${palette.dominant.name} ${palette.dominant.hex} / ${palette.secondary.name} ${palette.secondary.hex} / ${palette.accent.name} ${palette.accent.hex}, exact values from the theme tokens.`,
    `  4. Typography — ${display} display / ${body} body / ${mono} data, vendored locally.`,
    '  5. Animation — one load entrance (350ms, 40ms stagger steps); below-fold motion is content-only (fills, charts, count-up).',
    '  6. Balance — --space-section rhythm, equal heights only where content earns them (funnel pair stretched; health pair top-aligned, never stretched), hover lift on interactive elements only.',
    '  7. Final check — v2 check + first-impressions gate (6/6 or the build fails) + deep-scan + real-browser scroll-through.',
    freshness,
  ];
  return { lines, note };
}

/* The landing version of the design workflow plan (Avinash,
 * 2026-11-29, locked standing workflow — the same 7 steps, in the
 * same order, as the wireframe and the dashboard plan). Printed by
 * the main flow before the landing/store build, so no step is
 * skipped silently: a step the code cannot do is named here as an
 * agent step, never dropped. */
function landingWorkflowPlan(entry, palette, applied) {
  const display = (parseFont(entry.fonts.display) || {}).family || 'display';
  const body = (parseFont(entry.fonts.body) || {}).family || 'body';
  const mono = (parseFont(entry.fonts.mono) || {}).family || 'mono';
  const landing = applied.landing ? `${applied.landing.variant} (${applied.landing.id})` : 'vibe default';
  return { lines: [
    'Design workflow (Avinash, 2026-11-29 — sitemap → structure → colour → typography → animation → balance → final check):',
    '  1. Sitemap — pages/sections + what each does: header/nav, hero, landing signature, value, features, proof, booking, CTA, footer.',
    `  2. Structure — layout, grid, hierarchy: one 1120px container; ${entry.hero} hero; features 3-column grid; landing signature ${landing}.`,
    `  3. Colour — palette from the theme/combo, exact values: ${palette.dominant.name} ${palette.dominant.hex} / ${palette.secondary.name} ${palette.secondary.hex} / ${palette.accent.name} ${palette.accent.hex}.`,
    `  4. Typography — fonts, scale, hierarchy: ${display} display / ${body} body / ${mono} data.`,
    '  5. Animation — entrance, scroll, state changes per ux-motion: one 350ms load entrance, Lenis smooth scroll, 3000ms reveal failsafe.',
    '  6. Balance pass — spacing, rhythm, contrast: 4px scale, tap targets 24px/44px, contrast 4.5:1 — judged by eye in a real browser (agent step).',
    '  7. Final check — every item verified: first-impressions gate + v2 check + deep-scan + real-browser scroll-through.',
  ] };
}

/* ---------- §39: wireframe — the design brief for the collaborating agent (V2-1191) ----------
 * `v2 generate` writes this file beside the HTML (<out>-wireframe.md).
 * It is the complete design, in the workflow order Avinash locked
 * (sitemap → structure → colour → typography → animation → balance →
 * final check): what goes where, and one IMAGE SLOT per section with
 * the exact subject, size/aspect, alt text and generation prompt the
 * collaborating agent or AI uses to make the image and feed it back
 * via --assets. The HTML is a scaffold; this file is what turns it
 * into a finished page. Nothing here invents a metric, a testimonial
 * or a client name (V2-142): the content map lists the business's
 * real facts as fill-in instructions, and every other slot says
 * plainly what must be supplied. */
function buildWireframe(entry, opts, palette, applied, gaps) {
  const name = opts.name;
  const isDental = /RM Dental/i.test(name);
  const display = (parseFont(entry.fonts.display) || {}).family || 'display';
  const body = (parseFont(entry.fonts.body) || {}).family || 'body';
  const mono = (parseFont(entry.fonts.mono) || {}).family || 'mono';
  const landing = applied.landing ? `${applied.landing.variant} (${applied.landing.id})` : 'vibe default (no recorded landing pattern)';
  const hero = applied.hero ? `${applied.hero.variant} (${applied.hero.id})` : entry.hero;
  const nav = applied.navigation ? `${applied.navigation.variant} (${applied.navigation.id})` : entry.nav;
  const footer = applied.footer ? `${applied.footer.variant} (${applied.footer.id})` : 'vibe default';
  const cta = applied.cta ? `${applied.cta.variant} (${applied.cta.id})` : 'vibe default';
  const gapLines = gaps && gaps.length ? gaps.map((g) => `- ${g}`).join('\n') : '- None. Every part followed a recorded pattern or a vibe default.';
  const redesignSection = opts.redesignSummary
    ? `## Redesign mode — what this redesign replaced\n\n${opts.redesignSummary}\n\n- Reference match first (V2-1193): the design was matched before it was built — see "Patterns applied and gaps" below. Layout, hero, sections and motion all follow that match, not the old page's layout.\n- Content replacement: the old design's real content fills the placeholders — see the Content map below. Nothing was invented; anything the old design or brief did not supply stays a labelled placeholder for the owner.\n- Collaborating agent: fill the placeholders from the Content map, generate the images from the Image slots below, feed them back with --assets, then re-run generate and the Final check loop in step 7.\n`
    : `## Redesign mode — what this redesign replaced\n\n- This build was NOT run with --redesign, so no old design was checked first. To run redesign mode, re-run with \`--redesign <old-design-url-or-file>\`: V2 checks the old design first, prints its score and FAILs, matches a reference, then builds. The old design's content still fills the placeholders — see the Content map below.\n- Reference match first (V2-1193): the design was matched before it was built — see "Patterns applied and gaps" below. Layout, hero, sections and motion all follow that match, not a generic look.\n- Content replacement: fill the placeholders from the Content map below, generate the images from the Image slots, feed them back with --assets, then re-run generate and the Final check loop in step 7.\n`;
  const slot = (key, section, subject, size, alt, prompt) => `### Image slot: ${key} — ${section}\n- Subject: ${subject}\n- Size / aspect: ${size}\n- Alt text: ${alt}\n- --assets path: ${key === 'hero' ? 'assets/hero.jpg (key "hero")' : `assets/${key}.jpg (key "sections.${key}")`}\n- Generation prompt for the collaborating agent/AI: "${prompt}"\n- Feed back with: --assets <assets.json> (see the example at the end of this file). Do not paste a stock-site URL and do not invent a person, a result or a price in the image.\n`;
  const dentalSlots = [
    slot('hero', 'Hero (split, copy left, photo right)', 'Bright, modern dental clinic reception in Richmond, VA: a calm waiting area with light wood, green plants and a friendly front desk, morning daylight, no people facing the camera, no text in the image', '1200x800, 3:2 landscape', 'Bright modern dental clinic reception', 'Photorealistic bright modern dental clinic reception, light wood and warm white walls, green plants, a clean front desk, soft morning daylight through large windows, calm premium healthcare feel, no people facing the camera, no text, no logos, 1200x800'),
    slot('value', 'Value section', 'A board-certified prosthodontist in a white coat talking with a patient in a modern treatment room, both relaxed, dental chair and equipment softly out of focus behind them', '1200x800, 3:2 landscape', 'Prosthodontist talking with a patient in a treatment room', 'Photorealistic board-certified prosthodontist in a white coat talking with a relaxed patient in a bright modern dental treatment room, dental chair softly out of focus, warm daylight, calm premium healthcare feel, no text, no logos, 1200x800'),
    slot('features', 'Features / Services section', 'Close-up of modern dental implant tools and a digital 3D jaw scan on a screen in a bright lab, shallow depth of field, clean and clinical without feeling cold', '1200x800, 3:2 landscape', 'Dental implant tools and a digital jaw scan in a bright lab', 'Photorealistic close-up of modern dental implant instruments beside a monitor showing a digital 3D jaw scan, bright clean lab, shallow depth of field, premium clinical feel, no text, no logos, 1200x800'),
    slot('proof', 'Proof section', 'A smiling patient shaking hands with the dentist after a consultation, bright clinic, natural light, genuine and relaxed, no before/after teeth close-up', '1200x800, 3:2 landscape', 'Smiling patient shaking hands with the dentist after a consultation', 'Photorealistic smiling patient shaking hands with a dentist after a consultation in a bright modern clinic, natural light, genuine relaxed moment, no before/after teeth close-up, no text, no logos, 1200x800'),
    slot('cta', 'CTA / Footer photo band', 'Exterior of a small family-owned dental practice in the daytime, welcoming entrance, soft daylight, clean signage-free facade', '1200x675, 16:9 landscape', 'Family-owned dental practice exterior in daylight', 'Photorealistic exterior of a small welcoming family-owned dental practice in daytime, soft daylight, clean facade, no readable signage, no text, no logos, 1200x675'),
  ].join('\n');
  const genericSlots = [
    slot('hero', 'Hero', `The ${name} workspace or product in use, bright daylight, clean and premium, no text in the image`, '1200x800, 3:2 landscape', `${name} in use`, `Photorealistic ${name} workspace in bright daylight, clean premium feel, no text, no logos, 1200x800`),
    slot('value', 'Value section', `One person using the ${name} service, relaxed and natural, bright setting`, '1200x800, 3:2 landscape', `A person using the ${name} service`, `Photorealistic person using the ${name} service in a bright natural setting, relaxed and genuine, no text, no logos, 1200x800`),
    slot('features', 'Features section', `Close-up detail of the ${name} work or tools, shallow depth of field, clean and premium`, '1200x800, 3:2 landscape', `Close-up detail of the ${name} work`, `Photorealistic close-up detail of ${name} work, shallow depth of field, clean premium feel, no text, no logos, 1200x800`),
    slot('proof', 'Proof section', `A happy customer talking with the ${name} team after the work is done, bright and natural`, '1200x800, 3:2 landscape', `Happy customer with the ${name} team`, `Photorealistic happy customer talking with the ${name} team after the work is done, bright natural light, genuine moment, no text, no logos, 1200x800`),
    slot('cta', 'CTA / Footer photo band', `The ${name} premises or team at work in daylight, welcoming and clean`, '1200x675, 16:9 landscape', `${name} premises in daylight`, `Photorealistic ${name} premises in daylight, welcoming and clean, no readable signage, no text, no logos, 1200x675`),
  ].join('\n');
  const contentMap = isDental ? `## Content map — fill the placeholders from these real facts (RM Dental Studio)

These are the only facts the page may state. They come from the live demo site (rm-dental-demo-site.pages.dev). Fill each placeholder with the matching fact below; do not invent a number, a testimonial or a client name (V2-142), and do not use the $25,000 All-on-4 estimate — the clinic lists no All-on-4 price, only the free consultation below.

- Business: RM Dental Studio, Richmond, VA. Phone (804) 555-0147. Book Online is the one action.
- Headline (given): "We Create Beautiful Natural Long Lasting Smiles". Subhead (given): "Transform your smile in just one day. Board-certified prosthodontist in Richmond, VA."
- Doctor: Dr. Ryan Mitchell, DDS, MS, CDT, FACP — Board-Certified Prosthodontist, full-arch and implant specialist.
- Services (5, in this order): 1. All on 4 Treatment — full-arch implants, new teeth the same day. 2. Snap-in Dentures — removable dentures secured on 2 to 4 implants. 3. Full Mouth Rehabilitation — restores all upper and lower teeth. 4. Single Implants — one titanium post and a custom crown. 5. Implant Bridges — a bridge anchored to implants for several missing teeth in a row.
- Proof / value: family-owned practice, personalised care, all under one roof (in-house digital lab), flexible financing through trusted lenders.
- Free offer: complimentary dental implant consultation, a $397 value, for qualified implant candidates.
- FAQs (fill from the live site, in its own words): insurance (out-of-network, documentation for claims), free consultation eligibility, financing (no in-house financing, trusted lenders, quick pre-approval), conscious IV sedation, why choose the practice, same-day smile, candidacy, emergencies, first visit (forms, CBCT scan, coordinator, treatment plan).
- Lenders: Proceed Finance, Care Credit, Happen Bank, Cherry Technologies.
- Testimonials: the live site names no patient quote — leave the proof slot as an image + a real result only when the owner supplies one. Never invent a quote.
` : `## Content map — fill the placeholders from the business's real facts

- Fill every [bracketed] placeholder with the business's own words, taken from its live site or brief. Do not invent a number, a testimonial or a client name (V2-142).
- Features: three real things the business does, one plain sentence each.
- Proof: one named result from a real client, supplied by the owner. No result supplied means no result on the page.
- Booking: the business's real timezone, real services and real phone number.
`;
  // §41, --copy: when the brief supplied its own words, the
  // wireframe says so — the collaborating agent fills only the
  // brackets that remain (pattern sections the copy file does not
  // cover), never re-invents the supplied copy.
  const copyNote = opts.copyFile ? `## Copy supplied — --copy ${opts.copyFile}\n\nThe value, features, proof, hero proof, CTA heading, city and timezone already carry the supplied words in the HTML. Fill only the brackets that remain, from the business's own words — never re-invent the supplied copy.\n` : '';
  return `# Wireframe — ${name} (v2 generate, §39)

Generated by V2 from the "${entry.id}" vibe-map entry (theme: ${entry.source.slug || entry.source.kind}). This file is the design. The HTML beside it is the build of this design — read this file first, then fill it, then re-run \`v2 generate\` with --assets.

${redesignSection}
## 1. Sitemap — pages/sections + what each does

| # | Section | id | What goes there |
|---|---------|----|-----------------|
| 1 | Header / nav | #site-nav | Brand "${name}", nav links What you get / Results / Book (each with an inline SVG icon), Book Online action |
| 2 | Hero | hero | Headline, one subhead sentence, one Book Online action, one real result line (supplied, never invented) |
| 3 | Landing signature | — | ${landing} — the recorded landing pattern, applied in the theme's tokens |
| 4 | Value | — | One plain sentence: what the business does, and who it is for |
| 5 | Features | #features | Three features, one plain sentence each |
| 6 | Proof | #proof | One named result from a real client (owner-supplied only) |
| 7 | Booking | #book | Name, phone, service, date, time; confirmation + cancel/reschedule note; timezone line |
| 8 | CTA | #cta | One line, one Book Online button |
| 9 | Footer | — | ${footer} footer, sitemap links, business name and city |

## 2. Structure — layout, grid, hierarchy

- One container, max 1120px, centred; sections padded 80px vertical (56px on mobile).
- Split hero: copy left, photo right, 2 columns with a 48px gap (1 column under 720px). Features: 3-column grid, 24px gap (1 column on mobile).
- One column gap below the hero; one radius per nesting level; nav is the "${nav}" variant, hero is the "${hero}" variant.
- No section is a phone mockup unless the business has an app (--app, V2-1189).

## 3. Colour — palette from the theme/combo, exact values

- Dominant 60%: ${palette.dominant.name} ${palette.dominant.hex}
- Secondary 30%: ${palette.secondary.name} ${palette.secondary.hex}
- Accent 10%: ${palette.accent.name} ${palette.accent.hex}
- Accent is used only for the call-to-action fill and key numbers, never for body text. No red or amber for a missed or late state (grey instead, V2-1124).

## 4. Typography — fonts, scale, hierarchy

- Display: ${display}. Body: ${body}. Data / labels: ${mono}.
- Hero headline: display 700, clamp(2.6rem, 6vw, 4.5rem), line-height 1.05, sentence case.
- Body 16px or more, line-height 1.6. No eyebrow label, no tracked capitals, no single italic word inside a heading.

## 5. Animation — entrance, scroll, state changes per ux-motion

- One load entrance: hero reveals once, 350ms on cubic-bezier(0.22, 1, 0.36, 1). Below-fold sections reveal once on scroll. A 3000ms failsafe reveals everything even if IntersectionObserver never fires (V2-1192).
- Lenis smooth scroll. Buttons press to scale(0.97) over 120ms. Nav links underline in accent on hover (V2-129). Reduced motion turns all of it off and shows the content at rest.
- Agent step (not code): judge the motion by eye against the ux-motion plan — one entrance per container, no settle below the fold, state changes answer an action. If a move feels like motion for its own sake, remove it and re-run the final check.

## 6. Balance pass — spacing, rhythm, contrast

- 4px spacing scale throughout. CTA button text contrast is checked at build time (needs 4.5:1). Every tap target is at least 24px, primary buttons 44px (V2-954). Content is visible with JS off.
- Agent step (not code): do the balance pass by eye in a real browser at 1280px and 375px — check the rhythm between sections, that no section is heavier than its content earns, and that contrast holds on the real photo, not just on the tokens. Fix spacing in the tokens, never with a one-off literal.

## 7. Final check — every item verified (first-impressions gate + v2 check + deep-scan + real-browser scroll-through)

- \`v2 check\` on the HTML (must pass), first-impressions gate 6/6, \`v2 deep\` in real Chromium (hover probe, 375px mobile, tap targets), real-browser scroll-through. No duplicate id (V2-1188). Hero image local to the output dir (V2-1190). This wireframe file exists beside the HTML (V2-1191).
- Slop re-check loop (V2-1194): after this build, \`v2 check\` and the first-impressions gate already ran inside generate and must pass. Then run \`v2 deep\` in real Chromium. Any FAIL is fixed in the generator or the content — never waived silently — and the whole loop runs again (generate, check, gate, deep) until it passes. Anything that still looks like AI slop to a human eye is removed even if no rule fires, and the removal is recorded here.
- Agent step (not code): the real-browser scroll-through — scroll every section top to bottom, check each landing lands on the right section, and confirm the hero headline is visible at first paint, not blank.

## Patterns applied and gaps

- Landing: ${landing}
- Hero: ${hero}
- Navigation: ${nav}
- Footer: ${footer}
- CTA: ${cta}

Gaps (filled by vibe defaults):
${gapLines}

## Image slots — what image goes where

${isDental ? dentalSlots : genericSlots}

## --assets example — feed the generated images back in

\`\`\`json
{
  "hero": "path/to/hero.jpg",
  "sections": {
    "value": "path/to/value.jpg",
    "features": "path/to/features.jpg",
    "proof": "path/to/proof.jpg",
    "cta": "path/to/cta.jpg"
  }
}
\`\`\`

Paths are relative to the assets file. Run: \`node scripts/v2.mjs generate <vibe> --name "${name}" --headline "..." --subhead "..." --cta "Book Online" --booking --assets <assets.json> --out <file.html>\`. A missing file stops the build naming it — never a silent empty slot.

${contentMap}
${copyNote}`;
}

function buildDashboard(entry, opts, data, theme, assets) {
  const leads = data.leads;
  const m = data.metrics;
  const f = m.funnel;
  const total = m.total;
  const booked = m.booked;
  const showed = m.showed;
  const showRate = booked > 0 ? Math.round((showed / booked) * 100) : 0;
  const consultValue = booked * opts.consultValue;
  const consultFmt = `$${consultValue.toLocaleString('en-US')}`;
  const funnelSteps = [
    ['Form submits', f.submits], ['Valid leads', f.valid], ['Booking sent', f.bookingSent],
    ['Booked consult', f.booked], ['Showed up', f.showed], ['Treatment start', f.treatment],
  ];
  const name = escapeHtml(opts.name);
  const headline = escapeHtml(opts.headline);
  const subhead = escapeHtml(opts.subhead);
  const serviceRows = Object.entries(m.serviceDist).sort((a, b) => b[1] - a[1]);
  const seedCount = leads.filter((l) => l.source === 'demo_seed').length;
  const formCount = leads.length - seedCount;
  const bookedSet = new Set(['booked', 'showed', 'treatment_started']);
  const highBooked = leads.filter((l) => bookedSet.has(l.status) && l.priority === 'high').length;
  const ranked = [...leads].sort((a, b) => b.score - a.score);
  const rankOf = {};
  ranked.forEach((l, i) => { rankOf[l.leadId] = i + 1; });
  const auditRows = [...leads].sort((a, b) => new Date(b.capturedAt) - new Date(a.capturedAt)).slice(0, 5);
  /* Donut arcs: circumference for r=80 is 502.7. Each arc's length and
   * start offset go in CSS vars; the CSS animates stroke-dasharray from
   * 0, so the ring draws itself when the card enters view. */
  const CIRC = 502.7;
  let acc = 0;
  const arcs = [['High', m.priorityDist.high, 'arc-high'], ['Medium', m.priorityDist.medium, 'arc-med'], ['Low', m.priorityDist.low, 'arc-low']].map(([label, value, cls]) => {
    const len = total > 0 ? (value / total) * CIRC : 0;
    const arc = { label, value, cls, len: len.toFixed(1), start: acc.toFixed(1), pct: total > 0 ? Math.round((value / total) * 100) : 0 };
    acc += len;
    return arc;
  });
  const donutSvg = `<svg class="donut" viewBox="0 0 200 200" role="img" aria-label="Lead priority donut: high ${m.priorityDist.high}, medium ${m.priorityDist.medium}, low ${m.priorityDist.low}"><g transform="rotate(-90 100 100)"><circle cx="100" cy="100" r="80" class="donut-track" />${arcs.map((a) => `<circle cx="100" cy="100" r="80" class="donut-arc ${a.cls}" style="--len: ${a.len}; --start: ${a.start};" />`).join('')}</g><text x="100" y="98" text-anchor="middle" class="donut-total">${total}</text><text x="100" y="120" text-anchor="middle" class="donut-total-label">leads</text></svg>`;
  const donutList = arcs.map((a) => `<li><span class="swatch ${a.cls}"></span>${a.label}: <b>${a.value}</b>, ${a.pct}%</li>`).join('\n          ');
  /* Service bars: hand-built SVG, values in the markup (no legend to
   * duplicate them — the labels and numbers ARE the chart). Bar width
   * is proportional to the biggest service; scaleX draws it on view. */
  const maxService = Math.max(...serviceRows.map(([, n]) => n), 1);
  const barsSvg = `<svg class="bars" viewBox="0 0 360 ${serviceRows.length * 34}" role="img" aria-label="Service interest bars: ${serviceRows.map(([s, n]) => s + ' ' + n).join(', ')}">${serviceRows.map(([s, n], i) => {
    const w = Math.round((n / maxService) * 280);
    const y = i * 34;
    return `<g class="bar-row" style="--i: ${i}"><text x="0" y="${y + 13}" class="bar-label">${escapeHtml(s)}</text><text x="352" y="${y + 13}" text-anchor="end" class="bar-value">${n}</text><rect x="0" y="${y + 20}" width="${w}" height="12" rx="6" class="bar-rect" /></g>`;
  }).join('')}</svg>`;
  const funnelHtml = funnelSteps.map(([label, value], i) => {
    const pct = total > 0 ? Math.round((value / total) * 100) : 0;
    return `<div class="funnel-band" style="--i: ${i}"><span class="funnel-num">${i + 1}</span><span class="funnel-label">${label}</span><span class="funnel-track"><span class="funnel-fill fill-${i}" style="width:${pct}%"></span></span><span class="funnel-value">${value}</span><span class="funnel-rate">${pct}% of submits</span></div>`;
  }).join('\n        ');
  const leadRows = leads.map((lead) => {
    const captured = fmtDate(lead.capturedAt);
    const journey = (JOURNEY_STEPS[lead.status] || ['form']).join(' to ');
    const priIcon = lead.priority === 'high'
      ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>'
      : lead.priority === 'medium'
        ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>'
        : '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10l6 6 6-6"/></svg>';
    return `<tr><td><span class="patient-name">${escapeHtml(lead.name)}</span><span class="lead-id mono" title="${escapeHtml(lead.leadId)}">${escapeHtml(lead.leadId)}</span></td><td><span class="contact-phone">${escapeHtml(fmtPhone(lead.phone))}</span><span class="contact-email">${escapeHtml(lead.email)}</span></td><td>${escapeHtml(lead.service)}</td><td>${escapeHtml(lead.timeline)}</td><td class="mono">${lead.score}</td><td><span class="pill pri-${lead.priority}">${priIcon}${lead.priority}</span></td><td><span class="pill st-${lead.status}">${statusLabel(lead.status)}</span></td><td class="actions"><a class="btn btn-small" href="${escapeHtml(lead.bookingUrl)}" target="_blank" rel="noopener">Book</a><button type="button" class="btn btn-small btn-ghost" aria-expanded="false" data-lead="${escapeHtml(lead.leadId)}">View</button></td></tr>
<tr class="detail-row"><td colspan="8"><div class="detail-inner"><div><p>CRM ${escapeHtml(lead.crmId)}. Source: ${escapeHtml(sourceLabel(lead.source))}. Captured ${captured}.</p><p>Score ${lead.score}, ${ordinal(rankOf[lead.leadId])} of ${leads.length} in this snapshot.</p><p>Journey so far: ${journey}.</p><p>Next: ${NEXT_STEP[lead.status] || 'Follow up.'} Booking opens the Jarvis scheduling page.</p></div></div></td></tr>`;
  }).join('\n');
  const auditHtml = auditRows.map((lead) => `<li><span class="mono">${fmtDate(lead.capturedAt)}</span> ${escapeHtml(lead.name)} came in from ${escapeHtml(sourceLabel(lead.source))} (${statusLabel(lead.status)}).</li>`).join('\n          ');
  const svgOpen = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  const ICONS = {
    overview: `${svgOpen}<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>`,
    funnel: `${svgOpen}<path d="M4 5h16L13.5 12.5V18L10.5 20v-7.5L4 5z"/></svg>`,
    leads: `${svgOpen}<circle cx="12" cy="8" r="3.5"/><path d="M5.5 19.5c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/></svg>`,
    workflows: `${svgOpen}<path d="M20.5 4v4.5H16"/><path d="M19.8 12.5a7.8 7.8 0 1 1-2.2-5.6"/></svg>`,
    settings: `${svgOpen}<circle cx="12" cy="12" r="3.2"/><path d="M18.2 12h2.6M16.4 7.6l1.8-1.8M12 5.8V3.2M7.6 7.6L5.8 5.8M5.8 12H3.2M7.6 16.4l-1.8 1.8M12 18.2v2.6M16.4 16.4l1.8 1.8"/></svg>`,
  };
  /* The theme's :root block, verbatim, with only two additions merged
   * into it (C15: the generator used to emit a second :root block):
   * --font-mono (the theme calls it --font-outlier) and --shadow-header
   * (the scrolled-header shadow, tokenized — the old rgba(12,28,22,0.16)
   * literal was a FAIL 48). */
  const mergedTokens = theme.css.replace(/\}\s*$/, `  --font-mono: '${(parseFont(entry.fonts.mono) || { family: 'DM Mono' }).family}', ui-monospace, monospace;\n${opts.reference && opts.reference.ref && opts.reference.ref.fonts ? `  --font-display: '${parseFont(entry.fonts.display).family}', sans-serif;\n  --font-body: '${parseFont(entry.fonts.body).family}', sans-serif;\n` : ''}  --shadow-header: 0 6px 16px oklch(21% 0.025 170 / 0.16);
  /* Shared layout system (2026-11-29 fix pass): one spacing scale, one
     pair ratio, one text measure — the values below are the system, and
     the rules under them use the tokens, never the literals. --space-stack
     is derived (hero + KPI padding-block), never set directly. --col-pair
     is the 12-col split 7/12 + 5/12. --bp-md/--bp-sm are the single source
     for the breakpoints (media queries cannot consume var(), so the
     literals in @media stay and must match these). --header-h drives
     scroll-margin/scroll-padding via calc(var(--header-h) + 24px). */
  --wrap-max: 1200px;
  --gutter: 24px;
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 20px; --space-6: 24px;
  --space-section: 40px;
  --space-stack: 80px;
  --gap-grid: 20px;
  --gap-pair: 20px;
  --gap-in: 16px;
  --card-pad: 24px;
  --measure: 680px;
  --col-pair: 7fr 5fr;
  --bp-md: 900px;
  --bp-sm: 640px;
  --header-h: 64px;
}`);
  const fontCss = assets.fontCss || '';
  const fontLink = assets.fontCss ? '' : `<link href="${fontsUrl(parseFont(entry.fonts.display), parseFont(entry.fonts.body), parseFont(entry.fonts.mono))}" rel="stylesheet">`;
  const lenisScript = assets.lenis ? '<script src="assets/lenis.min.js"></script>' : '';
  const ogImage = assets.og ? (opts.siteUrl ? `\n<meta property="og:image" content="${opts.siteUrl}/assets/og.jpg">` : '\n<meta property="og:image" content="assets/og.jpg">') : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js');document.documentElement.classList.add('js-loading');</script>
<title>${name} - ${headline}</title>
<meta name="description" content="${subhead}">
<meta property="og:title" content="${name} - ${headline}">${ogImage}
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
${fontLink}
<style>
/* Generated by V2 (v2 generate --dashboard) from the "${entry.id}" vibe-map entry
   (theme: ${entry.source.slug ?? entry.source.kind}).
   Palette 60-30-10: ${entry.palette.dominant.name} ${entry.palette.dominant.hex} / ${entry.palette.secondary.name} ${entry.palette.secondary.hex} / ${entry.palette.accent.name} ${entry.palette.accent.hex}. OKLCH tokens below are the theme's own, verbatim from themes/${entry.source.slug}/${entry.source.slug}.md.${opts.reference ? `\n   ${opts.reference.line}` : ''}
   Data: baked demo snapshot from ${fmtShortDate(data.generatedAt)}, ALSO shipped as assets/data.json. The page fetches that file at runtime and re-renders from it (skeleton placeholders while it loads); the baked HTML is the no-JS fallback and the fetch-failure fallback. The pipeline field was stripped before embedding and is never shown. Fonts vendored locally${assets.fontCss ? '' : ' - font download failed, Google Fonts link used instead'}; charts are hand-built SVG from dose tokens (no chart library — C11 option b).
   Motion: one load entrance (hero lines + KPI cards, 350ms cascade, 40ms stagger steps) and nothing else that fades — below-fold motion is the content itself (funnel fills draw when the funnel crosses the viewport centre, charts draw at threshold 0.5, numbers count up, detail rows open); Lenis smooth scroll${assets.lenis ? ' (vendored 1.3.29, MIT)' : ' — not available, native smooth scroll instead'}; reduced motion turns it all off. First-impressions gate: 6/6 (see scripts/first-impressions-gate.mjs).
   Design workflow (Avinash, 2026-11-29): sitemap → structure → colour → typography → animation → balance → final check. ${assets.workflowNote} */
${fontCss}
${mergedTokens}
* { box-sizing: border-box; }
html, body { overflow-x: clip; }
html { scroll-padding-top: calc(var(--header-h) + 24px); }
body { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: 16px; line-height: 1.6; }
a { color: var(--color-accent-deep); }
::selection { background: var(--color-accent-soft); color: var(--color-ink); }
html { scrollbar-color: var(--color-accent) var(--color-paper); }
a:hover { text-decoration-thickness: 2px; }
:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.skip-link { position: absolute; left: 16px; top: 12px; z-index: 50; background: var(--color-accent); color: var(--color-accent-ink); padding: var(--space-3) var(--space-4); border-radius: var(--radius-input); font-weight: 700; text-decoration: none; transform: translateY(-64px); transition: transform 200ms ease-out; }
.skip-link:focus { transform: translateY(0); }
/* Motion plan (V2-161 reworded 2026-11-29: at most ONE entrance on the
   page — the load moment. A heading that fades is still a section
   fading, so below-fold sections get NO container entrance at all.
   Their motion, if any, is the content itself moving: a funnel fill
   growing, a chart drawing, a number counting, a state changing.
   The load entrance — hero lines + KPI cards, one cascade — is the
   single authored moment. Content is visible by default, the hidden
   state exists only under html.js, and a 3000ms global failsafe
   reveals the load entrance. Durations: entrance 350ms, routine 200ms
   (V2-165/V2-962); one curve, cubic-bezier(0.22, 1, 0.36, 1) (V2-163);
   stagger 40ms steps (0/40/80/120, V2-957 — the stagger window is
   120ms, inside the ~300ms cap); transform + opacity only (V2-160). */
html.no-lenis { scroll-behavior: smooth; }
section[id] { scroll-margin-top: calc(var(--header-h) + 24px); }
html.js .reveal { opacity: 0; transform: translateY(12px); transition: opacity 350ms cubic-bezier(0.22, 1, 0.36, 1), transform 350ms cubic-bezier(0.22, 1, 0.36, 1); transition-delay: var(--d, 0ms); }
html.js .reveal.in { opacity: 1; transform: none; }
html.js .funnel-fill { transform: scaleX(0); }
#funnel.in .funnel-fill { transform: scaleX(1); }
.wrap { max-width: var(--wrap-max); margin: 0 auto; padding: 0 var(--gutter); }
.mono { font-family: var(--font-mono); }
/* Skeleton (V2-718/719): placeholders matching the content shapes,
   shown while assets/data.json genuinely loads. They live in the HTML
   beside the baked content: visible only under html.js-loading (the
   head script adds it before first paint), hidden otherwise — so no-JS
   never sees a skeleton, and JS never shows a blank first paint. The
   shimmer is opacity only, 1.2s. */
.skeleton { display: none; }
html.js-loading .skeleton { display: block; }
html.js-loading .baked { display: none !important; }
html.js-loading tbody tr:not(.sk-row):not(.empty-row) { display: none; }
.sk-row { display: none; }
html.js-loading .sk-row { display: table-row; }
.sk-line { display: block; height: 12px; background: var(--color-paper-3); border-radius: 6px; margin-bottom: var(--space-3); animation: skpulse 1.2s ease-in-out infinite alternate; }
.sk-line.sk-big { height: 36px; }
.sk-line.sk-w40 { width: 40%; }
.sk-line.sk-w70 { width: 70%; }
.sk-band { height: 56px; background: var(--color-paper-3); border-radius: var(--radius-card); margin-bottom: var(--space-3); animation: skpulse 1.2s ease-in-out infinite alternate; }
.sk-chart { height: 220px; background: var(--color-paper-3); border-radius: var(--radius-card); animation: skpulse 1.2s ease-in-out infinite alternate; }
@keyframes skpulse { from { opacity: 0.55; } to { opacity: 1; } }
header.site { position: sticky; top: 0; z-index: 30; background: var(--color-ink); color: var(--color-accent-ink); transition: box-shadow 200ms ease-out; }
header.site.scrolled { box-shadow: var(--shadow-header); }
header.site .wrap { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: var(--space-6); min-height: var(--header-h); }
.brand { display: inline-flex; align-items: center; gap: var(--space-3); text-decoration: none; color: var(--color-accent-ink); }
.brand-mark { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; background: var(--color-accent-deep); color: var(--color-accent-ink); font-family: var(--font-display); font-weight: 700; font-size: 16px; line-height: 1; flex: none; }
.brand-text { display: flex; flex-direction: column; line-height: 1.2; }
.brand-name { font-family: var(--font-display); font-weight: 700; font-size: 18px; letter-spacing: -0.02em; white-space: nowrap; }
.brand-sub { font-size: 12px; color: color-mix(in oklch, var(--color-accent-ink) 70%, transparent); white-space: nowrap; }
.nav-actions { display: flex; align-items: center; gap: var(--space-2); }
.nav-status { font-size: 13px; color: color-mix(in oklch, var(--color-accent-ink) 70%, transparent); margin: 0; white-space: nowrap; }
.progress { height: 3px; background: transparent; }
.progress span { display: block; height: 100%; background: var(--color-accent); transform: scaleX(0); transform-origin: left center; }
nav.main { display: flex; gap: var(--space-2); margin-left: auto; overflow-x: auto; scrollbar-width: none; }
nav.main::-webkit-scrollbar { display: none; }
nav.main a { position: relative; color: var(--color-accent-ink); text-decoration: none; padding: var(--space-3) var(--space-4); border-radius: var(--radius-pill); font-size: 15px; font-weight: 500; white-space: nowrap; display: inline-flex; align-items: center; gap: var(--space-2); transition: background-color 200ms ease-out; }
nav.main a svg { width: 16px; height: 16px; flex: none; }
nav.main a.active { background: color-mix(in oklch, var(--color-accent) 14%, transparent); color: var(--color-accent-ink); font-weight: 700; }
nav.main a.active::after { content: ''; position: absolute; left: 50%; bottom: 4px; transform: translateX(-50%); width: 16px; height: 2px; border-radius: 2px; background: var(--color-accent); }
nav.main a:hover { background: color-mix(in oklch, var(--color-accent) 8%, transparent); }
.btn { display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 var(--space-6); border-radius: var(--radius-input); border: 1px solid var(--color-rule); background: var(--color-accent); color: var(--color-accent-ink); font-family: var(--font-body); font-size: 16px; font-weight: 700; text-decoration: none; cursor: pointer; box-shadow: var(--shadow-card); transition: transform 120ms ease-out, box-shadow 0.15s ease-out; }
/* V2-1130: hover lift gated behind the hover media query — on touch
   devices :hover sticks after a tap, so the lift would stick too. */
@media (hover: hover) and (pointer: fine) { .btn:hover { transform: translateY(-2px); box-shadow: var(--shadow-lift); } }
.btn:active { transform: scaleX(1.1) scaleY(0.9); }
.btn-ghost { background: transparent; color: var(--color-ink); box-shadow: none; }
.btn-small { min-height: 44px; padding: 0 var(--space-4); font-size: 15px; }
.btn .icon-check { display: none; }
.btn.done .icon-check { display: inline-block; }
.btn.done .icon-refresh { display: none; }
.btn .icon-check path { stroke-dasharray: 24; stroke-dashoffset: 24; transition: stroke-dashoffset 300ms ease-out; }
.btn.done .icon-check path { stroke-dashoffset: 0; }
.hero { position: relative; overflow: clip; padding: var(--space-section) 0; }
.hero .wrap { position: relative; z-index: 1; }
/* No window-light pane (C3, verified 2026-11-29): dose's --light differs
   from the paper by ~1.8% lightness, so a faithful drift is invisible at
   any opacity or blur — verified mid-crossing in real Chromium (the pane
   crossed x=637-974 with no distinguishable band). A visible version
   would need a colour the theme does not declare, so the decoration is
   removed instead of faked. The hero keeps its entrance cascade. */
.hero h1 { font-family: var(--font-display); font-weight: 700; text-wrap: balance; font-size: clamp(40px, 5vw, 60px); line-height: 1.02; letter-spacing: var(--tracking-display); margin: 0 0 var(--space-4); overflow-wrap: break-word; }
.hero .lede { font-size: 18px; line-height: 1.5; max-width: var(--measure); margin: 0 0 var(--space-3); }
.hero .meta { font-size: 15px; color: var(--color-ink-2); margin: 0 0 var(--space-2); }
.hero .demo-note { font-size: 15px; color: var(--color-muted); margin: 0; }
section.kpis { padding: var(--space-section) 0; }
.kpi-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--gap-grid); padding: 0; }
.kpi { background: var(--color-accent-ink); border: 1px solid var(--color-rule); border-radius: var(--radius-card); padding: var(--card-pad); box-shadow: var(--shadow-card); transition: box-shadow 0.2s ease-out; }
.kpi:hover { box-shadow: var(--shadow-lift); }
.kpi .kpi-label { font-size: 15px; color: var(--color-ink-2); margin: 0 0 var(--space-2); }
.kpi .kpi-value { font-family: var(--font-display); font-weight: 700; font-size: 44px; line-height: 1.05; margin: 0 0 var(--space-2); overflow-wrap: break-word; }
.kpi .kpi-note { font-size: 15px; color: var(--color-muted); margin: 0; }
html.js .kpi > * { opacity: 0; transform: translateY(6px); transition: opacity 250ms ease-out, transform 250ms cubic-bezier(0.22, 1, 0.36, 1); }
html.js .kpi > *:nth-child(1) { transition-delay: 0ms; }
html.js .kpi > *:nth-child(2) { transition-delay: 40ms; }
html.js .kpi > *:nth-child(3) { transition-delay: 80ms; }
html.js .kpi.in > * { opacity: 1; transform: none; }
section.block { padding: var(--space-section) 0; }
section.block h2 { font-family: var(--font-display); font-weight: 700; text-wrap: balance; font-size: 32px; line-height: 1.1; letter-spacing: var(--tracking-display); margin: 0 0 var(--space-3); overflow-wrap: break-word; }
section.block h3 { font-family: var(--font-display); font-weight: 700; font-size: 22px; line-height: 1.15; margin: 0 0 var(--space-3); }
section.block .intro { font-size: 17px; max-width: var(--measure); margin: 0 0 var(--space-6); }
.load-error { background: var(--color-paper-3); border: 1px solid var(--color-rule); border-radius: var(--radius-card); padding: var(--space-3) var(--space-4); margin: var(--space-4) 0 0; font-size: 15px; }
.funnel-charts { display: grid; grid-template-columns: var(--col-pair); gap: var(--gap-pair); align-items: stretch; }
.funnel-col { display: flex; flex-direction: column; }
/* The funnel is ONE sequence, not six boxes (W2): one panel, one border,
   one radius, one background; the six steps are rows joined by a hairline,
   flex-1 so the column stretches to the charts column's height. */
.funnel-panel { flex: 1; display: flex; flex-direction: column; background: var(--color-accent-ink); border: 1px solid var(--color-rule); border-radius: var(--radius-card); padding: var(--space-2) var(--card-pad); box-shadow: var(--shadow-card); }
.funnel-band { display: grid; grid-template-columns: 40px minmax(0, 1.2fr) minmax(0, 2fr) 56px 120px; align-items: center; gap: var(--gap-in); flex: 1; padding: var(--space-4) 0; border-top: 1px solid var(--color-rule); }
.funnel-band:first-child { border-top: 0; }
.funnel-num { font-family: var(--font-display); font-weight: 700; font-size: 28px; line-height: 1; font-variant-numeric: tabular-nums; }
.funnel-label { font-size: 17px; font-weight: 700; }
.funnel-track { height: 12px; border-radius: var(--radius-pill); background: var(--color-paper-3); border: 1px solid var(--color-rule); overflow: clip; }
.funnel-fill { display: block; height: 100%; border-radius: var(--radius-pill); transform-origin: left center; transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1); transition-delay: calc(var(--i, 0) * 40ms); }
/* One sequence, one hue (C2): the six fills are a single green draining
   from full strength to a whisper, mixed toward the paper in CSS —
   no second hue, no rainbow. The fill length is the value; the shade
   is the step. Bands 1 and 2 share the length (both 13) and differ by
   shade, number and label (V7). */
.fill-0 { background: var(--color-accent); }
.fill-1 { background: color-mix(in oklch, var(--color-accent) 82%, var(--color-paper)); }
.fill-2 { background: color-mix(in oklch, var(--color-accent) 64%, var(--color-paper)); }
.fill-3 { background: color-mix(in oklch, var(--color-accent) 46%, var(--color-paper)); }
.fill-4 { background: color-mix(in oklch, var(--color-accent) 30%, var(--color-paper)); }
.fill-5 { background: color-mix(in oklch, var(--color-accent) 16%, var(--color-paper)); }
.funnel-value { font-family: var(--font-mono); font-size: 20px; text-align: right; font-variant-numeric: tabular-nums; }
.funnel-rate { font-size: 14px; color: var(--color-ink-2); text-align: right; }
.charts-col { display: grid; gap: var(--gap-grid); grid-template-rows: 1fr 1fr; }
.chart-card { background: var(--color-accent-ink); border: 1px solid var(--color-rule); border-radius: var(--radius-card); padding: var(--card-pad); box-shadow: var(--shadow-card); display: flex; flex-direction: column; }
#priority-chart.baked, #service-chart.baked { flex: 1; display: flex; align-items: center; justify-content: center; }
.donut { width: 200px; height: 200px; display: block; margin: 0 auto; }
.donut-track { fill: none; stroke: var(--color-paper-3); stroke-width: 22; }
.donut-arc { fill: none; stroke-width: 22; stroke-dasharray: var(--len) 502.7; stroke-dashoffset: calc(var(--start) * -1); transition: stroke-dasharray 400ms cubic-bezier(0.22, 1, 0.36, 1); }
html.js .chart-card:not(.drawn) .donut-arc { stroke-dasharray: 0 502.7; }
.arc-high { stroke: var(--color-accent); }
.arc-med { stroke: color-mix(in oklch, var(--color-accent) 55%, var(--color-paper)); }
.arc-low { stroke: var(--color-muted); }
.donut-total { font-family: var(--font-display); font-size: 34px; font-weight: 700; fill: var(--color-ink); }
.donut-total-label { font-size: 13px; fill: var(--color-muted); }
.chart-values { list-style: none; margin: var(--space-4) 0 0; padding: 0; font-size: 15px; }
.chart-values li { padding: var(--space-1) 0; border-top: 1px solid var(--color-rule); }
.swatch { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: var(--space-2); }
.sw-high { background: var(--color-accent); }
.sw-med { background: color-mix(in oklch, var(--color-accent) 55%, var(--color-paper)); }
.sw-low { background: var(--color-muted); }
.bars { width: 100%; height: auto; display: block; }
.bar-label { font-family: var(--font-body); font-size: 13px; fill: var(--color-ink); }
.bar-value { font-family: var(--font-mono); font-size: 13px; fill: var(--color-ink); }
.bar-rect { fill: var(--color-accent); transform: scaleX(1); transform-origin: left center; transform-box: fill-box; transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1); transition-delay: calc(var(--i, 0) * 30ms); }
html.js .chart-card:not(.drawn) .bar-rect { transform: scaleX(0); }
.empty { font-size: 15px; color: var(--color-muted); margin: var(--space-3) 0 0; }
.table-scroll { overflow-x: auto; border: 1px solid var(--color-rule); border-radius: var(--radius-card); background: var(--color-accent-ink); }
table { border-collapse: collapse; width: 100%; min-width: 760px; }
th, td { text-align: left; padding: var(--space-3); border-bottom: 1px solid var(--color-rule); vertical-align: top; }
.patient-name { display: block; }
.lead-id { display: block; font-size: 13px; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--color-muted); }
th { font-size: 14px; color: var(--color-ink-2); font-weight: 700; }
td { font-size: 15px; }
tbody tr:last-child td { border-bottom: 0; }
.contact-phone { display: block; }
.contact-email { display: block; font-size: 14px; color: var(--color-muted); }
.pill { display: inline-flex; align-items: center; gap: var(--space-2); padding: var(--space-1) var(--space-3); border-radius: var(--radius-pill); font-size: 14px; white-space: nowrap; }
.pill svg { flex: none; }
.pri-high, .pri-medium, .pri-low { background: transparent; border: 1px solid var(--color-ink); color: var(--color-ink); }
.pri-medium { border-color: var(--color-muted); color: var(--color-ink-2); }
.pri-low { border-color: var(--color-rule); color: var(--color-muted); }
.st-booked, .st-showed { background: var(--color-accent); color: var(--color-accent-ink); }
.st-treatment_started { background: var(--color-ink); color: var(--color-accent-ink); }
.st-new { background: var(--color-accent-soft); color: var(--color-ink); }
.st-contacted { background: var(--color-paper-3); color: var(--color-ink-2); }
.st-no_show { background: transparent; border: 1px solid var(--color-danger); color: var(--color-danger); }
td.actions { white-space: nowrap; }
td.actions .btn { margin-right: var(--space-2); }
tr.detail-row { display: none; }
tr.detail-row.open { display: table-row; }
tr.detail-row td { background: var(--color-paper-2); font-size: 15px; }
.detail-inner { display: grid; grid-template-rows: 0fr; opacity: 0; transform-origin: top center; transition: grid-template-rows 150ms ease-out, opacity 150ms ease-out; }
tr.detail-row.open .detail-inner { grid-template-rows: 1fr; opacity: 1; transition-duration: 250ms; }
.detail-inner > div { overflow: hidden; min-height: 0; }
.detail-inner p { margin: 0 0 var(--space-2); }
.detail-inner p:last-child { margin-bottom: 0; }
.table-hint { display: none; font-size: 14px; color: var(--color-muted); margin: var(--space-3) 0 0; }
.health-grid { display: grid; grid-template-columns: var(--col-pair); gap: var(--gap-pair); align-items: start; }
/* Workflow health is NOT four cards (W2): the four "stats" are not peers
   ("Data feed: Live file" is a status string wearing a number card's
   clothes). One system-status panel: a 3-up stat strip with dividers,
   the data feed as a status line at the foot, sized to its own content.
   The pair aligns by tops and is NEVER stretched: the audit column is
   unboxed, so equal height here would be bottom-alignment bought with
   ~190px of empty space inside the panel (§28) — equal heights are
   never bought with empty space. The audit trail is a TIMELINE (time +
   event on a connected spine), not a card. */
.status-panel { background: var(--color-accent-ink); border: 1px solid var(--color-rule); border-radius: var(--radius-card); padding: var(--card-pad); box-shadow: var(--shadow-card); display: flex; flex-direction: column; }
.status-strip { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gap-in); }
.status-stat { padding: 0 var(--space-4); border-left: 1px solid var(--color-rule); }
.status-stat:first-child { padding-left: 0; border-left: 0; }
.status-stat .kpi-label { font-size: 15px; color: var(--color-ink-2); margin: 0 0 var(--space-2); }
.status-stat .kpi-value { font-family: var(--font-display); font-weight: 700; font-size: 36px; line-height: 1.05; margin: 0 0 var(--space-2); }
.status-stat .kpi-note { font-size: 15px; color: var(--color-muted); margin: 0; }
.status-line { margin: 0; padding-top: var(--space-4); border-top: 1px solid var(--color-rule); font-size: 15px; color: var(--color-muted); }
.status-line strong { color: var(--color-ink); font-weight: 700; }
.audit-wrap { display: flex; flex-direction: column; }
.audit { list-style: none; margin: 0; padding: 0 0 0 var(--space-5); font-size: 15px; position: relative; }
.audit::before { content: ''; position: absolute; left: 5px; top: 12px; bottom: 12px; width: 2px; background: var(--color-rule); }
.audit li { padding: var(--space-3) 0; border-top: 1px solid var(--color-rule); position: relative; }
.audit li:first-child { border-top: 0; padding-top: 0; }
.audit li::before { content: ''; position: absolute; left: -19px; top: 20px; width: 10px; height: 10px; border-radius: 50%; background: var(--color-accent); border: 2px solid var(--color-paper); }
.audit li:first-child::before { top: 8px; }
.audit li.flash::after { content: ''; position: absolute; inset: 0; background: color-mix(in oklch, var(--color-accent) 14%, transparent); animation: audit-flash 200ms ease-out forwards; pointer-events: none; }
@keyframes audit-flash { from { opacity: 1; } to { opacity: 0; } }
.audit .mono { font-size: 13px; color: var(--color-muted); display: block; }
.audit-note { font-size: 14px; color: var(--color-muted); margin: var(--space-3) 0 0; }
.settings-list { font-size: 17px; max-width: var(--measure); }
.settings-list p { margin: 0 0 var(--space-3); }
footer.site { border-top: 1px solid var(--color-rule); padding: var(--space-section) 0; font-size: 15px; color: var(--color-ink-2); }
footer.site p { margin: 0 0 var(--space-2); }
@media (max-width: 900px) {
  html { scroll-padding-top: calc(var(--header-h) + 24px); --header-h: 100px; }
  section[id] { scroll-margin-top: calc(var(--header-h) + 24px); }
  .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .funnel-charts, .health-grid { grid-template-columns: minmax(0, 1fr); }
  .funnel-band { grid-template-columns: 36px minmax(0, 1fr) 48px; grid-template-rows: auto auto auto; }
  .funnel-track { grid-column: 1 / -1; grid-row: 2; }
  .funnel-rate { grid-column: 2; grid-row: 3; text-align: left; }
  /* Mobile header, specified heights: row 1 (brand + actions) 48px,
     row 2 (nav) 44px, row-gap 0, padding-block 8px — 100px + 3px progress. */
  header.site .wrap { grid-template-columns: 1fr auto; grid-template-rows: 48px 44px; row-gap: 0; padding-top: var(--space-2); padding-bottom: var(--space-2); min-height: 0; }
  header.site .brand { grid-column: 1; grid-row: 1; }
  header.site .nav-actions { grid-column: 2; grid-row: 1; }
  .nav-status { display: none; }
  nav.main { grid-column: 1 / -1; grid-row: 2; margin-left: 0; scroll-padding-inline: 16px; -webkit-mask-image: linear-gradient(to right, transparent 0, var(--color-ink) 24px, var(--color-ink) calc(100% - 24px), transparent 100%); mask-image: linear-gradient(to right, transparent 0, var(--color-ink) 24px, var(--color-ink) calc(100% - 24px), transparent 100%); }
  nav.main a { padding: var(--space-2) var(--space-3); }
  .table-scroll { -webkit-mask-image: linear-gradient(to right, var(--color-ink) 0, var(--color-ink) calc(100% - 24px), transparent 100%); mask-image: linear-gradient(to right, var(--color-ink) 0, var(--color-ink) calc(100% - 24px), transparent 100%); }
  .table-hint { display: block; }
  .table-scroll th:first-child, .table-scroll td:first-child { position: sticky; left: 0; background: var(--color-accent-ink); box-shadow: 1px 0 0 var(--color-rule); z-index: 1; }
  .table-scroll tr.detail-row td:first-child { position: static; box-shadow: none; }
}
@media (max-width: 640px) {
  html { --gutter: 16px; }
  .kpi-grid { grid-template-columns: minmax(0, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  html.no-lenis { scroll-behavior: auto; }
  .btn { transition: none; }
  header.site { transition: none; }
  nav.main a { transition: none; }
  .sk-line, .sk-band, .sk-chart { animation: none; opacity: 1; }
  html.js .reveal, html.js .kpi > *, html.js .funnel-fill { opacity: 1 !important; transform: none !important; transition: none !important; }
  .audit li.flash::after { animation: none; opacity: 0; }
  html.js .chart-card:not(.drawn) .donut-arc { stroke-dasharray: var(--len) 502.7; }
  html.js .chart-card:not(.drawn) .bar-rect { transform: scaleX(1); }
}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<header class="site">
  <div class="wrap">
    <a class="brand" href="#overview"><span class="brand-mark" aria-hidden="true">R</span><span class="brand-text"><span class="brand-name">${name}</span><span class="brand-sub">Demo dashboard</span></span></a>
    <nav class="main" aria-label="Dashboard sections">
      <a class="nav-overview" href="#overview">${ICONS.overview}Overview</a>
      <a class="nav-funnel" href="#funnel">${ICONS.funnel}Funnel</a>
      <a class="nav-leads" href="#leads">${ICONS.leads}Leads</a>
      <a class="nav-workflows" href="#workflows">${ICONS.workflows}Workflows</a>
      <a class="nav-settings" href="#settings">${ICONS.settings}Settings</a>
    </nav>
    <div class="nav-actions">
    <p class="nav-status">Checked <time id="checked">just now</time></p>
    <button type="button" class="btn btn-small" id="refresh-btn"><svg class="icon-refresh" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 4v4.5H16"/><path d="M19.8 12.5a7.8 7.8 0 1 1-2.2-5.6"/></svg><svg class="icon-check" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="24" d="M5 12.5l4.5 4.5L19 7.5"/></svg><span id="refresh-label">Refresh</span></button>
    </div>
  </div>
  <div class="progress" aria-hidden="true"><span id="progress-fill"></span></div>
</header>
<main id="main">
<div class="wrap"><p class="load-error" id="load-error" role="alert" hidden>Could not reload the data, so this page is showing the baked snapshot from ${fmtShortDate(data.generatedAt)}.</p></div>
<section class="hero" id="overview">
  <div class="wrap">
    <h1 class="reveal" style="--d: 0ms">${headline}</h1>
    <p class="lede reveal" style="--d: 40ms">${subhead}</p>
    <p class="meta reveal" style="--d: 80ms">${name} - Dr. Ryan Mitchell, Board-Certified Prosthodontist - 30-day period</p>
    <p class="demo-note reveal" style="--d: 120ms">Demo data, loaded from the snapshot file. If the reload fails, the baked snapshot stays on screen.</p>
  </div>
</section>
<section class="wrap kpis" aria-label="Key numbers" data-live="kpis">
  <div class="baked kpi-grid">
  <article class="kpi reveal" style="--d: 0ms"><p class="kpi-label">Total leads</p><p class="kpi-value"><span id="kpi-total" data-count="${total}">${total}</span></p><p class="kpi-note">${seedCount} demo seeds, ${formCount} from the website form</p></article>
  <article class="kpi reveal" style="--d: 40ms"><p class="kpi-label">Booked consults</p><p class="kpi-value"><span id="kpi-booked" data-count="${booked}">${booked}</span></p><p class="kpi-note">${highBooked} of the ${booked} are high priority</p></article>
  <article class="kpi reveal" style="--d: 80ms"><p class="kpi-label">Showed up</p><p class="kpi-value"><span id="kpi-showed" data-count="${showed}">${showed}</span></p><p class="kpi-note">Show rate ${showRate}%: ${showed} of ${booked} booked showed up</p></article>
  <article class="kpi reveal" style="--d: 120ms"><p class="kpi-label">Free consultation value</p><p class="kpi-value"><span id="kpi-value" data-count="${consultValue}" data-prefix="$" data-comma="1">${consultFmt}</span></p><p class="kpi-note">Worth $${opts.consultValue} each, for the ${booked} booked</p></article>
  </div>
  <div class="skeleton" aria-hidden="true"><div class="kpi-grid">
    <div class="kpi"><span class="sk-line sk-w40"></span><span class="sk-line sk-big"></span><span class="sk-line sk-w70"></span></div>
    <div class="kpi"><span class="sk-line sk-w40"></span><span class="sk-line sk-big"></span><span class="sk-line sk-w70"></span></div>
    <div class="kpi"><span class="sk-line sk-w40"></span><span class="sk-line sk-big"></span><span class="sk-line sk-w70"></span></div>
    <div class="kpi"><span class="sk-line sk-w40"></span><span class="sk-line sk-big"></span><span class="sk-line sk-w70"></span></div>
  </div></div>
</section>
<section class="block" id="funnel">
  <div class="wrap">
    <h2>Where leads stand</h2>
    <p class="intro">Thirteen people filled in the form. One started treatment.</p>
    <div class="funnel-charts">
      <div class="funnel-col" data-live="funnel">
        <div class="baked funnel-panel">
        ${funnelHtml}
        </div>
        <div class="skeleton" aria-hidden="true">
          <div class="sk-band"></div><div class="sk-band"></div><div class="sk-band"></div><div class="sk-band"></div><div class="sk-band"></div><div class="sk-band"></div>
        </div>
        <p class="empty" id="funnel-empty" hidden>No funnel data in this snapshot yet.</p>
      </div>
      <div class="charts-col" data-live="charts">
        <div class="chart-card" id="priority-card">
          <h3>Lead priority</h3>
          <div class="baked" id="priority-chart">${donutSvg}</div>
          <div class="skeleton" aria-hidden="true"><div class="sk-chart"></div></div>
          <ul class="chart-values baked" id="priority-values">
          ${donutList}
          </ul>
          <p class="empty" id="priority-empty" hidden>No priority data to chart yet.</p>
        </div>
        <div class="chart-card" id="service-card">
          <h3>Service interest</h3>
          <div class="baked" id="service-chart">${barsSvg}</div>
          <div class="skeleton" aria-hidden="true"><div class="sk-chart"></div></div>
          <p class="empty" id="service-empty" hidden>No service data to chart yet.</p>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="block" id="leads">
  <div class="wrap">
    <h2>Recent leads</h2>
    <p class="intro">Thirteen leads, newest first.</p>
    <div class="table-scroll" data-live="leads">
    <table>
      <thead><tr><th>Patient</th><th>Contact</th><th>Service</th><th>Timeline</th><th>Score</th><th>Priority</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody id="leads-body">
${leadRows}
<tr class="sk-row" aria-hidden="true"><td colspan="8"><span class="sk-line"></span></td></tr>
<tr class="sk-row" aria-hidden="true"><td colspan="8"><span class="sk-line"></span></td></tr>
<tr class="sk-row" aria-hidden="true"><td colspan="8"><span class="sk-line"></span></td></tr>
<tr class="sk-row" aria-hidden="true"><td colspan="8"><span class="sk-line"></span></td></tr>
<tr class="sk-row" aria-hidden="true"><td colspan="8"><span class="sk-line"></span></td></tr>
<tr class="empty-row" hidden><td colspan="8">No leads in this snapshot yet.</td></tr>
      </tbody>
    </table>
    </div>
    <p class="table-hint">Scroll sideways to see every column.</p>
  </div>
</section>
<section class="block" id="workflows">
  <div class="wrap">
    <h2>Workflow health</h2>
    <p class="intro">Three demo display values, plus the data feed status. Nothing here was measured live.</p>
    <div class="health-grid">
      <div class="status-panel">
        <div class="status-strip">
          <div class="status-stat"><p class="kpi-label">Success rate, 24h</p><p class="kpi-value">100%</p><p class="kpi-note">0 failures</p></div>
          <div class="status-stat"><p class="kpi-label">Avg execution time</p><p class="kpi-value">1.2s</p><p class="kpi-note">Within SLA</p></div>
          <div class="status-stat"><p class="kpi-label">Executions, 24h</p><p class="kpi-value">13</p><p class="kpi-note">Same as total leads</p></div>
        </div>
        <p class="status-line"><strong>Data feed: Live file</strong>, re-read from assets/data.json. Demo display values, nothing measured live.</p>
      </div>
      <div class="audit-wrap">
        <h3>Recent activity</h3>
        <ol class="audit" id="audit-list">
          ${auditHtml}
        </ol>
        <p class="audit-note">From the same demo snapshot. Nothing here was measured live.</p>
      </div>
    </div>
  </div>
</section>
<section class="block" id="settings">
  <div class="wrap">
    <h2>Settings</h2>
    <div class="settings-list">
      <p>This page shows demo data from ${fmtShortDate(data.generatedAt)}.</p>
      <p>Names, phones and emails are made-up demo values in the 555 range, so no real patient data is here.</p>
      <p>The booking buttons open the real Jarvis scheduling page for ${name}.</p>
      <p>Refresh re-reads assets/data.json and re-renders the page. Auto-refresh does the same every 30 seconds.</p>
    </div>
  </div>
</section>
</main>
<footer class="site">
  <div class="wrap">
    <p>Demo data from ${fmtShortDate(data.generatedAt)}. Data re-read every 30 seconds.</p>
    <p>Theme: Dose (theme library, MIT). Fonts: Schibsted Grotesk, Instrument Sans, DM Mono (OFL). Built with V2.</p>
  </div>
</footer>
${lenisScript}
<script>
var DATA_URL = 'assets/data.json';
var CONSULT_VALUE = ${opts.consultValue};
var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var headerEl = document.querySelector('header.site');
var progressFill = document.getElementById('progress-fill');
function headerOffset() { return headerEl.offsetHeight + 16; }
function fmtTime(d) { return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
function fmtDate(iso) { var d = new Date(iso); return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }); }
function fmtPhone(p) { var d = String(p).replace(/\\D/g, ''); return d.length === 10 ? d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6) : String(p); }
function ordinal(n) { var s = ['th', 'st', 'nd', 'rd']; var v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
function statusLabel(s) { return { new: 'New', contacted: 'Contacted', booked: 'Booked', showed: 'Showed', no_show: 'No show', treatment_started: 'Treatment started' }[s] || s; }
function sourceLabel(s) { return s === 'website_form' ? 'the website form' : 'a demo seed'; }
var JOURNEY_STEPS = { new: ['form', 'valid'], contacted: ['form', 'valid', 'booking link sent'], booked: ['form', 'valid', 'booking link sent', 'booked'], showed: ['form', 'valid', 'booking link sent', 'booked', 'showed'], treatment_started: ['form', 'valid', 'booking link sent', 'booked', 'showed', 'treatment start'], no_show: ['form', 'valid', 'booking link sent', 'booked', 'no show'] };
var NEXT_STEP = { new: 'Send the booking link.', contacted: 'Confirm a booking time.', booked: 'Confirm the visit the day before.', showed: 'Start treatment planning.', treatment_started: 'Treatment is underway.', no_show: 'Offer a new time.' };
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
/* Lenis smooth scroll (MIT 1.3.29, vendored in assets/; references/motion.md).
   Reduced motion, or no Lenis file: native scrolling instead — the page
   gets class no-lenis and the CSS falls back to scroll-behavior: smooth
   (auto under reduced motion). */
var lenis = null;
if (window.Lenis && !reducedMotion) {
  lenis = new Lenis({ lerp: 0.1 });
  (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(0);
} else {
  document.documentElement.classList.add('no-lenis');
}
/* Header scrolled state + scroll progress (V2-959): a shadow appears
   once the page moves, and a 3px green bar under the header shows how
   far down the page you are. Transform only, no layout property moves. */
function onScroll() {
  headerEl.classList.toggle('scrolled', window.scrollY > 8);
  var max = document.documentElement.scrollHeight - window.innerHeight;
  progressFill.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
/* KPI count-up (V2-955/V2-961: numbers tick as a quiet secondary to the
   card entrance, never as shapes). 350ms, ease-out, instant under
   reduced motion. */
function countUp(el) {
  var target = parseFloat(el.getAttribute('data-count'));
  var prefix = el.getAttribute('data-prefix') || '';
  var comma = el.getAttribute('data-comma') === '1';
  function fmt(v) { var n = Math.round(v); return prefix + (comma ? n.toLocaleString('en-US') : String(n)); }
  if (reducedMotion || !isFinite(target)) { el.textContent = fmt(target); return; }
  var start = null;
  function tick(t) {
    if (start === null) start = t;
    var p = Math.min((t - start) / 350, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(target * eased);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function donutSVG(d) {
  var total = d.metrics.total;
  var p = d.metrics.priorityDist;
  var C = 502.7;
  var parts = [['High', p.high, 'arc-high'], ['Medium', p.medium, 'arc-med'], ['Low', p.low, 'arc-low']];
  var acc = 0;
  var arcs = '';
  for (var i = 0; i < parts.length; i++) {
    var len = total > 0 ? (parts[i][1] / total) * C : 0;
    arcs += '<circle cx="100" cy="100" r="80" class="donut-arc ' + parts[i][2] + '" style="--len: ' + len.toFixed(1) + '; --start: ' + acc.toFixed(1) + ';" />';
    acc += len;
  }
  return '<svg class="donut" viewBox="0 0 200 200" role="img" aria-label="Lead priority donut: high ' + p.high + ', medium ' + p.medium + ', low ' + p.low + '"><g transform="rotate(-90 100 100)"><circle cx="100" cy="100" r="80" class="donut-track" />' + arcs + '</g><text x="100" y="98" text-anchor="middle" class="donut-total">' + total + '</text><text x="100" y="120" text-anchor="middle" class="donut-total-label">leads</text></svg>';
}
function donutList(d) {
  var total = d.metrics.total;
  var p = d.metrics.priorityDist;
  var parts = [['High', p.high, 'arc-high'], ['Medium', p.medium, 'arc-med'], ['Low', p.low, 'arc-low']];
  var out = '';
  for (var i = 0; i < parts.length; i++) {
    var pct = total > 0 ? Math.round((parts[i][1] / total) * 100) : 0;
    out += '<li><span class="swatch ' + parts[i][2] + '"></span>' + parts[i][0] + ': <b>' + parts[i][1] + '</b>, ' + pct + '%</li>';
  }
  return out;
}
function barsSVG(d) {
  var rows = [];
  var entries = Object.entries(d.metrics.serviceDist).sort(function (a, b) { return b[1] - a[1]; });
  var max = 1;
  for (var i = 0; i < entries.length; i++) if (entries[i][1] > max) max = entries[i][1];
  for (var j = 0; j < entries.length; j++) {
    var w = Math.round((entries[j][1] / max) * 280);
    var y = j * 34;
    rows.push('<g class="bar-row" style="--i: ' + j + '"><text x="0" y="' + (y + 13) + '" class="bar-label">' + esc(entries[j][0]) + '</text><text x="352" y="' + (y + 13) + '" text-anchor="end" class="bar-value">' + entries[j][1] + '</text><rect x="0" y="' + (y + 20) + '" width="' + w + '" height="12" rx="6" class="bar-rect" /></g>');
  }
  return '<svg class="bars" viewBox="0 0 360 ' + (entries.length * 34) + '" role="img" aria-label="Service interest bars: ' + entries.map(function (e) { return e[0] + ' ' + e[1]; }).join(', ') + '">' + rows.join('') + '</svg>';
}
function priIcon(priority) {
  if (priority === 'high') return '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>';
  if (priority === 'medium') return '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>';
  return '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10l6 6 6-6"/></svg>';
}
function leadRowsHTML(leads) {
  var ranked = leads.slice().sort(function (a, b) { return b.score - a.score; });
  var rankOf = {};
  for (var i = 0; i < ranked.length; i++) rankOf[ranked[i].leadId] = i + 1;
  var out = '';
  for (var j = 0; j < leads.length; j++) {
    var lead = leads[j];
    var captured = fmtDate(lead.capturedAt);
    var journey = (JOURNEY_STEPS[lead.status] || ['form']).join(' to ');
    out += '<tr><td><span class="patient-name">' + esc(lead.name) + '</span><span class="lead-id mono" title="' + esc(lead.leadId) + '">' + esc(lead.leadId) + '</span></td><td><span class="contact-phone">' + esc(fmtPhone(lead.phone)) + '</span><span class="contact-email">' + esc(lead.email) + '</span></td><td>' + esc(lead.service) + '</td><td>' + esc(lead.timeline) + '</td><td class="mono">' + lead.score + '</td><td><span class="pill pri-' + lead.priority + '">' + priIcon(lead.priority) + lead.priority + '</span></td><td><span class="pill st-' + lead.status + '">' + statusLabel(lead.status) + '</span></td><td class="actions"><a class="btn btn-small" href="' + esc(lead.bookingUrl) + '" target="_blank" rel="noopener">Book</a><button type="button" class="btn btn-small btn-ghost" aria-expanded="false" data-lead="' + esc(lead.leadId) + '">View</button></td></tr>';
    out += '<tr class="detail-row"><td colspan="8"><div class="detail-inner"><div><p>CRM ' + esc(lead.crmId) + '. Source: ' + esc(sourceLabel(lead.source)) + '. Captured ' + captured + '.</p><p>Score ' + lead.score + ', ' + ordinal(rankOf[lead.leadId]) + ' of ' + leads.length + ' in this snapshot.</p><p>Journey so far: ' + journey + '.</p><p>Next: ' + (NEXT_STEP[lead.status] || 'Follow up.') + ' Booking opens the Jarvis scheduling page.</p></div></div></td></tr>';
  }
  return out;
}
function auditHTML(leads) {
  var rows = leads.slice().sort(function (a, b) { return new Date(b.capturedAt) - new Date(a.capturedAt); }).slice(0, 5);
  var out = '';
  for (var i = 0; i < rows.length; i++) {
    out += '<li><span class="mono">' + fmtDate(rows[i].capturedAt) + '</span> ' + esc(rows[i].name) + ' came in from ' + esc(sourceLabel(rows[i].source)) + ' (' + statusLabel(rows[i].status) + ').</li>';
  }
  return out;
}
function replayCharts() {
  var cards = document.querySelectorAll('.chart-card');
  cards.forEach(function (card) {
    if (!card.classList.contains('drawn')) return;
    card.classList.remove('drawn');
    void card.offsetWidth;
    card.classList.add('drawn');
  });
  var funnel = document.getElementById('funnel');
  if (funnel.classList.contains('in')) {
    funnel.classList.remove('in');
    void funnel.offsetWidth;
    funnel.classList.add('in');
  }
}
var renderedOnce = false;
function renderAll(data) {
  var m = data.metrics;
  var total = m.total;
  var booked = m.booked;
  var showed = m.showed;
  var showRate = booked > 0 ? Math.round((showed / booked) * 100) : 0;
  var kpiTotal = document.getElementById('kpi-total');
  var kpiBooked = document.getElementById('kpi-booked');
  var kpiShowed = document.getElementById('kpi-showed');
  var kpiValue = document.getElementById('kpi-value');
  if (kpiTotal) { kpiTotal.setAttribute('data-count', total); countUp(kpiTotal); }
  if (kpiBooked) { kpiBooked.setAttribute('data-count', booked); countUp(kpiBooked); }
  if (kpiShowed) { kpiShowed.setAttribute('data-count', showed); countUp(kpiShowed); }
  if (kpiValue) { kpiValue.setAttribute('data-count', booked * CONSULT_VALUE); countUp(kpiValue); }
  var steps = [['Form submits', m.funnel.submits], ['Valid leads', m.funnel.valid], ['Booking sent', m.funnel.bookingSent], ['Booked consult', m.funnel.booked], ['Showed up', m.funnel.showed], ['Treatment start', m.funnel.treatment]];
  var bands = document.querySelectorAll('.funnel-band');
  for (var i = 0; i < bands.length && i < steps.length; i++) {
    var pct = total > 0 ? Math.round((steps[i][1] / total) * 100) : 0;
    var fill = bands[i].querySelector('.funnel-fill');
    if (fill) fill.style.width = pct + '%';
    var val = bands[i].querySelector('.funnel-value');
    if (val) val.textContent = steps[i][1];
    var rate = bands[i].querySelector('.funnel-rate');
    if (rate) rate.textContent = pct + '% of submits';
  }
  var hasPriority = (m.priorityDist.high + m.priorityDist.medium + m.priorityDist.low) > 0;
  var hasServices = Object.values(m.serviceDist).some(function (n) { return n > 0; });
  document.getElementById('priority-chart').innerHTML = hasPriority ? donutSVG(data) : '';
  document.getElementById('priority-values').innerHTML = hasPriority ? donutList(data) : '';
  document.getElementById('priority-empty').hidden = hasPriority;
  document.getElementById('service-chart').innerHTML = hasServices ? barsSVG(data) : '';
  document.getElementById('service-empty').hidden = hasServices;
  document.getElementById('funnel-empty').hidden = total > 0;
  var body = document.getElementById('leads-body');
  body.innerHTML = leadRowsHTML(data.leads) + '<tr class="empty-row"' + (data.leads.length === 0 ? '' : ' hidden') + '><td colspan="8">No leads in this snapshot yet.</td></tr>';
  bindDetailButtons();
  document.getElementById('audit-list').innerHTML = auditHTML(data.leads);
  if (renderedOnce) {
    var newest = document.querySelector('#audit-list li');
    if (newest) {
      newest.classList.add('flash');
      setTimeout(function () { newest.classList.remove('flash'); }, 250);
    }
  }
  renderedOnce = true;
  document.getElementById('checked').textContent = fmtTime(new Date());
  replayCharts();
}
/* Detail rows (V2-965/V2-972/V2-971): height/opacity transition with
   transform-origin at the trigger row above — open ~250ms, close
   100-150ms. The .open class drives it; the hidden attribute is gone. */
function bindDetailButtons() {
  document.querySelectorAll('[data-lead]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var row = btn.closest('tr').nextElementSibling;
      var open = row.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Hide' : 'View';
    });
  });
}
bindDetailButtons();
var sections = ['overview', 'funnel', 'leads', 'workflows', 'settings'];
var navLinks = Array.prototype.slice.call(document.querySelectorAll('nav.main a'));
function setActive(id) {
  navLinks.forEach(function (a) {
    var on = a.getAttribute('href') === '#' + id;
    if (on) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); scrollNavTo(a); }
    else { a.classList.remove('active'); a.removeAttribute('aria-current'); }
  });
}
function scrollNavTo(link) {
  var nav = document.querySelector('nav.main');
  if (!nav || nav.scrollWidth <= nav.clientWidth) return;
  nav.scrollTo({ left: link.offsetLeft - 16, behavior: reducedMotion ? 'auto' : 'smooth' });
}
navLinks.forEach(function (a) {
  a.addEventListener('click', function (e) {
    var target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -headerOffset(), duration: 0.6 });
    else target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  });
});
if ('IntersectionObserver' in window) {
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-20% 0px -70% 0px' });
  sections.forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
}
/* Entrance (V2-161 reworded 2026-11-29: one authored moment). Hero lines
   + KPI cards cascade in once on load — and only once. Below-fold
   sections get no entrance at all. Content is visible without JS (the
   hidden state exists only under html.js), and reduced motion skips it
   all (V2-166). Failsafe: 3000ms reveals the load entrance, so a
   screenshot never shows a blank void. The 800ms in-view failsafe is
   gone with them. */
function revealInView() {
  if (reducedMotion || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('.kpi').forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal, .kpi').forEach(function (el) { io.observe(el); });
  setTimeout(function () {
    document.querySelectorAll('.reveal:not(.in), .kpi:not(.in)').forEach(function (el) { el.classList.add('in'); });
  }, 3000);
}
/* Funnel fills draw only when the funnel is actually in view: the
   observer watches the viewport's CENTRE band (rootMargin -45% top and
   bottom), so it fires when any part of the funnel crosses the middle
   of the screen. Threshold 0.5 on the whole section was tried first —
   it can never fire on mobile, where the section (1768px) is taller
   than the viewport (844px), so the fills stayed undrawn. At load the
   section top sits below the centre band, so the old 0.1 fired
   immediately and the draw was finished before anyone scrolled there.
   No unconditional force-in — if the funnel never enters view, it
   never draws. */
function initFunnelOnView() {
  var funnel = document.getElementById('funnel');
  if (!funnel) return;
  if (reducedMotion || !('IntersectionObserver' in window)) { funnel.classList.add('in'); return; }
  var fio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { funnel.classList.add('in'); fio.unobserve(funnel); } });
  }, { threshold: 0, rootMargin: '-45% 0px -45% 0px' });
  fio.observe(funnel);
}
/* Charts draw themselves when first seen (their own focal moment, not a
   generic fade): the donut ring grows, the bars grow left to right,
   400ms, ease-out, bar stagger 30ms (V2-957). Reduced motion: the
   finished chart at once. The numbers are in the markup, so nothing is
   hidden while the chart waits — and with JS off the charts render
   complete (the hidden state exists only under html.js). Refresh
   re-renders the charts and replays the draw (G3). */
function initChartsOnView() {
  var cards = document.querySelectorAll('.chart-card');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    cards.forEach(function (c) { c.classList.add('drawn'); });
    return;
  }
  var chartIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('drawn'); chartIO.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  cards.forEach(function (c) { chartIO.observe(c); });
}
/* The real data-loading path: same-origin static fetch of
   assets/data.json, skeleton placeholders while it loads (they are in
   the HTML already, shown under html.js-loading). Baked HTML stays as
   the no-JS fallback and the fetch-failure fallback — a failed reload
   shows the error line and keeps the baked snapshot on screen (G7).
   Refresh genuinely re-reads and re-renders (C9), with a check-draw
   success signal (G9); auto-refresh does the same every 30 seconds. */
function loadData() {
  return fetch(DATA_URL, { cache: 'no-store' }).then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  });
}
function showRefreshSuccess() {
  var btn = document.getElementById('refresh-btn');
  var label = document.getElementById('refresh-label');
  btn.classList.add('done');
  label.textContent = 'Updated';
  setTimeout(function () {
    btn.classList.remove('done');
    label.textContent = 'Refresh';
  }, 1500);
}
function refreshData(showTick) {
  return loadData().then(function (data) {
    renderAll(data);
    document.getElementById('load-error').hidden = true;
    if (showTick) showRefreshSuccess();
    return true;
  }).catch(function () {
    document.getElementById('load-error').hidden = false;
    return false;
  });
}
function finishLoading(failed) {
  document.documentElement.classList.remove('js-loading');
  if (failed) document.getElementById('load-error').hidden = false;
  replayKpiEntrance();
  initChartsOnView();
}
/* The KPI cascade is the reveal after the skeleton lifts: replay it
   once the data is in (or the baked fallback is showing) — but ONLY if
   the first play never ran. If a card already has .in, the load
   entrance played; removing and re-adding it would animate twice. */
function replayKpiEntrance() {
  if (document.querySelector('.kpi.reveal.in')) return;
  document.querySelectorAll('.kpi.reveal').forEach(function (el) {
    el.classList.remove('in');
    void el.offsetWidth;
    el.classList.add('in');
  });
}
revealInView();
initFunnelOnView();
loadData().then(function (data) { renderAll(data); finishLoading(false); }).catch(function () { finishLoading(true); });
document.getElementById('refresh-btn').addEventListener('click', function () { refreshData(true); });
setInterval(function () { refreshData(false); }, 30000);
</script>
</body>
</html>
`;
}

function parseArgs(argv) {
  const words = [];
  const opts = {
    name: 'Your business',
    headline: '[Your headline — replace this]',
    subhead: '[One plain sentence about what you do.]',
    cta: 'Book now',
    out: null,
    booking: false,
    combo: null,
    colorWords: [],
    palette: null,
    ecommerce: false,
    productsFile: null,
    saleEnds: null,
    announcement: null,
    dashboard: false,
    dataFile: null,
    siteUrl: null,
    consultValue: 397,
    industryName: null,
    app: false,
    redesignTarget: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--name' && argv[i + 1]) opts.name = argv[++i];
    else if (a === '--headline' && argv[i + 1]) opts.headline = argv[++i];
    else if (a === '--subhead' && argv[i + 1]) opts.subhead = argv[++i];
    else if (a === '--cta' && argv[i + 1]) opts.cta = argv[++i];
    else if (a === '--out' && argv[i + 1]) opts.out = argv[++i];
    else if (a === '--booking') opts.booking = true;
    else if (a === '--app') opts.app = true;
    else if (a === '--redesign' && argv[i + 1]) opts.redesignTarget = argv[++i];
    else if (a === '--dashboard') opts.dashboard = true;
    else if (a === '--data' && argv[i + 1]) opts.dataFile = argv[++i];
    else if (a === '--consult-value' && argv[i + 1]) opts.consultValue = Number(argv[++i]);
    else if (a === '--site-url' && argv[i + 1]) opts.siteUrl = argv[++i].replace(/\/$/, '');
    else if (a === '--combo' && argv[i + 1]) opts.combo = argv[++i];
    else if (a === '--palette' && argv[i + 1]) opts.palette = argv[++i];
    else if (a === '--ecommerce') opts.ecommerce = true;
    else if (a === '--products' && argv[i + 1]) opts.productsFile = argv[++i];
    else if (a === '--assets' && argv[i + 1]) opts.assetsFile = argv[++i];
    else if (a === '--copy' && argv[i + 1]) opts.copyFile = argv[++i];
    else if (a === '--reference' && argv[i + 1]) opts.referenceId = argv[++i];
    else if (a === '--industry' && argv[i + 1]) opts.industryName = argv[++i];
    else if (a === '--sale-ends' && argv[i + 1]) opts.saleEnds = argv[++i];
    else if (a === '--announcement' && argv[i + 1]) opts.announcement = argv[++i];
    else if (a === '--color') {
      // --color eats every following word until the next flag.
      while (argv[i + 1] && !argv[i + 1].startsWith('--')) opts.colorWords.push(argv[++i]);
      if (opts.colorWords.length === 0) {
        console.error('Error: --color needs words after it (a colour name or hex).');
        process.exit(2);
      }
    } else if (a.startsWith('--')) {
      console.error(`Error: unknown flag "${a}".`);
      process.exit(2);
    } else {
      words.push(a);
    }
  }
  return { words, opts };
}

const { words, opts } = parseArgs(process.argv.slice(2));
if (words.length === 0) {
  console.error('Usage: v2 generate <vibe words> --name "Business" [--headline "..."] [--subhead "..."] [--cta "..."] [--out file.html] [--booking] [--app] [--redesign <url-or-file>] [--combo <id>] [--color <words>] [--palette <hex,hex,hex>] [--assets <assets.json>] [--copy <copy.json>] [--reference <id>] [--industry <name>] [--ecommerce --products <products.json> --sale-ends <ISO> --announcement "..."]');
  console.error('Example: v2 generate hardcore gym --name "Iron Works" --headline "Train hard. Leave stronger."');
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
  }
  process.exit(1);
}

const entry = best.entry;

/* REFERENCES FIRST (§32, V2-1158–V2-1159): a named reference leads
 * the generate. Its fonts override the vibe entry here, before the
 * guard below — a reference font fills the font field, never a
 * repo-default fallback. Its palette is applied in the palette
 * resolution below (landing/store only — on a dashboard the theme
 * tokens are verbatim). An unknown id stops the build naming the
 * known ids. */
/* REFERENCES FIRST, auto-pick (§41): no --reference passed and no colour
 * pinned — score the brief words against each registry reference's
 * `matches` keywords, and take the best when it clearly matches.
 * When nothing matches, a random reference is picked — never an
 * empty build. An explicit --reference always wins, and an explicit
 * --combo/--color/--palette disables the pick (a page takes one
 * colour source — the guard below would exit 2 otherwise). The
 * auto-picked reference flows through the block below, so
 * palette/fonts/layout apply exactly as if it had been named. */
if (!opts.referenceId && !opts.combo && opts.colorWords.length === 0 && !opts.palette) {
  const registry = loadReferences();
  const refs = registry.references || [];
  const randomPick = () => {
    const pinned = process.env.V2_REFERENCE_FALLBACK;
    if (pinned) {
      const found = refs.find((r) => r.id === pinned);
      if (found) return found;
    }
    return refs[Math.floor(Math.random() * refs.length)];
  };
  let picked;
  try {
    picked = pickReference(refs, queryTokens, randomPick);
  } catch (e) {
    console.error(`Error: ${e.message}`);
    process.exit(2);
  }
  opts.referenceId = picked.ref.id;
  if (picked.random) {
    console.log(`Reference auto-picked: ${picked.ref.id} (${picked.ref.name}) — random fallback (no brief word matched a reference).`);
  } else {
    console.log(`Reference auto-picked: ${picked.ref.id} (${picked.ref.name}) — matched: ${picked.words.join(', ')}.`);
  }
}

if (opts.referenceId) {
  const registry = loadReferences();
  const refs = registry.references || [];
  const found = refs.find((r) => r.id === opts.referenceId);
  if (!found) {
    console.error(`Error: no reference "${opts.referenceId}" — known references: ${refs.map((r) => r.id).join(', ') || '(none)'}. See staging/references/index.json.`);
    process.exit(2);
  }
  opts.reference = { id: found.id, name: found.name, ref: found };
  if (found.fonts) {
    entry.fonts = {
      ...entry.fonts,
      display: found.fonts.display,
      display_note: `reference ${found.id} — ${found.name}`,
      body: found.fonts.body,
      body_note: `reference ${found.id} — ${found.name}`,
    };
  }
}

/* §32, V2-1146–V2-1152: no silent defaults. Every vibe entry pins
 * its own display + body fonts, a nav variant, a hero variant and a
 * motion source. An entry missing any of them stops the build
 * naming the entry — never a quiet repo-default fallback. */
for (const field of ['display', 'body']) {
  if (!entry.fonts || !entry.fonts[field]) {
    console.error(`Error: the "${entry.id}" vibe entry pins no ${field} font — every entry pins its own display + body fonts (§32, V2-1146). Pick another vibe or set the fonts first.`);
    process.exit(2);
  }
}
for (const field of ['nav', 'hero', 'motion']) {
  if (!entry[field]) {
    console.error(`Error: the "${entry.id}" vibe entry pins no ${field} — every entry pins a nav variant, a hero variant and a motion source (§32, V2-1148–V2-1151). Pick another vibe or set it first.`);
    process.exit(2);
  }
}

// Resolve the palette: the vibe entry's own, or a combo override.
// --combo names the combo; --color looks it up the same way v2 color
// does and takes the top match. Theme, structure, og tags and fonts
// stay from the vibe entry either way.
let palette = entry.palette;
let paletteLine = null;
if (opts.combo && opts.colorWords.length > 0) {
  console.error('Error: use --combo or --color, not both.');
  process.exit(2);
}
if (opts.combo) {
  const wanted = opts.combo.toUpperCase();
  const combos = loadCombos().combos || [];
  const combo = combos.find((c) => c.id.toUpperCase() === wanted);
  if (!combo) {
    console.error(`Error: no colour combo "${opts.combo}" — run \`v2 color --all\` to see the ids (C-01..C-61, LC-1..LC-3).`);
    process.exit(2);
  }
  palette = comboToPalette(combo);
  paletteLine = `Palette: combo ${combo.id} — ${fmtPalette(palette)}`;
} else if (opts.colorWords.length > 0) {
  const colorQuery = opts.colorWords.join(' ');
  const found = spawnSync(process.execPath, [join(repoRoot, 'scripts', 'color.mjs'), '--json', ...opts.colorWords], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
  if (found.status !== 0) {
    process.stdout.write(found.stdout || '');
    process.exit(1);
  }
  const result = JSON.parse(found.stdout);
  const combo = result.matches[0];
  palette = comboToPalette(combo);
  paletteLine = `Palette: combo ${combo.id} — ${fmtPalette(palette)}`;
  console.log(`Colour: "${colorQuery}" → combo ${combo.id} (${combo.why || 'top match'}${combo.score !== null && combo.score !== undefined ? `, score ${combo.score}` : ''}).`);
}
/* --palette pins three exact hex colours (GAP-1, V2-1064): the
 * colours are used verbatim, never re-decided. Mutually exclusive
 * with --combo/--color — a page takes one colour source. */
if (opts.palette && (opts.combo || opts.colorWords.length > 0)) {
  console.error('Error: use --palette or --combo/--color, not both.');
  process.exit(2);
}
if (opts.palette) {
  const parts = opts.palette.split(',').map((s) => s.trim());
  const hexRe = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
  if (parts.length !== 3 || parts.some((h) => !hexRe.test(h))) {
    console.error('Error: --palette needs exactly three hex colours, comma-separated — dominant, secondary, accent — e.g. --palette "#FFFFFF,#111111,#FF6B35".');
    process.exit(2);
  }
  const norm = (h) => (h.length === 4 ? `#${[...h.slice(1)].map((c) => c + c).join('')}` : h).toUpperCase();
  palette = {
    dominant: { name: 'palette 60%', hex: norm(parts[0]), share: 60 },
    secondary: { name: 'palette 30%', hex: norm(parts[1]), share: 30 },
    accent: { name: 'palette 10%', hex: norm(parts[2]), share: 10 },
  };
  paletteLine = `Palette: --palette ${parts.join(', ')} — exact as given (V2-1064)`;
}

/* --reference palette (§32, V2-1158): the reference's recorded
 * palette overrides the vibe entry — landing/store only. On a
 * dashboard the theme tokens are verbatim, so the reference palette
 * is recorded but not applied (named as a gap below). A reference
 * is a colour source like --palette: it cannot combine with
 * --combo/--color/--palette. */
if (opts.reference && (opts.combo || opts.colorWords.length > 0 || opts.palette)) {
  console.error('Error: use --reference or --combo/--color/--palette, not both — a page takes one colour source.');
  process.exit(2);
}
if (opts.reference && opts.reference.ref.palette && !opts.dashboard) {
  const rp = opts.reference.ref.palette;
  const normHex = (h) => (h.length === 4 ? `#${[...h.slice(1)].map((c) => c + c).join('')}` : h).toUpperCase();
  palette = {
    dominant: { name: rp.dominant.name, hex: normHex(rp.dominant.hex), share: 60 },
    secondary: { name: rp.secondary.name, hex: normHex(rp.secondary.hex), share: 30 },
    accent: { name: rp.accent.name, hex: normHex(rp.accent.hex), share: 10 },
  };
  paletteLine = `Palette: reference ${opts.reference.id} — ${palette.dominant.hex} / ${palette.secondary.hex} / ${palette.accent.hex}`;
}

for (const slot of [palette.dominant, palette.secondary, palette.accent]) {
  if (!slot.hex) {
    console.error(`Error: the "${entry.id}" entry has no hex for ${slot.name} — its theme value is still TBD. Pick another vibe or set the value first.`);
    process.exit(2);
  }
}

/* What the reference led, and what fell back to vibe defaults
 * (V2-1159) — printed here and carried into the output comment, so
 * the build names its reference and its gaps out loud. */
if (opts.reference) {
  const ref = opts.reference.ref;
  const led = [];
  const gaps = [];
  if (ref.palette) {
    if (opts.dashboard) gaps.push('palette (dashboard colours are the theme\'s own, verbatim)');
    else led.push('palette');
  } else gaps.push('palette (the reference records no hex values)');
  if (ref.fonts) led.push('fonts');
  else gaps.push('fonts (the reference names no font)');
  if (ref.layoutAppliesAs && !opts.dashboard && !opts.ecommerce) led.push(`layout (${ref.layout} applied as ${ref.layoutAppliesAs.part} ${ref.layoutAppliesAs.variant})`);
  else if (ref.layout === 'top-nav' && opts.dashboard) led.push('layout');
  else if (ref.layout === 'top-nav') gaps.push('layout (a top-nav dashboard layout — this is a landing page)');
  else if (ref.layoutAppliesAs) gaps.push(`layout (${ref.layout} — applies as ${ref.layoutAppliesAs.part} ${ref.layoutAppliesAs.variant} on a landing page, not a ${opts.dashboard ? 'dashboard' : 'store page'})`);
  else gaps.push(`layout (${ref.layout} — no template variant yet)`);
  // §41, take item 4: the reference's signature recipe IS its motion
  // on landing pages — it leads, and the old "no template recipe
  // yet" gap is gone. A dashboard or store page has no hosts for
  // these recipes, so the gap stands there. The recipe resolution
  // below names any recipe that drops for lack of a host.
  if (ref.signature && !opts.dashboard && !opts.ecommerce) led.push(`motion (signature recipe ${ref.signature})`);
  else if (ref.motion === 'observed-live') gaps.push('motion (observed live on the site — no template recipe yet)');
  else if (ref.motion && ref.motion !== 'implied-only' && ref.motion !== 'none-shown') led.push('motion');
  else gaps.push('motion (the reference shows no live motion)');
  if (ref.semantic) gaps.push('semantic colours (recorded in the reference file, no palette slot yet)');
  opts.reference.led = led;
  opts.reference.gaps = gaps;
  opts.reference.line = `Reference: ${ref.id} (${ref.name}) — ${led.length ? `${led.join(' + ')} lead` : 'nothing leads yet'}; gaps filled by vibe defaults: ${gaps.join('; ')}.`;
  console.log(opts.reference.line);
}

/* Industry patterns (§33, V2-1160–V2-1166): an explicit --industry
 * resolves by id or alias; otherwise the vibe entry's industry maps
 * to the index (exact match — a near miss is a fallback, never a
 * wrong industry). A recorded hero/nav pattern whose type is exactly
 * an existing generator variant is applied; anything else is a named
 * gap. Since §34 (V2-1167–V2-1169) landing, footer and CTA patterns
 * apply too — by recorded pattern id, never by a type guess — and a
 * store page applies footer + CTA only (its header/hero/chrome are
 * fixed, so a recorded landing/hero/navigation pattern is named as
 * store chrome, never dropped). --industry is for landing/store
 * pages — a dashboard takes --reference + theme tokens, so the two
 * do not combine. */
if (opts.dashboard && opts.industryName) {
  console.error('Error: --industry is for landing/store pages — a dashboard uses --reference and the theme tokens (V2-1160). Drop --industry or drop --dashboard.');
  process.exit(2);
}
if (opts.dashboard && opts.copyFile) {
  console.error('Error: --copy is for landing pages — a dashboard takes its data from --data.');
  process.exit(2);
}
if (!opts.dashboard) {
  const resolved = resolvePatterns(loadIndustryPatterns(), { industryName: opts.industryName, vibeIndustry: entry.industry, store: !!opts.ecommerce });
  if (resolved.error) {
    console.error(`Error: ${resolved.error}`);
    process.exit(2);
  }
  /* V2-1189 (§39): phone-hero fit check. A recorded landing pattern
     of variant phone-hero shows an app on a phone — it only applies
     when the business has an app (--app). Without --app the variant
     falls back to photo-hero (the page photo / image slot) and the
     gap is named in the build output, never silently applied. */
  for (const a of resolved.applied) {
    if (a.part === 'landing' && a.variant === 'phone-hero' && !opts.app) {
      console.log(`Gap: landing pattern ${a.id} is a phone-hero (it shows an app on a phone) — no --app passed, so it fell back to photo-hero (V2-1189). Pass --app if the business has an app.`);
      a.variant = 'photo-hero';
      /* The Patterns line was built before the gate — reword it here
         too, or the HTML head comment keeps claiming phone-hero and
         V2-1170 fails the page's own check against its own markers. */
      resolved.line = resolved.line.replace('→ phone-hero', '→ photo-hero (phone-hero gated, V2-1189)');
    }
  }
  /* Reference layout (§41): a reference whose registry entry
     records a layout mapping applies it here — references first,
     so it replaces any industry pattern on the same part, and the
     Patterns line is reworded to claim the reference, not the
     replaced pattern (V2-1170 checks the line against the page
     markers). A part with no recorded pattern gains the reference
     application instead, and leaves the gaps list. Store pages keep
     their fixed chrome, so the mapping stays a named gap there. */
  if (opts.reference && opts.reference.ref.layoutAppliesAs && !opts.ecommerce) {
    const m = opts.reference.ref.layoutAppliesAs;
    const prev = resolved.applied.find((a) => a.part === m.part);
    if (prev) {
      const oldSeg = `${m.part} ${prev.id} → ${prev.variant}`;
      console.log(`Reference layout: ${m.part} pattern ${prev.id} → ${prev.variant} replaced by reference ${opts.reference.id} → ${m.variant} (references first).`);
      prev.id = opts.reference.id;
      prev.variant = m.variant;
      resolved.line = resolved.line.replace(oldSeg, `${m.part} ${prev.id} → ${prev.variant}`);
    } else {
      resolved.applied.push({ part: m.part, id: opts.reference.id, variant: m.variant });
      resolved.line = resolved.line.replace(`${m.part} none recorded`, `${m.part} ${opts.reference.id} → ${m.variant}`);
      resolved.line = resolved.line.replace(/Gaps filled by vibe defaults: ([^.]*)\./, (full, list) => {
        const rest = list.split('; ').filter((g) => g !== m.part);
        return rest.length ? `Gaps filled by vibe defaults: ${rest.join('; ')}.` : 'Gaps filled by vibe defaults: none.';
      });
    }
  }
  opts.patterns = resolved;
  for (const a of resolved.applied) {
    if (a.part === 'hero') entry.hero = a.variant;
    if (a.part === 'navigation') entry.nav = a.variant;
    if (a.part === 'landing') entry.landing = a.variant;
    if (a.part === 'footer') entry.footer = a.variant;
    if (a.part === 'cta') entry.cta = a.variant;
  }
  /* The Patterns line was reworded inside the gate above when it
     fired, so print it as-is — rewording here again would claim a
     gate that never happened when --app was passed. */
  console.log(resolved.line);
}

/* Motion recipes (§41, take item 4): the reference's signature
 * recipe + supporters, from scripts/recipes.mjs. A recipe applies
 * only where its host exists on this page: the loop recipes
 * (marquee, endless-loop) need a landing signature section — and
 * one without ids, because the loop duplicates its content and a
 * duplicated id fails V2-1188 (the waitlist signature carries ids;
 * black-type-hero renders no signature section at all). The
 * entrance recipes replace the hero's default entrance; the rest
 * have hosts on every landing page. Landing only — a dashboard or
 * store page has no hosts for these. An unknown recipe id stops
 * the build: the registry is ours, a bad id is a repo bug, not a
 * gap. */
if (!opts.dashboard && !opts.ecommerce && opts.reference && opts.reference.ref.signature) {
  const ref = opts.reference.ref;
  const landing = (opts.patterns && opts.patterns.applied || []).find((a) => a.part === 'landing');
  const loopHost = !!(landing && landing.variant !== 'waitlist-photo-hero' && landing.variant !== 'black-type-hero');
  const wanted = [{ id: ref.signature, role: 'signature' }].concat((ref.supporters || []).map((id) => ({ id, role: 'supporter' })));
  const applied = [];
  const dropped = [];
  for (const w of wanted) {
    const recipe = getRecipe(w.id);
    if (!recipe) {
      console.error(`Error: unknown motion recipe "${w.id}" in the reference registry (see scripts/recipes.mjs).`);
      process.exit(2);
    }
    const needsLoop = w.id === 'marquee' || w.id === 'endless-loop';
    if (needsLoop && !loopHost) {
      dropped.push(`${w.id} (${w.role} — no landing signature to loop on this page)`);
      continue;
    }
    applied.push({ ...w, recipe });
  }
  opts.recipes = { applied, dropped, signature: ref.signature };
  const appliedNames = applied.map((a) => `${a.id} (${a.role})`).join(' + ');
  const droppedNames = dropped.length ? `; not applied: ${dropped.join('; ')}` : '';
  console.log(`Motion recipes: ${appliedNames || 'none'}${droppedNames}.`);
}

/* REDESIGN MODE (§40, V2-1193–V2-1194): reference-match first,
 * then build, then the slop re-check. When --redesign names the old
 * design, CHECK MODE runs on it first and its score + FAILs are the
 * baseline this redesign removes. The match line names what the new
 * design follows (reference, or vibe + theme + palette) before any
 * HTML is written, and the 7-step plan prints before the build, so
 * no workflow step is skipped silently. */
if (!opts.dashboard) {
  if (opts.redesignTarget) {
    const oldCheck = spawnSync(process.execPath, [join(repoRoot, 'scripts', 'check.mjs'), opts.redesignTarget, '--score'], { cwd: repoRoot, encoding: 'utf8' });
    const oldScore = (oldCheck.stdout || '').split('\n').find((l) => l.startsWith('Score:'));
    const oldFails = (oldCheck.stdout || '').split('\n').filter((l) => l.includes('FAIL')).slice(0, 5);
    if (oldCheck.status === 2 || !oldScore) {
      opts.redesignSummary = `Old design (${opts.redesignTarget}) could not be checked — redesign proceeds without a baseline score.`;
      console.log(`Redesign: old design ${opts.redesignTarget} could not be checked — no baseline score.`);
    } else {
      opts.redesignSummary = `Old design checked first (${opts.redesignTarget}): ${oldScore} — the FAILs below are what this redesign removes:\n${oldFails.map((f) => `- ${f.trim()}`).join('\n') || '- (no FAIL lines printed)'}`;
      console.log(`Redesign: old design ${opts.redesignTarget} — ${oldScore}`);
      for (const f of oldFails) console.log(`  Old FAIL: ${f.trim()}`);
    }
  }
  const matchBits = [];
  if (opts.reference) matchBits.push(`reference ${opts.reference.id} (${opts.reference.ref.name})`);
  matchBits.push(`vibe ${entry.id} (theme ${entry.source.slug || entry.source.kind})`);
  matchBits.push(paletteLine || `palette ${palette.dominant.hex} / ${palette.secondary.hex} / ${palette.accent.hex}`);
  if (opts.app) matchBits.push('app declared (--app)');
  console.log(`Redesign match: ${matchBits.join(' + ')} — layout, hero, sections and motion all follow this match (V2-1193).`);
  for (const line of landingWorkflowPlan(entry, palette, appliedByPart(opts)).lines) console.log(line);
}

/* Dashboard mode: the landing-page builder above cannot build a
 * dashboard, so --dashboard takes over here with its own template.
 * --data is required; --out is a directory (index.html + assets/). */
if (opts.dashboard) {
  if (!opts.dataFile) {
    console.error('Error: --dashboard needs --data <file.json> (leads + metrics, baked into the page).');
    process.exit(2);
  }
  if (!opts.out) {
    console.error('Error: --dashboard needs --out <dir> (index.html + assets/ are written there).');
    process.exit(2);
  }
  if (!Number.isFinite(opts.consultValue) || opts.consultValue <= 0) {
    console.error('Error: --consult-value must be a positive number (free consultation value in dollars).');
    process.exit(2);
  }
  /* Demo brand rule (Avinash, 2026-11-24; enforced 2026-11-29):
     the public demo was renamed to "RM Dental Studio" so the real
     clinic's name never appears on a public page. The v7 build copied
     --name from the v6 source file and shipped "Richmond Implant
     Studio" 5x, so --dashboard now defaults --name to "RM Dental
     Studio" and refuses any name containing "Richmond". The booking
     URLs keep their lowercase jarvis slug (functional, not a display
     name); the guard below is case-sensitive on purpose. */
  if (opts.name === 'Your business') opts.name = 'RM Dental Studio';
  if (/richmond/i.test(opts.name)) {
    console.error(`Error: --dashboard refuses the name "${opts.name}" — the public demo brand is "RM Dental Studio" (renamed 2026-11-24 so the real clinic name never appears on a public page). Pass --name "RM Dental Studio" or another neutral name.`);
    process.exit(2);
  }
  const slug = entry.source.slug;
  const theme = slug ? loadThemeTokens(slug) : null;
  if (!theme) {
    console.error(`Error: --dashboard needs the vibe entry's theme file (themes/${slug}/${slug}.md) for its tokens.`);
    process.exit(2);
  }
  let data;
  try {
    data = JSON.parse(readFileSync(opts.dataFile, 'utf8'));
  } catch (e) {
    console.error(`Error: cannot read --data file "${opts.dataFile}" (${e.message}).`);
    process.exit(2);
  }
  if (!Array.isArray(data.leads) || !data.metrics || !data.metrics.funnel || !data.metrics.priorityDist || !data.metrics.serviceDist) {
    console.error('Error: --data file must hold { leads: [...], metrics: { total, booked, showed, funnel, priorityDist, serviceDist }, generatedAt }.');
    process.exit(2);
  }
  const outDir = opts.out.endsWith('.html') ? dirname(opts.out) : opts.out;
  const outFile = join(outDir, 'index.html');
  const assetsDir = join(outDir, 'assets');
  const fontsDir = join(assetsDir, 'fonts');
  mkdirSync(fontsDir, { recursive: true });
  const display = parseFont(entry.fonts.display);
  const bodyF = parseFont(entry.fonts.body);
  const monoF = parseFont(entry.fonts.mono);
  const fontList = [];
  if (display) fontList.push({ family: display.family, weight: display.weight || 700 });
  if (bodyF) { fontList.push({ family: bodyF.family, weight: 400 }); fontList.push({ family: bodyF.family, weight: 500 }); fontList.push({ family: bodyF.family, weight: 700 }); }
  if (monoF) { fontList.push({ family: monoF.family, weight: 400 }); fontList.push({ family: monoF.family, weight: 500 }); }
  const fontCss = vendorFonts(fontList, fontsDir);
  if (!fontCss) console.log('Note: font download failed — using the Google Fonts link instead (local woff2 preferred).');
  /* C11 option (b): charts are hand-built SVG from dose tokens, so
     ECharts (1.12 MB for two simple charts) is gone. A stale copy
     from an older build is removed, never shipped. */
  const staleEcharts = join(assetsDir, 'echarts.min.js');
  if (existsSync(staleEcharts)) {
    rmSync(staleEcharts);
    console.log('Removed stale assets/echarts.min.js — charts are hand-built SVG now (C11 option b).');
  }
  const faviconSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="' + entry.palette.accent.hex + '"/><text x="32" y="43" font-family="sans-serif" font-size="30" font-weight="700" fill="' + entry.palette.dominant.hex + '" text-anchor="middle">R</text></svg>';
  writeFileSync(join(assetsDir, 'favicon.svg'), faviconSvg, 'utf8');
  /* Lenis smooth scroll (MIT 1.3.29; references/motion.md) — vendored
     by the shared vendorLenis helper (§32): the local libs checkout
     first, then the jsdelivr CDN download, then native
     scroll-behavior with a printed note — never a silent swap,
     never a broken page. */
  const lenis = vendorLenis(assetsDir);
  if (!lenis) console.log('Note: Lenis not available — smooth scrolling falls back to native scroll-behavior (references/motion.md).');
  let og = false;
  const ogSrc = join(repoRoot, 'themes', slug, `${slug}.jpg`);
  if (existsSync(ogSrc)) {
    copyFileSync(ogSrc, join(assetsDir, 'og.jpg'));
    og = true;
  }
  const plan = designWorkflowPlan(entry, palette);
  for (const line of plan.lines) console.log(line);
  const html = buildDashboard(entry, opts, data, theme, { fontCss, og, lenis, workflowNote: plan.note });
  // Brand guard: the real clinic name must never reach a public page.
  // Case-sensitive on purpose — the booking URLs carry the lowercase
  // jarvis slug, which is functional, not a display name.
  const leakLine = html.split('\n').find((l) => l.includes('Richmond'));
  if (leakLine) {
    console.error(`Error: generated dashboard still contains "Richmond": ${leakLine.trim().slice(0, 120)} — the demo brand is "RM Dental Studio". Fix the template or --name and regenerate.`);
    process.exit(2);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, html, 'utf8');
  const cleanLeads = data.leads.map((l) => ({ ...l, phone: fmtPhone(l.phone) }));
  const cleanData = { leads: cleanLeads, metrics: { total: data.metrics.total, booked: data.metrics.booked, showed: data.metrics.showed, funnel: data.metrics.funnel, priorityDist: data.metrics.priorityDist, serviceDist: data.metrics.serviceDist }, generatedAt: data.generatedAt };
  writeFileSync(join(assetsDir, 'data.json'), JSON.stringify(cleanData, null, 2), 'utf8');
  console.log(`Vibe: ${entry.id} (${entry.industry})`);
  console.log(`Theme: ${entry.source.slug} — ${entry.source.file} (tokens verbatim)`);
  console.log(paletteLine || `Palette: ${entry.palette.dominant.hex} / ${entry.palette.secondary.hex} / ${entry.palette.accent.hex}`);
  console.log(`Dashboard data: ${data.leads.length} leads, ${data.metrics.booked} booked, ${data.metrics.showed} showed (from ${opts.dataFile}); free consultation value ${data.metrics.booked} x $${opts.consultValue} = $${(data.metrics.booked * opts.consultValue).toLocaleString('en-US')}; pipeline field stripped, never shown.`);
  console.log(`Wrote: ${outFile}`);
  const check = spawnSync(process.execPath, [join(repoRoot, 'scripts', 'check.mjs'), outFile, '--score'], { cwd: repoRoot, encoding: 'utf8' });
  const scoreLine = (check.stdout || '').split('\n').find((l) => l.startsWith('Score:'));
  if (scoreLine) console.log(scoreLine);
  if (check.status !== 0) {
    const fails = (check.stdout || '').split('\n').filter((l) => l.includes('FAIL')).slice(0, 5);
    for (const f of fails) console.log(f);
    console.log('The generated page does not pass its own check — see the failures above.');
    process.exit(1);
  }
  /* First-impressions gate (V2, §26): nav icons, loading/entrance
     state, smooth scroll with reveals, motion plan, no blank first
     paint, content without JS. FAIL items fail the build; WARN items
     print a named warning. References are for APPLYING, not storing. */
  const gate = firstImpressionsGate(html);
  for (const r of gate.results) {
    console.log(`Gate ${r.pass ? 'PASS' : r.level}: ${r.label} — ${r.detail}`);
  }
  console.log(`First-impressions gate: ${gate.score}`);
  if (!gate.pass) {
    console.log('The generated page fails the first-impressions gate — see the FAIL items above.');
    process.exit(1);
  }
  process.exit(0);
}

/* --products, --sale-ends and --announcement only make sense for a
 * store page — without --ecommerce they would be silently ignored,
 * so the command says so instead. */
if (!opts.ecommerce && (opts.productsFile || opts.saleEnds || opts.announcement)) {
  console.error('Error: --products, --sale-ends and --announcement need --ecommerce (they describe a store page).');
  process.exit(2);
}
if (opts.assetsFile && opts.ecommerce) {
  console.error('Error: --assets is for landing pages — a store takes its images from --products.');
  process.exit(2);
}
if (opts.copyFile && opts.ecommerce) {
  console.error('Error: --copy is for landing pages — a store takes its copy from --products.');
  process.exit(2);
}

const outFile = opts.out || join(repoRoot, 'generated', `${entry.id}.html`);
let storeNotes = [];
let motionNotes = [];
let copyLine = null;
let html;
let fontsNote;
let buttonRatio;
if (opts.ecommerce) {
  /* Store mode (V2-1145): the brief's sections, not the services
   * scaffold. --products is optional — without it the store chrome
   * renders and the product sections are omitted with a named note. */
  const store = opts.productsFile
    ? loadProducts(opts.productsFile, dirname(outFile))
    : { products: [], saleEnds: null, announcement: null, collections: [], testimonials: [], faqs: [] };
  if (opts.saleEnds) {
    if (Number.isNaN(Date.parse(opts.saleEnds))) {
      console.error(`Error: --sale-ends "${opts.saleEnds}" is not a date — use an ISO date, e.g. "2026-12-15T23:59:59Z".`);
      process.exit(2);
    }
    store.saleEnds = opts.saleEnds;
  }
  if (opts.announcement) store.announcement = opts.announcement;
  const built = buildStore(entry, opts, outFile, palette, paletteLine, store);
  html = built.html;
  fontsNote = built.fontsNote;
  buttonRatio = built.buttonRatio;
  storeNotes = built.notes;
  motionNotes = built.motionNotes;
} else {
  ({ html, fontsNote, buttonRatio, motionNotes, copyLine } = buildPage(entry, opts, outFile, palette, paletteLine));
}
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, html, 'utf8');

/* §39 (V2-1191): the wireframe ships with the page — the complete
   design brief for the collaborating agent, written beside the HTML
   in the workflow order, with one image slot per section. */
const wireframeGaps = [];
if (opts.patterns) {
  for (const g of opts.patterns.gaps || []) wireframeGaps.push(`${g}: no recorded pattern — vibe default.`);
  for (const t of opts.patterns.typeGaps || []) wireframeGaps.push(`${t.part} (${t.id}): recorded pattern has no template variant yet — vibe default.`);
}
const wireframeFile = /\.html$/i.test(outFile) ? outFile.replace(/\.html$/i, '-wireframe.md') : `${outFile}-wireframe.md`;
writeFileSync(wireframeFile, buildWireframe(entry, opts, palette, appliedByPart(opts), wireframeGaps), 'utf8');
console.log(`Wrote wireframe: ${wireframeFile}`);

console.log(`Vibe: ${entry.id} (${entry.industry})`);
console.log(`Theme: ${entry.source.slug ?? entry.source.kind} — ${entry.source.file}`);
console.log(paletteLine || `Palette: ${entry.palette.dominant.hex} / ${entry.palette.secondary.hex} / ${entry.palette.accent.hex}`);
console.log(`CTA button text contrast: ${buttonRatio.toFixed(2)}:1 (needs 4.5:1)`);
if (fontsNote.length > 0) {
  for (const n of fontsNote) console.log(`Note: ${n}.`);
}
if (storeNotes.length > 0) {
  for (const n of storeNotes) console.log(`Note: ${n}`);
}
if (motionNotes.length > 0) {
  for (const n of motionNotes) console.log(`Note: ${n}`);
}
if (!/og:image/.test(html)) {
  console.log('Note: no og:image — the theme has no reference photo and no product photo was supplied; add one for social shares (V2-196).');
}
console.log(`Wrote: ${outFile}`);
if (copyLine) console.log(copyLine);

const check = spawnSync(process.execPath, [join(repoRoot, 'scripts', 'check.mjs'), outFile, '--score'], {
  cwd: repoRoot,
  encoding: 'utf8',
});
const scoreLine = (check.stdout || '').split('\n').find((l) => l.startsWith('Score:'));
if (scoreLine) console.log(scoreLine);
if (check.status !== 0) {
  const fails = (check.stdout || '').split('\n').filter((l) => l.includes('FAIL')).slice(0, 5);
  for (const f of fails) console.log(f);
  console.log('The generated page does not pass its own check — see the failures above.');
  process.exit(1);
}
/* First-impressions gate, landing mode (GAP-3, §31): before §31 the
 * landing branch never called the gate, so a landing page scored
 * 0/6 while its own check called it "ship it". FAIL items fail the
 * build, same as the dashboard branch. */
const gate = firstImpressionsGate(html, { mode: 'landing' });
for (const r of gate.results) {
  console.log(`Gate ${r.pass ? 'PASS' : r.level}: ${r.label} — ${r.detail}`);
}
console.log(`First-impressions gate: ${gate.score}`);
if (!gate.pass) {
  console.log('The generated page fails the first-impressions gate — see the FAIL items above.');
  process.exit(1);
}
/* Slop re-check loop (§40, V2-1194): check + gate are the first two
 * passes of the loop, and they passed. The loop is not done until
 * `v2 deep` runs too — fix any FAIL it finds (in the generator or
 * the content, never a silent waiver) and re-run generate, check,
 * gate, deep until all pass. */
console.log(`Slop re-check (V2-1194): v2 check passed and the first-impressions gate passed — next run \`v2 deep ${outFile}\`, fix any FAIL it finds, and re-run generate, check, gate, deep until all pass.`);

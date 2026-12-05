#!/usr/bin/env node
/* V2 CSS parser - v0.5.0 (staging).
 * Zero dependencies, pure Node 18+.
 * Turns a CSS source into rules with their declarations and file
 * line numbers, so the checker can run its CSS rules on real
 * declarations instead of raw text. That fixes two blind spots of
 * the old line regexes: a gradient or shadow written inside a
 * comment or a string no longer trips a check, and nested rules,
 * @media blocks and @keyframes are read the way the browser
 * reads them.
 *
 * What it handles:
 * - comments, stripped in a way that keeps line numbers right
 *   (a /* inside a string is string content, not a comment)
 * - nested selectors, including & (resolved against the parent)
 * - @media, @supports, @layer, @container and @scope blocks
 *   (a @media block inside a rule applies to that rule)
 * - @keyframes: each step (from, to, 50%) comes back as a rule
 *   with keyframes set to the animation name
 * - @font-face, @page and @theme blocks
 * - several selectors on one rule, values that span lines,
 *   strings and url(...) values that hold ; { } or :
 *
 * What it does not do: it never throws. Malformed CSS is skipped
 * and the rules found so far are returned, so a broken stylesheet
 * can never crash a scan.
 *
 * Shape:
 *   parseCss(source, file, lineOffset) -> { rules }
 *   rule: { selector, declarations, media, keyframes, line, file }
 *   declaration: { prop, value, line }
 *   media is the @media query (or null), keyframes is the
 *   animation name (or null), line is 1-based in the original
 *   file (lineOffset shifts it for <style> blocks).
 *   parseDeclarations(source, file, lineOffset) -> [declaration]
 *   parses a bare declaration list, for inline style="..." values.
 */

function skipString(src, i) {
  const q = src[i];
  let j = i + 1;
  while (j < src.length && src[j] !== q) {
    if (src[j] === '\\') j++;
    j++;
  }
  return Math.min(j + 1, src.length);
}

/* Strip /* ... *\/ comments, replacing each one with spaces while
 * keeping its newlines, so every line below it keeps its number.
 * Strings are copied untouched: a /* inside one is content. */
function stripComments(src) {
  let out = '';
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === '"' || c === "'") {
      const end = skipString(src, i);
      out += src.slice(i, end);
      i = end;
    } else if (c === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      const stop = end === -1 ? src.length : end + 2;
      out += src.slice(i, stop).replace(/[^\n]/g, ' ');
      i = stop;
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

/* 1-based line number for a character position, plus lineOffset. */
function makeLineOf(src, lineOffset) {
  const nl = [];
  for (let i = 0; i < src.length; i++) if (src[i] === '\n') nl.push(i);
  return (pos) => {
    let lo = 0, hi = nl.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (nl[mid] < pos) lo = mid + 1;
      else hi = mid;
    }
    return lo + 1 + lineOffset;
  };
}

/* Index of the closing brace that matches the { at open, or the
 * end of the source when the braces never balance. */
function matchBrace(src, open) {
  let depth = 0;
  let i = open;
  while (i < src.length) {
    const c = src[i];
    if (c === '"' || c === "'") { i = skipString(src, i); continue; }
    if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return src.length;
}

/* Split on a separator that sits at paren depth 0 and outside
 * strings, so ; inside url(...) or "..." never splits. */
function splitTopLevel(text, sep) {
  const parts = [];
  let depth = 0, start = 0, i = 0;
  while (i < text.length) {
    const c = text[i];
    if (c === '"' || c === "'") { i = skipString(text, i); continue; }
    if (c === '(') depth++;
    else if (c === ')') depth = Math.max(0, depth - 1);
    else if (c === sep && depth === 0) {
      parts.push(text.slice(start, i));
      start = i + 1;
    }
    i++;
  }
  parts.push(text.slice(start));
  return parts;
}

/* Index of the first : at paren depth 0 outside strings, or -1. */
function firstTopColon(text) {
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"' || c === "'") { i = skipString(text, i) - 1; continue; }
    if (c === '(') depth++;
    else if (c === ')') depth = Math.max(0, depth - 1);
    else if (c === ':' && depth === 0) return i;
  }
  return -1;
}

/* One "prop: value" chunk into a declaration, or null when the
 * chunk is not a declaration. pos is the chunk start, used for
 * the line number. */
function parseDecl(chunk, pos, lineOf) {
  const idx = firstTopColon(chunk);
  if (idx <= 0) return null;
  const prop = chunk.slice(0, idx).trim().toLowerCase();
  if (!/^-{0,2}[a-z]/.test(prop) || /[{};]/.test(prop)) return null;
  const value = chunk.slice(idx + 1).trim().replace(/!important\s*$/i, '').trim();
  if (!value) return null;
  return { prop, value, line: lineOf(pos) };
}

/* Resolve a nested selector against its parent: & becomes the
 * parent, anything else hangs off it. A parent with commas is
 * wrapped in :is(...) so "a, b" plus ".c" stays one selector. */
function nestSel(child, parent) {
  const p = parent.includes(',') ? `:is(${parent})` : parent;
  return child
    .split(/,(?![^(]*\))/)
    .map((part) => {
      const t = part.trim();
      return t.includes('&') ? t.replace(/&/g, p) : `${p} ${t}`;
    })
    .join(', ');
}

export function parseCss(source, file = '', lineOffset = 0) {
  const rules = [];
  try {
    const src = stripComments(String(source ?? ''));
    const lineOf = makeLineOf(src, lineOffset);
    const isWs = (c) => c === ' ' || c === '\n' || c === '\t' || c === '\r' || c === '\f';

    /* Walk one block level. Returns the declarations found at this
     * level (they belong to the rule that opened this block); every
     * nested rule is pushed onto rules as it is found. */
    function walk(start, end, media, keyframes, parentSel) {
      const decls = [];
      let i = start;
      while (i < end) {
        while (i < end && (isWs(src[i]) || src[i] === ';')) i++;
        if (i >= end) break;
        let j = i, depth = 0, delim = -1;
        while (j < end) {
          const c = src[j];
          if (c === '"' || c === "'") { j = skipString(src, j); continue; }
          if (c === '(') depth++;
          else if (c === ')') depth = Math.max(0, depth - 1);
          else if (depth === 0 && (c === '{' || c === ';' || c === '}')) { delim = j; break; }
          j++;
        }
        if (delim === -1) {
          const d = parseDecl(src.slice(i, end), i, lineOf);
          if (d) decls.push(d);
          break;
        }
        const prelude = src.slice(i, delim).trim();
        const ch = src[delim];
        if (ch === ';') {
          const d = parseDecl(prelude, i, lineOf);
          if (d) decls.push(d);
          i = delim + 1;
          continue;
        }
        if (ch === '}') {
          const d = parseDecl(prelude, i, lineOf);
          if (d) decls.push(d);
          break;
        }
        // ch === '{': prelude is a selector or an at-rule.
        const close = matchBrace(src, delim);
        const blockEnd = Math.min(close, end);
        if (!prelude) { i = blockEnd + 1; continue; }
        if (prelude.startsWith('@')) {
          const low = prelude.toLowerCase();
          if (/^@media\b/.test(low)) {
            const query = prelude.replace(/^@media\b/i, '').trim();
            const inner = walk(delim + 1, blockEnd, query, keyframes, parentSel);
            if (parentSel && inner.length) {
              rules.push({ selector: parentSel, declarations: inner, media: query, keyframes: keyframes || null, line: lineOf(i), file });
            }
          } else if (/^@(-webkit-)?keyframes\b/.test(low)) {
            const name = prelude.replace(/^@(-webkit-)?keyframes\b/i, '').trim() || 'anon';
            walk(delim + 1, blockEnd, media, name, null);
          } else if (/^@(supports|layer|container|scope)\b/.test(low)) {
            const inner = walk(delim + 1, blockEnd, media, keyframes, parentSel);
            if (parentSel && inner.length) {
              rules.push({ selector: parentSel, declarations: inner, media: media || null, keyframes: keyframes || null, line: lineOf(i), file });
            }
          } else if (/^@font-face\b/.test(low)) {
            const inner = walk(delim + 1, blockEnd, media, null, null);
            rules.push({ selector: '@font-face', declarations: inner, media: media || null, keyframes: null, line: lineOf(i), file });
          } else if (/^@page\b/.test(low)) {
            const inner = walk(delim + 1, blockEnd, media, null, null);
            rules.push({ selector: '@page', declarations: inner, media: media || null, keyframes: null, line: lineOf(i), file });
          } else if (/^@theme\b/.test(low)) {
            const inner = walk(delim + 1, blockEnd, media, null, null);
            rules.push({ selector: '@theme', declarations: inner, media: media || null, keyframes: null, line: lineOf(i), file });
            walk(delim + 1, blockEnd, media, keyframes, null);
          } else {
            // Unknown at-rule with a block: walk inside it so any
            // nested rules are still found.
            walk(delim + 1, blockEnd, media, keyframes, parentSel);
          }
        } else {
          const sel = keyframes ? prelude : (parentSel ? nestSel(prelude, parentSel) : prelude);
          const inner = walk(delim + 1, blockEnd, media, keyframes, keyframes ? null : sel);
          rules.push({ selector: sel, declarations: inner, media: media || null, keyframes: keyframes || null, line: lineOf(i), file });
        }
        i = blockEnd + 1;
      }
      return decls;
    }

    walk(0, src.length, null, null, null);
  } catch {
    // Malformed input never crashes the scan: return what was found.
  }
  return { rules };
}

/* A declaration value with its string contents blanked out, so a
 * check never fires on words inside "..." or '...': a gradient
 * named in a content: string is not a gradient on the page, and a
 * hex inside a url("...") is image data, not a colour literal. */
export function valueWithoutStrings(value) {
  let out = '';
  let i = 0;
  while (i < value.length) {
    const c = value[i];
    if (c === '"' || c === "'") {
      i = skipString(value, i);
      out += '""';
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

/* Parse a bare declaration list, for inline style="..." values. */
export function parseDeclarations(source, file = '', lineOffset = 0) {
  const out = [];
  try {
    const src = stripComments(String(source ?? ''));
    const lineOf = makeLineOf(src, lineOffset);
    let base = 0;
    for (const chunk of splitTopLevel(src, ';')) {
      const d = parseDecl(chunk, base, lineOf);
      if (d) out.push(d);
      base += chunk.length + 1;
    }
  } catch {
    // Same promise as parseCss: never throw.
  }
  return out;
}

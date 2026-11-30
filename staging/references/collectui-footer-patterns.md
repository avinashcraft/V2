# CollectUI — Footer Patterns (§33 + live-browser fill)

Source: https://collectui.com/designs/footer-ui-design-inspiration
("Footer UI Design Inspiration")
Harvested: 2026-11-30 (text fetch, §33 — 0 designs) + live-browser fill 2026-11-30 (24 designs).
Machine-readable index: `industry-patterns.json` (v2).

## What this collection is

CollectUI's footer category: footer takes from interface shots and
motion clips designers post on X. Same gallery, same rules as the
other four files: links + extracted design language only, no images
copied into this repo.

## Live-browser harvest (2026-11-30) — 24 designs, page 1 only

The footer category page was opened in a live browser, scrolled fully,
and all 24 designs on page 1 opened and recorded in detail. The
category has 3 pages; pages 2–3 were NOT covered. No design states any
font family ("not stated" for all 24); no hex values published or
verifiably sampleable (colours descriptive only). All 24 source links
are X posts — no Dribbble link for any.

**Recurring pattern across the 24:** giant (often cropped) wordmark +
sitemap columns, frequently a dark band; a newsletter + CTA band above
the footer is common.

**Honest limit:** the full per-design detail of the footer handoff was
compacted out of the conversation before the fill, and it is not
recoverable from the database (checked: no stored copy). What survives
is the 17 designs identified by name below + the industry counts. The
other 7 of the 24 are recorded here as "unverified (detail not
preserved)" — never reconstructed or guessed. Exact design-page URLs
are likewise not preserved for any footer design (the category URL
must not be treated as a design URL).

| # | Design | Designer | Industry | Footer type | Distinct |
|---|---|---|---|---|---|
| — | Solmara | Erfan Bashiri | finance (bank) | red-band bank footer | Red band footer for a bank |
| — | Flashnet | Emir Ayaz | finance (payments) | minimal black footer | Minimal black payments footer |
| — | BLUM Agency | Kuba | agency | big CTA + sitemap | Big-CTA + sitemap agency footer — RECORDED as the agency footer pattern (`collectui-footer-agency-01`) |
| — | "rift" studio | Pranav | agency | illustrated editorial footer | Illustrated editorial studio footer |
| — | Oobi | Adi | agency | character footer | Character-led footer |
| — | Particle | Kyle Anthony Miller | AI tools | giant striped wordmark | Giant striped wordmark — RECORDED as the ai-tools footer pattern (`collectui-footer-ai-tools-01`) |
| — | Ascend AI | Stefan | AI tools | giant wordmark | Giant wordmark footer |
| — | Tired AI | Moein | AI tools | newsletter + sitemap | Newsletter + sitemap footer |
| — | wandor (×3 posts: static, interactive stickers, full landing page) | Harshit @oiharshit | travel | landmark-band footer | All three travel footers in the 24 are the same wandor landmark-band footer — RECORDED as the travel footer pattern (`collectui-footer-travel-01`) |
| — | "sequel" | Pranav | shopping | newsletter + sitemap, deep-blue with mountain line-art | Deep-blue newsletter + sitemap with mountain line-art — RECORDED as the shopping footer pattern (`collectui-footer-shopping-01`) |
| — | Mobbin | Jiho Lim | SaaS | giant cropped wordmark | Giant cropped wordmark — RECORDED as the saas footer pattern (`collectui-footer-saas-01`) |
| — | Ironclad Labs | Kartik Bansal | SaaS | sitemap + gradient wave | Sitemap columns + gradient wave |
| — | Altura | Kevser | unverified | giant wordmark | Giant wordmark footer |
| — | "mote" | Marcel | unverified | metallic wordmark | Metallic wordmark footer |
| — | Good Fella | Julian Fella | unverified | ASCII-shader footer | ASCII-shader footer |
| — | (7 further designs) | (not preserved) | unverified | (not preserved) | Page-1 designs whose per-design detail did not survive compaction — counted in the 24, not reconstructed |

Industries actually shown: finance ×2, agency ×several, AI tools ×3,
travel ×3 (all wandor), shopping ×1, SaaS ×2, plus the unverified
ones above.

## Industry patterns recorded (footer)

- **shopping** — `collectui-footer-shopping-01` ("sequel", Pranav).
- **saas** — `collectui-footer-saas-01` (Mobbin, Jiho Lim).
- **finance** — `collectui-footer-finance-01` (Solmara, Erfan Bashiri).
- **travel** — `collectui-footer-travel-01` (wandor, Harshit @oiharshit).
- **agency** — `collectui-footer-agency-01` (BLUM Agency, Kuba).
- **ai-tools** — `collectui-footer-ai-tools-01` (Particle, Kyle Anthony Miller).
- Every other industry — no recorded footer pattern yet. The
  generate renders the standard footer for every industry and says
  the CollectUI footer pattern is unrecorded (V2-1164, V2-1166).

## §33 text-fetch record (retained — 0 designs, honest empty table)

Same SPA wall, worse index coverage: ~23 varied `browser.search`
queries (plain, quoted-slug, `site:` operator, newsletter / sitemap /
minimal / big-CTA / giant-wordmark terms, SaaS / ecommerce / food /
finance / agency industries, `cdn.collectui.com` and video angles)
returned **not one URL under
`/designs/footer-ui-design-inspiration/<uuid>`**. The footer category
page fetch returns only the sponsor/ad shell. Two known-good
individual CollectUI design URLs from other categories (WebGL,
Branding) were fetched as controls — they return the shell too, so
even a correct URL yields nothing to a text fetcher.

Result: **0 designs verified by text fetch.** Nothing was invented to
fill the table — it was empty on purpose, and the live-browser fill
above is what filled it. One third-party, unverified count claim
exists: a GitHub doc (rakshit-737/portfolio, pulled from collectui.com
2026-09-07) lists the Footer category at **47 designs**. The live
harvest found 3 pages on the category (24 on page 1); the 47-count
claim is now superseded by the live count of pages, not verified
against it.

## What to take from it (apply, not store)

- Footer types the library is built to recognise (once seen, not
  before): minimal, big CTA, sitemap / multi-column, newsletter /
  signup, giant wordmark, dark band. Only a type with an existing
  generator variant is applied (V2-1164 — today the generator has
  one standard footer, so every recorded type is a named gap until a
  variant exists); a type is never silently remapped to the standard
  footer as if it were that type.
- The dominant live pattern — giant (often cropped) wordmark +
  sitemap columns, frequently a dark band — is the first footer
  variant worth building when a variant is ordered (not yet ordered).
- Remaining coverage gap: footer pages 2–3 (48 designs) not covered.

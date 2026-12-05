# V2 color combinations (DRAFT, staging only)

Status: DRAFT — local staging only, NOT on GitHub. Avinash's own color
combinations for V2 themes. More combinations will be added as he sends
them.

Machine-readable twin: `color-combos.json` (same folder), built by
`staging/scripts/combos-to-json.mjs` from this file — edit this file,
then re-run the script; never hand-edit the JSON. `v2 color` reads the
JSON; `v2 generate --combo <id>` / `--color <words>` uses it.

## Ordering convention (Avinash, locked 2026-11-26)

- **Two-color combination:** the first color is the dominant, the second
  is the secondary. There is NO third color — the agent must never invent
  one (see V2-321).
- **60-30-10 combination:** the first color is 60 (dominant), the second
  is 30 (secondary), the third is 10 (accent). Order in the list IS the
  ratio — read it left to right.
- Every combination lists its colors in this order. Never reorder them.

## Two-color combinations

### 1. Crimson + Ivory

| Role | Name | Hex |
| --- | --- | --- |
| Dominant | Deep Crimson Burgundy | `#790B13` |
| Secondary | Warm Ivory Cream | `#FFF0DC` |

Use: dark, rich, editorial. Crimson carries the page; ivory is the
ground and the text surface. No third color — a bright accent would
break the mood.

### 2. Neon Yellow + Cobalt

| Role | Name | Hex |
| --- | --- | --- |
| Dominant | Vibrant Neon Yellow | `#F5FF00` |
| Secondary | Electric Cobalt Blue | `#0864E8` |

Use: loud, electric, high-contrast. Yellow is the ground and the shout;
cobalt is the ink, the buttons, the structure. No third color — the pair
is already at maximum energy.

### 3. Sage Ivory + Forest Sage

| Role | Name | Hex |
| --- | --- | --- |
| Dominant | Pale Sage Ivory | `#E5E8CE` |
| Secondary | Muted Forest Sage | `#789575` |

Use: calm, natural, quiet. Pale sage ivory is the ground; forest sage
is the ink and the structure. No third color — the softness is the
point.

## 60-30-10 combinations

61 combinations from Avinash's screenshots, 2026-11-29 — verified by direct reads of each
screenshot file (three workers, upscaled crops where unclear). Every hex is exactly as
printed; nothing was re-decided or "improved" (V2-1064). Order is 60 / 30 / 10, top to
bottom as shown. Contrast figures are WCAG ratios computed by
`staging/scripts/contrast-combos.mjs` from the printed hexes only.

### C-01. Coastal Teal Blue + Classic Crimson Red + Warm Cocoa Brown

Source: `Screenshot_2026-11-29_001521.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Coastal Teal Blue | `#1886A6` |
| 30 | Classic Crimson Red | `#D71927` |
| 10 | Warm Cocoa Brown | `#8B5A2C` |

Contrast (WCAG, script-computed): best text pairing Coastal Teal Blue (60%) on Warm Cocoa Brown (10%) = 1.39:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

### C-02. Dreamy Lavender Purple + Soft Baby Pink + Pastel Butter Yellow

Source: `Screenshot_2026-11-29_001534.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Dreamy Lavender Purple | `#AFA0D2` |
| 30 | Soft Baby Pink | `#E9B5D5` |
| 10 | Pastel Butter Yellow | `#FFE19A` |

Contrast (WCAG, script-computed): best text pairing Dreamy Lavender Purple (60%) on Pastel Butter Yellow (10%) = 1.88:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

### C-03. Jet Black + Vibrant Hot Pink + Electric Cyan Blue

Source: `Screenshot_2026-11-29_001545.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Jet Black | `#080808` |
| 30 | Vibrant Hot Pink | `#F51A3B` |
| 10 | Electric Cyan Blue | `#00B9F1` |

Contrast (WCAG, script-computed): best text pairing Jet Black (60%) on Electric Cyan Blue (10%) = 8.78:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-04. Warm Light Grey + Jet Black + Pixel Effect

Source: `Screenshot_2026-11-29_001604.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Warm Light Grey | `#D6D2CB` |
| 30 | Jet Black | `#080808` |
| 10 | Pixel Effect | `#D9FF36` |

Contrast (WCAG, script-computed): best text pairing Jet Black (30%) on Pixel Effect (10%) = 17.46:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.
Note: effect name, carries a hex as printed.

### C-05. Sky Blue + Vibrant Crimson Red + Blur Effect

Source: `Screenshot_2026-11-29_001619.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Sky Blue | `#419BD3` |
| 30 | Vibrant Crimson Red | `#D71927` |
| 10 | Blur Effect | — (no hex) |

Contrast (WCAG, script-computed): best text pairing Sky Blue (60%) on Vibrant Crimson Red (30%) = 1.69:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.
Note: effect, not a colour; no hex.

### C-06. Midnight Black + Frost White + Neon Lime Green

Source: `Screenshot_2026-11-29_001659.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Midnight Black | `#050606` |
| 30 | Frost White | `#F5F3EF` |
| 10 | Neon Lime Green | `#C8FF00` |

Contrast (WCAG, script-computed): best text pairing Midnight Black (60%) on Frost White (30%) = 18.31:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-07. Deep Sage Green + Warm Ivory + Vibrant Vermilion Red

Source: `Screenshot_2026-11-29_001713.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Deep Sage Green | `#4B5A50` |
| 30 | Warm Ivory | `#F1EEE3` |
| 10 | Vibrant Vermilion Red | `#F20B0B` |

Contrast (WCAG, script-computed): best text pairing Deep Sage Green (60%) on Warm Ivory (30%) = 6.28:1. 2 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-08. Black + White + Cobalt Blue Deep

Source: `Screenshot_2026-11-29_001734.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Black | `#000000` |
| 30 | White | `#FFFFFF` |
| 10 | Cobalt Blue Deep | `#2C34BD` |

Contrast (WCAG, script-computed): best text pairing Black (60%) on White (30%) = 21.00:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-09. Burgundy Burgundy + Cream + Dusty Pink

Source: `Screenshot_2026-11-29_001742.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Burgundy Burgundy | `#722F37` |
| 30 | Cream | `#F8F4E7` |
| 10 | Dusty Pink | `#D7A7B0` |

Contrast (WCAG, script-computed): best text pairing Burgundy Burgundy (60%) on Cream (30%) = 8.77:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-10. Powder Blue + Soft Lavender White + Warm Sunset Peach

Source: `Screenshot_2026-11-29_001805.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Powder Blue | `#8DB9F0` |
| 30 | Soft Lavender White | `#E0E8F8` |
| 10 | Warm Sunset Peach | `#F5B8D2` |

Contrast (WCAG, script-computed): best text pairing Powder Blue (60%) on Soft Lavender White (30%) = 1.65:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.
Note: corrected from draft #F0B8D2, verified 3 ways.

### C-11. Deep Midnight Teal + Soft Pearl + Vibrant Neon Lime

Source: `Screenshot_2026-11-29_001820.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Deep Midnight Teal | `#0B304B` |
| 30 | Soft Pearl | `#F2F0E9` |
| 10 | Vibrant Neon Lime | `#8BF12F` |

Contrast (WCAG, script-computed): best text pairing Deep Midnight Teal (60%) on Soft Pearl (30%) = 11.97:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-12. Deep Graphite + Soft Cloud White + Sunshine Yellow

Source: `Screenshot_2026-11-29_001837.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Deep Graphite | `#1C1D2D` |
| 30 | Soft Cloud White | `#F3F4F1` |
| 10 | Sunshine Yellow | `#FFC928` |

Contrast (WCAG, script-computed): best text pairing Deep Graphite (60%) on Soft Cloud White (30%) = 15.06:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-13. JET BLACK + MUTED MOSS GREEN + NEON EMERALD GREEN

Source: `Screenshot_2026-11-29_001852.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | JET BLACK | `#000000` |
| 30 | MUTED MOSS GREEN | `#6D8F63` |
| 10 | NEON EMERALD GREEN | `#39FF88` |

Contrast (WCAG, script-computed): best text pairing JET BLACK (60%) on NEON EMERALD GREEN (10%) = 15.83:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-14. MINT GREEN + PURE BLACK + VIVID RED

Source: `Screenshot_2026-11-29_001905.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | MINT GREEN | `#39F0AE` |
| 30 | PURE BLACK | `#000000` |
| 10 | VIVID RED | `#FF0000` |

Contrast (WCAG, script-computed): best text pairing MINT GREEN (60%) on PURE BLACK (30%) = 14.25:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-15. FIERY ORANGE + SUNSHINE YELLOW + JET BLACK + NEON LIME GREEN (split, left/right)

Source: `Screenshot_2026-11-29_001921.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | FIERY ORANGE | `#F04D00` |
| 30 | SUNSHINE YELLOW | `#FFD91A` |
| 10 | JET BLACK | `#000000` |
| 10 | NEON LIME GREEN (split, left/right) | `#D0F030` |

Contrast (WCAG, script-computed): best text pairing JET BLACK + NEON LIME GREEN (split, left/right) (10%) on NEON LIME GREEN (split, left/right) (10%) = 16.19:1. 6 pairing(s) reach 4.5:1, 6 reach 3:1.
Note: 10% split in two side by side.

### C-16. Midnight Black + Pure White + Vibrant Golden Yellow

Source: `Screenshot_2026-11-29_001936.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Midnight Black | `#08090B` |
| 30 | Pure White | `#F5F3EF` |
| 10 | Vibrant Golden Yellow | `#FFC900` |

Contrast (WCAG, script-computed): best text pairing Midnight Black (60%) on Pure White (30%) = 17.97:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-17. Soft Ivory + Midnight Black + Neon Lime Green

Source: `Screenshot_2026-11-29_001953.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Soft Ivory | `#FAF8F3` |
| 30 | Midnight Black | `#08090B` |
| 10 | Neon Lime Green | `#CDF22B` |

Contrast (WCAG, script-computed): best text pairing Soft Ivory (60%) on Midnight Black (30%) = 18.77:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-18. Warm Ivory + Deep Teal Green + Coral Orange

Source: `Screenshot_2026-11-29_002008.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Warm Ivory | `#F3EEE8` |
| 30 | Deep Teal Green | `#17645F` |
| 10 | Coral Orange | `#FF6845` |

Contrast (WCAG, script-computed): best text pairing Warm Ivory (60%) on Deep Teal Green (30%) = 6.02:1. 2 pairing(s) reach 4.5:1, 2 reach 3:1.

### C-19. Powder Blue + Pure White + Vibrant Racing Orange

Source: `Screenshot_2026-11-29_002023.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Powder Blue | `#A8C9C8` |
| 30 | Pure White | `#FFFFFF` |
| 10 | Vibrant Racing Orange | `#F45B0B` |

Contrast (WCAG, script-computed): best text pairing Pure White (30%) on Vibrant Racing Orange (10%) = 3.31:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

### C-20. Electric Yellow + Deep Cobalt Blue + Hot Pink

Source: `Screenshot_2026-11-29_002036.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Electric Yellow | `#FDEE00` |
| 30 | Deep Cobalt Blue | `#0F0A87` |
| 10 | Hot Pink | `#FC0C94` |

Contrast (WCAG, script-computed): best text pairing Electric Yellow (60%) on Deep Cobalt Blue (30%) = 12.31:1. 2 pairing(s) reach 4.5:1, 6 reach 3:1.

### C-21. Electric Purple + Deep Violet + Soft Blush Pink

Source: `Screenshot_2026-11-29_002051.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Electric Purple | `#7E03FC` |
| 30 | Deep Violet | `#440499` |
| 10 | Soft Blush Pink | `#FBD7E6` |

Contrast (WCAG, script-computed): best text pairing Deep Violet (30%) on Soft Blush Pink (10%) = 9.26:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-22. Obsidian Black + Chrome Silver + Laser Crimson Red

Source: `Screenshot_2026-11-29_002104.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Obsidian Black | `#080808` |
| 30 | Chrome Silver | `#CDC8CA` |
| 10 | Laser Crimson Red | `#D41514` |

Contrast (WCAG, script-computed): best text pairing Obsidian Black (60%) on Chrome Silver (30%) = 12.12:1. 2 pairing(s) reach 4.5:1, 6 reach 3:1.

### C-23. Electric Cobalt Blue + Deep Obsidian Black + Vibrant Crimson Red

Source: `Screenshot_2026-11-29_002118.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Electric Cobalt Blue | `#0002CC` |
| 30 | Deep Obsidian Black | `#01000C` |
| 10 | Vibrant Crimson Red | `#8F032F` |

Contrast (WCAG, script-computed): best text pairing Deep Obsidian Black (30%) on Vibrant Crimson Red (10%) = 2.21:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

### C-24. Cool Steel Grey + Midnight Charcoal + Vibrant Coral Orange

Source: `Screenshot_2026-11-29_002131.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Cool Steel Grey | `#929DA7` |
| 30 | Midnight Charcoal | `#17191C` |
| 10 | Vibrant Coral Orange | `#FF4B32` |

Contrast (WCAG, script-computed): best text pairing Cool Steel Grey (60%) on Midnight Charcoal (30%) = 6.38:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-25. Midnight Black + Electric Cobalt Blue + Acid Lime

Source: `Screenshot_2026-11-29_002139.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Midnight Black | `#030407` |
| 30 | Electric Cobalt Blue | `#155BC9` |
| 10 | Acid Lime | `#D4FF24` |

Contrast (WCAG, script-computed): best text pairing Midnight Black (60%) on Acid Lime (10%) = 17.70:1. 4 pairing(s) reach 4.5:1, 6 reach 3:1.

### C-26. Pastel Orchid Pink + Deep Eggplant Violet + Signal Orange

Source: `Screenshot_2026-11-29_002155.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Pastel Orchid Pink | `#E7B0DE` |
| 30 | Deep Eggplant Violet | `#400849` |
| 10 | Signal Orange | `#FF5A0A` |

Contrast (WCAG, script-computed): best text pairing Pastel Orchid Pink (60%) on Deep Eggplant Violet (30%) = 8.65:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-27. Muted Sage Grey + Warm Cream Beige + Deep Burgundy

Source: `Screenshot_2026-11-29_002209.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Muted Sage Grey | `#A5A79B` |
| 30 | Warm Cream Beige | `#E8D2B5` |
| 10 | Deep Burgundy | `#590907` |

Contrast (WCAG, script-computed): best text pairing Warm Cream Beige (30%) on Deep Burgundy (10%) = 9.76:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-28. ROYAL BLUE + PURE WHITE + TOMATO RED

Source: `Screenshot_2026-11-29_002223.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | ROYAL BLUE | `#20309A` |
| 30 | PURE WHITE | `#FFFFFF` |
| 10 | TOMATO RED | `#B8323B` |

Contrast (WCAG, script-computed): best text pairing ROYAL BLUE (60%) on PURE WHITE (30%) = 10.76:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-29. GLACIER BLUE + ULTRAVIOLET + MINERAL GREY

Source: `Screenshot_2026-11-29_002237.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | GLACIER BLUE | `#BFE9FF` |
| 30 | ULTRAVIOLET | `#6F2DFF` |
| 10 | MINERAL GREY | `#E7B7B7` |

Contrast (WCAG, script-computed): best text pairing GLACIER BLUE (60%) on ULTRAVIOLET (30%) = 4.67:1. 2 pairing(s) reach 4.5:1, 4 reach 3:1.
Note: corrected from draft #BFC9FF.

### C-30. PORCELAIN BEIGE + HEATHER PURPLE + ELECTRIC LEMON

Source: `Screenshot_2026-11-29_002249.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | PORCELAIN BEIGE | `#F3E6D7` |
| 30 | HEATHER PURPLE | `#987ED6` |
| 10 | ELECTRIC LEMON | `#E4FF3B` |

Contrast (WCAG, script-computed): best text pairing HEATHER PURPLE (30%) on ELECTRIC LEMON (10%) = 2.97:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

### C-31. CHARCOAL BLACK + FOREST GREEN + CRIMSON RED

Source: `Screenshot_2026-11-29_002301.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | CHARCOAL BLACK | `#212727` |
| 30 | FOREST GREEN | `#0B5710C` (UNCERTAIN — invalid as printed) |
| 10 | CRIMSON RED | `#B71C1C` |

Contrast (WCAG, script-computed): best text pairing CHARCOAL BLACK (60%) on CRIMSON RED (10%) = 2.31:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.
Note: printed text has 7 hex digits (invalid); no valid 6-digit reading; needs re-send / Avinash confirmation.

### C-32. LEMON + CHARCOAL BLACK + ELECTRIC LAVENDER

Source: `Screenshot_2026-11-29_002311.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | LEMON | `#FFF21A` |
| 30 | CHARCOAL BLACK | `#171212` |
| 10 | ELECTRIC LAVENDER | `#8A5CFF` |

Contrast (WCAG, script-computed): best text pairing LEMON (60%) on CHARCOAL BLACK (30%) = 15.88:1. 2 pairing(s) reach 4.5:1, 6 reach 3:1.

### C-33. MOCHA BROWN + CHAMPAGNE GOLD + BURNT AMBER

Source: `Screenshot_2026-11-29_002323.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | MOCHA BROWN | `#2F4B22` |
| 30 | CHAMPAGNE GOLD | `#F7D9A0` |
| 10 | BURNT AMBER | `#C87F2C` |

Contrast (WCAG, script-computed): best text pairing MOCHA BROWN (60%) on CHAMPAGNE GOLD (30%) = 7.16:1. 2 pairing(s) reach 4.5:1, 4 reach 3:1.
Note: as printed; source anomaly — fill is brown (~#4B2F22), hex reads dark green; flag to Avinash.
Note: corrected from draft #F7D8A0.

### C-34. JET BLACK + CERULEAN BLUE + NEON ROSE

Source: `Screenshot_2026-11-29_002349.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | JET BLACK | `#0A0A0A` |
| 30 | CERULEAN BLUE | `#007BA7` |
| 10 | NEON ROSE | `#FF2D55` |

Contrast (WCAG, script-computed): best text pairing JET BLACK (60%) on NEON ROSE (10%) = 5.43:1. 2 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-35. ICE SILVER + DEEP AUBERGINE + MARIGOLD

Source: `Screenshot_2026-11-29_002413.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | ICE SILVER | `#DDE3EB` |
| 30 | DEEP AUBERGINE | `#3A0F34` |
| 10 | MARIGOLD | `#EAAA00` |

Contrast (WCAG, script-computed): best text pairing ICE SILVER (60%) on DEEP AUBERGINE (30%) = 12.53:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-36. MOCHA BROWN + PLATINUM SILVER + PALE LAVENDER

Source: `Screenshot_2026-11-29_002432.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | MOCHA BROWN | `#6F4E37` |
| 30 | PLATINUM SILVER | `#E5E4E2` |
| 10 | PALE LAVENDER | `#E6E0F0` |

Contrast (WCAG, script-computed): best text pairing MOCHA BROWN (60%) on PLATINUM SILVER (30%) = 5.86:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-37. LAVENDER + CHARTREUSE + TOMATO RED

Source: `Screenshot_2026-11-29_002445.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | LAVENDER | `#C0A0E0` |
| 30 | CHARTREUSE | `#D4FF3F` |
| 10 | TOMATO RED | `#E63A2A` |

Contrast (WCAG, script-computed): best text pairing CHARTREUSE (30%) on TOMATO RED (10%) = 3.63:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

### C-38. JET BLACK + HOT PINK + CHARTREUSE

Source: `Screenshot_2026-11-29_002458.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | JET BLACK | `#0B0B0B` |
| 30 | HOT PINK | `#FF2D6B` |
| 10 | CHARTREUSE | `#D4FF3F` |

Contrast (WCAG, script-computed): best text pairing JET BLACK (60%) on CHARTREUSE (10%) = 17.04:1. 4 pairing(s) reach 4.5:1, 6 reach 3:1.

### C-39. WARM IVORY + EMERALD GREEN + VERMILION

Source: `Screenshot_2026-11-29_002511.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | WARM IVORY | `#F5EBD7` |
| 30 | EMERALD GREEN | `#0B6B3A` |
| 10 | VERMILION | `#E63A22` |

Contrast (WCAG, script-computed): best text pairing WARM IVORY (60%) on EMERALD GREEN (30%) = 5.58:1. 2 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-40. SOFT PEACH + LIME GREEN + CRIMSON

Source: `Screenshot_2026-11-29_002527.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | SOFT PEACH | `#F9EAD7` |
| 30 | LIME GREEN | `#BFE23A` |
| 10 | CRIMSON | `#E10600` |

Contrast (WCAG, script-computed): best text pairing SOFT PEACH (60%) on CRIMSON (10%) = 4.21:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

### C-41. OATMEAL + PINE GREEN + SOFT LILAC

Source: `Screenshot_2026-11-29_002541.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | OATMEAL | `#E8DCC6` |
| 30 | PINE GREEN | `#1F3B2E` |
| 10 | SOFT LILAC | `#C8B3E8` |

Contrast (WCAG, script-computed): best text pairing OATMEAL (60%) on PINE GREEN (30%) = 8.99:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.
Note: corrected from draft #1F3B1E.

### C-42. DUSTY MAUVE + DEEP PLUM + TERRACOTTA

Source: `Screenshot_2026-11-29_002556.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | DUSTY MAUVE | `#C9A9A7` |
| 30 | DEEP PLUM | `#3A0F34` |
| 10 | TERRACOTTA | `#C75A3A` |

Contrast (WCAG, script-computed): best text pairing DUSTY MAUVE (60%) on DEEP PLUM (30%) = 7.49:1. 2 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-43. CHARCOAL GREY + MOONLIT SILVER + SIGNAL RED

Source: `Screenshot_2026-11-29_002609.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | CHARCOAL GREY | `#2A2A2A` |
| 30 | MOONLIT SILVER | `#C0C0C0` |
| 10 | SIGNAL RED | `#F30600` |

Contrast (WCAG, script-computed): best text pairing CHARCOAL GREY (60%) on MOONLIT SILVER (30%) = 7.89:1. 2 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-44. JET BLACK + ROYAL AMETHYST + ELECTRIC CYAN

Source: `Screenshot_2026-11-29_002622.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | JET BLACK | `#0B0B0B` |
| 30 | ROYAL AMETHYST | `#3B0A6B` |
| 10 | ELECTRIC CYAN | `#00E5FF` |

Contrast (WCAG, script-computed): best text pairing JET BLACK (60%) on ELECTRIC CYAN (10%) = 12.80:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-45. SAGE GREEN + WALNUT BROWN + AMBER GLOW

Source: `Screenshot_2026-11-29_002655.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | SAGE GREEN | `#97A98B` |
| 30 | WALNUT BROWN | `#5A3E2B` |
| 10 | AMBER GLOW | `#E8A33D` |

Contrast (WCAG, script-computed): best text pairing WALNUT BROWN (30%) on AMBER GLOW (10%) = 4.51:1. 2 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-46. SOFT WHITE + SAGE GREEN + DEEP OLIVE

Source: `Screenshot_2026-11-29_002711.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | SOFT WHITE | `#E8E9DF` |
| 30 | SAGE GREEN | `#A9B887` |
| 10 | DEEP OLIVE | `#2E3D28` |

Contrast (WCAG, script-computed): best text pairing SOFT WHITE (60%) on DEEP OLIVE (10%) = 9.45:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-47. WARM BEIGE + COBALT BLUE + SUN YELLOW

Source: `Screenshot_2026-11-29_002730.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | WARM BEIGE | `#EDECE6` |
| 30 | COBALT BLUE | `#1346D9` |
| 10 | SUN YELLOW | `#F9B318` |

Contrast (WCAG, script-computed): best text pairing WARM BEIGE (60%) on COBALT BLUE (30%) = 6.11:1. 2 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-48. MIDNIGHT BLACK + ELECTRIC VIOLET + SUN YELLOW

Source: `Screenshot_2026-11-29_002744.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | MIDNIGHT BLACK | `#030303` |
| 30 | ELECTRIC VIOLET | `#5245F8` |
| 10 | SUN YELLOW | `#F9B318` |

Contrast (WCAG, script-computed): best text pairing MIDNIGHT BLACK (60%) on SUN YELLOW (10%) = 11.28:1. 2 pairing(s) reach 4.5:1, 6 reach 3:1.

### C-49. BURNT ORANGE + WARM IVORY + SOFT BLACK

Source: `Screenshot_2026-11-29_002756.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | BURNT ORANGE | `#D5360C` |
| 30 | WARM IVORY | `#E5D5BD` |
| 10 | SOFT BLACK | `#1B1010` |

Contrast (WCAG, script-computed): best text pairing WARM IVORY (30%) on SOFT BLACK (10%) = 12.93:1. 2 pairing(s) reach 4.5:1, 6 reach 3:1.

### C-50. WARM IVORY + DEEP EDITORIAL BLUE + CORAL ORANGE

Source: `Screenshot_2026-11-29_002807.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | WARM IVORY | `#EAE6DE` |
| 30 | DEEP EDITORIAL BLUE | `#226192` |
| 10 | CORAL ORANGE | `#EF6857` |

Contrast (WCAG, script-computed): best text pairing WARM IVORY (60%) on DEEP EDITORIAL BLUE (30%) = 5.28:1. 2 pairing(s) reach 4.5:1, 2 reach 3:1.

### C-51. SOFT STRAWBERRY PINK + VIBRANT CRIMSON RED + LIME GREEN

Source: `Screenshot_2026-11-29_002821.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | SOFT STRAWBERRY PINK | `#FDA2AC` |
| 30 | VIBRANT CRIMSON RED | `#CB0E31` |
| 10 | LIME GREEN | `#EAD82C` |

Contrast (WCAG, script-computed): best text pairing VIBRANT CRIMSON RED (30%) on LIME GREEN (10%) = 3.94:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

### C-52. 01 Midnight Navy + 02 Warm Stone Grey + 03 Crimson Red

Source: `Screenshot_2026-11-29_002831.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | 01 Midnight Navy | `#1B1E4A` |
| 30 | 02 Warm Stone Grey | `#AFAFA2` |
| 10 | 03 Crimson Red | `#D31319` |

Contrast (WCAG, script-computed): best text pairing 01 Midnight Navy (60%) on 02 Warm Stone Grey (30%) = 7.12:1. 2 pairing(s) reach 4.5:1, 2 reach 3:1.

### C-53. 07 Deep Black + 08 Neon Red + 09 Indigo

Source: `Screenshot_2026-11-29_002844.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | 07 Deep Black | `#0B070B` |
| 30 | 08 Neon Red | `#F32E35` |
| 10 | 09 Indigo | `#1F3D8E` |

Contrast (WCAG, script-computed): best text pairing 07 Deep Black (60%) on 08 Neon Red (30%) = 5.01:1. 2 pairing(s) reach 4.5:1, 2 reach 3:1.
Note: number 07 inferred from confirmed 08/09 and the 01-12 series; cropped off top edge.

### C-54. 04 Ivory + 05 Gold + 06 Deep Atlas Navy

Source: `Screenshot_2026-11-29_002902.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | 04 Ivory | `#EBE6D2` |
| 30 | 05 Gold | `#B28A5A` |
| 10 | 06 Deep Atlas Navy | `#0E1061` |

Contrast (WCAG, script-computed): best text pairing 04 Ivory (60%) on 06 Deep Atlas Navy (10%) = 13.26:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.
Note: number 04 inferred from confirmed 05/06 and the 01-12 series; cropped off top edge.

### C-55. 10 Periwinkle + 11 Pure Black + 12 Coral Red

Source: `Screenshot_2026-11-29_002913.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | 10 Periwinkle | `#7C6BEE` |
| 30 | 11 Pure Black | `#000000` |
| 10 | 12 Coral Red | `#FF5A5E` |

Contrast (WCAG, script-computed): best text pairing 11 Pure Black (30%) on 12 Coral Red (10%) = 6.88:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-56. Midnight Navy + Cobalt Blue + Bright Red

Source: `Screenshot_2026-11-29_002927.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Midnight Navy | `#021861` |
| 30 | Cobalt Blue | `#2B5DCE` |
| 10 | Bright Red | `#DE1110` |

Contrast (WCAG, script-computed): best text pairing Midnight Navy (60%) on Bright Red (10%) = 3.21:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

### C-57. Charcoal + Earth Brown + Burnt Amber

Source: `Screenshot_2026-11-29_002940.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Charcoal | `#0B0B27` |
| 30 | Earth Brown | `#6C5636` |
| 10 | Burnt Amber | `#9B9D73` |

Contrast (WCAG, script-computed): best text pairing Charcoal (60%) on Burnt Amber (10%) = 6.84:1. 2 pairing(s) reach 4.5:1, 2 reach 3:1.
Note: as printed; grey-green despite the name and a tan swatch; likely a source typo, recorded exactly.

### C-58. Ink Black + Warm Ivory + Electric Teal

Source: `Screenshot_2026-11-29_002950.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Ink Black | `#0F1323` |
| 30 | Warm Ivory | `#E8E4D2` |
| 10 | Electric Teal | `#00A8E8` |

Contrast (WCAG, script-computed): best text pairing Ink Black (60%) on Warm Ivory (30%) = 14.47:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-59. Cosmic Latte + Mocha Cream + Deep Burgundy

Source: `Screenshot_2026-11-29_003003.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Cosmic Latte | `#B7A89A` |
| 30 | Mocha Cream | `#E8DCC6` |
| 10 | Deep Burgundy | `#721C2F` |

Contrast (WCAG, script-computed): best text pairing Mocha Cream (30%) on Deep Burgundy (10%) = 8.05:1. 4 pairing(s) reach 4.5:1, 4 reach 3:1.

### C-60. Sage Green + Concrete Grey + Burnt Amber

Source: `Screenshot_2026-11-29_003018.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Sage Green | `#9CAF88` |
| 30 | Concrete Grey | `#A7A7A7` |
| 10 | Burnt Amber | `#CC5500` |

Contrast (WCAG, script-computed): best text pairing Sage Green (60%) on Burnt Amber (10%) = 1.83:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

### C-61. Baby Blue + Red + Sunshine Yellow

Source: `Screenshot_2026-11-29_003035.png` (screenshot, 2026-11-29). Vibe: pending — Avinash to name.

| Role | Name | Hex |
| --- | --- | --- |
| 60 | Baby Blue | `#B7D8F5` |
| 30 | Red | `#E10600` |
| 10 | Sunshine Yellow | `#FFD700` |

Contrast (WCAG, script-computed): best text pairing Red (30%) on Sunshine Yellow (10%) = 3.54:1. No pairing in this combo reaches 4.5:1 — needs a near-black/near-white text neutral (V2-014); ask Avinash, do not invent one.

## How a theme uses a combination

- A theme names one combination from this file and uses its colors only.
- A two-color theme gets NO accent color from anywhere — not from the
  theme, not from the agent, not from a default.
- Neutrals for text and surfaces are tints of the combination's own
  colors, never a new hue.

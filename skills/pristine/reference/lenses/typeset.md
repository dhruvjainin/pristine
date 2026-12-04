# Lens: Typeset

Turn flat or chaotic text into an intentional typographic system with clear hierarchy, optical rhythm, and effortless readability.

## Diagnose (from the Capture)
- Blur the screenshot: do display, heading, body, and metadata separate clearly, or merge into one gray block?
- Count sizes and weights: > 8 arbitrary sizes means no scale; 1 weight everywhere means no hierarchy.
- Check measure (> 75ch is fatiguing), tracking (large display > 48px with `0` tracking looks loose), and numerals (jumping digits in tables/prices).

## How to elevate
1. **Establish named roles & scale:** `display`, `h1`–`h3`, `body`, `body-sm`, `label`, `caption`, `mono`.
   - Operate UI: tight ratio (`1.125–1.2`), fixed `rem` sizes.
   - Read / Docs: `1.2–1.25`.
   - Persuade / Experience: expressive `1.25–1.5`, fluid `clamp()` for display (`clamp(2.5rem, 5vw, 5rem)`).
2. **Combine size + weight + ink tier:** use 3 text ink tiers (primary, secondary, muted) alongside weight (`400` body, `500–600` emphasis, `600–800` headings).
3. **Tune optical tracking & leading per role:**
   - Display: `-0.02em` to `-0.04em`, line-height `1.05–1.15`.
   - Body (`16–18px`): `0` tracking, line-height `1.5–1.7`, `max-width: 65ch`.
   - Micro-labels / uppercase eyebrows (`11–12px`): `+0.05em` to `+0.08em` tracking.
4. **Micro-typography polish:** `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs, `font-variant-numeric: tabular-nums` on numbers/prices/tables, `font-optical-sizing: auto` on variable fonts, real quotes (`“ ” ’`) and en-dashes (`–`).
5. **Dark-mode compensation:** light text on dark blooms slightly — add `+0.02–0.04` line-height or `+0.01em` tracking where needed.
6. **Respect zoom & font loading:** size text in `rem`, load only used woff2 weights with `font-display: swap`.

## Verify
- Roles separate cleanly at a glance in both desktop and mobile captures, and at 200% zoom with zero clipping or orphan single-word headings.

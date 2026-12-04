# Lens: Polish Details

The final high-craft finishing pass: fix pixel alignment, optical balance, interactive states, and browser-surface details without changing the overall layout or direction.

## Diagnose (zoom to 200%)
- **Alignment & optics:** shared left edges crisp to the pixel; icons optically centered with text (often a 1px nudge); concentric nested radii (`inner = outer - padding`).
- **Complete states:** hover, `:focus-visible`, `:active` press feedback, disabled (`cursor: not-allowed`, no hover), and loading (fixed button width, prevents double-submit).
- **Browser surfaces:** themed `::selection`, `caret-color`, `accent-color`, `color-scheme`, clean `text-underline-offset`, `tabular-nums` on numbers, and non-jarring dark-mode scrollbars.
- **Layers & media:** no translucent-on-translucent stacks, soft scroll-edge treatment under sticky headers, explicit `aspect-ratio` + `object-fit: cover` on images, zero console errors.

## How to elevate
1. Fix broken states and visible focus rings first (`≥ 2px`, `≥ 3:1` contrast on every background, `:focus-visible` only).
2. Snap stray padding/radius/border values to tokens; equalize icon + label gaps (`8px`).
3. Polish micro-typography (`text-wrap: balance`, real quotes, `tabular-nums`) and browser surfaces (`::selection`, `color-scheme`, scrollbars).
4. Delete dead CSS, stray `console.log`s, and unused imports.

## Verify
- Re-capture light/dark × desktop/mobile and confirm borders, focus rings, disabled states, and alignment hold sharply at 200% zoom.

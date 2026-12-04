# Lens: Adapt

Make the interface feel native across phones, tablets, laptops, and wide monitors by restructuring for context rather than shrinking desktop pixels. (See [mobile-web.md](../patterns/mobile-web.md) for platform fixes.)

## Diagnose
- Resize from `1440px` down to `320px` and up to `1920px`: note horizontal overflow, cramped columns, hover-only controls, or overly stretched prose lines.
- Check touch ergonomics: tap targets ≥ `44×44px` with `8px` spacing, body and inputs ≥ `16px` (prevents iOS zoom), and thumb-reachable primary actions.

## How to elevate
1. **Intrinsic & mobile-first layout:** use `repeat(auto-fit, minmax(min(100%, 280px), 1fr))`, `flex-wrap`, container queries (`@container`) for multi-context cards, and bounded `clamp()` for display type and section padding.
2. **Restructure, don't hide:**
   - Multi-column → priority-ordered single column; sidebars → drawer or 3–5 item bottom tab bar; small mobile tasks → bottom sheet.
   - Wide tables → priority columns + horizontal scroll container with visible affordance, or stacked rows.
   - Hover tooltips/actions → tap path or visible text; never drop core desktop features with `display: none`.
3. **Detect capability, not device:** gate hover with `@media (hover: hover) and (pointer: fine)`; add `:active` press states and `touch-action: manipulation` for touch.
4. **Device edges:** use `100dvh`/`100svh` instead of `100vh`, `viewport-fit=cover` with `env(safe-area-inset-*)` on fixed bars, and scrims behind text over images.

## Verify
- Zero horizontal scroll at `320px`; primary task completes cleanly with touch; desktop hover and wide-screen line lengths (`≤ 75ch` on prose) remain crisp.

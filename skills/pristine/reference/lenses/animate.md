# Lens: Animate

Use purposeful, 60fps micro-motion to acknowledge input, explain state changes, and preserve spatial continuity — never decorative animation debt. Ready CSS/JS recipes live in [motion-recipes.md](../patterns/motion-recipes.md).

## Diagnose
- **Frequency gate:** 100×/day keyboard actions → zero animation; frequent hovers/tabs → crisp `120–180ms`; modals/drawers/toasts → `200–300ms`; rare milestones → deliberate delight.
- Check for abrupt pop-ins, `scale(0)` entrances, `transition: all`, layout-thrashing animations (`width`, `height`, `top`, `left`), uninterruptible `@keyframes` on toggles, or content hidden at `opacity: 0` awaiting JS.

## How to elevate
1. **Shared motion tokens:** reuse durations and easings from `DESIGN.md` / [motion-recipes.md](../patterns/motion-recipes.md) — never fork a custom curve per component.
   - Enter/exit → `ease-out` (exits ~20–30% faster than entrances along the same path).
   - On-screen move/morph → `ease-in-out`. Hover/color → `ease`.
2. **Compositor-only by default:** animate `transform` and `opacity` (plus `grid-template-rows: 0fr → 1fr` for accordions). Never `transition: all`.
3. **Tactile micro-transitions:**
   - **Press:** `transform: scale(0.97)` on `:active` for pressables.
   - **Hover:** gated behind `@media (hover: hover) and (pointer: fine)`.
   - **Enter/exit:** `opacity 0 → 1` + subtle `4–12px` slide or `scale(0.95 → 1)`; popovers/menus originate from their trigger (`transform-origin`), never `scale(0)`.
   - **Continuity:** View Transitions API or critically-damped springs for drag/sheets/reordering.
4. **Reduced motion & visibility:** content is visible by default (never hidden at `opacity: 0` waiting on JS). Under `@media (prefers-reduced-motion: reduce)`, strip translation/scale/parallax while keeping short `≤ 150ms` opacity/color state feedback.

## Verify
- Transitions are interruptible mid-flight, hold 60fps under 4× CPU throttle, and work cleanly with reduced motion enabled.

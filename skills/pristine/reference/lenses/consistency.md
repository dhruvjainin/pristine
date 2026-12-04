# Lens: Consistency

Unify drifted components, tokens, radii, icons, and terminology so the product feels designed by one cohesive team.

## Diagnose (from the Capture)
- Compare 2–3 screens side by side: do buttons, cards, inputs, badges, and dialogs share the same height, radius, border, shadow, and states?
- Search for raw hex colors, off-scale spacing (`13px`, `22px`), duplicate component implementations, mixed icon libraries/stroke widths, and hand-rolled overlays.

## How to elevate
1. **Unify tokens:**
   - All colors through semantic tokens (zero raw hex in components).
   - One 4px-base spacing scale; ≤ 4 radii (small controls, cards/dialogs, full pills; nested `inner = outer - padding`); ≤ 3 shadow levels sharing one light direction; one shared motion token set.
2. **Unify components & primitives:** one Button/Input/Card/Dialog with explicit variants and complete states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`). Use installed accessible primitives (or native `<dialog>`/popover) instead of hand-rolled `div`s.
3. **Unify icons:** one library, one stroke weight, one size grid (`16/20/24px`), crisp at `16px`, zero emoji as UI icons.
4. **Unify copy:** one term per concept, one capitalization style, consistent date/number/currency formatting.
5. **Delete obsolete duplicates** and update `DESIGN.md` with any newly standardized tokens.

## Verify
- Matching components look and behave identically across screens in both light and dark modes.

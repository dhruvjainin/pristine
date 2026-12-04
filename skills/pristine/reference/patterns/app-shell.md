# Pattern: App Shells & Navigation

Use for web apps with a sidebar or top navigation, workspace/account controls, or command palette (`⌘K`).

## Information architecture
- **Clear scope separation:** keep workspace/project switching near the top where it governs the shell, and personal account/settings separate at the bottom or top-right.
- **Scannable groups:** organize navigation into small, flat named groups (3–6 items each) ordered by frequency rather than hiding sibling destinations inside opaque `"More"` menus.
- **Bound dynamic lists:** cap recents/favorites in the sidebar (e.g. 5 items + expand toggle) so dynamic items never push core navigation below the fold.
- **Orientation:** mark active routes with `aria-current="page"` plus a clear visual indicator, provide a `"Skip to content"` link, and give sub-modes (like Settings) a contextual back link.

## Rhythm & responsive behavior
- **Desktop sidebar:** compact rows (`28–34px` height), subordinate `11–12px` muted section labels, tight inter-group spacing (`10–16px`), and vertically centered icons.
- **Collapsed rail:** icon-only items keep accessible `aria-label`s and tooltips.
- **Mobile drawer:** touch-friendly row heights (`40–44px+`), clear header title, smooth dismissal, and tokens scoped at `:root` so portaled drawers inherit the theme cleanly.

## Global search (`⌘K` / `Ctrl K`)
- Expose a visible search trigger with OS-aware shortcut hint.
- Open instantly (zero animation lag on keyboard-triggered palettes).
- Support both navigation and real workspace items; show useful recents/quick actions on empty query and helpful recovery actions on zero matches.

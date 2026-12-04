# Lens: Layout

Make spatial hierarchy, grouping, alignment, and breathing room unmistakable before a user reads a word.

## Diagnose (from the Capture)
- **Squint test:** blur the screenshot (~8px). Do primary, secondary, and distinct groups separate cleanly, or merge into an even gray?
- **Proximity & rhythm:** is within-group < between-group < between-section? Is there more space above each heading than below it?
- **Container bloat:** are borders/cards doing work whitespace could do? Any card inside a card?
- **Alignment & card rows:** do left edges align to clean rails? Do sibling cards in a row have mismatched bottom edges or footers?

## How to elevate
1. **Group with space first, containers last:**
   - 4px base scale: `4–12px` inside a group, `24–48px` between groups, `64–128px` between page sections.
   - Replace decorative wrapper cards with spacing, headings, or 1px hairlines. Never nest cards inside cards.
   - Chunk undivided runs of > 7 items into headed groups.
2. **Choose a grid that fits the content:**
   - Persuade / dashboards: 12-column grid; break monotony with `7/5` or `8/4` asymmetric splits when one side leads.
   - Reading / prose: single column with `max-width: 65ch` on the text block itself.
   - App shells: follow existing sibling page width conventions instead of inventing arbitrary page caps.
3. **Equalize sibling cards cleanly:** use default `align-items: stretch` + `display: flex; flex-direction: column` on cards with `margin-top: auto` on the footer (or `grid-template-rows: subgrid`) — never fixed pixel heights.
4. **Clean CSS mechanics:** use `gap` on flex/grid, `min-width: 0` on text-bearing children, DOM order = visual order, and `scroll-padding-top` when a sticky header exists. Escape clipping on menus/popovers with `<dialog>`, popover API, or portals.

## Verify
- Blurred desktop and mobile captures show clear primary → secondary flow; sibling card footers align to the pixel; zero horizontal scroll at `320px`.

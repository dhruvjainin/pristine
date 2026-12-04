# Pattern: Live Variants

Optional workflow when the user explicitly asks to compare 2–3 live layouts in the browser ("show me 3 layouts", "try a few versions").

## How it works
1. **Scope to the target region:** keep the existing app shell and data loaders; swap only the target region via `?variant=A`, `B`, `C`.
2. **Make them genuinely different:** each pair must differ in at least two axes — layout primitive (e.g., split pane vs. bento vs. editorial stack), visual hierarchy/block order, primary-action placement, or information density. Never ship 3 color swaps of one layout.
3. **Keep variant files isolated:** place temporary variants in `*.prototype.*` files alongside the target with a small dev-only floating bottom switcher pill (`← / →` keys + prev/next buttons, `data-pristine-prototype`). Read real data, stub mutations so nothing writes.
4. **Show & choose:** share the `?variant=A/B/C` URLs with a short 1-line description per option and a Recommended pick.
5. **Promote & clean up:** once the user chooses (or requests a mix), implement the chosen design cleanly into the real component with full states/tokens and delete all `*.prototype.*` files and `?variant=` wiring.

# Lens: Harden

Make the UI survive real-world stress — extreme strings, empty/1,000+ item states, slow/failed networks, keyboard/screen-reader navigation, and RTL/i18n — without losing its visual composure. (See [worst-case-data.md](../patterns/worst-case-data.md) for test fixtures.)

## Diagnose
- Stress with 100-char unbroken strings, missing avatars/images, 0 items, 1,000+ items, slow 3G/offline, double-clicked submits, and +40% longer labels.
- Do a keyboard-only pass: reach every control, trap/restore focus in dialogs, close overlays with `Escape`, and verify `aria-live` announcements.

## How to elevate
1. **Overflow & layout resilience:**
   - `min-width: 0` (or `minmax(0, 1fr)`) on text-bearing flex/grid children; `flex-shrink: 0` on avatars, icons, badges, and trailing actions.
   - `overflow-wrap: anywhere` on user strings/URLs; middle-truncate filenames/hashes; never truncate prices, dates, or counts; provide tooltips/detail views for truncated text.
2. **Complete async & error states:**
   - Layout-matched skeletons (no CLS), specific empty states (first-run vs no-results vs permission), inline errors that preserve user input and offer retry, and clean fallbacks for missing/broken images.
   - Prevent double submits, debounce search (`~300ms`), and abort stale requests.
3. **i18n, accessibility & destructive safety:**
   - Use CSS logical properties (`margin-inline`, `padding-inline`), `Intl` formatters for dates/numbers/plurals, semantic red + confirmation/Undo for destructive actions, and solid borders under `forced-colors` / `prefers-contrast: more`.

## Verify
- Extreme strings, empty/error states, 200% zoom, and keyboard-only flows all look intentional in light and dark modes.

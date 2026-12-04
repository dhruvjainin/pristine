# Lens: Optimize

Make the interface load fast, stay visually steady, and respond instantaneously on real mid-range devices — without sacrificing visual craft or accessibility. (For a speed-goal loop, use `/pristine perf`.)

## Measure first
Record a baseline on a production build under mobile emulation (4× CPU, slow 4G):
- **Targets:** LCP < `2.5s`, INP < `200ms`, CLS < `0.1`, initial JS < `170KB` gzip, 60fps animations (`< 8ms` script/frame).
- Identify the top 3 real bottlenecks before editing anything.

## High-impact fixes
- **LCP:** serve AVIF/WebP via `srcset`/`sizes`, add `fetchpriority="high"` on the hero/LCP image (never `loading="lazy"`), preload critical woff2 fonts, remove render-blocking scripts, and set theme/`color-scheme` before first paint.
- **CLS:** explicit `width`/`height` or `aspect-ratio` on all media, layout-matched skeletons, metric-matched font fallbacks (`font-display: swap`), never insert content above visible text.
- **INP & 60fps:** code-split heavy widgets (charts, editors, maps), virtualize lists > 200 rows (`content-visibility: auto` on long pages), debounce search, animate only `transform`/`opacity` (never per-frame React `setState` or inherited CSS vars), and use optimistic updates or immediate press cues (`< 100ms`).

## Verify
- Re-measure under identical throttling and confirm before/after captures look visually identical with zero theme flash.

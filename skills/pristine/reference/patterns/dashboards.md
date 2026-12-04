# Pattern: Dashboards, Tables & Charts

Use for **Operate** surfaces (apps, admin panels, analytics, tools). The goal is instant scanability, clear visual hierarchy, and calm precision.

## Structure & hierarchy
- **5-second scan:** the most important metric or primary workspace sits top-left; supporting controls flow right and down.
- **Restraint wins:** use a calm neutral foundation with one primary accent for actions/focus and semantic colors reserved for status and data.
- **No cards inside cards:** separate groups with whitespace or subtle 1px horizontal dividers, not nested padded boxes.
- **Progressive disclosure:** keep the primary action above the fold; tuck secondary settings and advanced filters behind clean disclosures or popovers.

## Tables
- **Consistent row geometry:** single-line rows share one height and vertical center (`align-items: center`); multi-line primary+subtitle rows top-align across columns.
- **Content-driven columns:** right-align numbers with `tabular-nums`, size fixed columns (status, dates, actions) to content, and let one flexible column take remaining width with clean truncation + full value on hover/focus.
- **Horizontal dividers only:** drop vertical column borders; alignment creates the columns.
- **Row actions:** at most one primary inline action + an overflow menu; include `sr-only` header text on action columns and sticky headers on long lists.
- **Full states:** design loading skeletons, empty states with a clear next action, and zero-match filter states.

## Charts & data visuals
- Include axes, subtle gridlines, units, and a clear summary headline above the chart.
- Fit the y-axis cleanly to the data (bar charts start at 0; line charts shouldn't flatten into the bottom fifth).
- Use perceptually distinct OKLCH series colors (≥ 10 lightness points apart) with direct labels or a nearby legend, and hover tooltips that highlight the active series while dimming siblings.

## Overlays & feedback
- **Match overlay to weight:** popover for quick inline picks/filters; modal or side sheet for multi-field create/edit; full page for deep settings.
- **Optimistic & responsive:** reflect actions immediately, use skeletons over spinners for content regions, and keep destructive actions semantic red with confirmation or undo.

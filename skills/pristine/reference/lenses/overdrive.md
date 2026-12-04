# Lens: Overdrive

Opt-in only: build **one** genuinely extraordinary signature moment when the fundamentals are already strong (≥ 7/10).

## Choose the right kind of extraordinary
- **Persuade / Experience:** scroll-driven reveal (`animation-timeline: scroll()`), View Transitions, bespoke interactive canvas/WebGL artifact tied directly to the product (never generic particle backgrounds or cursor trails).
- **Operate / Data:** shared-element morphing dialogs, fluid FLIP/spring reordering, virtualized 60fps large tables, or smooth animated chart state transitions.

## Rules
- Propose 2 brief options (technique, perf cost, fallback) before building if not already specified.
- **Exactly one** showpiece per page so nothing competes.
- **Progressive enhancement:** looks great with JS off, unsupported APIs, and `prefers-reduced-motion: reduce`.
- **60fps budget:** lazy-init heavy contexts near the viewport, pause offscreen/background tabs (`IntersectionObserver`), keep INP < 200ms, and read theme colors from CSS tokens so dark mode stays cohesive.

# Craft Floor

The non-negotiable baseline every UI must meet before work counts as done. `DESIGN.md` overrides style choices here where explicitly recorded; accessibility and dark-pattern bans never yield.

For what makes a UI genuinely **premium and memorable** (not merely compliant), see [art-direction.md](art-direction.md).

## Default standard
- **Accessibility:** WCAG 2.2 AA (contrast, keyboard, focus, semantics).
- **Browsers:** evergreen (last 2 versions of Chrome, Safari, Firefox, Edge, iOS Safari).
- **Motion:** `prefers-reduced-motion` respected.
- **Performance:** LCP < 2.5s on mobile; content visible without JS animation gating.
- **Dependencies:** ask before adding new fonts or packages.

## Floor checklist

### Contrast & color
- Body text, placeholders, and small labels ≥ 4.5:1 against their actual background; large text (≥ 24px or ≥ 18.66px bold), icons, control borders, and focus rings ≥ 3:1 — in both light and dark modes.
- Never put neutral gray text on a colored surface; use a tint/shade of that surface's hue or the foreground color at reduced opacity.
- Semantic status colors (success, warning, danger, info) carry meaning consistently; never rely on color alone for status or selection.
- Dark mode is designed, not inverted: elevated surfaces step lighter (`≈4–6%` per layer), text is off-white (not `#fff`), and accents are slightly desaturated.

### Typography
- Body and inputs ≥ 16px (`13–14px` allowed for dense desktop app metadata/tables; never < 12px).
- Prose measure `45–75ch`; body line-height `1.5–1.7` (`1.4` for dense UI ≤ 14px); headings `1.05–1.25`.
- Tracking tailored by size: display `-0.01em` to `-0.04em`, body `0`, uppercase micro-labels `+0.05em` to `+0.08em`.
- Headings use `text-wrap: balance`; body uses `text-wrap: pretty`; tables and changing numbers use `font-variant-numeric: tabular-nums`.
- Distinct visual roles (heading, body, label, metadata) separated by size, weight, and ink tier. One `<h1>` per document.

### Layout, spacing & responsive
- One consistent spacing scale (4px base: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`). Tighter spacing inside groups, wider between distinct groups, more space above a heading than below it.
- Controls sharing a single row (inputs, selects, buttons, segmented controls) share one height token and radius.
- No horizontal overflow at `320px`–`390px` mobile. Full-height views use `dvh`/`svh` (not `vh`); fixed bars respect `env(safe-area-inset-*)`.
- Touch targets ≥ `44×44px` (enlarge hit area with `::after` overlay if the visible icon is smaller, without overlapping neighbors).

### States & interaction
- Every interactive control has distinct default, hover (`@media (hover: hover)`), `:focus-visible` (≥ 2px, ≥ 3:1 contrast, 2px offset), `:active`, and disabled states.
- Actions are recognizable as clickable at rest (fill, border, icon, or clear link treatment — never plain unstyled text).
- Data views handle loading, empty, error, and long/worst-case content cleanly.
- Animate `transform` and `opacity` by default. Routine UI transitions stay `< 300ms` with `ease-out` for enter/exit and `ease-in-out` for on-screen moves; never animate from `scale(0)`.
- Style browser surfaces: `::selection`, `caret-color`, `accent-color`, `color-scheme`, and `text-underline-offset`.

### Copy & trust
- Action labels name the action or outcome ("Save draft", "Show 12 flights"), not generic "Submit" or "OK".
- Errors explain what happened and how to fix it. No lorem ipsum, fake testimonials, or invented metrics.
- Never use dark patterns: guilt-trip dismiss copy, fake urgency/countdowns, pre-ticked consent, or blurred/locked results to force signup.

## AI-slop bans

Remove or rewrite these on sight — do not just tone them down:

- **Default purple-to-blue / pink-to-orange gradients** as a generic "tech" look, or **gradient text** used as a substitute for typographic hierarchy.
- **Gratuitous neon glows / colored card halos** (`box-shadow: 0 0 40px <brand>`) and unmotivated glassmorphism over flat solid backgrounds.
- **Pure `#000` on pure `#fff`** across large surfaces when a tinted neutral palette fits better.
- **The generic SaaS template stack:** centered badge pill + centered headline + two buttons + logo strip + 3 identical icon-in-a-box cards with no real product visual.
- **Cards inside cards** (nested padded boxes instead of spacing/dividers) and **thick colored `border-left` stripes** on every card/callout.
- **Emoji or Unicode glyphs (`✨ 🚀 ✓`)** used as the UI icon system, or mixed icon sets with inconsistent stroke weights.
- **Hand-drawn placeholders or generic `</>` / terminal icons for real brands and technologies:** whenever a UI references a real company, AI model/provider, programming language, framework, or platform, use its real official vector logo — prefer `@lobehub/icons` (`icons.lobehub.com`) first, falling back to official SVG libraries (Simple Icons, Devicon) for languages or tools not in LobeHub, sized consistently and verified for contrast in light and dark modes.
- **Monotonous fade-up-on-scroll** on every section, **hover-lift on non-clickable cards**, and **elastic/bounce easing** on routine UI controls.
- **Hype filler copy:** "Unlock", "Supercharge", "Seamless", "Elevate", "Revolutionize", "Next-gen", "All-in-one".
- **Fake decorative charts** (sparklines/bars with no axes, labels, or real data) and **gradient letter-avatars**.

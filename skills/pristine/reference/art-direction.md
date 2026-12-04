# Art Direction & Visual Craft

Passing the [craft floor](craft-floor.md) prevents a UI from looking broken or generic. Art direction is what makes it feel **premium, intentional, and memorable**. Read this before designing a new surface or redesigning an existing one.

## 1. Pick a real aesthetic direction

Never design in a vacuum ("modern, clean, sleek"). Choose a concrete visual direction that fits the product, audience, and surface mode, and commit to its mechanics across color, type, surfaces, and pacing:

| Archetype | Best for | Surface & palette | Typography & rhythm |
|---|---|---|---|
| **Editorial / Magazine** | Marketing, essays, blogs, brand stories, portfolios | Warm paper (`#FAF9F6` / `#F5F3EE`) or deep ink (`#0E0E10`), high-contrast ink, one restrained editorial accent, generous negative space | Expressive display serif or high-contrast sans (`clamp(2.75rem, 6vw, 5.25rem)`, `-0.03em`) paired with crisp sans body; asymmetric columns, pull-quotes, hairline rules (`1px solid color-mix(...)`) |
| **Precision Tool / Swiss** | Pro apps, dev tools, analytics, fintech, dashboards | Tight neutral ramp (4 elevation layers tinted 1–2% toward slate/zinc), hairline 1px borders (`6–10%` opacity), crisp 1-accent functional color | Neo-grotesk sans + `tabular-nums` + monospace for metrics/IDs/shortcuts; compact vertical rhythm (`28–36px` rows), strict baseline & grid alignment |
| **Tactile / Warm Minimal** | Consumer apps, productivity, commerce, wellness | Soft off-whites, warm stone/sand surfaces, layered soft directional shadows, tactile rounded corners (`12–20px`) | Humanist or geometric sans with friendly optical sizing, medium display contrast, generous card padding (`24–32px`), subtle press physics |
| **Atmospheric Dark / Technical** | AI/infra, creative tools, hardware, music, gaming | Deep obsidian/charcoal (`#090A0F` → `#12141C` → `#1A1D28`), top-edge specular hairline (`inset 0 1px 0 rgba(255,255,255,0.08)`), subtle localized radial lighting behind the focal artifact | Crisp geometric sans + tight negative display tracking (`-0.03em`), high-contrast off-white ink (`#F4F4F6`), muted secondary ink (`#9499A6`), calibrated luminous accent |
| **Bold Expressive / Brand-Forward** | Launches, studios, consumer brands, interactive showcases | Committed color blocks (20–40%+ brand surface), confident contrast, oversized display scale, distinctive geometric or custom motif | Display face with real character (`700–800`), dramatic scale jumps (`3×–5×` display-to-body), full-bleed bands alternating with focused content frames |

If `DESIGN.md` defines the brand's direction, extend it; never fight it.

## 2. Surface & materiality

Flat boxes on flat backgrounds look cheap. Give surfaces physical clarity using **one** coherent depth model:

- **Hairline + specular edge (dark & precision UI):** combine a low-opacity border (`1px solid rgba(255,255,255,0.08)` in dark, `rgba(0,0,0,0.08)` in light) with a `1px` top inner highlight (`inset 0 1px 0 rgba(255,255,255,0.06)`) on elevated cards and primary buttons.
- **Layered directional shadows (light & tactile UI):** use 2–3 stacked shadow layers (a tight contact shadow + a wider soft ambient shadow) tinted slightly toward the surface's hue, never a single muddy gray blur.
- **Tonal elevation (minimal & editorial):** step surface lightness cleanly between canvas, raised card, and sunken well (≈2–3% lightness steps in light mode; ≈4–6% steps in dark mode) with minimal or no drop shadows.
- **Atmospheric depth (when brand-appropriate):** a restrained, single-hue radial light or subtle mesh behind the primary product visual can create depth and focus. Keep it behind the hero/focal artifact, low contrast, and never competing with text.
- **Nested radii:** inner radius = outer radius − gap between them (e.g., `16px` card with `8px` padding → `8px` inner element).

## 3. Typography with conviction

Typography carries 70% of perceived craft.

- **Create unmistakable scale jumps:** on Persuade/Experience pages, headlines should be **2.5×–4.5×** body size (`44px–76px` vs `16–18px`). On Operate surfaces, separate page title, section heading, body, and metadata cleanly via size + weight + ink tier.
- **Tune tracking by size:** tighten display text (`-0.02em` to `-0.04em`), keep body neutral (`0`), and open up micro-labels/uppercase eyebrows (`+0.05em` to `+0.08em`, `11–12px`, `600` weight).
- **Use a 3-tier ink hierarchy:** primary ink for headings and key values, secondary ink (≈65–75% visual weight) for body copy, tertiary/muted ink (still ≥4.5:1) for metadata and captions.
- **Pair intentionally:** one well-tuned family is great for Operate tools; on Persuade/Read/Experience pages, pairing a distinctive display face (editorial serif, sharp grotesk, or expressive sans) with a workhorse body font immediately separates the page from default templates. Load fonts cleanly with `font-display: swap`.
- **Finish the micro-details:** `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs, `font-variant-numeric: tabular-nums` on all numbers/prices/metrics, real typographic quotes (`“ ” ’`), and en-dashes (`–`) for ranges.

## 4. Composition, pacing & focal hierarchy

Premium pages feel **paced**, not stacked.

- **One focal point per viewport:** squint at any screen; one element (headline + visual, primary metric, or core workspace) must dominate immediately.
- **Break grid monotony:** never repeat the same 3-column card grid down a page. Alternate structural rhythms: an asymmetric 7/5 split, a full-bleed visual showcase, a tight editorial column, an unequal bento grid where the primary feature spans 2 columns, a clean comparison table.
- **Let negative space do the grouping:** generous outer section padding (`80–128px` desktop on marketing, `24–32px` on apps) with tighter internal spacing (`8–16px`) makes every group self-evident without heavy borders or nested boxes.
- **Above-the-fold clarity:** on desktop (`1440×900`), the hero should deliver the value proposition, primary action, and a real visual anchor in the first viewport without feeling cramped.

## 5. Real visual proof (never empty filler)

Nothing exposes a low-craft UI faster than empty cards with a stock icon, a title, and two sentences.

- **Show the product or domain artifact:** cropped real UI, interactive live widgets, code/config blocks with syntax hierarchy, before/after comparisons, or clean bespoke SVG diagrams and data charts with real labels and numbers.
- **Official logos for real brands & tech stacks:** when referencing real companies, AI providers, languages, frameworks, or developer tools, render their real official vector logos — prefer `@lobehub/icons` first, falling back to Simple Icons / Devicon for languages and platforms not in LobeHub. Never use generic `</>` boxes, squiggles, or initials as stand-ins.
- **Interactive beats static:** when designing a landing page or showcase, a small live interactive preview (e.g. a real toggle, filterable mini-table, live theme/state preview, or responsive code/output switcher) elevates the page from "clean" to "memorable".
- **Art-directed media:** if using photography or imagery, crop intentionally to a consistent aspect ratio, apply subtle inner framing (`1px solid rgba(0,0,0,0.08)`), and ensure any overlaid text sits on a calibrated scrim.

## 6. Signature tactile craft

The details people feel even when they can't name them:

- **Snappy, physical motion:** `150–220ms` `cubic-bezier(0.16, 1, 0.3, 1)` for entrances/popovers; subtle `:active { transform: scale(0.98) }` on pressable buttons; smooth indicator transitions on tabs and segmented controls.
- **Distinct hover/focus/active states:** every interactive control responds crisply on hover (border brighten, surface step, or icon nudge) and shows a clean `:focus-visible` ring.
- **Themed browser chrome:** style `::selection`, `caret-color`, `accent-color`, `color-scheme`, and link `text-underline-offset: 0.15em`.
- **One signature moment:** invest extra care into one memorable interaction or visual centerpiece unique to this product (e.g., an interactive hero canvas, a fluid view transition, a crafted empty/success state) rather than sprinkling generic fade-ups everywhere.

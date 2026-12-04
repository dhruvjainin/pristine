# Polish

`/pristine polish [lens…] [target]` diagnoses an existing UI and applies the highest-impact Lenses to elevate its craft while preserving its brand identity, content, and behavior. **It edits code.**

## Lenses

Load only the 2–4 Lenses that will move the needle most. Never combine `bolder` + `quieter` or `colorize` + `decolorize`.

| Lens | Focus | Use when… |
|---|---|---|
| [bolder](lenses/bolder.md) | Visual conviction & focal hierarchy | Flat, timid, forgettable, lacks contrast |
| [quieter](lenses/quieter.md) | Visual restraint & calm | Loud, crowded, everything competing |
| [colorize](lenses/colorize.md) | Color roles, depth & atmosphere | Monochrome, lifeless, unclear primary action |
| [decolorize](lenses/decolorize.md) | Palette discipline | Rainbow UI, accent overuse, clashing hues |
| [typeset](lenses/typeset.md) | Type scale, pairing, tracking & rhythm | Flat or chaotic typography, bad measure |
| [layout](lenses/layout.md) | Composition, spacing & alignment | Cramped, monotonous grids, weak grouping |
| [consistency](lenses/consistency.md) | System tokens & component unity | Mixed radii/shadows/icons, ad-hoc values |
| [adapt](lenses/adapt.md) | Responsive & mobile craft | Cramped mobile, overflow, small tap targets |
| [animate](lenses/animate.md) | Tactile 60fps motion & states | Missing states, sluggish or janky transitions |
| [delight](lenses/delight.md) | Memorable moments & character | Clean but soulless; bare empty/success states |
| [overdrive](lenses/overdrive.md) | One show-stopping signature craft moment | Opt-in only, when fundamentals are already solid |
| [clarify](lenses/clarify.md) | Sharp UX copy & scannability | Vague labels, jargon, hype filler, weak errors |
| [distill](lenses/distill.md) | Cut clutter & cognitive load | Too many controls, redundant cards, noise |
| [harden](lenses/harden.md) | States, edge cases & accessibility | Missing loading/empty/error, a11y gaps |
| [optimize](lenses/optimize.md) | Perceived speed & rendering perf | Layout shift, heavy assets, slow paint |
| [polish-details](lenses/polish-details.md) | Optical & pixel finishing | Final pass on alignment, borders, focus rings |

## Step 1: Context & baseline

1. Resolve `DESIGN.md` ([design-context.md](design-context.md)), inspect the target's code and shared components, and read [craft-floor.md](craft-floor.md) + [art-direction.md](art-direction.md). Load **at most 1** relevant pattern file if needed.
2. Run a **before** Capture ([capture.md](capture.md), `--label before`) and `node <skill dir>/scripts/detect.mjs <paths>`.
3. Diagnose the biggest visual and UX gaps honestly from the screenshots. If the page is fundamentally a generic template that needs a new visual direction, say so and recommend `/pristine design` in your report.

## Step 2: Plan & apply

1. Select the Lenses: honor any user-specified Lenses, otherwise pick 2–4 high-impact Lenses (plus `polish-details` as the finishing pass). State the plan in 1–2 lines and proceed without asking — ask only if a change alters brand identity, factual copy, or adds dependencies.
2. Read the chosen Lens files in `reference/lenses/` and apply them cleanly:
   - Fix tokens/shared components at the system level rather than scattering one-off overrides.
   - Remove AI-slop tells ([patterns/vibe-code-tells.md](patterns/vibe-code-tells.md)) and dead/obsolete CSS.
   - Preserve existing behavior, routes, and data flows.

## Step 3: Verify once

1. Run typecheck/build/affected tests and re-run `detect.mjs`.
2. Run an **after** Capture (`--label after`) across the same cells. Compare before/after screenshots side by side for visual craft, dark mode, mobile layout, and interactive states.
3. Fix any visual regression the Capture reveals, then re-capture once to confirm.

## Step 4: Report

```markdown
## Pristine Polish: <target>
**Score:** X/10 → Y/10 · **Lenses:** <applied> · **Captured:** <cells> (before/after paths)

### Key changes
| Before | After | Why |
|---|---|---|
| `<file>`: <old value/pattern> | <new value/pattern> | <Lens>: <impact> |

### Still short of 10/10
- <remaining gaps requiring real content, assets, or a full `/pristine design`>
```

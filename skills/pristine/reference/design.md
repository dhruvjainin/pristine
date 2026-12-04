# Design

`/pristine design [target]` designs and builds new UI from scratch, or redesigns an existing surface in a stronger visual direction. **It edits code.**

## Step 1: Context & art direction

1. Resolve `DESIGN.md` ([design-context.md](design-context.md)). If none exists, infer the stack, tokens, and brand from the codebase and conversation; suggest `/pristine init` at the end without blocking.
2. Read [art-direction.md](art-direction.md) and [craft-floor.md](craft-floor.md). Load **at most 1–2** relevant pattern files (`landing-pages.md` for Persuade, `dashboards.md` for Operate, `forms.md`, `onboarding.md`, `app-shell.md`, or `chat-and-agents.md`).
3. Inspect neighboring screens, tokens, and shared components so you reuse the project's component library and styling system. Ask before adding new dependencies or fonts.
4. For a **redesign**: take a quick before-Capture ([capture.md](capture.md)) and list every feature, route, data flow, and piece of factual copy that must survive.

## Step 2: Direction

- If the user already specified a direction or gave a reference image, state your plan in 3–4 lines (archetype, palette, type, layout thesis, signature moment) and go straight to Step 3. For a static reference image, confirm any ambiguous motion/state behavior only if needed.
- Otherwise propose **2–3 genuinely distinct Directions** (not color swaps of one layout), mark one **Recommended**, and let the user pick:

```markdown
### A. <Evocative name> (Recommended)
<2 sentences: the visual idea and why it wins the audience.>
- **Archetype & Surface**: <aesthetic direction, surface materiality, light/dark>
- **Type & Color**: <display/body scale, palette strategy, accent role>
- **Composition**: <hero/page skeleton, focal point, visual proof>
- **Signature moment**: <the one memorable craft detail or interactive centerpiece>
```

- **Live Variants (optional):** only build live `?variant=A/B/C` previews ([patterns/variants.md](patterns/variants.md)) when the user explicitly asks to see live layout options or chooses to compare them in the browser before committing.

## Step 3: Build to 10/10

1. **Tokens first.** Define or extend semantic tokens (surface layers, ink tiers, border/highlight, accent, type scale, radii, motion) before styling components. Update `DESIGN.md` if the chosen Direction extends the system.
2. **Composition & visual proof first.** Establish unmistakable visual hierarchy, generous pacing, and real product artifacts (cropped real UI, interactive previews, real code/data visuals, bespoke SVGs). Never use lorem ipsum, stock-icon feature triplets, or decorative filler.
3. **Materiality & typography.** Apply the chosen Direction's surface model (hairlines/specular edges, layered shadows, or tonal steps), display-to-body scale contrast, optical tracking, and 3-tier ink hierarchy.
4. **All states & viewports.** Build desktop (`1440×900`) and mobile (`390×844`), light and dark (if supported), hover/focus-visible/active/disabled, and loading/empty/error states for data-driven views.
5. **Tactile micro-craft.** Add crisp press feedback, ease-out transitions under `300ms`, `prefers-reduced-motion` support, and themed browser surfaces (`::selection`, `caret-color`, `accent-color`).
6. **Redesign only:** preserve all behavior, routes, and data flows; remove replaced styles/components cleanly.

## Step 4: Verify once

1. Run the project's typecheck/build and `node <skill dir>/scripts/detect.mjs <edited files>`.
2. Capture desktop + mobile (and light/dark if supported) per [capture.md](capture.md). Inspect the real rendered screenshots for hierarchy, alignment, contrast, overflow, and craft.
3. Fix anything the Capture reveals, then re-capture once to confirm.

## Step 5: Report

```markdown
## Pristine Design (<fresh | redesign>): <target>
**Direction:** <name> · **Files:** <paths> · **Captured:** <cells> (<paths>)

### What was built
- <visual direction, layout thesis, signature moment, and token/system updates>

### Verification
- <capture check, detector check, build/tests; any remaining content/asset TODOs>
```

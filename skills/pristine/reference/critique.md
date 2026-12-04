# Critique

`/pristine critique [target]` evaluates a UI honestly through its users' eyes, citing visual evidence and concrete fixes to reach 10/10. **It never edits files.**

## Step 1: Context & capture

1. Resolve `DESIGN.md` ([design-context.md](design-context.md)) and identify the surface's **mode**:
   - **Persuade** (landing, marketing, pricing): conviction, visual proof, distinctiveness.
   - **Operate** (app, dashboard, settings, tools): scanability, speed, restraint.
   - **Read** (docs, blog, changelog): reading comfort, typographic hierarchy.
   - **Experience** (portfolio, showcase, interactive): the work leads; craft shines.
2. Read [art-direction.md](art-direction.md) and [craft-floor.md](craft-floor.md) (plus at most 1 matching pattern file if helpful).
3. Capture the target across desktop + mobile (light/dark if supported) per [capture.md](capture.md), plus key interactive states. For local source, run `node <skill dir>/scripts/detect.mjs <paths>` and drop false positives.

## Step 2: Evaluate

Walk the captured screenshots as the primary Persona (from `DESIGN.md`, or a realistic First-timer / Power user / Mobile skimmer):
- **5-second & squint test:** what dominates the screen? Is the purpose and next action unmistakable?
- **Visual craft & direction:** does this feel art-directed for *this* product, or like a generic template? Check surface materiality, typography scale, pacing, and real visual proof.
- **Interactive & edge states:** are actions obviously clickable at rest? Do hover, focus, empty, loading, error, dark mode, and mobile feel finished?

### Score 7 Dimensions (0–10)

| # | Dimension | 10/10 standard |
|---|---|---|
| 1 | **Art Direction & Distinction** | Unmistakable aesthetic identity, cohesive surface materiality, real product visuals, zero AI-slop tells |
| 2 | **Hierarchy & Layout** | One focal point per viewport, rhythmic pacing, consistent spacing scale, aligned rows, broken grid monotony |
| 3 | **Typography** | Expressive/purposeful scale & pairing, tuned optical tracking, readable measure (`45–75ch`), 3-tier ink, `tabular-nums` |
| 4 | **Color & Theming** | Purposeful palette & accent discipline, designed dark mode (elevated surfaces lighten), ≥4.5:1 text / ≥3:1 UI contrast |
| 5 | **Interaction & Motion** | Crisp hover/focus/active/disabled states, snappy `<300ms` ease-out motion, tactile feedback, reduced-motion support |
| 6 | **Responsiveness & Accessibility** | Truly composed for `390px`–`1440px+`, ≥44px tap targets, no overflow, keyboard path, semantic HTML, WCAG 2.2 AA |
| 7 | **Copy & Robustness** | Specific human copy (zero hype/lorem), clear errors, designed loading/empty/error states, fast LCP |

### Calibration
- **9–10:** World-class, memorable craft. Rare — never inflate.
- **7–8:** Strong, considered work with clear, specific gaps.
- **5–6:** Clean and functional, but generic or rough — where most shipped UI lands.
- **0–4:** Template slop, broken hierarchy, or real usability/a11y blockers.

Overall is a holistic judgment (not a mechanical average): any craft-floor ban or severe a11y/usability blocker caps overall at 6–7.

## Step 3: Report

```markdown
## Pristine Critique: <target>
**Overall: X/10** · Mode: <mode> · Captured: <cells>

<3–4 brutally honest sentences: name what works and should stay, then the biggest reasons it isn't 10/10.>

### Scores
| Dimension | Score | Evidence | To reach 10/10 |
|---|---|---|---|

### Priority fixes (ranked by impact)
1. **[P0/P1/P2] <title>**: <element/file> → <exact concrete fix> · Lens: <lens>

### What's working
- <2–3 specific strengths to preserve>
```

End with one line offering `/pristine polish` (or `/pristine design` if the surface needs a new visual direction). Do not edit until the user agrees.

# Init

`/pristine init [path]` writes or updates `DESIGN.md`: the source of truth for **Product**, **Personas**, **Aesthetic Direction**, and **Design System**. With a subdirectory path, it writes only that scope's overrides ([design-context.md](design-context.md)).

## Step 1: Explore before asking

1. Run `node <skill dir>/scripts/design-context.mjs <path or .>` to check existing `DESIGN.md` files. If one exists, diff it against the codebase and ask only about gaps/staleness.
2. Mine the repo first so the user never repeats what's already there: README, landing copy, routes, CSS/Tailwind tokens, fonts, component library, dark mode mechanism, and a quick Capture of the main surface if runnable.

## Step 2: Short interview

Ask one question at a time only for what the codebase doesn't answer (offer your best guess as the default):
1. **Product & edge:** what it does and why someone chooses it over alternatives.
2. **Primary Persona:** who uses it, on what device, and what they must feel in 5 seconds.
3. **Aesthetic Direction:** target archetype ([art-direction.md](art-direction.md)), 3 brand adjectives, 1–2 admired references, and 1 anti-reference.
4. **Design System confirmation:** confirm or refine the tokens drafted from code.

## Step 3: Write `DESIGN.md`

```markdown
# DESIGN.md: <Product name>

## Product
- **What it is:** <one sentence>
- **Why it's different:** <concrete edge>
- **Surfaces:** <e.g. marketing (Persuade), app (Operate), docs (Read)>
- **Constraints:** Pristine default standard. Exceptions: <none | …>

## Personas
### <Name>: <role> (primary)
- **Context & Job:** <device, situation, goal>
- **Must feel in 5 seconds:** <emotion/belief>
- **Deal-breakers:** <what loses trust>

## Aesthetic Direction
- **Archetype:** <e.g. Editorial, Precision Tool, Tactile Minimal, Atmospheric Dark, Bold Expressive>
- **Personality & Voice:** <3 adjectives; tone rules>
- **Surface & Materiality:** <elevation model: hairlines/specular, layered shadows, or tonal steps>
- **Admired:** <references> · **Avoid:** <anti-references>

## Design System
### Color
| Token | Light | Dark | Role |
|---|---|---|---|
| --color-bg | #… | #… | canvas |
| --color-surface | #… | #… | raised surface |
| --color-text | #… | #… | primary ink |
| --color-accent | #… | #… | primary action |

### Typography
- **Families:** <display / body / mono>
- **Scale & Tracking:** <role: size / line-height / weight / tracking>

### Spacing, Shape & Motion
- **Spacing:** <scale> · **Radii:** <tokens> · **Shadows/Borders:** <tokens>
- **Motion:** <durations & easing tokens>
- **Components & Icons:** <UI library, icon set, dark mode mechanism>

## Do / Don't
- **Do:** <…>
- **Don't:** <…>
```

Summarize what was written and any `TBD`s, then resume the triggering command if `init` was called mid-flow.

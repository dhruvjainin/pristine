# Lens: Decolorize

Make color rare enough to mean something: replace rainbow clutter with a cohesive tinted-neutral foundation and **one** disciplined accent.

**Skip when:** the UI is already monochrome and lacks clear hierarchy/states (use `colorize`). Never combine with `colorize`.

## Diagnose (from the Capture)
- Count distinct non-semantic hues: 4+ hues means the primary action has lost its spotlight.
- Hunt decorative color offenders: rainbow category tags, colored section backgrounds, gradient headings/buttons, colored non-status icons, and mixed warm + cool grays.

## How to elevate
1. **Pick the one accent:** keep the brand primary accent and semantic status hues (`success`/`warning`/`danger`/`info`); map every decorative color back to neutral tokens.
2. **Build one tinted neutral ramp:** 9–11 steps in OKLCH tinted 1–3% toward the brand hue so surfaces feel cohesive, never muddy or sterile.
3. **Restrict accent roles:** primary action, selected/current state, focus ring, links, and at most one focal highlight per viewport (~2–10% of surface).
4. **Calm tags, icons & charts:** use neutral tags with icons/labels; make non-status icons neutral; highlight the focus chart series with accent and step secondary series in neutrals.
5. **Strengthen non-color hierarchy:** ensure size, weight, and spacing carry hierarchy cleanly once decorative color is removed.

## Verify
- Squint at desktop and mobile captures: only the primary action and focal content pop; contrast passes ≥ `4.5:1` / `3:1` in both themes.

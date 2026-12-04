# Lens: Colorize

Give color a deliberate job — hierarchy, atmosphere, state, and meaning — when a UI feels washed out, lifeless, or gray-on-gray.

**Skip when:** the UI has too many competing colors (use `decolorize` or `quieter`). Never combine with `decolorize`.

## Diagnose (from the Capture)
- Can you spot the primary action in 1 second?
- Are selected states, active nav items, and focus rings unmistakable?
- Do surfaces have warm/cool cohesion (tinted neutrals) and clear tonal steps, or is everything flat sterile gray?

## How to elevate
1. **Pick temperature & dosage:**
   - Operate / tools: restrained (~90% tinted neutral, ~8% subtle surface/secondary, ~2% focused accent).
   - Persuade / Experience: committed (20–40% brand surface or atmospheric depth where it serves the brand).
2. **Build semantic tokens in OKLCH:**
   - Surfaces (`bg`, `surface`, `surface-raised`, `surface-sunken`) tinted 1–3% toward the brand hue.
   - 3 text ink tiers (`text`, `text-muted`, `text-subtle`), all passing contrast.
   - `accent`, `accent-hover`, `accent-active`, `focus-ring`, `selection`, plus semantic `success`/`warning`/`danger`/`info`.
3. **Design dark mode explicitly:** step surfaces lighter as they elevate (`L 0.14 → 0.18 → 0.23`), use off-white ink, brighten hairline borders subtly, and desaturate accents 10–20% so they don't vibrate.
4. **Make states distinct:** hover/active shift ≥ `0.04` OKLCH lightness or add a clear border/shadow step; selected states combine tint + non-color cue (weight, bar, or icon).
5. **Charts & colored surfaces:** step categorical hues ~25–30° in OKLCH with ≥ 10 lightness points apart; never place neutral gray text on a colored surface.

## Verify
- Every text/background pair passes ≥ `4.5:1` (≥ `3:1` large/UI) in both light and dark captures, and hierarchy still reads in grayscale.

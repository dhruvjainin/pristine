# Lens: Quieter

Turn down visual volume everywhere except the one focal element — keeping brand character and hierarchy sharp without turning the page generic gray.

**Skip when:** the UI is already flat or timid (use `bolder`). Never combine with `bolder`.

## Diagnose (from the Capture)
- Blur the screenshot: do 3+ shapes shout at once, leaving no restful whitespace?
- Spot excess intensity: saturated backgrounds everywhere, heavy `700–900` weights on routine UI, stacked shadows + borders + glows, or autoplaying decorative motion.
- Check critical alerts/errors: are they styled like loud promo banners people tune out instead of calm inline messages?

## How to elevate
1. **Name what stays loud:** at most **1** focal element + the primary action per viewport. Everything else recedes.
2. **Calm color:** lower accent chroma 15–30% in OKLCH, keep accent ≤ 10% of visible area, and tint neutrals 1–3% toward the brand hue.
3. **Calm weights & surfaces:** step non-focal weights down (`900 → 600`, `700 → 500`), strip glows/gradient text/decorative blurs, and pick either a subtle layered shadow or a 1px hairline border — not both.
4. **Calm motion & add air:** remove decorative loops, tighten transitions to `150–250ms` ease-out, and open section spacing by 1–2 scale steps.

## Verify
- Contrast stays ≥ `4.5:1` body / `3:1` UI (quieter never means low-contrast light-gray text); one focal element still leads in both light and dark modes.

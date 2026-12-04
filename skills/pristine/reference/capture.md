# Capture

Capture screenshots of the real rendered UI so every critique and edit is grounded in what users actually see.

| | Desktop (`1440×900`) | Mobile (`390×844`, touch) |
|---|---|---|
| **Light** | desktop-light | mobile-light |
| **Dark** (if supported) | desktop-dark | mobile-dark |

## Step 1: Get a renderable URL

- **URL:** use directly.
- **Local project:** use the running dev server or start it in the background (`package.json` dev script), wait until it responds, and stop it when finished if you started it.
- **Static HTML:** `file:///absolute/path.html`.
- **Screenshot target:** judge the provided image and note any missing viewports/themes.

## Step 2: Capture

Use the first available option:
1. **Browser tool in your harness** (Playwright MCP, Chrome DevTools MCP, browser tool).
2. **Bundled script:**
   ```bash
   node <skill dir>/scripts/capture.mjs <url> --out .pristine/captures/<label>
   ```
   Useful flags: `--full` (full page), `--selector "<css>"` (scoped section), `--wait <ms>`, `--dark-class dark` or `--dark-attr data-theme=dark`, `--state hover|focus|active`, `--zoom 3`, `--label before|after`.
3. **Ask the user** for screenshots if no browser tool or local server is available. Never pretend a UI was visually verified when it wasn't.

## Step 3: Check what matters

- **Confirm dark mode actually applied** before judging dark shots (background luminance ≤ 0.4 and visibly distinct from light). If a site only supports one theme, note it and don't invent the other.
- **Wait for fonts, images, and hydration** before shooting. Scroll with `behavior: "instant"` back to `y = 0` before full-page captures so sticky headers don't overlap.
- **Spot-check key states** for edited controls: hover, `:focus-visible`, open menu/modal, and empty/error states where relevant.
- **Inspect every screenshot before reporting:** focal hierarchy, alignment, spacing rhythm, contrast, clipping/overflow on `390px` mobile, and dark-mode polish.

Store captures under `.pristine/captures/` and cite paths in your report.

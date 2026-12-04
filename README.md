# Pristine

[![CI](https://github.com/maddhruv/pristine/actions/workflows/ci.yml/badge.svg)](https://github.com/maddhruv/pristine/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-1b1916)](LICENSE)
[![skills.sh](https://skills.sh/b/maddhruv/pristine)](https://skills.sh/maddhruv/pristine)

![Pristine: your agent ships UI, Pristine makes it look designed.](site/public/og.png)

An agent skill that makes web UI pristine. It looks at the real page (light and dark, desktop and mobile), judges it through the eyes of the people who use your product, and either scores it honestly or fixes it.

Works with Claude Code, Codex, GitHub Copilot, Cursor and any agent that reads `SKILL.md`.

**Site and examples:** https://pristine-ui.pages.dev

## Before & After

Every pair below was built the same way: **Before** by a fresh agent with no design skills, **After** by `/pristine` on the exact same brief and data.

### Desktop Dashboard (DeployGrid)

![DeployGrid operations dashboard before and after Pristine: Before has a purple-indigo gradient sidebar, welcome hero banner, rainbow top-bordered shadowed KPI cards with emojis, noisy gradient chart, and recent deployments pushed off-screen. After is an architectural hairline-grid precision tool with a warm stone rail, obsidian spline telemetry chart with a 120ms SLA threshold and annotated spike callout, an actionable P2 incident triage panel with one-click rollback, and recent deployments plus edge regions all visible above the fold.](docs/examples/dashboard.png)

*Before: purple-indigo gradient sidebar, "Welcome back" hero banner, rainbow top-bordered KPI cards with emojis, contradictory "All Systems Healthy (5/6)" pill, and deployments buried below the fold. After: architectural hairline grid, disciplined monochrome + surgical vermilion incident signal, annotated SLA spline chart, actionable P2 triage with one-click rollback, and deployments + edge regions visible above the fold.*

### Mobile Finance App (Vault)

![Vault dark-mode mobile finance app before and after Pristine: Before has neon purple/pink gradients, a glowing virtual credit card, emoji quick-action circles, an AI insights promo banner, and clipped transactions behind a 5-emoji tab bar. After uses layered obsidian surfaces with crisp 1px hairlines, tabular numerals, a segmented monthly budget bar with daily safe pace, compact budget rows with one restrained coral over-limit alert, five crisp recent activity rows, and a clean 4-tab bar.](docs/examples/mobile-finance.png)

*Before: neon purple-pink gradient card, greeting header, emoji quick-action circles, AI promo banner, and clipped transactions behind a 5-emoji tab bar. After: layered obsidian surfaces with crisp 1px hairlines, tabular numerals, daily safe pace, compact budget rows with a single restrained coral over-limit signal, and five scannable activity rows above a clean 4-tab bar.*

### AI Chat Workspace (Kestrel)

![Kestrel dark-mode AI coding workspace before and after Pristine: Before is a cluttered slate-and-blue chat template with boxed history cards, raw model/temperature dropdowns and a red Clear Chat button in the header, wide wall-of-text paragraphs with a plain green code dump, and a clunky textarea composer. After is a calm three-pane hairline coding workspace with a warm-obsidian rail, single-line tool trace, concise editorial explanation, grounded composer, and a split unified-diff patch inspector with Apply patch and Run tests actions.](docs/examples/chat.png)

*Before: generic slate-and-blue chat chrome, boxed history cards, raw temperature/token controls and a destructive Clear Chat button in the header, wide wall-of-text paragraphs, and a plain code dump with no diff workflow. After: calm three-pane hairline workspace with layered warm-obsidian surfaces, compact tool trace, editorial prose, grounded composer, and a split unified-diff inspector with direct patch and test actions.*

### Billing & Workspace Settings (Ledger)

![Ledger light-mode billing and workspace settings before and after Pristine: Before is a cluttered enterprise-admin template with a dark navbar, redundant tab strip, yellow renewal alert banner, heavy gray-bordered panels, competing green/blue/red buttons, a screaming Danger Zone box next to billing fields, and a gridded invoice table. After uses a quiet warm-alabaster settings rail, a single-column reading measure on crisp white, hairline-separated plan usage and billing rows, tabular invoice history, and a restrained cancel action tucked cleanly at the bottom.](docs/examples/settings.png)

*Before: double navigation bars, yellow renewal alert banner, heavy gray-bordered panels, competing blue/green/red buttons, a loud Danger Zone box beside billing inputs, and a cramped spreadsheet-style invoice table. After: calm warm-alabaster rail, centered single-column reading rhythm, hairline usage meters and label-left form rows, tabular invoices, and a quiet cancel row at the bottom.*

### Workspace Onboarding (Pulse)

![Pulse light-mode workspace onboarding before and after Pristine: Before is a bloated five-step centered modal wizard with a trial badge, promotional Pro Tip banner, verbose emoji checkbox cards, four competing footer buttons, and a floating green Chat with Sales widget. After is a calm split-screen setup flow with a three-segment progress hairline, clean runtime tiles, scannable repository rows, and a warm-stone live workspace preview showing the CLI command, live deploy listener, and unlocked telemetry.](docs/examples/onboarding.png)

*Before: five-step circle stepper, trial badge, promotional "Pro Tip" banner, verbose emoji checkbox cards, four competing footer buttons, and a floating green sales chat pill. After: calm split-screen onboarding with a minimal three-segment progress hairline, crisp runtime tiles, direct repository connection rows, and a live workspace preview with CLI quickstart and telemetry.*

More examples and full critiques: https://pristine-ui.pages.dev/#examples

## Commands

| Command | What it does | Edits code |
| --- | --- | --- |
| `/pristine init` | Reads your code, asks only what it can't see, and writes `DESIGN.md`: product, Personas, brand, design system. | yes |
| `/pristine critique <target>` | Scores a page out of 10 across 11 Dimensions, through each Persona, with the exact fix for every finding. | no |
| `/pristine design <brief>` | Builds a new page, component or flow, or redesigns one in a new direction. | yes |
| `/pristine polish [lenses] <target>` | Keeps the look and raises every detail. The default for a bare `/pristine` on existing UI. | yes |
| `/pristine perf <target>` | Measures load and transitions across networks and devices and loops until the page hits its speed budget. | yes |

A target can be a URL, a pasted screenshot, a file path or a feature name. Name Lenses after `polish` to force them, for example `/pristine polish bolder typeset the hero`. There are 16: bolder, colorize, typeset, quieter, decolorize, distill, layout, adapt, consistency, animate, delight, overdrive, clarify, harden, optimize, polish-details.

Full reference with examples: https://pristine-ui.pages.dev/docs/

## Install

### Claude Code

```
/plugin marketplace add maddhruv/pristine
/plugin install pristine@pristine
```

### Codex

```bash
codex plugin marketplace add maddhruv/pristine
codex plugin add pristine@pristine
```

### GitHub Copilot (CLI and VS Code)

```bash
copilot plugin marketplace add maddhruv/pristine
copilot plugin install pristine@pristine
```

### Any agent (skills.sh)

```bash
npx skills add maddhruv/pristine
```

### By hand

```bash
git clone https://github.com/maddhruv/pristine ~/pristine
ln -s ~/pristine/skills/pristine ~/.claude/skills/pristine   # or ~/.copilot/skills, ~/.agents/skills
```

Then, in your project, run `/pristine init` once and `/pristine` on whatever you're building.

### Screenshots

Pristine captures pages before it judges them. It uses a browser tool your agent already has (Claude in Chrome, an agent browser, Playwright MCP). If there is none, `scripts/capture.mjs` installs a private Playwright Chromium into `~/.cache/pristine-capture` on first run. Node 18+ is required for the bundled scripts.

## Repository layout

```
skills/pristine/
  SKILL.md              entry point: commands, routing, non-negotiables
  agents/openai.yaml    display metadata for Codex
  reference/            one file per command, plus art direction, capture, craft floor
  reference/lenses/     the 16 Lenses
  reference/patterns/   app shell, landing pages, dashboards, forms, onboarding, chat and agents, motion recipes, ...
  scripts/capture.mjs   light/dark x desktop/mobile screenshots, zoom, element capture
  scripts/detect.mjs    static scan for common UI defects
  scripts/design-context.mjs  which DESIGN.md files (root, package, component) apply to a target
site/                   the showcase (Astro, Cloudflare Pages), built with Pristine
.claude-plugin/         plugin and marketplace manifests
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Bug reports that include the session, the harness and the model are the most useful thing you can send.

## License

[Apache-2.0](LICENSE)

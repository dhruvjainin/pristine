# Changelog

## 1.0.2

- **Expanded vibe-code tells (`reference/patterns/vibe-code-tells.md`):** Added anti-patterns for trailing arrows on every button, middle-dot word separators, AI-slop placeholder names and hollow words, overused eyebrows, default cream canvases, single italic headline words, sparkle icons, wrapping everything in cards, decorative numbered sections, pulsing green dots, missing horizontal container padding, blurry hero glows, default Instrument font pairings, hero pill badges, fabricated stats, staccato two-word sentences, scroll-fade sections, and gratuitous dithering.

## 1.0.1

- **Official brand, company, and language logos:** Added explicit rules in `reference/craft-floor.md` and `reference/art-direction.md` banning generic `</>` / squiggle / letter-badge placeholders for real brands, companies, AI providers, languages, frameworks, and tools — preferring `@lobehub/icons` first and official SVG sets (Simple Icons / Devicon) as fallback.

## 1.0.0

- **Positive visual craft & art direction (`reference/art-direction.md`):** Added a dedicated guide to building genuinely premium web UIs — covering 5 concrete aesthetic archetypes (Editorial, Precision Tool, Tactile Minimal, Atmospheric Dark, Bold Expressive), surface materiality (hairline/specular borders, layered shadows, tonal depth), typographic conviction, spatial pacing, real visual proof, and tactile micro-craft.
- **Massive signal-to-noise overhaul:** Cut total skill context by ~70% across `SKILL.md`, command playbooks, patterns, and all 16 lenses so agents retain aesthetic conviction instead of drowning in repetitive boilerplate.
- **Removed app-specific QA regression pollution:** Stripped narrow single-app regression rules from `craft-floor.md`, `patterns/` (`app-shell.md`, `dashboards.md`, `chat-and-agents.md`, `landing-pages.md`, `onboarding.md`, `vibe-code-tells.md`), lenses, and `scripts/detect.mjs` (`history-render-parity`, `ghost-text-action`, `background-refresh-shift`, `subtree-exclusion-specificity`).
- **Streamlined workflows:** Made live Variants optional in `design` and `polish`, consolidated `critique` from 11 Dimensions into 7 crisp Dimensions, simplified `capture.md` to practical desktop/mobile × light/dark verification, and added `## Aesthetic Direction` to `init.md`'s `DESIGN.md` template.

## 0.8.0

- Add `patterns/app-shell.md`: workspace switcher anchored top-left beside the primary creation action, personal account menu isolated at bottom-left, flat named nav groups instead of opaque "More" drawers, bounded recents, compact desktop rhythm with touch-friendly mobile drawers, and entity-aware `⌘K` / `Ctrl K` global search.
- Intuitive UI & vocabulary consistency: one noun per concept across navigation, tabs, buttons, search placeholders, and headings; replace internal architecture jargon with plain task language; cross-link split mental models directly from headers and limit alerts.
- Progressive disclosure & above-the-fold focus: collapse all-green preflight checklists into a 1-line summary banner so the primary action sits above the fold; tuck per-entity override matrices behind collapsible sections; hide inert disabled controls (especially checked-ON switches) until prerequisites are connected.
- Forms & side sheets: use single-line `<input>` for short titles instead of multi-row textareas, drop noisy schema character-cap helper copy, keep drawer/sheet submit + Cancel actions on one compact horizontal footer row, and remove duplicate identity headers in live builder preview sidebars.
- Tables, focus & accessibility: flush-left row links (no padded button variants), top-aligned multi-line rows, non-empty `sr-only` `"Actions"` column headers, human-readable empty-title fallbacks instead of raw UUIDs, responsive cell `max-width` bounds on mobile, and clean programmatic focus styling on headings (`h1[tabindex="-1"]`) without unintended focus rings on route load.

## 0.7.0

- Purpose test: every item in a menu, popover, or card must answer a named question for the Persona; items copied from other products with no job here are a vibe-code tell. Critique runs it on every menu it opens; distill cuts what fails.
- Account menus hold the Persona's own tasks and never repeat what the trigger or the screen already shows.
- Linked entities: every entity name links to its detail page, with a hover preview card of 2–4 fields chosen for the page it opens from. Critique's next-question test makes more than one click, or leaving the page, a P1 finding.
- Critique checks the surface's opinion (why open it, how it's used, what's next, what's left out); design writes it before any Direction.
- Onboarding builds the first real object from 2–3 questions instead of explaining the product in a modal or slides.
- Near dates use a calendar with weekdays that accepts typing; three day/month/year selects are banned. A chevron pointing away from its menu is a P2 tell.

## 0.6.0

- New `perf` command: set a speed goal, measure load and page transitions across network speeds (slow 3G to none), devices (mobile with CPU slowdown, desktop), and cold and warm visits, then fix one bottleneck at a time and keep only changes that beat the noise, until the goal is met or three tries in a row fail.
- `scripts/perf.mjs` runs that matrix with Playwright and prints medians for TTFB, FCP, LCP, ready, TBT, CLS, bytes and requests, plus click-to-content times for `--steps`. `--compare` measures a second URL side by side; `--cdp` attaches to a signed-in Chrome.
- Bare `/pristine` routes "it's slow" and "faster than X" requests to perf.

## 0.5.0

- Design shows its Directions as live Variants: 2–3 structurally different builds of the region on its real route, with real data and no writes, flipped with `?variant=` and and a floating bar (arrow keys too, development builds only). Each pair must differ on two of four axes: layout primitive, block order, primary-action position, how much shows at once. The user picks one or a mix; the choice is rebuilt properly, the full set is kept on a local `prototype/<target>` branch, and every Variant file is removed. 
- `reference/patterns/variants.md` replaces `direction-mocks.md`, and `scripts/compare.mjs` is removed: there are no standalone mocks and no side-by-side board, only the live page and its bottom bar.
- Polish offers live Variants when a fix needs a new structure (reordered blocks, a different layout primitive, a moved primary action) instead of only recommending `/pristine design`. One set per run, before any other Lens. Layout and distill scope rules updated to match.
- Bare `/pristine` routes "show me a few layouts" requests to design.

## 0.4.0

- Read every `DESIGN.md` that applies to a target, not just the root one: repo root, monorepo app or package, component directory, and any file named on an `Extends:` line. The nearest file wins; everything else is inherited. `scripts/design-context.mjs` resolves the chain, and `/pristine init [path]` writes a package or component file holding only its overrides.
- List the UX laws in `SKILL.md`, one line each, linked to the Lens or pattern that applies them.
- Critique reports are a target line, an overall score and one paragraph of what's good, then what's bad. Every known state must be captured; an uncaptured known state is a miss.
- Add `patterns/forms.md`: labels, grouping, country-aware addresses, input formats, validation timing, form-level failure and inline success, a submit button that keeps its size, and a Verify list.
- Add `patterns/chat-and-agents.md`, moving composer, streaming, tool-activity and first-render rules out of the craft floor.
- Landing pages: every feature item shows a product artifact; equal-weight text-only feature grids are banned; Persuade pages at Level 6 or below get a `/pristine design` recommendation; distill never cuts proof. New vibe-code tell: decorative icon tiles above feature headings.
- Tables keep one row height and one vertical centre, size columns to content, and use row dividers by default.
- Content width: a page is either full-bleed or a centred container; never an uncentred `max-width`. Direction mocks follow the same rule.
- `capture.mjs` measures controls that share a row and reports unequal heights in `rowMismatches`, which must be empty before design or polish finish.
- Design and polish end with an independent critique in a fresh context; below 8, fix and re-critique up to two rounds, and report that score.
- Compare page: the whole card opens the mock full size.
- Resolve conflicting rules: one source for motion tokens, type floor, line-height, spacing scale, frame budget, truncation and choice counts; bans yield only to an explicit DESIGN.md exception (never for accessibility or dark patterns); critique never edits; polish keeps structure and recommends design for structural changes.
- Remove the product-specific `duplicate-brand-summary`, `open-finished-tools` and `raw-task-title` detectors.

## 0.3.7

- Require sibling cards in a row or grid to share one height, with footers and their dividers aligned. Use stretch, a flex-column card and a `margin-top: auto` footer (or subgrid for inner sections), never a fixed height.
- Verify by measuring card heights and footer offsets in the rendered Capture with the longest real content.

## 0.3.6

- Require an import-to-render inventory for every UI role when a component library is specified. Tokens or a few imported controls do not establish library adoption.
- Remove duplicate component styling, inspect cascade layers and compare native appearance across themes and viewports. Keep layout rules and explicitly justified semantic exceptions.
- Verify component provenance and computed styles in the browser; broad class-name detection cannot prove these checks.

## 0.3.5

- Require every reusable-template card to show a business outcome and a preview with at least two source-derived fields, records or steps, verified across desktop and mobile captures.
- Label third-party logo roles truthfully, distinguish style references from affiliations or connections, and keep mobile detail previews before long setup requirements.
- Verify these semantic rules with source traces and rendered evidence, not a speculative static detector.

## 0.3.4

- Preserve resource type when simplifying task labels. Type cues remain visible and accessible independently of pending, running and completed status.
- Reuse exact navigation/resource icons and existing mappings, not lookalikes or ownership metadata. Verify source parity and rendered pending/completed rows across themes and widths.
- These checks require the application's type mapping and live component output; no speculative static detector is added.

## 0.3.3

- Verify reference hierarchy through real child data, not just component choice. Group counts must match execution leaves; grouping preserves task identity, order, dependencies and final verification.
- Require readable action/display-name labels with technical identity in expandable details.
- Add `raw-task-title`, a narrow warning for direct kind/key title templates in files referencing plan/tree components, with before/after fixtures. Grouping and live-state fidelity still require rendered checks.

## 0.3.2

- Record component placement per journey stage, not one container for the whole task. An in-chat action can keep controls in the transcript while its structured progress belongs in the existing canvas.
- Verify the exact requested design-system import, placement inside its assigned region and zero duplicate full views elsewhere. Reuse native side-panel and mobile behavior instead of substituting an inline copy.

## 0.3.1

- Treat the requested action surface as an acceptance criterion, not a layout choice. Record discovery and execution routes plus the execution-container selector before editing.
- Verify that inputs, approvals, progress and completion stay in that real container. A separate form or chat-styled page does not satisfy an in-conversation action.
- Check the journey from its actual entry point and after reload, retaining the server operation ID with no new execution or review on navigation. This requires the user brief and runtime evidence; a static source pattern cannot establish it.

## 0.3.0

- `design` and redesign now show their 2–3 Directions as real HTML mocks in a browser, side by side as A, B, C with one marked Recommended, then ask the user to pick in the harness's choice UI. Skipped when the Directions are not visual, or the user named a direction or gave a reference image.
- Add `scripts/compare.mjs` (Node built-ins only) and `reference/patterns/direction-mocks.md`.
- Mocks render at a desktop viewport (1280×800) scaled to fit each column, so they never show as mobile strips; mobile only for mobile-only targets. Rule in `direction-mocks.md`, enforced by `compare.mjs`.
- Add a live Directions example to the site.

## 0.2.16

- Require provider/brand summaries to contain each brand once, in first-seen order, with matching accessible names and unique badge keys. Preserve distinct tool action IDs and helper agents.
- Add `duplicate-brand-summary`, a narrow warning for direct brand/provider `map` or conditional `flatMap` projections passed to `AgentFanout.tools`. Verify actual duplicates at runtime; the scan does not follow aliases or prove upstream uniqueness.
- Add fixtures proving the repeated-brand projection is flagged, Set-wrapped summaries pass, and action lists are not flagged.

## 0.2.15

- Require silent bot checks to have no challenge panel until a provider interaction callback or error; keep required challenges mounted, visible and keyboard-usable.
- Separate editable drafts from server-verified send gating across main, quick and handoff composers. Preserve editor identity, draft, focus and replay payloads; callbacks and retries must not queue or duplicate sends.
- Require runtime captures of silent, interactive, expired, error/retry and verified states, including a held server response after token delivery. Label fixtures separately from public verification; no speculative static detector is added.

## 0.2.14

- Check newly inserted live tool/status labels during entrance motion, not only after settling: readable small text must maintain 4.5:1 contrast from its first visible frame.
- Inspect ancestor opacity as well as text colors. Remove label fades through a scoped component token when needed; retain unrelated motion and never mask the failure with delayed accessibility checks.
- This requires rendered frames and composited colors; a static opacity match cannot establish contrast or which text is visible.

## 0.2.13

- Require subtree exclusions in shared CSS to preserve selector specificity and the computed styles of unaffected routes.
- Add `subtree-exclusion-specificity`, a narrow warning for `:not(.scope *)` and ID equivalents outside an immediate `:where(...)` wrapper.
- Add before/after fixtures proving the old exclusion is flagged and its zero-specificity wrapper passes. Runtime captures still establish whether a cascade regression occurs.

## 0.2.12

- Verify exactly one exposed level-one heading in each composed document, including embedded applications after hydration and navigation. Inspect the actual tags rendered by shared headers, not their component names.
- Require capability-limited controls to match the effective backend operation across primary and quick composers, stored preferences and handoffs. Check the selected label and new-send payload; replay preserves the original payload and request ID.
- These checks require the composed DOM and the runtime capability/transport contract. A source-only scan cannot establish which headings coexist or which model the backend actually executes.

## 0.2.11

- Require SSR/first-client tree parity on direct entry, handoff, reload of the marked history entry, and Back/Forward restoration, with zero hydration errors.
- Verify retained editor node identity, draft and selection during live handoff, the intended standalone layout on reload, and no navigation-triggered duplicate sends.
- Add the narrow `history-render-parity` warning for browser-guarded scalar `history.state` assignments immediately selecting returned JSX. It does not establish SSR or detect every render-time read; history handlers and guarded transition state remain allowed.
- Add dependency-free detector fixtures: the old render is flagged, while server-matching initial state with observed path-transition handling and ordinary history handlers pass (`node scripts/test-detect.mjs`).

## 0.2.10

- Chart axis rule: a line chart's plotted span must fill at least half of the axis range, so a fixed range cannot leave the plot mostly empty.
- Before/after comparisons and recordings must use the same emulated theme in both cells, checked with `dark.applied`.
- A static scan cannot read series data or the visitor's OS theme, so neither rule has a `detect.mjs` check.

## 0.2.9

- Require real tool activity before the answer, with no extra generic thinking indicator during tool execution.
- Verify receipt identity, replay and attempt isolation, reload persistence, and preservation of authorized metadata omissions.
- Extend chat captures to running, completed and failed tool calls. Allow parallel tool states within one activity region.
- These checks require event and history fixtures. A static scan cannot establish whether the backend supplies tool receipts or permits their metadata.

## 0.2.8

- Capture the full chat lifecycle, including pending sends, incremental replies, interruptions and restored sends, rather than treating route coverage as chat coverage.
- Require one native progress indicator per pending reply and no first-run welcome during active or recovering conversations.
- Prove streaming before completion with delayed transport chunks; verify replay deduplication, retained text and zero resend requests on reconnect.
- These are runtime checks. Static placeholder matches cannot prove which indicators render together or whether text arrived incrementally.

## 0.2.7

- Capture embedded, expanded and standalone entry points separately, including mobile title and action bounds after handoff.
- Verify successful connected empty arrays with a usable next action, distinct from offline and failed requests.
- Measure rendered heading sizes against their declared roles and reject pointless horizontal scrolling in one-column catalogs.
- These checks use browser state and computed layout. Static selectors alone cannot establish whether they pass.

## 0.2.6

- Interactive demos require a rendered navigation inventory with 100% destination coverage across both themes and screen sizes.
- Verify example switching from secondary pages, suggestion-to-chat handoff, page scroll reset and unclipped narrow-screen header actions.
- Keep live-service blockers separate from independent presentation work. These checks require browser state and are not inferred from a static scan.

## 0.2.5

- Craft floor: finished preflight tool steps fold to one header row once live agents, results or an approval appear; running steps and failures stay open, and the folded row reopens by click and keyboard.
- `detect.mjs`: new `open-finished-tools` warning for `ToolActivity variant="stepper"` in a file that also renders `AgentFanout` (advisory; it can't tell whether the stepper sits above the fanout).

## 0.2.4

- Craft floor: a background refresh, poll or revalidation never inserts or removes content that moves the page; only a first load with no data may show a loading block.
- Capture: watch polling surfaces for 10–15 seconds, sample the list's position every frame, and confirm a background request happened by wrapping `fetch` after load (in-page mocks hide it from the network tab).
- `detect.mjs`: new `background-refresh-shift` warning for `isFetching`/`refreshing`/`isValidating && <p|div|…>`.

## 0.2.3

- Capture: an error, "could not load" or empty state the scenario didn't ask for is a bug to fix (failing request, mock or route) before scoring, then the success state is captured with realistic data.
- Critique: a section seen only failing or empty counts as uncaptured and caps the overall Score at 7.

## 0.2.2

- Craft floor: when the UI acts on or counts a set of items, the user can see that list and each item's state on the same page; sibling providers list their items alike.
- Critique: a parity check compares sibling surfaces (one per provider, plan or record type) and makes anything missing from one of them a finding.

## 0.2.1

- Craft floor: every action must look clickable at rest in a still capture; a lone text-only ghost button that reads as body text fails.
- Critique: a cold read of each still capture asks "can I click this?" for every line of text; an action that reads as text caps the overall Score at 7.
- `detect.mjs`: new `ghost-text-action` warning for text-only ghost/link buttons of three or more words, across multi-line JSX.

## 0.2.0

- Scoring: a state that exists but wasn't captured (hover, pressed, tooltip, focus-visible, dark, loading/empty/error) caps its Dimension at 6 and the overall Score at 7. Reports list what wasn't captured.
- Reports say "verified" only for checks run under the user's real conditions: current build, warm cache.
- `capture.mjs`: records each cell's visible background colour and luminance and warns when dark mode didn't apply (`dark.applied`); new `--state hover|focus|active` and `--pad` flags capture interaction states and tooltips.
- Craft floor: hover and pressed fills must differ visibly from rest (≥ 0.04 OKLCH lightness); inline chips sit on the text baseline; small targets reach 44px with a `::after` hit area instead of `min-height`, without overlapping in wrapped rows; one image fallback for missing, failed and loading, with no error icon while loading.
- Polish and design search the system for an existing component with the same job before drawing one.
- Dashboards: a text button repeated on every row becomes an icon button with a tooltip.

## 0.1.0

First public release.

- Commands: `init`, `critique`, `design`, `polish`, with a bare `/pristine` routing by intent.
- 16 Lenses and pattern guides for landing pages, dashboards, onboarding, mobile web and motion.
- `capture.mjs` for light/dark and desktop/mobile screenshots, element and zoom capture.
- `detect.mjs` static scan for common UI defects.
- Plugin manifests for Claude Code, Codex and GitHub Copilot; `agents/openai.yaml` for Codex.

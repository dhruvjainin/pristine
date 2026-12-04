# Lens: Clarify

Make every label, error, empty state, and flow tell the user what is happening, what to do next, and what it costs — in plain human language.

## Diagnose (from the Capture)
- Read labels aloud: replace vague buttons (`Submit`, `OK`, `Yes/No`, `Learn more`), internal schema jargon, and corporate hype (`Supercharge`, `Seamless`, `Unlock`).
- Trigger errors, empty states, and destructive confirmations: do they explain what happened and how to recover without blaming the user?
- Check terminology drift: is the same concept named two different ways, or do two different concepts share one name?

## How to elevate
- **Buttons & links:** specific verb + object (`Create project`, `Export CSV`, `Delete 3 invoices`). Links make sense out of context.
- **Destructive actions:** name the object and consequence; prefer Undo over a confirmation modal when reversible.
- **Forms & validation:** persistent visible labels (never placeholder-only), format rules up front, inline validation that states *what's wrong + how to fix*, and `autocomplete` tokens.
- **Empty & loading states:** separate first-run, no-results (with clear-filters action), and error states; name real loading operations.
- **Multi-step flows & wayfinding:** show step progress (`Step 2 of 4`), preserve work on Back, keep a clear exit from every modal/sub-view, and never ask users to remember earlier choices.
- **Cut repetition:** say each idea once; enforce 1-to-1 terminology and consistent capitalization (sentence case by default).

## Verify
- Every button, link, error, and empty state is immediately clear, fits at `320px` without awkward truncation, and matches the stakes (no cute jokes on money/data loss).

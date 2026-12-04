# Pattern: Forms

Use for settings, create/edit dialogs, checkout, contact forms, and wizards. Ask less, ask clearly, and never lose what the user typed.

## Structure & controls
- **One column by default.** Pair two short fields on one row only when they belong together (city + postcode, expiry + CVC) and still fit at `390px`.
- **Width hints at the answer:** postcode `~8ch`, CVC `~5ch`, expiry `~7ch`, phone `~16ch`; names and emails fill the column.
- **Spacing rhythm:** label → input `4–8px`; input → helper/error `4–8px`; field → field `16–24px`; group → group `32–48px` with `<fieldset>`/`<legend>` for > 7 fields.
- **Pick the right control:** radio/segmented for 2–5 choices; `<select>` for 6–15; searchable combobox for > 15; switch for instant toggles; checkbox for submit-time booleans; single-line `<input>` for short titles; calendar/date input for near dates (never 3 day/month/year selects).
- **Visible labels:** every input has a `<label for>`. Placeholders are examples only, never labels. Mark only the minority (`(optional)` or required).

## Input ergonomics & validation
- **Helpful HTML attributes:** right `type`, `autocomplete`, `inputmode`, `enterkeyhint`, `autocapitalize="none"` on emails/codes, font-size ≥ `16px` (prevents iOS zoom). Never block paste or password managers.
- **Accept human input loosely:** trim whitespace, accept spaces/dashes in phone/card numbers, and normalize on blur/submit.
- **Validate on blur, clear on input:** flag empty required fields on submit, not while typing for the first time. Show specific inline fixes under the field (`aria-invalid="true"`, `aria-describedby`), focus the first error on submit, and **never clear the form on error**.

## Submit & feedback
- **Specific action label:** "Create project", "Save changes", "Pay $48" — never generic "Submit".
- **Keep enabled:** let clicks trigger validation; disable only while submitting, keeping button dimensions stable (`aria-busy="true"` + inline spinner).
- **Dark-mode autofill:** style `:-webkit-autofill` so browser autofill doesn't flash a harsh white box in dark mode.

# Pattern: Chat & Agent Surfaces

Use for conversational interfaces, AI assistants, and agentic tool-activity views.

## Transcript & reading comfort
- **Readable measure:** constrain message prose to `65–75ch` centered in the conversation column; give code blocks, tables, and rich artifacts room to breathe with clean copy actions.
- **Clear turn separation:** distinguish user messages from assistant responses via alignment, subtle surface tint, or generous spacing — avoid heavy chat bubbles on long technical replies.
- **Smart auto-scroll:** stick to the bottom while streaming only if the user is already near the bottom; if they scroll up to read, stop fighting them and show a subtle "Jump to latest" pill.

## Streaming & tool activity
- **One calm progress presentation:** show either a thinking indicator or a live tool-activity block — never two competing spinners at once.
- **Fold completed steps:** keep running or failed tool calls visible, and collapse finished tool calls into a compact expandable summary ("Used 3 tools") so the actual answer leads.
- **Human-readable labels:** describe what the tool is doing ("Searching docs", "Running tests"), keeping raw IDs and JSON payloads inside expandable details.

## Composer & states
- **Ergonomic input:** auto-growing textarea pinned cleanly at the bottom with `Enter` to send / `Shift+Enter` for newline, a clear Stop button while streaming, and preserved draft text on errors.
- **Helpful empty state:** offer 3–4 concrete starter prompts that execute or prefill cleanly; hide the welcome state once a conversation is active or loading.
- **Clear recovery:** on network or stream failure, keep partial content visible and offer a one-click Retry.

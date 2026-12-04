# Pattern: Vibe-Code Tells

Instant visual signals that a UI was generated without art direction. Remove them on sight.

| Tell | Why it looks cheap | Fix | Lens |
|---|---|---|---|
| Emojis as UI icons (`🚀 ✨ 📊`) | Inconsistent across OSes, screams default generation | One SVG icon library with uniform stroke weight | consistency |
| Icon-in-a-tinted-box feature cards with no product visual | Generic filler; could belong to any SaaS | Replace with real product artifacts (cropped UI, code/output, live preview, real metric) | bolder |
| Default purple/indigo/pink gradients & gradient text | The #1 generic AI template signature | Commit to a real brand palette and typographic scale | colorize |
| Rainbow saturated icons/charts everywhere | Destroys hierarchy; nothing stands out | Calm neutral foundation + one accent + semantic status colors | decolorize |
| Gradient letter-avatars | Instantly reads as generated | Real photo or crisp neutral initials | decolorize |
| Nested cards (padding inside padding inside borders) | Heavy, muddy visual hierarchy | One surface level; group inside with whitespace or 1px rules | layout |
| Identical 3-column card grids repeated down the page | Monotonous, template pacing | Alternate splits, bento hierarchies, full-bleed visuals, editorial bands | layout |
| Identical shadow + hover-lift on every card (even static ones) | Flat sameness; false click affordance | Reserve lift/hover for clickable items; vary surface weight by importance | quieter |
| Thick colored `border-left` stripes on cards/callouts | Dated boilerplate look | Use subtle surface tint, icon, or clean hairline border | quieter |
| Hype copy ("Supercharge", "Seamless", "Unlock", "Next-gen") | Empty filler that erodes credibility | Concrete outcome copy ("Ship in 4 minutes") | clarify |
| Fake decorative charts (no axes, labels, or real data) | Pretty noise that breaks trust | Real axes, units, labels, and real data | polish-details |
| `transition: all`, `ease-in`, or `scale(0)` popovers | Sluggish, detached motion | `transform`/`opacity` only, `ease-out`, start at `scale(0.96)`, `< 300ms` | animate |
| Duplicate KPIs, dead "Coming soon" cards, 3–4 buttons per card | Cluttered, unfinished feel | Show each metric once; cut dead cards; 1 primary action + overflow | distill |

# Pattern: Vibe-Code Tells

Instant visual signals that a UI was generated without art direction. Remove them on sight.

| Tell | Why it looks cheap | Fix | Lens |
|---|---|---|---|
| Emojis as UI icons (`🚀 ✨ 📊`) | Inconsistent across OSes, screams default generation | One SVG icon library with uniform stroke weight | consistency |
| Sparkle icons (`✨`, `Sparkles` SVG) on AI/feature controls | Generic "magic" cliché that hides what the control does | Use an icon for the actual action (summarize, search, filter) or omit it | consistency |
| Icon-in-a-tinted-box feature cards with no product visual | Generic filler; could belong to any SaaS | Replace with real product artifacts (cropped UI, code/output, live preview, real metric) | bolder |
| Three icon cards in a row & repeated 3-column card grids | Monotonous, template pacing | Alternate splits, bento hierarchies, full-bleed visuals, editorial bands | layout |
| Everything wrapped in a card (text, stats, lists) | Visual box clutter when no container is needed | Group with whitespace, alignment, and 1px rules; reserve cards for distinct objects | layout |
| Nested cards (padding inside padding inside borders) | Heavy, muddy visual hierarchy | One surface level; group inside with whitespace or 1px rules | layout |
| Missing left/right container padding (`padding-inline < 16px`) | Content hits viewport edges, looks broken on mobile | Enforce consistent horizontal gutters (`>= 16px` mobile, `>= 24–32px` desktop) on every band | layout |
| Default purple/indigo/pink gradients & gradient text | The #1 generic AI template signature | Commit to a real brand palette and typographic scale | colorize |
| Default cream/beige canvas (`#FAF8F5`, `#F5F0E6`) on unrelated products | Overused faux-editorial paint that clashes with utility/tech tools | Choose a neutral surface palette grounded in `DESIGN.md` and brand identity | colorize |
| Blurry radial glows / mesh orbs (`blur-[120px]`) behind the hero | Generic dark-mode wallpaper that muddies contrast | Use crisp surface contrast, real product visuals, or intentional lighting from `DESIGN.md` | quieter |
| Gratuitous dithering / heavy noise-grain overlays | Trend-chasing texture that degrades type contrast and legibility | Keep surfaces clean; only use subtle texture if specified in `DESIGN.md` without hurting contrast | quieter |
| Rainbow saturated icons/charts everywhere | Destroys hierarchy; nothing stands out | Calm neutral foundation + one accent + semantic status colors | decolorize |
| Gradient letter-avatars | Instantly reads as generated | Real photo or crisp neutral initials | decolorize |
| Identical shadow + hover-lift on every card (even static ones) | Flat sameness; false click affordance | Reserve lift/hover for clickable items; vary surface weight by importance | quieter |
| Thick colored `border-left` stripes on cards/callouts | Dated boilerplate look | Use subtle surface tint, icon, or clean hairline border | quieter |
| Pulsing green status dots (`animate-ping` / `animate-pulse`) on badges | Constant peripheral distraction; fakes real-time telemetry | Use a static semantic dot for genuine live state; drop decorative pulses | quieter |
| Default `Instrument Serif` / `Instrument Sans` pairing without art direction | Overexposed template typography | Choose a deliberate font pairing in `DESIGN.md` matched to the product's voice | typeset |
| One italic word in every headline ("Build what *actually* scales") | Forced faux-editorial trope when repeated across sections | Build emphasis with scale, weight, line breaks, and word choice | typeset |
| Little dots between words (`·` / `•` in taglines, nav, or lists) | Punctuation cliché substituting for real hierarchy | Use spacing, clear typography, or a complete sentence instead of dot-separated buzzwords | typeset |
| Pill badge floating above the hero `<h1>` ("✨ Introducing v2 →") | Boilerplate SaaS hero that pushes the real headline down | Lead directly with the headline; put genuine release notes in a quiet inline link | distill |
| Overusing uppercase eyebrow labels on every section/card | Dilutes hierarchy when every block announces itself twice | Cap eyebrows to 1–2 structural anchors per page; let headings stand alone | distill |
| Decorative numbered sections (`01`, `02`, `03`) on non-sequential bands | Faux-editorial clutter when order has no meaning | Number only true sequential steps or ranked lists | distill |
| Trailing arrows (`→`, `ArrowRight`) on every button | Turns a directional cue into repetitive template noise | Reserve arrows for actual step progression or external links; let verb labels stand alone | distill |
| Hype copy ("Supercharge", "Seamless", "Unlock", "Next-gen") | Empty filler that erodes credibility | Concrete outcome copy ("Ship in 4 minutes") | clarify |
| AI-slop names & hollow words (`Marcus Chen`, `Martinez`, `Thorne`, `Maya`, `Vance`, `Old Man Tiber`, `Elara`, `Nova`, `Aria`, `Luna`, `Sage`, `Lyra`, `Orion`, `Zephyr`, `Vesper`, `Solace`, `"Quiet"`, `"Real"`) | Immediately signals synthetic, unedited placeholder copy | Use grounded, domain-authentic names and concrete nouns/verbs tied to the real product | clarify |
| Staccato two-word sentences ("Ship faster. Scale effortlessly.") | Robotic marketing cadence with zero specificity | Write plain, complete sentences stating what the product does and for whom | clarify |
| Made-up vanity stats ("99.9% faster", "10,000+ teams") | Destroys trust the moment a reader spots fabricated numbers | Use verified metrics with units and scope, or omit stats altogether | clarify |
| Fake decorative charts (no axes, labels, or real data) | Pretty noise that breaks trust | Real axes, units, labels, and real data | polish-details |
| Every section hidden at `opacity: 0` and fading in on scroll | Delays reading, leaves blank gaps during fast scroll | Render sections visible on load; reserve scroll motion for focal transitions and honor `prefers-reduced-motion` | animate |
| `transition: all`, `ease-in`, or `scale(0)` popovers | Sluggish, detached motion | `transform`/`opacity` only, `ease-out`, start at `scale(0.96)`, `< 300ms` | animate |
| Duplicate KPIs, dead "Coming soon" cards, 3–4 buttons per card | Cluttered, unfinished feel | Show each metric once; cut dead cards; 1 primary action + overflow | distill |

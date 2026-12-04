export interface ShowcaseMark {
  tag: string;
  title: string;
  detail: string;
}

export interface ShowcaseItem {
  slug: string;
  title: string;
  product: string;
  archetype: string;
  surface: string;
  mobile?: boolean;
  width: number;
  height: number;
  blurb: string;
  marks: ShowcaseMark[];
}

export const showcase: ShowcaseItem[] = [
  {
    slug: "dashboard",
    title: "Dashboard",
    product: "DeployGrid",
    archetype: "Precision Tool",
    surface: "Desktop · Light",
    width: 1440,
    height: 900,
    blurb: "Replaced a purple-indigo gradient sidebar, welcome hero, and emoji KPI cards with an architectural hairline grid where telemetry, incident triage, and deployments fit above the fold.",
    marks: [
      { tag: "Signal", title: "One vermilion incident channel", detail: "Removed rainbow KPI accents and contradictory health pills" },
      { tag: "Data", title: "Annotated 120ms SLA spline", detail: "Paired peak latency callout with direct P2 rollback action" },
      { tag: "Density", title: "Everything scannable above the fold", detail: "Deployments and 4 edge regions visible without scrolling" },
    ],
  },
  {
    slug: "mobile-finance",
    title: "Mobile Finance",
    product: "Vault",
    archetype: "Atmospheric Dark",
    surface: "Mobile 390 · Dark",
    mobile: true,
    width: 756,
    height: 1652,
    blurb: "Cleared out the neon gradient virtual card, emoji action circles, and AI promo banner for layered obsidian surfaces, tabular numerals, daily safe pace, and a clean 4-tab bar.",
    marks: [
      { tag: "Surface", title: "Layered obsidian + 1px hairlines", detail: "Replaced neon purple-pink gradients and glowing card chrome" },
      { tag: "Clarity", title: "Daily safe pace & budget bar", detail: "One restrained coral over-limit alert instead of noisy badges" },
      { tag: "Navigation", title: "Clean 4-tab bar, zero clipping", detail: "All 5 recent activity rows sit comfortably above the dock" },
    ],
  },
  {
    slug: "chat",
    title: "AI Chat",
    product: "Kestrel",
    archetype: "Atmospheric Dark",
    surface: "Desktop · Dark",
    width: 1440,
    height: 900,
    blurb: "Turned a cluttered slate-and-blue chat template with raw model controls and a plain code dump into a calm three-pane coding workspace with a live unified-diff patch inspector.",
    marks: [
      { tag: "Workflow", title: "Split unified-diff patch pane", detail: "Direct Apply patch and Run tests actions instead of copy-paste" },
      { tag: "Chrome", title: "Stripped raw header controls", detail: "Removed temperature sliders and destructive Clear Chat button" },
      { tag: "Reading", title: "Single-line tool trace & measure", detail: "Replaced wide walls of text with scannable editorial prose" },
    ],
  },
  {
    slug: "settings",
    title: "Billing & Settings",
    product: "Ledger",
    archetype: "Tactile Minimal",
    surface: "Desktop · Light",
    width: 1440,
    height: 900,
    blurb: "Replaced double navigation bars, a yellow renewal banner, heavy bordered boxes, and competing colored buttons with a warm-alabaster rail and single-column reading rhythm.",
    marks: [
      { tag: "Structure", title: "Single-column hairline rhythm", detail: "Replaced boxed panels and double nav strips with quiet rules" },
      { tag: "Restraint", title: "Danger action tucked at bottom", detail: "Removed screaming red Danger Zone box beside billing inputs" },
      { tag: "Tables", title: "Tabular invoice history", detail: "Right-aligned numerals with subtle status dots, no grid lines" },
    ],
  },
  {
    slug: "onboarding",
    title: "Onboarding",
    product: "Pulse",
    archetype: "Tactile Minimal",
    surface: "Desktop · Light",
    width: 1440,
    height: 900,
    blurb: "Replaced a bloated five-step modal wizard, Pro Tip banner, emoji cards, and floating sales chat pill with a calm split-screen flow, official logos, and a live workspace preview.",
    marks: [
      { tag: "Focus", title: "Split-screen setup + live preview", detail: "Replaced 5-step circle stepper with a 3-segment hairline" },
      { tag: "Craft", title: "Official brand & language logos", detail: "Real TypeScript, Go, Python, and GitHub marks, zero placeholders" },
      { tag: "Noise", title: "Removed promo banners & chat pill", detail: "Cut competing footer buttons down to Back, Skip, and Continue" },
    ],
  },
];

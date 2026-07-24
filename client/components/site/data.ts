import {
  Activity,
  Bolt,
  Database,
  LayoutDashboard,
  Sparkles,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";

/** Brand accent, shared with JS-driven contexts (Three.js materials, canvases). */
export const ACCENT = "#b6f54d";
export const INK = "#07100e";

export const nav = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: Activity, label: "Intelligence" },
  { icon: Database, label: "Data sources" },
  { icon: WandSparkles, label: "Automations" },
] as const;

export type NavLabel = (typeof nav)[number]["label"];

export interface FlowStep {
  number: string;
  title: string;
  copy: string;
  icon: LucideIcon;
  detail: string;
}

/** The three-stage narrative: Ingest → Analyze → Generate. */
export const flowSteps: FlowStep[] = [
  {
    number: "01",
    title: "Ingest data",
    copy: "Every signal — product, revenue, support — streams into one governed layer.",
    icon: Database,
    detail: "12 sources connected",
  },
  {
    number: "02",
    title: "Analyze with AI",
    copy: "Xai reasons over the full context graph to surface the patterns that matter.",
    icon: Sparkles,
    detail: "Context graph enriched",
  },
  {
    number: "03",
    title: "Generate insight",
    copy: "Live intelligence becomes a decision — and, when you want, an automation.",
    icon: Bolt,
    detail: "4 actions recommended",
  },
];

export interface Metric {
  value: string;
  label: string;
  delta: string;
  positive?: boolean;
}

export interface TabView {
  breadcrumb: string;
  title: string;
  metrics: Metric[];
  /** 6 normalized points (0..1) driving the mini area chart. */
  series: number[];
  briefing: string;
  rows: { name: string; amount: string; score: string }[];
  rowsHeading: string;
}

/**
 * Distinct content per sidebar tab so switching produces a real state
 * transition, not a cosmetic highlight.
 */
export const tabViews: Record<NavLabel, TabView> = {
  Overview: {
    breadcrumb: "Overview / Northstar",
    title: "Revenue intelligence",
    metrics: [
      { value: "$4.86m", label: "Pipeline value", delta: "+12.8%", positive: true },
      { value: "31.4%", label: "Win probability", delta: "+4.2%", positive: true },
      { value: "2.6d", label: "Signal latency", delta: "−18.4%", positive: true },
    ],
    series: [0.18, 0.32, 0.28, 0.54, 0.62, 0.86],
    briefing:
      "Enterprise pipeline is trending above forecast, led by expansion signals in 3 key accounts.",
    rowsHeading: "High-intent accounts",
    rows: [
      { name: "Orbia Systems", amount: "$422k", score: "96" },
      { name: "Aperture Labs", amount: "$318k", score: "92" },
      { name: "Northstar Co.", amount: "$289k", score: "88" },
    ],
  },
  Intelligence: {
    breadcrumb: "Intelligence / Signals",
    title: "Signal intelligence",
    metrics: [
      { value: "1,284", label: "Signals scored", delta: "+22%", positive: true },
      { value: "94.1%", label: "Model confidence", delta: "+1.9%", positive: true },
      { value: "37", label: "Anomalies flagged", delta: "+6", positive: false },
    ],
    series: [0.42, 0.38, 0.66, 0.5, 0.78, 0.7],
    briefing:
      "Usage-intent signals spiked 22% this week. Two anomalies in churn risk warrant a human review.",
    rowsHeading: "Top signals by impact",
    rows: [
      { name: "Expansion intent", amount: "412 hits", score: "High" },
      { name: "Churn risk", amount: "96 hits", score: "Med" },
      { name: "Product qualified", amount: "271 hits", score: "High" },
    ],
  },
  "Data sources": {
    breadcrumb: "Data sources / Connections",
    title: "Connected data layer",
    metrics: [
      { value: "12", label: "Sources connected", delta: "+3", positive: true },
      { value: "99.98%", label: "Sync health", delta: "+0.1%", positive: true },
      { value: "48ms", label: "Ingest latency", delta: "−12ms", positive: true },
    ],
    series: [0.7, 0.72, 0.68, 0.74, 0.71, 0.76],
    briefing:
      "All critical sources are healthy. Salesforce and Snowflake are syncing in near real time.",
    rowsHeading: "Active connections",
    rows: [
      { name: "Snowflake", amount: "Streaming", score: "OK" },
      { name: "Salesforce", amount: "2m ago", score: "OK" },
      { name: "Segment", amount: "Streaming", score: "OK" },
    ],
  },
  Automations: {
    breadcrumb: "Automations / Agents",
    title: "Autonomous agents",
    metrics: [
      { value: "9", label: "Active agents", delta: "+2", positive: true },
      { value: "146", label: "Actions this week", delta: "+31%", positive: true },
      { value: "4.2h", label: "Analyst time saved", delta: "+0.8h", positive: true },
    ],
    series: [0.2, 0.4, 0.35, 0.6, 0.72, 0.9],
    briefing:
      "The expansion-signal agent created 4 briefs today and routed each to the right account owner.",
    rowsHeading: "Recent agent runs",
    rows: [
      { name: "Expansion signal", amount: "4 actions", score: "Active" },
      { name: "Churn watch", amount: "2 actions", score: "Active" },
      { name: "QBR prep", amount: "1 action", score: "Idle" },
    ],
  },
};

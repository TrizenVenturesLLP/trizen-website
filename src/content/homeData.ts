import {
  Building2,
  Factory,
  HeartPulse,
  Landmark,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

export interface IndustryChip {
  id: string;
  name: string;
  slug?: string;
  outcome: string;
  icon: LucideIcon;
}

export interface MetricClaim {
  id: string;
  value: number;
  suffix: string;
  label: string;
  footnoteAnchor: string;
  sourceCaseStudySlug?: string;
  source: string;
  timeframe: string;
}

/** Home industry strip - links into /industries/:slug */
export const industryChips: IndustryChip[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    slug: "healthcare",
    outcome: "Reduce administrative workload",
    icon: HeartPulse,
  },
  {
    id: "financial-services",
    name: "Finance",
    slug: "financial-services",
    outcome: "Review documents with less manual effort",
    icon: Landmark,
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    outcome: "Improve operational workflows",
    icon: Factory,
  },
  {
    id: "retail",
    name: "Retail",
    outcome: "Streamline customer and store operations",
    icon: ShoppingBag,
  },
  {
    id: "real-estate",
    name: "Real estate",
    slug: "real-estate",
    outcome: "Streamline lease operations",
    icon: Building2,
  },
];

/**
 * Outcome claims shown on home.
 * Footnotes + case-study links ground numbers (enterprise credibility).
 */
export const metricClaims: MetricClaim[] = [
  {
    id: "m1",
    value: 70,
    suffix: "%",
    label: "Faster exception handling",
    footnoteAnchor: "1",
    sourceCaseStudySlug: "logistics-operations-agents",
    source: "Logistics Operations Agents",
    timeframe: "Pilot vs. pre-pilot baseline",
  },
  {
    id: "m2",
    value: 55,
    suffix: "%",
    label: "Shorter review cycles",
    footnoteAnchor: "2",
    sourceCaseStudySlug: "banking-document-intelligence",
    source: "Banking Document Intelligence",
    timeframe: "Deployment vs. prior review cycles",
  },
  {
    id: "m3",
    value: 50,
    suffix: "%",
    label: "Faster payroll processing",
    footnoteAnchor: "3",
    source: "TrizenHR customer report",
    timeframe: "After adoption",
  },
  {
    id: "m4",
    value: 4,
    suffix: "",
    label: "Automated steps from clock-in to payslip",
    footnoteAnchor: "4",
    source: "TrizenHR workflow",
    timeframe: "Per payroll run",
  },
];

export const metricFootnotes: { anchor: string; text: string }[] = [
  {
    anchor: "1",
    text: "Measured on exception-handling cycle time in a logistics operations engagement (see Logistics Operations Agents).",
  },
  {
    anchor: "2",
    text: "Document review cycle compression in a banking document-intelligence deployment.",
  },
  {
    anchor: "3",
    text: "Customer-reported payroll processing time reduction after adopting TrizenHR (mid-market HR team).",
  },
  {
    anchor: "4",
    text: "TrizenHR automated workflow: mark attendance → auto-sync → process payroll → generate reports.",
  },
];

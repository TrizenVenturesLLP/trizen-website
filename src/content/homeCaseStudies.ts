export type HomeCaseStudyCategory =
  | "Healthcare"
  | "E-commerce"
  | "Real estate"
  | "AI";

export interface HomeCaseStudyProject {
  title: string;
  category: HomeCaseStudyCategory;
  industry: string;
  outcome: string;
  image: string;
  url: string;
  status: "live" | "coming-soon";
}

export const homeCaseStudyProjects: HomeCaseStudyProject[] = [
  {
    title: "AI operations optimization for a national logistics leader",
    category: "AI",
    industry: "Logistics",
    outcome: "70% faster response times",
    image: "/case-studies/ai-preview.svg",
    url: "/case-studies/logistics-operations-agents",
    status: "live",
  },
  {
    title: "Commerce Command",
    category: "E-commerce",
    industry: "Retail",
    outcome: "A flexible storefront concept for growing retail brands.",
    image: "/case-studies/commerce-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "Document intelligence for a regional banking group",
    category: "AI",
    industry: "Financial Services",
    outcome: "55% reduction in review cycle time",
    image: "/case-studies/ai-preview.svg",
    url: "/case-studies/banking-document-intelligence",
    status: "live",
  },
  {
    title: "ClinicFlow Portal",
    category: "Healthcare",
    industry: "Healthcare",
    outcome: "A patient-friendly portal for appointments and care updates.",
    image: "/case-studies/healthcare-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "Administrative automation for a regional hospital network",
    category: "Healthcare",
    industry: "Healthcare",
    outcome: "60% less administrative time",
    image: "/case-studies/healthcare-preview.svg",
    url: "/case-studies/healthcare-admin-automation",
    status: "live",
  },
  {
    title: "PropertyPulse",
    category: "Real estate",
    industry: "Real estate",
    outcome: "A property discovery experience with intelligent search.",
    image: "/case-studies/real-estate-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "Support Copilot",
    category: "AI",
    industry: "Customer support",
    outcome: "A support workspace concept for faster customer answers.",
    image: "/case-studies/ai-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "Market Basket",
    category: "E-commerce",
    industry: "Retail",
    outcome: "A curated shopping experience for independent sellers.",
    image: "/case-studies/commerce-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "CareBridge",
    category: "Healthcare",
    industry: "Healthcare",
    outcome: "A connected care coordination concept for clinical teams.",
    image: "/case-studies/healthcare-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "UrbanNest",
    category: "Real estate",
    industry: "Real estate",
    outcome: "A modern residential property showcase concept.",
    image: "/case-studies/real-estate-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "Insight Studio",
    category: "AI",
    industry: "Business intelligence",
    outcome: "A sample analytics dashboard for turning data into action.",
    image: "/case-studies/ai-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "FreshCart",
    category: "E-commerce",
    industry: "Retail",
    outcome: "A streamlined grocery ordering experience concept.",
    image: "/case-studies/commerce-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "MedTrack",
    category: "Healthcare",
    industry: "Healthcare",
    outcome: "A health tracking and follow-up experience concept.",
    image: "/case-studies/healthcare-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "HomeScout",
    category: "Real estate",
    industry: "Real estate",
    outcome: "A home search concept with tailored recommendations.",
    image: "/case-studies/real-estate-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "Invoice Intelligence",
    category: "AI",
    industry: "Finance operations",
    outcome: "A document workflow concept for finance operations.",
    image: "/case-studies/ai-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "Style Edit",
    category: "E-commerce",
    industry: "Retail",
    outcome: "A fashion retail storefront and product discovery concept.",
    image: "/case-studies/commerce-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "Wellness Desk",
    category: "Healthcare",
    industry: "Healthcare",
    outcome: "A digital wellness and appointment booking concept.",
    image: "/case-studies/healthcare-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
  {
    title: "BuildSpace",
    category: "Real estate",
    industry: "Real estate",
    outcome: "A project presentation concept for property developers.",
    image: "/case-studies/real-estate-preview.svg",
    url: "/contact",
    status: "coming-soon",
  },
];

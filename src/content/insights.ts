import { getAllInsightArticles } from "@/content/insightArticles";

export interface InsightPost {
  /** Stable id for keys / future CMS */
  id: string;
  category: string;
  title: string;
  excerpt: string;
  /** Internal path or external URL */
  href: string;
  /** Reading time label for resource cards */
  readTime?: string;
  /** Resource type for listing chips */
  type?: "Brief" | "Case study" | "Service deep-dive" | "Research note";
  draft?: boolean;
}

/** Curated service topics on /insights, linked to their detailed service pages. */
export const insightPosts: InsightPost[] = [
  {
    id: "ai-intelligent-solutions",
    category: "AI & Intelligent Solutions",
    title: "Putting AI to work on real business needs",
    excerpt:
      "Explore AI agents, machine learning, and generative AI solutions designed around your workflows, goals, and teams.",
    href: "/services/ai-solutions",
  },
  {
    id: "custom-software-development",
    category: "Custom Software Development",
    title: "Software shaped around your business",
    excerpt:
      "Learn how web, mobile, CRM, ERP, and enterprise applications can be designed to fit your users and operations.",
    href: "/services/custom-software-development",
  },
  {
    id: "business-process-automation",
    category: "Business Process Automation",
    title: "Making everyday processes work better",
    excerpt:
      "See how workflow automation, system integrations, and AI-powered operations can reduce repetitive manual work.",
    href: "/services/business-process-automation",
  },
  {
    id: "data-analytics-intelligence",
    category: "Data Analytics & Intelligence",
    title: "Turning business data into useful decisions",
    excerpt:
      "Explore analytics, predictive modelling, dashboards, and business intelligence that help teams make informed decisions.",
    href: "/services/data-analytics-intelligence",
  },
  {
    id: "product-engineering",
    category: "Product Engineering",
    title: "From product idea to a solution people can use",
    excerpt:
      "Discover support for MVPs, SaaS platforms, and end-to-end product development—from planning through ongoing improvement.",
    href: "/services/product-engineering",
  },
  {
    id: "technology-consulting",
    category: "Technology Consulting",
    title: "Choosing a practical technology path",
    excerpt:
      "Understand how technology strategy, digital transformation planning, and development teams can support your business goals.",
    href: "/services/technology-consulting",
  },
];

export function getAllInsightPosts(): InsightPost[] {
  return insightPosts.filter((post) => !post.draft);
}

export function getInsightPostById(id: string): InsightPost | undefined {
  return insightPosts.find((post) => post.id === id && !post.draft);
}

export function getInsightCategories(): string[] {
  return [
    ...new Set([
      ...getAllInsightPosts().map((post) => post.category),
      ...getAllInsightArticles().map((article) => article.category),
    ]),
  ];
}

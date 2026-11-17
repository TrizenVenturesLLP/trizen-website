import { getAllCaseStudies } from "@/content/caseStudies";
import { getAllIndustries } from "@/content/industries";
import { getAllProducts } from "@/content/products";
import { primaryServiceAreas } from "@/content/services";

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  /** Extra path prefixes that keep this item active (for grouped IA) */
  match?: string[];
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export type SocialNetwork =
  | "linkedin"
  | "x"
  | "facebook"
  | "instagram"
  | "careers";

export interface SocialLink {
  id: SocialNetwork;
  label: string;
  href: string;
}

export const siteConfig = {
  /** Public marketing brand */
  name: "Trizen",
  /** Legal entity for copyright and legal surfaces */
  legalName: "Trizen Ventures LLP",
  /** Short brand tagline (footer, hero eyebrow) */
  tagline: "Automate. Optimize. Accelerate.",
  /** Category / positioning line */
  positioning: "Technology Solutions & AI-led Digital Transformation",
  /**
   * What we do - About intro (business transformation scope).
   * Distinct from heroSupporting (outcomes-focused) and capability (how we deliver).
   */
  valueProposition:
    "We help startups, SMEs, and established businesses plan and deliver technology solutions that improve how they work and grow.",
  /** Core promise - footer, SEO defaults, About teaser */
  description:
    "Technology solutions and AI-led digital transformation for startups, SMEs, and established businesses.",
  mission: "Make technology practical and valuable for every business.",
  vision:
    "Become a trusted AI transformation partner for businesses worldwide.",
  /** How we work - About / Services narrative */
  capability:
    "We advise, design, build, integrate, and improve AI, software, automation, and data solutions around real business needs.",
  /** Home hero supporting copy */
  heroSupporting:
    "We help startups, SMEs, and established businesses plan, build, and scale AI, software, automation, and data solutions.",
  /** Home hero H1 */
  heroHeadline: "Technology solutions for AI-led transformation.",
  contactHref: "/contact",
  careersHref: "https://careers.trizenventures.com/",
  insightsHref: "/insights",
  linkedInHref: "https://www.linkedin.com/company/trizenventuresllp/",
  xHref: "https://x.com/TrizenVenture",
  facebookHref: "https://www.facebook.com/trizenventures/",
  instagramHref: "https://www.instagram.com/trizenventures",
  email: "contact@trizenventures.com",
  /** Display + tel: link (E.164 without spaces) */
  phoneDisplay: "+91 8639648822",
  phoneTel: "+918639648822",
  websiteHref: "https://trizenventures.com",
  websiteLabel: "trizenventures.com",
  registeredOffice: {
    label: "Registered Office",
    lines: [
      "65-3-747/18, Vayaputranagara area,",
      "Sriharipuram, Gajuwaka,",
      "Visakhapatnam (Urban), 530026,",
      "Andhra Pradesh, India",
    ],
  },
} as const;

/** Footer social / external profile links with icons */
export const socialLinks: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: siteConfig.linkedInHref,
  },
  {
    id: "x",
    label: "X (Twitter)",
    href: siteConfig.xHref,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: siteConfig.facebookHref,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: siteConfig.instagramHref,
  },
  {
    id: "careers",
    label: "Careers",
    href: siteConfig.careersHref,
  },
];

/**
 * Lean primary nav - Services, Products, proof, thought leadership, company.
 */
export const primaryNav: NavLink[] = [
  { label: "Services", href: "/services" },
  {
    label: "Products",
    href: "/products",
    match: ["/products"],
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Published public pages shown in the footer sitemap */
export const footerColumns: FooterColumn[] = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "All services", href: "/services" },
      ...primaryServiceAreas.map((area) => ({
        label: area.title,
        href: `/services/${area.slug}`,
      })),
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Industries", href: "/industries" },
      ...getAllIndustries().map((industry) => ({
        label: industry.title,
        href: `/industries/${industry.slug}`,
      })),
    ],
  },
  {
    title: "Work with us",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: siteConfig.careersHref, external: true },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Products", href: "/products" },
      ...getAllProducts().map((product) => ({
        label: product.name,
        href: `/products/${product.slug}`,
      })),
      { label: "Case Studies", href: "/case-studies" },
      ...getAllCaseStudies().map((study) => ({
        label: study.title,
        href: `/case-studies/${study.slug}`,
      })),
      { label: "Insights", href: "/insights" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

/** Compact footer navigation links shown above the registered office. */
export const footerNavigationColumns: FooterColumn[] = [
  {
    title: "Industries",
    links: getAllIndustries().map((industry) => ({
      label: industry.title,
      href: `/industries/${industry.slug}`,
    })),
  },
  {
    title: "What we help with",
    links: [
      { label: "Services", href: "/services" },
      { label: "Products", href: "/products" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Insights", href: "/insights" },
    ],
  },
  {
    title: "Services",
    links: [
      ...primaryServiceAreas.map((area) => ({
        label: area.title,
        href: `/services/${area.slug}`,
      })),
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: siteConfig.contactHref },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Careers", href: siteConfig.careersHref, external: true },
    ],
  },
];

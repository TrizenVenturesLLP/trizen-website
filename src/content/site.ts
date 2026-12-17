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
    "Trizen Ventures is a technology and business solutions company delivering AI solutions, AI-powered automation, custom software development, data intelligence, and technology consulting services to clients across industries.",
  /** Home hero H1 */
  heroHeadline: "Technology solutions for AI-led transformation.",
  contactHref: "/contact",
  consultationHref: "https://calendly.com/projects-trizen/30min",
  careersHref: "https://careers.trizenventures.com/",
  insightsHref: "/insights",
  linkedInHref: "https://www.linkedin.com/company/trizenventures/",
  xHref: "https://x.com/TrizenVenture",
  facebookHref: "https://www.facebook.com/trizenventures/",
  instagramHref: "https://www.instagram.com/trizenindia/",
  email: "contact@trizenventures.com",
  gstin: "36AAVFT8738P1ZT",
  /** Display + tel: links (E.164 without spaces) */
  phoneNumbers: [
    { display: "8639648822", tel: "+918639648822" },
    { display: "9063605916", tel: "+919063605916" },
  ],
  websiteHref: "https://trizenventures.com",
  websiteLabel: "trizenventures.com",
  registeredOffice: {
    label: "Registered Office",
    lines: [
      "Trizen Ventures LLP",
      "Vayaputranagara area, Gajuwaka,",
      "Visakhapatnam, Andhra Pradesh 530011",
    ],
  },
  operationalAddress: {
    label: "Office Address",
    lines: [
      "Second Floor, Vipra's Elite,",
      "Street No. 1, Patrika Nagar, HITEC City,",
      "Hyderabad, Telangana 500072",
    ],
    mapsHref: "https://maps.app.goo.gl/HoGRSK1nYxM2DzEz8",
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
    links: primaryServiceAreas.map((area) => ({
      label: area.title,
      href: `/services/${area.slug}`,
    })),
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
      { label: "Insights", href: "/insights" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

/** Compact footer navigation links shown above the registered office. */
export const footerNavigationColumns: FooterColumn[] = [
  {
    title: "Services",
    links: primaryServiceAreas.map((area) => ({
      label: area.title,
      href: `/services/${area.slug}`,
    })),
  },
  {
    title: "Industries",
    links: getAllIndustries().map((industry) => ({
      label: industry.title,
      href: `/industries/${industry.slug}`,
    })),
  },
  {
    title: "Products & Resources",
    links: [
      { label: "Products", href: "/products" },
      ...getAllProducts().slice(0, 3).map((product) => ({
        label: product.name,
        href: `/products/${product.slug}`,
      })),
      { label: "Case Studies", href: "/case-studies" },
      { label: "Insights", href: "/insights" },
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

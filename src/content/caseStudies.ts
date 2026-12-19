export interface CaseStudy {
  slug: string;
  sector: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  headline: string;
  description: string;
  challenge: string;
  solution: string;
  /** Primary outcome headline, e.g. "70% faster response times" */
  outcome: string;
  outcomeDetail: string;
  /** Business impact narrative */
  businessImpact: string;
  /** KPI tiles */
  metrics: { label: string; value: string }[];
  /** Technologies used on the engagement */
  technologyStack: string[];
  approach: string[];
  featured?: boolean;
  draft?: boolean;
}

export const caseStudiesIndexSeo = {
  title: "Software Development & AI Case Studies",
  description:
    "Explore Trizen Ventures' case studies showcasing custom software development, AI solutions, automation, and digital platforms across diverse industries.",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "extrahand",
    sector: "E-commerce",
    title: "ExtraHand — home services and daily essentials",
    metaTitle: "ExtraHand – Home Services Marketplace Case Study",
    metaDescription:
      "Explore how Trizen developed ExtraHand, a digital marketplace connecting customers with service professionals for home services and daily needs.",
    headline: "One platform for home services, hourly help, and everyday essentials",
    description:
      "A live consumer platform that brings home services, hourly assistance, and daily-essentials shopping into one connected experience.",
    challenge:
      "Customers needed a simpler way to find home-service professionals, request nearby work, and shop for everyday essentials without coordinating across disconnected channels.",
    solution:
      "ExtraHand combines service booking, fixed-price options, hourly assistance, professional matching, partner onboarding, and ExtraMart daily essentials with customer and provider app experiences.",
    outcome: "One connected home-services platform",
    outcomeDetail: "Services, hourly help, and daily essentials",
    businessImpact:
      "Creates a single customer journey for home needs while giving service partners a route to receive customer leads and manage bookings.",
    metrics: [
      { value: "Live", label: "Customer-facing platform" },
      { value: "3", label: "Connected product areas" },
      { value: "Mobile", label: "Customer and partner access" },
    ],
    technologyStack: ["Web platform", "Mobile apps", "Booking workflows", "Service matching", "WhatsApp integrations"],
    approach: [
      "Mapped the customer journey across services and essentials",
      "Built fixed-price and hourly-assistance booking flows",
      "Designed provider onboarding and service-professional workflows",
      "Connected customer, partner, messaging, and operations touchpoints",
    ],
    featured: true,
  },
  {
    slug: "drstethos",
    sector: "Healthcare",
    title: "DrStethos — verified doctor and hospital hiring",
    metaTitle: "DrStethos – Healthcare Recruitment Case Study",
    metaDescription:
      "Discover how Trizen developed DrStethos, a healthcare recruitment platform connecting verified doctors with trusted hospitals for jobs and staffing needs.",
    headline: "Healthcare hiring across jobs, shifts, interviews, and staffing",
    description:
      "A healthcare hiring platform designed to connect verified doctors with trusted hospitals.",
    challenge:
      "Doctors and hospitals need a clearer, more structured way to discover opportunities, coordinate hiring, and manage staffing requirements.",
    solution:
      "DrStethos provides doctor and hospital discovery for permanent roles, shifts, interviews, and staffing through a purpose-built healthcare employment experience.",
    outcome: "A focused healthcare hiring platform",
    outcomeDetail: "Doctors, hospitals, jobs, shifts, and staffing",
    businessImpact:
      "Creates a dedicated channel for healthcare employment instead of relying on general recruitment workflows.",
    metrics: [
      { value: "Verified", label: "Doctor-focused hiring" },
      { value: "Hospitals", label: "Trusted employer access" },
      { value: "Roles", label: "Jobs and shift opportunities" },
    ],
    technologyStack: ["Web platform", "Hiring profiles", "Interview workflows", "Healthcare staffing"],
    approach: [
      "Focused the experience on doctors and hospitals",
      "Organized opportunities around jobs and shifts",
      "Connected hiring activity with interview and staffing workflows",
      "Built a specialized identity for healthcare recruitment",
    ],
    featured: true,
  },
  {
    slug: "normiloans",
    sector: "Education",
    title: "Normiloans — education loan lifecycle platform",
    metaTitle: "Normiloans – Education Lending Case Study",
    metaDescription:
      "Explore how Trizen developed Normiloans, a digital education lending platform designed to simplify access to education financing for students.",
    headline: "From education-loan lead capture to disbursement",
    description:
      "A B2C and B2B education-lending platform that connects students, channel partners, banks, and NBFCs.",
    challenge:
      "Education-loan cases require many documents, lender submissions, approvals, disbursements, and commission reconciliations that are often managed through spreadsheets.",
    solution:
      "Normiloans manages the complete case journey: lead capture, student and document files, lender matching and submission, processing, sanction, disbursement, college joining, and commission reconciliation.",
    outcome: "An end-to-end education-lending workflow",
    outcomeDetail: "Lead capture through disbursement",
    businessImpact:
      "Keeps student cases, lender activity, disbursements, and partner commissions in one operating platform.",
    metrics: [
      { value: "B2C", label: "Student application journey" },
      { value: "B2B", label: "Channel partner workflow" },
      { value: "Lead-to-disbursement", label: "Connected case lifecycle" },
    ],
    technologyStack: ["Web platform", "Loan case management", "Document workflows", "Lender submissions", "Analytics"],
    approach: [
      "Modeled the complete education-loan lifecycle",
      "Unified student, lender, partner, and operations information",
      "Added document, sanction, disbursement, and joining workflows",
      "Included pipeline and commission visibility for operating teams",
    ],
    featured: true,
  },
  {
    slug: "rentomate",
    sector: "Community",
    title: "Rentomate - rental matching platform",
    metaTitle: "Rentomate – Rental Matching Case Study",
    metaDescription:
      "Discover how Trizen developed Rentomate, a rental matching platform that simplifies PG, shared accommodation, and flat discovery based on user preferences.",
    headline: "Find PGs, shared flats, and rental homes with less guesswork",
    description:
      "A location-aware rental discovery platform that helps people match with suitable PGs, shared flats, and entire homes.",
    challenge:
      "People searching for rentals often navigate disconnected listings, unclear locations, and property details that do not match their preferences.",
    solution:
      "Rentomate combines preference-based matching, location and distance visibility, budget filters, move-in requirements, and property listings in a guided rental search experience.",
    outcome: "A focused rental-matching experience",
    outcomeDetail: "PGs, shared flats, and entire flats",
    businessImpact:
      "Makes rental discovery easier for renters while organizing listings around location, budget, move-in needs, and shared-flat preferences.",
    metrics: [
      { value: "Location", label: "Area and distance-aware search" },
      { value: "PG + flat", label: "Matching property formats" },
      { value: "Budget", label: "Preference-led rental discovery" },
    ],
    technologyStack: ["Web platform", "Rental listings", "Location matching", "Preference filters", "Property discovery"],
    approach: [
      "Mapped renter preferences across budget, location, and property type",
      "Organized listings for PGs, shared flats, and entire flats",
      "Added location, distance, and move-in context to property discovery",
      "Designed a guided matching journey around the renter's requirements",
    ],
    featured: true,
  },
  {
    slug: "happymomentsindia",
    sector: "Community",
    title: "HappyMomentsIndia - event vendor discovery",
    metaTitle: "HappyMomentsIndia – Event Marketplace Case Study",
    metaDescription:
      "Explore how Trizen developed HappyMomentsIndia, an event vendor marketplace featuring text and voice input, smart matching, and vendor discovery.",
    headline: "Find the right event vendors for the budget and vision",
    description:
      "An event planning and vendor discovery platform for finding trusted professionals across categories and celebration needs.",
    challenge:
      "People planning events often need to compare many vendors, budgets, services, availability, and reviews across disconnected channels.",
    solution:
      "HappyMomentsIndia combines conversational, voice, and text requirements with smart matching to help customers discover event vendors suited to their occasion and budget.",
    outcome: "A guided event-vendor marketplace",
    outcomeDetail: "Event tools, vendor discovery, and trusted reviews",
    businessImpact:
      "Simplifies vendor discovery for customers and gives event professionals a focused route to new, relevant enquiries.",
    metrics: [
      { value: "Voice + text", label: "Natural requirement capture" },
      { value: "Smart match", label: "Budget and vision-led discovery" },
      { value: "Vendors", label: "Category-based event marketplace" },
    ],
    technologyStack: ["Web platform", "Vendor marketplace", "Smart matching", "Voice input", "Reviews"],
    approach: [
      "Organized event categories and vendor services",
      "Designed voice, text, and guided requirement flows",
      "Matched customer budgets and vision with relevant vendors",
      "Presented vendor trust signals and event planning tools",
    ],
    featured: true,
  },
  {
    slug: "trizen-hr",
    sector: "Workforce Operations",
    title: "TrizenHR — attendance and payroll platform",
    headline: "Clock-in to payslip in one workforce system",
    description:
      "A standalone SaaS product for attendance, leave, payroll, payslips, and role-based workforce visibility.",
    challenge:
      "Growing teams often manage attendance, leave, approvals, payroll, and reports in separate spreadsheets or tools.",
    solution:
      "TrizenHR combines web and mobile attendance, photo-backed check-in, leave and approvals, automated payroll components, payslips, dashboards, and audit-ready exports.",
    outcome: "A connected workforce-operations platform",
    outcomeDetail: "Attendance, leave, payroll, and reporting",
    businessImpact:
      "Gives employees, managers, HR, and administrators a shared workflow from attendance through payroll.",
    metrics: [
      { value: "Web + mobile", label: "Attendance access" },
      { value: "Automated", label: "Leave-to-payroll flow" },
      { value: "Role-based", label: "Admin, HR, manager, and employee views" },
    ],
    technologyStack: ["SaaS", "Web application", "Mobile check-in", "Payroll workflows", "Reporting"],
    approach: [
      "Mapped the employee attendance and leave journey",
      "Designed role-specific admin, HR, manager, and employee views",
      "Connected attendance and approvals with payroll",
      "Added payslips and audit-ready workforce reports",
    ],
    draft: true,
  },
  {
    slug: "trizen-dialog",
    sector: "WhatsApp Operations",
    title: "TrizenDialog — WhatsApp Business operations console",
    headline: "Templates, sends, delivery status, and integrations",
    description:
      "A console and API for managing WhatsApp Business templates, notifications, delivery states, webhooks, and integrations.",
    challenge:
      "Operations teams need reliable control over Meta templates, one-off sends, delivery status, retries, API integrations, and event-driven notifications.",
    solution:
      "TrizenDialog provides template sync and preview, API-first sends, clear delivery states, signed webhooks, multi-number routing, and role-based administration.",
    outcome: "One console for WhatsApp operations",
    outcomeDetail: "Templates, sends, status, and backend events",
    businessImpact:
      "Reduces the operational complexity of triggering WhatsApp messages and troubleshooting delivery across business events.",
    metrics: [
      { value: "Template", label: "Meta sync and preview" },
      { value: "Delivery", label: "Queue-to-delivered tracking" },
      { value: "API + webhooks", label: "Backend integrations" },
    ],
    technologyStack: ["WhatsApp Business", "Meta templates", "APIs", "Signed webhooks", "Admin console"],
    approach: [
      "Centralized template management and Meta synchronization",
      "Designed API-first notification workflows",
      "Exposed delivery states and actionable errors",
      "Added signed webhooks and multi-number routing",
    ],
    draft: true,
  },
  {
    slug: "trizen-community",
    sector: "Community",
    title: "Trizen Community — Hyderabad Founders Network",
    headline: "Monthly, community-owned founder roundtables",
    description:
      "A free Hyderabad founder network for operators, founders, aspirants, mentors, and ecosystem partners.",
    challenge:
      "Traditional networking is often one-off and pitch-focused, while founders need repeated trusted conversations that lead to real introductions and collaboration.",
    solution:
      "Trizen Community hosts offline monthly roundtables with RSVPs and WhatsApp updates, bringing founders and operators together around practical business discussions.",
    outcome: "A recurring Hyderabad founder network",
    outcomeDetail: "Monthly meetups and ecosystem collaboration",
    businessImpact:
      "Creates repeated contact and peer learning where warm introductions, design partners, mentors, and co-founder conversations can develop.",
    metrics: [
      { value: "Monthly", label: "Hyderabad community cadence" },
      { value: "Free", label: "Community-owned attendance" },
      { value: "Offline", label: "Founder roundtables" },
    ],
    technologyStack: ["Event platform", "RSVP workflows", "WhatsApp community", "Founder networking"],
    approach: [
      "Created a recurring monthly meetup format",
      "Kept participation free and focused on real conversations",
      "Used WhatsApp for updates and community introductions",
      "Connected founders with operators, mentors, and ecosystem partners",
    ],
    draft: true,
  },
];

/** Published case studies only */
export function getAllCaseStudies(): CaseStudy[] {
  return caseStudies.filter((study) => !study.draft);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug && !study.draft);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return getAllCaseStudies().filter((study) => study.featured);
}

export function getCaseStudiesBySector(sector: string): CaseStudy[] {
  const normalized = sector.toLowerCase();
  return getAllCaseStudies().filter(
    (study) => study.sector.toLowerCase() === normalized
  );
}

export function getRelatedCaseStudies(
  slugs: string[] | undefined,
  options?: { exclude?: string; limit?: number }
): CaseStudy[] {
  const limit = options?.limit ?? 2;
  const exclude = options?.exclude;
  const fromSlugs = (slugs ?? [])
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((study): study is CaseStudy => Boolean(study) && study.slug !== exclude);

  if (fromSlugs.length >= limit) {
    return fromSlugs.slice(0, limit);
  }

  const extras = getFeaturedCaseStudies().filter(
    (study) =>
      study.slug !== exclude && !fromSlugs.some((s) => s.slug === study.slug)
  );

  return [...fromSlugs, ...extras].slice(0, limit);
}

export function getSectors(): string[] {
  return [...new Set(getAllCaseStudies().map((study) => study.sector))];
}

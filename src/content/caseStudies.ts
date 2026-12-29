export interface CaseStudy {
  slug: string;
  sector: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  status?: "Completed project" | "In development" | "Proposed solution";
  metricsLabel?: "KPIs" | "Key Highlights";
  capabilitiesLabel?: "Technology Stack" | "Key Capabilities";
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
  capabilities?: string[];
  businessImpactItems?: string[];
  howItWorks?: { step: string; title: string }[];
  aiAutomation?: { headline: string; description: string; items: string[] };
  businessOutcomes?: { headline: string; description: string; items: { title: string; description: string }[] };
  recommendedPositioning?: { title: string; headline: string; description: string };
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
    sector: "HR Technology",
    title: "Trizen HR — Workforce Management & HR Automation",
    metaTitle: "Trizen HR — Workforce Management Case Study",
    metaDescription:
      "Explore Trizen HR, a centralized workforce platform for selfie and GPS attendance, leave management, field monitoring, payroll, and salary documentation.",
    status: "Completed project",
    metricsLabel: "Key Highlights",
    capabilitiesLabel: "Key Capabilities",
    headline: "Smarter workforce management with AI-powered HR automation",
    description:
      "A comprehensive workforce management platform that simplifies employee administration, automates attendance and leave management, monitors field operations, and streamlines payroll through a centralized HR solution.",
    challenge:
      "Organizations needed a centralized solution to manage employee attendance, leave requests, field workforce activities, and payroll operations. Traditional HR processes made it difficult to verify attendance, monitor field activities, maintain accurate leave records, calculate salaries, and manage employee documentation efficiently.",
    solution:
      "Trizen HR brings essential workforce management and payroll operations into one platform, combining selfie and GPS-based attendance, employee and role management, leave tracking, field officer monitoring, and employee payroll management. Organizations can record attendance with location verification, track field visits and time at each location, manage leave balances and calculations, process salary calculations, and generate salary PDFs through one connected HR management system.",
    howItWorks: [
      { step: "01", title: "Centralized employee records, workforce administration, and intelligent role-based access management." },
      { step: "02", title: "Selfie-based attendance, GPS location verification, and automated employee attendance tracking." },
      { step: "03", title: "Simplified leave requests, automated leave calculations, and field officer location and visit monitoring." },
      { step: "04", title: "Streamlined payroll processing, employee salary calculations, and automated salary statement PDF generation." },
    ],
    aiAutomation: {
      headline: "Make workforce management smarter with intelligent automation and data-driven insights.",
      description: "Reduce repetitive administrative work, simplify HR workflows, and support better workforce management through intelligent automation.",
      items: [
        "Intelligent workforce data analysis and reporting.",
        "Automated HR workflows and administrative processes.",
        "Attendance and leave data analysis.",
        "Payroll data processing and validation support.",
        "AI-assisted workforce insights and operational visibility.",
      ],
    },
    businessOutcomes: {
      headline: "Gain greater workforce visibility, improve operational efficiency, and simplify HR administration through one connected workforce management platform.",
      description: "",
      items: [
        { title: "Intelligent HR Operations", description: "Reduce repetitive administrative tasks, streamline HR workflows, and support faster operational decision-making through intelligent automation." },
        { title: "Centralized Workforce Management", description: "Maintain organized employee records, roles, and workforce information through a unified management system." },
        { title: "Verified Attendance & Accountability", description: "Improve attendance visibility and accountability through selfie capture and GPS-based location verification." },
        { title: "Efficient Field Operations", description: "Gain visibility into field employee visits, visited locations, and time spent at different locations." },
        { title: "Streamlined HR & Payroll", description: "Simplify leave calculations, salary processing, and employee salary documentation while reducing manual administrative effort." },
      ],
    },
    outcome: "One centralized platform for workforce and payroll",
    outcomeDetail: "Employee administration, field operations, and payroll",
    businessImpact:
      "Connected workforce visibility and streamlined HR operations.",
    businessImpactItems: [
      "Provides organizations with better visibility into employee attendance, field activities, leave records, and payroll information.",
      "Simplifies salary processing and reduces manual HR administration.",
    ],
    metrics: [
      { value: "Centralized", label: "Unified employee and HR management" },
      { value: "GPS-Based", label: "Location-enabled attendance tracking" },
      { value: "Automated", label: "Leave calculations and payroll processing" },
    ],
    technologyStack: [
      "Web Platform",
      "Employee Management",
      "Role-Based Access Control",
      "Selfie-Based Attendance",
      "GPS Location Tracking",
      "Leave Management",
      "Field Workforce Monitoring",
      "Payroll & Salary Management",
      "Salary Calculation & PDF Generation",
    ],
    approach: [
      "Developed centralized employee and role management workflows",
      "Implemented selfie and GPS-based attendance collection",
      "Built leave management and calculation workflows",
      "Designed field officer tracking for visited locations and time spent at each location",
      "Integrated employee payroll and salary calculation workflows",
      "Implemented salary PDF generation for employee documentation",
      "Connected attendance, leave, and payroll records into a unified HR platform",
    ],
    featured: true,
  },
  {
    slug: "trizen-dialog",
    sector: "Business Communication",
    title: "TrizenDialog — Unified Business Communication",
    metaTitle: "TrizenDialog — Messaging & Calling Automation Case Study",
    metaDescription:
      "Explore TrizenDialog, a multi-tenant communication platform for WhatsApp campaigns, automated notifications, customer conversations, APIs, and voice calling.",
    status: "Completed project",
    metricsLabel: "Key Highlights",
    capabilitiesLabel: "Key Capabilities",
    headline: "One unified platform for messaging, automation, and voice communication",
    description:
      "TrizenDialog is a comprehensive business communication platform designed to help organizations manage WhatsApp messaging, automate customer notifications, run marketing campaigns, and handle voice communications through a centralized solution. The platform combines WhatsApp Business integration, automated notification workflows, two-way customer conversations, bulk messaging, developer integrations, incoming and outgoing calls, and virtual number management.",
    challenge:
      "Businesses need a centralized communication solution to manage customer interactions, send automated notifications, execute marketing campaigns, and handle incoming and outgoing calls. Managing these operations across separate platforms can create fragmented workflows, complicate integrations, and make it difficult to monitor communication activities and delivery statuses.",
    solution:
      "TrizenDialog brings WhatsApp messaging, notification automation, customer conversations, and voice communication into one centralized platform. The platform enables businesses to connect their WhatsApp Business Accounts, manage phone numbers and message templates, automate notifications based on application events, and execute bulk messaging campaigns. A centralized two-way inbox allows teams to manage incoming customer messages and send replies. Developer APIs and webhook integrations allow businesses to connect their existing applications and automate communication workflows. The voice communication module provides incoming and outgoing calling workflows, virtual number rental and management, number masking, and configurable calling settings. Businesses can manage communication through dedicated numbers and support branded business communication experiences.",
    outcome: "One unified platform for messaging, automation, and voice communication",
    outcomeDetail: "Manage customer communications, automate notifications, run campaigns, and handle voice interactions through one centralized platform.",
    businessImpact:
      "Centralized communication and smarter business interactions.",
    businessImpactItems: [
      "Simplifies WhatsApp communication and customer engagement.",
      "Automates transactional notifications and business messaging.",
      "Streamlines bulk campaigns and message delivery monitoring.",
      "Centralizes incoming customer conversations and outgoing replies.",
      "Supports incoming and outgoing business calling workflows.",
      "Enables virtual number management and number masking.",
      "Simplifies external application integrations through APIs and webhooks.",
      "Provides organization-level access control and communication management.",
    ],
    metrics: [
      { value: "Multi-Tenant", label: "Independent organization and user management" },
      { value: "Automated", label: "Event-driven notifications and bulk messaging" },
      { value: "Omnichannel", label: "WhatsApp and voice communication" },
    ],
    technologyStack: [],
    capabilities: [
      "Multi-Organization Management",
      "Role-Based Access Control",
      "WhatsApp Business Account Management",
      "WhatsApp Template Management",
      "Automated Notification Workflows",
      "Two-Way Customer Messaging Inbox",
      "Bulk WhatsApp Campaigns",
      "Message Delivery & Status Tracking",
      "Incoming & Outgoing Calling Workflows",
      "Virtual Number Rental & Management",
      "Number Masking",
      "Business-Branded Communication Settings",
      "Developer APIs & Webhook Integrations",
      "Communication Dashboard & Analytics",
    ],
    approach: [
      "Developed a centralized multi-organization communication platform",
      "Integrated WhatsApp Business accounts and phone number management",
      "Built message template creation, editing, and approval tracking",
      "Implemented automated notification triggers based on business events",
      "Created a two-way inbox for customer communication",
      "Developed campaigns and delivery tracking",
      "Implemented incoming and outgoing calling workflows",
      "Built virtual number inventory, rental, activation, and configuration workflows",
      "Added number masking and configurable business calling settings",
      "Enabled external application connectivity through APIs and webhook integrations",
    ],
    featured: true,
  },
  {
    slug: "influencehub",
    sector: "Digital Marketing",
    title: "InfluenceHub — Influencer Marketing & Creator Collaboration",
    metaTitle: "InfluenceHub — Creator Collaboration Platform",
    metaDescription:
      "Explore InfluenceHub, a platform connecting brands with influencers and UGC creators through campaign management, AI content tools, evaluation, and payments.",
    status: "In development",
    metricsLabel: "Key Highlights",
    capabilitiesLabel: "Key Capabilities",
    headline: "Connect brands with the right creators to drive digital growth",
    description:
      "InfluenceHub is a creator collaboration platform designed to connect businesses and brands with influencers and UGC creators for effective digital marketing and brand promotion. It enables businesses to discover suitable creators, launch campaigns, manage collaborations, order custom promotional videos, and track campaign performance through a centralized solution with AI-powered content assistance and intelligent creator evaluation.",
    challenge:
      "Businesses often struggle to identify suitable influencers, manage creator collaborations, coordinate promotional content, and measure marketing campaign performance. Finding creators who match a brand's target audience, budget, content requirements, and objectives is time-consuming. UGC creators need a centralized platform to discover opportunities, manage requests, submit content, track approvals, and receive payments. Managing these activities across multiple platforms creates communication gaps, delays in content delivery, and difficulty tracking collaboration progress.",
    solution:
      "InfluenceHub provides a centralized platform connecting businesses, influencers, UGC creators, and platform administrators. Businesses can discover influencers based on creator profiles, audience reach, engagement, language, and campaign requirements. They can create campaigns, shortlist creators, send invitations, and monitor performance through dashboards. For custom UGC requirements, businesses can define briefs, select creators, specify video requirements, and place orders. Creators can manage requests, submit drafts or published links, respond to revisions, and track approvals. AI tools support caption, video script, hook, hashtag, and brand pitch generation. Talent evaluation, reviews, payment tracking, escrow, invoicing, and dispute management support the collaboration lifecycle.",
    outcome: "Connecting brands with the right creators to drive digital growth",
    outcomeDetail: "Discover creators, manage campaigns, order custom content, and collaborate in one platform.",
    businessImpact:
      "Simplifying influencer marketing and creator collaborations.",
    businessImpactItems: [
      "Helps businesses discover relevant influencers and content creators.",
      "Simplifies influencer campaign creation and creator shortlisting.",
      "Enables brands to order custom promotional and UGC videos.",
      "Streamlines communication between businesses and creators.",
      "Supports campaign performance monitoring and creator engagement analysis.",
      "Assists creators with AI-powered content planning and generation tools.",
      "Provides structured content submission, review, and approval workflows.",
      "Simplifies creator earnings, invoicing, and payment tracking.",
      "Supports collaboration transparency through reviews and dispute resolution.",
    ],
    metrics: [
      { value: "Creator Discovery", label: "Relevant influencers and UGC creators" },
      { value: "AI-Powered", label: "Content assistance and creator evaluation" },
      { value: "Campaign Management", label: "Collaborations, approvals, and performance" },
    ],
    technologyStack: [
      "Business & Creator Registration",
      "Influencer Discovery & Recommendations",
      "UGC Creator Discovery",
      "Influencer Campaign Management",
      "Creator Shortlisting & Invitations",
      "Custom UGC Video Orders",
      "AI Caption, Script & Hook Generation",
      "AI Hashtag & Brand Pitch Tools",
      "Creator Talent Evaluation & Scoring",
      "Campaign Analytics",
      "Creator Applications & Requests",
      "Content Submission & Approval",
      "Revision & Feedback Management",
      "Creator Wallet & Earnings",
      "Payment & Escrow",
      "Invoice Generation",
      "Collaboration Reviews & Ratings",
      "Dispute Resolution",
      "Social Media Account Management",
    ],
    approach: [
      "Designed separate business, creator, and administrator experiences",
      "Developed influencer discovery and creator recommendation workflows",
      "Created campaign-building and creator shortlisting processes",
      "Implemented custom UGC video briefs and creator ordering workflows",
      "Integrated AI-assisted content tools for captions, scripts, hooks, hashtags, and brand pitches",
      "Designed creator evaluation workflows with structured talent scoring",
      "Developed applications, collaboration requests, and invitation management",
      "Built content submission, review, revision, and approval workflows",
      "Implemented campaign analytics and creator performance visualizations",
      "Created creator earnings, payment tracking, escrow, and invoice interfaces",
      "Developed collaboration reviews and dispute resolution workflows",
    ],
  },
  {
    slug: "trizen-academy",
    sector: "Education",
    title: "Trizen Academy — AI-Powered Learning Platform",
    metaTitle: "Trizen Academy — Personalized Learning Platform",
    metaDescription:
      "Explore Trizen Academy, an AI-powered learning platform for online courses, practical projects, workshops, bootcamps, progress tracking, and recommendations.",
    status: "In development",
    metricsLabel: "Key Highlights",
    capabilitiesLabel: "Key Capabilities",
    headline: "Making learning more personalized, practical, and accessible",
    description:
      "Trizen Academy is an online learning platform designed to make skill development more accessible through structured courses, practical projects, interactive workshops, and intensive bootcamps. Learners can explore and purchase courses, access learning materials, track progress, participate in practical activities, and develop industry-relevant skills.",
    challenge:
      "Learners often struggle to find relevant courses, identify the right learning paths, and maintain consistency throughout their learning journey. Traditional online learning platforms may focus primarily on course delivery, making it difficult to connect theory with projects, workshops, and intensive training. Learners need better progress visibility and personalized guidance to identify what they should learn next.",
    solution:
      "Trizen Academy brings online education, practical skill development, and personalized learning recommendations into one centralized platform. Learners can explore and purchase courses, access learning content, monitor completion, track progress, participate in practical projects and workshops, and join bootcamps. AI-powered recommendations help learners discover relevant opportunities based on interests, learning journey, and skill goals.",
    outcome: "A practical, connected learning experience",
    outcomeDetail: "Courses, projects, workshops, and bootcamps",
    businessImpact:
      "A connected learning experience focused on continuous skill development.",
    businessImpactItems: [
      "Simplifies course discovery and online course purchasing.",
      "Provides centralized access to learning materials and courses.",
      "Helps learners monitor course completion and learning progress.",
      "Encourages practical experience through projects and workshops.",
      "Provides structured intensive learning opportunities through bootcamps.",
      "Supports personalized course discovery through AI-powered recommendations.",
      "Helps learners identify relevant learning opportunities for continuous development.",
    ],
    recommendedPositioning: {
      title: "Trizen Academy",
      headline: "AI-Powered Learning & Skill Development Platform",
      description: "Discover courses, build practical skills, work on real-world projects, attend workshops, and accelerate your learning journey with personalized AI-powered recommendations.",
    },
    metrics: [
      { value: "AI-Powered", label: "Personalized learning recommendations" },
      { value: "Progress Tracking", label: "Course completion and activities" },
      { value: "Practical Learning", label: "Courses, projects, workshops, and bootcamps" },
    ],
    technologyStack: [
      "Course Discovery & Purchasing",
      "Learning Content Management",
      "Student Learning Dashboard",
      "Progress & Completion Tracking",
      "AI Course Recommendations",
      "Project-Based Learning",
      "Workshops & Bootcamps",
      "Learning Activity Monitoring",
    ],
    approach: [
      "Developed a centralized online learning and course purchasing experience",
      "Designed course discovery and learning access workflows",
      "Implemented student dashboards for monitoring learning activities",
      "Created course progress and completion tracking features",
      "Incorporated practical project-based learning opportunities",
      "Structured workshops and bootcamp learning experiences",
      "Integrated AI-powered learning recommendations to help learners discover relevant courses",
      "Connected course participation, learning activities, and progress visibility into a unified learning experience",
    ],
  },
  {
    slug: "intelligent-financial-operations",
    sector: "Financial Services",
    title: "Intelligent Financial Operations & Management Platform",
    metaTitle: "Intelligent Financial Operations Platform",
    metaDescription:
      "Review Trizen's proposed financial operations platform for transaction reconciliation, invoices, expenses, reporting, anomaly detection, and financial insights.",
    status: "Proposed solution",
    metricsLabel: "Key Highlights",
    capabilitiesLabel: "Key Capabilities",
    headline: "Centralized financial operations with intelligent automation",
    description:
      "An intelligent financial management solution designed to help organizations streamline financial operations, automate transaction management, monitor invoices and payments, and gain better visibility into financial performance. It brings tracking, reconciliation, expense management, reporting, and AI-powered insights into a centralized system.",
    challenge:
      "Financial organizations often manage multiple operations using disconnected systems and manual processes. This creates operational inefficiencies such as manual transaction and payment reconciliation, difficulty tracking invoices and outstanding payments, limited financial-performance visibility, delays in reports, challenges identifying unusual patterns, and time-consuming expense and revenue management.",
    solution:
      "TRIZEN proposes an integrated financial operations platform that centralizes financial activities and automates repetitive workflows. The solution would monitor transactions, manage invoices and payments, reconcile records, track expenses and revenue, and generate financial reports. AI-powered anomaly detection and insights can identify unusual transaction patterns and support data-driven decision-making.",
    outcome: "A proposed platform for smarter financial operations",
    outcomeDetail: "Automation and intelligent financial visibility",
    businessImpact:
      "Smarter financial operations through automation and intelligent insights.",
    businessImpactItems: [
      "Improves financial visibility through centralized dashboards.",
      "Reduces manual administrative and reconciliation work.",
      "Simplifies invoice and payment tracking.",
      "Supports more organized expense and revenue management.",
      "Enables faster access to financial reports and analytics.",
      "Helps identify unusual financial transaction patterns.",
      "Supports informed financial planning and decision-making.",
      "Provides a scalable foundation for financial operations.",
    ],
    metrics: [
      { value: "Automated", label: "Financial and reconciliation workflows" },
      { value: "Intelligent", label: "Anomaly detection and financial insights" },
      { value: "Centralized", label: "Unified financial monitoring and reporting" },
    ],
    technologyStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Python",
      "Machine Learning",
      "REST APIs",
      "Cloud Infrastructure",
    ],
    capabilities: [
      "Centralized Financial Dashboard",
      "Invoice & Payment Management",
      "Automated Transaction Reconciliation",
      "Expense & Revenue Tracking",
      "Financial Reporting & Analytics",
      "AI-Powered Anomaly Detection",
      "Intelligent Financial Insights",
      "Financial Performance Monitoring",
      "Automated Financial Workflows",
    ],
    approach: [
      "Propose a unified financial operations architecture",
      "Centralize invoice, payment, revenue, and expense workflows",
      "Automate reconciliation and recurring financial operations",
      "Add reporting and financial performance dashboards",
      "Use anomaly detection and insights with governed review",
    ],
  },
  {
    slug: "smart-logistics-fleet-management",
    sector: "Logistics",
    title: "Smart Logistics & Real-Time Fleet Management",
    metaTitle: "Smart Logistics & Fleet Management Platform",
    metaDescription:
      "Review Trizen's proposed logistics platform for GPS fleet tracking, route optimization, delivery management, inventory, notifications, and logistics analytics.",
    status: "Proposed solution",
    metricsLabel: "Key Highlights",
    capabilitiesLabel: "Key Capabilities",
    headline: "Connected logistics operations with real-time visibility",
    description:
      "A comprehensive logistics management solution designed to help businesses streamline fleet operations, monitor shipments, manage warehouse inventory, and coordinate deliveries through a centralized platform. It connects vehicle tracking, delivery management, inventory operations, and customer communication.",
    challenge:
      "Logistics companies manage multiple delivery vehicles, warehouse operations, shipments, and schedules across locations. Disconnected systems create difficulty tracking vehicles and shipments, inefficient route planning, inventory discrepancies, delayed status updates, communication gaps between drivers and dispatchers, and limited visibility into logistics performance.",
    solution:
      "TRIZEN proposes a centralized logistics platform that connects fleet operations, warehouse inventory, delivery tracking, and customer communication. The platform would enable GPS-based vehicle and shipment monitoring, delivery scheduling, warehouse inventory management, and driver and delivery partner administration. AI-assisted route optimization can improve delivery planning, automated notifications keep teams and customers informed, and analytics provide fleet utilization and delivery performance visibility.",
    outcome: "A proposed platform for connected logistics operations",
    outcomeDetail: "Fleet, inventory, deliveries, and routes",
    businessImpact:
      "Smarter logistics operations through connected tracking and automation.",
    businessImpactItems: [
      "Improves vehicle and shipment visibility.",
      "Enhances coordination between drivers and dispatch teams.",
      "Supports more efficient delivery route planning.",
      "Centralizes warehouse and inventory information.",
      "Improves customer communication through automated updates.",
      "Helps monitor delivery performance and fleet utilization.",
      "Supports better operational planning and logistics management.",
    ],
    metrics: [
      { value: "Real-Time", label: "GPS vehicle and shipment visibility" },
      { value: "AI-Powered", label: "Route optimization and delivery planning" },
      { value: "Centralized", label: "Fleet, inventory, and delivery management" },
    ],
    technologyStack: [
      "Real-Time Vehicle & Shipment Tracking",
      "GPS Fleet Monitoring",
      "AI Route Optimization",
      "Delivery & Shipment Management",
      "Warehouse & Inventory Management",
      "Driver & Partner Management",
      "Automated Delivery Notifications",
      "Scheduling & Logistics Analytics",
    ],
    approach: [
      "Propose a unified logistics operations architecture",
      "Connect vehicle, shipment, warehouse, and delivery data",
      "Design GPS-based monitoring and route planning workflows",
      "Include warehouse inventory and delivery partner administration",
      "Add automated status notifications and customer updates",
      "Provide centralized fleet utilization and logistics performance dashboards",
    ],
  },
  {
    slug: "digital-real-estate-property-management",
    sector: "Real Estate",
    title: "Digital Real Estate & Property Management Platform",
    metaTitle: "Real Estate CRM & Property Management Platform",
    metaDescription:
      "Review Trizen's proposed real estate platform for property listings, CRM, site visits, rentals, tenant records, documents, recommendations, and sales analytics.",
    status: "Proposed solution",
    metricsLabel: "Key Highlights",
    capabilitiesLabel: "Key Capabilities",
    headline: "A centralized real estate management solution",
    description:
      "A proposed integrated digital real estate management platform connecting property owners, agents, customers, and administrators through one centralized system.",
    challenge:
      "Real estate businesses manage property listings, customer enquiries, site visits, sales teams, rental information, documentation, and maintenance activities. Managing these operations manually or through disconnected systems can lead to scattered property information, missed customer enquiries, difficulty tracking leads and follow-ups, complicated property documentation, limited visibility into sales performance, and inefficient tenant and maintenance management.",
    solution:
      "TRIZEN proposes an integrated real estate management platform that connects owners, agents, customers, and administrators. The proposed platform aims to bring property information, customer relationships, sales activity, rental operations, documents, and business analytics into one organized system.",
    outcome: "A proposed platform for connected property operations",
    outcomeDetail: "Listings, CRM, rentals, and property analytics",
    businessImpact:
      "The proposed solution aims to deliver:",
    businessImpactItems: [
      "Centralized property management.",
      "Better customer relationship management.",
      "Organized sales operations.",
      "Improved enquiry and follow-up tracking.",
      "More efficient property administration.",
      "Better visibility into business performance.",
    ],
    metrics: [
      { value: "Centralized", label: "Property, enquiry, and operations data" },
      { value: "Intelligent", label: "AI property recommendations" },
      { value: "Organized", label: "Leads, visits, and property administration" },
      { value: "Data-Driven", label: "Sales and performance analytics" },
    ],
    technologyStack: [],
    capabilities: [
      "Property Listing & Management: Create, update, organize, and manage property listings",
      "Real Estate CRM: Track customer enquiries, leads, and follow-up activities",
      "Site Visit Scheduling: Coordinate property visits and customer appointments",
      "Property Availability: Monitor available, reserved, rented, and sold properties",
      "Rental & Tenant Management: Maintain tenant information and rental records",
      "Document Management: Organize property documents and related records",
      "AI-Powered Property Recommendations: Suggest properties based on preferences",
      "Sales & Performance Analytics: Track enquiry progress and business performance",
    ],
    approach: [
      "Propose a unified property management and CRM architecture",
      "Connect property owners, agents, customers, and administrators",
      "Organize property listings, availability, and documentation",
      "Connect enquiries, leads, follow-ups, and site visits",
      "Include rental, tenant, and property-related activity records",
      "Add AI property recommendations and sales performance analytics",
    ],
  },
  {
    slug: "opast",
    sector: "Education",
    title: "OPAST — academic publishing and research discoverability",
    metaTitle: "OPAST – Academic Publishing SEO Case Study",
    metaDescription:
      "Explore how OPAST improved research-paper discoverability through SEO, sitemap and canonical optimization, citation metadata, and Google Scholar-focused indexing support.",
    headline: "Make journals and research papers easier to discover",
    description:
      "A scholarly publishing platform that helps researchers browse journals, submit manuscripts, and discover published articles.",
    challenge:
      "Academic articles and journal pages need clear indexing signals so search engines and research databases can correctly discover, understand, and surface them.",
    solution:
      "Our SEO work covered sitemap implementation, canonical link setup, citation metadata, search-engine discoverability, structured page signals, and Google Scholar-focused indexing support for journals and research papers.",
    outcome: "Improved discoverability for academic content",
    outcomeDetail: "Journals, abstracts, manuscripts, and published research",
    businessImpact:
      "Creates stronger search visibility for journal and article pages, helping researchers find relevant publications and improving indexing coverage across academic search channels.",
    metrics: [
      { value: "SEO", label: "Technical and content indexing" },
      { value: "Canonical", label: "Duplicate URL management" },
      { value: "Scholar", label: "Research-paper discoverability" },
    ],
    technologyStack: ["SEO", "XML sitemap", "Canonical links", "Citation meta tags", "Google Search Console", "Google Scholar"],
    approach: [
      "Added sitemap coverage for journal and research-paper pages",
      "Implemented canonical links to define the preferred indexed URLs",
      "Optimized citation and research metadata for published articles",
      "Configured search-engine and Google Scholar discovery signals",
      "Improved page-level discoverability for journals, abstracts, and manuscripts",
    ],
    featured: true,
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

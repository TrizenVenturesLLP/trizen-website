export type ServiceCategory =
  | "Strategy"
  | "Automation"
  | "Intelligence"
  | "Build"
  | "Growth";

export interface Service {
  slug: string;
  title: string;
  headline: string;
  description: string;
  category: ServiceCategory;
  challenge: string;
  approach: string;
  benefits: string[];
  deliverables: string[];
  capabilities: string[];
  /** Featured on home bento */
  featured?: boolean;
  draft?: boolean;
}

export const serviceCategories: ServiceCategory[] = [
  "Strategy",
  "Automation",
  "Intelligence",
  "Build",
  "Growth",
];

/** Category band copy on /services index */
export interface ServiceCategoryCopy {
  headline: string;
  blurb: string;
}

export const serviceCategoryCopy: Record<ServiceCategory, ServiceCategoryCopy> = {
  Strategy: {
    headline: "Clear direction first",
    blurb:
      "Plans and advice so you know where AI helps most - and what to fund next.",
  },
  Automation: {
    headline: "Less manual work, faster operations",
    blurb:
      "Workflows, AI agents, voice, and messaging that free your teams from repetitive tasks.",
  },
  Intelligence: {
    headline: "Data you can trust for decisions",
    blurb:
      "Pipelines, dashboards, and models built on your data - so insights match how you actually work.",
  },
  Build: {
    headline: "Custom tools your team can own",
    blurb:
      "AI apps designed for your process, built securely, and handed over with clear docs and support.",
  },
  Growth: {
    headline: "Be easier to find and trust",
    blurb:
      "Search and content optimization for traditional search results and AI-generated answers.",
  },
};

const createCapabilityService = (
  slug: string,
  title: string,
  description: string,
  capabilities: string[],
  category: ServiceCategory = "Build"
): Service => ({
  slug,
  title,
  headline: title,
  description,
  category,
  challenge:
    "Organizations need solutions aligned with their workflows, systems, and operational requirements.",
  approach:
    "We define requirements, design an appropriate solution, and plan implementation, integration, and validation around the stated needs.",
  benefits: capabilities.slice(0, 3),
  deliverables: [
    `${title} requirements and solution design`,
    "Implementation and integration plan",
    "Testing and handover documentation",
  ],
  capabilities,
});

const additionalServices: Service[] = [
  createCapabilityService(
    "cybersecurity-services",
    "Cybersecurity",
    "Security services spanning applications, cloud environments, networks, vulnerability assessment, and penetration testing.",
    [
      "Application security",
      "Cloud security",
      "Network security",
      "Vulnerability assessment",
      "Penetration testing",
    ]
  ),
  createCapabilityService(
    "blockchain-web3-development",
    "Blockchain & Web3",
    "Blockchain development, smart contracts, decentralized applications, and Web3 integrations.",
    [
      "Blockchain development",
      "Smart contract development",
      "Decentralized applications (DApps)",
      "Web3 integration",
    ]
  ),
  createCapabilityService(
    "immersive-technologies",
    "AR/VR & Immersive Technologies",
    "Immersive solutions covering augmented, virtual, and mixed reality, 3D applications, and virtual simulations.",
    [
      "Augmented reality (AR)",
      "Virtual reality (VR)",
      "Mixed reality (MR)",
      "3D applications",
      "Virtual simulations",
    ]
  ),
  createCapabilityService(
    "iot-solutions",
    "IoT & Smart Technologies",
    "Connected technology solutions for IoT applications, devices, and industrial environments.",
    [
      "IoT application development",
      "Connected device integrations",
      "Industrial IoT solutions",
    ]
  ),
  createCapabilityService(
    "digital-twin-solutions",
    "Digital Twin Technology",
    "Digital twin solutions for real-time monitoring and predictive maintenance.",
    [
      "Digital twin design and development",
      "Real-time monitoring",
      "Predictive maintenance",
    ]
  ),
  createCapabilityService(
    "robotics-autonomous-solutions",
    "Robotics & Autonomous Systems",
    "Intelligent robotics, autonomous systems, and robotic automation solutions.",
    [
      "Intelligent robotics",
      "Autonomous systems",
      "Robotic automation",
    ]
  ),
  createCapabilityService(
    "cloud-devops-engineering",
    "Cloud & DevOps",
    "Cloud engineering, migration, DevOps practices, CI/CD, and infrastructure management.",
    [
      "Cloud engineering and migration",
      "DevOps and CI/CD",
      "Infrastructure management",
    ]
  ),
  createCapabilityService(
    "quality-assurance-services",
    "Quality Assurance & Testing",
    "Quality engineering across manual, automation, API, and performance testing.",
    [
      "Manual testing",
      "Automation testing",
      "API testing",
      "Performance testing",
    ]
  ),
  createCapabilityService(
    "enterprise-platforms",
    "Enterprise Solutions",
    "CRM, ERP, and business management platforms, including AI-powered capabilities where appropriate.",
    [
      "CRM platforms and integrations",
      "ERP platforms and integrations",
      "Business management platforms",
      "AI-powered CRM and ERP",
    ]
  ),
  createCapabilityService(
    "emerging-technology-research",
    "Emerging Technologies Research",
    "Research and innovation exploration for quantum computing and other next-generation technologies. This is a research area, not a production-ready commercial service.",
    [
      "Quantum computing research",
      "Next-generation technology exploration",
      "Research and innovation assessment",
    ],
    "Strategy"
  ),
  createCapabilityService(
    "agentic-ai-as-a-service",
    "Agentic AI as a Service",
    "Design and implementation of bounded AI agents that use approved tools and data with evaluation and human oversight.",
    [
      "Agentic AI solution design",
      "Approved tool and data integrations",
      "Evaluation, oversight, and monitoring",
    ],
    "Automation"
  ),
  createCapabilityService(
    "ai-sdr-sales-agents",
    "AI SDR and Sales Agents",
    "AI agents to support sales development workflows, with integrations and handoffs designed around team processes.",
    [
      "AI sales development workflows",
      "Lead qualification and routing",
      "CRM integrations and human handoffs",
    ],
    "Automation"
  ),
  createCapabilityService(
    "ai-recruitment-agents",
    "AI Recruitment Agents",
    "AI-assisted recruitment workflows for candidate communications, screening support, and recruiter handoffs.",
    [
      "Candidate communication workflows",
      "Recruitment screening support",
      "Recruiter review and handoffs",
    ],
    "Automation"
  ),
  createCapabilityService(
    "ai-document-intelligence",
    "AI-powered Document Intelligence",
    "AI-assisted document classification, information extraction, and review workflows.",
    [
      "Document classification",
      "Information extraction",
      "Review and exception workflows",
    ],
    "Intelligence"
  ),
  createCapabilityService(
    "ai-security-governance",
    "AI Security and Governance",
    "Security and governance practices for AI systems, including access controls, evaluation, and monitoring.",
    [
      "AI security and access controls",
      "AI governance and evaluation",
      "Monitoring and oversight",
    ],
    "Strategy"
  ),
];

export const services: Service[] = [
  {
    slug: "ai-consulting",
    title: "AI Consulting",
    headline: "Know where AI can help your business most",
    description:
      "Workshops and advice that align your team, spot gaps, and turn AI ideas into a clear action plan.",
    category: "Strategy",
    challenge:
      "Leaders hear mixed vendor stories while small pilots multiply - without clear owners, budgets, or shared goals.",
    approach:
      "We talk to business, risk, and tech teams, then deliver plain recommendations: what to do first, what it costs, and who owns it.",
    benefits: [
      "Business and IT speak the same language",
      "Risk and compliance involved early",
      "Clear recommendations you can act on",
    ],
    deliverables: [
      "Review of your current AI efforts",
      "Executive briefing and decision pack",
      "Options for how to run AI going forward",
    ],
    capabilities: [
      "Stakeholder workshops",
      "Vendor landscape advisory",
      "Risk / legal alignment sessions",
    ],
    featured: true,
  },
  {
    slug: "ai-strategy",
    title: "AI Strategy",
    headline: "A multi-year AI plan tied to real business results",
    description:
      "A prioritized list of AI projects, platform choices, and investment order that fits your budget cycle.",
    category: "Strategy",
    challenge:
      "Many AI strategies are tech wish lists. Without ROI, data readiness, and change capacity, plans stall after the first pilot.",
    approach:
      "We rank projects by value, ease, and risk. Quick wins pay for the foundation you need to scale.",
    benefits: [
      "Clear ROI for each priority project",
      "Investments leadership can fund step by step",
      "Build-vs-buy guidance with clear ownership",
    ],
    deliverables: [
      "Prioritized project portfolio",
      "Value framework and success metrics",
      "12 - 24 month roadmap and funding plan",
    ],
    capabilities: [
      "Use-case discovery & ROI modeling",
      "Platform and architecture strategy",
      "Responsible AI governance design",
    ],
  },
  {
    slug: "generative-ai",
    title: "Generative AI",
    headline: "GenAI that uses your company knowledge safely",
    description:
      "Secure chat, summaries, and content tools grounded in your approved data - with humans in control.",
    category: "Automation",
    challenge:
      "Generic AI tools can invent facts, leak context, and fail audits. Without grounding and checks, risk grows faster than value.",
    approach:
      "We treat GenAI like real software: approved sources, limited access, quality checks, and monitoring so answers are useful and defensible.",
    benefits: [
      "Answers based on approved sources",
      "Checks that catch quality issues early",
      "Policies that work for security and legal",
    ],
    deliverables: [
      "GenAI architecture and risk review",
      "Knowledge-grounded implementation",
      "Quality suite and rollout plan",
    ],
    capabilities: [
      "Enterprise knowledge search design",
      "Retrieval-augmented generation (RAG)",
      "RAG and enterprise knowledge AI",
      "Prompt and policy engineering",
      "Testing and quality gates",
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    headline: "Automation that handles messy work, not just fixed rules",
    description:
      "Combine classic automation with AI judgment for processes that used to need a person at every step.",
    category: "Automation",
    challenge:
      "Simple bots break when documents or emails vary. AI without process design creates unpredictable results that are hard to explain.",
    approach:
      "We redesign the process first, then use AI where judgment helps - and keep simple rules (plus human review) where risk is high.",
    benefits: [
      "More of the messy work automated",
      "Fewer broken scripts and rework loops",
      "Clear records of AI-assisted decisions",
    ],
    deliverables: [
      "Automation blueprint and controls",
      "Hybrid AI + workflow implementation",
      "Ops dashboard and exception guide",
    ],
    capabilities: [
      "Document and decision automation",
      "Exception classification and routing",
      "Human-in-the-loop control design",
    ],
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    headline: "Faster processes, lower operating cost",
    description:
      "End-to-end process automation that reduces friction in back-office, supply chain, and customer operations.",
    category: "Automation",
    challenge:
      "Critical work still depends on copy-paste, fragile scripts, and tribal knowledge. Volume spikes expose bottlenecks and rising cost.",
    approach:
      "We redesign the workflow first, then add automation and AI where they help most - with clear metrics and human review when needed.",
    benefits: [
      "Lower cost on high-volume processes",
      "Faster handling of exceptions and SLAs",
      "Fewer handoffs and manual rework",
    ],
    deliverables: [
      "Process discovery & baseline metrics",
      "Live workflow automation",
      "Operations dashboard and runbook",
    ],
    capabilities: [
      "Process mining and bottleneck analysis",
      "ERP / CRM / WMS integration",
      "Continuous improvement handoff",
    ],
    featured: true,
  },
  {
    slug: "ai-agents",
    title: "AI Agents",
    headline: "Secure AI helpers that work inside your systems",
    description:
      "Task-focused AI agents with clear permissions, logs, and monitoring - built for how your business actually runs.",
    category: "Automation",
    challenge:
      "Generic agents struggle in regulated settings. Without grounding, permissions, and checks, they invent answers or take unsafe actions.",
    approach:
      "We build agents like production software: limited tools, approved data, evaluation, and monitoring in your ops stack.",
    benefits: [
      "Agents that stay within your policies",
      "Traceable decisions for compliance",
      "Works with the systems you already trust",
    ],
    deliverables: [
      "Agent architecture and risk review",
      "Tools and knowledge integration",
      "Live deployment with monitoring",
    ],
    capabilities: [
      "Tool-calling into enterprise APIs",
      "Identity and access integration",
      "Agentic AI as a Service",
      "Evaluation and incident response",
    ],
    featured: true,
  },
  {
    slug: "multi-agent-systems",
    title: "Multi-Agent Systems",
    headline: "Coordinate specialized AI agents across real workflows",
    description:
      "Design and orchestrate cooperating AI agents that use approved tools and data, with clear evaluation and human oversight.",
    category: "Automation",
    challenge:
      "A single agent can struggle with complex work, while loosely coordinated agents introduce unpredictable handoffs and difficult-to-audit decisions.",
    approach:
      "We break workflows into bounded roles, define how agents share context and escalate, then test the full system against real tasks before rollout.",
    benefits: [
      "Complex tasks divided into clear responsibilities",
      "Controlled tool access and review points",
      "End-to-end evaluation and traceability",
    ],
    deliverables: [
      "Multi-agent workflow and architecture",
      "Integrated agents, tools, and guardrails",
      "Evaluation, monitoring, and operating guide",
    ],
    capabilities: [
      "Agent orchestration and handoffs",
      "Shared context and tool integration",
      "Human approval and quality evaluation",
    ],
  },
  {
    slug: "voice-ai",
    title: "Voice AI",
    headline: "Voice AI that finishes the job, not just the chat",
    description:
      "Phone and voice assistants for support, sales, and internal ops - with smooth handoff to people when needed.",
    category: "Automation",
    challenge:
      "Old phone menus frustrate customers; free-form voice bots invent answers. You need voice that solves the request and escalates cleanly.",
    approach:
      "We design voice flows around real intents: understand, act in your systems, and hand off to a person - with logging for compliance.",
    benefits: [
      "More routine calls handled automatically",
      "Faster resolution with CRM context",
      "Recording and audit trails where required",
    ],
    deliverables: [
      "Voice journey and escalation design",
      "Production voice agent integration",
      "Quality monitoring and tuning plan",
    ],
    capabilities: [
      "Realtime voice pipelines",
      "CRM / ticketing tool use",
      "AI voice agents",
      "Sentiment and escalation rules",
    ],
  },
  {
    slug: "whatsapp-automation",
    title: "WhatsApp Automation",
    headline: "WhatsApp workflows on the channel customers already use",
    description:
      "Business WhatsApp for notifications, support, and transactions - with templates, consent, and CRM sync.",
    category: "Automation",
    challenge:
      "Teams message ad hoc without journeys or consent. Chats die in inboxes, compliance risk grows, and staff retype everything into CRM.",
    approach:
      "We treat WhatsApp as a proper channel: approved templates, clear sessions, agent help, and two-way CRM updates.",
    benefits: [
      "Higher response rates on customer journeys",
      "Less agent time with full context",
      "Consent and template rules built in",
    ],
    deliverables: [
      "Channel journey and template set",
      "WhatsApp Business API integration",
      "CRM sync and analytics dashboard",
    ],
    capabilities: [
      "WhatsApp Business API / BSP setup",
      "Chatbot + human handoff flows",
      "Opt-in and template governance",
    ],
  },
  {
    slug: "crm-automation",
    title: "CRM Automation",
    headline: "Make your CRM a system people actually use",
    description:
      "AI-assisted enrichment, routing, follow-ups, and cleaner pipelines in Salesforce, HubSpot, and custom CRMs.",
    category: "Automation",
    challenge:
      "Reps spend hours on updates; leads go cold; follow-ups are inconsistent. Bad CRM data breaks forecasts and automation.",
    approach:
      "We automate the busywork (capture, enrichment, next steps, and routing) while people stay accountable for relationships.",
    benefits: [
      "Cleaner pipeline and forecast data",
      "Faster lead-to-action cycles",
      "Less manual CRM admin",
    ],
    deliverables: [
      "CRM process and field audit",
      "Automation and agent integrations",
      "Adoption playbook for sales / CS teams",
    ],
    capabilities: [
      "Salesforce / HubSpot automation",
      "Lead scoring and routing",
      "AI-powered CRM and ERP workflows",
      "Conversation and email assist",
    ],
  },
  {
    slug: "data-engineering",
    title: "Data Engineering",
    headline: "Reliable data pipelines for AI and reporting",
    description:
      "Clean ingestion, models, and quality checks so your AI and dashboards sit on data you can trust.",
    category: "Intelligence",
    challenge:
      "AI and analytics fail when data is late, incomplete, or poorly documented. Teams rebuild the same extracts; issues show up only in production.",
    approach:
      "We build pipelines as products: clear contracts, tests, lineage, and SLAs - so models and dashboards rest on solid ground.",
    benefits: [
      "Trusted inputs for AI and reporting",
      "Faster delivery of metrics and features",
      "Lineage that helps with audits",
    ],
    deliverables: [
      "Data architecture and pipeline design",
      "Production pipelines with quality checks",
      "Documentation and ownership model",
    ],
    capabilities: [
      "Batch and streaming pipelines",
      "Warehouse / lakehouse modeling",
      "Data quality and observability",
    ],
  },
  {
    slug: "business-intelligence",
    title: "Business Intelligence & Analytics",
    headline: "Dashboards leaders actually open and use",
    description:
      "Shared metrics, executive views, and self-serve analytics tied to the KPIs that run your business.",
    category: "Intelligence",
    challenge:
      "Every team defines revenue or cycle time differently. Dashboards multiply while decisions still run on gut feel and spreadsheets.",
    approach:
      "We start from decisions that matter, define shared metrics, then build views for leaders and operators with clear owners.",
    benefits: [
      "One source of truth for core KPIs",
      "Faster executive decision cycles",
      "Self-serve without metric chaos",
    ],
    deliverables: [
      "KPI list and metrics layer",
      "Executive and ops dashboards",
      "Enablement for analysts and leaders",
    ],
    capabilities: [
      "Metrics modeling",
      "Dashboard product design",
      "Embedded analytics patterns",
    ],
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    headline: "Predictive models that ship - and stay accurate",
    description:
      "Forecasting, ranking, and classification with monitoring and feedback so models keep working in the real world.",
    category: "Intelligence",
    challenge:
      "Models often die in notebooks. Without monitoring and retraining, quality drops quietly and trust disappears.",
    approach:
      "We treat ML as a full lifecycle: problem framing, features, training, deployment, and ongoing checks against business KPIs.",
    benefits: [
      "Models tied to operating metrics",
      "Monitoring that catches drift early",
      "Handoff your teams can own",
    ],
    deliverables: [
      "Model design and baseline",
      "Production training and serving pipeline",
      "Monitoring and retraining playbook",
    ],
    capabilities: [
      "Supervised and ranking models",
      "Feature engineering pipelines",
      "MLOps and model governance",
    ],
  },
  {
    slug: "computer-vision",
    title: "Computer Vision",
    headline: "Vision systems for inspection, safety, and ops",
    description:
      "Detect, classify, and read documents or scenes - built for real lighting, cameras, and edge or cloud needs.",
    category: "Intelligence",
    challenge:
      "Vision demos look great but fail on lighting, camera placement, latency, and false alarms in the field.",
    approach:
      "We design for the real environment first (data, labeling, model choice, human review), then harden deployment for scale.",
    benefits: [
      "Fewer missed defects or safety events",
      "Lower manual inspection load",
      "Clear accuracy targets you can measure",
    ],
    deliverables: [
      "Vision use-case and data plan",
      "Model training and evaluation",
      "Edge / cloud deployment package",
    ],
    capabilities: [
      "Object detection and classification",
      "Document / ID vision extraction",
      "Edge inference patterns",
    ],
  },
  {
    slug: "natural-language-processing",
    title: "Natural Language Processing",
    headline: "Understand tickets, contracts, and conversations at scale",
    description:
      "Classify, extract, and search text from tickets, documents, and chats - with quality checks you can trust.",
    category: "Intelligence",
    challenge:
      "Important knowledge hides in unstructured text. Keyword search and brittle rules miss intent, entities, and risk signals.",
    approach:
      "We mix proven NLP and modern language models where each fits - with labeled examples and quality gates.",
    benefits: [
      "Faster triage of tickets and documents",
      "Search that finds meaning, not just keywords",
      "Consistent extraction for downstream systems",
    ],
    deliverables: [
      "Labeled datasets and evaluation harness",
      "NLP / LLM hybrid pipeline",
      "Integration into ops workflows",
    ],
    capabilities: [
      "Classification and entity extraction",
      "Semantic search and embeddings",
      "Domain adaptation and evaluation",
    ],
  },
  {
    slug: "custom-ai-development",
    title: "Custom AI Development",
    headline: "Custom AI products built for your business",
    description:
      "Design and build proprietary AI apps end to end - from architecture to a clean handoff your team can run.",
    category: "Build",
    challenge:
      "Off-the-shelf tools often stop at 70%. Unique workflows need software that fits your security, UX, and core systems.",
    approach:
      "Cross-functional teams (product, ML, platform, design) ship production AI with docs, tests, and a clear path for your team to own it.",
    benefits: [
      "Software tailored to your advantage",
      "Security and compliance built in",
      "Clean handoff and runbooks",
    ],
    deliverables: [
      "Product architecture and roadmap",
      "Production application and APIs",
      "Docs, tests, and ownership transfer",
    ],
    capabilities: [
      "Full-stack AI product engineering",
      "API and integration design",
      "Hardening, QA, and release management",
    ],
  },
  {
    slug: "custom-software-engineering",
    title: "Custom Software Engineering",
    headline: "Software built around the way your business works",
    description:
      "Design and engineer web apps, mobile experiences, e-commerce, and internal admin systems that fit your workflows and scale with your needs.",
    category: "Build",
    challenge:
      "Off-the-shelf platforms can leave important workflows fragmented, while one-off software often becomes difficult to extend or operate.",
    approach:
      "We shape the product around user needs and business processes, then build, integrate, test, and document it for reliable long-term ownership.",
    benefits: [
      "A product experience tailored to your users",
      "Systems that connect with your existing tools",
      "A maintainable foundation for future growth",
    ],
    deliverables: [
      "Product scope, UX flows, and technical architecture",
      "Production-ready web, mobile, or admin applications",
      "Integration, QA, documentation, and handover",
    ],
    capabilities: [
      "Web and mobile application development",
      "E-commerce and internal admin systems",
      "API integration and scalable architecture",
    ],
  },
  {
    slug: "seo-ai-search-optimization",
    title: "SEO & AI Search Optimization",
    headline: "Help the right people find you across search",
    description:
      "Improve discoverability in traditional search and AI-generated answers through technical SEO, useful content, and clear structured information.",
    category: "Growth",
    challenge:
      "Search experiences are changing, and disconnected technical fixes or content can make it harder for customers to discover and understand your business.",
    approach:
      "We assess your site and audience, prioritize technical and content improvements, and build a measurement plan for search and AI answer visibility.",
    benefits: [
      "A stronger technical foundation for search",
      "Content structured around customer questions",
      "Clearer measurement across evolving search channels",
    ],
    deliverables: [
      "Technical SEO and discoverability audit",
      "SEO, AEO, and GEO content recommendations",
      "Structured data and ongoing measurement plan",
    ],
    capabilities: [
      "Technical and on-page SEO",
      "Answer engine optimization (AEO)",
      "Generative engine optimization (GEO)",
    ],
  },
  ...additionalServices,
];

export interface PrimaryServiceArea {
  slug: string;
  title: string;
  headline: string;
  description: string;
  capabilities: string[];
  relatedServiceSlugs: string[];
}

export const primaryServiceAreas: PrimaryServiceArea[] = [
  {
    slug: "ai-solutions",
    title: "AI & Intelligent Solutions",
    headline: "Put practical AI to work across your business",
    description:
      "Identify the right opportunities, then build secure AI systems, agents, and predictive solutions around your real workflows.",
    capabilities: [
      "AI strategy and opportunity discovery",
      "Generative AI and intelligent agents",
      "Machine learning and computer vision",
    ],
    relatedServiceSlugs: [
      "ai-consulting",
      "ai-strategy",
      "generative-ai",
      "ai-agents",
      "agentic-ai-as-a-service",
      "ai-sdr-sales-agents",
      "ai-recruitment-agents",
      "ai-document-intelligence",
      "ai-security-governance",
      "multi-agent-systems",
      "machine-learning",
      "computer-vision",
      "natural-language-processing",
    ],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    headline: "Software shaped around your business",
    description:
      "Design and engineer web, mobile, and business applications that fit your users, connect to your systems, and evolve with your needs.",
    capabilities: [
      "Web and mobile application development",
      "Business platforms and integrations",
      "Secure, maintainable software architecture",
    ],
    relatedServiceSlugs: ["custom-software-engineering", "custom-ai-development"],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    headline: "Move work forward with fewer manual steps",
    description:
      "Connect people, systems, and decisions to reduce repetitive work, improve handoffs, and keep teams in control of important exceptions.",
    capabilities: [
      "Workflow discovery and redesign",
      "AI-enabled process automation",
      "CRM, messaging, and system integrations",
    ],
    relatedServiceSlugs: [
      "ai-automation",
      "workflow-automation",
      "ai-agents",
      "multi-agent-systems",
      "voice-ai",
      "whatsapp-automation",
      "crm-automation",
    ],
  },
  {
    slug: "data-analytics-intelligence",
    title: "Data & Analytics",
    headline: "Turn trusted data into better decisions",
    description:
      "Build dependable data foundations, shared metrics, and analytics that help leaders and operators see what is happening and what to do next.",
    capabilities: [
      "Data engineering and quality foundations",
      "Business intelligence and dashboards",
      "Predictive analytics and machine learning",
    ],
    relatedServiceSlugs: [
      "data-engineering",
      "business-intelligence",
      "machine-learning",
      "natural-language-processing",
    ],
  },
  {
    slug: "product-engineering",
    title: "Product Engineering",
    headline: "Take products from idea to reliable delivery",
    description:
      "Shape, build, and improve digital products with the product, design, and engineering expertise needed to launch and scale.",
    capabilities: [
      "Product discovery and technical planning",
      "MVP and platform engineering",
      "Testing, deployment, and ongoing improvement",
    ],
    relatedServiceSlugs: ["custom-software-engineering", "custom-ai-development"],
  },
  {
    slug: "technology-consulting",
    title: "Technology Consulting",
    headline: "Make confident technology decisions",
    description:
      "Align business goals, technology choices, and delivery plans so teams can invest in the right solutions and move forward with clarity.",
    capabilities: [
      "Technology and architecture advisory",
      "Digital transformation roadmaps",
      "Investment, risk, and delivery planning",
    ],
    relatedServiceSlugs: ["ai-consulting", "ai-strategy"],
  },
  {
    slug: "enterprise-solutions",
    title: "Enterprise Solutions",
    headline: "Connect core business platforms and processes",
    description:
      "CRM, ERP, and business management platforms, with AI-powered capabilities designed around your workflows.",
    capabilities: [
      "CRM platforms and integrations",
      "ERP platforms and integrations",
      "Business management platforms",
      "AI-powered CRM and ERP",
    ],
    relatedServiceSlugs: ["enterprise-platforms", "crm-automation"],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    headline: "Build security into applications and infrastructure",
    description:
      "Application, cloud, and network security services, including vulnerability assessment and penetration testing.",
    capabilities: [
      "Application security",
      "Cloud security",
      "Network security",
      "Vulnerability assessment",
      "Penetration testing",
    ],
    relatedServiceSlugs: ["cybersecurity-services"],
  },
  {
    slug: "blockchain-web3",
    title: "Blockchain & Web3",
    headline: "Build blockchain and decentralized applications",
    description:
      "Blockchain development, smart contracts, decentralized applications, and Web3 integrations.",
    capabilities: [
      "Blockchain development",
      "Smart contracts",
      "Decentralized applications (DApps)",
      "Web3 integration",
    ],
    relatedServiceSlugs: ["blockchain-web3-development"],
  },
  {
    slug: "ar-vr-immersive-technologies",
    title: "AR/VR & Immersive Technologies",
    headline: "Create immersive digital experiences",
    description:
      "AR, VR, MR, 3D applications, and virtual simulations for immersive experiences.",
    capabilities: [
      "Augmented reality (AR)",
      "Virtual reality (VR)",
      "Mixed reality (MR)",
      "3D applications",
      "Virtual simulations",
    ],
    relatedServiceSlugs: ["immersive-technologies"],
  },
  {
    slug: "iot-smart-technologies",
    title: "IoT & Smart Technologies",
    headline: "Connect devices, applications, and operations",
    description:
      "IoT application development, connected devices, and industrial IoT solutions.",
    capabilities: [
      "IoT application development",
      "Connected devices",
      "Industrial IoT",
    ],
    relatedServiceSlugs: ["iot-solutions"],
  },
  {
    slug: "digital-twin-technology",
    title: "Digital Twin Technology",
    headline: "Monitor systems with digital twins",
    description:
      "Digital twins for real-time monitoring and predictive maintenance.",
    capabilities: [
      "Digital twin development",
      "Real-time monitoring",
      "Predictive maintenance",
    ],
    relatedServiceSlugs: ["digital-twin-solutions"],
  },
  {
    slug: "robotics-autonomous-systems",
    title: "Robotics & Autonomous Systems",
    headline: "Apply intelligent robotics and automation",
    description:
      "Intelligent robotics, autonomous systems, and robotic automation.",
    capabilities: [
      "Intelligent robotics",
      "Autonomous systems",
      "Robotic automation",
    ],
    relatedServiceSlugs: ["robotics-autonomous-solutions"],
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    headline: "Engineer and operate cloud infrastructure",
    description:
      "Cloud engineering, migration, DevOps, CI/CD, and infrastructure management.",
    capabilities: [
      "Cloud engineering and migration",
      "DevOps and CI/CD",
      "Infrastructure management",
    ],
    relatedServiceSlugs: ["cloud-devops-engineering"],
  },
  {
    slug: "quality-assurance-testing",
    title: "Quality Assurance & Testing",
    headline: "Validate software quality across the delivery lifecycle",
    description:
      "Manual testing, automation testing, API testing, and performance testing.",
    capabilities: [
      "Manual testing",
      "Automation testing",
      "API testing",
      "Performance testing",
    ],
    relatedServiceSlugs: ["quality-assurance-services"],
  },
  {
    slug: "emerging-technologies",
    title: "Emerging Technologies",
    headline: "Explore next-generation technology through research",
    description:
      "A research and innovation area for quantum computing and next-generation technologies, not a production-ready commercial service.",
    capabilities: [
      "Quantum computing research",
      "Next-generation technology exploration",
      "Research and innovation assessment",
    ],
    relatedServiceSlugs: ["emerging-technology-research"],
  },
];

/** Published services only */
export function getAllServices(): Service[] {
  return services.filter((s) => !s.draft);
}

export function getServiceBySlug(slug: string): Service | undefined {
  const resolved = serviceSlugAliases[slug] ?? slug;
  return services.find((service) => service.slug === resolved && !service.draft);
}

export function getPrimaryServiceAreaBySlug(
  slug: string
): PrimaryServiceArea | undefined {
  return primaryServiceAreas.find((area) => area.slug === slug);
}

export function getServicesForArea(area: PrimaryServiceArea): Service[] {
  return area.relatedServiceSlugs.flatMap((slug) => {
    const service = getServiceBySlug(slug);
    return service ? [service] : [];
  });
}

export function getFeaturedServices(): Service[] {
  return getAllServices().filter((s) => s.featured);
}

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return getAllServices().filter((s) => s.category === category);
}

export function getServiceCategoryCopy(category: ServiceCategory): ServiceCategoryCopy {
  return serviceCategoryCopy[category];
}

/** Map service category → blueprint diagram (reuse on detail pages) */
export function getBlueprintForCategory(
  category: ServiceCategory
): "strategy" | "automation" | "agents" | "intelligence" | "build" {
  switch (category) {
    case "Strategy":
      return "strategy";
    case "Automation":
      return "automation";
    case "Intelligence":
      return "intelligence";
    case "Build":
      return "build";
    case "Growth":
      return "strategy";
  }
}

/** Prefer agent diagram for agent/voice services within Automation */
export function getBlueprintForService(service: Service) {
  if (
    service.slug === "ai-agents" ||
    service.slug === "multi-agent-systems" ||
    service.slug === "voice-ai"
  ) {
    return "agents" as const;
  }
  return getBlueprintForCategory(service.category);
}

/** Home bento: three distinct value props (overrides catalog titles where needed) */
export interface HomePillar {
  slug: string;
  title: string;
  description: string;
  category: ServiceCategory;
  blueprint: "strategy" | "automation" | "agents";
}

export const homePillars: HomePillar[] = [
  {
    slug: "ai-consulting",
    title: "AI Strategy & Consulting",
    description:
      "Roadmaps and readiness checks that turn AI ideas into a plan you can fund and deliver.",
    category: "Strategy",
    blueprint: "strategy",
  },
  {
    slug: "workflow-automation",
    title: "Operations & Workflow Automation",
    description:
      "Connect your systems and cut manual work across back-office, supply chain, and customer ops.",
    category: "Automation",
    blueprint: "automation",
  },
  {
    slug: "ai-agents",
    title: "Custom AI Agents",
    description:
      "Secure AI helpers that take action in your existing tools - with clear logs and permissions.",
    category: "Automation",
    blueprint: "agents",
  },
];

/** Home capability tabs: core delivery areas, plus search and content growth. */
export type HomeCapabilityTab =
  | "Strategy"
  | "Automation"
  | "Intelligence"
  | "Growth";

export const homeCapabilityTabs: {
  id: HomeCapabilityTab;
  label: string;
  blurb: string;
}[] = [
  {
    id: "Strategy",
    label: "Strategy",
    blurb: "Advice, roadmaps, and GenAI programs you can fund and run with confidence.",
  },
  {
    id: "Automation",
    label: "Automation",
    blurb: "Workflows, agents, voice, messaging, and CRM that reduce day-to-day friction.",
  },
  {
    id: "Intelligence",
    label: "Intelligence",
    blurb: "Data, analytics, ML, vision, language, and custom builds for lasting advantage.",
  },
  {
    id: "Growth",
    label: "Growth",
    blurb: "Technical SEO and content optimization for search engines and AI answers.",
  },
];

export function getHomeTabServices(tab: HomeCapabilityTab): Service[] {
  if (tab === "Intelligence") {
    return [...getServicesByCategory("Intelligence"), ...getServicesByCategory("Build")];
  }
  return getServicesByCategory(tab);
}

/** Legacy slug redirects used in older links / footer */
export const serviceSlugAliases: Record<string, string> = {
  "ai-consulting-strategy": "ai-consulting",
  "enterprise-agents": "ai-agents",
};

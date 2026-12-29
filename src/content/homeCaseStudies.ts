export type HomeCaseStudyCategory =
  | "Healthcare"
  | "E-commerce"
  | "Education"
  | "Workforce Ops"
  | "WhatsApp Ops"
  | "Community";

export interface HomeCaseStudyProject {
  title: string;
  category: HomeCaseStudyCategory;
  industry: string;
  outcome: string;
  image: string;
  url: string;
  status: "live" | "coming-soon";
  external?: boolean;
}

export const homeCaseStudyProjects: HomeCaseStudyProject[] = [
  {
    title: "ExtraHand",
    category: "E-commerce",
    industry: "Home services",
    outcome: "Home services and daily essentials in one place.",
    image: "/case-studies/extrahand.png",
    url: "https://extrahand.in/",
    status: "live",
    external: true,
  },
  {
    title: "DrStethos",
    category: "Healthcare",
    industry: "Healthcare hiring",
    outcome: "Connecting hospitals with doctors and healthcare opportunities.",
    image: "/case-studies/drstethos.png",
    url: "https://www.drstethos.com/",
    status: "live",
    external: true,
  },
  {
    title: "Normiloans",
    category: "Education",
    industry: "Education finance",
    outcome: "An education loan platform connecting the journey from lead to disbursement.",
    image: "/case-studies/normiloans.png",
    url: "https://normiloans.llp.trizenventures.com/",
    status: "live",
    external: true,
  },
  {
    title: "Rentomate",
    category: "Community",
    industry: "Rental matching",
    outcome: "A location-aware platform for finding PGs, shared flats, and rental homes.",
    image: "/case-studies/rentomate.png",
    url: "/case-studies/rentomate",
    status: "coming-soon",
  },
  {
    title: "HappyMomentsIndia",
    category: "Community",
    industry: "Events and celebrations",
    outcome: "A smarter way to discover and match event vendors for every celebration.",
    image: "/case-studies/happymomentsindia.png",
    url: "/case-studies/happymomentsindia",
    status: "coming-soon",
  },
  {
    title: "OPAST",
    category: "Education",
    industry: "Academic publishing",
    outcome: "SEO and discoverability for journals, abstracts, and research papers.",
    image: "/case-studies/opast.png",
    url: "https://www.opastpublishings.com/",
    status: "live",
    external: true,
  },
];

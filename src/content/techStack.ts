export interface TechCategory {
  id: string;
  title: string;
  description: string;
}

/**
 * Technology foundations Trizen uses to design production-ready solutions.
 */
export const techStackCategories: TechCategory[] = [
  {
    id: "models",
    title: "Foundation model platforms",
    description:
      "Select and route models to fit your use case, performance, cost, and governance requirements.",
  },
  {
    id: "data",
    title: "Data & retrieval",
    description:
      "Connect business data and approved knowledge sources to provide grounded, contextual answers.",
  },
  {
    id: "agents",
    title: "Agents & architecture",
    description:
      "Design task-focused agent workflows with clear permissions, integrations, review, and monitoring.",
  },
  {
    id: "delivery",
    title: "Delivery platforms",
    description:
      "Deploy reliable AI and automation within your cloud, infrastructure, and operational requirements.",
  },
  {
    id: "applications",
    title: "Applications",
    description:
      "Put AI capabilities into useful interfaces and software that fit everyday team workflows.",
  },
];

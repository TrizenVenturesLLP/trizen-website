export interface InsightArticle {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  readTime: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const insightArticles: InsightArticle[] = [
  {
    slug: "choosing-a-workflow-to-automate",
    title: "How to Choose the Right Business Workflow to Automate",
    metaTitle: "How to Choose a Business Workflow to Automate | Trizen",
    description:
      "A practical framework for finding, prioritizing, and measuring a business workflow automation pilot before committing to a larger rollout.",
    category: "Business Process Automation",
    readTime: "6 min read",
    sections: [
      {
        heading: "Start with the work, not the tool",
        paragraphs: [
          "Automation is most useful when it improves a real process that people already understand. Begin by writing down how a task moves from its trigger to its final outcome: who starts it, what information is needed, which decisions are made, and where the result is recorded.",
          "Talk to the people who do the work and include the exceptions they handle. A workflow that looks simple on a diagram may depend on missing information, approvals, or judgment calls that are invisible in a high-level description.",
        ],
      },
      {
        heading: "Prioritize by repetition, friction, and risk",
        paragraphs: [
          "Look for tasks that happen often, require repeated copying or checking, and have clear inputs and outputs. Estimate the time spent per occurrence and how frequently rework happens. These observations create a baseline; they do not need to be perfect to help compare candidate workflows.",
          "Consider the cost of an incorrect action as well as the time it might save. A low-risk internal notification is usually a better first pilot than a workflow that makes financial, hiring, or customer-impacting decisions without review.",
        ],
      },
      {
        heading: "Define a small pilot with clear boundaries",
        paragraphs: [
          "Choose one team, one process, and a manageable set of cases. Specify what starts the automation, which systems it may read or update, which cases require human approval, and how someone can pause or correct it.",
          "Keep an accountable owner for exceptions. If the automation cannot confidently complete a case, it should route the work to a person with enough context to resolve it rather than silently dropping the task or inventing a result.",
        ],
      },
      {
        heading: "Measure outcomes before expanding",
        paragraphs: [
          "Compare the pilot with the baseline using a few relevant measures: handling time, completion rate, rework, backlog, and the number of cases sent for manual review. Include operational feedback from the people using the process.",
          "Expand only when the workflow is reliable and its benefits are visible. Revisit the process when rules, systems, or responsibilities change. For implementation options, see Trizen's business process automation service.",
        ],
      },
    ],
  },
  {
    slug: "evaluating-an-ai-use-case",
    title: "A Practical Checklist for Evaluating an AI Use Case",
    metaTitle: "How to Evaluate an AI Use Case Before a Pilot | Trizen",
    description:
      "Use this checklist to assess the business problem, data, risk, evaluation criteria, and human oversight needed for a responsible AI pilot.",
    category: "AI & Intelligent Solutions",
    readTime: "7 min read",
    sections: [
      {
        heading: "Describe the decision or task to improve",
        paragraphs: [
          "Write down who needs help, what work they do today, and what a better outcome would look like. A goal such as “use AI” is difficult to evaluate; a bounded task such as finding relevant passages in an approved document collection is easier to test.",
          "Check whether the task actually needs AI. A rules-based workflow, search improvement, or system integration may solve a predictable problem more simply. Use a language model when the task benefits from working with varied language or documents and its output can be evaluated.",
        ],
      },
      {
        heading: "Check data access and handling",
        paragraphs: [
          "Identify the information the system would need, where it is stored, who can access it, and whether it contains personal, confidential, or regulated data. Confirm that the proposed processing and retention approach is acceptable before using real records in a pilot.",
          "Data quality matters too. Test whether documents are current, representative, and permitted for the intended use. Keep the pilot limited to the sources needed for the task, and avoid sending sensitive data to services that have not been approved.",
        ],
      },
      {
        heading: "Set measurable evaluation criteria",
        paragraphs: [
          "Create a small test set of realistic examples, including difficult and out-of-scope cases. Decide in advance what counts as a useful answer, an error, and a case that must be escalated. Measure accuracy and task completion alongside review time and failure handling.",
          "For generated answers, check whether claims are supported by the supplied source material. For classification or extraction, measure the kinds of mistakes that matter to the downstream process rather than relying only on an overall score.",
        ],
      },
      {
        heading: "Keep people responsible for consequential decisions",
        paragraphs: [
          "Design a clear review step whenever an incorrect output could materially affect a person, a customer, or a business obligation. Show the reviewer the relevant source information, make edits possible, and record when a result is accepted or corrected.",
          "Set limits for what the system can do, define who monitors failures, and provide a way to stop or roll back the pilot. Expand only after testing representative cases and confirming that the operating team can manage the exceptions.",
        ],
      },
      {
        heading: "Decide whether the pilot earned a next step",
        paragraphs: [
          "At the end of the pilot, compare results with the existing process and the criteria agreed at the start. Document costs, limitations, user feedback, and any controls that need improvement. A useful outcome may be to proceed, redesign the use case, or stop.",
          "This evidence-led approach helps teams choose practical AI projects instead of scaling a demonstration before it is ready. Explore Trizen's AI solutions service for related implementation options.",
        ],
      },
    ],
  },
];

export function getAllInsightArticles(): InsightArticle[] {
  return insightArticles;
}

export function getInsightArticleBySlug(
  slug: string
): InsightArticle | undefined {
  return insightArticles.find((article) => article.slug === slug);
}

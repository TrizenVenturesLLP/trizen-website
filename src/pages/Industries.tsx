import { ListingPage } from "@/components/page";
import { getAllIndustries } from "@/content/industries";
import PigmentExperienceLedger from "@/components/ui/pigment-experience-ledger";

const Industries = () => {
  const items = getAllIndustries();
  const ledgerItems = items.map((industry, index) => ({
    company: industry.title,
    role: "",
    years: String(index + 1).padStart(2, "0"),
    industry: industry.title,
    link: {
      label: "Explore industry",
      href: `/industries/${industry.slug}`,
    },
    summary: [industry.description, industry.challenge],
    tags: industry.solutions.slice(0, 4),
  }));

  return (
    <ListingPage
      title="Industry AI Solutions"
      path="/industries"
      description="Sector expertise where operational AI compounds, across healthcare, financial services, and more."
      eyebrow="Industries"
      heading="Sector expertise where operational AI compounds"
      intro="We apply the same delivery discipline across verticals, grounded in the workflows, regulations, and systems that define each industry."
      introClassName="pb-8 md:pb-12"
      bodyClassName="pt-4 md:pt-6"
      bodyContainerClassName="px-0 sm:px-2 lg:px-4"
      cta={{
        title: "Building for your industry?",
        description:
          "Tell us about your operating constraints. We'll map a pragmatic AI path from pilot to production.",
        secondaryLabel: "Explore services",
        secondaryHref: "/services",
      }}
    >
      <PigmentExperienceLedger
        items={ledgerItems}
        heading=""
        intro=""
        footnote={null}
        cta={null}
        colors={["#4338ca", "#6366f1", "#c7d2fe"]}
        strength={0.72}
        defaultOpen={null}
        ageing={false}
        residue={0.16}
        minHeight="0"
        background="#ffffff"
        ink="#18181b"
        uppercase={false}
        className="industry-ledger"
        headingLevel={2}
        labels={{
          position: "Sector focus",
          industry: "Industry",
          link: "Details",
          tags: "Solutions",
        }}
      />
    </ListingPage>
  );
};

export default Industries;

import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import NotFound from "@/pages/NotFound";
import CTABanner from "@/components/marketing/CTABanner";
import FadeIn from "@/components/marketing/FadeIn";
import PageMeta from "@/components/marketing/PageMeta";
import AnimatedCounter from "@/components/marketing/AnimatedCounter";
import DetailSectionNav from "@/components/marketing/DetailSectionNav";
import RelatedCaseStudies from "@/components/marketing/RelatedCaseStudies";
import {
  PageHero,
  PageSection,
  CheckList,
  MetricTiles,
  ProsePanel,
  SectionTitle,
} from "@/components/page";
import {
  getCaseStudyBySlug,
  getCaseStudiesBySector,
  getRelatedCaseStudies,
} from "@/content/caseStudies";
import { parseLeadingMetric } from "@/lib/parseMetric";

const CaseStudyDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getCaseStudyBySlug(slug) : undefined;

  if (!study) {
    return <NotFound />;
  }

  const outcomeMetric = parseLeadingMetric(study.outcome);
  const navItems = [
    { id: "highlights", label: study.metricsLabel ?? "KPIs" },
    { id: "challenge", label: "Challenge" },
    { id: "solution", label: "Solution" },
    ...(study.howItWorks ? [{ id: "how-it-works", label: "How It Works" }] : []),
    ...(study.aiAutomation ? [{ id: "ai-automation", label: "AI Automation" }] : []),
    { id: "impact", label: "Impact" },
    { id: "stack", label: study.slug === "trizen-hr" ? "Technology & Capabilities" : study.technologyStack.length && study.capabilitiesLabel === "Technology Stack" ? "Technology Stack" : study.capabilitiesLabel === "Key Capabilities" ? "Key Capabilities" : "Technology Stack" },
    { id: "approach", label: "Approach" },
  ];
  const related = getRelatedCaseStudies(
    getCaseStudiesBySector(study.sector)
      .filter((item) => item.slug !== study.slug)
      .map((item) => item.slug),
    { exclude: study.slug, limit: 2 }
  );

  return (
    <>
      <PageMeta
        title={study.metaTitle ?? study.title}
        path={`/case-studies/${study.slug}/`}
        description={study.metaDescription ?? study.description}
        ogType="article"
      />

      <PageHero
        back={{ to: "/case-studies", label: "All case studies" }}
        eyebrow={study.sector}
        title={study.title}
        description={study.description}
      >
        <div className="space-y-4 max-w-xl">
          {study.status ? (
            <span className="inline-flex rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-semibold text-indigo-700">
              {study.status}
            </span>
          ) : null}
          <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/50 px-5 py-5 sm:px-7 sm:py-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-indigo-600 mb-2">
            Primary outcome
          </p>
          <p className="text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-zinc-900 tabular-nums">
            {outcomeMetric ? (
              <>
                <AnimatedCounter
                  value={outcomeMetric.value}
                  suffix={outcomeMetric.suffix}
                />
                {outcomeMetric.rest ? (
                  <span className="ml-2 text-lg sm:text-xl font-medium text-zinc-600 tracking-normal">
                    {outcomeMetric.rest}
                  </span>
                ) : null}
              </>
            ) : (
              study.outcome
            )}
          </p>
          <p className="mt-2 text-sm text-zinc-600">{study.outcomeDetail}</p>
          </div>
        </div>
      </PageHero>

      <DetailSectionNav items={navItems} />

      <PageSection
        id="highlights"
        tone="muted"
        pad="tight"
        aria-label={study.metricsLabel ?? "Key performance indicators"}
        animate={false}
      >
        <MetricTiles metrics={study.metrics} />
      </PageSection>

      <PageSection animate={false} containerClassName="space-y-8">
        <div id="challenge" className="scroll-mt-28">
          <FadeIn>
            <ProsePanel title="Challenge">{study.challenge}</ProsePanel>
          </FadeIn>
        </div>
        <div id="solution" className="scroll-mt-28">
          <FadeIn delay={0.05}>
            <ProsePanel title="Solution">{study.solution}</ProsePanel>
          </FadeIn>
        </div>
        {study.howItWorks ? (
          <div id="how-it-works" className="scroll-mt-28">
            <FadeIn delay={0.08}>
              <ProsePanel title="How It Works">
                <p className="mb-5">
                  From employee management to payroll processing — everything connected through one intelligent workforce management platform.
                </p>
                <ol className="grid gap-3 sm:grid-cols-2">
                  {study.howItWorks.map((item) => (
                    <li key={item.step} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                      <span className="mb-2 block font-mono text-xs text-indigo-600">{item.step}</span>
                      <span className="text-base text-zinc-700">{item.title}</span>
                    </li>
                  ))}
                </ol>
              </ProsePanel>
            </FadeIn>
          </div>
        ) : null}
        {study.aiAutomation ? (
          <div id="ai-automation" className="scroll-mt-28">
            <FadeIn delay={0.1}>
              <ProsePanel title="AI-Powered HR Automation">
                <p className="font-semibold text-zinc-900 mb-2">{study.aiAutomation.headline}</p>
                <p className="mb-5">{study.aiAutomation.description}</p>
                <CheckList items={study.aiAutomation.items} stagger />
              </ProsePanel>
            </FadeIn>
          </div>
        ) : null}
        <div id="impact" className="scroll-mt-28">
          <FadeIn delay={0.1}>
            <ProsePanel title="Business impact">
              <p className="text-3xl font-semibold tracking-[-0.03em] text-zinc-900 mb-1">
                {outcomeMetric ? (
                  <>
                    <AnimatedCounter
                      value={outcomeMetric.value}
                      suffix={outcomeMetric.suffix}
                    />
                    {outcomeMetric.rest ? ` ${outcomeMetric.rest}` : null}
                  </>
                ) : (
                  study.outcome
                )}
              </p>
              <p className="text-zinc-600 text-base mb-6">{study.outcomeDetail}</p>
              <p className="mb-4">{study.businessImpact}</p>
              {study.businessImpactItems ? (
                <ul className="space-y-2 text-zinc-600">
                  {study.businessImpactItems.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </ProsePanel>
          </FadeIn>
        </div>
        <div id="stack" className="scroll-mt-28">
          <FadeIn delay={0.14}>
            <ProsePanel title={study.slug === "trizen-hr" ? "Technology & Capabilities" : study.capabilitiesLabel ?? "Technology Stack"}>
              {study.status === "Proposed solution" ? (
                <p className="text-sm text-zinc-600 mb-5">
                  Proposed capabilities for solution planning; these features are not presented as completed outcomes.
                </p>
              ) : (
                <p className="text-sm text-zinc-600 mb-5">
                  Platforms and capabilities used across this project.
                </p>
              )}
              <ul className="flex flex-wrap gap-2">
                {(study.capabilities ?? study.technologyStack).map((tech, index) => (
                  <FadeIn
                    key={tech}
                    as="li"
                    delay={0.16 + index * 0.03}
                    className="inline-flex rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700"
                  >
                    {tech}
                  </FadeIn>
                ))}
              </ul>
              {study.capabilities && study.technologyStack.length > 0 ? (
                <div className="mt-6 border-t border-zinc-100 pt-5">
                  <p className="mb-3 text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400">
                    Technology Stack
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {study.technologyStack.map((tech) => (
                      <li
                        key={tech}
                        className="inline-flex rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </ProsePanel>
          </FadeIn>
        </div>
        <div id="approach" className="scroll-mt-28">
          <FadeIn delay={0.18}>
            <SectionTitle as="h2" eyebrow className="text-zinc-500 mb-4">
              Approach
            </SectionTitle>
            <CheckList items={study.approach} stagger />
          </FadeIn>
        </div>
        {study.businessOutcomes ? (
          <FadeIn delay={0.2}>
            <ProsePanel title="Business Outcomes">
              <p className="mb-5 font-semibold text-zinc-900">{study.businessOutcomes.headline}</p>
              <dl className="grid gap-4 sm:grid-cols-2">
                {study.businessOutcomes.items.map((item) => (
                  <div key={item.title} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                    <dt className="font-semibold text-zinc-900">{item.title}</dt>
                    <dd className="mt-1 text-base text-zinc-600">{item.description}</dd>
                  </div>
                ))}
              </dl>
            </ProsePanel>
          </FadeIn>
        ) : null}
        {study.recommendedPositioning ? (
          <FadeIn delay={0.22}>
            <ProsePanel title="Recommended Website Positioning">
              <p className="font-semibold text-zinc-900">{study.recommendedPositioning.title}</p>
              <p className="mt-2 font-semibold text-indigo-700">{study.recommendedPositioning.headline}</p>
              <p className="mt-2">{study.recommendedPositioning.description}</p>
            </ProsePanel>
          </FadeIn>
        ) : null}
      </PageSection>

      {related.length > 0 ? (
        <PageSection tone="muted" animate={false}>
          <RelatedCaseStudies
            studies={related}
            eyebrow="More in this sector"
            title={`Other ${study.sector.toLowerCase()} engagements`}
          />
        </PageSection>
      ) : (
        <PageSection tone="muted" pad="tight">
          <Link
            to="/case-studies"
            className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            All case studies
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Link>
        </PageSection>
      )}

      <CTABanner
        description="Share your operating constraints. We'll outline a pragmatic path from discovery to production outcomes."
        secondaryLabel="All case studies"
        secondaryHref="/case-studies"
      />
    </>
  );
};

export default CaseStudyDetail;

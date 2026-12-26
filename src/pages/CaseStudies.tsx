import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CardMedia from "@/components/marketing/CardMedia";
import FadeIn from "@/components/marketing/FadeIn";
import AnimatedCounter from "@/components/marketing/AnimatedCounter";
import { ListingPage } from "@/components/page";
import { caseStudiesIndexSeo, getAllCaseStudies, getSectors } from "@/content/caseStudies";
import { parseLeadingMetric } from "@/lib/parseMetric";
import { cn } from "@/lib/utils";

const CaseStudies = () => {
  const published = getAllCaseStudies();
  const sectors = useMemo(() => getSectors(), []);
  const [activeSector, setActiveSector] = useState<string>("All");

  const filtered =
    activeSector === "All"
      ? published
      : published.filter((study) => study.sector === activeSector);

  return (
    <ListingPage
      title={caseStudiesIndexSeo.title}
      path="/case-studies/"
      description={caseStudiesIndexSeo.description}
      eyebrow="Case Studies"
      heading="Technology case studies and business outcomes"
      intro="Explore completed and proposed Trizen solutions across workforce management, business communication, digital marketing, education, financial services, logistics, real estate, and other industries."
      introClassName="pt-20 pb-12 sm:pt-24 md:pt-24 md:pb-16"
      bodyClassName="bg-zinc-50 pt-10 pb-12 md:pt-12 md:pb-16"
      cta={{
        title: "Want results like these?",
        description:
          "Book a consultation to map outcomes, readiness, and a delivery path your leadership team can fund.",
        secondaryLabel: "Explore services",
        secondaryHref: "/services",
      }}
    >
      <FadeIn className="mb-6">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter by sector"
        >
          {["All", ...sectors].map((sector) => {
            const selected = activeSector === sector;
            return (
              <button
                key={sector}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveSector(sector)}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors touch-manipulation min-h-10",
                  selected
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/25"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-indigo-200 hover:text-indigo-700"
                )}
              >
                {sector}
              </button>
            );
          })}
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-5 lg:gap-6">
        {filtered.map((study, index) => {
          const metric = parseLeadingMetric(study.outcome);

          return (
            <FadeIn key={study.slug} delay={index * 0.06} y={12}>
              <Link
                to={`/case-studies/${study.slug}`}
                className={cn(
                  "group overflow-hidden rounded-2xl border border-zinc-200 bg-white",
                  "shadow-[0_4px_16px_-12px_rgba(15,23,42,0.12)] card-lift-light",
                  "grid grid-cols-1 lg:grid-cols-12 hover:border-indigo-200"
                )}
              >
                <div className="bg-zinc-50 border-b lg:border-b-0 lg:border-r border-zinc-200 lg:col-span-5">
                  <CardMedia
                    size="tall"
                    theme="light"
                    className="rounded-none border-0 bg-transparent shadow-none min-h-[190px] h-full"
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-5 py-6 text-center">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                        {study.sector}
                      </p>
                      <div className="font-semibold tracking-[-0.04em] text-zinc-900 text-4xl md:text-5xl">
                        {metric ? (
                          <>
                            <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                            {metric.rest ? (
                              <span className="block mt-2 text-base md:text-lg font-medium text-zinc-600 tracking-normal">
                                {metric.rest}
                              </span>
                            ) : null}
                          </>
                        ) : (
                          study.outcome
                        )}
                      </div>
                      <p className="text-sm text-zinc-500 max-w-xs">{study.outcomeDetail}</p>
                      <dl className="mt-4 grid grid-cols-2 gap-3 w-full max-w-sm sm:grid-cols-3">
                        {study.metrics.map((kpi) => (
                          <div key={kpi.label} className="text-center">
                            <dt className="sr-only">{kpi.label}</dt>
                            <dd className="text-sm font-semibold text-zinc-900 tabular-nums">
                              {kpi.value}
                            </dd>
                            <p className="text-[10px] leading-tight text-zinc-500 mt-1 line-clamp-2">
                              {kpi.label}
                            </p>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </CardMedia>
                </div>

                <div className="flex flex-col p-5 sm:p-6 lg:col-span-7 lg:p-7">
                  {study.status ? (
                    <span className="mb-3 w-fit rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-indigo-700">
                      {study.status}
                    </span>
                  ) : null}
                  <h2 className="text-xl md:text-2xl font-semibold tracking-[-0.03em] text-zinc-900 mb-4">
                    {study.title}
                  </h2>

                  <dl className="mb-4 grid flex-grow grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
                    <div>
                      <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400 mb-1.5">
                        Challenge
                      </dt>
                      <dd className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
                        {study.challenge}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400 mb-1.5">
                        Solution
                      </dt>
                      <dd className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
                        {study.solution}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400 mb-1.5">
                        Business impact
                      </dt>
                      <dd className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
                        {study.businessImpact}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400 mb-2">
                        {study.capabilitiesLabel ?? "Technology Stack"}
                      </dt>
                      <dd className="flex flex-wrap gap-1.5">
                        {(study.capabilities ?? study.technologyStack).map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>

                  <span className="inline-flex items-center text-sm font-medium text-zinc-700 group-hover:text-indigo-600 transition-colors">
                    Read case study
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-zinc-500 text-center py-12">
          No case studies in this sector yet.
        </p>
      ) : null}
    </ListingPage>
  );
};

export default CaseStudies;

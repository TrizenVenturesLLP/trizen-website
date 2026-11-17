import { Link } from "react-router-dom";
import FadeIn from "@/components/marketing/FadeIn";
import AnimatedCounter from "@/components/marketing/AnimatedCounter";
import SectionHeader from "@/components/marketing/SectionHeader";
import { metricClaims } from "@/content/homeData";

interface MetricsStripProps {
  embedded?: boolean;
}

const MetricsStrip = ({ embedded = false }: MetricsStripProps) => {
  const Wrapper = embedded ? "div" : "section";

  return (
    <Wrapper
      className={
        embedded
          ? "py-6 text-zinc-900"
          : "relative overflow-hidden border-b border-zinc-200 bg-white py-[72px] text-zinc-900 lg:py-28"
      }
      role={embedded ? "region" : undefined}
      aria-label={embedded ? "Measured outcomes within our work" : "Outcomes at a glance"}
    >
      {!embedded && (
        <div
          className="mobile-orb -left-8 bottom-0 h-36 w-36 bg-sky-400/20 md:hidden"
          aria-hidden
        />
      )}
      <div className="container relative mx-auto px-4">
        {!embedded && (
          <FadeIn className="mb-10">
            <SectionHeader
              eyebrow="Measured outcomes"
              title="Results with sources and context"
              description="Each figure is tied to a named engagement, customer report, or product workflow and its measurement period."
              className="max-w-3xl"
            />
          </FadeIn>
        )}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {metricClaims.map((claim, index) => (
            <FadeIn key={claim.id} delay={index * 0.08}>
              <div className="h-full rounded-xl border border-zinc-200 bg-slate-50 p-4 sm:p-5 lg:p-6">
                <p className="mb-2 text-[28px] font-semibold tracking-[-0.04em] text-zinc-900 tabular-nums md:text-[32px]">
                  <AnimatedCounter value={claim.value} suffix={claim.suffix} />
                </p>
                <p className="min-h-12 text-[15px] leading-snug text-zinc-700">{claim.label}</p>
                <p className="mt-3 border-t border-zinc-200 pt-3 text-sm leading-relaxed text-zinc-600">
                  Source: {claim.source}
                  <br />
                  Period: {claim.timeframe}
                </p>
                {claim.sourceCaseStudySlug ? (
                  <Link
                    to={`/case-studies/${claim.sourceCaseStudySlug}`}
                    className="mt-3 inline-flex min-h-6 items-center text-sm font-medium text-indigo-700 underline-offset-2 hover:underline"
                  >
                    View case study
                  </Link>
                ) : null}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </Wrapper>
  );
};

export default MetricsStrip;

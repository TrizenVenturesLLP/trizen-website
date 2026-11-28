import { Link } from "react-router-dom";
import FadeIn from "@/components/marketing/FadeIn";
import SectionHeader from "@/components/marketing/SectionHeader";
import { industryChips } from "@/content/homeData";

const LogoBar = () => {
  return (
    <section
      className="relative overflow-hidden border-b border-zinc-200 bg-slate-50 py-[72px] lg:py-28"
      aria-label="Industries"
    >
      <div className="mobile-orb right-0 top-0 h-32 w-32 bg-indigo-400/20 md:hidden" aria-hidden />
      <div className="container relative mx-auto px-4">
        <FadeIn className="mb-10">
          <SectionHeader
            title="Industries"
            description="We shape solutions around the workflows, systems, and decisions that matter in your sector."
            className="max-w-3xl"
          />
        </FadeIn>
        <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5 lg:gap-x-6 lg:gap-y-8">
          {industryChips.map((chip, index) => {
            const content = (
              <span className="flex min-h-[88px] flex-col items-center justify-center gap-3 py-3 text-center">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100/70 text-indigo-700 transition-[background-color,transform] ${
                    chip.slug
                      ? "group-hover:scale-105 group-hover:bg-indigo-200/80"
                      : ""
                  }`}
                >
                  <chip.icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                </span>
                <span
                  className={`text-sm font-medium text-zinc-800 ${
                    chip.slug
                      ? "transition-colors group-hover:text-indigo-700"
                      : ""
                  }`}
                >
                  {chip.name}
                </span>
              </span>
            );
            const className = "block h-full rounded-lg";
            const linkClassName =
              `${className} group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50`;

            return (
              <FadeIn
                key={chip.id}
                as="li"
                delay={index * 0.08}
                className="w-[132px] shrink-0 snap-start sm:w-auto"
              >
                {chip.slug ? (
                  <Link
                    to={`/industries/${chip.slug}`}
                    className={linkClassName}
                  >
                    {content}
                  </Link>
                ) : (
                  <div className={className}>{content}</div>
                )}
              </FadeIn>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default LogoBar;

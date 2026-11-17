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
        <ul className="flex overflow-x-auto rounded-xl border border-zinc-200 bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-5">
          {industryChips.map((chip, index) => {
            const content = (
              <span className="flex min-h-[68px] items-center justify-center gap-2.5 px-4">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 ${
                    chip.slug
                      ? "transition-colors group-hover:bg-indigo-100"
                      : ""
                  }`}
                >
                  <chip.icon className="h-4 w-4" aria-hidden />
                </span>
                <span
                  className={`whitespace-nowrap text-sm font-medium text-zinc-800 ${
                    chip.slug
                      ? "transition-colors group-hover:text-indigo-700"
                      : ""
                  }`}
                >
                  {chip.name}
                </span>
              </span>
            );
            const className = "block h-full";
            const linkClassName =
              `${className} group transition-colors hover:bg-indigo-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500`;

            return (
              <FadeIn
                key={chip.id}
                as="li"
                delay={index * 0.08}
                className="min-w-[148px] flex-1 border-r border-zinc-200 last:border-r-0 lg:min-w-0"
              >
                {chip.slug ? (
                  <Link
                    to={`/industries/${chip.slug}`}
                    className={linkClassName}
                    aria-label={`${chip.name}: ${chip.outcome}`}
                    title={chip.outcome}
                  >
                    {content}
                  </Link>
                ) : (
                  <div className={className} title={chip.outcome}>
                    {content}
                  </div>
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

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/marketing/FadeIn";
import { ListingPage } from "@/components/page";
import { getAllIndustries } from "@/content/industries";

const Industries = () => {
  const items = getAllIndustries();

  return (
    <ListingPage
      title="Industries"
      path="/industries"
      description="Sector expertise where operational AI compounds, across healthcare, financial services, and more."
      eyebrow="Industries"
      heading="Sector expertise where operational AI compounds"
      intro="We apply the same delivery discipline across verticals, grounded in the workflows, regulations, and systems that define each industry."
      introClassName="pb-8 md:pb-12"
      bodyClassName="pt-8 md:pt-12"
      cta={{
        title: "Building for your industry?",
        description:
          "Tell us about your operating constraints. We'll map a pragmatic AI path from pilot to production.",
        secondaryLabel: "Explore services",
        secondaryHref: "/services",
      }}
    >
      <ol className="divide-y divide-zinc-200 border-y border-zinc-200">
        {items.map((industry, index) => (
          <FadeIn
            key={industry.slug}
            as="li"
            delay={index * 0.08}
            y={32}
            className="group"
          >
            <Link
              to={`/industries/${industry.slug}`}
              className="grid gap-5 px-3 py-7 transition-colors hover:bg-indigo-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 sm:px-5 sm:py-9 md:grid-cols-12 md:items-center md:gap-8 md:py-12"
            >
              <span className="font-mono text-sm font-medium text-indigo-600 md:col-span-1 md:self-start md:pt-1">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div
                className={`md:col-span-5 ${
                  index % 2 === 0 ? "md:order-2" : "md:order-3"
                }`}
              >
                <h2 className="text-2xl font-semibold tracking-[-0.035em] text-zinc-900 transition-colors group-hover:text-indigo-700 md:text-3xl">
                  {industry.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
                  {industry.description}
                </p>
              </div>

              <div
                className={`md:col-span-5 ${
                  index % 2 === 0 ? "md:order-3" : "md:order-2"
                }`}
              >
                <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                  Key pain points
                </p>
                <ul className="grid gap-2">
                  {industry.painPoints.slice(0, 3).map((painPoint) => (
                    <li
                      key={painPoint}
                      className="flex items-start gap-2 text-sm leading-relaxed text-zinc-700"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                        aria-hidden="true"
                      />
                      {painPoint}
                    </li>
                  ))}
                </ul>
              </div>

              <ArrowRight
                className="h-5 w-5 text-indigo-600 transition-transform group-hover:translate-x-1 md:col-span-1 md:justify-self-end"
                aria-hidden="true"
              />
            </Link>
          </FadeIn>
        ))}
      </ol>
    </ListingPage>
  );
};

export default Industries;

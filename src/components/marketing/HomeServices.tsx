import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/marketing/SectionHeader";
import { primaryServiceAreas } from "@/content/services";

const HomeServices = () => (
  <section
    className="border-b border-zinc-200 bg-slate-50 py-[72px] text-zinc-900 lg:py-28"
    aria-label="Our solutions"
  >
    <div className="container mx-auto px-4">
      <SectionHeader
        className="mb-8 md:mb-10"
        tone="light"
        title="Our solutions"
        description="Explore practical ways Trizen can address business challenges with AI, automation, data, and software."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {primaryServiceAreas.slice(0, 6).map((area, index) => (
          <Link
            key={area.slug}
            to={`/services/${area.slug}`}
            className="group flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-indigo-200 hover:bg-indigo-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:p-6"
          >
            <span className="mb-4 font-mono text-xs font-medium text-indigo-600">
              Solution {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-lg font-semibold leading-snug tracking-tight text-zinc-900">
              {area.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {area.description}
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-zinc-700">
              {area.capabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                    aria-hidden="true"
                  />
                  {capability}
                </li>
              ))}
            </ul>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700">
              Learn more
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default HomeServices;

import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import CTABanner from "@/components/marketing/CTABanner";
import FadeIn from "@/components/marketing/FadeIn";
import PageMeta from "@/components/marketing/PageMeta";
import { PageHero } from "@/components/page";
import {
  getServicesForArea,
  type PrimaryServiceArea,
} from "@/content/services";

interface ServiceAreaDetailProps {
  area: PrimaryServiceArea;
}

const ServiceAreaDetail = ({ area }: ServiceAreaDetailProps) => {
  const services = getServicesForArea(area);

  return (
    <>
      <PageMeta
        title={area.title}
        path={`/services/${area.slug}`}
        description={area.description}
      />
      <PageHero
        back={{ to: "/services", label: "All services" }}
        eyebrow="Technology solutions"
        title={area.headline}
        description={area.description}
      />

      <section
        className="border-b border-zinc-200 bg-slate-50 py-[72px] lg:py-24"
        aria-labelledby="service-area-capabilities"
      >
        <div className="container mx-auto px-4">
          <FadeIn className="mb-8 max-w-3xl">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-indigo-600">
              {area.title}
            </p>
            <h2
              id="service-area-capabilities"
              className="text-2xl font-semibold tracking-[-0.035em] text-zinc-900 sm:text-3xl"
            >
              Capabilities built around your goals
            </h2>
          </FadeIn>
          <ul className="grid gap-4 md:grid-cols-3">
            {area.capabilities.map((capability, index) => (
              <FadeIn key={capability} as="li" delay={index * 0.06}>
                <div className="flex h-full min-h-32 items-start gap-3 rounded-xl border border-zinc-200 bg-white p-5">
                  <Check
                    className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600"
                    aria-hidden="true"
                  />
                  <span className="font-medium leading-relaxed text-zinc-800">
                    {capability}
                  </span>
                </div>
              </FadeIn>
            ))}
          </ul>
        </div>
      </section>

      {services.length > 0 ? (
        <section
          className="border-b border-zinc-200 bg-white py-[72px] lg:py-24"
          aria-labelledby="related-services-heading"
        >
          <div className="container mx-auto px-4">
            <FadeIn className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-indigo-600">
                Explore our expertise
              </p>
              <h2
                id="related-services-heading"
                className="text-2xl font-semibold tracking-[-0.035em] text-zinc-900 sm:text-3xl"
              >
                Services within {area.title}
              </h2>
            </FadeIn>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <FadeIn key={service.slug} as="li" delay={index * 0.04}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex h-full min-h-44 flex-col rounded-xl border border-zinc-200 bg-slate-50 p-5 transition-colors hover:border-indigo-200 hover:bg-indigo-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <span className="text-base font-semibold text-zinc-900 group-hover:text-indigo-700">
                      {service.title}
                    </span>
                    <span className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                      {service.description}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700">
                      Explore service
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </FadeIn>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CTABanner
        title="Let's plan the right next step"
        description={`Talk with Trizen about ${area.title.toLowerCase()} and a practical path from business need to delivery.`}
        primaryLabel="Discuss your project"
        secondaryLabel="Explore case studies"
        secondaryHref="/case-studies"
      />
    </>
  );
};

export default ServiceAreaDetail;

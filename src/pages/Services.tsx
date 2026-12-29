import { Link } from "react-router-dom";
import {
  Atom,
  BrainCircuit,
  ArrowRight,
  Blocks,
  Bot,
  Building2,
  ChartNoAxesCombined,
  CalendarDays,
  Cloud,
  ClipboardCheck,
  Code2,
  Glasses,
  Lightbulb,
  Network,
  ShieldCheck,
  Wifi,
  type LucideIcon,
  Workflow,
} from "lucide-react";
import CTABanner from "@/components/marketing/CTABanner";
import PageMeta from "@/components/marketing/PageMeta";
import FadeIn from "@/components/marketing/FadeIn";
import FaqList from "@/components/marketing/FaqList";
import { Button } from "@/components/ui/button";
import KeycapOrb, { type Keycap } from "@/components/ui/keycap-orb";
import { getServicesForArea, primaryServiceAreas } from "@/content/services";
import { engagementModels, servicesFaq } from "@/content/marketingExtras";
import { siteConfig } from "@/content/site";

const pageContentClass =
  "mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8";

const serviceAreaIcons: Record<string, LucideIcon> = {
  "ai-solutions": BrainCircuit,
  "custom-software-development": Code2,
  "business-process-automation": Workflow,
  "data-analytics-intelligence": ChartNoAxesCombined,
  "product-engineering": Bot,
  "technology-consulting": Lightbulb,
  "enterprise-solutions": Building2,
  cybersecurity: ShieldCheck,
  "blockchain-web3": Blocks,
  "ar-vr-immersive-technologies": Glasses,
  "iot-smart-technologies": Wifi,
  "digital-twin-technology": Network,
  "robotics-autonomous-systems": Bot,
  "cloud-devops": Cloud,
  "quality-assurance-testing": ClipboardCheck,
  "emerging-technologies": Atom,
};

const heroKeys: Keycap[] = [
  { icon: "star", finish: "cobalt", hotkey: "a" },
  { icon: "code", finish: "ink" },
  { icon: "braces", finish: "ash" },
  { icon: "layers", finish: "glass" },
  { icon: "cube", finish: "cobalt" },
  { icon: "bolt", finish: "lime" },
  { icon: "shield", finish: "ink" },
  { icon: "layers", finish: "glass" },
  { icon: "gear", finish: "ash" },
  { label: "AI", finish: "cobalt", hotkey: "i" },
  { icon: "check", finish: "lime" },
  { icon: "cursor", finish: "ink" },
  { icon: "search", finish: "ash" },
  { icon: "cube", finish: "glass" },
  { icon: "terminal", finish: "ink" },
  { label: "TZN", finish: "cobalt" },
];

const Services = () => {
  const firstAdditionalSection = primaryServiceAreas.length + 1;

  return (
    <>
      <PageMeta
        title="Technology Services | AI, Software & Automation"
        path="/services"
        description="Explore Trizen Ventures services across AI, software, automation, data, enterprise platforms, cybersecurity, cloud, quality engineering, and emerging technology research."
      />

      <section
        className="relative isolate overflow-hidden border-b border-zinc-200 bg-slate-50 pt-10 sm:pt-12 md:pt-16"
        aria-labelledby="services-heading"
      >
        <div className={`${pageContentClass} pt-6 pb-0 sm:pt-8 sm:pb-0 lg:pt-10 lg:pb-0`}>
          <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            <FadeIn delay={0.08} className="relative min-h-[300px] overflow-hidden lg:min-h-[460px]">
              <KeycapOrb
                keys={heroKeys}
                rings={9}
                scale={0.68}
                speed={0.55}
                autoRotate
                reflection
                ripple
                height="clamp(300px, 36vw, 460px)"
                background="transparent"
                glow="#6366f1"
                palette={{
                  ink: { cap: "#111827", legend: "#e0e7ff" },
                  ash: { cap: "#dbe4f0", legend: "#312e81" },
                  cobalt: { cap: "#4f46e5", legend: "#ffffff" },
                  lime: { cap: "#c7d2fe", legend: "#312e81" },
                  glass: { cap: "#eef2ff", legend: "#4338ca" },
                }}
                className="h-[300px] lg:h-[460px]"
                aria-label="Interactive sphere of technology and AI keycaps"
              />
            </FadeIn>
            <FadeIn className="relative z-10 text-left" y={12}>
              <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-600 sm:text-xs">
                <span className="mr-3 text-zinc-400">[00]</span>
                Technology services
              </p>
              <h1
                id="services-heading"
                className="mb-5 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-zinc-900 sm:text-5xl lg:text-6xl"
              >
                Technology built around{" "}
                <span className="text-gradient-brand">business outcomes.</span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                One partner for AI-led digital transformation, custom software,
                automation, data, and product engineering.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="btn-book min-h-12 rounded-lg px-5 text-base">
                  <a href={siteConfig.consultationHref} target="_blank" rel="noopener noreferrer">
                    Book a Consultation
                    <CalendarDays className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="min-h-12 rounded-lg border-zinc-300 bg-white px-5 text-base text-zinc-800 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <a href="#service-pillars">Explore services</a>
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section
        id="service-pillars"
        className="border-b border-zinc-200 bg-white py-[72px] lg:py-[104px]"
        aria-labelledby="service-pillars-heading"
      >
        <div className={pageContentClass}>
          <FadeIn className="mb-8 max-w-3xl md:mb-10">
            <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-600 sm:text-xs">
              Our service pillars
            </p>
            <h2
              id="service-pillars-heading"
              className="mb-3 text-3xl font-semibold tracking-[-0.035em] text-zinc-900 md:text-4xl"
            >
              {primaryServiceAreas.length} service areas to move your business forward
            </h2>
            <p className="text-base leading-relaxed text-zinc-600 md:text-lg">
              From technology decisions to working products, explore the
              capabilities behind each of our service areas.
            </p>
          </FadeIn>

          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {primaryServiceAreas.map((area, index) => {
              const Icon = serviceAreaIcons[area.slug] ?? Lightbulb;
              return (
                <FadeIn
                  key={area.slug}
                  as="li"
                  delay={index * 0.04}
                  className="h-full"
                >
                  <Link
                    to={`/services/${area.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-slate-50 p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:p-6"
                  >
                    <span className="mb-5 flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-indigo-700">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon
                        className="h-5 w-5 text-indigo-600"
                        aria-hidden="true"
                      />
                    </span>
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-zinc-900 transition-colors group-hover:text-indigo-700">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {area.description}
                    </p>
                    <ul className="mt-4 grid gap-2 text-sm text-zinc-700">
                      {area.capabilities.map((capability) => (
                        <li
                          key={capability}
                          className="flex items-start gap-2"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                            aria-hidden="true"
                          />
                          {capability}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-indigo-700">
                      Explore this service
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </FadeIn>
              );
            })}
          </ul>
        </div>
      </section>

      <div id="service-areas">
        {primaryServiceAreas.map((area, index) => {
          const services = getServicesForArea(area);

          return (
            <section
              key={area.slug}
              className={`relative overflow-hidden border-b border-zinc-200 py-[72px] lg:py-[120px] ${
                index % 2 === 0 ? "bg-slate-50" : "bg-white"
              }`}
              aria-labelledby={`service-area-${area.slug}`}
            >
              <div className={`${pageContentClass} relative grid gap-8 lg:grid-cols-12 lg:gap-12`}>
                <FadeIn className="max-w-[34rem] lg:col-span-5" y={12}>
                  <p className="mb-4 font-mono text-[11px] font-medium tracking-[0.04em] text-zinc-500 sm:text-xs">
                    <span className="mr-3 text-zinc-400">
                      [{String(index + 1).padStart(2, "0")}]
                    </span>
                    <span className="text-zinc-700">{area.title}</span>
                    <span className="mx-1.5 text-zinc-400">·</span>
                    {services.length} services
                  </p>
                  <h2
                    id={`service-area-${area.slug}`}
                    className="mb-4 max-w-[14ch] text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-zinc-950 sm:text-4xl"
                  >
                    {area.headline}
                  </h2>
                  <p className="max-w-[54ch] text-base leading-relaxed text-zinc-600">
                    {area.description}
                  </p>
                </FadeIn>

                <ul
                  className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 ${
                    services.length === 1 ? "max-w-2xl" : ""
                  }`}
                >
                  {services.map((service, serviceIndex) => {
                    return (
                      <li key={service.slug} className="h-full">
                        <Link
                          to={`/services/${service.slug}`}
                          className="group flex h-full flex-col py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                        >
                          <span className="text-base font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-indigo-700 group-hover:underline group-hover:underline-offset-4">
                            {String(serviceIndex + 1).padStart(2, "0")}.{" "}
                            {service.title}
                          </span>
                          <span className="mt-1.5 block text-sm leading-relaxed text-zinc-600">
                            {service.description}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          );
        })}
      </div>

      <section
        className="relative overflow-hidden border-b border-zinc-200 bg-slate-50 py-[72px] lg:py-[120px]"
        aria-labelledby="engagement-heading"
      >
        <div className={`${pageContentClass} relative`}>
          <FadeIn className="mb-8 max-w-2xl md:mb-10">
            <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-600">
              <span className="mr-3 text-zinc-400">
                [{String(firstAdditionalSection).padStart(2, "0")}]
              </span>
              How we engage
            </p>
            <h2
              id="engagement-heading"
              className="mb-3 text-3xl font-semibold tracking-[-0.035em] text-zinc-900 md:text-4xl"
            >
              Flexible engagement models
            </h2>
            <p className="text-base leading-relaxed text-zinc-600 md:text-lg">
              Choose a focused project, ongoing partnership, or team that works
              alongside yours.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {engagementModels.map((model, index) => (
              <FadeIn key={model.id} delay={index * 0.04} y={12} className="h-full">
                <article className="h-full min-h-52 rounded-xl border border-zinc-200 border-t-2 border-t-indigo-600 bg-white p-5 shadow-sm md:p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <p className="font-mono text-xs font-medium tracking-[0.14em] text-indigo-700">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <model.icon className="h-5 w-5 text-indigo-600" aria-hidden />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold tracking-[-0.02em] text-zinc-900">
                    {model.title}
                  </h3>
                  <p className="text-base leading-relaxed text-zinc-600">
                    {model.description}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-6">
            <Link
              to="/products"
              className="group inline-flex min-h-11 items-center text-base font-semibold text-indigo-700 hover:text-indigo-800"
            >
              Explore Trizen products for a faster starting point
              <ArrowRight
                className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </FadeIn>
        </div>
      </section>

      <section
        className="relative overflow-hidden border-b border-zinc-200 bg-white py-[72px] lg:py-[120px]"
        aria-label="Services frequently asked questions"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <FaqList
            items={servicesFaq}
            eyebrow={`[${String(firstAdditionalSection + 1).padStart(2, "0")}] · FAQ`}
            title="Services, AI & search—answered"
          />
        </div>
      </section>

      <CTABanner
        eyebrow={`[${String(firstAdditionalSection + 2).padStart(2, "0")}] · Work with us`}
        title="Ready to put AI to work?"
        description="Bring us the business problem. We’ll help you find the right mix of data, AI, software, and expertise to move it forward."
        secondaryLabel="Explore Trizen products"
        secondaryHref="/products"
      />
    </>
  );
};

export default Services;

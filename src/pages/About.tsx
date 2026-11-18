import { Link } from "react-router-dom";
import {
  CircleGauge,
  ShieldCheck,
  Rocket,
  Handshake,
  ArrowRight,
  Target,
  Eye,
} from "lucide-react";
import CTABanner from "@/components/marketing/CTABanner";
import PageMeta from "@/components/marketing/PageMeta";
import FadeIn from "@/components/marketing/FadeIn";
import ProcessSteps from "@/components/marketing/ProcessSteps";
import { BookButton } from "@/components/page";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";
import { aboutEngagementSteps } from "@/content/marketingExtras";
import { getAllIndustries } from "@/content/industries";

const values = [
  {
    icon: CircleGauge,
    title: "Outcome ownership",
    description:
      "We measure success by operating metrics like cycle time, cost-to-serve, and quality, not by demos shipped.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise discipline",
    description:
      "Security, compliance, and auditability are first-class constraints from discovery through production.",
  },
  {
    icon: Rocket,
    title: "Accelerated delivery",
    description:
      "Proprietary products like TrizenHR and TrizenDialog compress delivery without sacrificing production readiness.",
  },
  {
    icon: Handshake,
    title: "Partnership model",
    description:
      "We embed with your business and technology leaders, transferring capability rather than creating vendor lock-in.",
  },
];

const About = () => {
  return (
    <>
      <PageMeta
        title="About"
        path="/about"
        description={`${siteConfig.name} is a technology solutions and AI-led digital transformation partner for startups, SMEs, and established businesses.`}
      />
      <section
        className="border-b border-zinc-200 bg-white pt-28 pb-10 sm:pt-32 md:pt-36 md:pb-14"
        aria-labelledby="what-is-trizen-question"
      >
        <div className="container mx-auto max-w-6xl px-4">
          <dl>
            <FadeIn className="grid gap-6 md:grid-cols-2 md:items-start md:gap-16">
              <dt>
                <h2
                  id="what-is-trizen-question"
                  className="font-serif text-4xl font-normal leading-tight tracking-normal text-zinc-900 md:text-5xl"
                >
                  What is Trizen?
                </h2>
              </dt>
              <dd className="text-base leading-relaxed text-zinc-800 md:text-lg">
                <p>
                  Trizen is a technology partner for startups, SMEs, and
                  established businesses, focused on technology solutions and
                  AI-led digital transformation. Our services span AI &amp;
                  intelligent solutions, custom software development, business
                  process automation, data analytics &amp; intelligence,
                  product engineering, and technology consulting.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <BookButton className="pl-6 pr-2" />
                  <Button asChild variant="outline" size="lg">
                    <Link to="/case-studies">View case studies</Link>
                  </Button>
                </div>
              </dd>
            </FadeIn>
          </dl>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50 py-10 md:py-14">
        <div className="container mx-auto max-w-6xl px-4">
          <FadeIn className="mb-7 max-w-4xl">
            <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
              Purpose &amp; principles
            </p>
            <h2 className="mb-3 text-2xl font-semibold tracking-[-0.03em] text-zinc-900 md:text-3xl">
              What we stand for
            </h2>
            <p className="text-base leading-relaxed text-zinc-600 md:text-lg">
              Businesses do not need more AI tooling. They need an operating partner who can
              prioritize the right bets, ship securely, and leave teams with systems they can own.
            </p>
          </FadeIn>

          <div className="grid gap-4 md:grid-cols-2">
            <FadeIn className="card-sheen glass-panel-light rounded-2xl p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                <Target className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                Mission
              </p>
              <p className="text-base font-medium leading-relaxed text-zinc-900 md:text-lg">
                {siteConfig.mission}
              </p>
            </FadeIn>
            <FadeIn delay={0.06} className="card-sheen glass-panel-light rounded-2xl p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                <Eye className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                Vision
              </p>
              <p className="text-base font-medium leading-relaxed text-zinc-900 md:text-lg">
                {siteConfig.vision}
              </p>
            </FadeIn>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {values.map((value, index) => (
              <FadeIn
                key={value.title}
                delay={index * 0.06}
                className="card-sheen glass-panel-light card-lift-light rounded-2xl p-6 md:p-7"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                    <value.icon className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-zinc-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{value.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white py-10 md:py-14">
        <div className="container mx-auto max-w-6xl px-4">
          <ProcessSteps
            steps={aboutEngagementSteps}
            eyebrow="Our approach"
            title="How we engage"
            description="Outcome framing first, governed build second, ownership transfer always."
          />

          <FadeIn className="mt-6 border-t border-zinc-200 pt-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              Explore Trizen
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { label: "Services", href: "/services" },
                { label: "Products", href: "/products" },
                { label: "Case studies", href: "/case-studies" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-5 py-4 text-sm font-medium text-zinc-900 transition-colors hover:border-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 text-indigo-600 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <p className="shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                Industries
              </p>
              <ul className="flex flex-wrap gap-2">
                {getAllIndustries().map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      to={`/industries/${industry.slug}`}
                      className="inline-flex rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:border-indigo-200 hover:text-indigo-700"
                    >
                      {industry.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTABanner
        description="Talk to our team about your AI roadmap, operating constraints, and where we can accelerate outcomes."
        secondaryLabel="Explore services"
        secondaryHref="/services"
      />
    </>
  );
};

export default About;

import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Compass,
  Users,
  Wrench,
} from "lucide-react";
import FadeIn from "@/components/marketing/FadeIn";
import SectionHeader from "@/components/marketing/SectionHeader";

const reasons = [
  {
    icon: Wrench,
    tag: "Real-world focus",
    title: "Practical expertise",
    description:
      "AI, automation, data intelligence, and custom software focused on real business needs.",
    highlight: "Proven enterprise technologies",
  },
  {
    icon: Compass,
    tag: "Outcome-driven",
    title: "A clear delivery approach",
    description:
      "Move from understanding the problem to a workable plan, implementation, and measurable outcomes.",
    highlight: "Milestone-based execution",
  },
  {
    icon: Users,
    tag: "True partnership",
    title: "Built with your team",
    description:
      "Solutions are shaped around your people, processes, and existing systems.",
    highlight: "Collaborative knowledge transfer",
  },
  {
    icon: BadgeCheck,
    tag: "Verifiable results",
    title: "Credibility you can explore",
    description:
      "Review selected projects, products, and outcome claims with their sources and context.",
    highlight: "Documented outcomes & context",
  },
] as const;

const WhyTrizen = () => (
  <section
    className="border-b border-zinc-200 bg-white py-14 text-zinc-900 sm:py-16 lg:py-20"
    aria-labelledby="why-trizen-title"
  >
    <div className="container mx-auto px-4">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12">
        <FadeIn>
          <div className="max-w-xl">
            <SectionHeader
              eyebrow="WHY WORK WITH US"
              title="Why Trizen"
              titleId="why-trizen-title"
              description="We bring the expertise, people, and delivery discipline to turn technology plans into useful work."
              className="max-w-md"
            />
            <Link
              to="/about"
              className="group mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-indigo-700 transition-colors hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              <span>Learn about Trizen</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeIn>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200">
          <div className="grid gap-px sm:grid-cols-2">
            {reasons.map(
              ({ icon: Icon, tag, title, description, highlight }, index) => (
                <FadeIn key={title} delay={index * 0.05} className="h-full">
                  <article className="group flex h-full min-h-[205px] flex-col bg-white p-5 transition-colors hover:bg-indigo-50/40 sm:p-6">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 transition-colors group-hover:bg-indigo-100">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-medium text-zinc-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-indigo-700">
                      {tag}
                    </p>
                    <h3 className="text-base font-semibold leading-snug tracking-tight text-zinc-900 sm:text-[17px]">
                      {title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">
                      {description}
                    </p>
                    <p className="mt-auto pt-4 text-xs font-medium text-zinc-500">
                      {highlight}
                    </p>
                  </article>
                </FadeIn>
              )
            )}
          </div>
        </div>
      </div>

      <FadeIn className="mt-6">
        <div className="flex items-center gap-2.5 border-t border-zinc-200 pt-4 text-sm text-zinc-600">
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
          <p>
            Production-focused delivery, transparent scope, and no vendor
            lock-in.
          </p>
        </div>
      </FadeIn>
    </div>
  </section>
);

export default WhyTrizen;

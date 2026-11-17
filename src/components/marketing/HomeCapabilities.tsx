import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
  Workflow,
} from "lucide-react";
import FadeIn from "@/components/marketing/FadeIn";

const capabilities = [
  {
    id: "ai-solutions",
    label: "AI solutions",
    blurb:
      "Apply AI to customer and operational workflows with practical solutions built around measurable outcomes.",
    icon: BrainCircuit,
  },
  {
    id: "custom-software",
    label: "Custom software",
    blurb:
      "Build fit-for-purpose applications and integrations for the gaps off-the-shelf tools leave behind.",
    icon: Code2,
  },
  {
    id: "automation",
    label: "Automation",
    blurb:
      "Reduce repetitive work by connecting workflows, systems, and handoffs across teams.",
    icon: Workflow,
  },
  {
    id: "data-intelligence",
    label: "Data intelligence",
    blurb:
      "Turn business data into trusted reporting, useful insights, and better-informed decisions.",
    icon: ChartNoAxesCombined,
  },
] as const;

const HomeCapabilities = () => (
  <section
    className="border-b border-zinc-200 bg-slate-50 py-14 text-zinc-900 lg:py-20"
    aria-label="What we do"
  >
    <div className="container mx-auto px-4">
      <FadeIn className="mb-7 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="max-w-lg text-[28px] font-semibold leading-tight tracking-[-0.035em] text-zinc-900 sm:text-[34px]">
            What we do
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
            AI solutions, custom software, automation, and data intelligence—combined to solve
            practical business challenges.
          </p>
        </div>
        <Link
          to="/services"
          className="group inline-flex min-h-10 shrink-0 items-center gap-2 text-sm font-semibold text-indigo-700 transition-colors hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Explore all services
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </FadeIn>

      <div className="grid overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 gap-px sm:grid-cols-2 xl:grid-cols-4">
        {capabilities.map((capability, index) => {
          const Icon = capability.icon;

          return (
            <FadeIn key={capability.id} delay={index * 0.05} className="h-full">
              <Link
                to="/services#service-areas"
                className="group flex h-full min-h-[170px] flex-col bg-white p-4 transition-colors hover:bg-indigo-50/50 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 sm:min-h-[185px] sm:p-5"
              >
                <span className="mb-4 flex w-full items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 transition-colors group-hover:bg-indigo-100">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-medium text-zinc-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="text-base font-semibold leading-snug text-zinc-900 sm:text-[17px]">
                  {capability.label}
                </span>
                <span className="mt-1.5 text-[13px] leading-relaxed text-zinc-600">
                  {capability.blurb}
                </span>
              </Link>
            </FadeIn>
          );
        })}
      </div>
    </div>
  </section>
);

export default HomeCapabilities;

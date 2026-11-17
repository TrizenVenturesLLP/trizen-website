import { BrainCircuit, Cloud, Code2, Database, Workflow } from "lucide-react";
import FadeIn from "@/components/marketing/FadeIn";
import SectionHeader from "@/components/marketing/SectionHeader";
import { techStackCategories } from "@/content/techStack";

const categoryIcons = [
  BrainCircuit,
  Database,
  Workflow,
  Cloud,
  Code2,
] as const;

const TechStack = () => {
  return (
    <section
      className="relative overflow-hidden border-b border-zinc-200 bg-white py-14 text-zinc-900 lg:py-20"
      aria-label="Technology stack"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.08),_transparent_68%)]"
        aria-hidden
      />
      <div className="container relative mx-auto px-4">
        <FadeIn className="mb-8">
          <SectionHeader
            tone="light"
            eyebrow="Technology foundations"
            title="Architecture built around the solution"
            description="We design each solution around the models, data, systems, and delivery environment your business needs."
            className="max-w-4xl"
          />
        </FadeIn>

        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {techStackCategories.map((category, index) => {
            const Icon = categoryIcons[index];

            return (
              <FadeIn key={category.id} delay={index * 0.08}>
                <article className="flex flex-col rounded-xl border border-zinc-200 bg-slate-50 p-4 sm:p-5">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-sm font-medium tracking-[0.12em] text-indigo-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                    {category.title}
                  </h3>
                  <p className="mb-4 text-sm leading-[1.5] text-zinc-600">
                    {category.description}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;

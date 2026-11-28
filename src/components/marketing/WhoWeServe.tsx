import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import FadeIn from "@/components/marketing/FadeIn";
import SectionHeader from "@/components/marketing/SectionHeader";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

const audiences = [
  {
    id: "startups",
    label: "Startups",
    heading: "Build and test ideas without adding operational overhead",
    description:
      "Move from early-stage workflows to practical products and automation that help your team focus on growth.",
    priorities: [
      "Validate a practical solution",
      "Automate repetitive tasks",
      "Scale workflows as the business grows",
    ],
  },
  {
    id: "smes",
    label: "SMEs",
    heading: "Create more capacity as your business grows",
    description:
      "Streamline manual processes and connect the tools your teams rely on with a practical, right-sized delivery plan.",
    priorities: [
      "Automate repetitive workflows",
      "Build tools around your operating needs",
      "Roll out improvements at a manageable pace",
    ],
  },
  {
    id: "established-businesses",
    label: "Established Businesses",
    heading: "Connect technology to complex business operations",
    description:
      "Bring AI, data, and automation into established workflows while keeping teams, systems, and business goals aligned.",
    priorities: [
      "Integrate with existing business systems",
      "Design governed, auditable AI workflows",
      "Measure outcomes across teams",
    ],
  },
] as const;

const WhoWeServe = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % audiences.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + audiences.length) % audiences.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = audiences.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      className="border-b border-zinc-200 bg-white py-[72px] text-zinc-900 lg:py-28"
      aria-label="Who we serve"
    >
      <div className="container mx-auto px-4">
        <FadeIn className="mb-8 text-left md:mb-10">
          <SectionHeader
            title="Who we serve"
            description="We work with startups, SMEs, and established businesses to solve practical operating challenges."
            className="max-w-4xl"
          />
        </FadeIn>

        <div
          className="mb-6 flex justify-start overflow-x-auto"
          role="tablist"
          aria-label="Choose your business size"
        >
          {audiences.map((item, index) => {
            const selected = index === activeIndex;

            return (
              <button
                key={item.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`who-we-serve-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`who-we-serve-panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "relative min-h-11 shrink-0 border-b-2 px-4 text-sm font-medium transition-colors touch-manipulation sm:px-5",
                  selected
                    ? "border-indigo-600 text-zinc-900"
                    : "border-transparent text-zinc-500 hover:text-zinc-900"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {audiences.map((item, index) => {
          const selected = index === activeIndex;

          return (
            <div
              key={item.id}
              id={`who-we-serve-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`who-we-serve-tab-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={cn(
                "overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm md:grid-cols-2",
                selected ? "grid" : "hidden"
              )}
            >
              {item.id === "startups" ||
              item.id === "smes" ||
              item.id === "established-businesses" ? (
                <>
                  <div className="relative aspect-[3/2] overflow-hidden bg-slate-50 md:aspect-auto">
                    <img
                      src={
                        item.id === "startups"
                          ? "/startup-team.png"
                          : item.id === "smes"
                            ? "/sme-business.png"
                            : "/established-business.png"
                      }
                      alt={
                        item.id === "startups"
                          ? "A startup team collaborating around a laptop"
                          : item.id === "smes"
                            ? "A small business owner working at a laptop"
                            : "An established business owner standing in front of business growth graphics"
                      }
                      width={1152}
                      height={768}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-contain p-4 sm:p-6"
                    />
                  </div>
                  <div className="flex flex-col p-5 sm:p-8">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-indigo-700">
                      {item.label}
                    </p>
                    <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-3xl">
                      {item.heading}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-zinc-600">
                      {item.description}
                    </p>
                    <div className="mt-6">
                      <p className="mb-4 text-sm font-semibold text-zinc-900">
                        Typical priorities
                      </p>
                      <ul className="space-y-3">
                        {item.priorities.map((priority) => (
                          <li
                            key={priority}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                              aria-hidden
                            />
                            {priority}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a
                      href={siteConfig.consultationHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-auto inline-flex min-h-10 items-center gap-2 self-start border-b border-indigo-200 pb-1 pt-6 text-sm font-semibold text-indigo-700 transition-colors hover:border-indigo-600 hover:text-indigo-800"
                    >
                      Discuss your project
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-col p-5 sm:p-8">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-indigo-700">
                      {item.label}
                    </p>
                    <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-3xl">
                      {item.heading}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-zinc-600">
                      {item.description}
                    </p>
                    <a
                      href={siteConfig.consultationHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-auto inline-flex min-h-10 items-center gap-2 self-start border-b border-indigo-200 pb-1 pt-6 text-sm font-semibold text-indigo-700 transition-colors hover:border-indigo-600 hover:text-indigo-800"
                    >
                      Discuss your project
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                  <div className="border-t border-zinc-200 bg-slate-50 p-5 sm:p-8 md:border-l md:border-t-0">
                    <p className="mb-4 text-sm font-semibold text-zinc-900">
                      Typical priorities
                    </p>
                    <ul className="space-y-3">
                      {item.priorities.map((priority) => (
                        <li
                          key={priority}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                            aria-hidden
                          />
                          {priority}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhoWeServe;

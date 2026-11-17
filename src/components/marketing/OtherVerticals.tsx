import {
  ArrowUpRight,
  Megaphone,
} from "lucide-react";
import FadeIn from "@/components/marketing/FadeIn";
import SectionHeader from "@/components/marketing/SectionHeader";
import OptimizedImage from "@/components/ui/OptimizedImage";

const verticals = [
  {
    name: "Trizen Marketing",
    category: "Brand & growth",
    description:
      "A dedicated marketing vertical supporting brands with their growth.",
    status: "Coming soon",
  },
  {
    name: "Trizen Technologies",
    category: "Academic support",
    description:
      "Academic projects, workshops, training, and research support through Trizen Academy.",
    image: "/verticals/trizen-academy.png",
    imageAlt:
      "Trizen Technologies website featuring academic projects, workshops, and training",
    href: "https://academy.trizenventures.com/",
    action: "Visit Academy",
  },
  {
    name: "Trizen Community",
    category: "Events & founders",
    description:
      "Join monthly meetups for founders, operators, and aspiring entrepreneurs.",
    image: "/verticals/trizen-community.png",
    imageAlt: "Trizen Community homepage featuring events in Hyderabad",
    href: "https://community.trizenventures.com/",
    action: "Explore the network",
  },
] as const;

const cardBaseClassName =
  "flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white";
const linkedCardClassName =
  "group transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_20px_48px_-28px_rgba(49,46,129,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-4";

const OtherVerticals = () => (
  <section
    className="border-b border-zinc-200 bg-slate-50 py-[72px] text-zinc-900 lg:py-28"
    aria-label="Supporting verticals"
  >
    <div className="container mx-auto px-4">
      <FadeIn className="mb-8 max-w-4xl md:mb-10">
        <SectionHeader
          title="Supporting verticals"
          description="Explore the initiatives that extend Trizen beyond technology services."
          className="max-w-4xl"
        />
      </FadeIn>

      <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
        {verticals.map((vertical, index) => {
          const content = (
            <>
              <div className="relative aspect-[2.2/1] overflow-hidden bg-indigo-950">
                {"image" in vertical ? (
                  <OptimizedImage
                    src={vertical.image}
                    alt={vertical.imageAlt}
                    width={1365}
                    height={610}
                    className="block h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="relative flex h-full items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-800 to-violet-700">
                    <span
                      aria-hidden="true"
                      className="absolute -right-12 -top-24 h-64 w-64 rounded-full border border-white/15"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -right-5 -top-16 h-48 w-48 rounded-full border border-white/10"
                    />
                    <span className="relative flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-6 py-5 text-white shadow-xl backdrop-blur-sm">
                      <Megaphone className="h-8 w-8" aria-hidden="true" />
                      <span className="flex flex-col">
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-100">
                          Trizen
                        </span>
                        <span className="text-lg font-semibold tracking-wide">
                          Marketing
                        </span>
                      </span>
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <span className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-700">
                  {vertical.category}
                </span>
                <h3 className="text-xl font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-indigo-700">
                  {vertical.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {vertical.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-indigo-700">
                  {"action" in vertical ? (
                    <>
                      {vertical.action}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <span className="text-zinc-500">
                      {vertical.status}
                      <span
                        aria-hidden="true"
                        className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-zinc-400"
                      />
                    </span>
                  )}
                </span>
              </div>
            </>
          );

          return (
            <FadeIn key={vertical.name} delay={index * 0.06} className="h-full">
              {"href" in vertical ? (
                <a
                  href={vertical.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${cardBaseClassName} ${linkedCardClassName}`}
                >
                  {content}
                </a>
              ) : (
                <article className={cardBaseClassName}>
                  {content}
                </article>
              )}
            </FadeIn>
          );
        })}
      </div>
    </div>
  </section>
);

export default OtherVerticals;

import {
  ArrowUpRight,
} from "lucide-react";
import FadeIn from "@/components/marketing/FadeIn";
import SectionHeader from "@/components/marketing/SectionHeader";
import CardMedia from "@/components/marketing/CardMedia";
import { cardVariants } from "@/lib/variants";
import { cn } from "@/lib/utils";

const verticals = [
  {
    name: "Trizen Marketing",
    category: "Brand & growth",
    description:
      "Marketing, advertising and media solutions that help brands strengthen their presence, reach the right audiences and grow.",
    image: "/verticals/trizen-marketing.png",
    imageAlt:
      "Trizen Marketing hero featuring brand visibility, integrated campaigns, and a city advertising experience",
    href: "https://marketing.trizenventures.com/",
    action: "Visit website",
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

const linkedCardClassName =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-4";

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

      <div className="grid items-stretch gap-5 md:grid-cols-2 lg:mx-auto lg:max-w-[1080px] lg:grid-cols-3 lg:gap-4">
        {verticals.map((vertical, index) => {
          const content = (
            <>
              {"image" in vertical ? (
                <CardMedia
                  theme="light"
                  image={vertical.image}
                  imageAlt={vertical.imageAlt}
                  imagePosition="center"
                  imageFit="contain"
                  className="w-full aspect-[16/9] min-h-[135px] rounded-none border-0 bg-zinc-100"
                />
              ) : null}
              <div className="flex flex-1 flex-col bg-white p-4">
                <div className="mb-2">
                  <span className="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-indigo-700">
                    {vertical.category}
                  </span>
                </div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug tracking-[-0.03em] text-zinc-900">
                  {vertical.name}
                </h3>
                <p className="mb-3 line-clamp-3 flex-grow text-xs leading-relaxed text-zinc-600 sm:text-sm">
                  {vertical.description}
                </p>
                <span className="mt-auto inline-flex items-center border-t border-zinc-100 pt-3 text-xs font-semibold text-zinc-700 sm:text-sm">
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
                  className={cn(
                    cardVariants({ layout: "product" }),
                    "h-full shadow-sm transition-shadow hover:shadow-lg hover:shadow-indigo-500/10",
                    linkedCardClassName
                  )}
                >
                  {content}
                </a>
              ) : (
                <article
                  className={cn(
                    cardVariants({ layout: "product" }),
                    "h-full shadow-sm"
                  )}
                >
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

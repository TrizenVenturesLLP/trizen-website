import { Link } from "react-router-dom";
import {
  BrainCircuit,
  CalendarDays,
  ChartNoAxesCombined,
  Code2,
  Search,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeIn from "@/components/marketing/FadeIn";
import { WavyBackground } from "@/components/ui/wavy-background";
import { siteConfig } from "@/content/site";

const heroFeatures = [
  { icon: BrainCircuit, label: "AI solutions" },
  { icon: Code2, label: "Custom software" },
  { icon: Workflow, label: "Workflow automation" },
  { icon: ChartNoAxesCombined, label: "Data intelligence" },
] as const;

/** Highlight AI wherever it appears in the headline. */
function HeadlineWithAccent({ text }: { text: string }) {
  const accentIndex = text.toLowerCase().indexOf("ai");
  if (accentIndex === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, accentIndex)}
      <span className="text-gradient-brand">{text.slice(accentIndex, accentIndex + 2)}</span>
      {text.slice(accentIndex + 2)}
    </>
  );
}

/** Brand, value proposition, and primary actions. */
const Hero = () => {
  return (
    <section
      className="relative isolate min-h-screen overflow-hidden border-b border-zinc-200 bg-white pt-[72px]"
      aria-labelledby="hero-heading"
    >
      <WavyBackground
        colors={["#4f46e5"]}
        backgroundFill="transparent"
        blur={0}
        waveWidth={2.2}
        waveOpacity={0.2}
        speed="slow"
        containerClassName="pointer-events-none absolute inset-0 z-0 h-full"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_42%,rgba(99,102,241,0.07),transparent_52%)]"
        aria-hidden="true"
      />
      <div className="container relative z-10 mx-auto flex min-h-[calc(100svh-72px)] items-center px-4 py-14 sm:py-16 lg:py-20">
        <FadeIn className="mx-auto w-full max-w-4xl text-center" y={16}>
          <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-700 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" aria-hidden="true" />
            Trizen in an AI-powered world
          </p>
          <h1
            id="hero-heading"
            className="mx-auto max-w-[18ch] text-[32px] font-semibold leading-[1.08] tracking-[-0.045em] text-zinc-950 sm:text-[42px] lg:text-[clamp(48px,4vw,54px)]"
          >
            <HeadlineWithAccent text={siteConfig.heroHeadline} />
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.7] text-zinc-600 sm:text-base">
            {siteConfig.heroSupporting}
          </p>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Button
                asChild
                size="lg"
                className="btn-book min-h-12 w-full rounded-lg px-5 text-sm font-semibold shadow-md shadow-indigo-600/15 transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <a href={siteConfig.consultationHref} target="_blank" rel="noopener noreferrer" className="gap-2.5">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Consultation</span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-h-12 w-full rounded-lg border-zinc-300 bg-white/90 px-5 text-sm font-semibold text-zinc-800 transition-transform hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 sm:w-auto"
              >
                <Link to="/case-studies" className="gap-2.5">
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Our Work</span>
                </Link>
              </Button>
            </div>
          <ul
            className="mx-auto mt-9 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-3"
            aria-label="What we deliver"
          >
            {heroFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <li
                  key={feature.label}
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600"
                >
                  <Icon className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                  {feature.label}
                </li>
              );
            })}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
};

export default Hero;

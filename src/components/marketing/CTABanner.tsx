import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FadeIn from "@/components/marketing/FadeIn";
import ShootingStars from "@/components/animata/background/shooting-stars";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/content/site";
import { ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";

interface CTABannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  socialProof?: string;
  className?: string;
}

const isExternal = (href: string) => /^https?:\/\//i.test(href);

const CTABanner = ({
  eyebrow,
  title = "Ready to put AI to work?",
  description =
    "Partner with Trizen to deliver measurable business outcomes through AI, automation, and intelligent systems.",
  primaryLabel = "Book a Consultation",
  primaryHref = siteConfig.consultationHref,
  secondaryLabel,
  secondaryHref,
  socialProof,
  className,
}: CTABannerProps) => {
  const isBookCta = /book/i.test(primaryLabel);

  const primaryInner = (
    <>
      {primaryLabel}
      {isBookCta ? (
        <CalendarDays className="h-4 w-4" aria-hidden="true" />
      ) : (
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      )}
    </>
  );
  const secondaryIcon =
    secondaryLabel && secondaryHref ? (
      /book|consultation/i.test(secondaryLabel) ? (
        <CalendarDays className="h-4 w-4" aria-hidden="true" />
      ) : isExternal(secondaryHref) ? (
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      ) : (
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      )
    ) : null;

  return (
    <section className={cn("relative overflow-hidden section-mesh py-[72px] lg:py-28", className)}>
      <div className="mobile-orb left-1/4 top-0 h-48 w-48 bg-indigo-500/25 md:hidden" aria-hidden />
      <div className="mx-auto w-full max-w-[1320px] px-4">
        <FadeIn y={12}>
          <ShootingStars className="rounded-2xl border border-indigo-200/20 shadow-sm sm:rounded-3xl">
            <div className="relative z-10">
              <div className="pointer-events-none absolute -left-10 top-0 h-48 w-48 rounded-full bg-indigo-400/20 blur-[60px] md:left-1/2 md:h-64 md:w-[28rem] md:-translate-x-1/2 md:bg-indigo-500/15 md:blur-[80px]" />
              <div className="pointer-events-none absolute -right-8 bottom-0 h-40 w-40 rounded-full bg-sky-400/15 blur-[50px] md:hidden" />
              <div className="relative px-5 py-10 text-center sm:px-8 sm:py-12 md:px-16 md:py-[72px]">
                {eyebrow ? (
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-indigo-200">
                    {eyebrow}
                  </p>
                ) : null}
                <h2 className="mb-4 text-[26px] font-semibold tracking-[-0.035em] text-white md:text-[34px]">
                  {title}
                </h2>
                {description ? (
                  <p className="mx-auto mb-7 max-w-2xl text-base leading-[1.55] text-slate-200">
                    {description}
                  </p>
                ) : null}
                {socialProof ? (
                  <p className="mx-auto mb-6 max-w-2xl text-[15px] font-medium leading-[1.55] text-slate-200">
                    {socialProof}
                  </p>
                ) : null}
                <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <Button
                    size="lg"
                    asChild
                    className={cn(
                      "min-h-11 w-full rounded-lg px-5 text-sm sm:w-auto sm:min-w-[220px]",
                      isBookCta && "btn-book"
                    )}
                  >
                    {isExternal(primaryHref) ? (
                      <a href={primaryHref} target="_blank" rel="noopener noreferrer">
                        {primaryInner}
                      </a>
                    ) : (
                      <Link to={primaryHref}>{primaryInner}</Link>
                    )}
                  </Button>
                  {secondaryLabel && secondaryHref && (
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="min-h-11 w-full rounded-lg border-white/30 bg-white/10 px-5 text-sm text-white hover:border-white/50 hover:bg-white/20 hover:text-white sm:w-auto sm:min-w-[200px]"
                    >
                      {isExternal(secondaryHref) ? (
                        <a href={secondaryHref} target="_blank" rel="noopener noreferrer">
                          {secondaryIcon}
                          {secondaryLabel}
                        </a>
                      ) : (
                        <Link to={secondaryHref}>
                          {secondaryIcon}
                          {secondaryLabel}
                        </Link>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </ShootingStars>
        </FadeIn>
      </div>
    </section>
  );
};

export default CTABanner;

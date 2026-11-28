import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CalendarDays, Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from "@/components/ui/sheet";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { primaryNav, siteConfig, type NavLink } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Site navigation with the brand and primary links on one row.
 */
const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (link: NavLink) => {
    const prefixes = link.match ?? [link.href];
    return prefixes.some((prefix) =>
      prefix === "/"
        ? location.pathname === "/"
        : location.pathname === prefix || location.pathname.startsWith(`${prefix}/`)
    );
  };

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "absolute inset-x-0 top-0 z-50 w-full bg-transparent",
        "pt-[env(safe-area-inset-top)]"
      )}
    >
      <div className="mx-auto grid h-[72px] w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-[clamp(1.25rem,3vw,2rem)] lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
        <Link
          to="/"
          className="inline-flex min-h-11 w-fit shrink-0 items-center touch-manipulation"
          aria-label={`${siteConfig.name} home`}
        >
          <OptimizedImage
            src="/lovable-uploads/trizen-logo.png"
            alt={siteConfig.name}
            width={140}
            height={32}
            priority
            className="h-7 w-auto sm:h-8"
          />
        </Link>

        <nav
          className="hidden min-w-0 items-center justify-self-center gap-1 lg:flex"
          aria-label="Primary"
        >
          {primaryNav.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "group relative inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                isActive(link)
                  ? "text-indigo-700"
                  : "text-zinc-600 hover:text-indigo-700"
              )}
              aria-current={isActive(link) ? "page" : undefined}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-3 bottom-1 h-px origin-left bg-indigo-600 transition-transform duration-300 ease-out",
                  isActive(link)
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                )}
              />
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center justify-self-end gap-2">
          <a
            href={siteConfig.consultationHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-book group hidden min-h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold shadow-md shadow-indigo-600/15 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 touch-manipulation lg:inline-flex"
          >
            Book a Consultation
            <CalendarDays aria-hidden="true" className="h-4 w-4" />
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-zinc-700 transition-colors hover:bg-zinc-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 touch-manipulation lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-nav"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </SheetTrigger>
            <SheetContent
              id="mobile-nav"
              side="right"
              className="w-[min(100%,360px)] border-l border-zinc-200 bg-white px-0"
            >
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <div className="flex flex-col h-full pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                <Link
                  to="/"
                  className="mb-8 px-5 min-h-11 inline-flex items-center"
                  onClick={() => setOpen(false)}
                >
                  <OptimizedImage
                    src="/lovable-uploads/trizen-logo.png"
                    alt={siteConfig.name}
                    width={140}
                    height={32}
                    className="h-8 w-auto"
                  />
                </Link>
                <nav
                  className="flex flex-col gap-0.5 px-2"
                  aria-label="Mobile primary"
                >
                  {primaryNav.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        to={link.href}
                        className={cn(
                          "rounded-lg px-4 min-h-12 inline-flex items-center text-base font-medium transition-colors touch-manipulation",
                          isActive(link)
                            ? "text-indigo-700"
                            : "text-zinc-700 hover:text-indigo-600"
                        )}
                        aria-current={isActive(link) ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>

                <div className="mt-auto px-5 pt-8 border-t border-zinc-100 space-y-2">
                  <SheetClose asChild>
                    <a
                      href={siteConfig.consultationHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-book group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold shadow-md shadow-indigo-600/15 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 touch-manipulation"
                    >
                      Book a Consultation
                      <CalendarDays aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </SheetClose>
                  <a
                    href={siteConfig.careersHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-center text-sm text-zinc-500 hover:text-indigo-600 transition-colors"
                  >
                    Careers
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

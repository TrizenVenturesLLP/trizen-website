import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Briefcase,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import FadeIn from "@/components/marketing/FadeIn";
import {
  footerColumns,
  footerNavigationColumns,
  siteConfig,
  socialLinks,
  type NavLink,
  type SocialNetwork,
} from "@/content/site";
import { cn } from "@/lib/utils";

const FooterPageLink = ({
  link,
  className,
}: {
  link: NavLink;
  className: string;
}) =>
  link.external ? (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {link.label}
    </a>
  ) : (
    <Link to={link.href} className={className}>
      {link.label}
    </Link>
  );

/** X (Twitter) mark - Lucide has no official X glyph in this version */
const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
  </svg>
);

const socialIcon = (id: SocialNetwork, className = "h-4 w-4") => {
  switch (id) {
    case "linkedin":
      return <Linkedin className={className} aria-hidden="true" />;
    case "x":
      return <XIcon className={className} />;
    case "facebook":
      return <Facebook className={className} aria-hidden="true" />;
    case "instagram":
      return <Instagram className={className} aria-hidden="true" />;
    case "careers":
      return <Briefcase className={className} aria-hidden="true" />;
  }
};

const Footer = () => {
  const registeredOffice = siteConfig.registeredOffice;
  const operationalAddress = siteConfig.operationalAddress;
  const footerLinks = Array.from(
    new Map(
      footerColumns
        .flatMap((column) => column.links)
        .map((link) => [link.href, link])
    ).values()
  );

  return (
    <footer
      className="relative overflow-hidden border-t border-zinc-200 bg-gradient-to-b from-white via-indigo-50/30 to-zinc-50 text-zinc-900"
      role="contentinfo"
    >
      <div className="container relative mx-auto px-4 py-6 lg:py-8">
        <FadeIn y={12}>
          <div className="mb-5 grid gap-5 border-b border-zinc-200 pb-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div className="max-w-xl">
              <Link to="/" className="mb-2 inline-flex min-h-8 items-center">
                <OptimizedImage
                  src="/lovable-uploads/trizen-logo.png"
                  alt={siteConfig.name}
                  width={176}
                  height={41}
                  className="h-8 w-auto sm:h-9"
                />
              </Link>
              <p className="mb-1.5 text-sm font-semibold text-zinc-900">
                {siteConfig.tagline}
              </p>
              <p className="text-sm leading-6 text-zinc-600">
                Trizen delivers technology solutions, AI-powered innovation, and digital transformation services that help businesses automate operations, optimize performance, and accelerate growth.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <Link
                to="/contact"
                className="btn-book inline-flex min-h-10 items-center justify-center rounded-lg px-4 text-sm font-semibold shadow-md shadow-indigo-600/15 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                Contact Our Team
                <ArrowUpRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </Link>
              <nav aria-label="Social links">
                <ul className="flex items-center gap-1.5">
                  {socialLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        title={link.label}
                        className={cn(
                          "inline-flex h-9 w-9 items-center justify-center rounded-md",
                          "border border-zinc-200 bg-white text-zinc-600",
                          "transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                        )}
                      >
                        {socialIcon(link.id)}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </FadeIn>

        <FadeIn y={12}>
          <nav
            aria-label="Footer page categories"
            className="grid grid-cols-2 gap-x-6 gap-y-5 border-b border-zinc-200 py-5 lg:grid-cols-4 lg:gap-x-10"
          >
            {footerNavigationColumns.map((column) => (
              <div key={column.title}>
                <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-indigo-700">
                  {column.title}
                </h2>
                <ul className="space-y-1.5">
                  {column.links.map((link) => (
                    <li key={`${link.label}-${link.href}`}>
                      <FooterPageLink
                        link={link}
                        className="text-sm leading-5 text-zinc-600 transition-colors hover:text-indigo-700"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </FadeIn>

        <section
          aria-label="Office, registered office and contact information"
          className="grid grid-cols-1 gap-6 border-b border-zinc-200 py-5 text-left sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.8fr] lg:gap-10"
        >
          <div className="text-sm leading-6 text-zinc-600 lg:pr-4">
            <h2 className="mb-1 font-semibold text-zinc-900">{operationalAddress.label}</h2>
            <a
              href={operationalAddress.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-sm underline decoration-dotted underline-offset-4 transition-colors hover:text-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"
            >
              <address className="not-italic">
                {operationalAddress.lines.map((line, index) => (
                  <span key={line} className="block">
                    {line}
                    {index === operationalAddress.lines.length - 1 ? (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="ml-1 inline-block h-3.5 w-3.5 align-middle"
                      />
                    ) : null}
                  </span>
                ))}
              </address>
            </a>
            <p className="mt-2 text-xs leading-5 text-zinc-500">
              GSTIN: {siteConfig.gstin}
            </p>
          </div>
          <div className="text-sm leading-6 text-zinc-600 lg:px-4">
            <h2 className="mb-1 font-semibold text-zinc-900">{registeredOffice.label}</h2>
            <address className="not-italic">
              {registeredOffice.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
          <div className="text-sm leading-6 text-zinc-600 sm:col-span-2 lg:col-span-1 lg:pl-6">
            <h2 className="mb-1 font-semibold text-zinc-900">
              Contact Information
            </h2>
            <a
              href={`mailto:${siteConfig.email}`}
              className="block transition-colors hover:text-indigo-600"
            >
              {siteConfig.email}
            </a>
            {siteConfig.phoneNumbers.map((phone) => (
              <a
                key={phone.tel}
                href={`tel:${phone.tel}`}
                className="block transition-colors hover:text-indigo-600"
              >
                {phone.display}
              </a>
            ))}
          </div>
        </section>

        <FadeIn y={12}>
          <details className="group border-b border-zinc-200 py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-medium uppercase tracking-[0.12em] text-indigo-700 [&::-webkit-details-marker]:hidden">
              All Pages
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-open:rotate-90"
              />
            </summary>
            <nav aria-label="Site pages" className="pt-3 pb-1">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3 lg:grid-cols-5">
                {footerLinks.map((link) => (
                  <li
                    key={`${link.label}-${link.href}`}
                    className="min-w-0"
                  >
                    <FooterPageLink
                      link={link}
                      className="block text-xs leading-5 text-zinc-600 transition-colors hover:text-indigo-700"
                    />
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </FadeIn>

        <div className="flex flex-col items-start justify-between gap-2 pt-3 sm:flex-row sm:items-center">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-500">
            <Link to="/privacy" className="hover:text-indigo-600 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-indigo-600 transition-colors">
              Terms of Service
            </Link>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-indigo-600 transition-colors"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

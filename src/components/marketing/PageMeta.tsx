import { useEffect } from "react";
import { siteConfig } from "@/content/site";

const TITLE_SUFFIX = siteConfig.name;
const SITE_URL = siteConfig.websiteHref;

interface PageMetaProps {
  /** Page name shown before the brand suffix */
  title: string;
  /** Override the default brand suffix, or use an empty string for a complete title */
  titleSuffix?: string;
  description?: string;
  /** Path only, e.g. "/services" ,  used for canonical + og:url */
  path?: string;
  noIndex?: boolean;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  ogType?: "website" | "article";
}

const socialImageDimensions: Record<string, [number, number]> = {
  "/generated/seo/og-default.jpg": [1200, 630],
  "/products/trizen-community.jpg": [1024, 417],
  "/case-studies/extrahand.png": [1350, 634],
  "/case-studies/drstethos.png": [1350, 629],
  "/case-studies/normiloans.png": [1348, 634],
  "/case-studies/rentomate.png": [1841, 908],
  "/case-studies/happymomentsindia.png": [1883, 914],
  "/products/trizen-hr-v2.jpg": [1024, 743],
  "/products/trizen-dialog-v3.jpg": [2560, 1358],
  "/products/hero-operations.jpg": [1713, 393],
};

function upsertMeta(
  attr: "name" | "property",
  key: string,
  content: string
): () => void {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  const created = !el;
  const previous = el?.getAttribute("content") ?? null;

  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);

  return () => {
    if (!el) return;
    if (created) {
      el.remove();
    } else if (previous !== null) {
      el.setAttribute("content", previous);
    }
  };
}

function upsertLink(rel: string, href: string): () => void {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  const created = !el;
  const previous = el?.getAttribute("href") ?? null;

  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);

  return () => {
    if (!el) return;
    if (created) {
      el.remove();
    } else if (previous !== null) {
      el.setAttribute("href", previous);
    }
  };
}

/**
 * Lightweight SPA SEO helper - title, description, Open Graph, Twitter, canonical.
 */
const PageMeta = ({
  title,
  titleSuffix = TITLE_SUFFIX,
  description,
  path,
  noIndex,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  ogType = "website",
}: PageMetaProps) => {
  useEffect(() => {
    const fullTitle = titleSuffix ? `${title} | ${titleSuffix}` : title;
    const previousTitle = document.title;
    document.title = fullTitle;

    const cleanups: Array<() => void> = [];
    const desc = description ?? siteConfig.description;
    const url = path ? `${SITE_URL}${path}` : SITE_URL;
    const socialImage = image ?? "/generated/seo/og-default.jpg";
    const [defaultImageWidth, defaultImageHeight] =
      socialImageDimensions[socialImage] ?? [1713, 393];

    cleanups.push(upsertMeta("name", "description", desc));
    cleanups.push(upsertMeta("property", "og:title", fullTitle));
    cleanups.push(upsertMeta("property", "og:description", desc));
    cleanups.push(upsertMeta("property", "og:type", ogType));
    cleanups.push(upsertMeta("property", "og:url", url));
    cleanups.push(upsertMeta("property", "og:site_name", siteConfig.name));
    cleanups.push(upsertMeta("name", "twitter:card", "summary_large_image"));
    cleanups.push(upsertMeta("name", "twitter:title", fullTitle));
    cleanups.push(upsertMeta("name", "twitter:description", desc));
    cleanups.push(upsertMeta("property", "og:image", `${SITE_URL}${socialImage}`));
    cleanups.push(upsertMeta("property", "og:image:width", String(imageWidth ?? defaultImageWidth)));
    cleanups.push(upsertMeta("property", "og:image:height", String(imageHeight ?? defaultImageHeight)));
    cleanups.push(upsertMeta("property", "og:image:alt", imageAlt ?? title));
    cleanups.push(upsertMeta("name", "twitter:image", `${SITE_URL}${socialImage}`));
    cleanups.push(upsertMeta("name", "twitter:image:alt", imageAlt ?? title));
    cleanups.push(upsertLink("canonical", url));

    if (noIndex) {
      cleanups.push(upsertMeta("name", "robots", "noindex, nofollow"));
    }

    return () => {
      document.title = previousTitle;
      cleanups.forEach((fn) => fn());
    };
  }, [title, titleSuffix, description, path, noIndex, image, imageAlt, imageWidth, imageHeight, ogType]);

  return null;
};

export default PageMeta;

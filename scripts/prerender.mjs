import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const distDir = path.join(root, "dist");
const publicDir = path.join(root, "public");
const baseIndex = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
const cleanBaseHead = baseIndex
  .replace(/<title>[\s\S]*?<\/title>/i, "")
  .replace(/<meta\s[^>]*(?:name="(?:description|author|twitter:[^"]+)")[^>]*\/?>/gis, "")
  .replace(/<meta\s[^>]*property="og:[^"]+"[^>]*\/?>/gis, "")
  .replace(/<link\s[^>]*rel="canonical"[^>]*\/?>/gis, "");

const canonicalUrl = (route) => {
  const cleanRoute = route === "/" ? "/" : route.replace(/\/+$/, "");
  const canonicalPath =
    cleanRoute === "/case-studies" || cleanRoute.startsWith("/case-studies/")
      ? `${cleanRoute}/`
      : cleanRoute;
  return `https://trizenventures.com${canonicalPath}`;
};

const socialImageDimensions = {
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

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const entry = await vite.ssrLoadModule("/src/entry-server.tsx");
  const routes = entry.getIndexableRoutes();

  const escapeHtml = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")
      .replaceAll("<", "&lt;");

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://trizenventures.com/#organization",
    name: "Trizen Ventures LLP",
    url: "https://trizenventures.com/",
    logo: "https://trizenventures.com/lovable-uploads/trizen-logo.png",
    sameAs: [
      "https://www.linkedin.com/company/trizenventures/",
      "https://x.com/TrizenVenture",
      "https://www.facebook.com/trizenventures/",
      "https://www.instagram.com/trizenindia/",
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://trizenventures.com/#website",
    url: "https://trizenventures.com/",
    name: "Trizen",
    publisher: { "@id": "https://trizenventures.com/#organization" },
  };

  const buildHead = (seo, route) => {
    const url = canonicalUrl(route);
    const image = `https://trizenventures.com${seo.image}`;
    const imageAlt = escapeHtml(seo.imageAlt ?? seo.title);
    const [imageWidth, imageHeight] =
      socialImageDimensions[seo.image] ?? [1713, 393];
    const title = escapeHtml(seo.title);
    const description = escapeHtml(seo.description);
    const webpage = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: seo.title,
      description: seo.description,
      isPartOf: { "@id": "https://trizenventures.com/#website" },
      about: { "@id": "https://trizenventures.com/#organization" },
    };
    const extraSchemas = [
      seo.serviceSchema ? { "@context": "https://schema.org", ...seo.serviceSchema, "@id": `${url}#service` } : null,
      seo.softwareSchema ? { "@context": "https://schema.org", ...seo.softwareSchema, "@id": `${url}#software` } : null,
      seo.articleSchema ? { "@context": "https://schema.org", ...seo.articleSchema, "@id": `${url}#article` } : null,
    ].filter(Boolean);
    const segments = route === "/" ? [] : route.split("/").filter(Boolean);
    const breadcrumbItems = [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://trizenventures.com/",
      },
      ...segments.map((segment, index) => {
        const itemPath = `/${segments.slice(0, index + 1).join("/")}`;
        return {
          "@type": "ListItem",
          position: index + 2,
          name: index === segments.length - 1 ? seo.title.replace(/\s*\|\s*Trizen.*$/i, "") : segment,
          item: canonicalUrl(itemPath),
        };
      }),
    ];
    const breadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems,
    };
    return `
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${seo.ogType ?? "website"}" />
    <meta property="og:site_name" content="Trizen" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:alt" content="${imageAlt}" />
    <meta property="og:image:width" content="${imageWidth}" />
    <meta property="og:image:height" content="${imageHeight}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${imageAlt}" />
    <script type="application/ld+json">${JSON.stringify(organization)}</script>
    <script type="application/ld+json">${JSON.stringify(website)}</script>
    <script type="application/ld+json">${JSON.stringify(webpage)}</script>
    ${extraSchemas.map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`).join("\n")}
    ${route === "/" ? "" : `<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>`}`;
  };

  for (const route of routes) {
    const seo = entry.getSeoForRoute(route);
    const appHtml = entry.renderRoute(route);
    let html = cleanBaseHead.replace("</head>", `${buildHead(seo, route)}\n  </head>`);
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    const outDir = route === "/" ? distDir : path.join(distDir, route.replace(/^\/+/, ""));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), html);
  }

  const sitemapRoutes = routes.filter((route) => route !== "/");
  const sitemapUrls = [
    "  <url><loc>https://trizenventures.com/</loc></url>",
    ...sitemapRoutes.map(
      (route) => `  <url><loc>${canonicalUrl(route)}</loc></url>`
    ),
  ].join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemap);
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);

  const notFoundHtml = cleanBaseHead
    .replace("</head>", `<meta name="robots" content="noindex, follow" />\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${entry.renderRoute("/__404")}</div>`);
  fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml);
} finally {
  await vite.close();
}

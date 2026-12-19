import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Route, Routes } from "react-router-dom";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import SiteLayout from "@/layouts/SiteLayout";
import Index from "@/pages/Index";
import Services from "@/pages/Services";
import ServiceDetail from "@/pages/ServiceDetail";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Industries from "@/pages/Industries";
import IndustryDetail from "@/pages/IndustryDetail";
import CaseStudies from "@/pages/CaseStudies";
import CaseStudyDetail from "@/pages/CaseStudyDetail";
import Insights from "@/pages/Insights";
import InsightArticle from "@/pages/InsightArticle";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import NotFound from "@/pages/NotFound";
import { getAllServices, primaryServiceAreas } from "@/content/services";
import { getAllProducts } from "@/content/products";
import { getAllIndustries } from "@/content/industries";
import { caseStudiesIndexSeo, getAllCaseStudies } from "@/content/caseStudies";
import { getAllInsightArticles, getInsightArticleBySlug } from "@/content/insightArticles";
import { siteConfig } from "@/content/site";

export function getIndexableRoutes(): string[] {
  const routes = [
    "/",
    "/services",
    ...getAllServices().map((service) => `/services/${service.slug}`),
    ...primaryServiceAreas.map((area) => `/services/${area.slug}`),
    "/products",
    ...getAllProducts().map((product) => `/products/${product.slug}`),
    "/industries",
    ...getAllIndustries().map((industry) => `/industries/${industry.slug}`),
    "/case-studies",
    ...getAllCaseStudies().map((study) => `/case-studies/${study.slug}`),
    "/insights",
    ...getAllInsightArticles().map((article) => `/insights/${article.slug}`),
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return [...new Set(routes)];
}

export function getSeoForRoute(path: string) {
  const cleanPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const serviceArea = primaryServiceAreas.find((area) => `/services/${area.slug}` === cleanPath);
  if (serviceArea) {
    return {
      title: `${serviceArea.title} | Trizen`,
      description: serviceArea.description,
      path: cleanPath,
      image: "/generated/seo/og-default.jpg",
    };
  }

  const service = getAllServices().find((item) => `/services/${item.slug}` === cleanPath);
  if (service) {
    return {
      title: `${service.title} | Trizen`,
      description: service.description,
      path: cleanPath,
      image: "/generated/seo/og-default.jpg",
      serviceSchema: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: `https://trizenventures.com${cleanPath}`,
        provider: { "@id": "https://trizenventures.com/#organization" },
      },
    };
  }

  const product = getAllProducts().find((item) => `/products/${item.slug}` === cleanPath);
  if (product) {
    return {
      title: `${product.name} | Trizen Products`,
      description: product.oneLineValueProp,
      path: cleanPath,
      image: product.coverImage,
      softwareSchema: {
        "@type": "SoftwareApplication",
        name: product.name,
        description: product.oneLineValueProp,
        applicationCategory: "BusinessApplication",
        url: `https://trizenventures.com${cleanPath}`,
        publisher: { "@id": "https://trizenventures.com/#organization" },
      },
    };
  }

  const industry = getAllIndustries().find((item) => `/industries/${item.slug}` === cleanPath);
  if (industry) {
    return {
      title: `${industry.metaTitle} | Trizen`,
      description: industry.metaDescription,
      path: cleanPath,
      image: "/generated/seo/og-default.jpg",
    };
  }

  const study = getAllCaseStudies().find((item) => `/case-studies/${item.slug}` === cleanPath);
  if (study) {
    return {
      title: `${study.metaTitle ?? study.title} | Trizen`,
      description: study.metaDescription ?? study.description,
      path: cleanPath,
      image: `/case-studies/${study.slug}.png`,
      imageAlt: `Screenshot of the ${study.title} website`,
      ogType: "article",
    };
  }

  const articleSlug = cleanPath.startsWith("/insights/")
    ? cleanPath.slice("/insights/".length)
    : "";
  const article = articleSlug ? getInsightArticleBySlug(articleSlug) : undefined;
  if (article) {
    return {
      title: article.metaTitle,
      description: article.description,
      path: cleanPath,
      image: "/generated/seo/og-default.jpg",
      ogType: "article",
      articleSchema: {
        "@type": "Article",
        headline: article.title,
        description: article.description,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://trizenventures.com${cleanPath}`,
        },
        author: {
          "@type": "Organization",
          "@id": "https://trizenventures.com/#organization",
          name: "Trizen Ventures LLP",
        },
        publisher: { "@id": "https://trizenventures.com/#organization" },
      },
    };
  }

  const pages: Record<string, { title: string; description: string }> = {
    "/": {
      title: "Trizen Ventures | AI, Software Development & Automation",
      description: "Trizen Ventures delivers AI solutions, AI-powered automation, custom software development and digital marketing services to businesses across industries.",
    },
    "/services": {
      title: "Technology Services | AI, Software & Automation | Trizen",
      description: "Explore Trizen's AI, custom software, automation, data, product engineering, and technology consulting services.",
    },
    "/products": {
      title: "Software Products | TrizenHR, TrizenDialog & Trizen Community",
      description: "Explore Trizen's software products for workforce operations, WhatsApp business messaging, and founder communities.",
    },
    "/industries": {
      title: "Industry AI Solutions | Trizen",
      description: "Explore operational AI and workflow solutions for healthcare, logistics, real estate, financial services, and related industries.",
    },
    "/case-studies": {
      title: `${caseStudiesIndexSeo.title} | Trizen`,
      description: caseStudiesIndexSeo.description,
    },
    "/insights": {
      title: "Technology Insights & Resources | Trizen",
      description: "Explore practical Trizen resources on AI, software development, automation, data analytics, product engineering, and consulting.",
    },
    "/about": {
      title: "About Trizen | Technology Solutions Partner",
      description: "Learn how Trizen Ventures helps startups, SMEs, and established businesses plan and deliver practical technology solutions.",
    },
    "/contact": {
      title: "Contact Trizen | Book a Technology Consultation",
      description: "Book a consultation or send a project brief to discuss AI, software, automation, data, or product engineering work.",
    },
    "/privacy": {
      title: "Privacy Policy | Trizen Ventures",
      description: "Read the Trizen Ventures privacy policy and learn how personal information is handled.",
    },
    "/terms": {
      title: "Terms of Service | Trizen Ventures",
      description: "Read the terms governing use of Trizen Ventures websites and online materials.",
    },
  };

  const page = pages[cleanPath] ?? {
    title: "Page Not Found | Trizen",
    description: "The requested Trizen page could not be found.",
  };
  return { ...page, path: cleanPath, image: "/generated/seo/og-default.jpg" };
}

export function renderRoute(path: string): string {
  return renderToString(
    <ThemeProvider>
      <TooltipProvider delayDuration={300}>
        <StaticRouter location={path}>
          <SiteLayout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:slug" element={<ProductDetail />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/industries/:slug" element={<IndustryDetail />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/insights/:slug" element={<InsightArticle />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </SiteLayout>
        </StaticRouter>
      </TooltipProvider>
    </ThemeProvider>
  );
}

import { Link, useParams } from "react-router-dom";
import JsonLd from "@/components/marketing/JsonLd";
import PageMeta from "@/components/marketing/PageMeta";
import NotFound from "@/pages/NotFound";
import { PageHero, PageSection } from "@/components/page";
import { getInsightArticleBySlug } from "@/content/insightArticles";

const InsightArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getInsightArticleBySlug(slug) : undefined;

  if (!article) return <NotFound />;

  const articleUrl = `https://trizenventures.com/insights/${article.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    author: {
      "@type": "Organization",
      "@id": "https://trizenventures.com/#organization",
      name: "Trizen Ventures LLP",
    },
    publisher: { "@id": "https://trizenventures.com/#organization" },
  };
  const servicePath =
    article.slug === "evaluating-an-ai-use-case"
      ? "/services/ai-solutions"
      : "/services/business-process-automation";
  const serviceLabel =
    article.slug === "evaluating-an-ai-use-case"
      ? "Explore AI solutions"
      : "Explore business process automation";

  return (
    <article>
      <PageMeta
        title={article.metaTitle}
        titleSuffix=""
        path={`/insights/${article.slug}`}
        description={article.description}
        ogType="article"
      />
      <JsonLd id={`article-${article.slug}`} data={articleSchema} />
      <PageHero
        back={{ to: "/insights", label: "All insights" }}
        eyebrow={article.category}
        title={article.title}
        description={article.description}
      >
        <p className="text-sm text-zinc-500">{article.readTime}</p>
      </PageHero>
      {article.sections.map((section) => (
        <PageSection key={section.heading}>
          <div className="prose prose-zinc max-w-3xl">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </PageSection>
      ))}
      <PageSection tone="muted">
        <p className="text-zinc-700">
          Want to explore this topic for your organization?{" "}
          <Link className="font-semibold text-indigo-700 underline" to={servicePath}>
            {serviceLabel}
          </Link>
          .
        </p>
      </PageSection>
    </article>
  );
};

export default InsightArticle;

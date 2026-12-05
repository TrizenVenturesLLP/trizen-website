import { useMemo, useState } from "react";
import FadeIn from "@/components/marketing/FadeIn";
import { ContentCard, ListingPage } from "@/components/page";
import { getAllInsightArticles } from "@/content/insightArticles";
import { getAllInsightPosts, getInsightCategories } from "@/content/insights";
import { cn } from "@/lib/utils";

const Insights = () => {
  const posts = [
    ...getAllInsightPosts(),
    ...getAllInsightArticles().map((article) => ({
      id: article.slug,
      category: article.category,
      title: article.title,
      excerpt: article.description,
      href: `/insights/${article.slug}`,
      type: "Research note" as const,
    })),
  ];
  const categories = useMemo(() => getInsightCategories(), []);
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? posts : posts.filter((post) => post.category === active);

  return (
    <ListingPage
      title="Technology Insights & Resources"
      path="/insights"
      description="Practical perspectives from Trizen Technologies on AI, software development, automation, data analytics, product engineering, and technology consulting."
      eyebrow="Insights"
      heading="Technology insights for business growth"
      intro="Explore how AI, software, automation, and data can address real business needs. Each topic connects to Trizen’s services and approach to designing, building, and improving digital solutions."
      introClassName="pb-8 md:pb-12"
      bodyClassName="pt-8 md:pt-12"
      cta={{
        title: "Exploring a technology opportunity?",
        description:
          "Tell us what you want to improve. Trizen works with startups, SMEs, and established businesses to plan and deliver practical technology solutions.",
        primaryLabel: "Discuss your project",
        primaryHref: "/contact",
        secondaryLabel: "Explore services",
        secondaryHref: "/services",
      }}
    >
      <FadeIn className="mb-8">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter insights">
          {["All", ...categories].map((category) => {
            const selected = active === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(category)}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors touch-manipulation min-h-10",
                  selected
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/25"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-indigo-200 hover:text-indigo-700"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {filtered.map((post, index) => (
          <FadeIn key={post.id} delay={index * 0.05}>
            <ContentCard
              href={post.href}
              eyebrow={post.category}
              title={post.title}
              description={post.excerpt}
              cta={post.type === "Research note" ? "Read guide" : "Explore service"}
            />
          </FadeIn>
        ))}
      </div>
    </ListingPage>
  );
};

export default Insights;

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/marketing/FadeIn";
import SectionHeader from "@/components/marketing/SectionHeader";
import { ContentCard } from "@/components/page";
import { getAllInsightPosts } from "@/content/insights";

const HomeInsights = () => (
  <section
    className="border-b border-zinc-200 bg-white py-[72px] lg:py-28"
    aria-label="Insights"
  >
    <div className="container mx-auto px-4">
      <FadeIn className="mb-8 max-w-3xl md:mb-10">
        <SectionHeader
          eyebrow="Insights"
          title="Ideas grounded in real technology delivery"
          description="Explore practical perspectives on AI, software, automation, and digital transformation."
        />
      </FadeIn>
      <div className="grid gap-4 md:grid-cols-3">
        {getAllInsightPosts()
          .slice(0, 3)
          .map((post, index) => (
            <FadeIn key={post.id} delay={index * 0.06} className="h-full">
              <ContentCard
                href={post.href}
                eyebrow={post.category}
                title={post.title}
                description={post.excerpt}
                cta={post.type === "Case study" ? "Read case study" : "Explore"}
              />
            </FadeIn>
          ))}
      </div>
      <FadeIn className="mt-6">
        <Link
          to="/insights"
          className="group inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-indigo-700 transition-colors hover:text-indigo-800"
        >
          View all insights
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </FadeIn>
    </div>
  </section>
);

export default HomeInsights;

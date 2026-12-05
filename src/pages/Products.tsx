import { ArrowRight, Boxes } from "lucide-react";
import FadeIn from "@/components/marketing/FadeIn";
import PageMeta from "@/components/marketing/PageMeta";
import CTABanner from "@/components/marketing/CTABanner";
import { ProductCard } from "@/components/page";
import { getAllProducts } from "@/content/products";
import { siteConfig } from "@/content/site";

const Products = () => {
  const items = getAllProducts();

  return (
    <>
      <PageMeta
        title="Software Products | TrizenHR, TrizenDialog & Community"
        path="/products"
        description="Ready-to-use products from Trizen: attendance and payroll, WhatsApp messaging, and a founders community."
      />

      <section className="relative overflow-hidden border-b border-zinc-200 section-mesh-muted pb-12 pt-28 sm:pb-14 sm:pt-32 md:pb-16 md:pt-36">
        <div className="container relative mx-auto grid gap-8 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <FadeIn>
            <p className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
              <span className="h-px w-6 bg-indigo-500" aria-hidden="true" />
              Products · {String(items.length).padStart(2, "0")}
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-zinc-950 sm:text-5xl md:text-6xl">
              Better tools for the work that matters.
            </h1>
          </FadeIn>

          <FadeIn delay={0.08} className="max-w-xl lg:justify-self-end">
            <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
              Focused products for workforce operations, business messaging,
              and founder communities. Ready to use, with real teams already
              putting them to work.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Workforce", "Messaging", "Community"].map((item, index) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-zinc-600"
                >
                  <span className="font-mono text-[10px] text-indigo-500">
                    0{index + 1}
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50 py-12 sm:py-14 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-9">
            <div>
              <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
                The product lineup
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.035em] text-zinc-900 md:text-3xl">
                Find your next useful tool.
              </h2>
            </div>
            <p className="inline-flex items-center gap-2 text-sm text-zinc-500">
              <Boxes className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              {items.length} products, ready to explore
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {items.map((product, index) => (
              <FadeIn key={product.id} delay={index * 0.06} className="h-full">
                <ProductCard
                  product={product}
                  variant="listing"
                  className="h-full shadow-sm transition-shadow hover:shadow-lg hover:shadow-indigo-500/10"
                />
              </FadeIn>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-zinc-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-zinc-500">
              Not sure which one fits your team?
            </p>
            <a
              href={siteConfig.consultationHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
            >
              Talk to our team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      <CTABanner
        description="We can help set up TrizenHR, TrizenDialog, or Trizen Community for your team—or include them in a larger project."
        secondaryLabel="View services"
        secondaryHref="/services"
      />
    </>
  );
};

export default Products;

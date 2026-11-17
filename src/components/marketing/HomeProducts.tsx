import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/marketing/SectionHeader";
import FadeIn from "@/components/marketing/FadeIn";
import { ProductCard } from "@/components/page";
import { Button } from "@/components/ui/button";
import { getAllProducts } from "@/content/products";

/**
 * Home products showcase - live platforms customers already use.
 * Mobile: horizontal snap scroll · md+: 2-col · lg+: 3-col grid
 */
interface HomeProductsProps {
  embedded?: boolean;
}

const HomeProducts = ({ embedded = false }: HomeProductsProps) => {
  const items = getAllProducts();
  const Wrapper = embedded ? "div" : "section";

  return (
    <Wrapper
      className={
        embedded
          ? "py-6 text-zinc-900"
          : "relative overflow-hidden border-b border-zinc-200 bg-zinc-50 py-20 text-zinc-900 md:py-28"
      }
      role={embedded ? "region" : undefined}
      aria-label={embedded ? "Products included in our work" : "Our products"}
    >
      <div className="container relative mx-auto px-4">
        {!embedded && (
          <FadeIn className="mb-9 md:mb-12">
            <SectionHeader
              tone="light"
              eyebrow="Our Products"
              title="Useful products, ready for real work"
              description="Explore the tools we have built and operate for teams, businesses, and founders."
            />
          </FadeIn>
        )}

        <div
          className={[
            "flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scroll-px-4",
            "md:mx-0 md:px-0 md:overflow-visible md:pb-0 md:grid md:grid-cols-2 md:gap-5",
            "xl:grid-cols-3 xl:gap-6",
            "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
          ].join(" ")}
        >
          {items.map((product, index) => (
            <FadeIn
              key={product.id}
              delay={index * 0.04}
              className="w-[min(86vw,360px)] shrink-0 snap-start md:w-auto md:min-w-0"
            >
              <ProductCard product={product} variant="home" />
            </FadeIn>
          ))}
        </div>

        <FadeIn
          delay={0.16}
          className={
            embedded
              ? "mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
              : "mt-8 flex flex-col gap-4 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-10"
          }
        >
          <p className="text-sm text-zinc-500">
            Built to solve everyday operational challenges.
          </p>
          <Button
            asChild
            variant="outline"
            className="min-h-11 w-full border-zinc-300 bg-white text-zinc-800 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 sm:w-auto"
          >
            <Link to="/products">
              Explore all products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </FadeIn>
      </div>
    </Wrapper>
  );
};

export default HomeProducts;

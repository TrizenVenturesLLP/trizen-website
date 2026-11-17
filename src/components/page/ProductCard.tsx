import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CardMedia from "@/components/marketing/CardMedia";
import type { Product } from "@/content/products";
import { cardVariants } from "@/lib/variants";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  /**
   * home - richer home showcase (badges, social proof, taller card)
   * listing - products index grid
   */
  variant?: "home" | "listing";
  className?: string;
}

/**
 * Shared product card for home showcase and /products index.
 */
const ProductCard = ({
  product,
  variant = "listing",
  className,
}: ProductCardProps) => {
  const isHome = variant === "home";
  const image = isHome
    ? product.coverImage
    : product.cardImage ?? product.coverImage;

  return (
    <Link
      to={`/products/${product.slug}`}
      className={cn(
        cardVariants({ layout: isHome ? "productHome" : "product" }),
        className
      )}
    >
      <CardMedia
        theme="light"
        image={image}
        imageAlt={`${product.name} product preview`}
        imagePosition={product.coverPosition}
        imageFit={product.coverFit}
        className={cn(
          "rounded-none border-0 bg-zinc-100",
          isHome
            ? "w-full aspect-[16/9] min-h-[150px]"
            : "w-full aspect-[16/9] min-h-[135px]"
        )}
      />

      <div
        className={cn(
          "flex flex-1 flex-col",
          isHome
            ? "bg-white p-4 sm:p-5"
            : "bg-white p-4"
        )}
      >
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-indigo-700">
            {product.category}
          </span>
          <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-2 py-0.5 text-[9px] font-medium text-zinc-600">
            {product.deploymentModel}
          </span>
        </div>

        <h3
          className={cn(
            "mb-1.5 font-semibold leading-snug tracking-[-0.03em] text-zinc-900",
            isHome ? "text-lg" : "text-lg"
          )}
        >
          {product.name}
        </h3>
        <p className="mb-3 line-clamp-3 flex-grow text-xs leading-relaxed text-zinc-600 sm:text-sm">
          {product.oneLineValueProp}
        </p>

        {product.socialProof ? (
          <p className="mb-3 flex items-center gap-2 text-[11px] text-zinc-500">
            <span
              className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
              aria-hidden
            />
            {product.socialProof}
          </p>
        ) : null}

        <span
          className={cn(
            "mt-auto inline-flex items-center border-t border-zinc-100 pt-3 text-xs font-semibold transition-colors sm:text-sm",
            isHome
              ? "text-indigo-600 group-hover:text-indigo-700"
              : "text-zinc-700 group-hover:text-indigo-600"
          )}
        >
          {isHome ? "Learn more" : product.cardCta}
          <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
};

export default ProductCard;

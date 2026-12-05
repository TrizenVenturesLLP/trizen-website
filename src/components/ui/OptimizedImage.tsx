import { forwardRef } from "react";
import type { ImgHTMLAttributes } from "react";
import { getWebpSrcSet } from "@/lib/optimizedImages";
import { cn } from "@/lib/utils";

export interface OptimizedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Skip lazy-load for LCP candidates (logo in header, hero media) */
  priority?: boolean;
  /** Image fetch priority, applied as the lowercase HTML attribute. */
  fetchPriority?: "high" | "low" | "auto";
}

/**
 * Reusable image primitive: responsive WebP sources, dimensions, and async decode.
 */
const OptimizedImage = forwardRef<HTMLImageElement, OptimizedImageProps>(
  (
    {
      alt = "",
      className,
      priority = false,
      loading,
      decoding = "async",
      fetchPriority,
      sizes,
      src,
      width,
      ...props
    },
    ref
  ) => {
    const resolvedPriority = fetchPriority ?? (priority ? "high" : "auto");
    const fetchPriorityProps = { fetchpriority: resolvedPriority };
    const sourceSet = typeof src === "string" ? getWebpSrcSet(src) : undefined;
    const imageSizes =
      sizes ?? (typeof width === "number" ? `${width}px` : "100vw");

    return (
      <picture style={{ display: "contents" }}>
        {sourceSet ? (
          <source type="image/webp" srcSet={sourceSet} sizes={imageSizes} />
        ) : null}
        <img
          ref={ref}
          src={src}
          width={width}
          alt={alt}
          className={cn(className)}
          loading={loading ?? (priority ? "eager" : "lazy")}
          decoding={decoding}
          sizes={imageSizes}
          {...props}
          {...fetchPriorityProps}
        />
      </picture>
    );
  }
);

OptimizedImage.displayName = "OptimizedImage";

export default OptimizedImage;

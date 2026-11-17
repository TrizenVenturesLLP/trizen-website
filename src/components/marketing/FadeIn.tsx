import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds (values > 5 treated as ms for legacy callers) */
  delay?: number;
  as?: "div" | "section" | "article" | "li";
  y?: number;
}

const MotionTag = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
} as const;

/**
 * Site-wide scroll/mount enter motion. Prefer this over raw framer-motion on pages.
 * Respects reduced motion; once-only; calm easing.
 */
const FadeIn = ({
  children,
  className,
  delay = 0,
  as = "div",
  y = 24,
}: FadeInProps) => {
  const reduced = usePrefersReducedMotion();
  const Comp = MotionTag[as];
  const delaySec = delay > 5 ? delay / 1000 : delay;

  if (reduced) {
    const Tag = as;
    return <Tag className={cn(className)}>{children}</Tag>;
  }

  return (
    <Comp
      className={cn("transform-gpu will-change-transform", className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: Math.min(delaySec, 0.4),
        ease: "easeOut",
      }}
    >
      {children}
    </Comp>
  );
};

export default FadeIn;

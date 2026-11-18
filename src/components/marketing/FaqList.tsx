import { useState } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";
import FadeIn from "@/components/marketing/FadeIn";
import type { FaqItem } from "@/content/marketingExtras";
import { cn } from "@/lib/utils";

interface FaqListProps {
  items: FaqItem[];
  title?: string;
  eyebrow?: string;
  className?: string;
  description?: string;
  variant?: "light" | "dark";
}

/**
 * Lightweight FAQ accordion for commercial pages.
 */
const FaqList = ({
  items,
  title = "Frequently asked questions",
  eyebrow = "FAQ",
  className,
  description,
  variant = "light",
}: FaqListProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isDark = variant === "dark";

  return (
    <div className={className}>
      <FadeIn
        className={cn(
          "mb-6 md:mb-7",
          isDark && "grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end"
        )}
      >
        <div>
          <p
            className={cn(
              "mb-2 text-xs font-medium uppercase tracking-[0.12em]",
              isDark ? "text-sky-400" : "text-indigo-600"
            )}
          >
            {eyebrow}
          </p>
          <h2
            className={cn(
              "text-[26px] font-semibold tracking-[-0.03em] md:text-[34px]",
              isDark ? "text-white" : "text-zinc-900"
            )}
          >
            {title}
          </h2>
        </div>
        {description ? (
          <p
            className={cn(
              "max-w-3xl text-base leading-[1.55]",
              isDark ? "text-slate-300" : "text-zinc-600"
            )}
          >
            {description}
          </p>
        ) : null}
      </FadeIn>
      <ul
        className={cn(
          "divide-y border-y",
          isDark ? "divide-white/20 border-white/20" : "divide-zinc-200 border-zinc-200"
        )}
      >
        {items.map((item, index) => {
          const open = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-btn-${index}`;

          return (
            <FadeIn key={item.question} as="li" delay={index * 0.08}>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                className={cn(
                  "group flex min-h-12 w-full items-start justify-between gap-4 rounded-lg px-3 py-4 text-left transition-colors hover:bg-indigo-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 touch-manipulation",
                  isDark && "md:py-6",
                  !isDark && open && "bg-indigo-50/70"
                )}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span className="flex min-w-0 items-start gap-4 pr-2">
                  {isDark ? (
                    <span className="pt-1 font-mono text-[10px] text-sky-400">
                      Q{String(index + 1).padStart(2, "0")}
                    </span>
                  ) : null}
                  <span
                    className={cn(
                      "text-[15px] font-medium",
                      isDark
                        ? "text-white"
                        : cn(
                            "text-zinc-900 transition-colors group-hover:text-indigo-700",
                            open && "text-indigo-700"
                          )
                    )}
                  >
                  {item.question}
                  </span>
                </span>
                {isDark ? (
                  open ? (
                    <Minus className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                  ) : (
                    <Plus className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                  )
                ) : (
                  <ChevronDown
                    className={cn(
                      "mt-0.5 h-5 w-5 shrink-0 text-zinc-400 transition-all duration-300 group-hover:text-indigo-600",
                      open && "rotate-180 text-indigo-600"
                    )}
                    aria-hidden
                  />
                )}
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-out",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <p
                    className={cn(
                      "max-w-3xl pb-4 text-[15px] leading-[1.55]",
                      isDark ? "text-slate-300" : "text-zinc-600"
                    )}
                  >
                    {item.answer}
                  </p>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </ul>
    </div>
  );
};

export default FaqList;

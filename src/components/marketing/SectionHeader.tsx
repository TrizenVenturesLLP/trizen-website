import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  titleId?: string;
  align?: "left" | "center";
  className?: string;
  /** Kept for API compat - site is light-only */
  tone?: "dark" | "light";
  headingLevel?: 1 | 2;
}

const SectionHeader = ({
  eyebrow,
  title,
  description,
  titleId,
  align = "left",
  className,
  headingLevel = 2,
}: SectionHeaderProps) => {
  const HeadingTag = headingLevel === 1 ? "h1" : "h2";
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-indigo-600">
          {eyebrow}
        </p>
      ) : null}
      <HeadingTag
        id={titleId}
        className="mb-3 text-[26px] font-semibold tracking-[-0.035em] text-zinc-900 md:text-[34px]"
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="text-base leading-[1.55] text-zinc-600">{description}</p>
      )}
    </div>
  );
};

export default SectionHeader;

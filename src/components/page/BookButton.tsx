import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

interface BookButtonProps extends Omit<ButtonProps, "asChild" | "children"> {
  /** Destination - defaults to site contact path */
  to?: string;
  label?: string;
  children?: ReactNode;
  /** External URL instead of internal `to` */
  href?: string;
}

/**
 * Primary “Book a Consultation” CTA with a consistent calendar icon.
 */
const BookButton = ({
  to,
  href,
  label = "Book a Consultation",
  children,
  className,
  size = "lg",
  ...props
}: BookButtonProps) => {
  const content = children ?? (
    <>
      {label}
      <CalendarDays className="h-4 w-4" aria-hidden="true" />
    </>
  );

  return (
    <Button
      asChild
      size={size}
      className={cn("btn-micro btn-book shadow-none", className)}
      {...props}
    >
      {href || !to ? (
        <a href={href ?? siteConfig.consultationHref} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <Link to={to}>{content}</Link>
      )}
    </Button>
  );
};

export default BookButton;

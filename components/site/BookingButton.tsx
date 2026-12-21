import { Icon } from "@/components/icons";
import { siteConfig } from "@/lib/site";

type BookingButtonProps = {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  showIcon?: boolean;
  onClick?: () => void;
};

const sizeClasses: Record<NonNullable<BookingButtonProps["size"]>, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-4 text-base sm:px-7",
};

export function BookingButton({
  label = "Book a free audit",
  size = "md",
  className = "",
  showIcon = true,
  onClick,
}: BookingButtonProps) {
  return (
    <a
      href={siteConfig.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`btn-primary group text-center ${sizeClasses[size]} ${className}`}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {label}
        {showIcon ? (
          <Icon
            name="arrow-up-right"
            strokeWidth={2}
            className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        ) : null}
      </span>
    </a>
  );
}

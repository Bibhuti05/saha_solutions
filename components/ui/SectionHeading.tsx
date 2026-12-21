import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <p
        className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-mist-400 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span
          aria-hidden="true"
          className="h-px w-8 shrink-0 bg-gradient-to-r from-sage to-mint"
        />
        {eyebrow}
        {centered ? (
          <span
            aria-hidden="true"
            className="h-px w-8 shrink-0 bg-gradient-to-l from-sage to-mint"
          />
        ) : null}
      </p>
      <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.02em] text-white">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-mist-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

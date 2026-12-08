import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  tone?: "ink" | "inverse";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  className,
  tone = "ink",
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <div className="flex items-baseline gap-4">
        <span
          aria-hidden="true"
          className={cn(
            "font-mono text-[0.6875rem] tracking-[0.18em]",
            tone === "ink" ? "text-slate/60" : "text-limestone/50",
          )}
        >
          {index}
        </span>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      </div>
      <h2
        className={cn(
          "mt-6 font-display text-[clamp(1.75rem,3.4vw,2.85rem)] font-medium leading-[1.06] tracking-[-0.025em]",
          tone === "ink" ? "text-ink" : "text-limestone",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-[1.0625rem] leading-[1.7]",
            tone === "ink" ? "text-slate" : "text-limestone/70",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

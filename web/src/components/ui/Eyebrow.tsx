import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  tone?: "ink" | "inverse";
}

export function Eyebrow({ children, className, tone = "ink" }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.2em]",
        tone === "ink" ? "text-navy" : "text-gold",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-6",
          tone === "ink" ? "bg-navy" : "bg-gold",
        )}
      />
      {children}
    </p>
  );
}

import { cn } from "@/lib/cn";

interface FactPlaceholderProps {
  children: React.ReactNode;
  note: string;
  className?: string;
}

/**
 * Marks a figure the company profile states inconsistently or that still needs
 * sign-off. Visible on the page so nothing unverified ships silently.
 */
export function FactPlaceholder({
  children,
  note,
  className,
}: FactPlaceholderProps) {
  return (
    <span
      data-placeholder="fact"
      className={cn(
        "cursor-help border-b border-dashed border-gold decoration-gold",
        className,
      )}
      title={note}
    >
      {children}
      <span className="sr-only"> ({note})</span>
    </span>
  );
}

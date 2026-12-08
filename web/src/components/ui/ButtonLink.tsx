import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "inverse";
  className?: string;
  onClick?: () => void;
}

/**
 * Composes HeroUI's button styles onto a Next `Link` so navigation stays a
 * real anchor instead of a button wrapped in one.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "button",
        variant === "outline" ? "button--outline" : "button--primary",
        "h-12 rounded-none px-6 font-mono text-[0.6875rem] uppercase tracking-[0.18em] md:h-12",
        variant === "outline" && "border border-cement text-ink",
        variant === "inverse" &&
          "border border-limestone/35 bg-transparent text-limestone hover:border-gold hover:text-gold",
        className,
      )}
    >
      {children}
    </Link>
  );
}

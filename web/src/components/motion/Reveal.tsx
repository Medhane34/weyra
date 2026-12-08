"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { onEnterView } from "@/lib/in-view";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Milliseconds of lead-in, used for 60ms list staggering. */
  delay?: number;
  /** Travel distance in px; 0 for opacity-only fades. */
  distance?: number;
}

type RevealState = "idle" | "hidden" | "shown";

/** Stagger lead-in ceiling, so lists never feel stalled. */
const MAX_DELAY = 160;

/**
 * Entrance reveal for a block of page content.
 *
 * The content is visible in the server-rendered HTML and is never gated on
 * JavaScript. Once the page hydrates, only blocks that start below the fold are
 * marked hidden, and each one is shown on the first scroll that brings it into
 * view. With reduced motion nothing is hidden in the first place.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  distance = 14,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("idle");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen at load: show it now, with no hydration-sized wait.
    // Only blocks that start completely below the fold are ever hidden, so a
    // partially visible block never fades out from under the reader.
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");

    return onEnterView(element, () => setState("shown"));
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", className)}
      data-reveal={state === "idle" ? undefined : state}
      style={
        {
          "--reveal-delay": `${Math.min(delay, MAX_DELAY)}ms`,
          "--reveal-distance": `${distance}px`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

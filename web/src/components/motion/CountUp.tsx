"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { onEnterView } from "@/lib/in-view";

interface CountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

/**
 * Signature moment for the credibility band: the number counts once when it
 * enters the viewport, then stays put. The final figure is what the server
 * renders, so the band reads before any JavaScript runs, and a figure that is
 * already on screen never flashes back to zero.
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 900,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const finalText = `${prefix}${format(value, decimals)}${suffix}`;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen: the rendered figure is the answer, no count needed.
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    let frame = 0;

    const stop = onEnterView(element, () => {
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(progress < 1 ? value * eased : value);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };

      setDisplay(0);
      frame = requestAnimationFrame(tick);
    });

    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={cn(className)}>
      <span aria-hidden="true">
        {prefix}
        {format(display, decimals)}
        {suffix}
      </span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
}

function format(value: number, decimals: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

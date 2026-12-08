"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import type { Milestone } from "@/lib/content/about";

/**
 * About-page signature moment: the story rail draws itself down the milestone
 * list as the section is read. With reduced motion the rail is simply present.
 */
export function StoryRail({ milestones }: { milestones: Milestone[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.35,
  });

  return (
    <ol ref={ref} className="relative pl-9">
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-[3px] top-2 w-px bg-cement"
      />
      <motion.span
        aria-hidden="true"
        className="absolute bottom-2 left-[3px] top-2 w-px origin-top bg-navy"
        style={{ scaleY: reduce ? 1 : progress }}
      />

      {milestones.map((milestone) => (
        <li key={milestone.title} className="relative pb-9 last:pb-0">
          <span
            aria-hidden="true"
            className="absolute -left-9 top-[0.45rem] flex h-2 w-2 items-center justify-center"
          >
            <span className="h-1.5 w-1.5 bg-navy" />
          </span>
          <p className="font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-slate/60">
            {milestone.label}
          </p>
          <h3 className="mt-2 font-display text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-ink">
            {milestone.title}
          </h3>
          <p className="mt-2 max-w-sm text-[0.9375rem] leading-[1.65] text-slate">
            {milestone.body}
          </p>
        </li>
      ))}
    </ol>
  );
}

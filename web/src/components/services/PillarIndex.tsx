"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { pillars } from "@/lib/content/services";

/**
 * Services signature moment: the image window follows the pillar being read.
 * The active row is the last one to cross the reading line, and the panel
 * crossfades to that pillar’s photograph. With reduced motion the swap is
 * instant rather than animated.
 */
export function PillarIndex() {
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let timer = 0;

    const measure = () => {
      timer = 0;
      const readingLine = window.innerHeight * 0.45;
      let next = 0;
      rowRefs.current.forEach((row, index) => {
        if (row && row.getBoundingClientRect().top < readingLine) next = index;
      });
      setActive(next);
    };

    const schedule = () => {
      if (timer) return;
      timer = window.setTimeout(measure, 90);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.clearTimeout(timer);
    };
  }, []);

  const current = pillars[active];

  return (
    <section
      id="what-we-offer"
      className="scroll-mt-24 border-b border-cement bg-limestone"
    >
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="02"
                eyebrow="What we offer"
                title="Four pillars. One group behind each."
                description="Each is a business in its own right. The advantage is what sits behind it: a group that can finance a project, build it, supply the materials and run the land it stands on."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                Clients usually arrive through one pillar and stay for the
                others. Read down, or jump to the detail.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <ol className="lg:col-span-7">
            {pillars.map((pillar, index) => (
              <li
                key={pillar.id}
                ref={(node) => {
                  rowRefs.current[index] = node;
                }}
                className={cn(
                  "border-t border-cement py-9 transition-opacity duration-500 motion-reduce:transition-none lg:py-10",
                  active === index ? "lg:opacity-100" : "lg:opacity-45",
                )}
              >
                <Link href={`#${pillar.id}`} className="group block">
                  <div className="flex items-baseline gap-4">
                    <span
                      aria-hidden="true"
                      className="font-mono text-[0.625rem] tracking-[0.18em] text-slate/60"
                    >
                      {pillar.number}
                    </span>
                    <h3 className="font-display text-[clamp(1.375rem,2.2vw,1.875rem)] font-medium leading-[1.1] tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-navy">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-xl text-[0.9375rem] leading-[1.7] text-slate">
                    {pillar.short}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                    {pillar.capabilities.slice(0, 3).map((capability) => (
                      <li
                        key={capability.title}
                        className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-slate/60"
                      >
                        {capability.title}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-navy">
                    Read the detail
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &#8594;
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-cement">
                {pillars.map((pillar, index) => (
                  <Image
                    key={pillar.id}
                    src={pillar.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    aria-hidden="true"
                    className={cn(
                      "object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none",
                      active === index ? "opacity-100" : "opacity-0",
                    )}
                  />
                ))}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-5 pt-16"
                >
                  <div>
                    <p className="font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-gold">
                      {current.number}
                    </p>
                    <p className="mt-1.5 font-display text-[1rem] font-medium leading-snug text-limestone">
                      {current.title}
                    </p>
                  </div>
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-limestone/60">
                    {String(active + 1).padStart(2, "0")} / 04
                  </p>
                </div>
              </div>
              <p className="mt-3 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/60">
                Illustrative imagery — to be replaced with approved Weyra
                photography
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

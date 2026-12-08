"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { onEnterView } from "@/lib/in-view";
import { cn } from "@/lib/cn";
import {
  structureCentre,
  structureInputs,
  structureOutput,
} from "@/lib/content/partnerships";

type DrawState = "idle" | "hidden" | "drawn";

const line =
  "bg-limestone/25 transition-transform duration-700 ease-out motion-reduce:transition-none";

const scale = (state: DrawState, axis: "x" | "y") => {
  const hidden = axis === "x" ? "scale-x-0" : "scale-y-0";
  const drawn = axis === "x" ? "scale-x-100" : "scale-y-100";
  return state === "hidden" ? hidden : drawn;
};

/** Staggered draw-in, keyed to the three inputs. */
const stubDelay = ["delay-[0ms]", "delay-[120ms]", "delay-[240ms]"];

/**
 * Partnerships signature moment: the structure draws itself.
 *
 * Connector rules scale out from the input nodes into the group, then out to the
 * delivered asset. The diagram is complete in the server-rendered HTML; the
 * draw-in is only applied once the block is known to be below the fold, and it
 * is skipped entirely under reduced motion.
 */
export function StructureDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<DrawState>("idle");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");
    return onEnterView(element, () => setState("drawn"));
  }, []);

  return (
    <section
      data-surface="dark"
      className="border-b border-ink bg-ink text-limestone"
    >
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="03"
                eyebrow="How it is structured"
                title="One group at the centre of the structure."
                description="A partnership with Weyra is not a contract at the end of a chain. Capital, the promoter and the supply chain meet at one delivery group, which stays answerable from feasibility to handover."
                tone="inverse"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-limestone/20 pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-limestone/50">
                Three inputs, one delivery group, one asset at the end.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={60}>
          <div ref={ref} className="mt-16">
            {/* Desktop structure */}
            <div className="hidden lg:grid lg:grid-cols-[1fr_2.5rem_auto_2.5rem_1fr] lg:items-stretch">
              <ul className="grid grid-rows-3 gap-3">
                {structureInputs.map((node, index) => (
                  <li
                    key={node.id}
                    className="border border-limestone/20 px-5 py-4"
                  >
                    <p className="font-display text-[1rem] font-medium leading-snug tracking-[-0.01em] text-limestone">
                      {node.label}
                    </p>
                    <p className="mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-limestone/45">
                      {node.detail}
                    </p>
                  </li>
                ))}
              </ul>

              <div
                aria-hidden="true"
                className="relative grid grid-rows-3 gap-3"
              >
                {structureInputs.map((node, index) => (
                  <div key={node.id} className="flex items-center">
                    <div
                      className={cn(
                        "h-px w-full origin-left",
                        line,
                        scale(state, "x"),
                        stubDelay[index],
                      )}
                    />
                  </div>
                ))}
                <div
                  className={cn(
                    "absolute right-0 top-[16.667%] h-[66.666%] w-px origin-top delay-[360ms]",
                    line,
                    scale(state, "y"),
                  )}
                />
              </div>

              <div className="self-center border border-gold/40 bg-navy px-8 py-7 text-center">
                <p className="font-display text-[1.375rem] font-medium leading-tight tracking-[-0.02em] text-limestone">
                  {structureCentre.label}
                </p>
                <p className="mt-3 font-mono text-[0.5rem] uppercase leading-[1.8] tracking-[0.16em] text-gold/80">
                  {structureCentre.detail}
                </p>
              </div>

              <div aria-hidden="true" className="flex items-center">
                <div
                  className={cn(
                    "h-px w-full origin-left delay-[520ms]",
                    line,
                    scale(state, "x"),
                  )}
                />
              </div>

              <div className="self-center border border-limestone/20 px-5 py-4">
                <p className="font-display text-[1rem] font-medium leading-snug tracking-[-0.01em] text-limestone">
                  {structureOutput.label}
                </p>
                <p className="mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-limestone/45">
                  {structureOutput.detail}
                </p>
              </div>
            </div>

            {/* Stacked structure for narrow screens */}
            <div className="lg:hidden">
              <ul className="grid gap-3">
                {structureInputs.map((node) => (
                  <li
                    key={node.id}
                    className="border border-limestone/20 px-5 py-4"
                  >
                    <p className="font-display text-[1rem] font-medium leading-snug tracking-[-0.01em] text-limestone">
                      {node.label}
                    </p>
                    <p className="mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-limestone/45">
                      {node.detail}
                    </p>
                  </li>
                ))}
              </ul>
              <div
                aria-hidden="true"
                className="mx-auto my-3 h-8 w-px bg-limestone/25"
              />
              <div className="border border-gold/40 bg-navy px-6 py-6 text-center">
                <p className="font-display text-[1.25rem] font-medium leading-tight tracking-[-0.02em] text-limestone">
                  {structureCentre.label}
                </p>
                <p className="mt-2 font-mono text-[0.5rem] uppercase leading-[1.8] tracking-[0.16em] text-gold/80">
                  {structureCentre.detail}
                </p>
              </div>
              <div
                aria-hidden="true"
                className="mx-auto my-3 h-8 w-px bg-limestone/25"
              />
              <div className="border border-limestone/20 px-5 py-4">
                <p className="font-display text-[1rem] font-medium leading-snug tracking-[-0.01em] text-limestone">
                  {structureOutput.label}
                </p>
                <p className="mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-limestone/45">
                  {structureOutput.detail}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-limestone/15 pt-5 sm:flex-row sm:items-center sm:gap-10">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-gold">
                One accountable counterparty
              </p>
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-limestone/50">
                Feasibility through handover
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

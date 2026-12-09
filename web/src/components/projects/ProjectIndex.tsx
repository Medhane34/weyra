"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import {
  projectCountries,
  projectSectors,
  projects,
  type Project,
} from "@/lib/content/projects";

const ALL = "all";

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

const statusTone: Record<Project["statusTone"], string> = {
  active: "border-navy/30 text-navy",
  pipeline: "border-cement text-slate",
  confirm: "border-gold/70 text-slate",
};

const statusDot: Record<Project["statusTone"], string> = {
  active: "bg-navy",
  pipeline: "bg-slate/50",
  confirm: "bg-gold",
};

/**
 * Projects signature moment: the index reflows.
 *
 * Every record is server-rendered in full. Filtering re-sorts the list with a
 * layout transition, and a record opens its detail in place rather than
 * navigating away. Filter state is mirrored into the URL so a narrowed view can
 * be shared.
 */
export function ProjectIndex() {
  const reduceMotion = useReducedMotion();
  const [sector, setSector] = useState<string>(ALL);
  const [country, setCountry] = useState<string>(ALL);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextSector = params.get("sector");
    const nextCountry = params.get("country");
    if (nextSector && projectSectors.some((item) => item.slug === nextSector)) {
      setSector(nextSector);
    }
    if (nextCountry && projectCountries.some((item) => item.slug === nextCountry)) {
      setCountry(nextCountry);
    }
  }, []);

  const visible = useMemo(
    () =>
      projects.filter(
        (project) =>
          (sector === ALL || project.sectors.includes(sector)) &&
          (country === ALL || project.countries.includes(country)),
      ),
    [sector, country],
  );

  const syncUrl = (nextSector: string, nextCountry: string) => {
    const params = new URLSearchParams();
    if (nextSector !== ALL) params.set("sector", nextSector);
    if (nextCountry !== ALL) params.set("country", nextCountry);
    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      query ? `${window.location.pathname}?${query}` : window.location.pathname,
    );
  };

  const chooseSector = (next: string) => {
    setSector(next);
    setOpen(null);
    syncUrl(next, country);
  };

  const chooseCountry = (next: string) => {
    setCountry(next);
    setOpen(null);
    syncUrl(sector, next);
  };

  const duration = reduceMotion ? 0 : 0.42;

  return (
    <section id="portfolio" className="scroll-mt-24 border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="02"
                eyebrow="The portfolio"
                title="Selected projects, in full."
                description="Each record carries its own scope, client context and outcome, so nothing here depends on a click to be understood. Narrow the list by sector or country; open a record to read the detail in place."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                Where a figure is unconfirmed, the record says so rather than
                rounding up.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={60}>
          <div className="mt-12 grid gap-6 border-y border-cement py-5 lg:grid-cols-12 lg:gap-10">
            <div
              role="group"
              aria-label="Filter projects by sector"
              className="lg:col-span-8"
            >
              <div className="flex gap-5 overflow-x-auto pb-1">
                <span className="shrink-0 pt-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-slate/50">
                  Sector
                </span>
                <div className="flex gap-1.5">
                  <FilterButton
                    label="All"
                    active={sector === ALL}
                    onClick={() => chooseSector(ALL)}
                  />
                  {projectSectors.map((item) => (
                    <FilterButton
                      key={item.slug}
                      label={item.label}
                      active={sector === item.slug}
                      onClick={() => chooseSector(item.slug)}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div
              role="group"
              aria-label="Filter projects by country"
              className="lg:col-span-4"
            >
              <div className="flex gap-5 overflow-x-auto pb-1">
                <span className="shrink-0 pt-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-slate/50">
                  Country
                </span>
                <div className="flex gap-1.5">
                  <FilterButton
                    label="All"
                    active={country === ALL}
                    onClick={() => chooseCountry(ALL)}
                  />
                  {projectCountries.map((item) => (
                    <FilterButton
                      key={item.slug}
                      label={item.label}
                      active={country === item.slug}
                      onClick={() => chooseCountry(item.slug)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <p
          aria-live="polite"
          className="mt-5 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-slate/60"
        >
          Showing {String(visible.length).padStart(2, "0")} of{" "}
          {String(projects.length).padStart(2, "0")} records
        </p>

        <motion.ul layout={!reduceMotion} className="mt-8">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((project) => {
              const isOpen = open === project.id;
              return (
                <motion.li
                  key={project.id}
                  id={project.id}
                  layout={!reduceMotion}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration, ease: EASE }}
                  className="scroll-mt-28 border-t border-cement"
                >
                  <article className="grid gap-0 lg:grid-cols-12">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-cement lg:col-span-4 lg:aspect-auto lg:min-h-[300px]">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 32vw, 100vw"
                        className="object-cover"
                      />
                      <p className="absolute left-4 top-4 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-limestone/90 mix-blend-difference">
                        {project.number}
                      </p>
                    </div>

                    <div className="py-7 lg:col-span-8 lg:pl-10 lg:pr-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-navy">
                          {project.sectorLine}
                        </span>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.14em]",
                            statusTone[project.statusTone],
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "inline-block h-1 w-1",
                              statusDot[project.statusTone],
                            )}
                          />
                          {project.status}
                        </span>
                      </div>

                      <h3 className="mt-4 max-w-2xl font-display text-[clamp(1.25rem,2.1vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-2 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/70">
                        {project.location}
                      </p>
                      <p className="mt-4 max-w-2xl text-[0.9375rem] leading-[1.7] text-slate">
                        {project.summary}
                      </p>

                      <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-cement pt-4 sm:grid-cols-3">
                        {project.figures.map((figure) => (
                          <div key={figure.label}>
                            <dt className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-slate/55">
                              {figure.label}
                            </dt>
                            <dd className="mt-1.5 font-mono text-[0.6875rem] uppercase leading-snug tracking-[0.1em] text-ink">
                              {figure.note ? (
                                <FactPlaceholder note={figure.note}>
                                  {figure.value}
                                </FactPlaceholder>
                              ) : (
                                figure.value
                              )}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`${project.id}-detail`}
                        onClick={() => setOpen(isOpen ? null : project.id)}
                        className="group mt-6 inline-flex items-center gap-3 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-navy transition-colors duration-200 hover:text-ink"
                      >
                        {isOpen ? "Close the record" : "Open the record"}
                        <span
                          aria-hidden="true"
                          className="relative inline-flex h-3 w-3 items-center justify-center"
                        >
                          <span className="absolute h-px w-3 bg-current" />
                          <span
                            className={cn(
                              "absolute h-3 w-px bg-current transition-transform duration-300",
                              isOpen && "scale-y-0",
                            )}
                          />
                        </span>
                      </button>
                    </div>
                  </article>

                  <div id={`${project.id}-detail`}>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          key="detail"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-cement bg-chalk lg:pl-[calc(33.333%_+_2.5rem)]">
                            <div className="grid gap-8 px-0 py-8 lg:grid-cols-12 lg:pr-2">
                              <div className="lg:col-span-7">
                                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-navy">
                                  Scope
                                </p>
                                <ul className="mt-4 space-y-3">
                                  {project.detail.scope.map((line) => (
                                    <li
                                      key={line}
                                      className="flex gap-3 text-[0.9375rem] leading-[1.6] text-slate"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-2 inline-block h-px w-4 shrink-0 bg-navy/50"
                                      />
                                        {line}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="space-y-6 lg:col-span-5">
                                {/*
                                 * Client context block is hidden from visitors
                                 * until the group confirms the client and
                                 * programme. Delete the comment marks around
                                 * this block to show it again.
                                 *
                                <div>
                                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-navy">
                                    Client context
                                  </p>
                                  <p className="mt-3 text-[0.875rem] leading-[1.7] text-slate">
                                    {project.detail.clientNote ? (
                                      <FactPlaceholder
                                        note={project.detail.clientNote}
                                      >
                                        {project.detail.client}
                                      </FactPlaceholder>
                                    ) : (
                                      project.detail.client
                                    )}
                                  </p>
                                </div>
                                */}
                                <div>
                                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-navy">
                                    What it left behind
                                  </p>
                                  <p className="mt-3 text-[0.875rem] leading-[1.7] text-slate">
                                    {project.detail.outcomeNote ? (
                                      <FactPlaceholder
                                        note={project.detail.outcomeNote}
                                      >
                                        {project.detail.outcome}
                                      </FactPlaceholder>
                                    ) : (
                                      project.detail.outcome
                                    )}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        {visible.length === 0 ? (
          <p className="border-t border-cement py-10 text-[0.9375rem] leading-[1.7] text-slate">
            No records match that combination yet. Widen the filter, or tell us
            what you are looking for — the portfolio is broader than what is
            published here.
          </p>
        ) : null}

        <p className="mt-6 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/55">
          A fuller project archive is in preparation.
        </p>
      </Container>
    </section>
  );
}

interface FilterButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function FilterButton({ label, active, onClick }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "shrink-0 border px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] transition-colors duration-200",
        active
          ? "border-ink bg-ink text-limestone"
          : "border-cement text-slate hover:border-slate/50 hover:text-ink",
      )}
    >
      {label}
    </button>
  );
}

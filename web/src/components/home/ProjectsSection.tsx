import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { featuredProjects } from "@/lib/content/home";

export function ProjectsSection() {
  const [lead, ...others] = featuredProjects;

  return (
    <section id="projects" className="scroll-mt-24 border-b border-cement bg-chalk">
      <Container className="py-20 lg:py-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeader
              index="03"
              eyebrow="Selected work"
              title="Projects that define what we can carry."
            />
          </Reveal>
          <Reveal delay={80}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-slate transition-colors duration-200 hover:text-navy"
            >
              View all projects
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &#8594;
              </span>
            </Link>
          </Reveal>
        </div>

        <Reveal delay={60}>
          <article className="mt-12 grid items-stretch gap-0 border border-cement bg-limestone lg:grid-cols-12">
            <div className="relative min-h-[280px] overflow-hidden bg-cement lg:col-span-7">
              <Image
                src={lead.image}
                alt={lead.imageAlt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-8 p-6 lg:col-span-5 lg:p-8">
              <div>
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-navy">
                  {lead.sector}
                </p>
                <h3 className="mt-4 font-display text-[1.375rem] font-medium leading-[1.2] tracking-[-0.02em] text-ink">
                  {lead.title}
                </h3>
                <p className="mt-2 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/70">
                  {lead.location}
                </p>
                <p className="mt-4 text-[0.9375rem] leading-[1.7] text-slate">
                  {lead.summary}
                </p>
              </div>
              <div className="border-t border-cement pt-4">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink">
                  {lead.factNote ? (
                    <FactPlaceholder note={lead.factNote}>
                      {lead.meta}
                    </FactPlaceholder>
                  ) : (
                    lead.meta
                  )}
                </p>
                <Link
                  href={`/projects#${lead.id}`}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-navy transition-colors duration-200 hover:text-ink"
                >
                  Project record
                  <span aria-hidden="true">&#8594;</span>
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {others.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <article className="group flex h-full flex-col border border-cement bg-limestone">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-cement">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                  <div>
                    <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-navy">
                      {project.sector}
                    </p>
                    <h3 className="mt-3 font-display text-[1.125rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/70">
                      {project.location}
                    </p>
                    <p className="mt-3 text-[0.875rem] leading-[1.7] text-slate">
                      {project.summary}
                    </p>
                  </div>
                  <p className="border-t border-cement pt-4 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-ink">
                    {project.factNote ? (
                      <FactPlaceholder note={project.factNote}>
                        {project.meta}
                      </FactPlaceholder>
                    ) : (
                      project.meta
                    )}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

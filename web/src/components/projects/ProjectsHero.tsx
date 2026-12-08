import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { projectStats } from "@/lib/content/projects";

export function ProjectsHero() {
  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden bg-ink text-limestone"
    >
      <Image
        src="/images/project-hero.jpg"
        alt="Illustrative view of a construction site at first light, with a tower crane and a building frame against the dawn sky"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/85" />

      <Container className="pb-16 pt-24 lg:pb-20 lg:pt-32">
        <Reveal>
          <Eyebrow tone="inverse">Selected works · 2019 — present</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.3rem,5.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-limestone">
            Work that stands in the ground.
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-8 max-w-2xl text-[1.0625rem] leading-[1.75] text-limestone/80">
            A national university in Bor. Road corridors and dry port capacity
            in South Sudan. Four agro estates and a materials programme across
            three markets. These are the mandates behind the claims — with the
            numbers that can be verified and the ones still to be confirmed.
          </p>
        </Reveal>
      </Container>

      <Container className="pb-10 lg:pb-14">
        <Reveal delay={160}>
          <ul className="grid gap-px border-t border-limestone/15 sm:grid-cols-2 lg:grid-cols-4">
            {projectStats.map((stat) => (
              <li
                key={stat.label}
                className="border-b border-limestone/15 py-5 sm:border-r sm:pr-6 sm:last:border-r-0 lg:py-7"
              >
                <p className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-none tracking-[-0.03em] text-gold">
                  {stat.note ? (
                    <FactPlaceholder note={stat.note}>{stat.value}</FactPlaceholder>
                  ) : (
                    stat.value
                  )}
                </p>
                <p className="mt-3 max-w-[16rem] font-mono text-[0.5625rem] uppercase leading-[1.8] tracking-[0.16em] text-limestone/60">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

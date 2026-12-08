import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";

export function AboutHero() {
  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden bg-ink text-limestone"
    >
      <Image
        src="/images/project-roads.jpg"
        alt="Illustrative photograph of a paved road corridor under construction at dusk"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/80" />

      <Container className="py-24 lg:py-36">
        <Reveal>
          <Eyebrow tone="inverse">About the group</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.4rem,6vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.035em] text-limestone">
            Rooted in East Africa.
            <br />
            Built for impact.
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-8 max-w-2xl text-[1.0625rem] leading-[1.75] text-limestone/80">
            Weyra Group is an East African group of private limited companies
            working across construction, project financing, agro-industry and
            bulk trade. What began as a single undertaking in Ethiopia now runs
            in three countries — and the standard has not moved.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <ButtonLink href="/projects">View our projects</ButtonLink>
            <ButtonLink href="/#contact" variant="inverse">
              Talk to the group
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-14 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-limestone/45">
            Illustrative imagery — to be replaced with approved Weyra site
            photography
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

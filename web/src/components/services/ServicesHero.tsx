import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { pillars } from "@/lib/content/services";

export function ServicesHero() {
  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden bg-ink text-limestone"
    >
      <Image
        src="/images/hero-infrastructure.jpg"
        alt="A highway bridge under construction across a green East African valley at sunrise"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/80" />

      <Container className="py-24 lg:py-32">
        <Reveal>
          <Eyebrow tone="inverse">Our services</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.3rem,5.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-limestone">
            Comprehensive solutions across construction, financing and
            agro-industry.
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-8 max-w-2xl text-[1.0625rem] leading-[1.75] text-limestone/80">
            One group across five services: we study a project before it is
            built, import and export the materials and commodities it runs on,
            construct it, structure the finance behind it and run agro estates
            at scale. Most mandates begin with one of them and grow into
            another.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <ButtonLink href="#contact">Discuss your needs</ButtonLink>
            <ButtonLink href="#what-we-offer" variant="inverse">
              See the five pillars
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <ul className="mt-16 grid gap-px border-t border-limestone/15 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <li
                key={pillar.id}
                className="border-b border-limestone/15 sm:border-r sm:last:border-r-0"
              >
                <Link
                  href={`#${pillar.id}`}
                  className="group flex h-full flex-col justify-between gap-6 py-5 sm:pr-6"
                >
                  <span className="font-mono text-[0.625rem] tracking-[0.18em] text-limestone/40">
                    {pillar.number}
                  </span>
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-[0.9375rem] font-medium leading-snug text-limestone transition-colors duration-200 group-hover:text-gold">
                      {pillar.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[0.75rem] text-gold/0 transition-colors duration-200 group-hover:text-gold"
                    >
                      &#8594;
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

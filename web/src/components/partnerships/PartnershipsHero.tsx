import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { credentials } from "@/lib/content/partnerships";

export function PartnershipsHero() {
  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden bg-ink text-limestone"
    >
      <Image
        src="/images/partnership-hero.jpg"
        alt="Illustrative view of two engineers reviewing site drawings at a table on an active construction site"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/85" />

      <Container className="py-24 lg:py-32">
        <Reveal>
          <Eyebrow tone="inverse">
            Partnerships · Joint ventures · Project finance
          </Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.3rem,5.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-limestone">
            Partnerships built to carry weight.
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-8 max-w-2xl text-[1.0625rem] leading-[1.75] text-limestone/80">
            Capital, a project and a supply chain rarely arrive at the same table.
            Weyra is built to sit at that table — testing the business case,
            structuring the finance and then delivering the works, so a partner
            deals with one accountable group instead of three.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <ButtonLink href="#contact">Start a partnership conversation</ButtonLink>
            <ButtonLink href="/projects" variant="inverse">
              See the delivery record
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <ul className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-limestone/15 pt-5">
            {credentials.map((item) => (
              <li
                key={item}
                className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-limestone/50"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

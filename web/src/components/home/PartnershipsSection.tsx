import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { reasons, values } from "@/lib/content/home";

export function PartnershipsSection() {
  return (
    <section
      id="partnerships"
      data-surface="dark"
      className="scroll-mt-24 bg-ink text-limestone"
    >
      <Container className="py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                index="04"
                eyebrow="Why partner with us"
                title="Serious projects need one group that can carry them."
                description="Governments, financiers and joint-venture partners work with us because the commercial, technical and construction conversations happen at the same table."
                tone="inverse"
              />
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-10">
                <ButtonLink href="#contact">Start a conversation</ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="border-t border-limestone/15">
              {reasons.map((reason, index) => (
                <li key={reason.number} className="border-b border-limestone/15">
                  <Reveal delay={index * 60}>
                    <div className="grid gap-4 py-6 sm:grid-cols-[auto_1fr] sm:gap-8">
                      <span className="font-mono text-[0.625rem] tracking-[0.18em] text-gold">
                        {reason.number}
                      </span>
                      <div>
                        <h3 className="font-display text-[1.0625rem] font-medium leading-snug text-limestone">
                          {reason.title}
                        </h3>
                        <p className="mt-2 max-w-lg text-[0.9375rem] leading-[1.7] text-limestone/60">
                          {reason.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal delay={120}>
              <div className="mt-10">
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-limestone/40">
                  Values we hold ourselves to
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {values.map((value) => (
                    <li
                      key={value}
                      className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-limestone/70"
                    >
                      {value}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

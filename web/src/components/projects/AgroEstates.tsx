import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { estates } from "@/lib/content/projects";

export function AgroEstates() {
  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden border-b border-ink bg-ink text-limestone"
    >
      <Image
        src="/images/project-agro.jpg"
        alt="Aerial illustrative view of an irrigated agricultural estate in the Ethiopian highlands"
        fill
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/88" />

      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="04"
                eyebrow="Agro-industry"
                title="Land under development."
                description="Four estates in Ethiopia, each run as part of one chain: land, crop, processing and offtake. The hectare count is the headline; the crops are the asset."
                tone="inverse"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-limestone/20 pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-limestone/50">
                Estate sizes from the 2026 company profile. Crop allocation per
                estate to be confirmed with the group.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-14 grid gap-px border-t border-limestone/15 sm:grid-cols-2 lg:grid-cols-4">
          {estates.map((estate, index) => (
            <li
              key={estate.id}
              className="border-b border-limestone/15 py-7 sm:border-r sm:pr-6 sm:last:border-r-0"
            >
              <Reveal delay={Math.min(index * 50, 150)}>
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-gold">
                  {estate.region}
                </p>
                <h3 className="mt-3 font-display text-[1.25rem] font-medium leading-tight tracking-[-0.02em] text-limestone">
                  {estate.name}
                </h3>
                <p className="mt-5 font-display text-[clamp(1.25rem,2vw,1.625rem)] font-medium leading-none tracking-[-0.03em] text-limestone">
                  {estate.sizeNote ? (
                    <FactPlaceholder note={estate.sizeNote}>
                      {estate.size}
                    </FactPlaceholder>
                  ) : (
                    estate.size
                  )}
                </p>
                <p className="mt-3 font-mono text-[0.5625rem] uppercase leading-[1.8] tracking-[0.14em] text-limestone/55">
                  {estate.crops}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-col gap-6 border-t border-limestone/15 pt-7 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-[0.9375rem] leading-[1.7] text-limestone/70">
              The model is vertical on purpose: the same group develops the land,
              grows the crop, processes it and takes it to market. Quality and
              margin are controlled rather than negotiated between three parties.
            </p>
            <ButtonLink href="/services#agro" variant="inverse">
              Explore agro opportunities
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

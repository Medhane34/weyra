import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { advantages } from "@/lib/content/services";

export function Advantages() {
  return (
    <section className="border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="07"
                eyebrow="Why Weyra"
                title="Why clients and partners work with us."
                description="The same five reasons come up in every discipline, because they are structural rather than promotional."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                One group, one standard — from a feasibility study to a
                cement delivery.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((advantage, index) => (
            <li key={advantage.number}>
              <Reveal
                delay={Math.min(index * 50, 150)}
                className="border-t border-cement pt-5"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.625rem] tracking-[0.18em] text-navy"
                  >
                    {advantage.number}
                  </span>
                  <h3 className="font-display text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {advantage.title}
                  </h3>
                </div>
                <p className="mt-3 text-[0.9375rem] leading-[1.7] text-slate">
                  {advantage.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

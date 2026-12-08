import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { mission, values, vision } from "@/lib/content/about";

export function Principles() {
  return (
    <section className="border-b border-cement bg-chalk">
      <Container className="py-20 lg:py-28">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="What guides us"
            title="A stated purpose, followed on site."
            description="Vision and mission are written down because they are used — in feasibility work, in procurement, in how a site is handed over."
          />
        </Reveal>

        <div className="mt-14 grid gap-px border border-cement bg-cement lg:grid-cols-2">
          <Reveal className="bg-chalk">
            <div className="h-full p-7 lg:p-10">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-navy">
                Vision
              </p>
              <p className="mt-5 font-display text-[clamp(1.25rem,2.1vw,1.75rem)] font-medium leading-[1.35] tracking-[-0.02em] text-ink">
                {vision}
              </p>
            </div>
          </Reveal>
          <Reveal className="bg-chalk" delay={60}>
            <div className="h-full p-7 lg:p-10">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-navy">
                Mission
              </p>
              <p className="mt-5 font-display text-[clamp(1.25rem,2.1vw,1.75rem)] font-medium leading-[1.35] tracking-[-0.02em] text-ink">
                {mission}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div className="mt-16 flex items-baseline justify-between gap-6 border-b border-cement pb-5">
            <h3 className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-slate/70">
              Core values
            </h3>
            <span
              aria-hidden="true"
              className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-slate/50"
            >
              Six commitments
            </span>
          </div>
        </Reveal>

        <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <li key={value.number}>
              <Reveal delay={index * 60} className="border-t border-cement pt-5">
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.625rem] tracking-[0.18em] text-navy"
                  >
                    {value.number}
                  </span>
                  <h4 className="font-display text-[1.125rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {value.title}
                  </h4>
                </div>
                <p className="mt-3 text-[0.9375rem] leading-[1.65] text-slate">
                  {value.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

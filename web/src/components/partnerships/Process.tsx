import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { process } from "@/lib/content/partnerships";

export function Process() {
  return (
    <section className="border-b border-cement bg-chalk">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="07"
                eyebrow="How it starts"
                title="From first conversation to mobilisation."
                description="Four steps, in order. No funnel, no gated brochure — a sequence any counterparty can hold us to."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                Most partnerships begin with a single meeting and a document.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <li key={step.number}>
              <Reveal
                delay={Math.min(index * 50, 150)}
                className="border-t border-cement pt-5"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-[0.625rem] tracking-[0.18em] text-navy"
                >
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.7] text-slate">
                  {step.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={80}>
          <p className="mt-12 max-w-2xl border-t border-cement pt-6 font-serif text-[1.125rem] italic leading-[1.6] text-ink">
            “We answer directly — and we expect to be checked.”
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

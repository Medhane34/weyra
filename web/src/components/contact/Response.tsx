import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { responseSteps } from "@/lib/content/contact";

export function Response() {
  return (
    <section data-surface="dark" className="border-b border-ink bg-ink text-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="06"
                eyebrow="How we respond"
                title="What happens after you write."
                description="Four steps, in order. We would rather set the sequence honestly than promise a reply time the work does not allow."
                tone="inverse"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-limestone/20 pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-limestone/50">
                Duplicate messages to every channel only slow the answer down.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {responseSteps.map((step, index) => (
            <li key={step.number}>
              <Reveal
                delay={Math.min(index * 50, 150)}
                className="border-t border-limestone/15 pt-5"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-[0.625rem] tracking-[0.18em] text-gold"
                >
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-limestone">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.7] text-limestone/70">
                  {step.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={80}>
          <p className="mt-12 max-w-2xl border-t border-limestone/15 pt-6 font-serif text-[1.125rem] italic leading-[1.6] text-limestone/90">
            “Most conversations begin with one meeting and one document.”
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

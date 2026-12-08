import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { leadership } from "@/lib/content/about";

export function Leadership() {
  return (
    <section className="border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-cement">
                <Image
                  src="/images/management-one.jpeg"
                  alt="Illustrative portrait of a Weyra group executive on a construction site, to be replaced with a photograph of the Managing Director"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 font-mono text-[0.5625rem] uppercase leading-relaxed tracking-[0.16em] text-slate/60">
                Illustrative portrait — to be replaced with a photograph of{" "}
                {leadership.name} before launch
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <Reveal delay={60}>
              <SectionHeader
                index="04"
                eyebrow="Leadership"
                title="A message from our Managing Director."
              />
            </Reveal>

            <Reveal delay={100}>
              <blockquote className="mt-10 max-w-2xl border-l-2 border-navy pl-6">
                <p className="font-serif text-[clamp(1.375rem,2.4vw,1.875rem)] italic leading-[1.45] text-ink">
                  “{leadership.quote}”
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-8 max-w-2xl space-y-5 text-[1.0625rem] leading-[1.75] text-slate">
                {leadership.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-9 flex items-center gap-4 border-t border-cement pt-6">
                <span aria-hidden="true" className="h-px w-8 bg-gold" />
                <div>
                  <p className="font-display text-[1rem] font-medium leading-tight text-ink">
                    {leadership.name}
                  </p>
                  <p className="mt-1 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-slate/70">
                    {leadership.role}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

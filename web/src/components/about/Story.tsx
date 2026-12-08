import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { StoryRail } from "@/components/about/StoryRail";
import { milestones } from "@/lib/content/about";

export function Story() {
  return (
    <section className="border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeader
                index="02"
                eyebrow="Our story"
                title="From humble beginnings to a regional presence."
              />
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-8 max-w-xl space-y-5 text-[1.0625rem] leading-[1.75] text-slate">
                <p>
                  A journey of a thousand miles begins with a single step. Ours
                  began in Ethiopia two decades ago, with the ordinary work of
                  getting products and services delivered and paid for. Repeat
                  business built the company; the company then built the group.
                </p>
                <p>
                  Weyra is structured as a corporate group of private limited
                  companies. Construction, construction management and
                  consultancy grew alongside agriculture, agro-processing, hotel
                  and tourism, mining, energy and logistics. Each line of
                  business had to stand on its own before it was allowed to
                  lean on the others.
                </p>
                <p>
                  From Ethiopia the group expanded into Uganda and South Sudan,
                  assembling the mix that defines it now: a contractor that can
                  also finance, a trader that understands the sites its
                  materials end up on, and an agro-industrial operator working
                  at estate scale.
                </p>
                <p className="font-serif text-[1.25rem] italic leading-[1.6] text-ink">
                  “Our past success is the energy for our future journey.”
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pl-6">
            <Reveal delay={120}>
              <p className="mb-8 flex items-baseline gap-4 border-b border-cement pb-5">
                <span
                  aria-hidden="true"
                  className="font-mono text-[0.625rem] tracking-[0.18em] text-slate/60"
                >
                  02.1
                </span>
                <span className="font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-slate/70">
                  Milestones
                </span>
              </p>
            </Reveal>
            <StoryRail milestones={milestones} />
          </div>
        </div>
      </Container>
    </section>
  );
}

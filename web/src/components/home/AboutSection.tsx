import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";

const background = [
  { label: "Beginning", value: "Ethiopia, over two decades of trading and delivery" },
  { label: "Structure", value: "A group of private limited companies" },
  { label: "Sectors", value: "Construction, agro, tourism, mining, energy, logistics" },
  { label: "Base", value: "Kampala, Uganda — with Addis Ababa operations" },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                index="01"
                eyebrow="Who we are"
                title="A diversified group building real assets across East Africa."
              />
            </Reveal>
            <Reveal delay={80}>
              <div className="relative mt-10 aspect-[4/5] w-full overflow-hidden bg-cement">
                <Image
                  src="/images/management-one.jpeg"
                  alt="Illustrative portrait of a Weyra group executive holding a hard hat on a construction site"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <Reveal delay={60}>
              <div className="space-y-5 text-[1.0625rem] leading-[1.75] text-slate">
                <p>
                  Weyra Group began with a single undertaking in Ethiopia and
                  grew into a multi-country group operating across construction,
                  agriculture, tourism and trade. Our work now spans roads,
                  bridges, universities and real estate on one side, and
                  large-scale crop development and commodity supply on the other.
                </p>
                <p>
                  What holds it together is a bias toward delivery: feasibility,
                  finance, design and construction handled by teams that answer
                  to the same management. We build with local labour, document
                  quality at every stage, and plan for the asset to keep working
                  long after handover.
                </p>
                <p className="font-serif text-[1.25rem] italic leading-[1.6] text-ink">
                  “Our beginning was humble. Two decades on, we are one of the
                  notable groups in East Africa — and still building.”
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-cement pt-8 sm:grid-cols-2">
                {background.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-slate/70">
                      {item.label}
                    </dt>
                    <dd className="mt-2 text-[0.9375rem] leading-snug text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-10">
                <ButtonLink href="/about" variant="outline">
                  More about the group
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

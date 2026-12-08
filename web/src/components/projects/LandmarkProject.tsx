import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { projects } from "@/lib/content/projects";

const landmark = projects[0];

const facts = [
  {
    label: "Client context",
    value: "Ministry of Education, South Sudan",
  },
  {
    label: "Programme",
    value: "USD 869M, promoted by Intertorco Europe Ltd",
  },
  {
    label: "Weyra scope",
    value: "USD 417M subcontracted campus expansion",
  },
];

export function LandmarkProject() {
  return (
    <section
      data-surface="dark"
      className="border-b border-ink bg-ink text-limestone"
    >
      <Container className="py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <figure>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-limestone/10">
                  <Image
                    src={landmark.image}
                    alt={landmark.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-limestone/45">
                  Illustrative imagery — to be replaced with approved Weyra
                  photography
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={60}>
              <div className="flex items-baseline gap-4">
                <span
                  aria-hidden="true"
                  className="font-mono text-[0.6875rem] tracking-[0.18em] text-limestone/50"
                >
                  03
                </span>
                <Eyebrow tone="inverse">Landmark project</Eyebrow>
              </div>
              <h2 className="mt-6 max-w-lg font-display text-[clamp(1.875rem,3.4vw,2.85rem)] font-medium leading-[1.04] tracking-[-0.03em] text-limestone">
                A national university, delivered at scale.
              </h2>
              <p className="mt-6 max-w-lg text-[1.0625rem] leading-[1.7] text-limestone/70">
                The expansion of Dr. John Garang Memorial University in Bor is
                the group’s largest secured mandate: a campus programme inside a
                multi-donor package, run by a contractor working two borders from
                home.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <dl className="mt-9 border-t border-limestone/15">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid gap-1 border-b border-limestone/15 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-gold sm:col-span-4 sm:pt-1">
                      {fact.label}
                    </dt>
                    <dd className="text-[0.9375rem] leading-[1.6] text-limestone/80 sm:col-span-8">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-8">
                <ButtonLink href="#contact" variant="inverse">
                  Discuss a project of this scale
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

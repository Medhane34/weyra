import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";

const glance = [
  { label: "Registered", value: "Grade I general contractor" },
  { label: "Operations", value: "Ethiopia · Uganda · South Sudan" },
  { label: "Capability", value: "Construction · Finance · Agro · Trade" },
  { label: "Market access", value: "COMESA · AGOA" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-cement">
      <Container className="pt-14 pb-10 lg:pt-20 lg:pb-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Weyra Group · East Africa</Eyebrow>
            </Reveal>

            <Reveal delay={60}>
              <h1
                id="hero-heading"
                className="mt-8 font-display text-[clamp(2.75rem,6.4vw,5.25rem)] font-medium leading-[0.94] tracking-[-0.035em] text-ink"
              >
                Building East
                <br />
                Africa’s future.
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-8 max-w-xl text-[1.0625rem] leading-[1.7] text-slate sm:text-lg">
                Engineering and construction, project financing, large-scale
                agro-industry and bulk commodity supply — delivered by one
                Grade I group across Ethiopia, Uganda and South Sudan.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="#contact">Discuss a project</ButtonLink>
                <ButtonLink href="#projects" variant="outline">
                  Explore our projects
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <Reveal delay={240}>
              <div className="border border-cement bg-chalk p-6 lg:mt-2">
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-slate">
                  Group at a glance
                </p>
                <dl className="mt-5">
                  {glance.map((row, index) => (
                    <div
                      key={row.label}
                      className={
                        index === 0
                          ? "py-3"
                          : "border-t border-cement py-3"
                      }
                    >
                      <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-slate/70">
                        {row.label}
                      </dt>
                      <dd className="mt-1.5 text-[0.875rem] leading-snug text-ink">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 border-t border-cement pt-5">
                  <p className="font-serif text-xl italic leading-snug text-ink">
                    “Making our common dreams real.”
                  </p>
                  <p className="mt-2 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-slate/70">
                    Company motto
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>

      <Container className="pb-16 lg:pb-20">
        <Reveal distance={20}>
          <figure>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-cement sm:aspect-[21/9]">
              <Image
                src="/images/hero-infrastructure.jpg"
                alt="Illustrative view of a highway bridge under construction across a green East African valley at sunrise"
                fill
                priority
                sizes="(min-width: 1400px) 1376px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/70">
              Illustrative imagery — to be replaced with approved Weyra site
              photography
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

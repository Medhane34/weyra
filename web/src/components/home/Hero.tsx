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

const marks = [
  "Grade I general contractor",
  "Three East African markets",
  "One integrated group",
];

export function Hero() {
  return (
    <section
      data-surface="dark"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-ink text-limestone"
    >
      <Image
        src="/images/hero-infrastructure.jpg"
        alt="A highway bridge under construction across a green East African valley at sunrise"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover object-center"
      />
      <div aria-hidden="true" className="hero-scrim absolute inset-0 -z-10" />

      <Container className="pt-16 pb-14 lg:pt-24 lg:pb-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow tone="inverse">Weyra Group · East Africa</Eyebrow>
            </Reveal>

            <Reveal delay={60}>
              <h1
                id="hero-heading"
                className="mt-8 font-display text-[clamp(2.6rem,6.2vw,5rem)] font-medium leading-[0.94] tracking-[-0.035em] text-limestone"
              >
                Building East
                <br />
                Africa’s future.
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-8 max-w-xl text-[1.0625rem] leading-[1.7] text-limestone/80 sm:text-lg">
                Engineering and construction, project financing, large-scale
                agro-industry and bulk commodity supply — delivered by one
                Grade I group across Ethiopia, Uganda and South Sudan.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="#contact">Discuss a project</ButtonLink>
                <ButtonLink href="#projects" variant="inverse">
                  Explore our projects
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <ul className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-limestone/15 pt-6">
                {marks.map((mark, index) => (
                  <li
                    key={mark}
                    className={
                      index === 0
                        ? "font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-gold"
                        : "font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-limestone/55"
                    }
                  >
                    {mark}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={300}>
              <div className="border border-limestone/20 bg-ink/45 p-6 backdrop-blur-sm lg:mt-2">
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-limestone/50">
                  Group at a glance
                </p>
                <dl className="mt-5">
                  {glance.map((row, index) => (
                    <div
                      key={row.label}
                      className={
                        index === 0
                          ? "py-3"
                          : "border-t border-limestone/15 py-3"
                      }
                    >
                      <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-limestone/45">
                        {row.label}
                      </dt>
                      <dd className="mt-1.5 text-[0.875rem] leading-snug text-limestone">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 border-t border-limestone/15 pt-5">
                  <p className="font-serif text-xl italic leading-snug text-limestone">
                    “Making our common dreams real.”
                  </p>
                  <p className="mt-2 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-limestone/45">
                    Company motto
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

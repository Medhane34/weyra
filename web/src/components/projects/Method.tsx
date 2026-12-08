import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { method } from "@/lib/content/projects";

export function Method() {
  return (
    <section className="border-b border-cement bg-chalk">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="05"
                eyebrow="Method"
                title="The same discipline on every site."
                description="A university campus and a cement delivery are different mandates with the same requirements: a plan that holds, records that prove it and a local team left behind."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                Portfolio evidence is only useful if the next project would be run
                the same way.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {method.map((point, index) => (
            <li key={point.number}>
              <Reveal
                delay={Math.min(index * 50, 150)}
                className="border-t border-cement pt-5"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.625rem] tracking-[0.18em] text-navy"
                  >
                    {point.number}
                  </span>
                  <h3 className="font-display text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {point.title}
                  </h3>
                </div>
                <p className="mt-3 max-w-md text-[0.9375rem] leading-[1.7] text-slate">
                  {point.body}
                </p>
                {point.link ? (
                  <Link
                    href={point.link.href}
                    className="group mt-4 inline-flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-navy transition-colors duration-200 hover:text-ink"
                  >
                    {point.link.label}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &#8594;
                    </span>
                  </Link>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

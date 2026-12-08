import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { partnerTypes } from "@/lib/content/partnerships";

export function PartnerTypes() {
  return (
    <section className="border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="02"
                eyebrow="Who we partner with"
                title="Four kinds of counterparty."
                description="The same group, approached from four directions. If you recognise yourself in one of these, the rest of the page is written for you."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                We publish the kinds of partnership we run, not deals that are
                still under negotiation.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {partnerTypes.map((type, index) => (
            <li key={type.number}>
              <Reveal
                delay={Math.min(index * 50, 150)}
                className="flex h-full flex-col border-t border-cement pt-5"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.625rem] tracking-[0.18em] text-navy"
                  >
                    {type.number}
                  </span>
                  <h3 className="font-display text-[1.125rem] font-medium leading-snug tracking-[-0.015em] text-ink">
                    {type.title}
                  </h3>
                </div>
                <p className="mt-3 text-[0.9375rem] leading-[1.7] text-slate">
                  {type.body}
                </p>
                <p className="mt-5 border-t border-cement pt-3 text-[0.875rem] leading-[1.7] text-slate/80">
                  <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-navy">
                    What we need
                  </span>
                  <span className="mt-1.5 block">{type.need}</span>
                </p>
                {type.link ? (
                  <Link
                    href={type.link.href}
                    className="group mt-5 inline-flex items-center gap-2 self-start font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-navy transition-colors duration-200 hover:text-ink"
                  >
                    {type.link.label}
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

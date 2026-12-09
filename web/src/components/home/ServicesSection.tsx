import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { services } from "@/lib/content/home";

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeader
                index="02"
                eyebrow="What we deliver"
                title="Five services, one accountable group."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-sm text-[0.9375rem] leading-[1.75] text-slate">
                Most clients meet us through one of these. The advantage is what
                sits behind it: a group that can study a project, finance it,
                build it and supply the materials.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-12 grid border-t border-cement sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <li
              key={service.number}
              className={
                index === 0
                  ? "border-b border-cement sm:border-r"
                  : "border-b border-cement sm:border-r lg:border-r"
              }
            >
              <Reveal delay={index * 60} className="h-full">
                <Link
                  href={service.href}
                  className="group flex h-full flex-col justify-between gap-10 p-6 transition-colors duration-300 hover:bg-chalk lg:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.625rem] tracking-[0.18em] text-slate/60">
                        {service.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[0.75rem] text-slate/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-navy"
                      >
                        &#8594;
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-[1.125rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[0.875rem] leading-[1.65] text-slate">
                      {service.description}
                    </p>
                  </div>
                  <ul className="space-y-1.5">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="font-mono text-[0.5625rem] uppercase leading-relaxed tracking-[0.14em] text-slate/70"
                      >
                        {capability}
                      </li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

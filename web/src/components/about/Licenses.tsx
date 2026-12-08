import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { licenses } from "@/lib/content/about";

export function Licenses() {
  return (
    <section id="licences" className="scroll-mt-24 border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeader
                index="06"
                eyebrow="Licences & registrations"
                title="Licensed. Registered. Compliant."
              />
              <p className="mt-6 max-w-sm text-[1.0625rem] leading-[1.7] text-slate">
                Registrations, contractor grading and clearances are held in each
                country of operation — the paperwork a government client or a
                financier will ask for before a contract is signed.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8 lg:pl-10">
            <Reveal delay={80}>
              <dl className="border-t border-cement">
                {licenses.map((license) => (
                  <div
                    key={`${license.name}-${license.jurisdiction}`}
                    className="grid gap-2 border-b border-cement py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="sm:col-span-7">
                      <span className="block text-[0.9375rem] font-medium leading-snug text-ink">
                        {license.name}
                      </span>
                      <span className="mt-1 block text-[0.875rem] leading-[1.55] text-slate">
                        {license.note}
                      </span>
                    </dt>
                    <dd className="flex items-baseline justify-between gap-4 sm:col-span-5 sm:justify-end">
                      <span className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/70">
                        {license.jurisdiction}
                      </span>
                      <span className="shrink-0 border border-cement px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-slate/60">
                        Document pending
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 font-mono text-[0.5625rem] uppercase leading-relaxed tracking-[0.16em] text-slate/60">
                Certificate scans will be published here as downloads once
                supplied by the group.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

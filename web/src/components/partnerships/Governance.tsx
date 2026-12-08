import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { governance } from "@/lib/content/partnerships";

export function Governance() {
  return (
    <section
      data-surface="dark"
      className="border-b border-ink bg-ink text-limestone"
    >
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="06"
                eyebrow="Governance & diligence"
                title="What a partner checks first."
                description="Registrations, memberships and the standards the group is measured against — in one place, before anyone has to ask for them."
                tone="inverse"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-limestone/20 pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-limestone/50">
                Certificates, references and the company profile are released
                after qualification.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={60}>
          <div className="mt-14 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <caption className="sr-only">
                Weyra Group registrations, licences and memberships by
                jurisdiction, and how each document is made available.
              </caption>
              <thead>
                <tr className="border-y border-limestone/15">
                  <th
                    scope="col"
                    className="py-3 pr-6 font-mono text-[0.5rem] font-normal uppercase tracking-[0.2em] text-gold"
                  >
                    Registration
                  </th>
                  <th
                    scope="col"
                    className="py-3 pr-6 font-mono text-[0.5rem] font-normal uppercase tracking-[0.2em] text-gold"
                  >
                    Jurisdiction
                  </th>
                  <th
                    scope="col"
                    className="py-3 font-mono text-[0.5rem] font-normal uppercase tracking-[0.2em] text-gold"
                  >
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {governance.map((row, index) => (
                  <tr
                    key={`${row.registration}-${row.jurisdiction}-${index}`}
                    className="border-b border-limestone/15"
                  >
                    <td className="py-4 pr-6 text-[0.9375rem] leading-[1.6] text-limestone">
                      {row.registration}
                    </td>
                    <td className="py-4 pr-6 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-limestone/60">
                      {row.jurisdiction}
                    </td>
                    <td className="py-4 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-limestone/70">
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-col gap-6 border-t border-limestone/15 pt-7 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-[0.9375rem] leading-[1.7] text-limestone/70">
              Quality control, safety and environmental practice are documented
              on every site we run. A partner is welcome to test those records
              against the work, not just read them.
            </p>
            <ButtonLink href="#contact" variant="inverse">
              Request the document pack
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { desks } from "@/lib/content/contact";

export function Routing() {
  return (
    <section className="border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="07"
                eyebrow="Who handles what"
                title="Where your enquiry lands."
                description="Address the message to the function and it reaches a specialist on the first pass — the same desk that would run the work."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                One mailbox, routed internally. No enquiry is answered from a
                no-reply address.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={60}>
          <div className="mt-14 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <caption className="sr-only">
                Which Weyra desk handles each kind of enquiry, and where to read
                more about that work.
              </caption>
              <thead>
                <tr className="border-y border-cement">
                  <th
                    scope="col"
                    className="py-3 pr-6 font-mono text-[0.5rem] font-normal uppercase tracking-[0.2em] text-navy"
                  >
                    Enquiry
                  </th>
                  <th
                    scope="col"
                    className="py-3 pr-6 font-mono text-[0.5rem] font-normal uppercase tracking-[0.2em] text-navy"
                  >
                    Desk
                  </th>
                  <th
                    scope="col"
                    className="py-3 font-mono text-[0.5rem] font-normal uppercase tracking-[0.2em] text-navy"
                  >
                    Read more
                  </th>
                </tr>
              </thead>
              <tbody>
                {desks.map((row) => (
                  <tr key={row.enquiry} className="border-b border-cement">
                    <td className="py-4 pr-6 text-[0.9375rem] leading-[1.6] text-ink">
                      {row.enquiry}
                    </td>
                    <td className="py-4 pr-6 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-slate">
                      {row.desk}
                    </td>
                    <td className="py-4">
                      <Link
                        href={row.href}
                        className="group inline-flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-navy transition-colors duration-200 hover:text-ink"
                      >
                        {row.linkLabel}
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        >
                          &#8594;
                        </span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

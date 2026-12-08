import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { countries, findingUs, visits } from "@/lib/content/contact";
import { contact } from "@/lib/content/home";

export function Office() {
  return (
    <section className="border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeader
                index="04"
                eyebrow="The office"
                title="Where to find us."
                description="The regional office coordinates supply, financing and project work across East Africa. Delivery teams are on site in three countries."
              />
            </Reveal>

            <Reveal delay={100}>
              <address className="mt-10 border-t border-cement pt-6 text-[1.0625rem] not-italic leading-[1.9] text-ink">
                <span className="block font-medium">{contact.company}</span>
                {contact.addressLines.map((line) => (
                  <span key={line} className="block text-slate">
                    {line}
                  </span>
                ))}
              </address>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={80}>
              <h3 className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-navy">
                Finding us
              </h3>
              <div className="mt-5 space-y-4">
                {findingUs.map((line) => (
                  <p key={line} className="text-[0.9375rem] leading-[1.75] text-slate">
                    {line}
                  </p>
                ))}
              </div>
              <p className="mt-6 border-t border-cement pt-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                {visits}
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={60}>
          <ul className="mt-16 flex flex-wrap gap-x-8 gap-y-2 border-t border-cement pt-5">
            <li className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-slate/60">
              Countries of operation
            </li>
            {countries.map((country) => (
              <li
                key={country}
                className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-ink"
              >
                {country}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

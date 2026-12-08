import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { contact } from "@/lib/content/home";

export function ClosingBand() {
  return (
    <section className="bg-chalk">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>08 — One counterparty</Eyebrow>
              <h2 className="mt-6 max-w-2xl font-display text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
                One counterparty, one conversation.
              </h2>
              <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.7] text-slate">
                Bring the project, the mandate or the requirement as it stands. We
                will tell you plainly whether we can carry it — and if we cannot,
                we will say so.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-10">
                <Link
                  href="#enquiry"
                  className="group inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-navy transition-colors duration-200 hover:text-ink"
                >
                  Back to the enquiry
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &#8594;
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={80}>
              <div className="border-t border-cement pt-6">
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-slate/70">
                  Prefer to talk
                </p>
                <ul className="mt-4 space-y-2">
                  {contact.phones.map((phone, index) => (
                    <li key={phone}>
                      <a
                        href={`tel:${contact.phoneHrefs[index]}`}
                        className="font-mono text-[0.8125rem] tracking-[0.04em] text-ink transition-colors duration-200 hover:text-navy"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={`mailto:${contact.emails[0]}`}
                      className="font-mono text-[0.8125rem] tracking-[0.04em] text-ink transition-colors duration-200 hover:text-navy"
                    >
                      {contact.emails[0]}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`https://wa.me/${contact.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[0.8125rem] tracking-[0.04em] text-ink transition-colors duration-200 hover:text-navy"
                    >
                      WhatsApp the group &#8599;
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

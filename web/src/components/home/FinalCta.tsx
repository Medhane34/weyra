import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { InquiryForm } from "@/components/home/InquiryForm";
import { contact } from "@/lib/content/home";

interface FinalCtaProps {
  eyebrow?: string;
  title?: string;
  body?: string;
}

export function FinalCta({
  eyebrow = "05 — Start a conversation",
  title = "Ready to build something significant?",
  body = "Bring us a project, a mandate or a supply requirement. We will tell you plainly whether we can carry it — and what it would take.",
}: FinalCtaProps) {
  return (
    <section id="contact" className="scroll-mt-24 bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
              <h2 className="mt-6 max-w-xl font-display text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
                {title}
              </h2>
              <p className="mt-6 max-w-md text-[1.0625rem] leading-[1.7] text-slate">
                {body}
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-10 border-t border-cement pt-6">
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
                      className="text-[0.9375rem] text-ink transition-colors duration-200 hover:text-navy"
                    >
                      {contact.emails[0]}
                    </a>
                  </li>
                </ul>
                <div className="mt-6">
                  <ButtonLink
                    href={`https://wa.me/${contact.whatsapp}`}
                    variant="outline"
                  >
                    WhatsApp the group
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <Reveal delay={140}>
              <InquiryForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

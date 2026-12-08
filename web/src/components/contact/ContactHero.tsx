import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { contact } from "@/lib/content/home";

export function ContactHero() {
  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden bg-ink text-limestone"
    >
      <Image
        src="/images/contact-hero.jpg"
        alt="Illustrative view of site drawings and a phone on a desk under a lamp at the end of a working day"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/85" />

      <Container className="py-24 lg:py-32">
        <Reveal>
          <Eyebrow tone="inverse">Contact · Kampala · Addis Ababa</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.3rem,5.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-limestone">
            Tell us what you are building.
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-8 max-w-2xl text-[1.0625rem] leading-[1.75] text-limestone/80">
            One page for every enquiry — a project, a mandate, a supply
            requirement or a partnership. Write to the desk that can answer it,
            or call and speak to a person. Replies come from a named address, not
            a portal.
          </p>
        </Reveal>

        <Reveal delay={180}>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-limestone/15 pt-5">
            {contact.phones.map((phone, index) => (
              <li key={phone}>
                <a
                  href={`tel:${contact.phoneHrefs[index]}`}
                  className="font-mono text-[0.8125rem] tracking-[0.04em] text-limestone/80 transition-colors duration-200 hover:text-gold"
                >
                  {phone}
                </a>
              </li>
            ))}
            {contact.emails.map((email) => (
              <li key={email}>
                <a
                  href={`mailto:${email}`}
                  className="font-mono text-[0.8125rem] tracking-[0.04em] text-limestone/80 transition-colors duration-200 hover:text-gold"
                >
                  {email}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

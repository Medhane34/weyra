import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { contributions } from "@/lib/content/partnerships";

export function Contributions() {
  return (
    <section className="border-b border-cement bg-chalk">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="04"
                eyebrow="What we bring"
                title="What we put on the table."
                description="The list a partner can take to a board or a credit committee — with the boundaries of our responsibility made explicit."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                Where a claim needs a document, we send the document — not a
                slide.
              </p>
            </Reveal>
          </div>
        </div>

        <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {contributions.map((item, index) => (
            <Reveal
              key={item.number}
              delay={Math.min(index * 40, 160)}
              className="border-t border-cement pt-5"
            >
              <div className="flex items-baseline gap-4">
                <span
                  aria-hidden="true"
                  className="font-mono text-[0.625rem] tracking-[0.18em] text-navy"
                >
                  {item.number}
                </span>
                <dt className="font-display text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                  {item.title}
                </dt>
              </div>
              <dd className="mt-3 text-[0.9375rem] leading-[1.7] text-slate">
                {item.body}
              </dd>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={80}>
          <div className="mt-12 flex flex-col gap-3 border-t border-cement pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-[0.9375rem] leading-[1.7] text-slate">
              Registrations, licences and memberships are listed on the About
              page, with the documents available once a conversation is open.
            </p>
            <Link
              href="/about#licences"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-navy transition-colors duration-200 hover:text-ink"
            >
              Licences & registrations
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &#8594;
              </span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

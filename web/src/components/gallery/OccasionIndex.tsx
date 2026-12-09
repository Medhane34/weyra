import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { occasions } from "@/lib/content/gallery";

/**
 * Contents block: five occasions, newest first, each jumping to its own band
 * further down the page.
 */
export function OccasionIndex() {
  return (
    <section className="border-b border-cement bg-chalk">
      <Container className="py-20 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Occasions</Eyebrow>
              <h2 className="mt-6 max-w-md font-display text-[clamp(1.75rem,3.4vw,2.85rem)] font-medium leading-[1.06] tracking-[-0.025em] text-ink">
                Five occasions, in the order they happened.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-sm text-[0.9375rem] leading-[1.7] text-slate">
                Site inspections, engineering walk-throughs, delegations and
                hosted meetings. Choose an occasion to see its photographs, or
                open any frame full size.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-12 border-t border-cement">
          {occasions.map((occasion) => (
            <li key={occasion.slug} className="border-b border-cement">
              <Link
                href={`#${occasion.slug}`}
                className="group flex flex-wrap items-baseline gap-x-6 gap-y-2 py-5 transition-colors duration-200 hover:text-navy lg:py-6"
              >
                <span
                  aria-hidden="true"
                  className="w-8 font-mono text-[0.625rem] tracking-[0.18em] text-slate/60"
                >
                  {occasion.number}
                </span>
                <span className="font-display text-[clamp(1.125rem,1.8vw,1.5rem)] font-medium leading-tight tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-navy">
                  {occasion.name}
                </span>
                <span className="ml-auto font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/60">
                  {/*
                   * Date hidden from visitors until the group confirms it.
                   * Delete the comment marks around these lines to show it again.
                   *
                  {occasion.date}
                  {" · "}
                  */}
                  {occasion.photos.length} photographs
                </span>
                <span
                  aria-hidden="true"
                  className="w-4 text-right font-mono text-[0.75rem] text-navy transition-transform duration-300 group-hover:translate-x-1"
                >
                  &#8594;
                </span>
              </Link>
            </li>
          ))}
        </ol>

      </Container>
    </section>
  );
}

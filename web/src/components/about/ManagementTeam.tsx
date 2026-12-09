import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { management } from "@/lib/content/about";

/**
 * The three offices the group's functions report into. Portraits are supplied
 * by the group; where one is still outstanding the plate carries the member's
 * initials rather than a stand-in face.
 */
export function ManagementTeam() {
  return (
    <section
      id="management"
      className="scroll-mt-24 border-b border-cement bg-chalk"
    >
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="05"
                eyebrow={management.eyebrow}
                title={management.title}
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs text-[0.9375rem] leading-[1.7] text-slate">
                {management.description}
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {management.members.map((member, index) => (
            <li key={member.number}>
              <Reveal delay={index * 60} className="h-full border-t border-cement pt-5">
                <div
                  data-surface="dark"
                  className="relative aspect-[4/5] overflow-hidden bg-ink"
                >
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 92vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="font-display text-[clamp(2.25rem,4vw,3rem)] font-medium leading-none tracking-[-0.04em] text-gold/80"
                      >
                        {member.initials}
                      </span>
                      <span className="absolute bottom-4 left-5 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-limestone/40">
                        Portrait pending
                      </span>
                    </div>
                  )}
                </div>

                <p className="mt-5 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-navy">
                  {member.number} — {member.focus}
                </p>
                <h3 className="mt-2 font-display text-[1.125rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-[0.5625rem] uppercase leading-relaxed tracking-[0.18em] text-slate/70">
                  {member.role}
                </p>
                <p className="mt-3 text-[0.875rem] leading-[1.7] text-slate">
                  {member.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>

      </Container>
    </section>
  );
}

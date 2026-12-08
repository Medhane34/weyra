import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { tracks } from "@/lib/content/partnerships";

export function Tracks() {
  return (
    <section className="border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="05"
                eyebrow="Where we are looking"
                title="Open tracks."
                description="Four categories the group actively pursues. They are broad enough to stay true before a specific deal is signed, and specific enough that you can tell whether you fit."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                Named opportunities are shared under NDA once a conversation is
                open.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-14 border-t border-cement">
          {tracks.map((track, index) => (
            <li
              key={track.number}
              className="border-b border-cement py-7 lg:py-8"
            >
              <Reveal delay={Math.min(index * 50, 150)}>
                <div className="grid gap-5 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-1">
                    <span
                      aria-hidden="true"
                      className="font-mono text-[0.625rem] tracking-[0.18em] text-slate/50"
                    >
                      {track.number}
                    </span>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-[clamp(1.125rem,1.8vw,1.375rem)] font-medium leading-snug tracking-[-0.02em] text-ink">
                      {track.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-4">
                    <p className="text-[0.9375rem] leading-[1.7] text-slate">
                      {track.body}
                    </p>
                  </div>
                  <div className="lg:col-span-3">
                    <p className="text-[0.875rem] leading-[1.7] text-slate/80">
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-navy">
                        A good fit
                      </span>
                      <span className="mt-1.5 block">{track.fit}</span>
                    </p>
                    <Link
                      href="#contact"
                      className="group mt-4 inline-flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-navy transition-colors duration-200 hover:text-ink"
                    >
                      Discuss this track
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        &#8594;
                      </span>
                    </Link>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

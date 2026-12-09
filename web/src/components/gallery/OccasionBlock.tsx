import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { OccasionGallery } from "@/components/gallery/OccasionGallery";
import type { Occasion } from "@/lib/content/gallery";

interface OccasionBlockProps {
  occasion: Occasion;
  index: number;
}

/**
 * One occasion: its header, then its photographs. Bands alternate surface so
 * consecutive occasions separate without boxes.
 */
export function OccasionBlock({ occasion, index }: OccasionBlockProps) {
  const total = occasion.photos.length;

  return (
    <section
      id={occasion.slug}
      className={cn(
        "scroll-mt-24 border-b border-cement",
        index % 2 === 0 ? "bg-limestone" : "bg-chalk",
      )}
    >
      <Container className="py-16 lg:py-20">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-cement pt-5">
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-navy">
              {occasion.number} — {total} photographs
            </p>
            {/*
             * Date hidden from visitors until the group confirms it.
             * Delete the comment marks around this block to show it again.
             *
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/60">
              {occasion.date}
            </p>
            */}
          </div>

          <h2 className="mt-5 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink">
            {occasion.name}
          </h2>
          <p className="mt-4 max-w-2xl text-[1rem] leading-[1.75] text-slate">
            {occasion.summary}
          </p>
          {/*
           * Place hidden from visitors until the group confirms it.
           * Delete the comment marks around this block to show it again.
           *
          <p className="mt-4 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/60">
            {occasion.place}
          </p>
          */}
        </Reveal>

        <Reveal delay={100} className="mt-8 lg:mt-10">
          <OccasionGallery occasionName={occasion.name} photos={occasion.photos} />
        </Reveal>
      </Container>
    </section>
  );
}

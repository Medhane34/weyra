import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { galleryIntro, galleryTotals } from "@/lib/content/gallery";

export function GalleryHero() {
  return (
    <section className="border-b border-cement bg-limestone">
      <Container className="pb-14 pt-24 lg:pb-16 lg:pt-32">
        <Reveal>
          <Eyebrow tone="ink">{galleryIntro.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.3rem,5.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-ink">
            {galleryIntro.title}
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-8 max-w-2xl text-[1.0625rem] leading-[1.75] text-slate">
            {galleryIntro.body}
          </p>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-8 border-t border-cement pt-4 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-slate/60">
            {galleryTotals.occasions} · {galleryTotals.photographs}
            {/*
             * The "dates and places to confirm" note is hidden from visitors
             * until the group confirms them. Delete the comment marks around
             * these lines to show it again.
             *
            {" · "}
            {galleryTotals.period}
            */}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

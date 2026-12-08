import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { checklist } from "@/lib/content/contact";

export function EnquiryGuide() {
  return (
    <section className="border-b border-cement bg-chalk">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeader
                index="05"
                eyebrow="What to send us"
                title="What makes a first message useful."
                description="Nothing here is a formality. These four points are what lets a desk answer on the first reply instead of asking for the basics."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:flex lg:items-end lg:justify-end">
            <Reveal delay={80}>
              <p className="max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                If a detail is confidential, leave it out. We will ask once the
                conversation is open.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-14 grid gap-x-12 gap-y-10 border-t border-cement pt-8 sm:grid-cols-2">
          {checklist.map((item, index) => (
            <li key={item.number}>
              <Reveal delay={Math.min(index * 50, 150)}>
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.625rem] tracking-[0.18em] text-slate/50"
                  >
                    {item.number}
                  </span>
                  <h3 className="font-display text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 max-w-md pl-8 text-[0.9375rem] leading-[1.7] text-slate">
                  {item.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

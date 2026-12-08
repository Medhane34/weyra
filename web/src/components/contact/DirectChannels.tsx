import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { channels } from "@/lib/content/contact";

export function DirectChannels() {
  return (
    <section className="border-b border-cement bg-chalk">
      <Container className="py-20 lg:py-28">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Direct channels"
            title="Or reach us directly."
            description="Senior counterparts usually call. Each channel below has a job — use the one that fits what you are sending."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-cement pt-8 md:grid-cols-3 md:gap-12">
          {channels.map((channel, index) => (
            <Reveal key={channel.label} delay={Math.min(index * 50, 150)}>
              <h3 className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-navy">
                {channel.label}
              </h3>
              <ul className="mt-5 space-y-2">
                {channel.lines.map((line) => (
                  <li key={line.href}>
                    <a
                      href={line.href}
                      {...(line.href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="font-display text-[clamp(1rem,1.7vw,1.25rem)] font-medium tracking-[-0.01em] text-ink underline-offset-4 transition-colors duration-200 hover:text-navy hover:underline"
                    >
                      {line.text}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.9375rem] leading-[1.7] text-slate">
                {channel.detail}
              </p>
              {channel.note ? (
                <p className="mt-3 font-mono text-[0.5rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/60">
                  {channel.note}
                </p>
              ) : null}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

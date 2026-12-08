import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { stats } from "@/lib/content/home";

export function TrustBar() {
  return (
    <section aria-label="Weyra at a glance" className="border-b border-cement bg-chalk">
      <Container className="py-10 lg:py-12">
        <Reveal>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-0">
            {stats.map((stat, index) => (
              <li
                key={stat.id}
                className={
                  index === 0
                    ? "lg:pr-8"
                    : "lg:border-l lg:border-cement lg:pl-8 lg:pr-8"
                }
              >
                <p className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-none tracking-[-0.03em] text-ink">
                  {stat.factNote ? (
                    <FactPlaceholder note={stat.factNote}>
                      <CountUp
                        value={stat.value}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                      />
                    </FactPlaceholder>
                  ) : (
                    <CountUp
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  )}
                </p>
                <p className="mt-3 max-w-[14rem] font-mono text-[0.5625rem] uppercase leading-relaxed tracking-[0.18em] text-slate">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <p className="mt-10 border-t border-cement pt-5 font-mono text-[0.5625rem] uppercase leading-relaxed tracking-[0.16em] text-slate/70">
            Figures marked with a dashed underline are pending client
            verification — see notes on hover.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

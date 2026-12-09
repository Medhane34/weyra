import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import type { Pillar } from "@/lib/content/services";

/**
 * Detail block for one service pillar: capabilities, the crop/product list,
 * a photograph and the single figure that best proves the capability.
 */
export function PillarSection({ pillar }: { pillar: Pillar }) {
  const dark = pillar.surface === "dark";

  const surface = dark
    ? "border-b border-ink bg-ink text-limestone"
    : pillar.surface === "chalk"
      ? "border-b border-cement bg-chalk"
      : "border-b border-cement bg-limestone";

  const tokens = dark
    ? {
        rule: "border-limestone/15",
        body: "text-limestone/70",
        strong: "text-limestone",
        label: "text-gold",
        chip: "border-limestone/20 text-limestone/70",
        caption: "text-limestone/45",
      }
    : {
        rule: "border-cement",
        body: "text-slate",
        strong: "text-ink",
        label: "text-navy",
        chip: "border-cement text-slate/70",
        caption: "text-slate/60",
      };

  return (
    <section
      id={pillar.id}
      data-surface={dark ? "dark" : undefined}
      className={cn("scroll-mt-24", surface)}
    >
      <Container className="py-20 lg:py-28">
        <Reveal>
          <SectionHeader
            index={pillar.number}
            eyebrow={pillar.title}
            title={pillar.headline}
            description={pillar.intro}
            tone={dark ? "inverse" : "ink"}
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <h3
                className={cn(
                  "font-mono text-[0.5625rem] uppercase tracking-[0.22em]",
                  tokens.label,
                )}
              >
                Capabilities
              </h3>
            </Reveal>

            <dl className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {pillar.capabilities.map((capability, index) => (
                <Reveal key={capability.title} delay={Math.min(index * 40, 120)}>
                  <div className={cn("border-t pt-4", tokens.rule)}>
                    <dt
                      className={cn(
                        "font-display text-[1rem] font-medium leading-snug tracking-[-0.01em]",
                        tokens.strong,
                      )}
                    >
                      {capability.title}
                    </dt>
                    <dd
                      className={cn(
                        "mt-2 text-[0.875rem] leading-[1.7]",
                        tokens.body,
                      )}
                    >
                      {capability.body}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>

            {pillar.terms ? (
              <Reveal delay={60}>
                <div className="mt-12">
                  <h3
                    className={cn(
                      "font-mono text-[0.5625rem] uppercase tracking-[0.22em]",
                      tokens.label,
                    )}
                  >
                    {pillar.termsHeading ?? "Three horizons"}
                  </h3>
                  <ol className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-3">
                    {pillar.terms.map((term) => (
                      <li
                        key={term.label}
                        className={cn("border-t pt-4", tokens.rule)}
                      >
                        <p
                          className={cn(
                            "font-mono text-[0.5rem] uppercase tracking-[0.2em]",
                            tokens.caption,
                          )}
                        >
                          {term.label}
                        </p>
                        <p
                          className={cn(
                            "mt-2 font-display text-[1rem] font-medium leading-snug tracking-[-0.01em]",
                            tokens.strong,
                          )}
                        >
                          {term.title}
                        </p>
                        <p
                          className={cn(
                            "mt-2 text-[0.8125rem] leading-[1.65]",
                            tokens.body,
                          )}
                        >
                          {term.body}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            ) : null}

            <Reveal delay={80}>
              <div className="mt-10">
                <p
                  className={cn(
                    "font-mono text-[0.5625rem] uppercase tracking-[0.22em]",
                    tokens.label,
                  )}
                >
                  {pillar.listLabel}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className={cn(
                        "border px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em]",
                        tokens.chip,
                      )}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={60}>
              <figure>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-cement">
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </figure>
            </Reveal>

            <Reveal delay={100}>
              <div className={cn("mt-8 border-t pt-6", tokens.rule)}>
                <p
                  className={cn(
                    "font-display text-[clamp(1.5rem,2.6vw,2.125rem)] font-medium leading-none tracking-[-0.03em]",
                    tokens.strong,
                  )}
                >
                  {pillar.figure.note ? (
                    <FactPlaceholder note={pillar.figure.note}>
                      {pillar.figure.value}
                    </FactPlaceholder>
                  ) : (
                    pillar.figure.value
                  )}
                </p>
                <p
                  className={cn(
                    "mt-3 max-w-xs text-[0.875rem] leading-[1.65]",
                    tokens.body,
                  )}
                >
                  {pillar.figure.label}
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-8">
                <ButtonLink
                  href={pillar.cta.href}
                  variant={dark ? "inverse" : "primary"}
                >
                  {pillar.cta.label}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

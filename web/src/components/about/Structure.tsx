import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { structure } from "@/lib/content/about";

function Node({
  label,
  title,
  body,
}: {
  label: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="h-full border border-cement bg-chalk p-6">
      <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-slate/60">
        {label}
      </p>
      <p className="mt-3 font-display text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-ink">
        {title}
      </p>
      {body ? (
        <p className="mt-2 text-[0.875rem] leading-[1.6] text-slate">{body}</p>
      ) : null}
    </div>
  );
}

export function Structure() {
  return (
    <section className="border-b border-cement bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                index="06"
                eyebrow="How we are organised"
                title="One line of authority, clear functions."
              />
              <p className="mt-6 max-w-md text-[1.0625rem] leading-[1.7] text-slate">
                Built for efficient project execution across multiple countries:
                engineering, finance and commercial functions report through one
                managing director, so decisions on a site do not travel far to
                be made.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <Reveal delay={80}>
              <div className="mx-auto max-w-md">
                <Node label="Oversight" title={structure.oversight} />
              </div>
              <div aria-hidden="true" className="mx-auto h-7 w-px bg-cement" />
              <div className="mx-auto max-w-md">
                <Node
                  label="Executive"
                  title={structure.executive}
                  body="Accountable for delivery, capital and conduct across the group."
                />
              </div>
              <div aria-hidden="true" className="mx-auto h-7 w-px bg-cement" />
              <div aria-hidden="true" className="border-t border-cement" />
              <div className="grid gap-4 pt-7 sm:grid-cols-3">
                {structure.functions.map((fn) => (
                  <div key={fn.label} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -top-7 left-1/2 h-7 w-px bg-cement"
                    />
                    <Node label={fn.label} title={fn.title} body={fn.body} />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { InquiryForm } from "@/components/home/InquiryForm";

export function EnquirySection() {
  return (
    <section
      id="enquiry"
      className="scroll-mt-24 border-b border-cement bg-limestone"
    >
      <Container className="py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                index="02"
                eyebrow="Start an enquiry"
                title="The enquiry."
                description="Tell us what you are building, where it sits and what you need from us. The message goes straight to the desk that can answer it, and nothing is stored on this site."
              />
            </Reveal>

            <Reveal delay={100}>
              <p className="mt-8 max-w-xs border-l border-cement pl-5 font-mono text-[0.5625rem] uppercase leading-[1.9] tracking-[0.16em] text-slate/70">
                A first message with scope, place and stage gets an answer, not a
                brochure.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <Reveal delay={80}>
              <InquiryForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServicesHero } from "@/components/services/ServicesHero";
import { PillarIndex } from "@/components/services/PillarIndex";
import { PillarSection } from "@/components/services/PillarSection";
import { Advantages } from "@/components/services/Advantages";
import { FinalCta } from "@/components/home/FinalCta";
import { pillars } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Services — Studies, Import & Export, Construction, Financing & Agro | Weyra",
  description:
    "Weyra Group delivers project study and research, import and export, engineering and construction, project financing and consultancy, and agro-industry at estate scale across Ethiopia, Uganda and South Sudan.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — Weyra Group, East Africa",
    description:
      "Project studies, import and export, engineering and construction, financing and agro-industry, delivered by one Grade I East African group.",
    type: "website",
    locale: "en_GB",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ServicesHero />
        <PillarIndex />
        {pillars.map((pillar) => (
          <PillarSection key={pillar.id} pillar={pillar} />
        ))}
        <Advantages />
        <FinalCta
          eyebrow="09 — Start a conversation"
          title="Let’s discuss how we can support your next project."
          body="Tell us what stage you are at — a concept, a tender, a supply schedule or a site that has stalled. We will tell you plainly what we can carry and what it would take."
        />
      </main>
      <Footer />
    </>
  );
}

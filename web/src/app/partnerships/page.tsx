import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PartnershipsHero } from "@/components/partnerships/PartnershipsHero";
import { PartnerTypes } from "@/components/partnerships/PartnerTypes";
import { StructureDiagram } from "@/components/partnerships/StructureDiagram";
import { Contributions } from "@/components/partnerships/Contributions";
import { Tracks } from "@/components/partnerships/Tracks";
import { Governance } from "@/components/partnerships/Governance";
import { Process } from "@/components/partnerships/Process";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "Partnerships — Joint Ventures, Project Finance & Supply | Weyra",
  description:
    "Weyra Group partners with governments, project promoters, financiers and suppliers across Ethiopia, Uganda and South Sudan — feasibility, finance and delivery under one accountable mandate.",
  alternates: { canonical: "/partnerships" },
  openGraph: {
    title: "Partnerships — Weyra Group, East Africa",
    description:
      "Capital, a project and a supply chain at one table: how Weyra structures partnerships from feasibility to handover.",
    type: "website",
    locale: "en_GB",
  },
};

export default function PartnershipsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PartnershipsHero />
        <PartnerTypes />
        <StructureDiagram />
        <Contributions />
        <Tracks />
        <Governance />
        <Process />
        <FinalCta
          eyebrow="08 — Start a conversation"
          title="Bring us the structure, not just the brief."
          body="Tell us the counterparties, the stage and what you need from us. We will tell you plainly whether we can hold the structure — and what it would take."
        />
      </main>
      <Footer />
    </>
  );
}

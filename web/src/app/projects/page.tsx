import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectsHero } from "@/components/projects/ProjectsHero";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { LandmarkProject } from "@/components/projects/LandmarkProject";
import { AgroEstates } from "@/components/projects/AgroEstates";
import { Method } from "@/components/projects/Method";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "Projects — Selected Work Across East Africa | Weyra",
  description:
    "The Weyra Group portfolio: a national university expansion in Bor, road and dry port works in South Sudan, four agro estates in Ethiopia and bulk supply across three markets.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — Weyra Group, East Africa",
    description:
      "Evidence in the ground: construction, transport, agro-industry and supply records with the numbers behind them.",
    type: "website",
    locale: "en_GB",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ProjectsHero />
        <ProjectIndex />
        <LandmarkProject />
        <AgroEstates />
        <Method />
        <FinalCta
          eyebrow="06 — Start a conversation"
          title="Your project could be the next record here."
          body="Bring us a mandate, a programme or a supply requirement. We will tell you plainly whether we can carry it, what the record would need, and what it would take."
        />
      </main>
      <Footer />
    </>
  );
}

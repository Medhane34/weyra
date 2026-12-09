import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutHero } from "@/components/about/AboutHero";
import { Story } from "@/components/about/Story";
import { Principles } from "@/components/about/Principles";
import { Leadership } from "@/components/about/Leadership";
import { ManagementTeam } from "@/components/about/ManagementTeam";
import { Structure } from "@/components/about/Structure";
import { Licenses } from "@/components/about/Licenses";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "About the Group — Weyra Group, East Africa",
  description:
    "Weyra Group is a diversified East African group of private limited companies: Grade I construction, project financing, agro-industry and bulk trade across Ethiopia, Uganda and South Sudan.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About the Group — Weyra Group, East Africa",
    description:
      "Rooted in East Africa, built for impact: the story, principles, leadership and registrations behind Weyra Group.",
    type: "website",
    locale: "en_GB",
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <AboutHero />
        <Story />
        <Principles />
        <Leadership />
        <ManagementTeam />
        <Structure />
        <Licenses />
        <FinalCta
          eyebrow="08 — Start a conversation"
          title="Let’s explore what we can build together."
          body="If the group looks like the right counterparty for a project, a mandate or a supply contract, tell us what you have in mind. We answer directly."
        />
      </main>
      <Footer />
    </>
  );
}

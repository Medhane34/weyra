import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { OccasionIndex } from "@/components/gallery/OccasionIndex";
import { OccasionBlock } from "@/components/gallery/OccasionBlock";
import { FinalCta } from "@/components/home/FinalCta";
import { occasions } from "@/lib/content/gallery";

export const metadata: Metadata = {
  title: "Gallery — Occasions, Site Visits & Briefings | Weyra",
  description:
    "Photographs from the Weyra Group's working occasions: plant and site inspections, engineering walk-throughs, delegations, briefings and hosted meetings across East Africa.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery — Weyra Group, East Africa",
    description:
      "The work, and the rooms it is agreed in: site inspections, delegations and hosted occasions, photograph by photograph.",
    type: "website",
    locale: "en_GB",
  },
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <GalleryHero />
        <OccasionIndex />
        {occasions.map((occasion, index) => (
          <OccasionBlock key={occasion.slug} occasion={occasion} index={index} />
        ))}
        <FinalCta
          eyebrow="06 — Start a conversation"
          title="Come and see the work for yourself."
          body="Site visits, briefings and introductions are part of how the group works. If you would like to arrange one, tell us what you have in mind and who would need to be in the room."
        />
      </main>
      <Footer />
    </>
  );
}

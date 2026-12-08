import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactHero } from "@/components/contact/ContactHero";
import { EnquirySection } from "@/components/contact/EnquirySection";
import { DirectChannels } from "@/components/contact/DirectChannels";
import { Office } from "@/components/contact/Office";
import { EnquiryGuide } from "@/components/contact/EnquiryGuide";
import { Response } from "@/components/contact/Response";
import { Routing } from "@/components/contact/Routing";
import { ClosingBand } from "@/components/contact/ClosingBand";

export const metadata: Metadata = {
  title: "Contact — Kampala Office & Direct Lines | Weyra",
  description:
    "Contact Weyra Engineering & General Trading Ltd: South Point Mall Building, Gabba Road, Kabalagala, Kampala. Telephone, WhatsApp, email and a routed project enquiry.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Weyra Group, East Africa",
    description:
      "Write to the desk that can answer: engineering, financing, agro-industry, supply or partnerships. Kampala office, Ethiopian direct lines.",
    type: "website",
    locale: "en_GB",
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ContactHero />
        <EnquirySection />
        <DirectChannels />
        <Office />
        <EnquiryGuide />
        <Response />
        <Routing />
        <ClosingBand />
      </main>
      <Footer />
    </>
  );
}

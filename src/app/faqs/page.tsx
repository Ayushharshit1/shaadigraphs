import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { FaqAccordion } from "@/components/faqs/FaqAccordion";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about Shaadigraphs' booking process, 20% token policy, 72-hour social preview, destination travel, and VIP Client Portal.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        theme="ivory"
        eyebrow="Planning & Process"
        title="Frequently Asked Questions"
        description="Everything couples ask before reserving their wedding dates with Shaadigraphs."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
      />
      <section className="bg-[#F8F5EF] text-[#141311] py-16 sm:py-24">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <FaqAccordion />
        </div>
      </section>
      <EnquirySection />
    </>
  );
}

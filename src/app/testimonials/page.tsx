import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: "Couple Testimonials",
  description:
    "Read verified words from couples whose weddings Shaadigraphs documented across Darbhanga, Patna, and Bihar.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        theme="ivory"
        eyebrow="Verified Couple Experiences"
        title="Words From Our Couples"
        description="Authentic reflections from brides, grooms, and families who trusted Shaadigraphs with their wedding memories."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Testimonials" }]}
      />
      <TestimonialsSection eagerPortrait />
      <EnquirySection />
    </>
  );
}

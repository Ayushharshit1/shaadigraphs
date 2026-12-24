import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { FeaturedFilmsSection } from "@/components/home/FeaturedFilmsSection";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: "Wedding Films",
  description:
    "Watch handcrafted 4K wedding teasers, pre-wedding films, and traditional Mithila wedding cinema by Shaadigraphs across Darbhanga, Patna, and Pan-India.",
  alternates: { canonical: "/films" },
};

export default function FilmsPage() {
  return (
    <>
      <PageHero
        eyebrow="Cinematic Archive"
        title="Wedding Films &amp; Pre-Wedding Cinema"
        description="Every film is crafted around real voices, unspoken glances, and cultural rituals—scored and graded for timeless emotional depth."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Wedding Films" }]}
      />
      <FeaturedFilmsSection initialCount={12} showAllLink={false} eagerFirst />
      <EnquirySection />
    </>
  );
}

import { FilmHeroShowcase } from "@/components/home/FilmHeroShowcase";
import { FeaturedFilmsSection } from "@/components/home/FeaturedFilmsSection";
import { DestinationMapSection } from "@/components/home/DestinationMapSection";
import { PhotographyPreviewSection } from "@/components/home/PhotographyPreviewSection";
import { AboutPreviewSection } from "@/components/home/AboutPreviewSection";
import { ServicesPreviewSection } from "@/components/home/ServicesPreviewSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { SocialConnectSection } from "@/components/home/SocialConnectSection";
import { EnquirySection } from "@/components/home/EnquirySection";
import { SITE_CONFIG } from "@/data/shaadigraphs";

export default function HomePage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.brandName,
    url: "https://shaadigraphs.in",
    image:
      "https://shaadigraphs.in/images/drive/1qbC3fhoMglpd7q533wFurkITThm28hSP.jpg",
    telephone: SITE_CONFIG.contact.phoneDisplay,
    description:
      "Luxury wedding photography and 4K cinematic wedding filmmaking rooted in Darbhanga and Patna, serving Mithila, Bihar and Pan-India since 2018.",
    areaServed: ["Darbhanga", "Patna", "Madhubani", "Bihar", "India"],
    sameAs: [
      SITE_CONFIG.contact.instagramUrl,
      SITE_CONFIG.contact.youtubeUrl,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <FilmHeroShowcase />
      <FeaturedFilmsSection initialCount={6} showAllLink />
      <DestinationMapSection />
      <PhotographyPreviewSection initialLimit={9} showExploreButton />
      <AboutPreviewSection />
      <TestimonialsSection />
      <ServicesPreviewSection />
      <SocialConnectSection />
      <EnquirySection />
    </>
  );
}

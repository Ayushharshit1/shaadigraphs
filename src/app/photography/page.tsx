import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { PhotographyPreviewSection } from "@/components/home/PhotographyPreviewSection";
import { DriveCollectionsExplorer } from "@/components/photography/DriveCollectionsExplorer";
import { EnquirySection } from "@/components/home/EnquirySection";
import { PHOTOS } from "@/data/shaadigraphs";

export const metadata: Metadata = {
  title: "Photography Portfolio",
  description:
    "Explore Shaadigraphs' editorial wedding photography portfolio—bridal portraits, candid emotions, engagements, Haldi, and traditional Mithila ceremonies.",
  alternates: { canonical: "/photography" },
};

const PHOTO_CATEGORIES = Array.from(new Set(PHOTOS.map((p) => p.category))).map(
  (cat) => ({
    label: cat,
    slug: cat.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  })
);

export default function PhotographyPage() {
  return (
    <>
      <PageHero
        eyebrow="Editorial Photography"
        title="Moments That Stay With You"
        description="Mixed portrait and cinema compositions preserving bridal poise, candid family laughter, and sacred Mithila rituals."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Photography" }]}
      />

      {/* Category Sub-page Quick Links */}
      <div className="bg-[#0B0B0B] border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 py-4 flex items-center gap-3 overflow-x-auto no-scrollbar">
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#A6A6A6] shrink-0">
            Dedicated Galleries:
          </span>
          {PHOTO_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/photography/${cat.slug}`}
              className="shrink-0 text-xs uppercase tracking-[0.18em] text-[#C5A46D] hover:text-[#F8F5EF] px-3 py-1.5 border border-white/10 rounded-full transition-colors"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      <PhotographyPreviewSection initialLimit={24} showExploreButton={false} eagerFirst />
      <DriveCollectionsExplorer />
      <EnquirySection />
    </>
  );
}

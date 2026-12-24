import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PHOTOS } from "@/data/shaadigraphs";
import { PageHero } from "@/components/layout/PageHero";
import { StoryGalleryClient } from "@/components/stories/StoryGalleryClient";
import { EnquirySection } from "@/components/home/EnquirySection";

function slugifyCategory(cat: string) {
  return cat.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function generateStaticParams() {
  const unique = Array.from(new Set(PHOTOS.map((p) => p.category)));
  return unique.map((cat) => ({ slug: slugifyCategory(cat) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const match = PHOTOS.find((p) => slugifyCategory(p.category) === slug);
  if (!match) return { title: "Gallery Not Found" };

  return {
    title: `${match.category} Photography`,
    description: `Curated ${match.category.toLowerCase()} photography captured by Shaadigraphs across Darbhanga, Patna, and Pan-India.`,
    alternates: { canonical: `/photography/${slug}` },
  };
}

async function PhotographyCategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const photos = PHOTOS.filter((p) => slugifyCategory(p.category) === slug);
  if (photos.length === 0) notFound();

  const categoryLabel = photos[0].category;

  return (
    <>
      <PageHero
        eyebrow="Curated Collection"
        title={categoryLabel}
        description={`Authentic ${categoryLabel.toLowerCase()} frames captured with true-to-life color science and unobtrusive candid storytelling.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Photography", href: "/photography" },
          { label: categoryLabel },
        ]}
      />

      <section className="bg-[#0B0B0B] text-[#F8F5EF] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Link
            href="/photography"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C5A46D] hover:text-[#F8F5EF] mb-8 min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Photography Categories</span>
          </Link>
          <StoryGalleryClient photos={photos} eagerFirst />
        </div>
      </section>

      <EnquirySection />
    </>
  );
}

export default function PhotographyCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[100svh] bg-[#0B0B0B] text-[#A6A6A6] pt-36 pb-24 flex items-center justify-center text-sm">
          Loading photography collection…
        </div>
      }
    >
      <PhotographyCategoryContent params={params} />
    </Suspense>
  );
}

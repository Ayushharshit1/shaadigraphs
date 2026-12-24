import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { STORIES } from "@/data/shaadigraphs";
import { PageHero } from "@/components/layout/PageHero";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: "Wedding Stories",
  description:
    "Editorial wedding journals and couple stories captured by Shaadigraphs across Darbhanga, Rajnagar Palace, Mithila Haat, and Bihar.",
  alternates: { canonical: "/stories" },
};

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Editorial Journals"
        title="Wedding Stories"
        description="Real couples, sacred Mithila customs, and unscripted celebrations documented with cinema and stillness."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Wedding Stories" }]}
      />

      <section className="bg-[#0B0B0B] text-[#F8F5EF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 space-y-16">
          {STORIES.map((story, idx) => (
            <article
              key={story.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 border-b border-white/10 last:border-b-0 last:pb-0"
            >
              <Link
                href={`/stories/${story.slug}`}
                className={`lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#171717] group ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={story.heroImage}
                  alt={story.headline}
                  fill
                  loading={idx === 0 ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? "high" : undefined}
                  sizes="(min-width: 1440px) 750px, (min-width: 1024px) 54vw, 92vw"
                  style={{
                    objectPosition: story.heroObjectPosition || "50% 35%",
                  }}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </Link>

              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A46D]">
                  {story.location}
                  {story.dateLabel ? ` • ${story.dateLabel}` : ""}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#F8F5EF] mt-2 font-light">
                  {story.couple}
                </h2>
                <p className="font-editorial italic text-xl text-[#E8DFD2]/85 mt-1">
                  {story.headline}
                </p>
                <p className="mt-4 text-sm text-[#A6A6A6] leading-relaxed">
                  {story.excerpt}
                </p>
                <Link
                  href={`/stories/${story.slug}`}
                  className="editorial-link mt-7 text-xs uppercase tracking-[0.22em] text-[#C5A46D] min-h-[44px]"
                >
                  <span>Open Wedding Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <EnquirySection />
    </>
  );
}

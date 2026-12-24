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

      <section className="bg-[#FAFAFA] text-[#191919] py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-14">
          {STORIES.map((story, idx) => (
            <article
              key={story.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-black/10 last:border-b-0 last:pb-0"
            >
              <Link
                href={`/stories/${story.slug}`}
                className={`lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#141414] group ${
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
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#CA3931] font-medium">
                  {story.location}
                  {story.dateLabel ? ` • ${story.dateLabel}` : ""}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#191919] mt-2 font-light">
                  {story.couple}
                </h2>
                <p className="font-editorial italic text-xl text-[#404040] mt-1">
                  {story.headline}
                </p>
                <p className="mt-4 text-sm text-[#737373] leading-relaxed">
                  {story.excerpt}
                </p>
                <Link
                  href={`/stories/${story.slug}`}
                  className="editorial-link mt-7 text-xs uppercase tracking-[0.2em] text-[#191919] hover:text-[#CA3931] font-medium min-h-[44px]"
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

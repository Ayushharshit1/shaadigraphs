import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CRAFT_PILLARS, SITE_CONFIG } from "@/data/shaadigraphs";
import { PageHero } from "@/components/layout/PageHero";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story and documentary filmmaking philosophy behind Shaadigraphs—framing wedding legacies across Darbhanga, Patna, and Pan-India since 2018.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        theme="ivory"
        eyebrow={`Framing Legacies Since ${SITE_CONFIG.foundedYear}`}
        title="Behind Every Frame"
        description="Led by Creative Director Anand, Shaadigraphs blends modern documentary filmmaking with the sacred heritage of Mithila and Indian weddings."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Editorial Story Bands */}
      <section className="bg-[#F8F5EF] text-[#141311] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 space-y-20">
          {/* Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative aspect-[4/5] overflow-hidden bg-[#171717]">
              <Image
                src="/images/dsc-1100-raw-emotion.jpg"
                alt="Emotional Bihar wedding photograph by Shaadigraphs"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, 92vw"
                className="object-cover object-[50%_25%]"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8F7040]">
                The Beginning — {SITE_CONFIG.foundedYear}
              </p>
              <h2 className="display-sub text-[#141311] font-light">
                Raw emotions captured with cinematic grandeur
              </h2>
              <p className="text-sm sm:text-base text-[#5C574F] leading-relaxed">
                Every celebration has a heartbeat, every glance tells a story,
                and every milestone is a grand chapter in your family&apos;s
                history. Founded in {SITE_CONFIG.foundedYear}, Shaadigraphs grew
                out of a commitment to replace stiff, staged wedding videos with
                honest cinema.
              </p>
              <p className="text-sm sm:text-base text-[#5C574F] leading-relaxed">
                Rooted in Darbhanga and Patna across Bihar, and travelling
                Pan-India, we take only {SITE_CONFIG.annualWeddingLimit} weddings
                a year. That deliberate limit guarantees that every couple works
                directly with Anand and our senior crew from storyboard to final
                color-graded delivery.
              </p>

              <p className="font-devanagari text-lg text-[#141311]/90 pt-4 border-t border-[#141311]/12 leading-relaxed">
                {SITE_CONFIG.hindiPhilosophy}
              </p>
            </div>
          </div>

          {/* Row 2 Alternating */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 lg:order-2 relative aspect-[16/10] overflow-hidden bg-[#171717]">
              <Image
                src="/images/mithilathumb.jpg"
                alt="Traditional Mithila Kohbar wall painting documented by Shaadigraphs"
                fill
                sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 lg:order-1 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8F7040]">
                The Shaadigraphs Craft
              </p>
              <h2 className="display-sub text-[#141311] font-light">
                Four pillars behind every film &amp; album
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {CRAFT_PILLARS.map((p) => (
                  <div
                    key={p.number}
                    className="border-t border-[#141311]/15 pt-4"
                  >
                    <span className="text-[11px] tracking-[0.24em] text-[#8F7040] font-semibold">
                      {p.number}
                    </span>
                    <h3 className="font-editorial text-xl text-[#141311] mt-1">
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C574F] mt-1.5 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap gap-6">
                <Link
                  href="/team"
                  className="editorial-link text-xs font-semibold uppercase tracking-[0.22em] text-[#141311] min-h-[44px]"
                >
                  <span>Meet Our Crew</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/films"
                  className="editorial-link text-xs font-semibold uppercase tracking-[0.22em] text-[#8F7040] min-h-[44px]"
                >
                  <span>Watch Our Films</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}

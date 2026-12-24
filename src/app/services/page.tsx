import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/shaadigraphs";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesPreviewSection } from "@/components/home/ServicesPreviewSection";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: "Services & Wedding Collections",
  description:
    "Explore Shaadigraphs' luxury wedding photography, 4K cinematic films, pre-wedding sessions, aerial drone cinematography, and heirloom wedding collections.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        theme="ivory"
        eyebrow="Bespoke Wedding Coverage"
        title="Services &amp; Collections"
        description="Tailored multi-day wedding documentation, pre-wedding cinema, and archival photobooks crafted around your celebrations."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-[#F8F5EF] text-[#141311] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 space-y-20">
          {SERVICES.map((srv, idx) => (
            <div
              key={srv.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pb-16 border-b border-[#141311]/12 last:border-b-0 last:pb-0"
            >
              <div
                className={`lg:col-span-6 relative aspect-[16/10] overflow-hidden bg-[#171717] ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={srv.image}
                  alt={srv.title}
                  fill
                  loading={idx === 0 ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? "high" : undefined}
                  sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, 92vw"
                  style={{ objectPosition: srv.imagePosition || "50% 30%" }}
                  className="object-cover"
                />
              </div>

              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#8F7040] font-semibold">
                  {srv.number} — {srv.tagline}
                </span>
                <h2 className="display-sub text-[#141311] mt-2 font-light">
                  {srv.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#5C574F] leading-relaxed">
                  {srv.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {srv.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#141311]/85"
                    >
                      <Check className="w-4 h-4 text-[#8F7040] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href={`/enquire?service=${encodeURIComponent(srv.title)}`}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[#141311] hover:bg-[#8F7040] text-[#F8F5EF] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                  >
                    <span>Enquire About {srv.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServicesPreviewSection />
      <EnquirySection />
    </>
  );
}

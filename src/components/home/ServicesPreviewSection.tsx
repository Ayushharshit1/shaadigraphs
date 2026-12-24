"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  COLLECTIONS,
  SERVICES,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/shaadigraphs";

export function ServicesPreviewSection() {
  return (
    <section
      id="services"
      className="bg-[#0B0B0B] text-[#F8F5EF] py-20 sm:py-28 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Services Editorial Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#C5A46D]">
              Craft &amp; Commissions
            </p>
            <h2 className="display-section mt-3 font-light">
              Curated Services &amp; Collections
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A6A6A6] max-w-xl">
              From intimate pre-wedding chronicles to multi-day Mithila and
              destination sagas, every commission is tailored to your rituals.
            </p>
          </div>
          <Link
            href="/services"
            className="editorial-link text-xs uppercase tracking-[0.22em] text-[#C5A46D] min-h-[44px] shrink-0"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Visual Editorial Service Strips */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.slice(0, 3).map((srv) => (
            <article
              key={srv.slug}
              className="group border border-white/10 bg-[#171717]/50 flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={srv.image}
                  alt={srv.title}
                  fill
                  sizes="(min-width: 1440px) 430px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
                  style={{ objectPosition: srv.imagePosition || "50% 30%" }}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-[11px] uppercase tracking-[0.28em] text-[#C5A46D]">
                  {srv.number}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="font-editorial text-2xl text-[#F8F5EF]">
                    {srv.title}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C5A46D]/90 mt-1">
                    {srv.tagline}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm text-[#A6A6A6] leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href="/services"
                    className="editorial-link text-xs uppercase tracking-[0.2em] text-[#E8DFD2] hover:text-[#C5A46D] min-h-[44px]"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/enquire?service=${encodeURIComponent(srv.title)}`}
                    className="text-xs uppercase tracking-[0.2em] text-[#C5A46D] hover:text-[#E8DFD2] min-h-[44px] inline-flex items-center"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Verified Wedding Collections */}
        <div className="mt-16 pt-14 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D]">
                Wedding Investment Tiers
              </p>
              <h3 className="display-sub mt-2 text-[#F8F5EF] font-light">
                Lock your date with a {SITE_CONFIG.bookingTokenPercent}% booking
                token
              </h3>
            </div>
            <p className="text-xs text-[#A6A6A6]">
              Limited to {SITE_CONFIG.annualWeddingLimit} weddings per year for
              director-led quality.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {COLLECTIONS.map((col) => (
              <div
                key={col.id}
                className={`p-7 sm:p-8 flex flex-col justify-between border transition-colors ${
                  col.featured
                    ? "border-[#C5A46D]/65 bg-[#171717]"
                    : "border-white/10 bg-[#171717]/40 hover:border-white/25"
                }`}
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#C5A46D]">
                    {col.badge}
                  </span>
                  <h4 className="font-editorial text-3xl text-[#F8F5EF] mt-2">
                    {col.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#A6A6A6]">
                    {col.subtitle}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {col.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E8DFD2]/90"
                      >
                        <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={`/enquire?collection=${encodeURIComponent(col.title)}`}
                    className={`flex-1 min-h-[46px] px-5 rounded-full inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                      col.featured
                        ? "bg-[#C5A46D] text-[#0B0B0B] hover:bg-[#E8DFD2]"
                        : "bg-[#F8F5EF] text-[#0B0B0B] hover:bg-[#C5A46D]"
                    }`}
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(col.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] px-5 rounded-full border border-white/20 hover:border-[#C5A46D] inline-flex items-center justify-center text-xs uppercase tracking-[0.18em] text-[#E8DFD2] hover:text-[#C5A46D] transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

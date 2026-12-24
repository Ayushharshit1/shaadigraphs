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
      className="bg-[#FAFAFA] text-[#191919] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-black/10"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Services Editorial Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#CA3931] font-medium">
              Craft &amp; Commissions
            </p>
            <h2 className="display-section mt-2 font-light">
              Curated Services &amp; Collections
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#737373] max-w-xl">
              From intimate pre-wedding chronicles to multi-day Mithila and
              destination sagas, every commission is tailored to your rituals.
            </p>
          </div>
          <Link
            href="/services"
            className="editorial-link text-xs uppercase tracking-[0.18em] text-[#191919] hover:text-[#CA3931] min-h-[44px] shrink-0 font-medium"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Visual Editorial Service Strips */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.slice(0, 3).map((srv) => (
            <article
              key={srv.slug}
              className="group rounded-[18px] border border-black/10 bg-white flex flex-col overflow-hidden shadow-[0_8px_28px_rgba(0,0,0,0.03)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]">
                <Image
                  src={srv.image}
                  alt={srv.title}
                  fill
                  sizes="(min-width: 1024px) calc((100vw - 260px) / 3), (min-width: 768px) 46vw, 94vw"
                  style={{ objectPosition: srv.imagePosition || "50% 30%" }}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-sm text-[11px] uppercase tracking-[0.22em] text-white">
                  {srv.number}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="font-editorial text-2xl text-[#191919]">
                    {srv.title}
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#CA3931] font-medium mt-1">
                    {srv.tagline}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm text-[#737373] leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                  <Link
                    href="/services"
                    className="editorial-link text-xs uppercase tracking-[0.18em] text-[#191919] hover:text-[#CA3931] min-h-[44px]"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/enquire?service=${encodeURIComponent(srv.title)}`}
                    className="text-xs font-medium uppercase tracking-[0.16em] text-[#CA3931] hover:text-[#191919] min-h-[44px] inline-flex items-center"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Verified Wedding Collections */}
        <div className="mt-14 pt-12 border-t border-black/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#CA3931] font-medium">
                Wedding Investment Tiers
              </p>
              <h3 className="display-sub mt-1.5 text-[#191919] font-light">
                Lock your date with a {SITE_CONFIG.bookingTokenPercent}% booking
                token
              </h3>
            </div>
            <p className="text-xs text-[#737373]">
              Limited to {SITE_CONFIG.annualWeddingLimit} weddings per year for
              director-led quality.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {COLLECTIONS.map((col) => (
              <div
                key={col.id}
                className={`p-7 sm:p-8 rounded-[18px] flex flex-col justify-between border transition-colors ${
                  col.featured
                    ? "border-[#191919] bg-[#141414] text-white"
                    : "border-black/10 bg-white text-[#191919]"
                }`}
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#CA3931] font-semibold">
                    {col.badge}
                  </span>
                  <h4 className="font-editorial text-3xl mt-2">{col.title}</h4>
                  <p
                    className={`mt-2 text-xs sm:text-sm ${
                      col.featured ? "text-white/70" : "text-[#737373]"
                    }`}
                  >
                    {col.subtitle}
                  </p>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 ${
                      col.featured ? "border-white/15" : "border-black/10"
                    }`}
                  >
                    {col.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                          col.featured ? "text-white/90" : "text-[#404040]"
                        }`}
                      >
                        <Check className="w-4 h-4 text-[#CA3931] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-8 pt-6 border-t flex flex-col sm:flex-row gap-3 ${
                    col.featured ? "border-white/15" : "border-black/10"
                  }`}
                >
                  <Link
                    href={`/enquire?collection=${encodeURIComponent(col.title)}`}
                    className={`flex-1 min-h-[46px] px-5 rounded-full inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                      col.featured
                        ? "bg-[#CA3931] text-white hover:bg-[#B22E27]"
                        : "bg-[#191919] text-white hover:bg-[#CA3931]"
                    }`}
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(col.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`min-h-[46px] px-5 rounded-full border inline-flex items-center justify-center text-xs uppercase tracking-[0.16em] transition-colors ${
                      col.featured
                        ? "border-white/25 text-white hover:border-white"
                        : "border-black/20 text-[#191919] hover:border-[#191919]"
                    }`}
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

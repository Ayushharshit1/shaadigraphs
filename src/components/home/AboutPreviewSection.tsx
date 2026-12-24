"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CRAFT_PILLARS, SITE_CONFIG } from "@/data/shaadigraphs";

export function AboutPreviewSection() {
  return (
    <section
      id="behind-every-frame"
      className="bg-[#FAFAFA] text-[#191919] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-black/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Monochrome Portrait Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#141414]">
              <Image
                src="/images/dsc-1100-raw-emotion.jpg"
                alt="Unscripted emotional moment during a traditional Bihar wedding"
                fill
                sizes="(min-width: 1024px) calc((100vw - 260px) * 0.42), 92vw"
                className="object-cover object-[50%_25%] grayscale transition-all duration-700 hover:grayscale-0 hover:scale-[1.03]"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-4 lg:-right-6 w-full sm:w-56 rounded-[14px] border border-white/10 bg-[#141414] text-white p-4 shadow-xl">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#CA3931] font-medium">
                Darbhanga • Patna • Pan-India
              </p>
              <p className="font-editorial text-xl mt-1">
                Framing Legacies Since {SITE_CONFIG.foundedYear}
              </p>
            </div>
          </div>

          {/* Editorial Copy & Craft Standards */}
          <div className="lg:col-span-7 lg:pl-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#CA3931] font-medium">
              Our Philosophy
            </p>
            <h2 className="display-section mt-2 text-[#191919] font-light">
              Behind Every Frame
            </h2>

            <p className="mt-5 font-editorial text-2xl sm:text-3xl text-[#191919] leading-snug">
              Every celebration has a heartbeat, every glance tells a story, and
              every milestone deserves to live with cinema-grade honesty.
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#737373] leading-relaxed max-w-2xl">
              At Shaadigraphs, led by Creative Director{" "}
              {SITE_CONFIG.creativeDirector}, our visual language blends
              modern documentary filmmaking with the timeless grace of Mithila
              and Indian heritage. We take only{" "}
              {SITE_CONFIG.annualWeddingLimit} weddings a year so every ritual,
              tear, and celebration receives unhurried artistic attention.
            </p>

            {/* 4 Authentic Craft Pillars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-7 border-t border-black/10">
              {CRAFT_PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex flex-col gap-1">
                  <span className="text-[11px] tracking-[0.2em] text-[#CA3931] font-semibold">
                    {pillar.number}
                  </span>
                  <h3 className="font-editorial text-xl text-[#191919]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#737373] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[#191919] hover:bg-[#CA3931] text-white text-xs font-medium uppercase tracking-[0.16em] transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/team"
                className="editorial-link text-xs font-semibold uppercase tracking-[0.18em] text-[#191919] hover:text-[#CA3931] min-h-[44px]"
              >
                <span>Meet Our Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

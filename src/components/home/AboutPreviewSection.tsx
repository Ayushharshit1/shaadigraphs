"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CRAFT_PILLARS, SITE_CONFIG } from "@/data/shaadigraphs";

export function AboutPreviewSection() {
  return (
    <section
      id="behind-every-frame"
      className="bg-[#F8F5EF] text-[#141311] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Dual-Frame Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#171717]">
              <Image
                src="/images/dsc-1100-raw-emotion.jpg"
                alt="Unscripted emotional moment during a traditional Bihar wedding"
                fill
                sizes="(min-width: 1440px) 540px, (min-width: 1024px) 38vw, 92vw"
                className="object-cover object-[50%_25%] transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-6 lg:-right-8 w-full sm:w-56 border border-[#141311]/15 bg-[#0B0B0B] text-[#F8F5EF] p-4 shadow-xl">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A46D]">
                Darbhanga • Patna • Pan-India
              </p>
              <p className="font-editorial text-xl mt-1">
                Framing Legacies Since {SITE_CONFIG.foundedYear}
              </p>
            </div>
          </div>

          {/* Editorial Copy & Craft Standards */}
          <div className="lg:col-span-7 lg:pl-4">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#8F7040]">
              Our Philosophy
            </p>
            <h2 className="display-section mt-3 text-[#141311] font-light">
              Behind Every Frame
            </h2>

            <p className="mt-6 font-editorial text-xl sm:text-2xl text-[#141311]/90 leading-relaxed">
              Every celebration has a heartbeat, every glance tells a story, and
              every milestone deserves to live with cinema-grade honesty.
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#5C574F] leading-relaxed max-w-2xl">
              At Shaadigraphs, led by Creative Director{" "}
              {SITE_CONFIG.creativeDirector}, our visual language blends
              modern documentary filmmaking with the timeless grace of Mithila
              and Indian heritage. We take only{" "}
              {SITE_CONFIG.annualWeddingLimit} weddings a year so every ritual,
              tear, and celebration receives unhurried artistic attention.
            </p>

            {/* 4 Authentic Craft Pillars */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-[#141311]/12">
              {CRAFT_PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex flex-col gap-1.5">
                  <span className="text-[11px] tracking-[0.24em] text-[#8F7040] font-semibold">
                    {pillar.number}
                  </span>
                  <h3 className="font-editorial text-xl text-[#141311]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C574F] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="editorial-link text-xs font-semibold uppercase tracking-[0.22em] text-[#141311] hover:text-[#8F7040] min-h-[44px]"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/team"
                className="editorial-link text-xs font-semibold uppercase tracking-[0.22em] text-[#5C574F] hover:text-[#141311] min-h-[44px]"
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

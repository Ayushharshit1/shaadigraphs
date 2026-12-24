"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { SITE_CONFIG, TESTIMONIALS } from "@/data/shaadigraphs";

export function TestimonialsSection({
  eagerPortrait = false,
}: {
  eagerPortrait?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (TESTIMONIALS.length === 0) return null;

  const current = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      aria-label="Words From Our Couples"
      className="bg-[#F8F5EF] text-[#141311] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
        <div
          className="border border-[#141311]/12 bg-[#EFEAE0] px-5 sm:px-10 lg:px-16 py-12 sm:py-16"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = e.changedTouches[0].clientX - touchStartX.current;
            if (diff > 50) prev();
            else if (diff < -50) next();
            touchStartX.current = null;
          }}
        >
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#8F7040]">
              Verified Couple Reflections
            </p>
            <h2 className="display-section mt-2.5 font-light text-[#141311]">
              Words From Our Couples
            </h2>
          </div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Prev Arrow (Desktop) */}
            <div className="hidden lg:flex lg:col-span-1 justify-start">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous couple testimonial"
                className="w-11 h-11 rounded-full border border-[#141311]/20 hover:border-[#141311] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            {/* Quote Copy */}
            <div className="lg:col-span-5 text-center lg:text-left">
              <blockquote className="font-editorial text-2xl sm:text-3xl text-[#141311] leading-snug">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-7 pt-5 border-t border-[#141311]/15">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#141311]">
                  — {current.couple}
                </p>
                <p className="text-xs text-[#5C574F] mt-1">
                  {current.location} • {current.ceremonyType}
                </p>
              </div>
            </div>

            {/* Couple / Bridal Portrait */}
            <div className="lg:col-span-5">
              {current.portrait && (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171717]">
                  <Image
                    src={current.portrait}
                    alt={`${current.couple} wedding moment`}
                    fill
                    loading={eagerPortrait ? "eager" : "lazy"}
                    fetchPriority={eagerPortrait ? "high" : undefined}
                    sizes="(min-width: 1280px) 480px, (min-width: 1024px) 38vw, 90vw"
                    style={{
                      objectPosition: current.portraitPosition || "50% 25%",
                    }}
                    className="object-cover"
                  />
                </div>
              )}
            </div>

            {/* Next Arrow (Desktop) */}
            <div className="hidden lg:flex lg:col-span-1 justify-end">
              <button
                type="button"
                onClick={next}
                aria-label="Next couple testimonial"
                className="w-11 h-11 rounded-full border border-[#141311]/20 hover:border-[#141311] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Arrows + Progress Dots */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous couple testimonial"
              className="lg:hidden w-11 h-11 rounded-full border border-[#141311]/20 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View testimonial from ${item.couple}`}
                  className="py-2 px-1 cursor-pointer"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      idx === index
                        ? "w-8 bg-[#141311]"
                        : "w-2 bg-[#141311]/25 hover:bg-[#141311]/50"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next couple testimonial"
              className="lg:hidden w-11 h-11 rounded-full border border-[#141311]/20 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs">
            <a
              href={SITE_CONFIG.contact.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link uppercase tracking-[0.2em] text-[#5C574F] hover:text-[#141311] min-h-[44px]"
            >
              <span>Share a Review on Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/testimonials"
              className="editorial-link uppercase tracking-[0.2em] text-[#141311] font-semibold min-h-[44px]"
            >
              <span>All Couple Stories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

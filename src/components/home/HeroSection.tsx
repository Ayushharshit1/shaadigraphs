"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { FILMS, HERO_SLIDES, SITE_CONFIG } from "@/data/shaadigraphs";
import { VideoPlayerModal } from "@/components/media/VideoPlayerModal";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reelOpen, setReelOpen] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !isPlaying) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const featuredFilm = FILMS[0];
  const isFirst = activeIndex === 0;

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: currentSlide.src,
    alt: currentSlide.alt,
    fill: true,
    sizes: "100vw",
    quality: 85,
    loading: "eager",
    fetchPriority: isFirst ? "high" : "auto",
    style: { objectPosition: currentSlide.objectPosition },
  });

  const {
    props: { srcSet: mobileSrcSet, ...mobileImgProps },
  } = getImageProps({
    src: currentSlide.mobileSrc,
    alt: currentSlide.alt,
    fill: true,
    sizes: "100vw",
    quality: 85,
    loading: "eager",
    fetchPriority: isFirst ? "high" : "auto",
    style: { objectPosition: currentSlide.objectPosition },
  });

  return (
    <section
      aria-label="Shaadigraphs Hero Showcase"
      className="relative w-full min-h-[100svh] bg-[#0B0B0B] overflow-hidden flex flex-col justify-end"
    >
      {/* Full-bleed Photographic Slideshow */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <picture className="absolute inset-0 block w-full h-full animate-ken-burns">
              {currentSlide.src !== currentSlide.mobileSrc && (
                <source
                  media="(min-width: 640px)"
                  srcSet={desktopSrcSet}
                  sizes="100vw"
                />
              )}
              <img
                {...mobileImgProps}
                srcSet={mobileSrcSet}
                alt={currentSlide.alt}
                className="w-full h-full object-cover"
              />
            </picture>
          </motion.div>
        </AnimatePresence>

        {/* Subtle Cinematic Scrims preserving couple visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/60 to-[#0B0B0B]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/75 via-[#0B0B0B]/25 to-transparent" />
      </div>

      {/* Previous / Next Subtle Side Chevrons on Desktop */}
      <button
        type="button"
        aria-label="Previous hero frame"
        onClick={() =>
          setActiveIndex(
            (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
          )
        }
        className="hidden md:inline-flex absolute left-5 lg:left-8 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-11 h-11 rounded-full border border-white/20 bg-[#0B0B0B]/35 text-[#F8F5EF]/80 hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        aria-label="Next hero frame"
        onClick={() =>
          setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
        }
        className="hidden md:inline-flex absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-11 h-11 rounded-full border border-white/20 bg-[#0B0B0B]/35 text-[#F8F5EF]/80 hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
      </button>

      {/* Editorial Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 pt-28 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D] mb-4">
              {currentSlide.location} • Framing Legacies Since{" "}
              {SITE_CONFIG.foundedYear}
            </p>

            <h1 className="display-hero text-[#F8F5EF] font-light">
              Your Love.{" "}
              <span className="italic font-normal text-[#E8DFD2]">
                Our Lens.
              </span>{" "}
              Forever.
            </h1>

            <p className="mt-5 text-sm sm:text-base lg:text-lg text-[#E8DFD2]/90 max-w-xl leading-relaxed font-light">
              {SITE_CONFIG.subTagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => setReelOpen(true)}
                className="group inline-flex items-center gap-3 min-h-[48px] px-6 sm:px-7 rounded-full bg-[#F8F5EF] hover:bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Our Films</span>
              </button>

              <Link
                href="/photography"
                className="group inline-flex items-center gap-2.5 min-h-[48px] px-6 sm:px-7 rounded-full border border-white/30 hover:border-[#C5A46D] bg-[#0B0B0B]/40 backdrop-blur-sm text-[#F8F5EF] hover:text-[#C5A46D] text-xs font-medium uppercase tracking-[0.22em] transition-colors"
              >
                <span>Explore Photography</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Bottom-Right Controls: Slide Dots, Pause/Play, Scroll Indicator */}
          <div className="lg:col-span-4 flex flex-wrap lg:flex-col items-center lg:items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause showcase" : "Play showcase"}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 bg-[#0B0B0B]/45 text-[#F8F5EF] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 ml-0.5" />
                )}
              </button>

              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Hero frames"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`View frame ${idx + 1}: ${slide.couple}`}
                      onClick={() => setActiveIndex(idx)}
                      className="py-3 px-0.5 cursor-pointer"
                    >
                      <span
                        className={`block h-1 rounded-full transition-all duration-300 ${
                          active
                            ? "w-8 bg-[#C5A46D]"
                            : "w-2 bg-white/40 hover:bg-white/70"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <a
              href="#behind-every-frame"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#E8DFD2]/75 hover:text-[#C5A46D] transition-colors min-h-[44px]"
            >
              <span>Scroll to Explore</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {reelOpen && (
        <VideoPlayerModal
          film={featuredFilm}
          onClose={() => setReelOpen(false)}
        />
      )}
    </section>
  );
}

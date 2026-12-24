"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Search,
  VolumeX,
  X,
} from "lucide-react";
import { FILMS, type FilmItem } from "@/data/shaadigraphs";
import { VideoPlayerModal } from "@/components/media/VideoPlayerModal";

// Open hero showcase with Arun & Megha (Darbhanga Raj & Rajnagar Palace) followed by Vikas & Archana
const HERO_REEL: FilmItem[] = [FILMS[1], FILMS[0], ...FILMS.slice(2)];

export function FilmHeroShowcase() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [inlinePreviewSlug, setInlinePreviewSlug] = useState<string | null>(
    null
  );
  const [query, setQuery] = useState("");
  const [highlightMatch, setHighlightMatch] = useState(-1);
  const [modalFilm, setModalFilm] = useState<FilmItem | null>(null);
  const touchStart = useRef<[number, number]>([0, 0]);
  const searchBoxRef = useRef<HTMLFormElement>(null);

  const film = HERO_REEL[index];
  const isInlinePlaying = inlinePreviewSlug === film.slug;

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return HERO_REEL.filter((f) =>
      [f.title, f.couple, f.location, f.category, ...f.tags]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const move = useCallback((delta: number) => {
    setInlinePreviewSlug(null);
    setIndex((prev) => (prev + delta + HERO_REEL.length) % HERO_REEL.length);
  }, []);

  const chooseFilm = useCallback((item: FilmItem) => {
    setInlinePreviewSlug(null);
    const targetIdx = HERO_REEL.findIndex((f) => f.slug === item.slug);
    if (targetIdx >= 0) {
      setIndex(targetIdx);
    }
    setQuery("");
    setHighlightMatch(-1);
  }, []);

  // Gentle auto-advance when neither inline preview nor full modal is active
  useEffect(() => {
    if (!autoAdvance || isInlinePlaying || modalFilm) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_REEL.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [autoAdvance, isInlinePlaying, modalFilm]);

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Escape") {
      setQuery("");
      setHighlightMatch(-1);
      return;
    }
    if (matches.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightMatch((prev) => (prev + 1) % matches.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightMatch(
        (prev) => (prev - 1 + matches.length) % matches.length
      );
    } else if (e.key === "Enter" && highlightMatch >= 0) {
      e.preventDefault();
      chooseFilm(matches[highlightMatch]);
    }
  };

  return (
    <section
      aria-label="Featured wedding films"
      className="bg-[#FAFAFA] text-[#191919] px-3 sm:px-5 pt-3 sm:pt-5 pb-4"
    >
      {/* Top Search & Utility Bar */}
      <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
        <form
          ref={searchBoxRef}
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (matches.length > 0) {
              const target =
                highlightMatch >= 0 ? matches[highlightMatch] : matches[0];
              chooseFilm(target);
            }
          }}
          onKeyDown={handleSearchKeyDown}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setHighlightMatch(-1);
            }
          }}
          className="relative flex-1 min-w-0 flex items-center h-[44px] sm:h-[46px] rounded-full bg-[#EAEAEA] border border-[#D8D8D8] focus-within:border-[#191919]/45 focus-within:bg-white transition-colors px-4 gap-2.5"
        >
          <Search
            size={18}
            className="text-[#666666] shrink-0"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search wedding films by couple, location, or category"
            placeholder="Search a film here"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setHighlightMatch(-1);
            }}
            className="w-full min-w-0 bg-transparent text-[15px] sm:text-sm text-[#191919] placeholder:text-[#737373] outline-none"
          />

          {query.trim() && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setHighlightMatch(-1);
              }}
              aria-label="Clear search"
              className="w-8 h-8 rounded-full hover:bg-black/10 flex items-center justify-center text-[#555555] shrink-0 cursor-pointer"
            >
              <X size={15} />
            </button>
          )}

          <button
            type="submit"
            aria-label="Jump to matching film"
            className="w-8 h-8 rounded-full hover:bg-black/10 flex items-center justify-center text-[#404040] shrink-0 cursor-pointer"
          >
            <ArrowRight size={16} />
          </button>

          {/* Real-Time Search Results Dropdown */}
          {query.trim() && (
            <div
              data-lenis-prevent
              role="listbox"
              aria-label="Matching wedding films"
              className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 max-h-[52vh] overflow-y-auto rounded-[16px] bg-white border border-black/10 shadow-[0_18px_42px_rgba(0,0,0,0.16)] p-2"
            >
              {matches.length > 0 ? (
                matches.map((item, idx) => {
                  const highlighted = idx === highlightMatch;
                  return (
                    <div
                      key={item.slug}
                      role="option"
                      aria-selected={highlighted}
                      className={`flex items-center justify-between gap-3 p-2.5 rounded-[12px] transition-colors ${
                        highlighted ? "bg-[#F2F2F2]" : "hover:bg-[#F5F5F5]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => chooseFilm(item)}
                        className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
                      >
                        <div className="relative w-14 h-9 rounded-[8px] overflow-hidden bg-black shrink-0">
                          <Image
                            src={item.thumbnail}
                            alt={item.title}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#191919] truncate">
                            {item.couple}
                          </p>
                          <p className="text-xs text-[#737373] truncate">
                            {item.location} • {item.category}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setQuery("");
                          router.push(`/films/${item.slug}`);
                        }}
                        className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-[#CA3931] hover:underline px-2 py-1.5 cursor-pointer"
                      >
                        Open Page
                      </button>
                    </div>
                  );
                })
              ) : (
                <div className="py-5 px-4 text-center text-sm text-[#737373]">
                  No films found matching &ldquo;{query.trim()}&rdquo;
                </div>
              )}
            </div>
          )}
        </form>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/faqs"
            className="inline-flex items-center justify-center h-[44px] px-5 rounded-full bg-[#191919] hover:bg-black text-white text-[13px] font-medium transition-colors"
          >
            FAQs
          </Link>
          <Link
            href="/enquire"
            className="inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-full bg-[#CA3931] hover:bg-[#B22E27] text-white text-[13px] font-medium transition-colors"
          >
            <span>Enquire</span>
            <ArrowRight size={15} strokeWidth={1.85} />
          </Link>
        </div>
      </div>

      {/* Cinematic Rounded Hero Film Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured wedding films showcase"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            move(-1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            move(1);
          }
        }}
        onTouchStart={(e) => {
          touchStart.current = [e.touches[0].clientX, e.touches[0].clientY];
        }}
        onTouchEnd={(e) => {
          const t = e.changedTouches[0];
          const dx = t.clientX - touchStart.current[0];
          const dy = t.clientY - touchStart.current[1];
          if (Math.abs(dx) > Math.max(50, Math.abs(dy))) {
            move(dx < 0 ? 1 : -1);
          }
        }}
        className="relative isolate overflow-hidden rounded-[16px] sm:rounded-[20px] bg-[#141414] text-white aspect-auto h-[calc(100svh-146px)] min-h-[430px] max-h-[680px] lg:h-auto lg:aspect-[16/9] lg:max-h-[calc(100svh-124px)] lg:min-h-[460px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CA3931]"
      >
        {/* High-Res Still Poster (Instant LCP) or Muted Inline Preview */}
        {isInlinePlaying ? (
          <div className="absolute inset-0 bg-black">
            <iframe
              key={`inline-${film.youtubeId}`}
              src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${film.youtubeId}`}
              title={`${film.title} muted preview`}
              allow="autoplay; encrypted-media; picture-in-picture"
              className="w-full h-full border-0"
            />
          </div>
        ) : (
          <Image
            key={film.slug}
            src={film.thumbnail}
            alt={film.title}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) calc(100vw - 236px), 95vw"
            className="object-cover object-center transition-transform duration-700"
          />
        )}

        {/* Scrim for crisp editorial contrast */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            isInlinePlaying ? "opacity-35" : "opacity-100"
          }`}
          style={{
            background:
              "linear-gradient(120deg, rgba(0,0,0,0.74) 0%, rgba(0,0,0,0.22) 48%, transparent 70%), linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 45%, rgba(0,0,0,0.72) 100%)",
          }}
        />

        {/* Upper-Left Couple & Destination Typography */}
        <div
          className="absolute left-[5%] sm:left-[4%] top-[7%] sm:top-[8%] z-10 max-w-[88%] sm:max-w-[68%] pointer-events-auto"
          aria-live="polite"
        >
          <p className="font-editorial text-[11px] sm:text-[13px] uppercase tracking-[0.14em] text-white/90">
            <span>{film.location}</span>
            <span className="mx-2 text-[#CA3931]">▸</span>
            <span>{film.category}</span>
          </p>

          <h1 className="font-editorial uppercase text-[clamp(2rem,4.3vw,5.1rem)] leading-[1.04] tracking-[0.045em] font-medium text-white mt-1.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            <Link
              href={`/films/${film.slug}`}
              className="hover:text-[#F0E6D6] transition-colors"
            >
              {film.couple}
            </Link>
          </h1>

          <p className="mt-2.5 text-[13px] sm:text-sm text-white/85 max-w-[38ch] leading-relaxed line-clamp-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]">
            {film.synopsis}
          </p>
        </div>

        {/* Prev / Next Carousel Buttons */}
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous featured film"
          className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <ChevronLeft size={30} strokeWidth={1.6} />
        </button>

        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next featured film"
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <ChevronRight size={30} strokeWidth={1.6} />
        </button>

        {/* Bottom Controls Bar */}
        <div className="absolute inset-x-[4%] sm:inset-x-[4%] bottom-[6%] sm:bottom-[6.5%] z-10 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setModalFilm(film)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-white/60 bg-black/45 backdrop-blur-sm hover:bg-white hover:text-[#191919] text-white text-[13px] font-medium transition-colors cursor-pointer"
            >
              <Play size={14} className="fill-current" />
              <span>Watch trailer</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setInlinePreviewSlug((prev) =>
                  prev === film.slug ? null : film.slug
                )
              }
              aria-label={
                isInlinePlaying
                  ? "Stop muted film preview"
                  : "Play muted inline preview"
              }
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-white/30 bg-black/40 backdrop-blur-sm hover:border-white text-white/90 hover:text-white text-xs cursor-pointer transition-colors"
            >
              {isInlinePlaying ? (
                <>
                  <Pause size={13} />
                  <span className="hidden sm:inline">Stop preview</span>
                </>
              ) : (
                <>
                  <VolumeX size={14} />
                  <span className="hidden sm:inline">Mute preview</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setAutoAdvance((v) => !v)}
              aria-label={
                autoAdvance ? "Pause hero slideshow" : "Resume hero slideshow"
              }
              className="w-11 h-11 rounded-full border border-white/25 bg-black/35 hover:border-white text-white/85 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {autoAdvance ? <Pause size={14} /> : <Play size={14} />}
            </button>
          </div>

          {/* Right Slide Indicators + Counter */}
          <div className="flex items-center gap-3">
            <div
              className="hidden md:flex items-center gap-1.5"
              role="tablist"
              aria-label="Choose hero film"
            >
              {HERO_REEL.slice(0, 6).map((item, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show ${item.couple}`}
                    onClick={() => {
                      setInlinePreviewSlug(null);
                      setIndex(idx);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      active
                        ? "w-7 bg-[#CA3931]"
                        : "w-1.5 bg-white/55 hover:bg-white"
                    }`}
                  />
                );
              })}
            </div>

            <span className="font-editorial text-xs sm:text-[13px] tracking-[0.14em] text-white/90">
              {String(index + 1).padStart(2, "0")}{" "}
              <span className="mx-1 opacity-55">/</span>{" "}
              {String(HERO_REEL.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <VideoPlayerModal film={modalFilm} onClose={() => setModalFilm(null)} />
    </section>
  );
}

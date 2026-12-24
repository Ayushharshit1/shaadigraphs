"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Search } from "lucide-react";
import { FILMS, type FilmItem } from "@/data/shaadigraphs";
import { VideoPlayerModal } from "@/components/media/VideoPlayerModal";

const FILM_FILTERS = [
  "All",
  "Featured",
  "Wedding Highlights",
  "Pre-Wedding Films",
  "Traditional Weddings",
  "Bridal & Rituals",
] as const;

export function FeaturedFilmsSection({
  initialCount = 6,
  showAllLink = true,
  eagerFirst = false,
}: {
  initialCount?: number;
  showAllLink?: boolean;
  eagerFirst?: boolean;
}) {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);

  const filteredFilms = useMemo(() => {
    return FILMS.filter((film) => {
      const matchesFilter =
        selectedFilter === "All" ||
        film.category === selectedFilter ||
        film.tags.includes(selectedFilter);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        film.title.toLowerCase().includes(q) ||
        film.couple.toLowerCase().includes(q) ||
        film.location.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [selectedFilter, query]);

  const displayedFilms = filteredFilms.slice(0, visibleCount);
  const hasMore = displayedFilms.length < filteredFilms.length;

  return (
    <section
      id="films"
      className="bg-[#0B0B0B] text-[#F8F5EF] py-20 sm:py-28 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#C5A46D]">
              Cinematic Archive
            </p>
            <h2 className="display-section mt-3 font-light">
              Stories Worth Remembering
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A6A6A6] max-w-xl">
              Handcrafted 4K wedding teasers, pre-wedding films, and traditional
              celebrations captured across Mithila, Bihar &amp; Pan-India.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80">
            <label htmlFor="film-search-input" className="sr-only">
              Search wedding films
            </label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#A6A6A6] absolute left-4 pointer-events-none" />
              <input
                id="film-search-input"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(initialCount);
                }}
                placeholder="Search couple or location..."
                className="w-full h-12 pl-11 pr-4 rounded-full bg-[#171717] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] placeholder:text-[#A6A6A6] outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-8 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2"
          role="tablist"
          aria-label="Filter wedding films by category"
        >
          {FILM_FILTERS.map((cat) => {
            const active = selectedFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedFilter(cat);
                  setVisibleCount(initialCount);
                }}
                className={`shrink-0 min-h-[44px] px-5 rounded-full text-xs uppercase tracking-[0.18em] transition-all cursor-pointer border ${
                  active
                    ? "bg-[#C5A46D] border-[#C5A46D] text-[#0B0B0B] font-semibold"
                    : "bg-transparent border-white/15 text-[#E8DFD2]/80 hover:border-[#C5A46D]/60 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Films Grid */}
        {displayedFilms.length === 0 ? (
          <div className="py-16 text-center border border-white/10 mt-8 bg-[#171717]/40">
            <p className="font-editorial text-2xl text-[#E8DFD2]">
              No matching wedding films found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedFilter("All");
                setQuery("");
              }}
              className="mt-4 min-h-[44px] px-6 rounded-full border border-[#C5A46D] text-xs uppercase tracking-[0.2em] text-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#0B0B0B] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9">
            {displayedFilms.map((film, idx) => (
              <article
                key={film.slug}
                className="group flex flex-col border border-white/10 bg-[#171717]/55 hover:border-[#C5A46D]/50 transition-colors"
              >
                {/* Thumbnail + Play Trigger */}
                <button
                  type="button"
                  onClick={() => setActiveFilm(film)}
                  aria-label={`Play film: ${film.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-black text-left cursor-pointer"
                >
                  <Image
                    src={film.thumbnail}
                    alt={film.title}
                    fill
                    loading={eagerFirst && idx === 0 ? "eager" : "lazy"}
                    fetchPriority={eagerFirst && idx === 0 ? "high" : undefined}
                    sizes="(min-width: 1440px) 420px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-[#0B0B0B]/15 to-transparent" />

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0B0B0B]/70 backdrop-blur-sm border border-white/15 text-[10px] uppercase tracking-[0.22em] text-[#E8DFD2]">
                    {film.category}
                  </span>

                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-white/40 bg-[#0B0B0B]/60 backdrop-blur-sm text-white group-hover:bg-[#C5A46D] group-hover:border-[#C5A46D] group-hover:text-[#0B0B0B] transition-all duration-300 group-hover:scale-105">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#E8DFD2]/90">
                    <span>{film.location}</span>
                    {film.dateLabel && <span>{film.dateLabel}</span>}
                  </div>
                </button>

                {/* Film Copy & Detail Link */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#C5A46D]">
                      {film.couple}
                    </p>
                    <h3 className="font-editorial text-2xl text-[#F8F5EF] mt-1.5 leading-snug">
                      <Link
                        href={`/films/${film.slug}`}
                        className="hover:text-[#C5A46D] transition-colors"
                      >
                        {film.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#A6A6A6] line-clamp-2 leading-relaxed">
                      {film.synopsis}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveFilm(film)}
                      className="text-xs uppercase tracking-[0.2em] text-[#F8F5EF] hover:text-[#C5A46D] transition-colors min-h-[44px] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Watch Film</span>
                    </button>

                    <Link
                      href={`/films/${film.slug}`}
                      className="editorial-link text-xs uppercase tracking-[0.2em] text-[#C5A46D] min-h-[44px]"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load More / View All Footer */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 6)}
              className="min-h-[48px] px-7 rounded-full border border-white/25 hover:border-[#C5A46D] text-xs uppercase tracking-[0.22em] text-[#F8F5EF] hover:text-[#C5A46D] transition-colors cursor-pointer"
            >
              Load More Films
            </button>
          )}
          {showAllLink && (
            <Link
              href="/films"
              className="inline-flex items-center gap-2.5 min-h-[48px] px-7 rounded-full bg-[#F8F5EF] hover:bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.22em] transition-colors"
            >
              <span>Explore All Films</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      <VideoPlayerModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </section>
  );
}

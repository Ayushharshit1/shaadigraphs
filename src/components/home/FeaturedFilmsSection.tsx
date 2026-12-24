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
      className="bg-[#FAFAFA] text-[#191919] py-16 sm:py-24 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#CA3931] font-medium">
              Our Latest Films
            </p>
            <h2 className="display-section mt-2 text-[#191919] font-light">
              Stories Worth Remembering
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#737373] max-w-xl">
              Handcrafted 4K wedding teasers, pre-wedding chronicles, and
              traditional celebrations across Mithila, Bihar &amp; Pan-India.
            </p>
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="film-collection-search" className="sr-only">
              Filter films by couple or city
            </label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#737373] absolute left-4 pointer-events-none" />
              <input
                id="film-collection-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(initialCount);
                }}
                placeholder="Filter couple or city..."
                className="w-full h-11 pl-10 pr-4 rounded-full bg-[#EAEAEA] border border-[#DCDCDC] focus:border-[#191919]/40 focus:bg-white text-sm text-[#191919] placeholder:text-[#737373] outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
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
                className={`shrink-0 min-h-[42px] px-4 sm:px-5 rounded-full text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer ${
                  active
                    ? "bg-[#191919] text-white"
                    : "bg-[#EAEAEA] text-[#555555] hover:bg-[#DFDFDF] hover:text-[#191919]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Clean Image-Focused Films Grid */}
        {displayedFilms.length === 0 ? (
          <div className="py-16 text-center rounded-[18px] border border-black/10 mt-8 bg-white">
            <p className="font-editorial text-2xl text-[#191919]">
              No matching wedding films found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedFilter("All");
                setQuery("");
              }}
              className="mt-4 min-h-[44px] px-6 rounded-full bg-[#CA3931] text-white text-xs font-medium tracking-[0.08em] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {displayedFilms.map((film, idx) => (
              <article key={film.slug} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveFilm(film)}
                  aria-label={`Play film: ${film.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#141414] text-left cursor-pointer"
                >
                  <Image
                    src={film.thumbnail}
                    alt={film.title}
                    fill
                    loading={eagerFirst && idx === 0 ? "eager" : "lazy"}
                    fetchPriority={eagerFirst && idx === 0 ? "high" : undefined}
                    sizes="(min-width: 1024px) calc((100vw - 260px) / 3), (min-width: 768px) 46vw, 94vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex items-center justify-center w-13 h-13 rounded-full bg-white/90 text-[#191919] shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#CA3931] group-hover:text-white">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </span>

                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-white/90">
                    <span className="truncate">{film.location}</span>
                    {film.dateLabel && (
                      <span className="shrink-0 ml-2">{film.dateLabel}</span>
                    )}
                  </div>
                </button>

                <div className="pt-3.5 flex items-baseline justify-between gap-3 px-0.5">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#CA3931] font-medium">
                      {film.couple}
                    </p>
                    <h3 className="font-editorial text-2xl text-[#191919] leading-snug truncate mt-0.5">
                      <Link
                        href={`/films/${film.slug}`}
                        className="hover:text-[#CA3931] transition-colors"
                      >
                        {film.title}
                      </Link>
                    </h3>
                  </div>

                  <Link
                    href={`/films/${film.slug}`}
                    aria-label={`View story for ${film.couple}`}
                    className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EAEAEA] text-[#191919] group-hover:bg-[#191919] group-hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load More / Explore All */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 6)}
              className="min-h-[46px] px-7 rounded-full border border-black/20 hover:border-[#191919] text-xs font-medium uppercase tracking-[0.16em] text-[#191919] transition-colors cursor-pointer"
            >
              Load More Films
            </button>
          )}
          {showAllLink && (
            <Link
              href="/films"
              className="inline-flex items-center gap-2 min-h-[46px] px-7 rounded-full bg-[#191919] hover:bg-[#CA3931] text-white text-xs font-medium uppercase tracking-[0.16em] transition-colors"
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

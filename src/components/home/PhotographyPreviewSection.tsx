"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Expand } from "lucide-react";
import { PHOTOS, type PhotoCategory } from "@/data/shaadigraphs";
import {
  PhotoLightbox,
  type LightboxImageItem,
} from "@/components/media/PhotoLightbox";

export function PhotographyPreviewSection({
  initialLimit = 9,
  showExploreButton = true,
  eagerFirst = false,
}: {
  initialLimit?: number;
  showExploreButton?: boolean;
  eagerFirst?: boolean;
}) {
  const categories = useMemo(() => {
    const present = Array.from(new Set(PHOTOS.map((p) => p.category)));
    return ["All", ...present] as const;
  }, []);

  const [activeCat, setActiveCat] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    const list =
      activeCat === "All"
        ? PHOTOS
        : PHOTOS.filter((p) => p.category === (activeCat as PhotoCategory));
    return list.slice(0, initialLimit);
  }, [activeCat, initialLimit]);

  const lightboxItems: LightboxImageItem[] = useMemo(
    () =>
      filteredPhotos.map((p) => ({
        id: p.id,
        src: p.src,
        alt: p.alt,
        title: p.title,
        subtitle: `${p.couple ? `${p.couple} • ` : ""}${p.location}`,
      })),
    [filteredPhotos]
  );

  return (
    <section
      id="photography"
      className="bg-[#0B0B0B] text-[#F8F5EF] py-20 sm:py-28 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#C5A46D]">
              Editorial Archive
            </p>
            <h2 className="display-section mt-3 font-light">
              Moments That Stay With You
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A6A6A6] max-w-xl">
              Intimate portraits, honest family glances, and sacred Mithila
              ceremonies preserved without artificial staging.
            </p>
          </div>

          {showExploreButton && (
            <Link
              href="/photography"
              className="editorial-link text-xs uppercase tracking-[0.22em] text-[#C5A46D] min-h-[44px] shrink-0"
            >
              <span>Full Portfolio &amp; Drive Vault</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {/* Dynamic Category Filters (only rendered for populated categories) */}
        <div
          className="mt-8 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2"
          role="tablist"
          aria-label="Filter photography portfolio"
        >
          {categories.map((cat) => {
            const active = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCat(cat)}
                className={`shrink-0 min-h-[44px] px-5 rounded-full text-xs uppercase tracking-[0.18em] transition-all cursor-pointer border ${
                  active
                    ? "bg-[#F8F5EF] border-[#F8F5EF] text-[#0B0B0B] font-semibold"
                    : "bg-transparent border-white/15 text-[#E8DFD2]/80 hover:border-[#C5A46D]/60 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Editorial Mixed Portrait & Landscape Masonry Grid */}
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredPhotos.map((photo, idx) => (
            <figure
              key={photo.id}
              className="break-inside-avoid group relative overflow-hidden border border-white/10 bg-[#171717]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open photograph: ${photo.title}`}
                className={`relative block w-full overflow-hidden text-left cursor-pointer ${
                  photo.orientation === "portrait"
                    ? "aspect-[3/4]"
                    : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading={eagerFirst && idx === 0 ? "eager" : "lazy"}
                  fetchPriority={eagerFirst && idx === 0 ? "high" : undefined}
                  sizes="(min-width: 1440px) 430px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                  style={{ objectPosition: photo.objectPosition || "50% 30%" }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/92 via-[#0B0B0B]/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 bg-[#0B0B0B]/55 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>

                <figcaption className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                    {photo.category} • {photo.location}
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl text-[#F8F5EF] mt-0.5">
                    {photo.title}
                  </p>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      <PhotoLightbox
        images={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}

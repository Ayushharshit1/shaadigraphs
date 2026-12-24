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
      className="bg-[#FAFAFA] text-[#191919] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-black/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#CA3931] font-medium">
              Editorial Portfolio
            </p>
            <h2 className="display-section mt-2 font-light">
              Moments That Stay With You
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#737373] max-w-xl">
              Intimate portraits, honest family glances, and sacred Mithila
              ceremonies preserved without artificial staging.
            </p>
          </div>

          {showExploreButton && (
            <Link
              href="/photography"
              className="editorial-link text-xs uppercase tracking-[0.18em] text-[#191919] hover:text-[#CA3931] min-h-[44px] shrink-0 font-medium"
            >
              <span>Full Portfolio &amp; Drive Vault</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {/* Dynamic Category Filters */}
        <div
          className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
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

        {/* Editorial Mixed Portrait & Landscape Masonry Grid */}
        <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredPhotos.map((photo, idx) => (
            <figure
              key={photo.id}
              className="break-inside-avoid group relative overflow-hidden rounded-[16px] bg-[#141414]"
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
                  loading={eagerFirst && idx < 10 ? "eager" : "lazy"}
                  fetchPriority={eagerFirst && idx === 0 ? "high" : undefined}
                  sizes="(min-width: 1024px) calc((100vw - 260px) / 3), (min-width: 640px) 46vw, 94vw"
                  style={{ objectPosition: photo.objectPosition || "50% 30%" }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/25 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>

                <figcaption className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/75">
                    {photo.category} • {photo.location}
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl text-white mt-0.5">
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

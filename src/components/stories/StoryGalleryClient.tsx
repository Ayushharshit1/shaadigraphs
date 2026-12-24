"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { PhotoItem } from "@/data/shaadigraphs";
import {
  PhotoLightbox,
  type LightboxImageItem,
} from "@/components/media/PhotoLightbox";

export function StoryGalleryClient({
  photos,
  eagerFirst = false,
}: {
  photos: PhotoItem[];
  eagerFirst?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const items: LightboxImageItem[] = useMemo(
    () =>
      photos.map((p) => ({
        id: p.id,
        src: p.src,
        alt: p.alt,
        title: p.title,
        subtitle: `${p.couple ? `${p.couple} • ` : ""}${p.location}`,
      })),
    [photos]
  );

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {photos.map((photo, idx) => (
          <figure
            key={photo.id}
            className="break-inside-avoid group relative overflow-hidden border border-white/10 bg-[#171717]"
          >
            <button
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`View ${photo.title}`}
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
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-transparent" />
              <span className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/25 bg-[#0B0B0B]/55 text-white inline-flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </span>
              <figcaption className="absolute bottom-4 left-4 right-4">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                  {photo.location}
                </p>
                <p className="font-editorial text-xl text-[#F8F5EF] mt-0.5">
                  {photo.title}
                </p>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      <PhotoLightbox
        images={items}
        activeIndex={activeIdx}
        onClose={() => setActiveIdx(null)}
        onChangeIndex={(next) => setActiveIdx(next)}
      />
    </>
  );
}

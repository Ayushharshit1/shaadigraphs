"use client";

import { useState } from "react";
import { FolderOpen, Loader2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/shaadigraphs";
import {
  PhotoLightbox,
  type LightboxImageItem,
} from "@/components/media/PhotoLightbox";

interface DrivePhoto {
  id: string;
  name: string;
  thumbnail: string;
  url: string;
}

const VAULT_FOLDERS = Object.entries(SITE_CONFIG.driveFolders).map(
  ([key, val]) => ({
    key,
    ...val,
  })
);

function buildFolderApiUrl(folderId: string): string {
  return `${SITE_CONFIG.appsScriptApiUrl}?folderId=${encodeURIComponent(
    folderId
  )}&_t=${Date.now()}`;
}

export function DriveCollectionsExplorer() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [photos, setPhotos] = useState<DrivePhoto[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const loadFolder = async (key: string, folderId: string) => {
    setActiveKey(key);
    setLoading(true);
    setError(null);
    setPhotos([]);

    try {
      const res = await fetch(buildFolderApiUrl(folderId));
      const data = (await res.json()) as { photos?: DrivePhoto[] };
      if (data?.photos && data.photos.length > 0) {
        setPhotos(data.photos);
      } else {
        setError(
          "This vault collection currently has no additional published frames."
        );
      }
    } catch {
      setError(
        "Unable to reach the live studio Drive vault right now. Please try again shortly."
      );
    } finally {
      setLoading(false);
    }
  };

  const lightboxItems: LightboxImageItem[] = photos.map((p) => ({
    id: p.id,
    src: p.thumbnail.replace("=s400", "=s1600").replace("=s220", "=s1600"),
    alt: p.name,
    title:
      VAULT_FOLDERS.find((f) => f.key === activeKey)?.label || "Studio Vault",
  }));

  return (
    <section className="bg-[#171717] text-[#F8F5EF] py-16 sm:py-24 border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D]">
              Live Google Drive Integration
            </p>
            <h2 className="display-sub mt-2 font-light">
              Studio Archive Vaults
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#A6A6A6] max-w-xl">
              Explore live folders directly synced from the Shaadigraphs studio
              archive. Select any collection below to load recent frames.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {VAULT_FOLDERS.map((folder) => {
            const active = activeKey === folder.key;
            return (
              <button
                key={folder.key}
                type="button"
                onClick={() => loadFolder(folder.key, folder.folderId)}
                className={`p-5 border text-left flex items-center justify-between gap-4 transition-colors cursor-pointer min-h-[68px] ${
                  active
                    ? "border-[#C5A46D] bg-[#0B0B0B]"
                    : "border-white/15 bg-[#0B0B0B]/50 hover:border-[#C5A46D]/60"
                }`}
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                    Drive Collection
                  </p>
                  <p className="font-editorial text-2xl text-[#F8F5EF] mt-0.5">
                    {folder.label}
                  </p>
                </div>
                <FolderOpen className="w-5 h-5 text-[#C5A46D] shrink-0" />
              </button>
            );
          })}
        </div>

        {loading && (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-sm text-[#A6A6A6]">
            <Loader2 className="w-6 h-6 animate-spin text-[#C5A46D]" />
            <span>Loading frames from studio vault…</span>
          </div>
        )}

        {error && !loading && (
          <p className="mt-8 p-6 border border-white/10 bg-[#0B0B0B]/60 text-sm text-[#A6A6A6] text-center">
            {error}
          </p>
        )}

        {photos.length > 0 && !loading && (
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative aspect-[3/4] overflow-hidden border border-white/10 bg-[#0B0B0B] group cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.thumbnail}
                  alt={photo.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        )}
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

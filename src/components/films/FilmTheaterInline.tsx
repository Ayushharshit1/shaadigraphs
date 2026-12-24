"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Share2 } from "lucide-react";
import type { FilmItem } from "@/data/shaadigraphs";
import { VideoPlayerModal } from "@/components/media/VideoPlayerModal";

export function FilmTheaterInline({ film }: { film: FilmItem }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: film.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <div className="relative aspect-video w-full overflow-hidden border border-white/15 bg-black group">
        <Image
          src={film.thumbnail}
          alt={film.title}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1280px) 1168px, 94vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-[#0B0B0B]/40 group-hover:bg-[#0B0B0B]/25 transition-colors" />

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label={`Play ${film.title} in theater mode`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 cursor-pointer"
        >
          <span className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white/50 bg-[#0B0B0B]/65 backdrop-blur-sm text-white group-hover:bg-[#C5A46D] group-hover:border-[#C5A46D] group-hover:text-[#0B0B0B] transition-all duration-300">
            <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" />
          </span>
          <span className="text-xs uppercase tracking-[0.26em] text-[#F8F5EF]">
            Play Film
          </span>
        </button>

        <button
          type="button"
          onClick={shareUrl}
          className="absolute top-4 right-4 inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-[#0B0B0B]/70 backdrop-blur-sm border border-white/20 text-xs text-[#F8F5EF] hover:border-[#C5A46D] cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{copied ? "Link Copied" : "Share"}</span>
        </button>
      </div>

      {modalOpen && (
        <VideoPlayerModal film={film} onClose={() => setModalOpen(false)} />
      )}
    </>
  );
}

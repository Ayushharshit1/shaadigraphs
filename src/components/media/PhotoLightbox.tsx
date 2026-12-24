"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface LightboxImageItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

interface PhotoLightboxProps {
  images: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function PhotoLightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const pinchStartDist = useRef<number | null>(null);

  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isOpen = activeIndex !== null && images.length > 0;
  const current =
    isOpen && activeIndex !== null
      ? images[((activeIndex % images.length) + images.length) % images.length]
      : null;

  const goPrev = useCallback(() => {
    if (activeIndex === null || images.length === 0) return;
    setZoom(1);
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null || images.length === 0) return;
    setZoom(1);
    onChangeIndex((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, onChangeIndex]);

  const handleClose = useCallback(() => {
    setZoom(1);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))));
      } else if (e.key === "-") {
        setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))));
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, handleClose, goPrev, goNext]);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // ignore if unsupported
    }
  };

  if (!isOpen || !current || activeIndex === null) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={current.title || "Photograph Lightbox"}
      className="fixed inset-0 z-[130] bg-[#0B0B0B]/96 backdrop-blur-md flex flex-col justify-between select-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      onTouchStart={(e) => {
        if (e.touches.length === 1) {
          touchStartX.current = e.touches[0].clientX;
        } else if (e.touches.length === 2) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          pinchStartDist.current = Math.hypot(dx, dy);
        }
      }}
      onTouchMove={(e) => {
        if (e.touches.length === 2 && pinchStartDist.current) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          const dist = Math.hypot(dx, dy);
          const ratio = dist / pinchStartDist.current;
          setZoom(Math.min(2.5, Math.max(1, Number(ratio.toFixed(2)))));
        }
      }}
      onTouchEnd={(e) => {
        pinchStartDist.current = null;
        if (
          touchStartX.current !== null &&
          e.changedTouches.length === 1 &&
          zoom <= 1.05
        ) {
          const diff = e.changedTouches[0].clientX - touchStartX.current;
          if (diff > 55) goPrev();
          else if (diff < -55) goNext();
        }
        touchStartX.current = null;
      }}
    >
      {/* Top Toolbar */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/10 safe-top">
        <div className="text-xs uppercase tracking-[0.26em] text-[#C5A46D] tabular-nums">
          {String(
            ((activeIndex % images.length) + images.length) % images.length + 1
          ).padStart(2, "0")}{" "}
          / {String(images.length).padStart(2, "0")}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))
            }
            aria-label="Zoom out"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-[#E8DFD2] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))
            }
            aria-label="Zoom in"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-[#E8DFD2] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-[#E8DFD2] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize className="w-4 h-4" />
            ) : (
              <Maximize className="w-4 h-4" />
            )}
          </button>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Close lightbox"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-[#F8F5EF] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden px-3 sm:px-16 py-4">
        {images.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photograph"
            className="hidden sm:inline-flex absolute left-4 lg:left-8 z-10 items-center justify-center w-12 h-12 rounded-full border border-white/20 bg-[#0B0B0B]/70 text-[#F8F5EF] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="relative max-w-full max-h-[75svh] flex items-center justify-center overflow-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 1.75))}
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "center center",
            }}
            className="max-h-[74svh] w-auto max-w-full object-contain transition-transform duration-300 ease-out"
          />
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photograph"
            className="hidden sm:inline-flex absolute right-4 lg:right-8 z-10 items-center justify-center w-12 h-12 rounded-full border border-white/20 bg-[#0B0B0B]/70 text-[#F8F5EF] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Caption & Mobile Controls */}
      <div className="px-4 sm:px-8 py-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 safe-bottom">
        <div className="text-center sm:text-left">
          {current.title && (
            <p className="font-editorial text-xl text-[#F8F5EF]">
              {current.title}
            </p>
          )}
          {current.subtitle && (
            <p className="text-xs text-[#A6A6A6] mt-0.5">{current.subtitle}</p>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex sm:hidden items-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 text-[#F8F5EF]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 text-[#F8F5EF]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

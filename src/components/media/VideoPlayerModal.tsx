"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Captions,
  ExternalLink,
  Maximize,
  Minimize,
  Pause,
  Play,
  Share2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { FilmItem } from "@/data/shaadigraphs";

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        config: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  destroy: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (vol: number) => void;
  getVolume: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  loadModule?: (module: string) => void;
  setOption?: (module: string, option: string, value: unknown) => void;
}

interface VideoPlayerModalProps {
  film: FilmItem | null;
  onClose: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function VideoPlayerModal({ film, onClose }: VideoPlayerModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerHostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [copied, setCopied] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);

  const handleClose = useCallback(() => {
    try {
      playerRef.current?.stopVideo();
      playerRef.current?.destroy();
    } catch {
      // ignore teardown errors
    }
    playerRef.current = null;
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!film) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    let cancelled = false;

    const mountPlayer = () => {
      if (cancelled || !playerHostRef.current || !window.YT?.Player) return;
      playerHostRef.current.innerHTML = "";
      const mountNode = document.createElement("div");
      playerHostRef.current.appendChild(mountNode);

      playerRef.current = new window.YT.Player(mountNode, {
        videoId: film.youtubeId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          cc_load_policy: 0,
          enablejsapi: 1,
        },
        events: {
          onReady: (e) => {
            if (cancelled) return;
            setPlayerReady(true);
            e.target.setVolume(volume);
            setDuration(e.target.getDuration() || 0);
            setIsPlaying(true);
          },
          onStateChange: (e) => {
            if (cancelled) return;
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
            const pausedState = window.YT?.PlayerState?.PAUSED ?? 2;
            if (e.data === playingState) {
              setIsPlaying(true);
              setDuration(e.target.getDuration() || 0);
            } else if (e.data === pausedState) {
              setIsPlaying(false);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      mountPlayer();
    } else {
      const existingScript = document.getElementById("yt-iframe-api");
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.id = "yt-iframe-api";
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        mountPlayer();
      };
    }

    const timer = window.setInterval(() => {
      if (playerRef.current) {
        try {
          setCurrentTime(playerRef.current.getCurrentTime() || 0);
          const dur = playerRef.current.getDuration();
          if (dur) setDuration(dur);
        } catch {
          // ignore before ready
        }
      }
    }, 350);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      document.body.style.overflow = prevOverflow;
      try {
        playerRef.current?.stopVideo();
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [film?.youtubeId]);

  const togglePlay = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    if (isPlaying) {
      p.pauseVideo();
      setIsPlaying(false);
    } else {
      p.playVideo();
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    if (isMuted) {
      p.unMute();
      p.setVolume(volume || 75);
      setIsMuted(false);
    } else {
      p.mute();
      setIsMuted(true);
    }
  }, [isMuted, volume]);

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Safari iOS fallback: ignore if disallowed
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    if (!film) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === " " || e.key.toLowerCase() === "k") {
        const target = e.target as HTMLElement | null;
        if (target && ["INPUT", "TEXTAREA", "BUTTON"].includes(target.tagName))
          return;
        e.preventDefault();
        togglePlay();
      } else if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        toggleMute();
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [film, handleClose, togglePlay, toggleMute, toggleFullscreen]);

  if (!film) return null;

  const handleShare = async () => {
    const url = `${window.location.origin}/films/${film.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: film.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore cancelled share
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[130] bg-[#0B0B0B]/95 backdrop-blur-lg flex items-center justify-center p-3 sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={containerRef}
        className="w-full max-w-5xl bg-[#111111] border border-white/15 flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A46D]">
              {film.location}
              {film.dateLabel ? ` • ${film.dateLabel}` : ""}
            </p>
            <h3
              id={titleId}
              className="font-editorial text-lg sm:text-2xl text-[#F8F5EF] truncate"
            >
              {film.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share film link"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-full border border-white/15 hover:border-[#C5A46D] text-xs text-[#E8DFD2] hover:text-[#C5A46D] transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {copied ? "Copied" : "Share"}
              </span>
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Close video player"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 hover:border-[#C5A46D] text-[#F8F5EF] hover:text-[#C5A46D] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Frame */}
        <div className="relative w-full aspect-video bg-black overflow-hidden">
          {!playerReady && (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Image
                src={film.thumbnail}
                alt={film.title}
                fill
                loading="eager"
                sizes="(min-width: 1080px) 1024px, 94vw"
                className="object-cover opacity-55"
              />
              <div className="relative z-10 text-center px-6 py-4 bg-[#0B0B0B]/80 backdrop-blur-md border border-white/15">
                <p className="text-xs uppercase tracking-[0.26em] text-[#C5A46D]">
                  Loading Cinema Stream…
                </p>
                <a
                  href={`https://www.youtube.com/watch?v=${film.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full bg-[#0B0B0B]/80 border border-white/25 text-xs text-[#F8F5EF] hover:border-[#C5A46D]"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}
          <div
            ref={playerHostRef}
            className="relative z-10 w-full h-full [&>iframe]:w-full [&>iframe]:h-full"
          />
        </div>

        {/* Custom Accessible Cinema Controls */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#0B0B0B] border-t border-white/10 flex flex-col gap-3">
          {/* Seek Bar */}
          <div className="flex items-center gap-3 text-[11px] text-[#A6A6A6] tabular-nums">
            <span className="w-10 text-right">{formatTime(currentTime)}</span>
            <input
              type="range"
              aria-label="Seek video timeline"
              min={0}
              max={duration || 100}
              step={0.5}
              value={Math.min(currentTime, duration || 100)}
              onChange={(e) => {
                const next = Number(e.target.value);
                setCurrentTime(next);
                playerRef.current?.seekTo(next, true);
              }}
              className="flex-1 accent-[#C5A46D] h-1.5 cursor-pointer bg-white/15 rounded-lg"
            />
            <span className="w-10">{formatTime(duration)}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause film" : "Play film"}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#C5A46D] text-[#0B0B0B] hover:bg-[#E8DFD2] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-[#F8F5EF] hover:border-[#C5A46D] transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              <input
                type="range"
                aria-label="Volume"
                min={0}
                max={100}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setVolume(v);
                  setIsMuted(v === 0);
                  if (v > 0) playerRef.current?.unMute();
                  playerRef.current?.setVolume(v);
                }}
                className="w-20 sm:w-24 accent-[#C5A46D] h-1 cursor-pointer hidden xs:block sm:block"
              />

              <button
                type="button"
                onClick={() => {
                  const next = !captionsOn;
                  setCaptionsOn(next);
                  try {
                    playerRef.current?.loadModule?.("captions");
                    playerRef.current?.setOption?.(
                      "captions",
                      "reload",
                      next
                    );
                  } catch {
                    // optional captions
                  }
                }}
                aria-label="Toggle captions when available"
                aria-pressed={captionsOn}
                className={`inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors cursor-pointer ${
                  captionsOn
                    ? "border-[#C5A46D] text-[#C5A46D]"
                    : "border-white/15 text-[#A6A6A6] hover:text-white"
                }`}
              >
                <Captions className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                href={`/films/${film.slug}`}
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full border border-white/15 hover:border-[#C5A46D] text-[11px] uppercase tracking-[0.18em] text-[#E8DFD2] hover:text-[#C5A46D] transition-colors"
              >
                <span>Film Page</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-[#F8F5EF] hover:border-[#C5A46D] transition-colors cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize className="w-4 h-4" />
                ) : (
                  <Maximize className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

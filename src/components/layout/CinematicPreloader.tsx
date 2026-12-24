"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";

const SESSION_KEY = "shaadigraphs_intro_seen_v1";

export function CinematicPreloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(25);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    let raf = 0;
    const start = performance.now();

    const step = (now: number) => {
      setVisible(true);
      const elapsed = now - start;
      const readyBonus = document.readyState === "complete" ? 100 : 75;
      const nextProgress = Math.min(
        readyBonus,
        25 + (elapsed / 850) * (readyBonus - 25)
      );
      setProgress(nextProgress);

      if (elapsed < 950 || document.readyState !== "complete") {
        if (elapsed > 1500) {
          setProgress(100);
          setVisible(false);
          return;
        }
        raf = requestAnimationFrame(step);
      } else {
        setProgress(100);
        setTimeout(() => setVisible(false), 180);
      }
    };

    raf = requestAnimationFrame(step);

    const hardFallback = window.setTimeout(() => {
      setProgress(100);
      setVisible(false);
    }, 1800);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(hardFallback);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sg-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0B0B0B] px-6 pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <Image
              src="/images/Shaadigraphs-white-logo.png"
              alt="Shaadigraphs"
              width={240}
              height={64}
              loading="eager"
              className="h-12 w-auto sm:h-14 object-contain"
            />
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#C5A46D]">
              Darbhanga • Patna • Pan-India
            </p>
            <div className="w-40 h-[1px] bg-white/15 overflow-hidden mt-2">
              <div
                className="h-full bg-[#C5A46D] transition-all duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

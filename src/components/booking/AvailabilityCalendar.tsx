"use client";

import { useEffect, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import { SITE_CONFIG } from "@/data/shaadigraphs";

type AvailabilityEntry =
  | number
  | {
      status?: string;
      slotsLeft?: number;
    };

type BookedDatesMap = Record<string, AvailabilityEntry>;

interface AvailabilityCalendarProps {
  selectedDate: string;
  onSelectDate: (isoDate: string, statusLabel: string) => void;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function getSlotStatus(entry: AvailabilityEntry | undefined): 0 | 1 | 2 {
  if (!entry) return 0;
  if (typeof entry === "number") {
    return entry >= 2 ? 2 : entry === 1 ? 1 : 0;
  }
  if (entry.status === "booked" || entry.slotsLeft === 0) return 2;
  if (entry.status === "limited" || entry.slotsLeft === 1) return 1;
  return 0;
}

export function AvailabilityCalendar({
  selectedDate,
  onSelectDate,
}: AvailabilityCalendarProps) {
  const [viewPeriod, setViewPeriod] = useState<{ year: number; month: number }>({
    year: 2026,
    month: 11,
  });
  const [bookedDates, setBookedDates] = useState<BookedDatesMap>({});
  const [syncing, setSyncing] = useState(true);
  const [syncNote, setSyncNote] = useState<string>("Syncing live studio dates…");

  useEffect(() => {
    let active = true;
    const rafId = requestAnimationFrame(() => {
      if (!active) return;
      const now = new Date();
      setViewPeriod({ year: now.getFullYear(), month: now.getMonth() });
    });
    const cbName = `__sgCalCb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const scriptId = `sg-live-calendar-jsonp-${cbName}`;

    const cleanup = (keepNoop = false) => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
      const win = window as unknown as Record<string, unknown>;
      if (keepNoop) {
        win[cbName] = () => {
          delete win[cbName];
        };
      } else {
        delete win[cbName];
      }
    };

    (window as unknown as Record<string, unknown>)[cbName] = (res: {
      success?: boolean;
      data?: BookedDatesMap;
    }) => {
      if (!active) return;
      if (res?.success && res?.data) {
        setBookedDates(res.data);
        setSyncNote("Live studio calendar synced");
      } else {
        setSyncNote("Showing open calendar — confirm exact slot on submit");
      }
      setSyncing(false);
      cleanup();
    };

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = `${SITE_CONFIG.appsScriptApiUrl}?action=getAvailability&callback=${cbName}&_t=${Date.now()}`;
    script.onerror = () => {
      if (!active) return;
      setSyncing(false);
      setSyncNote("Live sync unavailable offline — request date confirmation below");
      cleanup();
    };
    document.body.appendChild(script);

    const timeout = window.setTimeout(() => {
      if (!active) return;
      setSyncing(false);
    }, 6000);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timeout);
      cleanup(true);
    };
  }, []);

  const year = viewPeriod.year;
  const month = viewPeriod.month;
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const changeMonth = (offset: number) => {
    setViewPeriod((prev) => {
      const d = new Date(prev.year, prev.month + offset, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  return (
    <div className="border border-white/15 bg-[#171717] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A46D] flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Live Date Availability</span>
          </p>
          <p className="text-xs text-[#A6A6A6] mt-1 flex items-center gap-1.5">
            {syncing && <RefreshCw className="w-3 h-3 animate-spin" />}
            <span>{syncNote}</span>
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            aria-label="Previous month"
            className="w-10 h-10 rounded-full border border-white/15 hover:border-[#C5A46D] flex items-center justify-center text-[#F8F5EF] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => changeMonth(1)}
            aria-label="Next month"
            className="w-10 h-10 rounded-full border border-white/15 hover:border-[#C5A46D] flex items-center justify-center text-[#F8F5EF] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-editorial text-2xl text-[#F8F5EF]">
          {MONTH_NAMES[month]} {year}
        </h3>
        <div className="flex items-center gap-3 text-[11px] text-[#A6A6A6]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            Available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            1 Slot Left
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            Booked
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-[10px] uppercase tracking-[0.16em] text-[#A6A6A6]">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="py-1.5">
            {d}
          </div>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1.5">
        {Array.from({ length: firstDay }).map((_, idx) => (
          <div key={`empty-${idx}`} className="h-10" />
        ))}
        {Array.from({ length: totalDays }).map((_, idx) => {
          const day = idx + 1;
          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
            day
          ).padStart(2, "0")}`;
          const status = getSlotStatus(bookedDates[dateStr]);
          const isSelected = selectedDate === dateStr;
          const statusLabel =
            status === 2
              ? "Fully Booked"
              : status === 1
                ? "1 Slot Left"
                : "Available";

          return (
            <button
              key={dateStr}
              type="button"
              disabled={status === 2}
              onClick={() => onSelectDate(dateStr, statusLabel)}
              title={`${dateStr} — ${statusLabel}`}
              className={`h-10 text-xs font-medium transition-all border flex flex-col items-center justify-center ${
                status === 2
                  ? "border-rose-500/20 bg-rose-500/10 text-rose-300/60 cursor-not-allowed line-through"
                  : isSelected
                    ? "border-[#C5A46D] bg-[#C5A46D] text-[#0B0B0B] font-bold cursor-pointer"
                    : status === 1
                      ? "border-amber-400/40 bg-amber-400/10 text-amber-200 hover:border-[#C5A46D] cursor-pointer"
                      : "border-white/10 bg-[#0B0B0B]/60 text-[#F8F5EF] hover:border-[#C5A46D] cursor-pointer"
              }`}
            >
              <span>{day}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

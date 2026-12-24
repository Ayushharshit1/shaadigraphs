"use client";

import { useState } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/shaadigraphs";
import { AvailabilityCalendar } from "@/components/booking/AvailabilityCalendar";
import { EnquiryForm } from "@/components/booking/EnquiryForm";

export function EnquirySection({
  preselectedCollection,
  preselectedService,
}: {
  preselectedCollection?: string;
  preselectedService?: string;
}) {
  const [selectedDate, setSelectedDate] = useState("");
  const [dateNote, setDateNote] = useState<string | null>(null);

  return (
    <section
      id="enquire"
      className="bg-[#0B0B0B] text-[#F8F5EF] py-20 sm:py-28 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Authentic Hindi Cultural Quote */}
        <div className="max-w-3xl mx-auto text-center pb-14 border-b border-white/10">
          <p className="font-devanagari text-lg sm:text-xl lg:text-2xl text-[#E8DFD2]/90 leading-relaxed">
            {SITE_CONFIG.hindiPhilosophy}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading + Live Calendar + Direct Contact */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D]">
                Reserve Your Chapter
              </p>
              <h2 className="display-section mt-3 font-light">
                Let&apos;s Tell Your Story
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#A6A6A6] leading-relaxed">
                {SITE_CONFIG.bookingPromise}
              </p>
            </div>

            <AvailabilityCalendar
              selectedDate={selectedDate}
              onSelectDate={(iso, status) => {
                setSelectedDate(iso);
                setDateNote(`${iso} — ${status}`);
              }}
            />

            {dateNote && (
              <p className="text-xs text-[#C5A46D] tracking-wide">
                Selected Calendar Date: <strong>{dateNote}</strong> (applied to
                form)
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="p-4 border border-white/15 hover:border-[#C5A46D] bg-[#171717]/60 flex items-center gap-3 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#A6A6A6]">
                    Direct Dial
                  </span>
                  <span className="text-sm text-[#F8F5EF]">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(
                  "Hi Anand, we are checking availability for our wedding dates."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-white/15 hover:border-[#C5A46D] bg-[#171717]/60 flex items-center gap-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#A6A6A6]">
                    WhatsApp Desk
                  </span>
                  <span className="text-sm text-[#F8F5EF]">
                    Instant Estimate
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Booking Form */}
          <div className="lg:col-span-7">
            <EnquiryForm
              selectedDateFromCalendar={selectedDate}
              preselectedCollection={preselectedCollection}
              preselectedService={preselectedService}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

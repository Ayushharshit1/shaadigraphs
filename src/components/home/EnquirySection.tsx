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
      className="bg-[#FAFAFA] text-[#191919] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-black/10"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Authentic Hindi Cultural Quote */}
        <div className="max-w-3xl mx-auto text-center pb-12 border-b border-black/10">
          <p className="font-devanagari text-lg sm:text-xl lg:text-2xl text-[#404040] leading-relaxed">
            {SITE_CONFIG.hindiPhilosophy}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading + Live Calendar + Direct Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#CA3931] font-medium">
                Reserve Your Chapter
              </p>
              <h2 className="display-section mt-2 font-light">
                Let&apos;s Tell Your Story
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#737373] leading-relaxed">
                {SITE_CONFIG.bookingPromise}
              </p>
            </div>

            <div className="rounded-[18px] overflow-hidden">
              <AvailabilityCalendar
                selectedDate={selectedDate}
                onSelectDate={(iso, status) => {
                  setSelectedDate(iso);
                  setDateNote(`${iso} — ${status}`);
                }}
              />
            </div>

            {dateNote && (
              <p className="text-xs text-[#CA3931] font-medium tracking-wide">
                Selected Calendar Date: <strong>{dateNote}</strong> (applied to
                form)
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="p-4 rounded-[14px] border border-black/10 hover:border-[#CA3931] bg-white flex items-center gap-3 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#CA3931] shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                    Direct Dial
                  </span>
                  <span className="text-sm font-medium text-[#191919]">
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
                className="p-4 rounded-[14px] border border-black/10 hover:border-[#CA3931] bg-white flex items-center gap-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#CA3931] shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                    WhatsApp Desk
                  </span>
                  <span className="text-sm font-medium text-[#191919]">
                    Instant Estimate
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Booking Form */}
          <div className="lg:col-span-7 rounded-[18px] overflow-hidden">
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

"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { PHOTOS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/shaadigraphs";

export function SocialConnectSection() {
  const curated = PHOTOS.slice(0, 6);

  return (
    <section
      aria-label="Shaadigraphs on Instagram and YouTube"
      className="bg-[#0B0B0B] text-[#F8F5EF] py-20 sm:py-24 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#C5A46D]">
              Recent Reels &amp; Frames
            </p>
            <h2 className="display-section mt-2 font-light">
              Follow Our Visual Journal
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-white/20 hover:border-[#C5A46D] text-xs uppercase tracking-[0.18em] text-[#F8F5EF] hover:text-[#C5A46D] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>{SITE_CONFIG.contact.instagramHandle}</span>
            </a>
            <a
              href={SITE_CONFIG.contact.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-white/20 hover:border-[#C5A46D] text-xs uppercase tracking-[0.18em] text-[#F8F5EF] hover:text-[#C5A46D] transition-colors"
            >
              <YoutubeIcon className="w-4 h-4" />
              <span>{SITE_CONFIG.contact.youtubeHandle}</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hi Shaadigraphs, we found your portfolio online and would love to discuss our wedding."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#E8DFD2] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {curated.map((item) => (
            <a
              key={item.id}
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${item.title} on Shaadigraphs Instagram`}
              className="group relative aspect-[3/4] overflow-hidden bg-[#171717] border border-white/10"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1440px) 210px, (min-width: 1024px) 15vw, (min-width: 640px) 30vw, 46vw"
                style={{ objectPosition: item.objectPosition || "50% 25%" }}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#0B0B0B]/0 group-hover:bg-[#0B0B0B]/45 transition-colors flex items-center justify-center">
                <InstagramIcon className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

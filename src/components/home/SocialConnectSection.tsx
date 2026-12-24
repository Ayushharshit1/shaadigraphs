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
      className="bg-[#FAFAFA] text-[#191919] py-16 sm:py-20 px-4 sm:px-6 lg:px-10 border-t border-black/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#CA3931] font-medium">
              Recent Reels &amp; Frames
            </p>
            <h2 className="display-section mt-2 font-light">
              Follow Our Visual Journal
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#EAEAEA] hover:bg-[#191919] text-[#191919] hover:text-white text-xs font-medium tracking-[0.06em] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>{SITE_CONFIG.contact.instagramHandle}</span>
            </a>
            <a
              href={SITE_CONFIG.contact.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#EAEAEA] hover:bg-[#191919] text-[#191919] hover:text-white text-xs font-medium tracking-[0.06em] transition-colors"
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
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#CA3931] hover:bg-[#B22E27] text-white text-xs font-medium tracking-[0.06em] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {curated.map((item) => (
            <a
              key={item.id}
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${item.title} on Shaadigraphs Instagram`}
              className="group relative aspect-[3/4] overflow-hidden rounded-[14px] bg-[#141414]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) calc((100vw - 280px) / 6), (min-width: 640px) 30vw, 46vw"
                style={{ objectPosition: item.objectPosition || "50% 25%" }}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                <InstagramIcon className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

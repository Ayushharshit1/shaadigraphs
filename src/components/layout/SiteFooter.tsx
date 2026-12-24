"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUp,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/shaadigraphs";

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Wedding Films", href: "/films" },
  { label: "Photography", href: "/photography" },
  { label: "Wedding Stories", href: "/stories" },
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Services", href: "/services" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQs", href: "/faqs" },
  { label: "Client Portal", href: "/portal" },
  { label: "Contact", href: "/contact" },
  { label: "Book Your Wedding", href: "/enquire" },
];

export function SiteFooter() {
  const pathname = usePathname();
  const [year, setYear] = useState(2026);

  const isTextOnlyRoute = [
    "/enquire",
    "/portal",
    "/live",
    "/faqs",
    "/contact",
    "/privacy",
  ].some((r) => pathname.startsWith(r));

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const current = new Date().getFullYear();
      if (current !== 2026) {
        setYear(current);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0B0B0B] text-[#F8F5EF] border-t border-white/10">
      {/* Upper Cinematic CTA Frame */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-14 sm:pt-20">
        <div className="relative overflow-hidden border border-white/10 bg-[#171717] min-h-[340px] sm:min-h-[420px] flex flex-col justify-between p-6 sm:p-10 lg:p-14">
          <Image
            src="/images/dsc-1100-raw-emotion.jpg"
            alt="Emotional Indian wedding moment captured by Shaadigraphs"
            fill
            loading={isTextOnlyRoute ? "eager" : "lazy"}
            sizes="(min-width: 1440px) 1360px, 94vw"
            className="object-cover object-[50%_28%] opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-[#0B0B0B]/55" />

          <div className="relative z-10 max-w-2xl mx-auto text-center my-auto py-6">
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#C5A46D] mb-4">
              2026 – 2027 Season Commissions
            </p>
            <h2 className="display-section text-[#F8F5EF] font-light">
              Begin Your Shaadigraphs Chapter
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#E8DFD2]/80 max-w-lg mx-auto leading-relaxed">
              We accept only {SITE_CONFIG.annualWeddingLimit} weddings a year to
              honor every frame with unhurried cinema and archival craftsmanship.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/enquire"
                className="group inline-flex items-center gap-3 min-h-[48px] px-7 rounded-full bg-[#F8F5EF] text-[#0B0B0B] hover:bg-[#C5A46D] text-xs font-semibold uppercase tracking-[0.22em] transition-colors"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hi Anand, we are checking availability for our wedding dates. Please share your calendar and estimate."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 min-h-[48px] px-6 rounded-full border border-white/25 hover:border-[#C5A46D] text-[#F8F5EF] hover:text-[#C5A46D] text-xs uppercase tracking-[0.2em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Studio Details Strip inside dark frame */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/15 text-center sm:text-left">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A46D]">
                Direct Dial
              </p>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#F8F5EF] hover:text-[#C5A46D] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C5A46D]" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="sm:text-center">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A46D]">
                Base &amp; Coverage
              </p>
              <p className="mt-1.5 text-sm text-[#E8DFD2]">
                {SITE_CONFIG.primaryRegion}
              </p>
            </div>

            <div className="sm:text-right">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A46D]">
                {SITE_CONFIG.contact.email ? "Studio Email" : "Instant Connect"}
              </p>
              {SITE_CONFIG.contact.email ? (
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#F8F5EF] hover:text-[#C5A46D] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C5A46D]" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              ) : (
                <Link
                  href="/enquire"
                  className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#F8F5EF] hover:text-[#C5A46D] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C5A46D]" />
                  <span>Online Wedding Enquiry</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Wordmark + Brand Statement */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <Link href="/" className="inline-block w-fit">
              <Image
                src="/images/Shaadigraphs-white-logo.png"
                alt="Shaadigraphs"
                width={260}
                height={68}
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>
            <p className="font-editorial text-2xl sm:text-3xl text-[#E8DFD2] leading-snug max-w-md">
              We don&apos;t just film weddings. We preserve the way they felt.
            </p>
            <p className="text-xs sm:text-sm text-[#A6A6A6] leading-relaxed max-w-md">
              Luxury wedding photography, 4K documentary filmmaking, and
              heritage storytelling rooted in Darbhanga &amp; Patna, travelling
              Pan-India since {SITE_CONFIG.foundedYear}.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">
            {FOOTER_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs sm:text-sm text-[#E8DFD2]/80 hover:text-[#C5A46D] transition-colors py-1.5 inline-flex items-center min-h-[38px]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Copyright + Social + Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#A6A6A6] safe-bottom">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            <span>&copy; {year} SHAADIGRAPHS. All Rights Reserved.</span>
            <Link
              href="/privacy"
              className="hover:text-[#C5A46D] transition-colors"
            >
              Privacy Policy
            </Link>
            <a
              href={SITE_CONFIG.contact.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C5A46D] transition-colors"
            >
              Google Reviews
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shaadigraphs on Instagram"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-[#E8DFD2] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.contact.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shaadigraphs on YouTube"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-[#E8DFD2] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hi Shaadigraphs, I would like to inquire about wedding photography and films."
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Shaadigraphs on WhatsApp"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-[#E8DFD2] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 h-11 px-4 rounded-full border border-white/15 text-[#E8DFD2] hover:border-[#C5A46D] hover:text-[#C5A46D] text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

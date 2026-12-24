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
  { label: "Films", href: "/films" },
  { label: "Photography", href: "/photography" },
  { label: "Wedding Stories", href: "/stories" },
  { label: "About", href: "/about" },
  { label: "Our Crew", href: "/team" },
  { label: "Services", href: "/services" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQs", href: "/faqs" },
  { label: "Client Portal", href: "/portal" },
  { label: "Contact", href: "/contact" },
  { label: "Enquire", href: "/enquire" },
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
    "/films/",
    "/photography/",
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
    <footer className="bg-[#FAFAFA] text-[#191919] px-4 sm:px-6 lg:px-10 pt-10 pb-8 border-t border-black/10">
      <div className="mx-auto max-w-[1380px]">
        {/* Upper Cinematic Rounded Banner inside #FAFAFA canvas */}
        <div className="relative overflow-hidden rounded-[20px] bg-[#101010] text-white min-h-[340px] sm:min-h-[410px] flex flex-col justify-between p-6 sm:p-10 lg:p-14">
          <Image
            src="/images/dsc-1100-raw-emotion.jpg"
            alt="Emotional Indian wedding moment captured by Shaadigraphs"
            fill
            loading={isTextOnlyRoute ? "eager" : "lazy"}
            sizes="(min-width: 1024px) calc(100vw - 260px), 94vw"
            className="object-cover object-[50%_28%] opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/45" />

          <div className="relative z-10 max-w-2xl mx-auto text-center my-auto py-4">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#E8DFD2]">
              2026 – 2027 Season Commissions
            </p>
            <h2 className="display-section text-white font-light mt-2">
              Begin Your Shaadigraphs Chapter
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-lg mx-auto leading-relaxed">
              We accept only {SITE_CONFIG.annualWeddingLimit} weddings a year to
              honor every frame with unhurried cinema and archival craftsmanship.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/enquire"
                className="group inline-flex items-center gap-2.5 min-h-[46px] px-7 rounded-full bg-white text-[#191919] hover:bg-[#CA3931] hover:text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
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
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full border border-white/30 hover:border-white text-white text-xs uppercase tracking-[0.18em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Translucent Studio Contact Strip */}
          <div className="relative z-10 rounded-[14px] bg-black/55 backdrop-blur-sm border border-white/10 px-5 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/55">
                Phone
              </p>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="mt-1 inline-flex items-center gap-2 text-xs sm:text-sm text-white hover:text-[#CA3931] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#CA3931]" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="sm:text-center">
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/55">
                Base &amp; Coverage
              </p>
              <p className="mt-1 text-xs sm:text-sm text-white/90">
                {SITE_CONFIG.primaryRegion}
              </p>
            </div>

            <div className="sm:text-right">
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/55">
                Studio Connect
              </p>
              {SITE_CONFIG.contact.email ? (
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="mt-1 inline-flex items-center gap-2 text-xs sm:text-sm text-white hover:text-[#CA3931] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#CA3931]" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              ) : (
                <Link
                  href="/enquire"
                  className="mt-1 inline-flex items-center gap-2 text-xs sm:text-sm text-white hover:text-[#CA3931] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#CA3931]" />
                  <span>Online Wedding Enquiry</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Directory on Light Surface */}
        <div className="pt-10 pb-8 border-b border-black/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Link
              href="/"
              aria-label="Shaadigraphs Home"
              className="inline-flex items-center px-4 py-2 rounded-xl bg-black w-fit"
            >
              <Image
                src="/images/Shaadigraphs-white-logo.png"
                alt="Shaadigraphs"
                width={200}
                height={52}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="font-editorial text-2xl sm:text-3xl text-[#191919] leading-snug max-w-md">
              We don&apos;t just film weddings. We preserve the way they felt.
            </p>
            <p className="text-xs sm:text-sm text-[#737373] leading-relaxed max-w-md">
              Luxury wedding photography, 4K documentary filmmaking, and
              heritage storytelling rooted in Darbhanga &amp; Patna, travelling
              Pan-India since {SITE_CONFIG.foundedYear}.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1.5">
            {FOOTER_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs sm:text-sm text-[#404040] hover:text-[#CA3931] transition-colors py-1.5 inline-flex items-center min-h-[38px]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Copyright + Circular Social Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#737373] safe-bottom">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2">
            <span>&copy; {year} — SHAADIGRAPHS</span>
            <span aria-hidden="true">|</span>
            <Link
              href="/privacy"
              className="hover:text-[#191919] transition-colors"
            >
              Privacy Policy
            </Link>
            <a
              href={SITE_CONFIG.contact.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#191919] transition-colors"
            >
              Google Reviews
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shaadigraphs on Instagram"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EFEFEF] text-[#191919] hover:bg-[#CA3931] hover:text-white transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.contact.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shaadigraphs on YouTube"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EFEFEF] text-[#191919] hover:bg-[#CA3931] hover:text-white transition-colors"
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
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EFEFEF] text-[#191919] hover:bg-[#CA3931] hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#EFEFEF] text-[#191919] hover:bg-[#191919] hover:text-white text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer"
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

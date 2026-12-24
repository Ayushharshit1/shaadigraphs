import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/shaadigraphs";
import { PageHero } from "@/components/layout/PageHero";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: "Contact Shaadigraphs",
  description:
    "Connect with Shaadigraphs in Darbhanga, Patna, or across India for luxury wedding photography and cinematic wedding films.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        theme="ivory"
        eyebrow="Direct Studio Desk"
        title="Contact Us"
        description="Speak directly with Creative Director Anand and our booking desk to check dates, discuss your rituals, or arrange a consultation."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-[#F8F5EF] text-[#141311] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="p-6 border border-[#141311]/15 bg-[#EFEAE0] hover:border-[#8F7040] transition-colors flex flex-col gap-3"
          >
            <Phone className="w-5 h-5 text-[#8F7040]" />
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#5C574F]">
              Direct Dial
            </span>
            <span className="font-editorial text-2xl text-[#141311]">
              {SITE_CONFIG.contact.phoneDisplay}
            </span>
          </a>

          <a
            href={buildWhatsAppUrl(
              "Hi Anand, we would like to discuss wedding photography and film coverage."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 border border-[#141311]/15 bg-[#EFEAE0] hover:border-[#8F7040] transition-colors flex flex-col gap-3"
          >
            <MessageCircle className="w-5 h-5 text-[#8F7040]" />
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#5C574F]">
              WhatsApp Desk
            </span>
            <span className="font-editorial text-2xl text-[#141311]">
              Chat With Us
            </span>
          </a>

          <div className="p-6 border border-[#141311]/15 bg-[#EFEAE0] flex flex-col gap-3">
            <MapPin className="w-5 h-5 text-[#8F7040]" />
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#5C574F]">
              Studio Base &amp; Travel
            </span>
            <span className="font-editorial text-2xl text-[#141311]">
              {SITE_CONFIG.primaryRegion}
            </span>
          </div>

          <div className="p-6 border border-[#141311]/15 bg-[#EFEAE0] flex flex-col gap-3">
            <Mail className="w-5 h-5 text-[#8F7040]" />
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#5C574F]">
              Social &amp; Channels
            </span>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#141311] hover:text-[#8F7040]"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{SITE_CONFIG.contact.instagramHandle}</span>
              </a>
              <a
                href={SITE_CONFIG.contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#141311] hover:text-[#8F7040]"
              >
                <YoutubeIcon className="w-4 h-4" />
                <span>YouTube</span>
              </a>
            </div>
            <Link
              href="/portal"
              className="text-xs uppercase tracking-[0.2em] text-[#8F7040] underline underline-offset-4 mt-1"
            >
              Existing Couples: VIP Client Portal
            </Link>
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}

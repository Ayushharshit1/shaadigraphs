"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Camera,
  CircleHelp,
  Film,
  Heart,
  House,
  KeyRound,
  Mail,
  Radio,
  Star,
  Users,
} from "lucide-react";

const SIDEBAR_LINKS = [
  { href: "/", label: "Home", Icon: House },
  { href: "/films", label: "Films", Icon: Film },
  { href: "/photography", label: "Photography", Icon: Camera },
  { href: "/stories", label: "Wedding Stories", Icon: BookOpen },
  { href: "/about", label: "About", Icon: Heart },
  { href: "/team", label: "Our Crew", Icon: Users },
  { href: "/services", label: "Services", Icon: Briefcase },
  { href: "/contact", label: "Contact", Icon: Mail },
  { href: "/portal", label: "Client Portal", Icon: KeyRound },
  { href: "/live", label: "Live", Icon: Radio },
  { href: "/testimonials", label: "Testimonials", Icon: Star },
  { href: "/faqs", label: "FAQs", Icon: CircleHelp },
] as const;

export function StudioSidebar() {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Primary studio navigation"
      data-lenis-prevent
      className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-[178px] xl:w-[186px] flex-col bg-black text-white pl-3.5 select-none"
    >
      {/* Top White Shaadigraphs Logo */}
      <div className="pr-3.5 min-h-[clamp(78px,12.5vh,124px)] flex items-center justify-center shrink-0">
        <Link
          href="/"
          aria-label="Shaadigraphs Home"
          className="inline-flex items-center justify-center py-2 focus-visible:rounded"
        >
          <Image
            src="/images/Shaadigraphs-white-logo.png"
            alt="Shaadigraphs — Wedding Photography & Film"
            width={148}
            height={40}
            loading="eager"
            className="w-[138px] xl:w-[144px] h-auto object-contain"
          />
        </Link>
      </div>

      {/* Vertically Aligned Navigation Links */}
      <nav
        aria-label="Studio sections"
        className="flex-1 min-h-0 overflow-y-auto no-scrollbar py-1 space-y-0.5"
      >
        {SIDEBAR_LINKS.map(({ href, label, Icon }) => {
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`group flex items-center gap-2.5 h-[clamp(34px,4.55vh,46px)] pl-3.5 pr-2 text-[13px] tracking-[0.01em] rounded-l-[12px] transition-colors ${
                isActive
                  ? "bg-[#FAFAFA] text-[#191919] font-medium"
                  : "text-[#D4D4D4] hover:text-white hover:bg-[#191919]"
              }`}
            >
              <Icon
                size={16}
                strokeWidth={1.75}
                className={`shrink-0 transition-colors ${
                  isActive
                    ? "text-[#CA3931]"
                    : "text-white/60 group-hover:text-white/90"
                }`}
              />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Enquiry Panel */}
      <div className="shrink-0 mt-2 mb-3.5 mr-3.5 ml-0.5 rounded-[12px] border border-[#262626] bg-gradient-to-b from-[#241F1C] to-[#080808] px-3 py-3 text-center">
        <p className="font-editorial text-[21px] leading-[1.06] text-white font-medium">
          Tell us your story
        </p>
        <Link
          href="/enquire"
          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 h-[40px] rounded-full bg-[#CA3931] hover:bg-[#B22E27] text-white text-[13px] font-medium transition-colors"
        >
          <span>Enquire</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.85} />
        </Link>
      </div>
    </aside>
  );
}

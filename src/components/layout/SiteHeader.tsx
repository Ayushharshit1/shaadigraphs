"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/shaadigraphs";

interface NavItem {
  num: string;
  label: string;
  href: string;
  previewImage: string;
  subtitle: string;
}

const MENU_ITEMS: NavItem[] = [
  {
    num: "01",
    label: "Home",
    href: "/",
    previewImage: "/images/drive/1qbC3fhoMglpd7q533wFurkITThm28hSP.jpg",
    subtitle: "Your love, our lens, forever",
  },
  {
    num: "02",
    label: "Films",
    href: "/films",
    previewImage: "/images/mithilathumb.jpg",
    subtitle: "Stories worth remembering in 4K",
  },
  {
    num: "03",
    label: "Photography",
    href: "/photography",
    previewImage: "/images/drive/1xbH48PtpRoO226KlaEqHT4_-bmrQmgVa.jpg",
    subtitle: "Moments that stay with you",
  },
  {
    num: "04",
    label: "Wedding Stories",
    href: "/stories",
    previewImage: "/images/films/L_UkeBXrKoU.jpg",
    subtitle: "Editorial couple journals & timelines",
  },
  {
    num: "05",
    label: "About",
    href: "/about",
    previewImage: "/images/dsc-1100-raw-emotion.jpg",
    subtitle: "Framing legacies since 2018",
  },
  {
    num: "06",
    label: "Our Crew",
    href: "/team",
    previewImage: "/images/films/s5zvVWHGAr8.jpg",
    subtitle: "Creative direction & collective",
  },
  {
    num: "07",
    label: "Services",
    href: "/services",
    previewImage: "/images/drive/12d9Pp2pFzhvX691O5CxsuBm1O1HKHIrA.jpg",
    subtitle: "Cinema, candid & heirloom collections",
  },
  {
    num: "08",
    label: "Testimonials",
    href: "/testimonials",
    previewImage: "/images/films/gKE0yQxlPl4.jpg",
    subtitle: "Words from our couples",
  },
  {
    num: "09",
    label: "Client Portal",
    href: "/portal",
    previewImage: "/images/drive/1KbM1pc0urXT74CCfoGf0AaVVOvmxjlv1.jpg",
    subtitle: "VIP albums, contracts & deliverables",
  },
  {
    num: "10",
    label: "Live",
    href: "/live",
    previewImage: "/images/drive/1LaBM_DoeHLZw_0y7ViGa-MPXI9Z09V7z.jpg",
    subtitle: "Live celebration photo stream",
  },
  {
    num: "11",
    label: "FAQs",
    href: "/faqs",
    previewImage: "/images/films/Fd1e6xo63M8.jpg",
    subtitle: "Process, bookings & deliverables",
  },
  {
    num: "12",
    label: "Contact",
    href: "/contact",
    previewImage: "/images/drive/1r2a7jV5bv2jd-pDcwaqNPEUwV9wBkAo2.jpg",
    subtitle: "Darbhanga • Patna • Pan-India",
  },
  {
    num: "13",
    label: "Book Your Wedding",
    href: "/enquire",
    previewImage: "/images/films/JQ5-98EUW4s.jpg",
    subtitle: "Reserve 2026–2027 dates",
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState<{ open: boolean; path: string }>({
    open: false,
    path: pathname,
  });
  const menuOpen = menuState.open && menuState.path === pathname;
  const setMenuOpen = useCallback(
    (open: boolean) => setMenuState({ open, path: pathname }),
    [pathname]
  );
  const [hoveredItem, setHoveredItem] = useState<NavItem>(MENU_ITEMS[0]);

  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      menuTriggerRef.current?.focus();
    });
  }, [setMenuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      {/* Compact Mobile & Tablet Top Bar (< 1024px) */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/10 safe-top">
        <div className="mx-auto max-w-[1024px] px-3.5 sm:px-6 h-[62px] sm:h-[68px] grid grid-cols-3 items-center">
          {/* Left: Hamburger / Menu */}
          <div className="flex items-center justify-start">
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="shaadigraphs-nav-overlay"
              aria-label="Open navigation menu"
              className="group inline-flex items-center gap-2 min-h-[44px] min-w-[44px] px-1.5 -ml-1.5 text-[11px] uppercase tracking-[0.22em] text-white hover:text-[#CA3931] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/25 group-hover:border-[#CA3931] transition-colors">
                <Menu className="w-4 h-4" strokeWidth={1.6} />
              </span>
              <span className="hidden sm:inline font-medium">Menu</span>
            </button>
          </div>

          {/* Center: Original Shaadigraphs Logo */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              aria-label="Shaadigraphs Home"
              className="inline-flex items-center justify-center min-h-[44px] px-1 focus-visible:rounded"
            >
              <Image
                src="/images/Shaadigraphs-white-logo.png"
                alt="Shaadigraphs — Wedding Photography & Film"
                width={156}
                height={42}
                loading="eager"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Right: Enquire CTA */}
          <div className="flex items-center justify-end">
            <Link
              href="/enquire"
              className="group inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[42px] px-3.5 sm:px-4 rounded-full bg-[#CA3931] hover:bg-[#B22E27] text-white text-[11px] sm:text-xs font-medium tracking-[0.04em] transition-colors"
            >
              <span>Enquire</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile & Tablet Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="shaadigraphs-nav-overlay"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-black text-white flex flex-col overflow-y-auto"
          >
            {/* Overlay Top Bar */}
            <div className="mx-auto w-full max-w-[1024px] px-4 sm:px-6 h-[64px] flex items-center justify-between border-b border-white/10 shrink-0 safe-top">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 min-h-[44px] px-1.5 -ml-1.5 text-xs uppercase tracking-[0.22em] text-white hover:text-[#CA3931] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/25 hover:border-[#CA3931]">
                  <X className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <span>Close</span>
              </button>

              <Link
                href="/"
                onClick={closeMenu}
                className="inline-flex items-center justify-center"
              >
                <Image
                  src="/images/Shaadigraphs-white-logo.png"
                  alt="Shaadigraphs"
                  width={156}
                  height={42}
                  className="h-7 w-auto object-contain"
                />
              </Link>

              <Link
                href="/enquire"
                onClick={closeMenu}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-[#CA3931] text-white text-xs font-medium"
              >
                <span>Enquire</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Menu Grid */}
            <div className="mx-auto w-full max-w-[1024px] px-5 sm:px-8 py-6 sm:py-10 flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <nav
                aria-label="Mobile menu links"
                className="md:col-span-7 flex flex-col divide-y divide-white/10"
              >
                {MENU_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      onMouseEnter={() => setHoveredItem(item)}
                      onFocus={() => setHoveredItem(item)}
                      className={`group flex items-center justify-between py-3 px-2 rounded-lg transition-colors min-h-[48px] ${
                        isActive
                          ? "bg-white text-[#191919]"
                          : "hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span
                          className={`text-[11px] font-medium tracking-[0.2em] ${
                            isActive ? "text-[#CA3931]" : "text-white/45"
                          }`}
                        >
                          {item.num}
                        </span>
                        <span className="font-editorial text-2xl sm:text-3xl tracking-tight">
                          {item.label}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                          isActive ? "text-[#CA3931]" : "text-white/40"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Tablet Preview Card + Socials */}
              <div className="md:col-span-5 flex flex-col gap-6">
                <div className="hidden md:block relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#141414] border border-white/10">
                  <Image
                    src={hoveredItem.previewImage}
                    alt={hoveredItem.label}
                    fill
                    sizes="360px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#CA3931]">
                      {hoveredItem.num} — Featured
                    </p>
                    <p className="font-editorial text-2xl text-white mt-0.5">
                      {hoveredItem.label}
                    </p>
                    <p className="text-xs text-white/75 mt-1">
                      {hoveredItem.subtitle}
                    </p>
                  </div>
                </div>

                <div className="rounded-[16px] border border-white/10 bg-[#121212] p-5 space-y-4">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">
                    Direct Studio Desk
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-white/20 text-xs text-white hover:border-[#CA3931]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#CA3931]" />
                      <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        "Hi Shaadigraphs, we would like to check your wedding availability."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#CA3931] text-xs font-medium text-white"
                    >
                      <span>WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                    <a
                      href={SITE_CONFIG.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#CA3931]"
                    >
                      <InstagramIcon className="w-4 h-4" />
                    </a>
                    <a
                      href={SITE_CONFIG.contact.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                      className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#CA3931]"
                    >
                      <YoutubeIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

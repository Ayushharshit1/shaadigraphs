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
  ShieldCheck,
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
    label: "Wedding Films",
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
    label: "About Us",
    href: "/about",
    previewImage: "/images/dsc-1100-raw-emotion.jpg",
    subtitle: "Framing legacies since 2018",
  },
  {
    num: "06",
    label: "Our Team",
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
    label: "FAQs",
    href: "/faqs",
    previewImage: "/images/films/Fd1e6xo63M8.jpg",
    subtitle: "Process, bookings & deliverables",
  },
  {
    num: "10",
    label: "Contact",
    href: "/contact",
    previewImage: "/images/drive/1r2a7jV5bv2jd-pDcwaqNPEUwV9wBkAo2.jpg",
    subtitle: "Darbhanga • Patna • Pan-India",
  },
  {
    num: "11",
    label: "Book Your Wedding",
    href: "/enquire",
    previewImage: "/images/films/JQ5-98EUW4s.jpg",
    subtitle: "Reserve 2026–2027 dates",
  },
];

const LIGHT_HERO_ROUTES = [
  "/about",
  "/team",
  "/services",
  "/testimonials",
  "/faqs",
  "/contact",
  "/enquire",
  "/privacy",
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
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<NavItem>(MENU_ITEMS[0]);

  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const isLightPage = LIGHT_HERO_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const headerSurface = scrolled
    ? "bg-[#0B0B0B]/88 backdrop-blur-md border-b border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.35)]"
    : isLightPage
      ? "bg-[#0B0B0B]/92 backdrop-blur-md border-b border-white/10"
      : "bg-gradient-to-b from-[#0B0B0B]/80 via-[#0B0B0B]/35 to-transparent border-b border-transparent";

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 safe-top ${headerSurface}`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 h-16 sm:h-20 grid grid-cols-3 items-center">
          {/* Left: MENU button */}
          <div className="flex items-center justify-start">
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="shaadigraphs-nav-overlay"
              aria-label="Open navigation menu"
              className="group inline-flex items-center gap-2.5 min-h-[44px] min-w-[44px] px-2 -ml-2 text-xs uppercase tracking-[0.24em] text-[#F8F5EF] hover:text-[#C5A46D] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/20 group-hover:border-[#C5A46D]/70 transition-colors">
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              </span>
              <span className="hidden xs:inline sm:inline font-medium">
                Menu
              </span>
            </button>
          </div>

          {/* Center: Original SHAADIGRAPHS Logo */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              aria-label="Shaadigraphs Home"
              className="inline-flex items-center justify-center min-h-[44px] px-2 focus-visible:rounded"
            >
              <Image
                src="/images/Shaadigraphs-white-logo.png"
                alt="Shaadigraphs — Wedding Photography & Film"
                width={176}
                height={46}
                loading="eager"
                className="h-7 sm:h-10 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Right: ENQUIRE CTA */}
          <div className="flex items-center justify-end gap-3">
            <Link
              href="/portal"
              className="hidden lg:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E8DFD2]/80 hover:text-[#C5A46D] transition-colors min-h-[44px] px-2"
            >
              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Client Portal</span>
            </Link>
            <Link
              href="/enquire"
              className="group inline-flex items-center gap-1.5 sm:gap-2 min-h-[44px] px-3.5 sm:px-5 rounded-full border border-[#C5A46D]/60 bg-[#0B0B0B]/50 hover:bg-[#C5A46D] text-[#F8F5EF] hover:text-[#0B0B0B] text-[10px] sm:text-xs font-medium uppercase tracking-[0.16em] sm:tracking-[0.2em] transition-all duration-300"
            >
              <span>Enquire</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.7}
              />
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Navigation Overlay */}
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
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-[#0B0B0B] text-[#F8F5EF] flex flex-col overflow-y-auto"
          >
            {/* Top Bar inside Overlay */}
            <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between border-b border-white/10 shrink-0 safe-top">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2.5 min-h-[44px] px-2 -ml-2 text-xs uppercase tracking-[0.24em] text-[#F8F5EF] hover:text-[#C5A46D] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/25 hover:border-[#C5A46D]">
                  <X className="w-4 h-4" strokeWidth={1.5} />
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
                  width={170}
                  height={44}
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </Link>

              <Link
                href="/portal"
                onClick={closeMenu}
                className="inline-flex items-center gap-2 min-h-[44px] px-3 sm:px-4 rounded-full border border-white/20 hover:border-[#C5A46D] text-[11px] uppercase tracking-[0.18em] text-[#E8DFD2] hover:text-[#C5A46D] transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span className="hidden sm:inline">VIP Client Portal</span>
                <span className="sm:hidden">Portal</span>
              </Link>
            </div>

            {/* Overlay Body */}
            <div className="mx-auto w-full max-w-[1440px] flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 px-5 sm:px-8 lg:px-12 py-8 lg:py-12 items-center">
              {/* Numbered Navigation Links */}
              <nav
                aria-label="Primary menu"
                className="lg:col-span-7 flex flex-col gap-1 sm:gap-1.5"
              >
                {MENU_ITEMS.map((item, idx) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.03 * idx,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        onMouseEnter={() => setHoveredItem(item)}
                        onFocus={() => setHoveredItem(item)}
                        className={`group flex items-baseline justify-between gap-4 py-2 sm:py-2.5 border-b border-white/[0.06] transition-colors min-h-[44px] ${
                          active
                            ? "text-[#C5A46D]"
                            : "text-[#F8F5EF] hover:text-[#C5A46D]"
                        }`}
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="text-[11px] font-medium tracking-[0.22em] text-[#C5A46D]/80 w-6">
                            {item.num}.
                          </span>
                          <span className="font-editorial text-2xl sm:text-3xl md:text-4xl font-light tracking-tight">
                            {item.label}
                          </span>
                        </div>
                        <span className="hidden sm:inline text-xs text-[#A6A6A6] group-hover:text-[#E8DFD2] transition-colors">
                          {item.subtitle}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Desktop Hover Preview + Studio Details */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pl-8">
                <div className="hidden lg:block relative aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#171717]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={hoveredItem.href}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={hoveredItem.previewImage}
                        alt={hoveredItem.label}
                        fill
                        sizes="(min-width: 1440px) 540px, 40vw"
                        className="object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C5A46D]">
                            {hoveredItem.num} — Shaadigraphs
                          </p>
                          <p className="font-editorial text-2xl text-white mt-1">
                            {hoveredItem.label}
                          </p>
                        </div>
                        <span className="text-xs text-[#E8DFD2]/80">
                          {hoveredItem.subtitle}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Verified Contact & Social Links */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A6A6A6]">
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="inline-flex items-center gap-2 text-[#F8F5EF] hover:text-[#C5A46D] transition-colors min-h-[44px]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C5A46D]" />
                      <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                    </a>
                    <span className="text-white/20">•</span>
                    <span>{SITE_CONFIG.primaryRegion}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={SITE_CONFIG.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-white/15 hover:border-[#C5A46D] text-xs uppercase tracking-[0.16em] text-[#E8DFD2] hover:text-[#C5A46D] transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                      <span>Instagram</span>
                    </a>
                    <a
                      href={SITE_CONFIG.contact.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-white/15 hover:border-[#C5A46D] text-xs uppercase tracking-[0.16em] text-[#E8DFD2] hover:text-[#C5A46D] transition-colors"
                    >
                      <YoutubeIcon className="w-3.5 h-3.5" />
                      <span>YouTube</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        "Hi Shaadigraphs, we would like to check wedding date availability."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#E8DFD2] transition-colors"
                    >
                      <span>WhatsApp</span>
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

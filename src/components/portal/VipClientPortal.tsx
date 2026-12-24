"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Check,
  Download,
  Expand,
  Heart,
  Loader2,
  MessageSquare,
  Phone,
  Plus,
  Save,
  Share2,
  ShieldCheck,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/shaadigraphs";

interface ClientRecord {
  phone: string;
  phoneDisplay?: string;
  pin: string;
  name?: string;
  bride?: string;
  groom?: string;
  driveLink?: string;
  limit?: number;
  bookingAmount?: number;
  advancePaid?: number;
  advance?: number;
  totalAmount?: number;
  total?: number;
  deliveryDate?: string;
  currentStage?: string;
  stage?: string;
  videoDownloadLink?: string;
  email?: string;
  instagram?: string;
  dobGroom?: string;
  dobBride?: string;
}

interface DrivePhotoItem {
  id: string;
  name: string;
  thumbnail: string;
  url?: string;
  category?: string;
}

type PortalView =
  | "welcome"
  | "couple"
  | "guest"
  | "prebooking"
  | "onboard"
  | "onboard-done"
  | "dashboard";

function cleanDigits(val: string | null | undefined): string {
  return val ? String(val).replace(/\D/g, "").trim() : "";
}

function extractFolderId(url: string | undefined): string {
  if (!url) return "";
  const cleanUrl = url.split("?")[0].split("#")[0];
  const match = cleanUrl.match(/folders\/([a-zA-Z0-9_-]+)/);
  if (match) return match[1];
  const idMatch = url.match(/[-\w]{25,}/);
  return idMatch ? idMatch[0] : "";
}

export function VipClientPortal() {
  const searchParams = useSearchParams();

  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [dbLoaded, setDbLoaded] = useState(false);
  const [view, setView] = useState<PortalView>("welcome");
  const [activeClient, setActiveClient] = useState<ClientRecord | null>(null);
  const [isGuest, setIsGuest] = useState(false);

  // Couple login state
  const [loginPhone, setLoginPhone] = useState("");
  const [loginPin, setLoginPin] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  // Guest login state
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestDate, setGuestDate] = useState("");
  const [guestSide, setGuestSide] = useState<"groom" | "bride">("groom");
  const [guestCoupleName, setGuestCoupleName] = useState("");
  const [guestError, setGuestError] = useState<string | null>(null);

  // Dashboard state
  const [drivePhotos, setDrivePhotos] = useState<DrivePhotoItem[]>([]);
  const [photosLoading, setPhotosLoading] = useState(false);
  const [selectedSet, setSelectedSet] = useState<Set<string>>(new Set());
  const [activeCat, setActiveCat] = useState("ALL");
  const [onlySelected, setOnlySelected] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Lightbox + comment state
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [commentOpen, setCommentOpen] = useState(false);
  const [commentInput, setCommentInput] = useState("");

  // Onboard state
  const [onbBride, setOnbBride] = useState("");
  const [onbGroom, setOnbGroom] = useState("");
  const [onbEmail, setOnbEmail] = useState("");
  const [onbInsta, setOnbInsta] = useState("");
  const [onbDobGroom, setOnbDobGroom] = useState("");
  const [onbDobBride, setOnbDobBride] = useState("");
  const [onbPin, setOnbPin] = useState("");
  const [onbSaving, setOnbSaving] = useState(false);
  const [eventRows, setEventRows] = useState<
    Array<{ id: string; type: string; custom: string; date: string }>
  >([{ id: "row-1", type: "", custom: "", date: "" }]);

  const openClientDashboard = useCallback((client: ClientRecord, guest: boolean) => {
    setActiveClient(client);
    setIsGuest(guest);

    const stage = (client.currentStage || client.stage || "")
      .toLowerCase()
      .trim();
    if (
      !guest &&
      (stage === "pre-production & planning" || stage === "pre-production")
    ) {
      setView("prebooking");
      return;
    }

    if (!guest) {
      try {
        const saved = localStorage.getItem(`shaadigraphs_sel_${client.phone}`);
        if (saved) setSelectedSet(new Set(JSON.parse(saved) as string[]));
        else setSelectedSet(new Set());
      } catch {
        setSelectedSet(new Set());
      }
    }

    setView("dashboard");
    setPhotosLoading(true);
    setDrivePhotos([]);

    const folderId = extractFolderId(client.driveLink);
    if (!folderId) {
      setPhotosLoading(false);
      return;
    }

    const cbName = `__sgDrivePhotos_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    (window as unknown as Record<string, unknown>)[cbName] = (data: {
      photos?: DrivePhotoItem[];
    }) => {
      setDrivePhotos(data?.photos || []);
      setPhotosLoading(false);
      delete (window as unknown as Record<string, unknown>)[cbName];
    };

    const script = document.createElement("script");
    script.src = `${SITE_CONFIG.appsScriptApiUrl}?folderId=${folderId}&callback=${cbName}&_t=${Date.now()}`;
    script.onerror = () => setPhotosLoading(false);
    document.body.appendChild(script);
  }, []);

  const openOnboard = useCallback((client: ClientRecord) => {
    setActiveClient(client);
    setIsGuest(false);
    setOnbBride(client.bride || "");
    setOnbGroom(client.groom || "");
    setOnbEmail(client.email || "");
    setOnbInsta(client.instagram || "");
    setOnbDobGroom(client.dobGroom || "");
    setOnbDobBride(client.dobBride || "");
    setOnbPin(client.pin || "");
    setView("onboard");
  }, []);

  // Sync client database via JSONP
  useEffect(() => {
    let active = true;
    const cbName = `__sgClients_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const win = window as unknown as Record<string, unknown>;
    win[cbName] = (data: {
      clients?: ClientRecord[];
    }) => {
      if (!active) {
        delete win[cbName];
        return;
      }
      const list = data?.clients || [];
      setClients(list);
      setDbLoaded(true);

      const urlPhone = cleanDigits(searchParams.get("phone"));
      const urlPin = cleanDigits(searchParams.get("pin"));
      const isOnboard = searchParams.get("onboard") === "true";

      if (urlPhone && urlPin) {
        const match = list.find(
          (c) => cleanDigits(c.phone) === urlPhone && cleanDigits(c.pin) === urlPin
        );
        if (match) {
          if (isOnboard) openOnboard(match);
          else openClientDashboard(match, false);
        }
      }
      delete win[cbName];
    };

    const script = document.createElement("script");
    script.src = `${SITE_CONFIG.appsScriptApiUrl}?action=getClients&callback=${cbName}&_t=${Date.now()}`;
    script.onerror = () => {
      if (active) setDbLoaded(true);
    };
    document.body.appendChild(script);

    return () => {
      active = false;
      win[cbName] = () => {
        delete win[cbName];
      };
    };
  }, [searchParams, openClientDashboard, openOnboard]);

  const handleCoupleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const p = cleanDigits(loginPhone);
    const pin = cleanDigits(loginPin);
    if (!p || !pin) {
      setLoginError("Please enter both mobile number and wedding PIN.");
      return;
    }
    const match = clients.find(
      (c) => cleanDigits(c.phone) === p && cleanDigits(c.pin) === pin
    );
    if (!match) {
      setLoginError(
        dbLoaded
          ? "Invalid mobile number or wedding date PIN. Please try again."
          : "Still syncing studio records — please wait a moment and retry."
      );
      return;
    }
    setLoginError(null);
    openClientDashboard(match, false);
  };

  const handleGuestLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const gPhone = cleanDigits(guestPhone);
    const gDate = cleanDigits(guestDate);
    const target = guestCoupleName.trim().toLowerCase();

    if (!guestName.trim() || !gPhone || !gDate || !target) {
      setGuestError("Please complete all verification fields.");
      return;
    }

    const match = clients.find((c) => {
      if (cleanDigits(c.pin) !== gDate) return false;
      const bride = (c.bride || "").toLowerCase().trim();
      const groom = (c.groom || "").toLowerCase().trim();
      if (guestSide === "bride") {
        return bride && (bride.includes(target) || target.includes(bride));
      }
      return groom && (groom.includes(target) || target.includes(groom));
    });

    if (!match || !match.driveLink) {
      setGuestError(
        "Verification failed: Event date or Bride/Groom name did not match our records."
      );
      return;
    }

    setGuestError(null);
    const leadUrl = `${SITE_CONFIG.appsScriptApiUrl}?action=addLead&name=${encodeURIComponent(
      guestName.trim()
    )}&phone=${encodeURIComponent(gPhone)}&date=${encodeURIComponent(
      gDate
    )}&side=${encodeURIComponent(`${guestSide}: ${target}`)}&_t=${Date.now()}`;
    fetch(leadUrl, { mode: "no-cors" }).catch(() => {});
    openClientDashboard(match, true);
  };

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(drivePhotos.map((p) => p.category || "Main"))
    );
    return unique.length > 1 ? ["ALL", ...unique] : [];
  }, [drivePhotos]);

  const filteredPhotos = useMemo(() => {
    let list = drivePhotos;
    if (activeCat !== "ALL") {
      list = list.filter((p) => (p.category || "Main") === activeCat);
    }
    if (onlySelected) {
      list = list.filter((p) => selectedSet.has(p.name));
    }
    return list;
  }, [drivePhotos, activeCat, onlySelected, selectedSet]);

  const toggleSelect = (photoName: string) => {
    if (isGuest || !activeClient) return;
    const limit = activeClient.limit || 125;
    setSelectedSet((prev) => {
      const next = new Set(prev);
      if (next.has(photoName)) {
        next.delete(photoName);
      } else {
        if (next.size >= limit) {
          setStatusMessage(
            `Maximum selection limit of ${limit} photos reached.`
          );
          return prev;
        }
        next.add(photoName);
      }
      try {
        localStorage.setItem(
          `shaadigraphs_sel_${activeClient.phone}`,
          JSON.stringify(Array.from(next))
        );
      } catch {
        // ignore storage quota
      }
      return next;
    });
  };

  const saveSelection = (isFinal: boolean) => {
    if (!activeClient || selectedSet.size === 0) {
      setStatusMessage("Please select at least 1 photo before saving.");
      return;
    }

    const catMap: Record<string, string[]> = {
      prewed: [],
      engagement: [],
      pooja: [],
      haldi: [],
      mehendi: [],
      sangeet: [],
      wedding: [],
      reception: [],
      other: [],
    };

    drivePhotos.forEach((p) => {
      if (!selectedSet.has(p.name)) return;
      const lower = (p.category || "").toLowerCase();
      if (lower.includes("prewed") || lower.includes("pre-wed"))
        catMap.prewed.push(p.name);
      else if (lower.includes("engagement")) catMap.engagement.push(p.name);
      else if (lower.includes("pooja") || lower.includes("puja"))
        catMap.pooja.push(p.name);
      else if (lower.includes("haldi")) catMap.haldi.push(p.name);
      else if (lower.includes("mehendi") || lower.includes("mehndi"))
        catMap.mehendi.push(p.name);
      else if (lower.includes("sangeet")) catMap.sangeet.push(p.name);
      else if (lower.includes("wedding")) catMap.wedding.push(p.name);
      else if (lower.includes("reception")) catMap.reception.push(p.name);
      else catMap.other.push(p.name);
    });

    const params = new URLSearchParams({
      action: "saveSelection",
      name: activeClient.name || "Couple",
      phone: activeClient.phoneDisplay || activeClient.phone,
      count: String(selectedSet.size),
      prewed: catMap.prewed.join(", "),
      engagement: catMap.engagement.join(", "),
      pooja: catMap.pooja.join(", "),
      haldi: catMap.haldi.join(", "),
      mehendi: catMap.mehendi.join(", "),
      sangeet: catMap.sangeet.join(", "),
      wedding: catMap.wedding.join(", "),
      reception: catMap.reception.join(", "),
      other: catMap.other.join(", "),
      final: String(isFinal),
      _t: String(Date.now()),
    });

    fetch(`${SITE_CONFIG.appsScriptApiUrl}?${params.toString()}`, {
      mode: "no-cors",
    }).catch(() => {});

    if (isFinal) {
      const msg = `Hi Shaadigraphs, I (${activeClient.name}) have finalized ${selectedSet.size} photos across our events. The categorized list is synced and submitted!`;
      window.open(buildWhatsAppUrl(msg, true), "_blank", "noopener,noreferrer");
      setStatusMessage("Album selection submitted and synced successfully.");
    } else {
      setStatusMessage(
        "Selection saved! You can update your choices anytime."
      );
    }
  };

  const submitOnboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClient) return;
    setOnbSaving(true);

    const eventMap: Record<string, string> = {
      prewed: "",
      engagement: "",
      pooja: "",
      haldi: "",
      mehendi: "",
      sangeet: "",
      reception: "",
      other: "",
    };
    const customList: string[] = [];

    eventRows.forEach((row) => {
      if (!row.type || !row.date) return;
      if (row.type === "Other" && row.custom) {
        customList.push(`${row.custom}: ${row.date}`);
      } else if (row.type === "Pre-Wedding") eventMap.prewed = row.date;
      else if (row.type === "Engagement") eventMap.engagement = row.date;
      else if (row.type === "Pooja & Rituals") eventMap.pooja = row.date;
      else if (row.type === "Haldi") eventMap.haldi = row.date;
      else if (row.type === "Mehendi") eventMap.mehendi = row.date;
      else if (row.type === "Sangeet") eventMap.sangeet = row.date;
      else if (row.type === "Reception") eventMap.reception = row.date;
    });
    if (customList.length) eventMap.other = customList.join(", ");

    const cbName = `__sgOnboard_${Date.now()}`;
    (window as unknown as Record<string, unknown>)[cbName] = () => {
      setOnbSaving(false);
      setView("onboard-done");
      delete (window as unknown as Record<string, unknown>)[cbName];
    };

    const params = new URLSearchParams({
      action: "updateClientFull",
      phone: activeClient.phone,
      pin: onbPin,
      name: `${onbGroom} ❤️ ${onbBride}`,
      bride: onbBride,
      groom: onbGroom,
      driveLink: activeClient.driveLink || "",
      limit: String(activeClient.limit || 125),
      booking: String(activeClient.bookingAmount || 0),
      advance: String(activeClient.advancePaid || activeClient.advance || 0),
      total: String(activeClient.totalAmount || activeClient.total || 0),
      delivery: activeClient.deliveryDate || "",
      stage: activeClient.currentStage || "Pre-Production & Planning",
      video: activeClient.videoDownloadLink || "",
      email: onbEmail,
      insta: onbInsta,
      dobGroom: onbDobGroom,
      dobBride: onbDobBride,
      datePrewed: eventMap.prewed,
      dateEngagement: eventMap.engagement,
      datePooja: eventMap.pooja,
      dateHaldi: eventMap.haldi,
      dateMehendi: eventMap.mehendi,
      dateSangeet: eventMap.sangeet,
      dateReception: eventMap.reception,
      dateOther: eventMap.other,
      callback: cbName,
      _t: String(Date.now()),
    });

    const script = document.createElement("script");
    script.src = `${SITE_CONFIG.appsScriptApiUrl}?${params.toString()}`;
    script.onerror = () => {
      setOnbSaving(false);
      setView("onboard-done");
    };
    document.body.appendChild(script);
  };

  const activePhoto =
    lightboxIdx !== null ? filteredPhotos[lightboxIdx] : null;

  return (
    <section className="flex-1 bg-[#FAFAFA] text-[#F8F5EF] pt-8 sm:pt-12 pb-20 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        {/* WELCOME */}
        {view === "welcome" && (
          <div className="max-w-lg mx-auto border border-white/15 bg-[#171717] p-8 sm:p-10 text-center">
            <ShieldCheck className="w-8 h-8 text-[#C5A46D] mx-auto mb-3" />
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D]">
              Secure Gateway
            </p>
            <h1 className="font-editorial text-4xl text-[#F8F5EF] mt-2">
              VIP Client &amp; Guest Portal
            </h1>
            <p className="mt-3 text-sm text-[#A6A6A6] leading-relaxed">
              Select your profile below to access your private wedding gallery,
              album selection, and 4K film master.
            </p>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => setView("couple")}
                className="w-full min-h-[50px] px-6 rounded-full bg-[#C5A46D] hover:bg-[#E8DFD2] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4" />
                <span>We Are The Couple (Client Login)</span>
              </button>
              <button
                type="button"
                onClick={() => setView("guest")}
                className="w-full min-h-[50px] px-6 rounded-full border border-white/20 hover:border-[#C5A46D] text-[#F8F5EF] hover:text-[#C5A46D] text-xs uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4" />
                <span>We Are Family / Guests</span>
              </button>
            </div>
          </div>
        )}

        {/* COUPLE LOGIN */}
        {view === "couple" && (
          <div className="max-w-lg mx-auto border border-white/15 bg-[#171717] p-8 sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D]">
              Client Album Selection
            </p>
            <h2 className="font-editorial text-3xl text-[#F8F5EF] mt-2">
              Couple Login
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#A6A6A6]">
              Enter your registered mobile number and wedding date PIN
              (DDMMYYYY).
            </p>

            <form onSubmit={handleCoupleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A46D] mb-1.5">
                  Registered Mobile Number
                </label>
                <input
                  type="tel"
                  value={loginPhone}
                  onChange={(e) => setLoginPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A46D] mb-1.5">
                  Wedding Date / PIN (DDMMYYYY)
                </label>
                <input
                  type="password"
                  value={loginPin}
                  onChange={(e) => setLoginPin(e.target.value)}
                  placeholder="e.g. 01012026"
                  className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] outline-none"
                />
              </div>
              {loginError && (
                <p className="text-xs text-rose-400">{loginError}</p>
              )}

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setView("welcome")}
                  className="min-h-[48px] px-6 rounded-full border border-white/20 text-xs uppercase tracking-[0.18em] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[48px] px-6 rounded-full bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
                >
                  Unlock Gallery
                </button>
              </div>
            </form>
          </div>
        )}

        {/* GUEST ACCESS */}
        {view === "guest" && (
          <div className="max-w-lg mx-auto border border-white/15 bg-[#171717] p-8 sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D]">
              Family &amp; Guests
            </p>
            <h2 className="font-editorial text-3xl text-[#F8F5EF] mt-2">
              Guest Gallery Access
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#A6A6A6]">
              Verify your details and wedding side to view the celebration
              gallery.
            </p>

            <form onSubmit={handleGuestLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A46D] mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Rahul Kumar"
                  className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A46D] mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A46D] mb-1.5">
                  Event Date (DDMMYYYY)
                </label>
                <input
                  type="text"
                  required
                  value={guestDate}
                  onChange={(e) => setGuestDate(e.target.value)}
                  placeholder="e.g. 01012026"
                  className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A46D] mb-1.5">
                  You Are From
                </label>
                <select
                  value={guestSide}
                  onChange={(e) =>
                    setGuestSide(e.target.value as "groom" | "bride")
                  }
                  className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                >
                  <option value="groom">Groom&apos;s Side</option>
                  <option value="bride">Bride&apos;s Side</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A46D] mb-1.5">
                  {guestSide === "bride"
                    ? "Bride's First Name"
                    : "Groom's First Name"}
                </label>
                <input
                  type="text"
                  required
                  value={guestCoupleName}
                  onChange={(e) => setGuestCoupleName(e.target.value)}
                  placeholder="First name"
                  className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                />
              </div>
              {guestError && (
                <p className="text-xs text-rose-400">{guestError}</p>
              )}

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setView("welcome")}
                  className="min-h-[48px] px-6 rounded-full border border-white/20 text-xs uppercase tracking-[0.18em] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[48px] px-6 rounded-full bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
                >
                  Verify &amp; View
                </button>
              </div>
            </form>
          </div>
        )}

        {/* PRE-PRODUCTION SCREEN */}
        {view === "prebooking" && activeClient && (
          <div className="max-w-xl mx-auto border border-[#C5A46D]/40 bg-[#171717] p-8 sm:p-10 text-center">
            <Heart className="w-8 h-8 text-[#C5A46D] mx-auto mb-3" />
            <span className="inline-block px-4 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] uppercase tracking-[0.2em]">
              Booking Confirmed &amp; Dates Locked
            </span>
            <h2 className="font-editorial text-4xl text-[#F8F5EF] mt-4">
              {activeClient.name}
            </h2>
            <p className="mt-3 text-sm text-[#A6A6A6] leading-relaxed">
              Your wedding production schedule is officially locked with
              Shaadigraphs. Your interactive album selection gallery will unlock
              right after your rituals.
            </p>
            <div className="mt-6 p-4 border border-dashed border-[#C5A46D]/40 bg-[#0B0B0B]/50">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#A6A6A6]">
                Current Studio Stage
              </p>
              <p className="text-sm font-semibold text-[#C5A46D] mt-1">
                Pre-Production &amp; Creative Planning
              </p>
            </div>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="mt-6 inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full border border-white/20 hover:border-[#C5A46D] text-xs uppercase tracking-[0.2em]"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Contact Creative Director</span>
            </a>
          </div>
        )}

        {/* CLIENT ONBOARDING */}
        {view === "onboard" && activeClient && (
          <div className="max-w-xl mx-auto border border-[#C5A46D]/40 bg-[#171717] p-7 sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A46D]">
              Client Onboarding
            </p>
            <h2 className="font-editorial text-3xl text-[#F8F5EF] mt-1">
              {activeClient.name}
            </h2>

            <div className="mt-5 p-4 border border-[#C5A46D]/30 bg-[#0B0B0B]/60 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#A6A6A6]">Total Booking Value:</span>
                <strong>
                  ₹
                  {Number(
                    activeClient.totalAmount || activeClient.total || 0
                  ).toLocaleString("en-IN")}
                </strong>
              </div>
              <div className="flex justify-between text-emerald-300">
                <span>Advance Paid:</span>
                <strong>
                  ₹
                  {Number(
                    activeClient.advancePaid || activeClient.advance || 0
                  ).toLocaleString("en-IN")}
                </strong>
              </div>
              <div className="flex justify-between text-amber-300 pt-1.5 border-t border-white/10">
                <span>Balance Due:</span>
                <strong>
                  ₹
                  {Number(
                    (activeClient.totalAmount || activeClient.total || 0) -
                      (activeClient.advancePaid || activeClient.advance || 0)
                  ).toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

            <form onSubmit={submitOnboard} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A46D] mb-1">
                    Bride&apos;s Full Name *
                  </label>
                  <input
                    required
                    value={onbBride}
                    onChange={(e) => setOnbBride(e.target.value)}
                    className="w-full h-11 px-3 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A46D] mb-1">
                    Groom&apos;s Full Name *
                  </label>
                  <input
                    required
                    value={onbGroom}
                    onChange={(e) => setOnbGroom(e.target.value)}
                    className="w-full h-11 px-3 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A46D] mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={onbEmail}
                    onChange={(e) => setOnbEmail(e.target.value)}
                    className="w-full h-11 px-3 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A46D] mb-1">
                    Instagram Handle
                  </label>
                  <input
                    value={onbInsta}
                    onChange={(e) => setOnbInsta(e.target.value)}
                    className="w-full h-11 px-3 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A46D] mb-1">
                    Groom Birthday
                  </label>
                  <input
                    type="date"
                    style={{ colorScheme: "dark" }}
                    value={onbDobGroom}
                    onChange={(e) => setOnbDobGroom(e.target.value)}
                    className="w-full h-11 px-3 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A46D] mb-1">
                    Bride Birthday
                  </label>
                  <input
                    type="date"
                    style={{ colorScheme: "dark" }}
                    value={onbDobBride}
                    onChange={(e) => setOnbDobBride(e.target.value)}
                    className="w-full h-11 px-3 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                  Event Schedules
                </p>
                {eventRows.map((row) => (
                  <div
                    key={row.id}
                    className="flex flex-wrap sm:flex-nowrap gap-2 items-center bg-[#0B0B0B]/60 p-2.5 border border-white/10"
                  >
                    <select
                      value={row.type}
                      onChange={(e) =>
                        setEventRows((prev) =>
                          prev.map((r) =>
                            r.id === row.id ? { ...r, type: e.target.value } : r
                          )
                        )
                      }
                      className="flex-1 h-10 px-2 bg-[#171717] border border-white/15 text-xs outline-none"
                    >
                      <option value="">-- Select Event --</option>
                      {[
                        "Engagement",
                        "Pre-Wedding",
                        "Pooja & Rituals",
                        "Haldi",
                        "Mehendi",
                        "Sangeet",
                        "Reception",
                        "Other",
                      ].map((ev) => (
                        <option key={ev} value={ev}>
                          {ev}
                        </option>
                      ))}
                    </select>
                    <input
                      type="date"
                      style={{ colorScheme: "dark" }}
                      value={row.date}
                      onChange={(e) =>
                        setEventRows((prev) =>
                          prev.map((r) =>
                            r.id === row.id ? { ...r, date: e.target.value } : r
                          )
                        )
                      }
                      className="h-10 px-2 bg-[#171717] border border-white/15 text-xs outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEventRows((prev) =>
                          prev.filter((r) => r.id !== row.id)
                        )
                      }
                      aria-label="Remove event"
                      className="w-9 h-10 flex items-center justify-center text-rose-400 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setEventRows((prev) => [
                      ...prev,
                      {
                        id: `row-${Date.now()}`,
                        type: "",
                        custom: "",
                        date: "",
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Event</span>
                </button>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A46D] mb-1">
                  Wedding Date / PIN * (DDMMYYYY)
                </label>
                <input
                  required
                  value={onbPin}
                  onChange={(e) => setOnbPin(e.target.value)}
                  className="w-full h-11 px-3 bg-[#0B0B0B] border border-white/15 text-sm outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={onbSaving}
                className="w-full min-h-[48px] rounded-full bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
              >
                {onbSaving ? "Saving Schedules…" : "Submit & Lock Details"}
              </button>
            </form>
          </div>
        )}

        {view === "onboard-done" && (
          <div className="max-w-lg mx-auto border border-[#C5A46D]/40 bg-[#171717] p-8 text-center">
            <Check className="w-8 h-8 text-[#C5A46D] mx-auto mb-3" />
            <h2 className="font-editorial text-3xl text-[#F8F5EF]">
              Details &amp; Schedules Locked
            </h2>
            <p className="mt-3 text-sm text-[#A6A6A6] leading-relaxed">
              Thank you! Your event metadata has been registered with
              Shaadigraphs. Let loose, enjoy your celebrations, and let our
              cameras do the rest.
            </p>
          </div>
        )}

        {/* CLIENT / GUEST DASHBOARD */}
        {view === "dashboard" && activeClient && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-white/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A46D]">
                  Event Gallery Verified
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl text-[#F8F5EF] mt-1">
                  {activeClient.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#A6A6A6] mt-1">
                  {isGuest
                    ? "Guest Viewing Mode"
                    : `Phone: ${activeClient.phoneDisplay || activeClient.phone} • Max Selection: ${
                        activeClient.limit || 125
                      } Photos`}
                </p>
              </div>

              {!isGuest && (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => saveSelection(false)}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-white/20 hover:border-[#C5A46D] text-xs uppercase tracking-[0.18em] cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save ({selectedSet.size})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => saveSelection(true)}
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Submit Selection</span>
                  </button>
                </div>
              )}
            </div>

            {statusMessage && (
              <div className="p-4 border border-[#C5A46D]/45 bg-[#171717] text-xs sm:text-sm text-[#E8DFD2] flex items-center justify-between gap-4">
                <span>{statusMessage}</span>
                <button
                  type="button"
                  onClick={() => setStatusMessage(null)}
                  className="text-[#C5A46D] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {activeClient.videoDownloadLink &&
              activeClient.videoDownloadLink.trim().length > 5 && (
                <div className="p-5 border border-emerald-500/35 bg-emerald-500/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-emerald-300">
                      Master Wedding Film Ready
                    </p>
                    <p className="text-xs text-[#E8DFD2]/80 mt-0.5">
                      Your final color-graded cinematic master is ready in 4K.
                    </p>
                  </div>
                  <a
                    href={activeClient.videoDownloadLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#F8F5EF] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.18em]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Video</span>
                  </a>
                </div>
              )}

            {/* Selection Controls & Event Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              {!isGuest && (
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#C5A46D] font-semibold">
                    Selected: {selectedSet.size} / {activeClient.limit || 125}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOnlySelected((v) => !v)}
                    className={`min-h-[38px] px-4 rounded-full text-xs border cursor-pointer ${
                      onlySelected
                        ? "bg-[#C5A46D] border-[#C5A46D] text-[#0B0B0B] font-semibold"
                        : "border-white/15 text-[#E8DFD2]"
                    }`}
                  >
                    {onlySelected ? "Show All Photos" : "Show Selected Only"}
                  </button>
                </div>
              )}

              {categories.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCat(cat)}
                      className={`shrink-0 min-h-[38px] px-4 rounded-full text-xs border cursor-pointer ${
                        activeCat === cat
                          ? "bg-[#F8F5EF] border-[#F8F5EF] text-[#0B0B0B] font-semibold"
                          : "border-white/15 text-[#A6A6A6]"
                      }`}
                    >
                      {cat === "ALL" ? "All Photos" : cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {photosLoading ? (
              <div className="py-20 flex flex-col items-center gap-3 text-center">
                <Loader2 className="w-7 h-7 animate-spin text-[#C5A46D]" />
                <p className="font-editorial text-2xl">
                  Reliving {activeClient.name}&apos;s Moments…
                </p>
              </div>
            ) : filteredPhotos.length === 0 ? (
              <div className="py-16 text-center border border-white/10 bg-[#171717] text-sm text-[#A6A6A6]">
                {onlySelected
                  ? "No photos selected yet."
                  : "No photographs published in this collection yet."}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredPhotos.map((photo, idx) => {
                  const isSel = selectedSet.has(photo.name);
                  return (
                    <div
                      key={photo.id}
                      className={`group relative aspect-[3/4] overflow-hidden border bg-[#171717] ${
                        isSel ? "border-[#C5A46D]" : "border-white/10"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.thumbnail}
                        alt={photo.name}
                        loading="lazy"
                        onClick={() =>
                          isGuest
                            ? setLightboxIdx(idx)
                            : toggleSelect(photo.name)
                        }
                        className="w-full h-full object-cover object-top cursor-pointer"
                      />
                      {!isGuest && (
                        <>
                          <button
                            type="button"
                            onClick={() => toggleSelect(photo.name)}
                            aria-label={`Select ${photo.name}`}
                            className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${
                              isSel
                                ? "bg-[#C5A46D] text-[#0B0B0B]"
                                : "bg-[#0B0B0B]/70 text-white"
                            }`}
                          >
                            <Heart
                              className={`w-4 h-4 ${isSel ? "fill-current" : ""}`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => setLightboxIdx(idx)}
                            aria-label={`Preview ${photo.name}`}
                            className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-[#0B0B0B]/70 text-white flex items-center justify-center cursor-pointer"
                          >
                            <Expand className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Google Review Prompt */}
            <div className="p-6 border border-[#C5A46D]/35 bg-[#171717] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="font-editorial text-2xl text-[#F8F5EF]">
                  Loved Reliving Your Memories?
                </p>
                <p className="text-xs sm:text-sm text-[#A6A6A6] mt-1">
                  Your review means the world to Anand and our creative crew.
                </p>
              </div>
              <a
                href={SITE_CONFIG.contact.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>Rate Us on Google</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Portal Lightbox with Selection, Share & Notes */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[140] bg-[#0B0B0B]/95 flex flex-col justify-between p-4 sm:p-6"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#C5A46D] uppercase tracking-[0.2em]">
              {activePhoto.name}
            </span>
            <button
              type="button"
              onClick={() => {
                setLightboxIdx(null);
                setCommentOpen(false);
              }}
              aria-label="Close preview"
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center overflow-hidden my-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://lh3.googleusercontent.com/d/${activePhoto.id}=s1200`}
              alt={activePhoto.name}
              className="max-h-[72svh] w-auto max-w-full object-contain"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + filteredPhotos.length) %
                    filteredPhotos.length
                )
              }
              className="min-h-[44px] px-4 rounded-full border border-white/20 text-xs cursor-pointer"
            >
              Prev
            </button>

            {!isGuest && (
              <button
                type="button"
                onClick={() => toggleSelect(activePhoto.name)}
                className={`min-h-[44px] px-5 rounded-full inline-flex items-center gap-2 text-xs cursor-pointer ${
                  selectedSet.has(activePhoto.name)
                    ? "bg-[#C5A46D] text-[#0B0B0B] font-semibold"
                    : "border border-white/20 text-white"
                }`}
              >
                <Heart className="w-4 h-4" />
                <span>
                  {selectedSet.has(activePhoto.name) ? "Selected" : "Select"}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setCommentOpen((v) => !v)}
              className="min-h-[44px] px-4 rounded-full border border-white/20 inline-flex items-center gap-2 text-xs cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Add Note</span>
            </button>

            <a
              href={buildWhatsAppUrl(
                `Hi! Look at this captured moment (${activePhoto.name}) by Shaadigraphs: https://lh3.googleusercontent.com/d/${activePhoto.id}=s1200`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-full border border-white/20 inline-flex items-center gap-2 text-xs"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </a>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((lightboxIdx + 1) % filteredPhotos.length)
              }
              className="min-h-[44px] px-4 rounded-full border border-white/20 text-xs cursor-pointer"
            >
              Next
            </button>
          </div>

          {commentOpen && activeClient && (
            <div className="mt-3 max-w-md mx-auto w-full bg-[#171717] border border-white/15 p-4 flex gap-2">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Album instruction (e.g. Front cover)..."
                className="flex-1 h-10 px-3 bg-[#0B0B0B] border border-white/15 text-xs outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (!commentInput.trim()) return;
                  const url = `${SITE_CONFIG.appsScriptApiUrl}?action=saveComment&name=${encodeURIComponent(
                    activeClient.name || "Guest"
                  )}&phone=${encodeURIComponent(
                    activeClient.phoneDisplay || activeClient.phone
                  )}&photo=${encodeURIComponent(
                    activePhoto.name
                  )}&comment=${encodeURIComponent(
                    commentInput.trim()
                  )}&_t=${Date.now()}`;
                  fetch(url, { mode: "no-cors" }).catch(() => {});
                  setCommentInput("");
                  setCommentOpen(false);
                  setStatusMessage("Album note saved.");
                }}
                className="px-4 h-10 bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold cursor-pointer"
              >
                Save
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

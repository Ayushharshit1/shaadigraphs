"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, MapPin, Minus, Plus } from "lucide-react";
import { DESTINATIONS, type WeddingDestination } from "@/data/shaadigraphs";

export function DestinationMapSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<import("maplibre-gl").Map | null>(null);
  const markerButtonsRef = useRef<Map<string, HTMLButtonElement>>(new Map());

  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [selected, setSelected] = useState<WeddingDestination>(
    DESTINATIONS[0]
  );

  // Lazy-load MapLibre only when section approaches viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoadMap || !mapContainerRef.current) return;

    let cancelled = false;
    let tileTimeout = 0;

    const initMap = async () => {
      try {
        const maplibregl = await import("maplibre-gl");
        if (cancelled || !mapContainerRef.current) return;

        maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");

        const map = new maplibregl.Map({
          container: mapContainerRef.current,
          style:
            "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
          center: [85.65, 25.95],
          zoom: 6.4,
          minZoom: 3.5,
          maxZoom: 12,
          scrollZoom: false,
          dragRotate: false,
          pitchWithRotate: false,
          attributionControl: false,
        });

        map.addControl(
          new maplibregl.AttributionControl({ compact: true }),
          "bottom-left"
        );

        map.on("load", () => {
          if (!cancelled) setMapReady(true);
        });
        map.on("styledata", () => {
          if (!cancelled) setMapReady(true);
        });

        tileTimeout = window.setTimeout(() => {
          if (!cancelled) {
            setMapFailed(true);
          }
        }, 3000);

        map.on("error", () => {
          // Keep graceful stylized map visible if tiles fail offline
          if (!cancelled && !mapReady) setMapFailed(true);
        });

        DESTINATIONS.forEach((dest) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.setAttribute("aria-label", `Select destination ${dest.city}`);
          btn.className =
            "w-9 h-9 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-transform duration-300 cursor-pointer shadow-lg border border-white/80 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]";
          btn.style.backgroundColor =
            dest.id === DESTINATIONS[0].id ? "#B83B4B" : "#171717";
          btn.innerHTML =
            '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="#F8F5EF" stroke="#F8F5EF" stroke-width="1.5"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';

          btn.addEventListener("click", () => {
            setSelected(dest);
            map.flyTo({
              center: dest.coordinates,
              zoom: dest.id === "dest-pan-india" ? 4.5 : 8.5,
              duration: 900,
              essential: true,
            });
          });

          markerButtonsRef.current.set(dest.id, btn);

          new maplibregl.Marker({ element: btn })
            .setLngLat(dest.coordinates)
            .addTo(map);
        });

        mapInstanceRef.current = map;
      } catch {
        if (!cancelled) setMapFailed(true);
      }
    };

    initMap();

    return () => {
      cancelled = true;
      window.clearTimeout(tileTimeout);
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldLoadMap]);

  useEffect(() => {
    markerButtonsRef.current.forEach((btn, id) => {
      const isSelected = id === selected.id;
      btn.style.backgroundColor = isSelected ? "#B83B4B" : "#171717";
      btn.style.transform = isSelected ? "scale(1.18)" : "scale(1)";
    });
  }, [selected]);

  const selectDestination = (dest: WeddingDestination) => {
    setSelected(dest);
    mapInstanceRef.current?.flyTo({
      center: dest.coordinates,
      zoom: dest.id === "dest-pan-india" ? 4.5 : 8.5,
      duration: 900,
      essential: true,
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Shaadigraphs Wedding Destinations"
      className="bg-[#F8F5EF] text-[#141311] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#8F7040]">
            Select a Marker To Explore Our Footprint
          </p>
          <h2 className="display-section mt-3 font-light">
            Where Love Has Taken Us
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C574F]">
            From ancestral Mithila courtyards in Darbhanga and Rajnagar Palace
            to grand celebrations in Patna and across India.
          </p>
        </div>

        {/* Interactive Split Map Container */}
        <div className="mt-12 border border-[#141311]/15 bg-white shadow-[0_24px_60px_rgba(11,11,11,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Map Canvas */}
          <div className="lg:col-span-8 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[520px] bg-[#ECE8E0]">
            <div
              ref={mapContainerRef}
              className="absolute inset-0 w-full h-full"
            />

            {!mapReady && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#ECE8E0] overflow-hidden">
                {/* Stylized Muted Editorial Cartography Backdrop */}
                <svg
                  viewBox="0 0 800 520"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none"
                >
                  <defs>
                    <pattern
                      id="map-grid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="#C5A46D"
                        strokeWidth="0.4"
                        strokeOpacity="0.35"
                      />
                    </pattern>
                  </defs>
                  <rect width="800" height="520" fill="url(#map-grid)" />
                  <circle
                    cx="400"
                    cy="260"
                    r="185"
                    fill="none"
                    stroke="#8F7040"
                    strokeWidth="0.75"
                    strokeDasharray="4 6"
                    strokeOpacity="0.4"
                  />
                  <path
                    d="M 180 280 Q 320 220 440 250 T 620 210"
                    fill="none"
                    stroke="#8F7040"
                    strokeWidth="1"
                    strokeOpacity="0.35"
                  />
                  <text
                    x="400"
                    y="475"
                    textAnchor="middle"
                    fill="#5C574F"
                    fontSize="11"
                    letterSpacing="4"
                  >
                    BIHAR • MITHILA • PAN-INDIA
                  </text>
                </svg>

                {!mapFailed && (
                  <div className="relative z-10 px-5 py-2.5 rounded-full bg-[#F8F5EF]/90 border border-[#141311]/15 pointer-events-none">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C574F]">
                      Darbhanga • Rajnagar Palace • Mithila Haat • Patna
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Touch-friendly Zoom Controls */}
            {mapReady && (
              <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                <button
                  type="button"
                  aria-label="Zoom in map"
                  onClick={() => mapInstanceRef.current?.zoomIn()}
                  className="w-11 h-11 rounded-full bg-[#0B0B0B]/85 text-[#F8F5EF] hover:bg-[#C5A46D] hover:text-[#0B0B0B] flex items-center justify-center shadow transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Zoom out map"
                  onClick={() => mapInstanceRef.current?.zoomOut()}
                  className="w-11 h-11 rounded-full bg-[#0B0B0B]/85 text-[#F8F5EF] hover:bg-[#C5A46D] hover:text-[#0B0B0B] flex items-center justify-center shadow transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Dark Editorial Destination List & Selected Preview */}
          <div className="lg:col-span-4 bg-[#0B0B0B] text-[#F8F5EF] p-5 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/15">
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#C5A46D]">
                  Verified Locations
                </span>
                <span className="text-[11px] text-[#A6A6A6]">
                  {DESTINATIONS.length} Regions
                </span>
              </div>

              {/* Destination Selector List (also acts as accessible fallback) */}
              <div className="mt-3 flex flex-col divide-y divide-white/10">
                {DESTINATIONS.map((dest) => {
                  const active = dest.id === selected.id;
                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => selectDestination(dest)}
                      className={`py-3 px-2.5 flex items-center gap-3 text-left transition-colors min-h-[54px] cursor-pointer ${
                        active ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                      }`}
                    >
                      <div className="relative w-14 h-10 shrink-0 overflow-hidden bg-[#171717]">
                        <Image
                          src={dest.thumbnail}
                          alt={dest.couple}
                          fill
                          sizes="60px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs font-semibold uppercase tracking-[0.16em] truncate ${
                            active ? "text-[#C5A46D]" : "text-[#F8F5EF]"
                          }`}
                        >
                          {dest.city}
                        </p>
                        <p className="text-[11px] text-[#A6A6A6] truncate mt-0.5">
                          {dest.couple} • {dest.region}
                        </p>
                      </div>
                      <Heart
                        className={`w-3.5 h-3.5 shrink-0 ${
                          active
                            ? "text-[#C5A46D] fill-[#C5A46D]"
                            : "text-white/25"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Story Preview Card */}
            <div className="border border-white/15 bg-[#171717] p-4">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                <MapPin className="w-3 h-3" />
                <span>
                  {selected.city}, {selected.region}
                </span>
              </div>
              <h3 className="font-editorial text-2xl text-[#F8F5EF] mt-1">
                {selected.couple}
              </h3>
              <p className="mt-1.5 text-xs text-[#A6A6A6] leading-relaxed">
                {selected.note}
              </p>
              <Link
                href={`/stories/${selected.storySlug}`}
                className="editorial-link mt-4 text-xs uppercase tracking-[0.2em] text-[#C5A46D] min-h-[44px]"
              >
                <span>View Wedding Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

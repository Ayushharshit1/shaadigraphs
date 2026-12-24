import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { DriveCollectionsExplorer } from "@/components/photography/DriveCollectionsExplorer";

export const metadata: Metadata = {
  title: "Live Wedding Gallery",
  description:
    "Access live event galleries and select your favorite moments from Shaadigraphs celebrations.",
  robots: { index: false, follow: false },
};

export default function LiveGalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Live Event Stream"
        title="Live Wedding Gallery"
        description="Family and guests can explore published celebration vaults below or sign in via the VIP Guest Portal with your event date."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Live Gallery" },
        ]}
      />

      <section className="bg-[#FAFAFA] text-[#191919] py-8 border-b border-black/10">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#404040]">
            <Camera className="w-4 h-4 text-[#CA3931]" />
            <span>
              Looking for a private couple or guest gallery with album
              selection?
            </span>
          </div>
          <Link
            href="/portal"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#CA3931] hover:bg-[#B22E27] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Open VIP Guest Portal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      <DriveCollectionsExplorer />
    </>
  );
}

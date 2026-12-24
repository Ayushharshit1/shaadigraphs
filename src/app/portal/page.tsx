import { Suspense } from "react";
import type { Metadata } from "next";
import { VipClientPortal } from "@/components/portal/VipClientPortal";

export const metadata: Metadata = {
  title: "VIP Client & Guest Portal",
  description:
    "Private Shaadigraphs couple album selection, onboarding, and family guest gallery gateway.",
  robots: { index: false, follow: false },
};

export default function PortalPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 bg-[#0B0B0B] text-[#A6A6A6] flex items-center justify-center py-36 text-sm">
          Initializing VIP Client Portal…
        </div>
      }
    >
      <VipClientPortal />
    </Suspense>
  );
}

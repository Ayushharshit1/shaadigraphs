"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { StudioSidebar } from "@/components/layout/StudioSidebar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export function StudioShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isImmersiveStory = pathname === "/about";

  if (isImmersiveStory) {
    return (
      <main id="main-content" className="min-h-[100dvh] flex-1 flex flex-col">
        {children}
      </main>
    );
  }

  return (
    <>
      <StudioSidebar />
      <SiteHeader />
      <div className="lg:pl-[178px] xl:pl-[186px] lg:pt-[18px] lg:pr-[18px] lg:pb-[18px] pt-[62px] sm:pt-[68px] bg-black min-h-[100svh] flex-1 flex flex-col">
        <div className="studio-canvas flex-1 flex flex-col bg-[#FAFAFA] text-[#191919] rounded-t-[18px] sm:rounded-t-[20px] lg:rounded-[20px] overflow-x-clip">
          <main id="main-content" className="flex-1 flex flex-col">
            {children}
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}

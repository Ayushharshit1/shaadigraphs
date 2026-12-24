import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG, TEAM_MEMBERS } from "@/data/shaadigraphs";
import { PageHero } from "@/components/layout/PageHero";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet Anand and the Shaadigraphs creative collective—senior candid photographers, 4K cinematographers, aerial drone pilots, and editorial colorists.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        theme="ivory"
        eyebrow="The Creative Collective"
        title="Artists Behind The Lens"
        description={`Led by Creative Director ${SITE_CONFIG.creativeDirector}, our crew blends seamlessly into family celebrations across Darbhanga, Patna, and Pan-India.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Team" }]}
      />

      <section className="bg-[#F8F5EF] text-[#141311] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-[#141311]/12">
            <div className="lg:col-span-5 relative aspect-[3/4] overflow-hidden bg-[#171717]">
              <Image
                src="/images/drive/1qbC3fhoMglpd7q533wFurkITThm28hSP.jpg"
                alt="Editorial bridal lighting crafted by the Shaadigraphs team"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1440px) 540px, (min-width: 1024px) 38vw, 92vw"
                className="object-cover object-[50%_25%]"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8F7040]">
                Quiet Presence, Cinema Precision
              </p>
              <h2 className="display-sub text-[#141311] font-light">
                We don&apos;t direct your wedding like a film set—we listen to
                how it unfolds.
              </h2>
              <p className="text-sm sm:text-base text-[#5C574F] leading-relaxed">
                Families invite us into their most sacred and emotional spaces.
                That is why our photographers, filmmakers, drone pilot, and
                post-production editors operate as one calm, respectful unit—never
                blocking rituals or forcing artificial poses.
              </p>
              <Link
                href="/enquire"
                className="editorial-link text-xs font-semibold uppercase tracking-[0.22em] text-[#141311] min-h-[44px]"
              >
                <span>Check Crew Availability</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={member.id}
                className="border border-[#141311]/12 bg-[#EFEAE0] p-7 sm:p-9"
              >
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#8F7040] font-semibold">
                  0{idx + 1} • {member.role}
                </span>
                <h3 className="font-editorial text-3xl text-[#141311] mt-2">
                  {member.name}
                </h3>
                <p className="text-xs uppercase tracking-[0.18em] text-[#5C574F] mt-1">
                  {member.specialty}
                </p>
                <p className="mt-4 text-sm text-[#5C574F] leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}

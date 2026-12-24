import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: "Book Your Wedding",
  description:
    "Check live wedding date availability and submit a bespoke wedding photography and filmmaking enquiry with Shaadigraphs.",
  alternates: { canonical: "/enquire" },
};

async function EnquireContent({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string; service?: string }>;
}) {
  const params = await searchParams;
  return (
    <EnquirySection
      preselectedCollection={params.collection}
      preselectedService={params.service}
    />
  );
}

export default function EnquirePage({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string; service?: string }>;
}) {
  return (
    <>
      <PageHero
        theme="ivory"
        eyebrow="2026–2027 Booking Desk"
        title="Book Your Wedding"
        description="Check live date availability below and share your celebration details. We accept only 25 commissions per year."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Book Your Wedding" },
        ]}
      />
      <Suspense
        fallback={
          <div className="bg-[#0B0B0B] py-24 text-center text-sm text-[#A6A6A6]">
            Loading availability calendar &amp; enquiry form…
          </div>
        }
      >
        <EnquireContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}

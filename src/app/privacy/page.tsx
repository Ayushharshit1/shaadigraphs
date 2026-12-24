import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SITE_CONFIG } from "@/data/shaadigraphs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Shaadigraphs handles wedding enquiry details, VIP Client Portal data, and media privacy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        theme="ivory"
        eyebrow="Trust & Discretion"
        title="Privacy Policy"
        description="Your celebrations, contact details, and private client galleries are treated with complete discretion."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-[#F8F5EF] text-[#141311] py-16 sm:py-24">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-8 text-sm sm:text-base text-[#5C574F] leading-relaxed">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#141311] mb-2">
              1. Enquiry &amp; Booking Information
            </h2>
            <p>
              When you submit a wedding enquiry through our website, we collect
              your name, partner&apos;s name (if shared), email address, phone
              number, wedding dates, venue location, and service preferences
              solely to check availability and prepare a customized wedding
              proposal. We never sell or share your personal details with third-party
              marketers.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#141311] mb-2">
              2. VIP Client &amp; Guest Portal
            </h2>
            <p>
              Couples and verified family guests access private galleries using
              registered event credentials. Album selections and photo notes
              saved in your browser or synced with our studio Google Apps Script
              vault are used strictly for album curation and delivery.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#141311] mb-2">
              3. Embedded Media &amp; Maps
            </h2>
            <p>
              Wedding films are streamed on demand via privacy-enhanced YouTube
              embeds only when you choose to play a film. Interactive destination
              maps load cartography tiles only when scrolled near the viewport.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#141311] mb-2">
              4. Contact Regarding Your Data
            </h2>
            <p>
              To update or request deletion of your enquiry or gallery records,
              contact Shaadigraphs directly at{" "}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="text-[#141311] underline underline-offset-4"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

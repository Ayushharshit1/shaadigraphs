import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  Alex_Brush,
  Laila,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { StudioSidebar } from "@/components/layout/StudioSidebar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CinematicPreloader } from "@/components/layout/CinematicPreloader";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-alex-brush",
  display: "swap",
});

const laila = Laila({
  subsets: ["devanagari", "latin"],
  weight: ["500", "600"],
  variable: "--font-laila",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shaadigraphs.in"),
  title: {
    default:
      "SHAADIGRAPHS | Luxury Wedding Photography & Cinematic Wedding Films",
    template: "%s | SHAADIGRAPHS",
  },
  description:
    "Luxury wedding photography and 4K cinematic wedding films framing genuine emotions across Darbhanga, Patna, Mithila, and Pan-India destinations since 2018.",
  keywords: [
    "Luxury Wedding Photography",
    "Cinematic Wedding Films",
    "Wedding Photographer in India",
    "Wedding Photographer in Bihar",
    "Darbhanga Wedding Photographer",
    "Patna Wedding Cinematography",
    "Destination Wedding Photography",
    "Candid Wedding Photography",
    "Pre-Wedding Photography",
    "Shaadigraphs",
  ],
  authors: [{ name: "Shaadigraphs" }],
  creator: "Shaadigraphs",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/chhotkadil.png",
    apple: "/images/chhotkadil.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://shaadigraphs.in/",
    siteName: "SHAADIGRAPHS",
    title:
      "SHAADIGRAPHS | Luxury Wedding Photography & Cinematic Wedding Films",
    description:
      "Wedding photography and films that bring you back to the way it felt. Framing legacies across Darbhanga, Patna & Pan-India since 2018.",
    images: [
      {
        url: "/images/drive/1qbC3fhoMglpd7q533wFurkITThm28hSP.jpg",
        width: 1200,
        height: 1600,
        alt: "Shaadigraphs Luxury Bridal Portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "SHAADIGRAPHS | Luxury Wedding Photography & Cinematic Wedding Films",
    description:
      "Wedding photography and films that bring you back to the way it felt. Darbhanga • Patna • Pan-India.",
    images: ["/images/drive/1qbC3fhoMglpd7q533wFurkITThm28hSP.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${alexBrush.variable} ${laila.variable} antialiased`}
    >
      <body className="min-h-[100svh] flex flex-col bg-black text-[#191919] font-ui selection:bg-[#CA3931]/20 selection:text-[#191919]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#CA3931] focus:text-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-widest focus:uppercase focus:rounded-full"
        >
          Skip to content
        </a>
        <CinematicPreloader />
        <SmoothScrollProvider>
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
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Story } from "./Story";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Meet Anand Soni and discover how Shaadigraphs photographs and films weddings in Darbhanga, Patna, and across Mithila since 2018.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <Story />;
}

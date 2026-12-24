import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Wedding Photography",
  "Cinematic Wedding Films",
  "Candid Photography",
  "Pre-Wedding Shoot",
  "Traditional Rituals Coverage",
  "Aerial Drone Cinematography",
  "Heirloom Wedding Albums",
] as const;

export const BUDGET_OPTIONS = [
  "Under ₹1,00,000",
  "₹1,00,000 – ₹2,00,000",
  "₹2,00,000 – ₹3,50,000",
  "₹3,50,000+",
  "Prefer to discuss",
] as const;

export const REFERRAL_OPTIONS = [
  "Instagram (@shaadigraphs)",
  "YouTube (@Shaadigraphs)",
  "Google Search",
  "Friend / Family Referral",
  "Wedding Venue / Planner",
  "Other",
] as const;

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name is too long."),
  partnerName: z.string().trim().max(100).optional().or(z.literal("")),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120),
  countryCode: z
    .string()
    .trim()
    .regex(/^\+\d{1,4}$/, "Enter a valid country code (e.g. +91)."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9\s-]{7,15}$/, "Please enter a valid phone number."),
  whatsappNumber: z
    .string()
    .trim()
    .max(20)
    .optional()
    .or(z.literal("")),
  weddingDate: z
    .string()
    .trim()
    .min(4, "Please choose or enter your tentative wedding date."),
  weddingLocation: z
    .string()
    .trim()
    .min(2, "Please enter your wedding city or venue.")
    .max(140),
  eventsCount: z.string().trim().max(30).optional().or(z.literal("")),
  services: z
    .array(z.string())
    .min(1, "Please select at least one service you are looking for."),
  estimatedBudget: z.string().trim().max(60).optional().or(z.literal("")),
  referralSource: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().max(1500).optional().or(z.literal("")),
  privacyConsent: z.literal(true, {
    error: "Please accept the privacy policy so we may contact you.",
  }),
  // Honeypot anti-spam field (must remain empty)
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

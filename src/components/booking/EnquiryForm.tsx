"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import {
  BUDGET_OPTIONS,
  REFERRAL_OPTIONS,
  SERVICE_OPTIONS,
  enquirySchema,
  type EnquiryFormValues,
} from "@/lib/enquiry-schema";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/shaadigraphs";

interface EnquiryFormProps {
  selectedDateFromCalendar?: string;
  preselectedCollection?: string;
  preselectedService?: string;
}

export function EnquiryForm({
  selectedDateFromCalendar,
  preselectedCollection,
  preselectedService,
}: EnquiryFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    message: string;
    configuredTransport: boolean;
    values: EnquiryFormValues;
  } | null>(null);

  const defaultServices = preselectedService
    ? [preselectedService]
    : ["Wedding Photography", "Cinematic Wedding Films"];

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      partnerName: "",
      email: "",
      countryCode: "+91",
      phone: "",
      whatsappNumber: "",
      weddingDate: selectedDateFromCalendar || "",
      weddingLocation: "",
      eventsCount: "",
      services: defaultServices,
      estimatedBudget: "",
      referralSource: "",
      message: preselectedCollection
        ? `Interested in ${preselectedCollection}.`
        : "",
      privacyConsent: undefined as unknown as true,
      website: "",
    },
  });

  useEffect(() => {
    if (selectedDateFromCalendar) {
      setValue("weddingDate", selectedDateFromCalendar, {
        shouldValidate: true,
      });
    }
  }, [selectedDateFromCalendar, setValue]);

  const selectedServices =
    useWatch({ control, name: "services" }) || [];

  const toggleService = (srv: string) => {
    const next = selectedServices.includes(srv)
      ? selectedServices.filter((s) => s !== srv)
      : [...selectedServices, srv];
    setValue("services", next, { shouldValidate: true });
  };

  const onSubmit = async (values: EnquiryFormValues) => {
    if (isSubmitting) return;
    setServerError(null);

    try {
      const res = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        message?: string;
        configuredTransport?: boolean;
      };

      if (!res.ok || !payload.ok) {
        setServerError(
          payload.error || "Unable to submit enquiry. Please check your entries."
        );
        return;
      }

      setSubmittedResult({
        referenceId: payload.referenceId || "SG-NEW",
        message:
          payload.message ||
          "Your wedding enquiry has been received by our studio.",
        configuredTransport: Boolean(payload.configuredTransport),
        values,
      });
    } catch {
      setServerError(
        "Network error while submitting your enquiry. Please try again or reach us via WhatsApp or Direct Dial."
      );
    }
  };

  if (submittedResult) {
    const v = submittedResult.values;
    const waText = [
      `Hi Anand / Shaadigraphs (${submittedResult.referenceId}),`,
      `Name: ${v.fullName}${v.partnerName ? ` & ${v.partnerName}` : ""}`,
      `Date: ${v.weddingDate}`,
      `Location: ${v.weddingLocation}`,
      `Services: ${v.services.join(", ")}`,
      v.estimatedBudget ? `Budget: ${v.estimatedBudget}` : "",
      v.message ? `Notes: ${v.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return (
      <div className="border border-[#C5A46D]/50 bg-[#171717] p-6 sm:p-10">
        <div className="flex items-center gap-3 text-[#C5A46D]">
          <CheckCircle2 className="w-6 h-6 shrink-0" />
          <span className="text-xs uppercase tracking-[0.26em] font-semibold">
            Enquiry Reference: {submittedResult.referenceId}
          </span>
        </div>

        <h3 className="font-editorial text-3xl sm:text-4xl text-[#F8F5EF] mt-4">
          {submittedResult.configuredTransport
            ? "We Have Received Your Story"
            : "Your Enquiry Is Ready To Dispatch"}
        </h3>

        <p className="mt-3 text-sm sm:text-base text-[#E8DFD2]/85 leading-relaxed">
          {submittedResult.message}
        </p>

        <div className="mt-6 p-4 border border-white/10 bg-[#0B0B0B]/60 text-xs sm:text-sm text-[#A6A6A6] space-y-1">
          <p>
            <strong className="text-[#F8F5EF]">Couple:</strong> {v.fullName}
            {v.partnerName ? ` & ${v.partnerName}` : ""}
          </p>
          <p>
            <strong className="text-[#F8F5EF]">Date &amp; Location:</strong>{" "}
            {v.weddingDate} • {v.weddingLocation}
          </p>
          <p>
            <strong className="text-[#F8F5EF]">Selected Services:</strong>{" "}
            {v.services.join(", ")}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 min-h-[48px] px-6 rounded-full bg-[#C5A46D] hover:bg-[#E8DFD2] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp Now</span>
          </a>

          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-white/25 hover:border-[#C5A46D] text-xs uppercase tracking-[0.2em] text-[#F8F5EF] hover:text-[#C5A46D] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmittedResult(null)}
            className="text-xs uppercase tracking-[0.2em] text-[#A6A6A6] hover:text-[#F8F5EF] underline underline-offset-4 cursor-pointer min-h-[44px]"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-white/15 bg-[#171717] p-6 sm:p-8 lg:p-10 space-y-6"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="sg-website-trap">Website</label>
        <input
          id="sg-website-trap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="p-4 border border-rose-500/40 bg-rose-500/10 text-rose-200 text-xs sm:text-sm flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Names */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#C5A46D] mb-2"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register("fullName")}
            className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] placeholder:text-[#A6A6A6]/60 outline-none transition-colors"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="partnerName"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#E8DFD2]/80 mb-2"
          >
            Partner&apos;s Name
          </label>
          <input
            id="partnerName"
            type="text"
            placeholder="Partner's name (optional)"
            {...register("partnerName")}
            className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] placeholder:text-[#A6A6A6]/60 outline-none transition-colors"
          />
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#C5A46D] mb-2"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register("email")}
            className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] placeholder:text-[#A6A6A6]/60 outline-none transition-colors"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#C5A46D] mb-2"
          >
            Phone Number *
          </label>
          <div className="flex gap-2">
            <input
              aria-label="Country code"
              type="text"
              {...register("countryCode")}
              className="w-20 h-12 px-3 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-center text-[#F8F5EF] outline-none"
            />
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="98765 43210"
              {...register("phone")}
              className="flex-1 h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] placeholder:text-[#A6A6A6]/60 outline-none transition-colors"
            />
          </div>
          {(errors.countryCode || errors.phone) && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.countryCode?.message || errors.phone?.message}
            </p>
          )}
        </div>
      </div>

      {/* WhatsApp & Wedding Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="whatsappNumber"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#E8DFD2]/80 mb-2"
          >
            WhatsApp Number (If Different)
          </label>
          <input
            id="whatsappNumber"
            type="tel"
            placeholder="Optional WhatsApp number"
            {...register("whatsappNumber")}
            className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] placeholder:text-[#A6A6A6]/60 outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="weddingDate"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#C5A46D] mb-2"
          >
            Wedding Date(s) *
          </label>
          <input
            id="weddingDate"
            type="date"
            style={{ colorScheme: "dark" }}
            {...register("weddingDate")}
            className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] outline-none transition-colors"
          />
          {errors.weddingDate && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.weddingDate.message}
            </p>
          )}
        </div>
      </div>

      {/* Location & Number of Events */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="weddingLocation"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#C5A46D] mb-2"
          >
            Wedding Location *
          </label>
          <input
            id="weddingLocation"
            type="text"
            placeholder="e.g. Darbhanga, Patna, Udaipur"
            {...register("weddingLocation")}
            className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] placeholder:text-[#A6A6A6]/60 outline-none transition-colors"
          />
          {errors.weddingLocation && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.weddingLocation.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="eventsCount"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#E8DFD2]/80 mb-2"
          >
            Number of Events
          </label>
          <input
            id="eventsCount"
            type="text"
            placeholder="e.g. 3 Events (Haldi, Mehendi, Wedding)"
            {...register("eventsCount")}
            className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] placeholder:text-[#A6A6A6]/60 outline-none transition-colors"
          />
        </div>
      </div>

      {/* Required Services */}
      <div>
        <span className="block text-[11px] uppercase tracking-[0.2em] text-[#C5A46D] mb-3">
          Required Services *
        </span>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((srv) => {
            const checked = selectedServices.includes(srv);
            return (
              <button
                key={srv}
                type="button"
                onClick={() => toggleService(srv)}
                aria-pressed={checked}
                className={`min-h-[40px] px-4 rounded-full text-xs transition-colors border cursor-pointer ${
                  checked
                    ? "bg-[#C5A46D] border-[#C5A46D] text-[#0B0B0B] font-semibold"
                    : "bg-[#0B0B0B] border-white/15 text-[#E8DFD2]/80 hover:border-[#C5A46D]/60"
                }`}
              >
                {srv}
              </button>
            );
          })}
        </div>
        {errors.services && (
          <p className="mt-1.5 text-xs text-rose-400">
            {errors.services.message}
          </p>
        )}
      </div>

      {/* Budget & Referral */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="estimatedBudget"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#E8DFD2]/80 mb-2"
          >
            Estimated Budget (Optional)
          </label>
          <select
            id="estimatedBudget"
            {...register("estimatedBudget")}
            className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] outline-none"
          >
            <option value="">Select range (optional)</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="referralSource"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#E8DFD2]/80 mb-2"
          >
            How Did You Hear About Us?
          </label>
          <select
            id="referralSource"
            {...register("referralSource")}
            className="w-full h-12 px-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] outline-none"
          >
            <option value="">Select source (optional)</option>
            {REFERRAL_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-[11px] uppercase tracking-[0.2em] text-[#E8DFD2]/80 mb-2"
        >
          Tell Us About Your Celebration
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Share your venue, rituals, story, or any questions..."
          {...register("message")}
          className="w-full p-4 bg-[#0B0B0B] border border-white/15 focus:border-[#C5A46D] text-sm text-[#F8F5EF] placeholder:text-[#A6A6A6]/60 outline-none transition-colors resize-y"
        />
      </div>

      {/* Privacy Consent */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-[#A6A6A6]">
          <input
            type="checkbox"
            {...register("privacyConsent")}
            className="mt-0.5 w-4 h-4 accent-[#C5A46D] cursor-pointer"
          />
          <span>
            I consent to Shaadigraphs storing and using these details solely to
            respond to my wedding enquiry in accordance with the{" "}
            <Link
              href="/privacy"
              className="text-[#C5A46D] underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="mt-1.5 text-xs text-rose-400">
            {errors.privacyConsent.message}
          </p>
        )}
      </div>

      {/* Submit Actions */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-8 rounded-full bg-[#C5A46D] hover:bg-[#E8DFD2] disabled:opacity-60 text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Enquiry…</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>Submit Wedding Enquiry</span>
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(
            "Hi Anand, we are checking availability for our upcoming wedding dates."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-full border border-white/20 hover:border-[#C5A46D] text-xs uppercase tracking-[0.18em] text-[#E8DFD2] hover:text-[#C5A46D] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Direct</span>
        </a>
      </div>
    </form>
  );
}

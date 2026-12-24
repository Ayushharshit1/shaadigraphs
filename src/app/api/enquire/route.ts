import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry-schema";

const rateLimitStore = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const now = Date.now();

    // Rate limit check
    const history = (rateLimitStore.get(ip) || []).filter(
      (ts) => now - ts < RATE_WINDOW_MS
    );
    if (history.length >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiry requests from your network. Please wait a few minutes or message us directly on WhatsApp.",
        },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot triggered — silently reject spam without confirming
    if (data.website && data.website.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Unable to process submission." },
        { status: 400 }
      );
    }

    // Duplicate submission protection
    const fingerprint = `${data.email.toLowerCase()}::${data.weddingDate}`;
    const lastSubmitted = recentFingerprints.get(fingerprint);
    if (lastSubmitted && now - lastSubmitted < DUPLICATE_WINDOW_MS) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We already received this enquiry moments ago. Please check your confirmation or contact us on WhatsApp to add details.",
        },
        { status: 409 }
      );
    }

    history.push(now);
    rateLimitStore.set(ip, history);
    recentFingerprints.set(fingerprint, now);

    const referenceId = `SG-${now.toString(36).toUpperCase().slice(-6)}`;

    let emailDelivered = false;
    let supabaseSaved = false;

    // Optional Supabase persistence if environment variables are configured
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && supabaseKey) {
      const sbRes = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          reference_id: referenceId,
          full_name: data.fullName,
          partner_name: data.partnerName || null,
          email: data.email,
          phone: `${data.countryCode} ${data.phone}`,
          whatsapp_number: data.whatsappNumber || null,
          wedding_date: data.weddingDate,
          wedding_location: data.weddingLocation,
          events_count: data.eventsCount || null,
          services: data.services,
          estimated_budget: data.estimatedBudget || null,
          referral_source: data.referralSource || null,
          message: data.message || null,
        }),
      }).catch(() => null);

      if (sbRes?.ok) {
        supabaseSaved = true;
      }
    }

    // Optional Resend email dispatch if configured
    const resendKey = process.env.RESEND_API_KEY;
    const studioEmail = process.env.STUDIO_NOTIFICATION_EMAIL;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Shaadigraphs <onboarding@resend.dev>";

    if (resendKey && studioEmail) {
      const summaryLines = [
        `Reference: ${referenceId}`,
        `Name: ${data.fullName}${data.partnerName ? ` & ${data.partnerName}` : ""}`,
        `Email: ${data.email}`,
        `Phone: ${data.countryCode} ${data.phone}`,
        data.whatsappNumber ? `WhatsApp: ${data.whatsappNumber}` : null,
        `Wedding Date: ${data.weddingDate}`,
        `Location: ${data.weddingLocation}`,
        data.eventsCount ? `Events: ${data.eventsCount}` : null,
        `Services: ${data.services.join(", ")}`,
        data.estimatedBudget ? `Budget: ${data.estimatedBudget}` : null,
        data.referralSource ? `Heard via: ${data.referralSource}` : null,
        data.message ? `Message: ${data.message}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const studioMailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [studioEmail],
          reply_to: data.email,
          subject: `New Wedding Enquiry (${referenceId}): ${data.fullName} — ${data.weddingDate}`,
          text: summaryLines,
        }),
      }).catch(() => null);

      if (studioMailRes?.ok) {
        emailDelivered = true;

        // Customer confirmation email
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendKey}`,
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [data.email],
            subject: `We received your wedding enquiry (${referenceId}) | SHAADIGRAPHS`,
            text: `Dear ${data.fullName},\n\nThank you for reaching out to Shaadigraphs regarding your celebration on ${data.weddingDate} in ${data.weddingLocation}.\n\nYour reference ID is ${referenceId}. Anand and our team are reviewing calendar availability and will respond shortly.\n\nWarm regards,\nSHAADIGRAPHS\n+91 85400 87250 | https://shaadigraphs.in`,
          }),
        }).catch(() => null);
      }
    }

    // If neither external store nor email transport is configured yet, be transparent!
    const configuredTransport = emailDelivered || supabaseSaved;

    return NextResponse.json({
      ok: true,
      referenceId,
      emailDelivered,
      supabaseSaved,
      configuredTransport,
      message: configuredTransport
        ? "Thank you! Your wedding enquiry has been received by the Shaadigraphs studio."
        : "Your details have been validated and prepared. Please click 'Send via WhatsApp' below so Anand receives your date request immediately while studio email credentials are finalized.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Something went wrong while processing your enquiry. Please try again or reach us directly via phone or WhatsApp.",
      },
      { status: 500 }
    );
  }
}

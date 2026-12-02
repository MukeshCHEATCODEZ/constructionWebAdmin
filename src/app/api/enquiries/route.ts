import crypto from "crypto";
import { NextResponse } from "next/server";
import { leadFormSchema, sanitizePlainText } from "@/lib/validators/lead";
import { checkRateLimit } from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { sendLeadNotificationEmail } from "@/lib/email";
import { createAdminSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function hashIp(ip: string): string {
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);

    const { allowed } = await checkRateLimit(ip, "enquiry");
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes or call us directly." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const parsed = leadFormSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Please check your form inputs.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    // Silent drop for honeypot bots
    if (parsed.data.honeypot && parsed.data.honeypot.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const turnstileOk = await verifyTurnstileToken(parsed.data.turnstileToken, ip);
    if (!turnstileOk) {
      return NextResponse.json(
        { error: "Spam verification failed. Please complete the challenge and try again." },
        { status: 400 }
      );
    }

    const cleanLead = {
      name: sanitizePlainText(parsed.data.name),
      phone: sanitizePlainText(parsed.data.phone),
      email: parsed.data.email ? sanitizePlainText(parsed.data.email) : null,
      service_type: sanitizePlainText(parsed.data.service_type),
      budget_range: sanitizePlainText(parsed.data.budget_range),
      message: sanitizePlainText(parsed.data.message),
      source_page: parsed.data.source_page ? sanitizePlainText(parsed.data.source_page) : "/",
      ip_hash: hashIp(ip),
    };

    if (isSupabaseServerConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createAdminSupabaseClient();
      const { error: insertError } = await supabase.from("leads").insert(cleanLead);
      if (insertError) {
        return NextResponse.json(
          { error: "Could not save your enquiry right now. Please call us directly." },
          { status: 500 }
        );
      }

      await supabase.from("analytics_events").insert({
        event_type: "form_submit",
        page_path: cleanLead.source_page,
      });
    }

    try {
      await sendLeadNotificationEmail(cleanLead);
    } catch {
      // Email failure should not fail the saved lead response
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your enquiry. Please call us directly." },
      { status: 500 }
    );
  }
}

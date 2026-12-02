import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { createAdminSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

const analyticsSchema = z.object({
  event_type: z.enum(["call_click", "whatsapp_click", "form_submit"]),
  page_path: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const { allowed } = await checkRateLimit(ip, "analytics");
    if (!allowed) {
      return NextResponse.json({ ok: false }, { status: 429 });
    }

    const body = await request.json().catch(() => null);
    const parsed = analyticsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    if (isSupabaseServerConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createAdminSupabaseClient();
      await supabase.from("analytics_events").insert({
        event_type: parsed.data.event_type,
        page_path: parsed.data.page_path || "/",
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

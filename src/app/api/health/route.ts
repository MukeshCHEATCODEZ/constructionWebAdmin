import { NextResponse } from "next/server";
import { createAdminSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const timestamp = new Date().toISOString();

  if (!isSupabaseServerConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({
      ok: true,
      supabase: "not_configured",
      timestamp,
    });
  }

  try {
    const supabase = createAdminSupabaseClient();
    const { error } = await supabase.from("site_settings").select("id").limit(1);

    if (error) {
      return NextResponse.json(
        { ok: false, supabase: "error", timestamp },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      supabase: "connected",
      timestamp,
    });
  } catch {
    return NextResponse.json(
      { ok: false, supabase: "error", timestamp },
      { status: 500 }
    );
  }
}

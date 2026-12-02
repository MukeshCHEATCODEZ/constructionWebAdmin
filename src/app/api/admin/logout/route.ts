import { NextResponse } from "next/server";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { DEMO_SESSION_COOKIE } from "@/lib/supabase/auth";

export async function POST() {
  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.signOut();
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(DEMO_SESSION_COOKIE);
  return res;
}

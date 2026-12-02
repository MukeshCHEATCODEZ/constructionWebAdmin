import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { DEMO_SESSION_COOKIE, isEmailWhitelisted, isLocalDemoMode } from "@/lib/supabase/auth";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(5, "Password must be at least 5 characters."),
});

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const { allowed } = await checkRateLimit(ip, "login");
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please wait 15 minutes." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid email or password format." }, { status: 400 });
    }

    if (!isEmailWhitelisted(parsed.data.email)) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    // Local development preview mode when Supabase is not yet connected
    if (isLocalDemoMode()) {
      const res = NextResponse.json({ ok: true, demo: true });
      res.cookies.set(DEMO_SESSION_COOKIE, parsed.data.email.trim().toLowerCase(), {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 8,
      });
      return res;
    }

    if (!isSupabaseServerConfigured()) {
      return NextResponse.json(
        { error: "Supabase Auth is not configured in environment variables." },
        { status: 500 }
      );
    }

    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error || !data.user || !isEmailWhitelisted(data.user.email)) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}

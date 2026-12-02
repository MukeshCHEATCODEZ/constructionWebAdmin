import { cookies } from "next/headers";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "./server";

export const DEMO_SESSION_COOKIE = "admin_demo_session";

export function isLocalDemoMode(): boolean {
  return process.env.NODE_ENV === "development" && !isSupabaseServerConfigured();
}

export function getWhitelistedAdminEmails(): string[] {
  const raw = process.env.ADMIN_EMAILS || "";
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isEmailWhitelisted(email: string | null | undefined): boolean {
  if (!email) return false;
  const whitelist = getWhitelistedAdminEmails();
  if (whitelist.length === 0) return false;
  return whitelist.includes(email.trim().toLowerCase());
}

/**
 * Server-side admin guard for API routes, Server Actions, and Admin Server Components.
 * Verifies both an active Supabase session and the ADMIN_EMAILS whitelist.
 * In local development without Supabase configured, checks the local-only demo session cookie.
 */
export async function requireAdminUser() {
  if (isLocalDemoMode()) {
    const cookieStore = await cookies();
    const demoEmail = cookieStore.get(DEMO_SESSION_COOKIE)?.value;
    if (demoEmail && isEmailWhitelisted(demoEmail)) {
      return { id: "demo-admin", email: demoEmail };
    }
    return null;
  }

  if (!isSupabaseServerConfigured()) {
    return null;
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !isEmailWhitelisted(user.email)) {
    return null;
  }

  return user;
}

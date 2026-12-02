import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

function isWhitelisted(email: string | undefined): boolean {
  if (!email) return false;
  const raw = process.env.ADMIN_EMAILS || "";
  const list = raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email.trim().toLowerCase());
}

function getHostname(request: NextRequest): string {
  const host = request.headers.get("host") || "";
  return host.split(":")[0].toLowerCase();
}

function isAdminSubdomainHost(hostname: string): boolean {
  const configuredHost = process.env.NEXT_PUBLIC_ADMIN_HOST?.toLowerCase();
  if (configuredHost && hostname === configuredHost) {
    return true;
  }
  return hostname.startsWith("admin.");
}

async function getAuthenticatedAdmin(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    if (process.env.NODE_ENV === "development") {
      const demoEmail = request.cookies.get("admin_demo_session")?.value;
      if (demoEmail && isWhitelisted(demoEmail)) {
        return { user: { id: "demo-admin", email: demoEmail }, response: NextResponse.next() };
      }
    }
    return { user: null, response: NextResponse.next() };
  }

  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isWhitelisted(user.email)) {
    return { user: null, response };
  }

  return { user, response };
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Never intercept Next.js internals or API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  const hostname = getHostname(request);
  const onAdminSubdomain = isAdminSubdomainHost(hostname);

  // 1. Handle requests on the dedicated admin subdomain (e.g. admin.yourdomain.com)
  if (onAdminSubdomain) {
    const isLoginPath = pathname === "/login" || pathname === "/admin/login";

    if (isLoginPath) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.rewrite(url);
    }

    const { user, response } = await getAuthenticatedAdmin(request);
    if (!user) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      return NextResponse.redirect(loginUrl);
    }

    // Map clean subdomain paths (/, /leads, /projects, /content) to /admin/*
    const mappedPath = pathname.startsWith("/admin")
      ? pathname
      : pathname === "/"
        ? "/admin"
        : `/admin${pathname}`;

    if (mappedPath !== pathname) {
      const url = request.nextUrl.clone();
      url.pathname = mappedPath;
      return NextResponse.rewrite(url, { headers: response.headers });
    }

    return response;
  }

  // 2. Public domain: optionally block /admin when ENFORCE_ADMIN_SUBDOMAIN=true
  if (pathname.startsWith("/admin")) {
    if (process.env.ENFORCE_ADMIN_SUBDOMAIN === "true") {
      const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL;
      if (adminUrl) {
        return NextResponse.redirect(new URL(pathname === "/admin" ? "/" : pathname, adminUrl));
      }
      return NextResponse.rewrite(new URL("/not-found", request.url));
    }

    if (pathname === "/admin/login") {
      return NextResponse.next();
    }

    const { user, response } = await getAuthenticatedAdmin(request);
    if (!user) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

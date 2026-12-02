# Security Architecture & OWASP Controls

This application follows OWASP Top 10 best practices across transport, authentication, authorization, input validation, and third-party integrations.

## 1. Security Headers (`next.config.ts`)
- **Content-Security-Policy (CSP)**: Restricts script, style, image, font, connect, and frame sources to `self` and explicitly required third parties (Supabase, Cloudinary, Cloudflare Turnstile, Google Maps, optional GA4). `object-src 'none'`, `frame-ancestors 'none'`.
- **X-Frame-Options**: `DENY` (clickjacking protection).
- **X-Content-Type-Options**: `nosniff`.
- **Referrer-Policy**: `strict-origin-when-cross-origin`.
- **Permissions-Policy**: Disables camera and microphone; restricts geolocation to `self`.
- **Strict-Transport-Security (HSTS)**: `max-age=63072000; includeSubDomains; preload`.

## 2. Authentication & Access Control
- **No Public Sign-Up**: Admin access is restricted to accounts created in Supabase Auth AND listed in both the `ADMIN_EMAILS` environment variable and `public.admin_users`.
- **Defense in Depth**:
  - `src/middleware.ts` blocks unauthenticated requests to `/admin/*` (except `/admin/login`).
  - `requireAdminUser()` verifies the session and email whitelist on the server in `src/app/admin/(protected)/layout.tsx`, all Server Actions (`src/app/admin/actions.ts`), and all admin API routes (`/api/cloudinary/sign`, `/api/cloudinary/delete`).
- **Session Cookies**: Managed server-side via `@supabase/ssr` with `httpOnly`, `SameSite` cookie attributes.

## 3. Database & Row Level Security (`supabase/schema.sql`)
- RLS is enabled on **all** tables.
- Anonymous/public users can only `SELECT` rows where `published = true`.
- `leads` and `analytics_events` have no public `SELECT` or `INSERT` policies; writes happen strictly server-side using `SUPABASE_SERVICE_ROLE_KEY` after validation, rate limiting, and Turnstile checks.
- All queries use parameterized Supabase client methods (no raw SQL string interpolation).

## 4. Input Validation, Sanitization & Anti-Abuse
- **Zod** validates all enquiry payloads, login credentials, Cloudinary sign/delete requests, and admin CRUD mutations on both client and server.
- Plain-text sanitization (`sanitizePlainText`) and HTML escaping (`escapeHtml` in `src/lib/email.ts`) prevent XSS in stored content and notification emails.
- **Rate Limiting** (`src/lib/rate-limit.ts`): Upstash Redis sliding-window rate limits (with in-memory fallback) protect `/api/enquiries`, `/api/admin/login`, and `/api/analytics`.
- **Spam Protection**: Honeypot field + Cloudflare Turnstile server-side verification (`src/lib/turnstile.ts`).

## 5. Secret Management & Error Handling
- `SUPABASE_SERVICE_ROLE_KEY`, `CLOUDINARY_API_SECRET`, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, and `UPSTASH_REDIS_REST_TOKEN` are strictly server-side and never prefixed with `NEXT_PUBLIC_`.
- Cloudinary uploads use server-signed signatures (`/api/cloudinary/sign`) with strict MIME type (`image/jpeg`, `image/png`, `image/webp`) and size (`<= 10 MB`) checks.
- API routes return generic error messages and never leak stack traces or internal database errors.

# Construction Company Website & Lead-Gen Platform

A production-ready, scroll-driven construction company website built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Lenis**, **Supabase**, **Cloudinary**, **Upstash Redis**, **Cloudflare Turnstile**, and **Resend**.

---

## 1. Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** The site renders immediately with realistic seed data even before connecting Supabase or Cloudinary. Edit all company details, phone numbers, services, and service areas in **`src/config/site.ts`**.

---

## 2. Environment Variables (`.env.example`)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g. `https://yourdomain.com`) |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name for `f_auto, q_auto` image delivery |
| `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Server-only keys for signed uploads & deletions |
| `CLOUDINARY_UPLOAD_FOLDER` | Target folder in Cloudinary (default: `construction-portfolio`) |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project URL & public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key for `/api/enquiries` and admin operations |
| `ADMIN_EMAILS` | Comma-separated whitelisted admin login emails |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile spam protection |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis sliding-window rate limiting |
| `RESEND_API_KEY` / `RESEND_FROM_EMAIL` / `LEAD_NOTIFICATION_EMAIL` | Instant email alerts on new quote enquiries |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional Google Analytics 4 measurement ID |

---

## 3. Step-by-Step Deployment Guide (Free Tiers)

### Step 1: Supabase Database & Auth
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql), then run [`supabase/seed.sql`](supabase/seed.sql) (update `'owner@example.com'` first).
3. Go to **Authentication → Providers → Email** and disable public sign-ups ("Confirm email" enabled, "Allow new users to sign up" disabled).
4. Create your first admin user under **Authentication → Users → Add User**.
5. Add that email to `ADMIN_EMAILS` in your environment variables.

### Step 2: Cloudinary Media
1. Create a free account at [cloudinary.com](https://cloudinary.com).
2. Copy your **Cloud Name**, **API Key**, and **API Secret** from the Dashboard into `.env.local` / hosting env vars.
3. No unsigned upload preset is needed — uploads are signed server-side via `/api/cloudinary/sign`.

### Step 3: Turnstile, Upstash & Resend
1. **Cloudflare Turnstile**: Create a free widget in Cloudflare Dashboard → Turnstile; copy Site Key and Secret Key.
2. **Upstash Redis**: Create a free Redis database at [upstash.com](https://upstash.com); copy REST URL and Token.
3. **Resend**: Create a free API key at [resend.com](https://resend.com) and verify your sending domain.

### Step 4: Deploy & Keep-Alive
1. Push this repository to GitHub.
2. Import into **Vercel** (or **Cloudflare Pages** / **Netlify**), add all environment variables, and deploy.
3. Add your custom domain in your host's domain settings and update `NEXT_PUBLIC_SITE_URL`.
4. **Supabase Keep-Alive**:
   - `vercel.json` pings `/api/health` every 3 days on Vercel.
   - `.github/workflows/keep-alive.yml` provides a host-agnostic GitHub Actions cron (set `SITE_HEALTH_URL` secret to `https://yourdomain.com/api/health`).

> **Commercial Hosting Note:** Vercel's Hobby plan is strictly for non-commercial/personal projects. For a live commercial construction business, deploy on **Vercel Pro** or migrate to **Cloudflare Pages** (using `@cloudflare/next-on-pages` / OpenNext) or **Netlify**. Because all APIs use standard Next.js App Router conventions, no application rewrite is required.

---

## 4. Admin Workflow: Adding Projects & Managing Leads

1. Visit `/admin/login` and sign in with your whitelisted admin email & password.
2. **Dashboard (`/admin`)**: View lead totals, unread count, click-to-call / WhatsApp click counts, and recent enquiries.
3. **Projects (`/admin/projects`)**: Click **Add Project**, enter title (slug auto-generates), category, location, and drag-and-drop a JPG/PNG/WebP cover photo (up to 10 MB) with required alt text. Toggle **Published** to make it live immediately.
4. **Leads Inbox (`/admin/leads`)**: Filter by status (`new`, `contacted`, `won`, `lost`), add internal notes, or click **Export CSV**.
5. **Content & Settings (`/admin/content`)**: Edit hero copy, phone/WhatsApp/address, testimonials, and FAQs.

---

## 5. Local SEO & Google Business Profile Checklist

- [ ] Verify your **Google Business Profile** at `business.google.com` using the exact NAP (Name, Address, Phone) configured in `src/config/site.ts`.
- [ ] Set primary category to **General Contractor** and add secondary categories (e.g., *Custom Home Builder*, *Remodeler*).
- [ ] Add all cities from `siteConfig.serviceAreas` to your Service Areas.
- [ ] Upload at least 10 real job-site and completed project photos.
- [ ] Submit `https://yourdomain.com/sitemap.xml` in **Google Search Console**.

import { createAdminSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { DEFAULT_SITE_SETTINGS, SEED_FAQS, SEED_TESTIMONIALS } from "@/lib/seed-data";
import { ContentManager } from "@/components/admin/ContentManager";
import type { FaqItem, SiteSettings, Testimonial } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  let testimonials: Testimonial[] = SEED_TESTIMONIALS;
  let faqs: FaqItem[] = SEED_FAQS;
  let settings: SiteSettings = DEFAULT_SITE_SETTINGS;

  if (isSupabaseServerConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const supabase = createAdminSupabaseClient();
    const [tRes, fRes, sRes] = await Promise.all([
      supabase.from("testimonials").select("*").order("display_order", { ascending: true }),
      supabase.from("faqs").select("*").order("display_order", { ascending: true }),
      supabase.from("site_settings").select("*").eq("id", "default").maybeSingle(),
    ]);
    testimonials = (tRes.data as Testimonial[]) || [];
    faqs = (fRes.data as FaqItem[]) || [];
    if (sRes.data) settings = sRes.data as SiteSettings;
  }

  return (
    <ContentManager
      initialTestimonials={testimonials}
      initialFaqs={faqs}
      initialSettings={settings}
    />
  );
}

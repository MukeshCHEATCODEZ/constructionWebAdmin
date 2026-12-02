import { unstable_cache } from "next/cache";
import { createAdminSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import {
  DEFAULT_SITE_SETTINGS,
  SEED_FAQS,
  SEED_PROJECTS,
  SEED_TESTIMONIALS,
} from "@/lib/seed-data";
import type { FaqItem, Project, SiteSettings, Testimonial } from "@/types";

export const getPublishedProjects = unstable_cache(
  async (): Promise<Project[]> => {
    if (!isSupabaseServerConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return SEED_PROJECTS;
    }

    try {
      const supabase = createAdminSupabaseClient();
      const { data, error } = await supabase
        .from("projects")
        .select("*, images:project_images(*)")
        .eq("published", true)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) {
        return SEED_PROJECTS;
      }

      return data as Project[];
    } catch {
      return SEED_PROJECTS;
    }
  },
  ["published-projects"],
  { revalidate: 60, tags: ["projects"] }
);

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getPublishedProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export const getPublishedTestimonials = unstable_cache(
  async (): Promise<Testimonial[]> => {
    if (!isSupabaseServerConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return SEED_TESTIMONIALS;
    }

    try {
      const supabase = createAdminSupabaseClient();
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .eq("published", true)
        .order("display_order", { ascending: true });

      if (error || !data || data.length === 0) {
        return SEED_TESTIMONIALS;
      }

      return data as Testimonial[];
    } catch {
      return SEED_TESTIMONIALS;
    }
  },
  ["published-testimonials"],
  { revalidate: 60, tags: ["testimonials"] }
);

export const getPublishedFaqs = unstable_cache(
  async (): Promise<FaqItem[]> => {
    if (!isSupabaseServerConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return SEED_FAQS;
    }

    try {
      const supabase = createAdminSupabaseClient();
      const { data, error } = await supabase
        .from("faqs")
        .select("*")
        .eq("published", true)
        .order("display_order", { ascending: true });

      if (error || !data || data.length === 0) {
        return SEED_FAQS;
      }

      return data as FaqItem[];
    } catch {
      return SEED_FAQS;
    }
  },
  ["published-faqs"],
  { revalidate: 60, tags: ["faqs"] }
);

export const getSiteSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    if (!isSupabaseServerConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return DEFAULT_SITE_SETTINGS;
    }

    try {
      const supabase = createAdminSupabaseClient();
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("id", "default")
        .maybeSingle();

      if (error || !data) {
        return DEFAULT_SITE_SETTINGS;
      }

      return data as SiteSettings;
    } catch {
      return DEFAULT_SITE_SETTINGS;
    }
  },
  ["site-settings"],
  { revalidate: 60, tags: ["site_settings"] }
);

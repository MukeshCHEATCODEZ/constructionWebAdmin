"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdminUser } from "@/lib/supabase/auth";
import { createAdminSupabaseClient } from "@/lib/supabase/server";

async function assertAdmin() {
  const user = await requireAdminUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

const leadUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "contacted", "won", "lost"]),
  notes: z.string().max(2000).optional().nullable(),
  is_read: z.boolean().optional(),
});

export async function updateLeadAction(input: z.infer<typeof leadUpdateSchema>) {
  await assertAdmin();
  const parsed = leadUpdateSchema.parse(input);
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase
    .from("leads")
    .update({
      status: parsed.status,
      notes: parsed.notes ?? null,
      is_read: parsed.is_read ?? true,
    })
    .eq("id", parsed.id);

  if (error) throw new Error("Failed to update lead.");
  revalidatePath("/admin");
  revalidatePath("/admin/leads");
}

export async function deleteLeadAction(id: string) {
  await assertAdmin();
  const validId = z.string().uuid().parse(id);
  const supabase = createAdminSupabaseClient();
  const { error } = await supabase.from("leads").delete().eq("id", validId);
  if (error) throw new Error("Failed to delete lead.");
  revalidatePath("/admin");
  revalidatePath("/admin/leads");
}

const projectSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().min(2).max(160),
  slug: z
    .string()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/),
  category: z.enum(["residential", "commercial", "renovation"]),
  location: z.string().min(2).max(160),
  completion_date: z.string().min(2).max(50),
  area_sqft: z.string().max(50).optional().nullable(),
  description: z.string().min(10).max(5000),
  cover_public_id: z.string().min(1),
  cover_width: z.number().int().positive().default(1200),
  cover_height: z.number().int().positive().default(800),
  cover_alt: z.string().min(2).max(250),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
  display_order: z.number().int().default(0),
});

export async function upsertProjectAction(input: z.infer<typeof projectSchema>) {
  await assertAdmin();
  const parsed = projectSchema.parse(input);
  const supabase = createAdminSupabaseClient();

  const payload = {
    title: parsed.title,
    slug: parsed.slug,
    category: parsed.category,
    location: parsed.location,
    completion_date: parsed.completion_date,
    area_sqft: parsed.area_sqft || null,
    description: parsed.description,
    cover_public_id: parsed.cover_public_id,
    cover_width: parsed.cover_width,
    cover_height: parsed.cover_height,
    cover_alt: parsed.cover_alt,
    featured: parsed.featured,
    published: parsed.published,
    display_order: parsed.display_order,
  };

  if (parsed.id) {
    const { error } = await supabase.from("projects").update(payload).eq("id", parsed.id);
    if (error) throw new Error("Failed to update project.");
  } else {
    const { error } = await supabase.from("projects").insert(payload);
    if (error) throw new Error("Failed to create project.");
  }

  revalidateTag("projects");
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
}

export async function deleteProjectAction(id: string) {
  await assertAdmin();
  const validId = z.string().uuid().parse(id);
  const supabase = createAdminSupabaseClient();
  const { error } = await supabase.from("projects").delete().eq("id", validId);
  if (error) throw new Error("Failed to delete project.");
  revalidateTag("projects");
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
}

const testimonialSchema = z.object({
  id: z.string().uuid().optional(),
  client_name: z.string().min(2).max(120),
  client_role: z.string().min(2).max(120),
  project_type: z.string().min(2).max(120),
  quote: z.string().min(10).max(1500),
  rating: z.number().int().min(1).max(5).default(5),
  published: z.boolean().default(true),
  display_order: z.number().int().default(0),
});

export async function upsertTestimonialAction(input: z.infer<typeof testimonialSchema>) {
  await assertAdmin();
  const parsed = testimonialSchema.parse(input);
  const supabase = createAdminSupabaseClient();
  const { id, ...rest } = parsed;

  if (id) {
    const { error } = await supabase.from("testimonials").update(rest).eq("id", id);
    if (error) throw new Error("Failed to update testimonial.");
  } else {
    const { error } = await supabase.from("testimonials").insert(rest);
    if (error) throw new Error("Failed to create testimonial.");
  }

  revalidateTag("testimonials");
  revalidatePath("/");
  revalidatePath("/admin/content");
}

export async function deleteTestimonialAction(id: string) {
  await assertAdmin();
  const validId = z.string().uuid().parse(id);
  const supabase = createAdminSupabaseClient();
  const { error } = await supabase.from("testimonials").delete().eq("id", validId);
  if (error) throw new Error("Failed to delete testimonial.");
  revalidateTag("testimonials");
  revalidatePath("/");
  revalidatePath("/admin/content");
}

const faqSchema = z.object({
  id: z.string().uuid().optional(),
  question: z.string().min(5).max(300),
  answer: z.string().min(10).max(2000),
  published: z.boolean().default(true),
  display_order: z.number().int().default(0),
});

export async function upsertFaqAction(input: z.infer<typeof faqSchema>) {
  await assertAdmin();
  const parsed = faqSchema.parse(input);
  const supabase = createAdminSupabaseClient();
  const { id, ...rest } = parsed;

  if (id) {
    const { error } = await supabase.from("faqs").update(rest).eq("id", id);
    if (error) throw new Error("Failed to update FAQ.");
  } else {
    const { error } = await supabase.from("faqs").insert(rest);
    if (error) throw new Error("Failed to create FAQ.");
  }

  revalidateTag("faqs");
  revalidatePath("/");
  revalidatePath("/admin/content");
}

export async function deleteFaqAction(id: string) {
  await assertAdmin();
  const validId = z.string().uuid().parse(id);
  const supabase = createAdminSupabaseClient();
  const { error } = await supabase.from("faqs").delete().eq("id", validId);
  if (error) throw new Error("Failed to delete FAQ.");
  revalidateTag("faqs");
  revalidatePath("/");
  revalidatePath("/admin/content");
}

const settingsSchema = z.object({
  hero_headline: z.string().min(5).max(200),
  hero_description: z.string().min(10).max(600),
  hero_image_public_id: z.string().max(300).optional().nullable(),
  contact_phone: z.string().min(5).max(40),
  contact_whatsapp: z.string().min(5).max(40),
  contact_email: z.string().email(),
  contact_address: z.string().min(5).max(250),
});

export async function updateSiteSettingsAction(input: z.infer<typeof settingsSchema>) {
  await assertAdmin();
  const parsed = settingsSchema.parse(input);
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase
    .from("site_settings")
    .upsert({ id: "default", ...parsed });

  if (error) throw new Error("Failed to save settings.");
  revalidateTag("site_settings");
  revalidatePath("/");
  revalidatePath("/admin/content");
}

export type ProjectCategory = "residential" | "commercial" | "renovation";

export interface ProjectImage {
  id: string;
  public_id: string;
  url?: string;
  width: number;
  height: number;
  alt: string;
  caption?: string | null;
  display_order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  location: string;
  completion_date: string;
  area_sqft?: string | null;
  description: string;
  cover_public_id: string;
  cover_url?: string;
  cover_width: number;
  cover_height: number;
  cover_alt: string;
  before_public_id?: string | null;
  before_url?: string | null;
  before_alt?: string | null;
  after_public_id?: string | null;
  after_url?: string | null;
  after_alt?: string | null;
  featured: boolean;
  published: boolean;
  display_order: number;
  images?: ProjectImage[];
}

export interface Testimonial {
  id: string;
  client_name: string;
  client_role: string;
  project_type: string;
  quote: string;
  rating: number;
  published: boolean;
  display_order: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  published: boolean;
  display_order: number;
}

export type LeadStatus = "new" | "contacted" | "won" | "lost";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  service_type: string;
  budget_range: string;
  message: string;
  status: LeadStatus;
  notes: string | null;
  source_page: string | null;
  is_read: boolean;
  created_at: string;
}

export interface SiteSettings {
  id: string;
  hero_headline: string;
  hero_description: string;
  hero_image_public_id?: string | null;
  contact_phone: string;
  contact_whatsapp: string;
  contact_email: string;
  contact_address: string;
  updated_at: string;
}

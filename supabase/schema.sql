  -- =============================================================================
  -- Construction Company Website - Supabase Postgres Schema & RLS Policies
  -- =============================================================================

  create extension if not exists "pgcrypto";

  -- Helper to auto-update updated_at
  create or replace function public.set_updated_at()
  returns trigger
  language plpgsql
  as $$
  begin
    new.updated_at = now();
    return new;
  end;
  $$;

  -- -----------------------------------------------------------------------------
  -- 1. Admin Users Allowlist
  -- -----------------------------------------------------------------------------
  create table if not exists public.admin_users (
    id uuid primary key default gen_random_uuid(),
    email text not null unique,
    name text,
    active boolean not null default true,
    created_at timestamptz not null default now()
  );

  alter table public.admin_users enable row level security;

  create or replace function public.is_admin()
  returns boolean
  language sql
  stable
  security definer
  set search_path = public
  as $$
    select exists (
      select 1
      from public.admin_users
      where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
        and active = true
    );
  $$;

  create policy "Admins can read admin_users"
    on public.admin_users for select
    to authenticated
    using (public.is_admin());

  -- -----------------------------------------------------------------------------
  -- 2. Projects & Project Images
  -- -----------------------------------------------------------------------------
  create table if not exists public.projects (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    slug text not null unique,
    category text not null check (category in ('residential', 'commercial', 'renovation')),
    location text not null,
    completion_date text not null,
    area_sqft text,
    description text not null,
    cover_public_id text not null,
    cover_width integer not null default 1200,
    cover_height integer not null default 800,
    cover_alt text not null,
    before_public_id text,
    before_alt text,
    after_public_id text,
    after_alt text,
    featured boolean not null default false,
    published boolean not null default false,
    display_order integer not null default 0,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  );

  create index if not exists idx_projects_slug on public.projects (slug);
  create index if not exists idx_projects_published_order on public.projects (published, display_order);
  create index if not exists idx_projects_created_at on public.projects (created_at desc);

  create trigger trg_projects_updated_at
    before update on public.projects
    for each row execute function public.set_updated_at();

  alter table public.projects enable row level security;

  create policy "Public can read published projects"
    on public.projects for select
    to anon, authenticated
    using (published = true or public.is_admin());

  create policy "Admins can insert projects"
    on public.projects for insert
    to authenticated
    with check (public.is_admin());

  create policy "Admins can update projects"
    on public.projects for update
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  create policy "Admins can delete projects"
    on public.projects for delete
    to authenticated
    using (public.is_admin());

  -- Project Gallery Images
  create table if not exists public.project_images (
    id uuid primary key default gen_random_uuid(),
    project_id uuid not null references public.projects(id) on delete cascade,
    public_id text not null,
    width integer not null default 1200,
    height integer not null default 800,
    alt text not null,
    caption text,
    display_order integer not null default 0,
    created_at timestamptz not null default now()
  );

  create index if not exists idx_project_images_project_order
    on public.project_images (project_id, display_order);

  alter table public.project_images enable row level security;

  create policy "Public can read images of published projects"
    on public.project_images for select
    to anon, authenticated
    using (
      public.is_admin()
      or exists (
        select 1 from public.projects p
        where p.id = project_id and p.published = true
      )
    );

  create policy "Admins can manage project images"
    on public.project_images for all
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  -- -----------------------------------------------------------------------------
  -- 3. Services
  -- -----------------------------------------------------------------------------
  create table if not exists public.services (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    title text not null,
    short_title text not null,
    tagline text not null,
    description text not null,
    deliverables jsonb not null default '[]'::jsonb,
    timeline_estimate text,
    image_public_id text,
    image_alt text,
    published boolean not null default true,
    display_order integer not null default 0,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  );

  create index if not exists idx_services_slug on public.services (slug);
  create index if not exists idx_services_published_order on public.services (published, display_order);

  create trigger trg_services_updated_at
    before update on public.services
    for each row execute function public.set_updated_at();

  alter table public.services enable row level security;

  create policy "Public can read published services"
    on public.services for select
    to anon, authenticated
    using (published = true or public.is_admin());

  create policy "Admins can manage services"
    on public.services for all
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  -- -----------------------------------------------------------------------------
  -- 4. Testimonials
  -- -----------------------------------------------------------------------------
  create table if not exists public.testimonials (
    id uuid primary key default gen_random_uuid(),
    client_name text not null,
    client_role text not null,
    project_type text not null,
    quote text not null,
    rating integer not null default 5 check (rating between 1 and 5),
    published boolean not null default true,
    display_order integer not null default 0,
    created_at timestamptz not null default now()
  );

  create index if not exists idx_testimonials_published_order
    on public.testimonials (published, display_order);

  alter table public.testimonials enable row level security;

  create policy "Public can read published testimonials"
    on public.testimonials for select
    to anon, authenticated
    using (published = true or public.is_admin());

  create policy "Admins can manage testimonials"
    on public.testimonials for all
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  -- -----------------------------------------------------------------------------
  -- 5. FAQs
  -- -----------------------------------------------------------------------------
  create table if not exists public.faqs (
    id uuid primary key default gen_random_uuid(),
    question text not null,
    answer text not null,
    published boolean not null default true,
    display_order integer not null default 0,
    created_at timestamptz not null default now()
  );

  create index if not exists idx_faqs_published_order on public.faqs (published, display_order);

  alter table public.faqs enable row level security;

  create policy "Public can read published faqs"
    on public.faqs for select
    to anon, authenticated
    using (published = true or public.is_admin());

  create policy "Admins can manage faqs"
    on public.faqs for all
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  -- -----------------------------------------------------------------------------
  -- 6. Leads (Server-side insert only via service_role; never public read)
  -- -----------------------------------------------------------------------------
  create table if not exists public.leads (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    phone text not null,
    email text,
    service_type text not null,
    budget_range text not null,
    message text not null,
    status text not null default 'new' check (status in ('new', 'contacted', 'won', 'lost')),
    notes text,
    source_page text,
    is_read boolean not null default false,
    ip_hash text,
    created_at timestamptz not null default now()
  );

  create index if not exists idx_leads_status_created on public.leads (status, created_at desc);
  create index if not exists idx_leads_created_at on public.leads (created_at desc);

  alter table public.leads enable row level security;

  -- Only authenticated admins can read/update/delete leads; public cannot read or insert directly
  create policy "Admins can read leads"
    on public.leads for select
    to authenticated
    using (public.is_admin());

  create policy "Admins can update leads"
    on public.leads for update
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  create policy "Admins can delete leads"
    on public.leads for delete
    to authenticated
    using (public.is_admin());

  -- -----------------------------------------------------------------------------
  -- 7. Site Settings (Singleton row for hero & contact overrides)
  -- -----------------------------------------------------------------------------
  create table if not exists public.site_settings (
    id text primary key default 'default',
    hero_headline text not null,
    hero_description text not null,
    hero_image_public_id text,
    contact_phone text not null,
    contact_whatsapp text not null,
    contact_email text not null,
    contact_address text not null,
    updated_at timestamptz not null default now()
  );

  create trigger trg_site_settings_updated_at
    before update on public.site_settings
    for each row execute function public.set_updated_at();

  alter table public.site_settings enable row level security;

  create policy "Public can read site_settings"
    on public.site_settings for select
    to anon, authenticated
    using (true);

  create policy "Admins can manage site_settings"
    on public.site_settings for all
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  -- -----------------------------------------------------------------------------
  -- 8. Analytics Events (Lightweight click/lead counters for Admin Dashboard)
  -- -----------------------------------------------------------------------------
  create table if not exists public.analytics_events (
    id uuid primary key default gen_random_uuid(),
    event_type text not null check (event_type in ('call_click', 'whatsapp_click', 'form_submit')),
    page_path text,
    created_at timestamptz not null default now()
  );

  create index if not exists idx_analytics_type_created
    on public.analytics_events (event_type, created_at desc);

  alter table public.analytics_events enable row level security;

  create policy "Admins can read analytics_events"
    on public.analytics_events for select
    to authenticated
    using (public.is_admin());

-- -----------------------------------------------------------------------------
-- 9. Explicit Schema & Table Grants (Required for Supabase API keys)
-- -----------------------------------------------------------------------------
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;

grant select on
  public.projects,
  public.project_images,
  public.services,
  public.testimonials,
  public.faqs,
  public.site_settings
to anon, authenticated;

grant select, insert, update, delete on
  public.projects,
  public.project_images,
  public.services,
  public.testimonials,
  public.faqs,
  public.site_settings,
  public.leads,
  public.analytics_events,
  public.admin_users
to authenticated;

-- =============================================================================
-- Seed Data for Initial Launch (Cloudinary public_id references)
-- =============================================================================

insert into public.admin_users (email, name, active)
values ('mukesh@gmail.com', 'Principal Admin', true)
on conflict (email) do nothing;

insert into public.site_settings (
  id,
  hero_headline,
  hero_description,
  hero_image_public_id,
  contact_phone,
  contact_whatsapp,
  contact_email,
  contact_address
)
values (
  'default',
  'We Build Structures That Outlast Trends.',
  'From ground-up custom homes and commercial spaces to complex structural renovations — transparent BOQs, daily site updates, and guaranteed handover dates.',
  'construction-portfolio/hero',
  '+1 (555) 234-8910',
  '15552348910',
  'estimates@ironcladbuilders.example.com',
  '480 Industrial Parkway, Suite 210, Austin, TX 78745'
)
on conflict (id) do update set
  hero_image_public_id = excluded.hero_image_public_id;

-- Mock Projects with Cloudinary public_id, dimensions, and alt text
insert into public.projects (
  title,
  slug,
  category,
  location,
  completion_date,
  area_sqft,
  description,
  cover_public_id,
  cover_width,
  cover_height,
  cover_alt,
  before_public_id,
  before_alt,
  after_public_id,
  after_alt,
  featured,
  published,
  display_order
)
values
  (
    'Westlake Cantilever Residence',
    'westlake-cantilever-residence',
    'residential',
    'Westlake Hills, Austin',
    '2025-11',
    '4,400 sq ft',
    'Ground-up modern residence anchored into limestone bedrock with deep drilled piers, exposed architectural concrete, structural steel cantilevers, and thermally broken glazing.',
    'construction-portfolio/residential',
    1200,
    800,
    'Westlake Cantilever Residence exterior with modern concrete and timber facade',
    null,
    null,
    null,
    null,
    true,
    true,
    1
  ),
  (
    'South Congress Tech Hub',
    'south-congress-tech-hub',
    'commercial',
    'South Congress, Austin',
    '2025-08',
    '18,500 sq ft',
    'Three-story Class-A commercial office and retail building featuring post-tensioned concrete slabs, acoustic curtain wall glazing, and LEED-ready MEP infrastructure.',
    'construction-portfolio/commercial',
    1200,
    800,
    'South Congress Tech Hub glass and steel commercial building',
    null,
    null,
    null,
    null,
    true,
    true,
    2
  ),
  (
    'Barton Creek Structural Remodel',
    'barton-creek-structural-remodel',
    'renovation',
    'Barton Creek, Austin',
    '2025-06',
    '3,150 sq ft',
    'Full-gut structural renovation of a 1978 ranch home. Installed recessed W12 steel beams to eliminate interior columns, upgraded to 400A electrical service, and rebuilt the kitchen & baths.',
    'construction-portfolio/after',
    1200,
    900,
    'Renovated open-concept living room with natural light and oak floors',
    'construction-portfolio/before',
    'Interior room prior to structural renovation showing dated framing and layout',
    'construction-portfolio/after',
    'Completed modern open-concept living space after structural renovation',
    true,
    true,
    3
  ),
  (
    'Cedar Park Medical & Dental Plaza',
    'cedar-park-medical-plaza',
    'commercial',
    'Cedar Park, TX',
    '2025-03',
    '9,200 sq ft',
    'Turnkey ground-up medical plaza with specialized sub-slab plumbing, lead-lined imaging suites, negative-pressure HVAC zones, and ADA-compliant site access.',
    'construction-portfolio/about',
    1200,
    795,
    'Engineers inspecting commercial medical plaza structural framing',
    null,
    null,
    null,
    null,
    false,
    true,
    4
  ),
  (
    'Lakeway Courtyard Villa',
    'lakeway-courtyard-villa',
    'residential',
    'Lakeway, TX',
    '2024-12',
    '5,100 sq ft',
    'Custom U-shaped courtyard home built around a central pool deck with architectural limestone masonry, standing-seam metal roof, and smart home automation.',
    'construction-portfolio/villa',
    1200,
    796,
    'Lakeway Courtyard Villa with pool and modern architecture',
    null,
    null,
    null,
    null,
    true,
    true,
    5
  ),
  (
    'Round Rock Heritage Loft Conversion',
    'round-rock-heritage-loft',
    'renovation',
    'Round Rock, TX',
    '2024-09',
    '2,800 sq ft',
    'Adaptive reuse of a brick commercial storefront into a modern architectural studio and residential loft, preserving original masonry while reinforcing roof trusses.',
    'construction-portfolio/renovation',
    1200,
    675,
    'Architectural loft renovation and structural truss reinforcement',
    null,
    null,
    null,
    null,
    false,
    true,
    6
  )
on conflict (slug) do nothing;

-- Mock Project Gallery Images
insert into public.project_images (project_id, public_id, width, height, alt, caption, display_order)
select id, 'construction-portfolio/interior', 1200, 816, 'Open-plan living room with custom oak millwork', 'Main living pavilion with 12-ft ceilings', 1
from public.projects where slug = 'westlake-cantilever-residence'
and not exists (
  select 1 from public.project_images pi
  join public.projects p on p.id = pi.project_id
  where p.slug = 'westlake-cantilever-residence'
);

insert into public.project_images (project_id, public_id, width, height, alt, caption, display_order)
select id, 'construction-portfolio/structural', 1200, 1799, 'Structural steel and concrete framing during build', 'Phase 2 structural steel erection', 1
from public.projects where slug = 'south-congress-tech-hub'
and not exists (
  select 1 from public.project_images pi
  join public.projects p on p.id = pi.project_id
  where p.slug = 'south-congress-tech-hub'
);

-- Mock Services
insert into public.services (slug, title, short_title, tagline, description, deliverables, timeline_estimate, image_public_id, image_alt, published, display_order)
values
  ('residential-construction', 'Residential Construction', 'Residential', 'Custom homes, duplexes, and architectural villas built turnkey.', 'Complete ground-up home construction managed from soil testing and foundation engineering through roofing, MEP systems, and final handover.', '["Soil investigation & structural engineering","RCC & steel frame construction","Complete plumbing, electrical & HVAC rough-ins","Waterproofing, insulation & exterior facade"]'::jsonb, '8–14 months', 'construction-portfolio/residential', 'Completed custom contemporary residential home with timber and concrete facade', true, 1),
  ('commercial-buildings', 'Commercial Buildings', 'Commercial', 'Office complexes, retail spaces, and industrial facilities.', 'Code-compliant commercial construction engineered for durability, ADA accessibility, fire safety, and fast-track occupancy.', '["Steel & concrete commercial framing","Fire-rated assemblies & life-safety systems","High-load slabs & parking infrastructure","Commercial MEP & energy-efficient glazing"]'::jsonb, '6–18 months', 'construction-portfolio/commercial', 'Modern glass and steel commercial office building', true, 2),
  ('renovation', 'Renovation & Remodeling', 'Renovation', 'Full-gut transformations, additions, and structural upgrades.', 'Breathe new life into aging residential or commercial properties with load-bearing wall removals, second-story additions, and modern layouts.', '["Structural demolition & beam retrofitting","Home extensions & ADU additions","Electrical panel & plumbing re-piping","Facade modernization & roof replacement"]'::jsonb, '2–6 months', 'construction-portfolio/renovation', 'Architectural renovation plans and interior framing transformation', true, 3),
  ('interior-fit-out', 'Interior Fit-Out', 'Interior Fit-Out', 'Turnkey commercial offices, clinics, hospitality, and luxury homes.', 'Precision millwork, acoustic partitions, custom lighting, and stone/tile installations executed to architectural drawings.', '["Custom joinery, cabinetry & acoustic ceilings","Commercial-grade flooring & stone masonry","Smart lighting & data cabling integration","Final snagging & deep handover cleaning"]'::jsonb, '6–14 weeks', 'construction-portfolio/interior', 'High-end architectural interior fit-out with custom millwork and lighting', true, 4),
  ('structural-work', 'Structural Work & Foundations', 'Structural Work', 'Foundations, retaining walls, steel erection, and underpinning.', 'Heavy civil and structural execution for complex terrain, deep foundations, post-tension slabs, and seismic/load retrofits.', '["Deep piers, grade beams & post-tension slabs","Structural steel fabrication & erection","Retaining walls & hillside stabilization","Foundation underpinning & crack remediation"]'::jsonb, '4–16 weeks', 'construction-portfolio/structural', 'Structural steel and reinforced concrete foundation work on site', true, 5)
on conflict (slug) do nothing;

insert into public.testimonials (client_name, client_role, project_type, quote, rating, published, display_order)
values
  ('David & Elena Morales', 'Homeowners, Westlake Hills', 'Custom Residence (4,200 sq ft)', 'Ironclad gave us an itemized BOQ on day one and stuck to every dollar. Their weekly site photo logs meant we never had to chase updates, and we moved in two weeks ahead of schedule.', 5, true, 1),
  ('Priya Nair', 'Managing Partner, Apex Dental Studio', 'Commercial Interior Fit-Out', 'Our clinic required specialized medical plumbing, acoustic walls, and strict ADA compliance. Marcus and his site engineer coordinated everything seamlessly with zero inspection delays.', 5, true, 2),
  ('Robert & Carla Chen', 'Homeowners, Cedar Park', 'Full Structural Renovation', 'Removing two load-bearing walls in our 1970s home felt intimidating, but their structural crew executed the steel beam retrofit cleanly in four days. True professionals.', 5, true, 3),
  ('Liam O''Connor', 'Director, Southpoint Logistics', 'Commercial Warehouse & Office', 'From deep pier foundations to the final fire-marshal sign-off, Ironclad ran the safest, cleanest job site we have ever worked with.', 5, true, 4);

insert into public.faqs (question, answer, published, display_order)
values
  ('How do you price construction projects — fixed price or cost-plus?', 'We primarily work on transparent, fixed-price milestone contracts backed by an itemized Bill of Quantities (BOQ). You know the exact material specs, labor costs, and payment schedule before we break ground — no surprise change orders unless you request a scope upgrade.', true, 1),
  ('Do you handle architectural drawings and municipal building permits?', 'Yes. We coordinate with licensed architects and structural engineers, prepare permit-ready stamped sets, and manage all municipal building permits, HOA approvals, and city inspections on your behalf.', true, 2),
  ('What warranty do you provide after handover?', 'Every ground-up and structural project includes a 10-year structural warranty and a 1-year comprehensive workmanship and MEP warranty, plus a dedicated 30-day post-handover snag check.', true, 3),
  ('How often will I receive updates during construction?', 'You get a dedicated project engineer and weekly WhatsApp/email progress reports with geo-tagged photos, upcoming milestone schedules, and quality-check sign-offs.', true, 4),
  ('How soon can you start after we request a quote?', 'We schedule an on-site consultation within 48 hours of your call or enquiry, deliver a preliminary feasibility and budget estimate within 5 business days, and mobilize as soon as permits clear.', true, 5);

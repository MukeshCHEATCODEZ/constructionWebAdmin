import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, Ruler, Phone, MessageSquare } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { getProjectBySlug, getPublishedProjects, getSiteSettings } from "@/lib/data";
import { getBreadcrumbSchema, getProjectImageObjectSchema } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — ${project.location}`,
    description: project.description.slice(0, 155),
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([
    getProjectBySlug(slug),
    getSiteSettings(),
  ]);

  if (!project) notFound();

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);
  const imageSchema = getProjectImageObjectSchema(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageSchema) }}
      />
      <SiteHeader phoneDisplay={settings.contact_phone} />
      <main>
        <section className="bg-[#111315] py-14 text-white lg:py-20">
          <Container>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-amber-400 hover:text-amber-300"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to All Projects
            </Link>

            <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="space-y-4 lg:col-span-8">
                <span className="inline-block rounded-md bg-amber-500/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {project.category}
                </span>
                <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                  {project.title}
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <LinkButton href={siteConfig.contact.phoneHref} variant="primary" size="md">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call About This Build
                </LinkButton>
                <LinkButton
                  href={getWhatsAppUrl(`Hi! I saw your project "${project.title}" and would like a similar estimate.`)}
                  variant="whatsapp"
                  size="md"
                  external
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </LinkButton>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-sm">
                <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono text-sm">
                <Calendar className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Completed {project.completion_date}</span>
              </div>
              {project.area_sqft ? (
                <div className="flex items-center gap-2.5 font-mono text-sm">
                  <Ruler className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>{project.area_sqft}</span>
                </div>
              ) : null}
            </div>
          </Container>
        </section>

        <section className="bg-white py-14 lg:py-20">
          <Container className="space-y-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-lg">
              <ResponsiveImage
                src={project.cover_public_id}
                alt={project.cover_alt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>

            {project.images && project.images.length > 0 ? (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#111315]">
                  Project Gallery
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                  {project.images.map((img) => (
                    <figure
                      key={img.id}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8F9FA]"
                    >
                      <div className="relative aspect-[4/3]">
                        <ResponsiveImage
                          src={img.public_id}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                      {img.caption ? (
                        <figcaption className="px-4 py-3 text-xs font-medium text-slate-600">
                          {img.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              </div>
            ) : null}
          </Container>
        </section>

        <ContactSection sourcePage={`/projects/${project.slug}`} />
      </main>
      <Footer />
      <MobileStickyBar phoneDisplay={settings.contact_phone} />
    </>
  );
}

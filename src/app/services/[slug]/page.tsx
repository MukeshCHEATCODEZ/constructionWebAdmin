import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, Phone, MessageSquare } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { getSiteSettings } from "@/lib/data";
import { getBreadcrumbSchema, getServiceSchema } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function generateStaticParams() {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} in ${siteConfig.contact.address.city}`,
    description: `${service.tagline} ${service.description}`.slice(0, 155),
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const settings = await getSiteSettings();
  const serviceSchema = getServiceSchema(service);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/#services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SiteHeader phoneDisplay={settings.contact_phone} />
      <main>
        <section className="bg-[#111315] py-16 text-white lg:py-24">
          <Container>
            <Link
              href="/#services"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-amber-400 hover:text-amber-300"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Construction Services
            </Link>

            <div className="mt-6 grid items-center gap-12 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-xs font-semibold text-amber-300">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Typical Timeline: {service.timelineEstimate}
                </div>
                <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  {service.title}
                </h1>
                <p className="text-lg font-medium text-amber-300">{service.tagline}</p>
                <p className="text-base leading-relaxed text-slate-300">{service.description}</p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <LinkButton href={siteConfig.contact.phoneHref} variant="primary" size="lg">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    Call {settings.contact_phone}
                  </LinkButton>
                  <LinkButton
                    href={getWhatsAppUrl(`Hi! I need an estimate for ${service.title}.`)}
                    variant="whatsapp"
                    size="lg"
                    external
                  >
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    WhatsApp Estimate
                  </LinkButton>
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 lg:col-span-5">
                <ResponsiveImage
                  src={service.imageUrl}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-[#F8F9FA] py-16 border-b border-slate-200">
          <Container>
            <h2 className="font-display text-2xl font-bold text-[#111315] sm:text-3xl">
              What&apos;s Included in Our {service.title} Scope
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
                  <span className="text-base font-medium text-[#111315]">{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm text-slate-600">
              Available across {siteConfig.serviceAreas.join(", ")}.
            </p>
          </Container>
        </section>

        <ContactSection sourcePage={`/services/${service.slug}`} />
      </main>
      <Footer />
      <MobileStickyBar phoneDisplay={settings.contact_phone} />
    </>
  );
}

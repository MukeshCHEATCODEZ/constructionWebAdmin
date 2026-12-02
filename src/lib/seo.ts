import { siteConfig, type SiteServiceConfig } from "@/config/site";
import type { Project } from "@/types";
import { getCloudinaryUrl } from "@/lib/cloudinary";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: siteConfig.company.name,
    legalName: siteConfig.company.legalName,
    url: siteUrl,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    description: siteConfig.company.subTagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address.street,
      addressLocality: siteConfig.contact.address.city,
      addressRegion: siteConfig.contact.address.state,
      postalCode: siteConfig.contact.address.postalCode,
      addressCountry: siteConfig.contact.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.contact.geo.latitude,
      longitude: siteConfig.contact.geo.longitude,
    },
    areaServed: siteConfig.serviceAreas.map((city) => ({
      "@type": "City",
      name: city,
    })),
    openingHoursSpecification: siteConfig.contact.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
    sameAs: Object.values(siteConfig.social),
  };
}

export function getServiceSchema(service: SiteServiceConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.title,
    provider: {
      "@type": "GeneralContractor",
      name: siteConfig.company.name,
      telephone: siteConfig.contact.phoneDisplay,
    },
    areaServed: siteConfig.serviceAreas,
    url: `${siteUrl}/services/${service.slug}`,
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function getProjectImageObjectSchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: project.title,
    description: project.cover_alt,
    contentUrl: getCloudinaryUrl(project.cover_public_id, { width: 1200 }),
    width: project.cover_width,
    height: project.cover_height,
  };
}

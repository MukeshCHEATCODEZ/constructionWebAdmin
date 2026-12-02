import Link from "next/link";
import { Phone, Mail, MapPin, Clock, HardHat, ArrowUpRight } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0C0E11] text-slate-300 border-t border-white/10 pb-20 md:pb-0">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & NAP */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500 text-[#111315]">
                <HardHat className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {siteConfig.company.name}
                </p>
                <p className="font-mono text-xs text-amber-400">
                  {siteConfig.company.licenseNumber}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-400">
              {siteConfig.company.subTagline}
            </p>

            <address className="not-italic space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <a
                  href={siteConfig.contact.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.address.full}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-mono font-semibold text-white hover:text-amber-400 transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{siteConfig.contact.hoursDisplay}</span>
              </div>
            </address>

            <div className="flex flex-wrap gap-3 pt-2">
              {Object.entries(siteConfig.social).map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-white/10 px-3 text-xs font-medium capitalize text-slate-300 hover:border-amber-400 hover:text-amber-400 transition-colors"
                >
                  {name}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links & Services */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-slate-400 hover:text-amber-400 transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/projects" className="text-slate-400 hover:text-amber-400 transition-colors">
                    Completed Projects
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-slate-400 hover:text-amber-400 transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-slate-400 hover:text-amber-400 transition-colors">
                    Request a Quote
                  </Link>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    WhatsApp Consultation
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Service Areas & Google Map Embed */}
          <div className="space-y-4 lg:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Service Areas & Office Map
            </h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Serving {siteConfig.serviceAreas.join(" · ")}
            </p>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#181A1F]">
              <iframe
                title={`${siteConfig.company.name} Location Map`}
                src={siteConfig.contact.googleMapsEmbedUrl}
                className="h-44 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {siteConfig.company.legalName}. All rights reserved.
          </p>
          <p>Licensed, Bonded & Insured General Contractor</p>
        </div>
      </Container>
    </footer>
  );
}

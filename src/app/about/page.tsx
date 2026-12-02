import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getSiteSettings } from "@/lib/data";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { Footer } from "@/components/layout/Footer";
import { TrustBar } from "@/components/sections/TrustBar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ContactSection } from "@/components/sections/ContactSection";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: `About ${siteConfig.company.shortName}`,
  description: `Learn about ${siteConfig.company.name}, our ${siteConfig.company.yearsExperience}+ years of structural & general contracting experience, and our quality standards.`,
};

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <SiteHeader phoneDisplay={settings.contact_phone} />
      <main>
        <section className="bg-[#111315] py-16 text-white lg:py-20">
          <Container>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              ESTABLISHED {siteConfig.company.establishedYear} · {siteConfig.company.licenseNumber}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Built on Engineering Discipline
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
              {siteConfig.company.subTagline}
            </p>
          </Container>
        </section>

        <TrustBar />
        <AboutSection />
        <ProcessTimeline />
        <ContactSection sourcePage="/about" />
      </main>
      <Footer />
      <MobileStickyBar phoneDisplay={settings.contact_phone} />
    </>
  );
}

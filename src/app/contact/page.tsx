import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getSiteSettings } from "@/lib/data";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact & Free Construction Estimate",
  description: `Call ${siteConfig.contact.phoneDisplay} or request a free on-site construction consultation from ${siteConfig.company.name}.`,
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <SiteHeader phoneDisplay={settings.contact_phone} />
      <main>
        <section className="bg-[#111315] py-16 text-white lg:py-20">
          <Container>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              {siteConfig.contact.hoursDisplay}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Request Your Free Site Consultation
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
              Speak directly with an engineer or share your plot/project details below for a transparent Bill of Quantities estimate.
            </p>
          </Container>
        </section>

        <ContactSection sourcePage="/contact" />
      </main>
      <Footer />
      <MobileStickyBar phoneDisplay={settings.contact_phone} />
    </>
  );
}

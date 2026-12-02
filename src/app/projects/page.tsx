import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getPublishedProjects, getSiteSettings } from "@/lib/data";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { Footer } from "@/components/layout/Footer";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { ContactSection } from "@/components/sections/ContactSection";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Completed Construction Projects",
  description: `Browse residential, commercial, and structural renovation projects completed by ${siteConfig.company.name} across ${siteConfig.serviceAreas.slice(0, 4).join(", ")}.`,
};

export default async function ProjectsPage() {
  const [projects, settings] = await Promise.all([
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  return (
    <>
      <SiteHeader phoneDisplay={settings.contact_phone} />
      <main>
        <section className="bg-[#111315] py-16 text-white lg:py-20">
          <Container>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              PORTFOLIO ARCHIVE
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Built Work & Case Studies
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
              Every project below was engineered, permitted, and delivered by our in-house site supervision team.
            </p>
          </Container>
        </section>

        <ProjectsShowcase projects={projects} showAllLink={false} />
        <ContactSection sourcePage="/projects" />
      </main>
      <Footer />
      <MobileStickyBar phoneDisplay={settings.contact_phone} />
    </>
  );
}

import {
  getPublishedFaqs,
  getPublishedProjects,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/data";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function HomePage() {
  const [projects, testimonials, faqs, settings] = await Promise.all([
    getPublishedProjects(),
    getPublishedTestimonials(),
    getPublishedFaqs(),
    getSiteSettings(),
  ]);

  return (
    <SmoothScrollProvider>
      <SiteHeader phoneDisplay={settings.contact_phone} />
      <main>
        <HeroSection
          headline={settings.hero_headline}
          description={settings.hero_description}
          imageSrc={settings.hero_image_public_id || undefined}
          phoneDisplay={settings.contact_phone}
        />
        <TrustBar />
        <AboutSection />
        <ServicesSection />
        <ProjectsShowcase projects={projects} />
        <ProcessTimeline />
        <BeforeAfterSlider />
        <TestimonialsCarousel testimonials={testimonials} />
        <FaqSection faqs={faqs} />
        <ContactSection sourcePage="/" />
      </main>
      <Footer />
      <MobileStickyBar phoneDisplay={settings.contact_phone} />
    </SmoothScrollProvider>
  );
}

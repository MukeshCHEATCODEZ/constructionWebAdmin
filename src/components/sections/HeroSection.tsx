"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, MessageSquare, ArrowRight, ShieldCheck } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { trackConversionEvent } from "@/lib/analytics";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  headline?: string;
  description?: string;
  imageSrc?: string;
  phoneDisplay?: string;
}

export function HeroSection({
  headline = siteConfig.hero.headline,
  description = siteConfig.hero.description,
  imageSrc = siteConfig.hero.imageUrl,
  phoneDisplay = siteConfig.contact.phoneDisplay,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const phoneHref = `tel:${phoneDisplay.replace(/[^\d+]/g, "")}`;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[86vh] items-center overflow-hidden bg-[#111315] text-white"
    >
      {/* Parallax Background Image */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute -inset-y-12 inset-x-0 will-change-transform"
        aria-hidden="true"
      >
        <ResponsiveImage
          src={imageSrc}
          alt={siteConfig.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0E11]/95 via-[#111315]/80 to-[#111315]/45" />
      </div>

      <Container className="relative z-10 py-20 lg:py-28">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
            <ShieldCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />
            {siteConfig.hero.eyebrow}
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {headline}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {description}
          </p>

          {/* Primary Lead-Gen CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <LinkButton
              href={phoneHref}
              variant="primary"
              size="lg"
              onClick={() => trackConversionEvent("call_click")}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Now: {phoneDisplay}
            </LinkButton>

            <LinkButton
              href="#contact"
              variant="outline"
              size="lg"
              className="border-white/25 bg-white/10 text-white hover:border-amber-400 hover:bg-white/15"
            >
              Get Free Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>

            <LinkButton
              href={getWhatsAppUrl()}
              variant="whatsapp"
              size="lg"
              external
              onClick={() => trackConversionEvent("whatsapp_click")}
            >
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
              WhatsApp
            </LinkButton>
          </div>

          <p className="pt-2 font-mono text-xs text-slate-300">
            Serving {siteConfig.serviceAreas.slice(0, 5).join(", ")} & surrounding areas · Free on-site estimate within 48 hrs
          </p>
        </div>
      </Container>
    </section>
  );
}

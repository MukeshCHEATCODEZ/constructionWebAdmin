"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Image Column */}
          <div data-about-reveal className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 shadow-xl">
              <ResponsiveImage
                src={siteConfig.about.imageUrl}
                alt={siteConfig.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 rounded-xl border border-slate-200 bg-[#111315] p-5 text-white shadow-lg sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs">
              <p className="font-display text-base font-bold">{siteConfig.about.founderName}</p>
              <p className="font-mono text-xs text-amber-400">{siteConfig.about.founderRole}</p>
            </div>
          </div>

          {/* Story Column */}
          <div className="space-y-6 lg:col-span-6 lg:pl-4">
            <div data-about-reveal>
              <SectionHeading
                eyebrow={siteConfig.about.eyebrow}
                title={siteConfig.about.headline}
              />
            </div>

            <p data-about-reveal className="text-lg font-medium leading-relaxed text-[#111315]">
              {siteConfig.about.lead}
            </p>

            <p data-about-reveal className="text-base leading-relaxed text-slate-600">
              {siteConfig.about.body}
            </p>

            <ul data-about-reveal className="grid gap-3 pt-2 sm:grid-cols-2">
              {siteConfig.about.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div data-about-reveal className="flex flex-wrap gap-3 pt-4">
              <LinkButton href={siteConfig.contact.phoneHref} variant="primary" size="md">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Speak With an Engineer
              </LinkButton>
              <LinkButton href="/about" variant="outline" size="md">
                Our Full Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

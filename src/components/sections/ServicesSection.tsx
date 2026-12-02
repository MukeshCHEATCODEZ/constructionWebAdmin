"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Home,
  Building2,
  Hammer,
  PaintRoller,
  HardHat,
  ArrowRight,
  Check,
  Clock,
} from "lucide-react";
import { siteConfig, type SiteServiceConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

gsap.registerPlugin(ScrollTrigger);

const ICONS: Record<SiteServiceConfig["icon"], typeof Home> = {
  home: Home,
  building2: Building2,
  hammer: Hammer,
  paintRoller: PaintRoller,
  hardHat: HardHat,
};

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 128);

      if (getScrollAmount() >= 0) return;

      gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top+=72",
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="overflow-hidden bg-[#111315] bg-blueprint-grid py-20 text-white lg:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="CORE CAPABILITIES"
            title="Full-Scope Construction Services"
            description="Every discipline managed under one roof — single point of accountability from excavation to keys."
            theme="dark"
          />
          <LinkButton href="#contact" variant="primary" size="md" className="shrink-0 self-start lg:self-auto">
            Request Scope Estimate
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </div>
      </Container>

      {/* Horizontal Track on Desktop / Stacked Grid on Mobile */}
      <div className="mt-12 px-4 sm:px-6 lg:px-16">
        <div
          ref={trackRef}
          className="grid gap-6 md:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:gap-8"
        >
          {siteConfig.services.map((service, index) => {
            const Icon = ICONS[service.icon];
            return (
              <article
                key={service.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1B1F24] lg:w-[420px] lg:shrink-0"
              >
                <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                  <ResponsiveImage
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-[#111315]/90 px-3 py-1 font-mono text-xs font-semibold text-amber-400 backdrop-blur-xs">
                    <span>0{index + 1}</span>
                    <span className="text-slate-500">/</span>
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{service.timelineEstimate}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-xl font-bold text-white">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-sm font-medium text-amber-300">{service.tagline}</p>
                    <p className="text-sm leading-relaxed text-slate-300">{service.description}</p>

                    <ul className="space-y-2 pt-2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300"
                    >
                      Explore {service.shortTitle}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="font-mono text-xs font-semibold text-slate-300 hover:text-white"
                    >
                      Call for Quote
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

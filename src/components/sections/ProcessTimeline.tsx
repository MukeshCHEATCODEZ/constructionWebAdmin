"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="bg-[#F8F9FA] bg-blueprint-grid-light py-20 lg:py-28 border-y border-slate-200"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="HOW WE DELIVER"
            title="Five-Stage Execution Without Guesswork"
            description="Every milestone is documented, inspected, and signed off before the next phase begins."
          />
          <LinkButton href={siteConfig.contact.phoneHref} variant="secondary" size="md" className="self-start">
            <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
            Book Free Site Visit
          </LinkButton>
        </div>

        <div className="relative mt-14">
          {/* Desktop Scroll-Drawn Progress Line */}
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-1 bg-slate-200 lg:block">
            <div
              ref={lineRef}
              className="h-full origin-left bg-amber-500 will-change-transform"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {siteConfig.processSteps.map((step) => (
              <div
                key={step.step}
                className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="relative z-10 mb-4 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#111315] font-mono text-base font-bold text-amber-400 shadow-sm">
                    {step.step}
                  </span>
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-800">
                    {step.duration}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#111315]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

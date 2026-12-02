"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { label: "Years Experience", value: siteConfig.company.yearsExperience, suffix: "+" },
  { label: "Projects Completed", value: siteConfig.company.projectsCompleted, suffix: "+" },
  { label: "Happy Clients", value: siteConfig.company.happyClients, suffix: "+" },
  { label: "On-Schedule Handover", value: 98, suffix: "%" },
];

export function TrustBar() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const counters = containerRef.current?.querySelectorAll<HTMLElement>("[data-counter]");
      counters?.forEach((el) => {
        const target = Number(el.dataset.target || "0");
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Company credentials and statistics"
      className="border-b border-slate-200 bg-[#F8F9FA] py-10"
    >
      <Container>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-5 lg:items-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p
                data-counter
                data-target={stat.value}
                data-suffix={stat.suffix}
                className="font-display text-3xl font-bold text-[#111315] sm:text-4xl"
              >
                {stat.value}
                {stat.suffix}
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                {stat.label}
              </p>
            </div>
          ))}

          <div className="col-span-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-1">
            <ShieldCheck className="h-8 w-8 shrink-0 text-amber-500" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs font-bold text-[#111315]">
                {siteConfig.company.licenseNumber}
              </p>
              <p className="text-xs text-slate-600">Licensed & Insured</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

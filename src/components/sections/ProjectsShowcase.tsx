"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MapPin,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Calendar,
} from "lucide-react";
import type { Project, ProjectCategory } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: { label: string; value: "all" | ProjectCategory }[] = [
  { label: "All Projects", value: "all" },
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Renovation", value: "renovation" },
];

export function ProjectsShowcase({
  projects,
  showAllLink = true,
}: {
  projects: Project[];
  showAllLink?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-project-card]", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filtered.length]);

  const activeProject = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="projects" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="PORTFOLIO & PROOF"
            title="Built Across Austin & Central Texas"
            description="Filter by project type or click any build to inspect specs and full-resolution site photography."
          />

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat.value);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[44px] rounded-lg px-4 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#111315] text-amber-400"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={gridRef} className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <article
              key={project.id}
              data-project-card
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <ResponsiveImage
                  src={project.cover_public_id}
                  alt={project.cover_alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-[#111315]/90 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                  {project.category}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-lg bg-[#111315]/80 text-white opacity-90 transition-opacity hover:bg-amber-500 hover:text-[#111315] group-hover:opacity-100"
                  aria-label={`Open lightbox for ${project.title}`}
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                      {project.location}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.completion_date}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#111315]">
                    <Link href={`/projects/${project.slug}`} className="hover:text-amber-600">
                      {project.title}
                    </Link>
                  </h3>

                  <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#111315] hover:text-amber-600"
                  >
                    Case Study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {project.area_sqft ? (
                    <span className="font-mono text-xs text-slate-500">{project.area_sqft}</span>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#F8F9FA] p-6 border border-slate-200">
          <div>
            <p className="font-display text-lg font-bold text-[#111315]">
              Planning a similar residential or commercial build?
            </p>
            <p className="text-sm text-slate-600">
              Get a line-by-line cost estimate tailored to your plot and drawings.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {showAllLink ? (
              <LinkButton href="/projects" variant="outline" size="md">
                View All Projects
              </LinkButton>
            ) : null}
            <LinkButton href="/#contact" variant="primary" size="md">
              Request Similar Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </Container>

      {/* Accessible Lightbox Modal */}
      {activeProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#111315] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <ResponsiveImage
                src={activeProject.cover_public_id}
                alt={activeProject.cover_alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white hover:bg-amber-500 hover:text-[#111315]"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              {filtered.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white hover:bg-amber-500 hover:text-[#111315]"
                    aria-label="Previous project"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % filtered.length
                      )
                    }
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white hover:bg-amber-500 hover:text-[#111315]"
                    aria-label="Next project"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-xs uppercase text-amber-400">
                  {activeProject.category} · {activeProject.location}
                </p>
                <h3 className="font-display text-xl font-bold">{activeProject.title}</h3>
              </div>
              <LinkButton href={`/projects/${activeProject.slug}`} variant="primary" size="md">
                View Full Details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

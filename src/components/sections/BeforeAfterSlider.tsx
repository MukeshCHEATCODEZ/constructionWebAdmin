"use client";

import { useState } from "react";
import { MoveHorizontal, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);
  const { beforeAfter } = siteConfig;

  return (
    <section className="bg-[#111315] py-20 text-white lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow="STRUCTURAL TRANSFORMATION"
              title="Before & After Renovation"
              description={beforeAfter.summary}
              theme="dark"
            />
            <div className="rounded-xl border border-white/10 bg-[#1B1F24] p-5 space-y-2">
              <p className="font-display text-lg font-bold text-white">{beforeAfter.title}</p>
              <p className="font-mono text-xs text-amber-400">
                {beforeAfter.location} · Completed in {beforeAfter.duration}
              </p>
            </div>
            <p className="text-xs text-slate-400">
              Drag the slider or use your keyboard arrow keys to compare the original framing with the completed interior.
            </p>
            <LinkButton href="/#contact" variant="primary" size="md">
              Plan Your Renovation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-black select-none">
              {/* After Image (Full background) */}
              <ResponsiveImage
                src={beforeAfter.afterImageUrl}
                alt={beforeAfter.afterAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />

              {/* Before Image (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <ResponsiveImage
                  src={beforeAfter.beforeImageUrl}
                  alt={beforeAfter.beforeAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute left-4 top-4 rounded-md bg-black/75 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
                Before
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-md bg-amber-500 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#111315]">
                After
              </span>

              {/* Divider Line & Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-amber-400 shadow-lg"
                style={{ left: `${position}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-amber-500 text-[#111315] shadow-xl">
                  <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              {/* Accessible Range Input Overlay */}
              <input
                type="range"
                min={5}
                max={95}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label="Before and after comparison slider"
                className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

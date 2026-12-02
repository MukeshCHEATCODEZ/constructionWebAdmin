"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X, HardHat } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader({ phoneDisplay }: { phoneDisplay?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const displayPhone = phoneDisplay || siteConfig.contact.phoneDisplay;
  const phoneHref = `tel:${displayPhone.replace(/[^\d+]/g, "")}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-white/10 bg-[#111315]/95 backdrop-blur-md shadow-lg"
          : "bg-[#111315] border-b border-white/10"
      }`}
    >
      <Container>
        <div className="flex h-18 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-white focus-visible:outline-amber-500"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500 text-[#111315]">
              <HardHat className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-tight sm:text-lg">
                {siteConfig.company.shortName}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
                {siteConfig.company.licenseNumber}
              </span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-200 transition-colors hover:text-amber-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2 font-mono text-sm font-semibold text-white transition-colors hover:text-amber-400"
            >
              <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
              {displayPhone}
            </a>
            <LinkButton href="/#contact" variant="primary" size="md">
              Get Free Quote
            </LinkButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 text-white lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-[#111315] px-4 py-5 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-100 hover:bg-white/5 hover:text-amber-400"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-white/10 pt-4">
              <LinkButton href={phoneHref} variant="secondary" size="lg" className="w-full border border-white/15">
                <Phone className="h-4 w-4 text-amber-400" />
                Call {displayPhone}
              </LinkButton>
              <LinkButton
                href="/#contact"
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Get Free Quote
              </LinkButton>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

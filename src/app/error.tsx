"use client";

import { Phone, RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button, LinkButton } from "@/components/ui/Button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#111315] px-4 text-white">
      <div className="max-w-md text-center space-y-5">
        <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
          Something Went Wrong
        </p>
        <h1 className="font-display text-3xl font-bold">Temporary Service Interruption</h1>
        <p className="text-sm text-slate-300">
          Please try refreshing the page, or call us directly for immediate assistance.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button type="button" variant="primary" size="md" onClick={reset}>
            <RotateCcw className="h-4 w-4" />
            Try Again
          </Button>
          <LinkButton href={siteConfig.contact.phoneHref} variant="outline" size="md">
            <Phone className="h-4 w-4" />
            Call {siteConfig.contact.phoneDisplay}
          </LinkButton>
        </div>
      </div>
    </main>
  );
}

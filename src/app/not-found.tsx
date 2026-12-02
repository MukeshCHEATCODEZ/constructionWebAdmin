import Link from "next/link";
import { Phone, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-[#111315] text-white">
      <Container className="py-20 text-center">
        <p className="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          This Blueprint Doesn&apos;t Exist
        </h1>
        <p className="mx-auto mt-4 max-w-md text-slate-300">
          The page you requested may have moved. Return home or call us directly for an estimate.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton href="/" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </LinkButton>
          <LinkButton href={siteConfig.contact.phoneHref} variant="outline" size="lg">
            <Phone className="h-4 w-4" />
            Call {siteConfig.contact.phoneDisplay}
          </LinkButton>
        </div>
        <p className="mt-6 text-xs text-slate-500">
          <Link href="/projects" className="underline hover:text-amber-400">
            Browse our completed projects
          </Link>
        </p>
      </Container>
    </main>
  );
}

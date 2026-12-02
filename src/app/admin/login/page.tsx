"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { HardHat, Lock, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#111315] px-4 py-12">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-white/10 bg-[#1B1F24] p-8 text-white shadow-2xl">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500 text-[#111315]">
            <HardHat className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-xl font-bold">{siteConfig.company.shortName} Admin</h1>
            <p className="font-mono text-xs text-amber-400">Authorized Personnel Only</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-medium text-slate-200">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="owner@example.com"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#111315] px-3.5 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-slate-200">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#111315] px-3.5 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          {error ? (
            <p role="alert" className="rounded-lg bg-red-500/15 p-3 text-sm text-red-300 border border-red-500/30">
              {error}
            </p>
          ) : null}

          <Button type="submit" variant="primary" size="lg" disabled={loading} className="w-full">
            <Lock className="h-4 w-4" aria-hidden="true" />
            {loading ? "Signing In..." : "Sign In to Admin"}
          </Button>
        </form>

        <div className="border-t border-white/10 pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return to Public Website
          </Link>
        </div>
      </div>
    </main>
  );
}

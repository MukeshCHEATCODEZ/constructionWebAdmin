"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  Building2,
  FileText,
  ExternalLink,
  LogOut,
  HardHat,
  Menu,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Leads Inbox", href: "/admin/leads", icon: Inbox },
  { label: "Projects", href: "/admin/projects", icon: Building2 },
  { label: "Content & Settings", href: "/admin/content", icon: FileText },
];

export function AdminShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#111315] lg:flex">
      {/* Mobile Header */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-[#111315] px-4 py-3 text-white lg:hidden">
        <div className="flex items-center gap-2">
          <HardHat className="h-5 w-5 text-amber-400" />
          <span className="font-display font-bold">{siteConfig.company.shortName} Admin</span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen((p) => !p)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15"
          aria-label="Toggle admin menu"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "block" : "hidden"
        } w-full shrink-0 bg-[#111315] text-white lg:flex lg:w-64 lg:flex-col lg:justify-between`}
      >
        <div className="p-5">
          <div className="hidden items-center gap-2.5 pb-6 lg:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-[#111315]">
              <HardHat className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-bold">{siteConfig.company.shortName}</p>
              <p className="font-mono text-[11px] text-amber-400">Admin Portal</p>
            </div>
          </div>

          <nav aria-label="Admin navigation" className="space-y-1.5">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex min-h-[44px] items-center gap-3 rounded-lg px-3.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-amber-500 text-[#111315] font-semibold"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-5 space-y-3">
          <p className="truncate font-mono text-xs text-slate-400" title={userEmail}>
            {userEmail}
          </p>
          <div className="flex flex-col gap-2">
            <Link
              href={process.env.NEXT_PUBLIC_SITE_URL || "/"}
              target="_blank"
              className="flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-3 text-xs font-medium text-slate-200 hover:bg-white/10"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Live Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-[40px] items-center gap-2 rounded-lg border border-red-500/30 px-3 text-xs font-medium text-red-300 hover:bg-red-500/15"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}

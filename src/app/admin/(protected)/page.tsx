import Link from "next/link";
import { Inbox, Building2, PhoneCall, MessageSquare, FileCheck2, ArrowRight } from "lucide-react";
import { createAdminSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { SEED_LEADS, SEED_PROJECTS } from "@/lib/seed-data";
import type { Lead } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  let totalLeads = 0;
  let newLeads = 0;
  let totalProjects = 0;
  let callClicks = 0;
  let whatsappClicks = 0;
  let formSubmits = 0;
  let recentLeads: Lead[] = [];

  if (isSupabaseServerConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const supabase = createAdminSupabaseClient();

    const [leadsCount, newCount, projectsCount, calls, wa, forms, recent] = await Promise.all([
      supabase.from("leads").select("id", { count: "exact", head: true }),
      supabase.from("leads").select("id", { count: "exact", head: true }).eq("status", "new"),
      supabase.from("projects").select("id", { count: "exact", head: true }),
      supabase.from("analytics_events").select("id", { count: "exact", head: true }).eq("event_type", "call_click"),
      supabase.from("analytics_events").select("id", { count: "exact", head: true }).eq("event_type", "whatsapp_click"),
      supabase.from("analytics_events").select("id", { count: "exact", head: true }).eq("event_type", "form_submit"),
      supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(6),
    ]);

    totalLeads = leadsCount.count || 0;
    newLeads = newCount.count || 0;
    totalProjects = projectsCount.count || 0;
    callClicks = calls.count || 0;
    whatsappClicks = wa.count || 0;
    formSubmits = forms.count || 0;
    recentLeads = (recent.data as Lead[]) || [];
  } else {
    totalLeads = SEED_LEADS.length;
    newLeads = SEED_LEADS.filter((l) => l.status === "new").length;
    totalProjects = SEED_PROJECTS.length;
    callClicks = 14;
    whatsappClicks = 9;
    formSubmits = 3;
    recentLeads = SEED_LEADS;
  }

  const cards = [
    { label: "Total Leads", value: totalLeads, icon: Inbox, accent: "text-amber-600" },
    { label: "New / Unread Leads", value: newLeads, icon: FileCheck2, accent: "text-emerald-600" },
    { label: "Projects in DB", value: totalProjects, icon: Building2, accent: "text-blue-600" },
    { label: "Call Clicks", value: callClicks, icon: PhoneCall, accent: "text-amber-600" },
    { label: "WhatsApp Clicks", value: whatsappClicks, icon: MessageSquare, accent: "text-green-600" },
    { label: "Form Submits", value: formSubmits, icon: Inbox, accent: "text-indigo-600" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#111315] sm:text-3xl">
          Operations Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Lead conversion metrics, portfolio status, and recent quote requests.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.label}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {c.label}
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-[#111315]">{c.value}</p>
              </div>
              <Icon className={`h-8 w-8 ${c.accent}`} aria-hidden="true" />
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-[#111315]">Recent Enquiries</h2>
          <Link
            href="/admin/leads"
            className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600 hover:text-amber-700"
          >
            Open Leads Inbox
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {recentLeads.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No enquiries recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">Client</th>
                  <th className="px-6 py-3">Phone</th>
                  <th className="px-6 py-3">Service</th>
                  <th className="px-6 py-3">Budget</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3.5 font-semibold">{lead.name}</td>
                    <td className="px-6 py-3.5 font-mono text-xs">{lead.phone}</td>
                    <td className="px-6 py-3.5">{lead.service_type}</td>
                    <td className="px-6 py-3.5">{lead.budget_range}</td>
                    <td className="px-6 py-3.5">
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold uppercase text-amber-800">
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

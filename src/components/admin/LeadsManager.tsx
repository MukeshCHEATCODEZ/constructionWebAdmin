"use client";

import { useMemo, useState } from "react";
import { Download, Search, Trash2, CheckCircle2 } from "lucide-react";
import type { Lead, LeadStatus } from "@/types";
import { updateLeadAction, deleteLeadAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";

const STATUS_OPTIONS: LeadStatus[] = ["new", "contacted", "won", "lost"];

export function LeadsManager({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState<string | null>(null);
  const pageSize = 10;

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      const matchesStatus = statusFilter === "all" || l.status === statusFilter;
      const matchesQuery =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.service_type.toLowerCase().includes(q) ||
        l.message.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [leads, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  async function handleUpdate(lead: Lead, status: LeadStatus, notes: string | null) {
    try {
      await updateLeadAction({ id: lead.id, status, notes, is_read: true });
      setLeads((prev) =>
        prev.map((item) =>
          item.id === lead.id ? { ...item, status, notes, is_read: true } : item
        )
      );
      showToast("Lead updated.");
    } catch {
      showToast("Error updating lead.");
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteLeadAction(id);
      setLeads((prev) => prev.filter((item) => item.id !== id));
      showToast("Lead deleted.");
    } catch {
      showToast("Error deleting lead.");
    }
  }

  function exportCsv() {
    const headers = ["Name", "Phone", "Email", "Service", "Budget", "Status", "Notes", "Date"];
    const rows = filtered.map((l) => [
      l.name,
      l.phone,
      l.email || "",
      l.service_type,
      l.budget_range,
      l.status,
      (l.notes || "").replace(/"/g, '""'),
      l.created_at,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#111315]">Leads Inbox</h1>
          <p className="text-sm text-slate-600">{filtered.length} matching enquiries</p>
        </div>
        <Button type="button" variant="outline" onClick={exportCsv}>
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {toast ? (
        <div className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          {toast}
        </div>
      ) : null}

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name, phone, service, or message..."
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm focus:border-amber-500 focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as "all" | LeadStatus);
            setPage(1);
          }}
          className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 text-sm focus:border-amber-500 focus:outline-none"
        >
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Leads List */}
      <div className="space-y-4">
        {paginated.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No leads found.
          </div>
        ) : (
          paginated.map((lead) => (
            <div
              key={lead.id}
              className={`rounded-xl border bg-white p-5 shadow-xs ${
                lead.is_read ? "border-slate-200" : "border-amber-400 ring-1 ring-amber-400/30"
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-bold">{lead.name}</h2>
                    {!lead.is_read ? (
                      <span className="rounded-full bg-amber-500 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#111315]">
                        New
                      </span>
                    ) : null}
                  </div>
                  <p className="font-mono text-sm font-semibold text-amber-700">
                    <a href={`tel:${lead.phone}`}>{lead.phone}</a>
                    {lead.email ? ` · ${lead.email}` : ""}
                  </p>
                  <p className="text-xs text-slate-500">
                    {lead.service_type} · {lead.budget_range} ·{" "}
                    {new Date(lead.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={lead.status}
                    onChange={(e) =>
                      handleUpdate(lead, e.target.value as LeadStatus, lead.notes)
                    }
                    className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold uppercase"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(lead.id)}
                    aria-label={`Delete lead from ${lead.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                {lead.message}
              </p>

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  defaultValue={lead.notes || ""}
                  placeholder="Internal notes (site visit date, quoted amount)..."
                  onBlur={(e) => {
                    if (e.target.value !== (lead.notes || "")) {
                      handleUpdate(lead, lead.status, e.target.value);
                    }
                  }}
                  className="min-h-[40px] flex-1 rounded-lg border border-slate-200 px-3 text-xs focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 ? (
        <div className="flex items-center justify-between pt-2 text-sm">
          <Button
            type="button"
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <span className="font-mono text-xs text-slate-600">
            Page {page} of {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      ) : null}
    </div>
  );
}
